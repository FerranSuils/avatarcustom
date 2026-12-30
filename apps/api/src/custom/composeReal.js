import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { normColor } from './hash.js';

// High-realism anatomical portrait compositor over the 240 PNG pieces in `assets/parts/`:
//  - Quotient-Image (illumination & skin ratio) seamless cloning for `eyes`, `eyebrows`,
//    `nose`, and `mouth` directly onto the target `gender` head buffer (zero glowing
//    eye-bag crescents, zero lighting/skin-tone patch seams, zero double-eyes).
//  - Base head outer-ear trimming before placing a single anatomically-sized pair of ears.
//  - Vignette-compensated hair alpha matting (never brightens edge pixels -> zero grey
//    speckle noise on wispy/messy hair) + 3-family hairline placement + forehead shadow.
//  - Real photographic bust support (`bust-masc.png` / `bust-fem.png` when present, plus
//    3D-lit micro-textured pixel shader neck & cotton shirt — zero flat vector cartoon SVG).

const THIS_DIR = path.dirname(fileURLToPath(import.meta.url));
const BUST_ASSETS_DIR = path.join(THIS_DIR, 'busts');
const CANVAS_W = 864;
const CANVAS_H = 1152;
const WORK_DIM = 416;

// Hair families (1-indexed variant numbers):
// - SHORT_BANGS_HAIR: frontal short hair caps that ALREADY end above the eyebrows (#3, #4)
// - LONG_CURTAIN_HAIR: frontal medium/long wigs with open face channel (#5..#10)
// - All other non-bald variants (#2, #11..#24): solid hair domes / crown styles
const SHORT_BANGS_HAIR = new Set([3, 4]);
const LONG_CURTAIN_HAIR = new Set([5, 6, 7, 8, 9, 10]);
const BACK_HEAD_EARS = new Set([3, 4]);
const SKIN_PATCH_BEARDS = new Set([2, 3, 24]);

const SHIRT_PALETTES = [
  { r: 27, g: 41, b: 62 },   // deep navy (like Carmen)
  { r: 34, g: 38, b: 46 },   // charcoal slate
  { r: 28, g: 48, b: 43 },   // dark forest
  { r: 52, g: 32, b: 42 },   // muted burgundy
  { r: 39, g: 44, b: 56 },   // steel blue-grey
  { r: 38, g: 35, b: 33 },   // espresso charcoal
  { r: 24, g: 26, b: 30 },   // studio black
  { r: 46, g: 52, b: 58 },   // dark heather
];

export function partsDir() {
  if (process.env.PARTS_DIR) return process.env.PARTS_DIR;
  return path.resolve(THIS_DIR, '../../../../assets/parts');
}

function clampByte(v) {
  return v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
}

function smoothstep(edge0, edge1, x) {
  if (edge0 > edge1) return 1 - smoothstep(edge1, edge0, x);
  const t = Math.min(1, Math.max(0, (x - edge0) / Math.max(1e-5, edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function parseBgRgb(backgroundColor) {
  const norm = normColor(backgroundColor);
  if (!norm) return { r: 28, g: 32, b: 42 };
  const hex = norm.slice(1);
  if (/^[0-9a-fA-F]{3}$/.test(hex)) {
    return {
      r: parseInt(hex[0] + hex[0], 16),
      g: parseInt(hex[1] + hex[1], 16),
      b: parseInt(hex[2] + hex[2], 16),
    };
  }
  if (/^[0-9a-fA-F]{6}$/.test(hex)) {
    return {
      r: parseInt(hex.slice(0, 2), 16),
      g: parseInt(hex.slice(2, 4), 16),
      b: parseInt(hex.slice(4, 6), 16),
    };
  }
  return { r: 28, g: 32, b: 42 };
}

/** Single-channel Gaussian blur on a 1-channel mask (prevents sharp 3-channel expansion). */
async function blurMask1Ch(maskBuf, w, h, sigma) {
  if (sigma <= 0.25 || w < 4 || h < 4) return Buffer.from(maskBuf);
  const { data, info } = await sharp(Buffer.from(maskBuf), {
    raw: { width: w, height: h, channels: 1 },
  })
    .toColorspace('b-w')
    .blur(sigma)
    .raw()
    .toBuffer({ resolveWithObject: true });

  if (info.channels === 1) return data;
  const out = Buffer.alloc(w * h);
  const step = info.channels;
  for (let i = 0; i < w * h; i++) out[i] = data[i * step];
  return out;
}

const skinToneCache = new Map();
const faceAspectCache = new Map();
const partCache = new Map();
const bustCache = new Map();
const PART_CACHE_MAX = 128;

function cacheSet(map, key, val) {
  if (map.size >= PART_CACHE_MAX) map.delete(map.keys().next().value);
  map.set(key, val);
  return val;
}

function variantFile(dir, cat, idx0) {
  const n = ((Number(idx0) % 24) + 24) % 24;
  return path.join(dir, cat, `variant-${String(n + 1).padStart(2, '0')}.png`);
}

async function getTargetSkinTone(dir, skinIdx) {
  const key = `${dir}|${skinIdx}`;
  if (skinToneCache.has(key)) return skinToneCache.get(key);
  const file = variantFile(dir, 'skin', skinIdx);
  if (!fs.existsSync(file)) return { r: 208, g: 166, b: 142 };

  const { data, info } = await sharp(file)
    .resize(48, 48, { fit: 'fill' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const c = info.channels;
  let r = 0, g = 0, b = 0, n = 0;
  for (let y = 12; y < 36; y++) {
    for (let x = 12; x < 36; x++) {
      const p = (y * 48 + x) * c;
      r += data[p]; g += data[p + 1]; b += data[p + 2];
      n++;
    }
  }
  return cacheSet(skinToneCache, key, { r: r / n, g: g / n, b: b / n });
}

async function getFaceShapeWidthFactor(dir, faceShapeIdx) {
  const key = `${dir}|${faceShapeIdx}`;
  if (faceAspectCache.has(key)) return faceAspectCache.get(key);
  const file = variantFile(dir, 'face_shape', faceShapeIdx);
  if (!fs.existsSync(file)) return 1.0;

  const { data, info } = await sharp(file)
    .resize(96, 96, { fit: 'fill' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const c = info.channels;
  const br = data[(2 * 96 + 2) * c], bg = data[(2 * 96 + 2) * c + 1], bb = data[(2 * 96 + 2) * c + 2];
  let x0 = 96, x1 = -1, y0 = 96, y1 = -1;
  for (let y = 0; y < 96; y++) {
    for (let x = 0; x < 96; x++) {
      const p = (y * 96 + x) * c;
      if (Math.hypot(data[p] - br, data[p + 1] - bg, data[p + 2] - bb) > 22) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  }
  if (x1 <= x0 || y1 <= y0) return cacheSet(faceAspectCache, key, 1.0);
  const ratio = (x1 - x0 + 1) / (y1 - y0 + 1);
  const factor = Math.min(1.05, Math.max(0.95, 1 + (ratio - 0.73) * 0.28));
  return cacheSet(faceAspectCache, key, factor);
}

/**
 * Dedicated smooth vignette-aware alpha matting for `hair` and isolated `facial_hair`:
 * estimates a radial studio backdrop luminance field `bgL(x, y)` (corners ~165 -> center ~205)
 * so wispy strands and gaps between strands extract cleanly with zero grey pixel speckles,
 * and NEVER brightens pixels during decontamination (`Math.min(orig, decontam)`).
 */
async function loadMattedHairOrBeard(file, { isWhiteCardBeard = false, variantNum = 0 } = {}) {
  const key = `hairmatte|${file}|${isWhiteCardBeard ? 1 : 0}|${variantNum}`;
  if (partCache.has(key)) return partCache.get(key);

  const { data, info } = await sharp(file)
    .resize(WORK_DIM, WORK_DIM, { fit: 'fill', kernel: 'lanczos3' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height, c = info.channels;

  // Measure corner & top-edge backdrop luminance to model radial studio lighting.
  const cornerPts = [[4, 4], [w - 5, 4], [4, Math.floor(h * 0.35)], [w - 5, Math.floor(h * 0.35)]];
  let cornerL = 0;
  for (const [sx, sy] of cornerPts) {
    const p = (sy * w + sx) * c;
    cornerL += 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];
  }
  cornerL /= cornerPts.length;
  const topMidP = (3 * w + Math.floor(w / 2)) * c;
  const topMidL = 0.299 * data[topMidP] + 0.587 * data[topMidP + 1] + 0.114 * data[topMidP + 2];
  // Radial center boost (~18-26 luma units on hair sheets, ~4 on white beard sheets).
  const vignetteBoost = isWhiteCardBeard ? 4 : Math.max(14, Math.min(34, (topMidL - cornerL) * 2.1 + 14));

  // Is this gray/white elderly hair (#22 or #23)? If so, use border flood-fill + texture so
  // bright white hair strands inside the silhouette stay opaque!
  const isLightHair = !isWhiteCardBeard && (variantNum === 22 || variantNum === 23);

  const cleanRgb = Buffer.from(data);
  const rawAlpha = Buffer.alloc(w * h);

  if (isLightHair) {
    // Border flood fill for white/silver hair where interior strands have high luminance.
    const seg = segmentSkinOrHead(data, w, h, c, { stepTol: 11, maxBgSat: 15, decontaminateBrightBg: true });
    const blurredA = await blurMask1Ch(seg.alpha, w, h, 1.1);
    return cacheSet(partCache, key, { ...seg, alpha: blurredA, w, h, c });
  }

  let x0 = w, x1 = -1, y0 = h, y1 = -1;
  for (let y = 0; y < h; y++) {
    const ny = (y / h - 0.5) * 2;
    for (let x = 0; x < w; x++) {
      const nx = (x / w - 0.5) * 2;
      const r2 = Math.min(1.5, nx * nx + ny * ny);
      const localBgL = cornerL + vignetteBoost * Math.max(0, 1 - r2 * 0.68);

      const i = y * w + x;
      const p = i * c;
      const r = data[p], g = data[p + 1], b = data[p + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const sat = Math.max(r, g, b) - Math.min(r, g, b);

      const darkness = Math.max(0, localBgL - lum);
      // Warm hair chroma only counts when pixel is at least slightly darker than backdrop.
      const chromaSignal = lum < localBgL + 6 ? Math.max(0, sat - 10) * 1.45 : 0;
      const signal = Math.max(darkness, chromaSignal);

      const low = isWhiteCardBeard ? 26 : 22;
      const high = isWhiteCardBeard ? 88 : 74;
      const af = smoothstep(low, high, signal);
      const a = Math.round(af * 255);
      if (a <= 4) continue;

      rawAlpha[i] = a;

      // Darken-only color decontamination: removes bright studio grey/white mixed into
      // semi-transparent hair strands, NEVER brightening any pixel into white noise!
      if (af < 0.96 && localBgL > lum) {
        const safeA = Math.max(0.28, af);
        cleanRgb[p] = Math.min(r, clampByte((r - (1 - safeA) * localBgL) / safeA));
        cleanRgb[p + 1] = Math.min(g, clampByte((g - (1 - safeA) * localBgL) / safeA));
        cleanRgb[p + 2] = Math.min(b, clampByte((b - (1 - safeA) * localBgL) / safeA));
      }

      if (a >= 36) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  }

  if (x1 < x0 || y1 < y0) {
    x0 = 0; y0 = 0; x1 = w - 1; y1 = h - 1;
    rawAlpha.fill(255);
  }

  // Gentle 0.9px anti-alias smoothing on hair alpha eliminates any residual pixel staircase.
  const smoothAlpha = await blurMask1Ch(rawAlpha, w, h, 0.9);
  return cacheSet(partCache, key, {
    data: cleanRgb,
    alpha: smoothAlpha,
    w, h, c,
    x0, y0, x1, y1,
    bw: x1 - x0 + 1,
    bh: y1 - y0 + 1,
  });
}

/**
 * Border-connected flood-fill segmentation for skin/head/feature parts.
 * Crucially NEVER brightens pixels against darker backgrounds (fixing the white
 * crescent artifact on `eyes` whose studio backdrop is mid-grey `128`!).
 */
function segmentSkinOrHead(data, w, h, c, { stepTol = 12, maxBgSat = 18, decontaminateBrightBg = false } = {}) {
  const visited = new Uint8Array(w * h);
  const isBg = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let qHead = 0, qTail = 0;

  let borderL = 0, borderN = 0;
  for (let x = 0; x < w; x += 4) {
    const p = x * c;
    borderL += 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];
    borderN++;
  }
  borderL /= Math.max(1, borderN);

  const satAt = (p) => Math.max(data[p], data[p + 1], data[p + 2]) - Math.min(data[p], data[p + 1], data[p + 2]);
  const lumAt = (p) => 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];

  const seedBorder = (x, y) => {
    const idx = y * w + x;
    if (visited[idx]) return;
    const p = idx * c;
    if (satAt(p) <= maxBgSat + 8 && Math.abs(lumAt(p) - borderL) <= 52) {
      visited[idx] = 1;
      isBg[idx] = 1;
      queue[qTail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    seedBorder(x, 0);
    seedBorder(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    seedBorder(0, y);
    seedBorder(w - 1, y);
  }

  while (qHead < qTail) {
    const cur = queue[qHead++];
    const cx = cur % w;
    const cy = (cur - cx) / w;
    const cp = cur * c;
    const cr = data[cp], cg = data[cp + 1], cb = data[cp + 2];

    const neighbors = [
      cx > 0 ? cur - 1 : -1,
      cx + 1 < w ? cur + 1 : -1,
      cy > 0 ? cur - w : -1,
      cy + 1 < h ? cur + w : -1,
    ];
    for (const nb of neighbors) {
      if (nb < 0 || visited[nb]) continue;
      const np = nb * c;
      if (satAt(np) > maxBgSat) continue;
      if (Math.abs(lumAt(np) - borderL) > 54) continue;
      const step = Math.max(Math.abs(data[np] - cr), Math.abs(data[np + 1] - cg), Math.abs(data[np + 2] - cb));
      if (step <= stepTol) {
        visited[nb] = 1;
        isBg[nb] = 1;
        queue[qTail++] = nb;
      }
    }
  }

  const cleanRgb = Buffer.from(data);
  const alpha = Buffer.alloc(w * h);
  let x0 = w, x1 = -1, y0 = h, y1 = -1;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (isBg[i]) continue;
      const touchesBg =
        (x > 0 && isBg[i - 1]) ||
        (x + 1 < w && isBg[i + 1]) ||
        (y > 0 && isBg[i - w]) ||
        (y + 1 < h && isBg[i + w]);
      const a = touchesBg ? 155 : 255;
      alpha[i] = a;

      if (decontaminateBrightBg && touchesBg) {
        const p = i * c;
        const lum = lumAt(p);
        if (borderL > lum) {
          const af = 0.62;
          cleanRgb[p] = Math.min(data[p], clampByte((data[p] - (1 - af) * borderL) / af));
          cleanRgb[p + 1] = Math.min(data[p + 1], clampByte((data[p + 1] - (1 - af) * borderL) / af));
          cleanRgb[p + 2] = Math.min(data[p + 2], clampByte((data[p + 2] - (1 - af) * borderL) / af));
        }
      }

      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  }

  if (x1 < x0 || y1 < y0) {
    x0 = 0; y0 = 0; x1 = w - 1; y1 = h - 1;
    alpha.fill(255);
  }
  return { data: cleanRgb, alpha, x0, y0, x1, y1, bw: x1 - x0 + 1, bh: y1 - y0 + 1 };
}

async function loadSkinOrHeadPart(file, opts = {}) {
  const key = `skinpart|${file}|${opts.maxBgSat ?? 18}|${opts.decontaminateBrightBg ? 1 : 0}`;
  if (partCache.has(key)) return partCache.get(key);

  const { data, info } = await sharp(file)
    .resize(WORK_DIM, WORK_DIM, { fit: 'fill', kernel: 'lanczos3' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const seg = segmentSkinOrHead(data, info.width, info.height, info.channels, opts);
  return cacheSet(partCache, key, { w: info.width, h: info.height, c: info.channels, ...seg });
}

function measurePatchSkin(data, alpha, w, h, c, region = null) {
  const rx0 = region ? region.x0 : Math.floor(w * 0.15);
  const rx1 = region ? region.x1 : Math.floor(w * 0.85);
  const ry0 = region ? region.y0 : Math.floor(h * 0.15);
  const ry1 = region ? region.y1 : Math.floor(h * 0.85);
  let r = 0, g = 0, b = 0, n = 0;
  for (let y = ry0; y <= ry1; y += 2) {
    for (let x = rx0; x <= rx1; x += 2) {
      const i = y * w + x;
      if (alpha[i] < 220) continue;
      const p = i * c;
      const pr = data[p], pg = data[p + 1], pb = data[p + 2];
      const lum = 0.299 * pr + 0.587 * pg + 0.114 * pb;
      if (lum < 78 || lum > 228 || pr <= pb + 6) continue;
      r += pr; g += pg; b += pb;
      n++;
    }
  }
  if (n < 10) return { r: 205, g: 165, b: 145 };
  return { r: r / n, g: g / n, b: b / n };
}

function regradeSkinRgb(rgbBuf, alphaBuf, w, h, c, srcSkin, dstSkin, strength = 0.82) {
  const out = Buffer.from(rgbBuf);
  const kr = Math.min(1.48, Math.max(0.42, dstSkin.r / Math.max(28, srcSkin.r)));
  const kg = Math.min(1.48, Math.max(0.42, dstSkin.g / Math.max(28, srcSkin.g)));
  const kb = Math.min(1.48, Math.max(0.42, dstSkin.b / Math.max(28, srcSkin.b)));

  for (let i = 0; i < w * h; i++) {
    if (alphaBuf && alphaBuf[i] === 0) continue;
    const p = i * c;
    const r = rgbBuf[p], g = rgbBuf[p + 1], b = rgbBuf[p + 2];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    let wgt = strength;
    if (lum < 55) wgt *= Math.max(0, (lum - 20) / 35);
    out[p] = clampByte(r * (1 + (kr - 1) * wgt));
    out[p + 1] = clampByte(g * (1 + (kg - 1) * wgt));
    out[p + 2] = clampByte(b * (1 + (kb - 1) * wgt));
  }
  return out;
}

/**
 * Prepares the base `gender` head buffer (`headW × headH` RGBA):
 *  1. Trims built-in outer ear protrusions (`|dx| > 0.42 * headW` in ear band) so placing
 *     the selected `ears` variant never produces double/stacked ears!
 *  2. Softens the bright specular studio highlight on the bald upper cranium so hairlines
 *     never sit over a glowing white forehead band!
 *  3. Smoothly interpolates skin across the base head's original eyes, eyebrows, nostrils,
 *     and mouth so overlaid variants have zero double-ghosting.
 */
async function prepareBaseHeadRgba(basePart, headW, headH, baseSkin, effectiveSkin) {
  const { x0, y0, bw, bh } = basePart;
  const cropRgb = Buffer.alloc(bw * bh * 3);
  const cropAlpha = Buffer.alloc(bw * bh);

  for (let y = 0; y < bh; y++) {
    for (let x = 0; x < bw; x++) {
      const si = (y0 + y) * basePart.w + (x0 + x);
      const sp = si * basePart.c;
      const di = y * bw + x;
      cropRgb[di * 3] = basePart.data[sp];
      cropRgb[di * 3 + 1] = basePart.data[sp + 1];
      cropRgb[di * 3 + 2] = basePart.data[sp + 2];
      cropAlpha[di] = basePart.alpha[si];
    }
  }

  const graded = regradeSkinRgb(cropRgb, cropAlpha, bw, bh, 3, baseSkin, effectiveSkin, 0.85);

  const resizedRgb = await sharp(graded, { raw: { width: bw, height: bh, channels: 3 } })
    .resize(headW, headH, { fit: 'fill', kernel: 'lanczos3' })
    .raw()
    .toBuffer();

  let resizedAlpha = await sharp(cropAlpha, { raw: { width: bw, height: bh, channels: 1 } })
    .toColorspace('b-w')
    .resize(headW, headH, { fit: 'fill', kernel: 'lanczos3' })
    .extractChannel(0)
    .raw()
    .toBuffer();

  // 1. Trim built-in ear tabs outside the cheek/temple ellipse (`y in 0.34..0.72`).
  for (let y = Math.floor(headH * 0.34); y < Math.floor(headH * 0.73); y++) {
    const yn = (y / headH - 0.53) / 0.20;
    // Cheek contour narrows gently from temple (`0.435 * headW`) to jaw (`0.405 * headW`).
    const maxHalfW = headW * (0.432 - 0.024 * Math.max(0, (y / headH - 0.45) / 0.28));
    const fadeW = headW * 0.022;
    for (let x = 0; x < headW; x++) {
      const dx = Math.abs(x - headW * 0.5);
      if (dx > maxHalfW && Math.abs(yn) < 1.0) {
        const earCut = 1 - smoothstep(maxHalfW, maxHalfW + fadeW, dx);
        const vertWeight = 1 - Math.pow(Math.abs(yn), 3);
        const mult = 1 - (1 - earCut) * vertWeight;
        const idx = y * headW + x;
        resizedAlpha[idx] = Math.round(resizedAlpha[idx] * mult);
      }
    }
  }

  // Shave 2px outer studio silhouette rim & smooth.
  for (let pass = 0; pass < 2; pass++) {
    const prev = Buffer.from(resizedAlpha);
    for (let y = 1; y < headH - 1; y++) {
      for (let x = 1; x < headW - 1; x++) {
        const i = y * headW + x;
        resizedAlpha[i] = Math.min(prev[i], prev[i - 1], prev[i + 1], prev[i - headW], prev[i + headW]);
      }
    }
  }
  resizedAlpha = await blurMask1Ch(resizedAlpha, headW, headH, 2.0);

  // Sample clean skin rows on the target head for feature-zone skin interpolation & scalp tone.
  const sampleRowSkin = (yNorm, x0Norm, x1Norm) => {
    const sy = Math.min(headH - 1, Math.max(0, Math.round(yNorm * headH)));
    const sx0 = Math.round(x0Norm * headW), sx1 = Math.round(x1Norm * headW);
    let r = 0, g = 0, b = 0, n = 0;
    for (let y = Math.max(0, sy - 4); y <= Math.min(headH - 1, sy + 4); y++) {
      for (let x = sx0; x <= sx1; x += 2) {
        if (resizedAlpha[y * headW + x] < 210) continue;
        const p = (y * headW + x) * 3;
        const lum = 0.299 * resizedRgb[p] + 0.587 * resizedRgb[p + 1] + 0.114 * resizedRgb[p + 2];
        if (lum < 72) continue;
        r += resizedRgb[p]; g += resizedRgb[p + 1]; b += resizedRgb[p + 2];
        n++;
      }
    }
    return n > 4 ? { r: r / n, g: g / n, b: b / n } : effectiveSkin;
  };

  const midForeheadSkin = sampleRowSkin(0.27, 0.30, 0.70);
  const cheekSkin = sampleRowSkin(0.63, 0.22, 0.78);
  const chinSkin = sampleRowSkin(0.88, 0.35, 0.65);

  // 2. Tone down bright bald-scalp studio glare (`y < 0.34 * headH`) smoothly toward forehead skin.
  for (let y = 0; y < Math.floor(headH * 0.36); y++) {
    const yn = smoothstep(headH * 0.36, 0, y);
    for (let x = 0; x < headW; x++) {
      if (resizedAlpha[y * headW + x] < 16) continue;
      const p = (y * headW + x) * 3;
      if (resizedRgb[p] > midForeheadSkin.r + 4 || resizedRgb[p + 1] > midForeheadSkin.g + 4) {
        const t = Math.min(0.82, yn * 0.85);
        resizedRgb[p] = clampByte(resizedRgb[p] * (1 - t) + midForeheadSkin.r * 0.97 * t);
        resizedRgb[p + 1] = clampByte(resizedRgb[p + 1] * (1 - t) + midForeheadSkin.g * 0.96 * t);
        resizedRgb[p + 2] = clampByte(resizedRgb[p + 2] * (1 - t) + midForeheadSkin.b * 0.96 * t);
      }
    }
  }

  // 3. Smoothly erase built-in eyebrows, eyes, nostrils, and lips on the base head.
  const zones = [
    { cx: 0.50, cy: 0.465, rx: 0.45, ry: 0.19, plateau: 0.56, topC: midForeheadSkin, botC: cheekSkin },
    { cx: 0.50, cy: 0.75, rx: 0.31, ry: 0.145, plateau: 0.54, topC: cheekSkin, botC: chinSkin },
  ];
  for (const z of zones) {
    const zcx = z.cx * headW, zcy = z.cy * headH;
    const zrx = z.rx * headW, zry = z.ry * headH;
    const xMin = Math.max(0, Math.floor(zcx - zrx)), xMax = Math.min(headW - 1, Math.ceil(zcx + zrx));
    const yMin = Math.max(0, Math.floor(zcy - zry)), yMax = Math.min(headH - 1, Math.ceil(zcy + zry));
    const span = 1 - z.plateau;
    for (let y = yMin; y <= yMax; y++) {
      const ty = (y - yMin) / Math.max(1, yMax - yMin);
      const fr = z.topC.r * (1 - ty) + z.botC.r * ty;
      const fg = z.topC.g * (1 - ty) + z.botC.g * ty;
      const fb = z.topC.b * (1 - ty) + z.botC.b * ty;
      const dy = (y - zcy) / zry;
      for (let x = xMin; x <= xMax; x++) {
        if (resizedAlpha[y * headW + x] < 24) continue;
        const dx = (x - zcx) / zrx;
        const r = Math.hypot(dx, dy);
        if (r >= 1) continue;
        const blend = r <= z.plateau ? 1.0 : 0.5 * (1 + Math.cos(Math.PI * ((r - z.plateau) / span)));
        // Start at 1.000 at center so top transition into midForeheadSkin has zero brightness step!
        const shade = 1.0 - 0.055 * (dx * dx);
        const p = (y * headW + x) * 3;
        resizedRgb[p] = clampByte(resizedRgb[p] * (1 - blend) + fr * shade * blend);
        resizedRgb[p + 1] = clampByte(resizedRgb[p + 1] * (1 - blend) + fg * shade * blend);
        resizedRgb[p + 2] = clampByte(resizedRgb[p + 2] * (1 - blend) + fb * shade * blend);
      }
    }
  }

  return { rgb: resizedRgb, alpha: resizedAlpha, w: headW, h: headH };
}

/**
 * Quotient-Image seamless feature cloner (`eyes`, `eyebrows`, `nose`, `mouth`):
 * Computes a blurred skin-only illumination reference `S_patch(x, y)` of the feature patch
 * and transfers `TargetHeadRGB * (PatchRGB / S_patch)` inside an elliptical window that
 * fades smoothly to 0 well inside the patch's valid skin area (eliminating dark/white border
 * rings like `ferran`'s eye crescents and matching target skin tone & 3D shading to 0% seam!).
 */
async function cloneFeatureOntoHead(head, part, widthFrac, cyFrac, {
  maxHeightFrac = 0.34,
  plateauR = 0.54,
  featherRx = 0.44,
  featherRy = 0.38,
  horizExp = 2.0,
  preserveFeatureChroma = false,
} = {}) {
  const { x0, y0, bw, bh } = part;
  const tw = Math.max(24, Math.round(head.w * widthFrac));
  const rawH = Math.max(18, Math.round(tw * (bh / Math.max(1, bw))));
  const maxH = Math.round(head.h * maxHeightFrac);
  const fh = Math.min(rawH, maxH);
  const fw = fh < rawH ? Math.round(tw * (fh / rawH)) : tw;

  const cropRgb = Buffer.alloc(bw * bh * 3);
  const cropAlpha = Buffer.alloc(bw * bh);
  for (let y = 0; y < bh; y++) {
    for (let x = 0; x < bw; x++) {
      const si = (y0 + y) * part.w + (x0 + x);
      const sp = si * part.c;
      const di = y * bw + x;
      cropRgb[di * 3] = part.data[sp];
      cropRgb[di * 3 + 1] = part.data[sp + 1];
      cropRgb[di * 3 + 2] = part.data[sp + 2];
      cropAlpha[di] = part.alpha[si];
    }
  }

  const patchMeanSkin = measurePatchSkin(cropRgb, cropAlpha, bw, bh, 3);

  const patchRgb = await sharp(cropRgb, { raw: { width: bw, height: bh, channels: 3 } })
    .resize(fw, fh, { fit: 'fill', kernel: 'lanczos3' })
    .raw()
    .toBuffer();

  const patchAlpha = await sharp(cropAlpha, { raw: { width: bw, height: bh, channels: 1 } })
    .toColorspace('b-w')
    .resize(fw, fh, { fit: 'fill', kernel: 'lanczos3' })
    .extractChannel(0)
    .raw()
    .toBuffer();

  // Build skin-only proxy buffer (replacing dark pupils/lashes/brows/nostrils, sclera/teeth,
  // and exterior backdrop with `patchMeanSkin`) and blur heavily to capture local skin shading.
  const skinProxy = Buffer.alloc(fw * fh * 3);
  for (let i = 0; i < fw * fh; i++) {
    const p = i * 3;
    const r = patchRgb[p], g = patchRgb[p + 1], b = patchRgb[p + 2];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    const sat = Math.max(r, g, b) - Math.min(r, g, b);
    const isSkinLike = patchAlpha[i] > 210 && lum >= 92 && lum <= 232 && r > b + 6 && sat <= 95;
    if (isSkinLike) {
      skinProxy[p] = r;
      skinProxy[p + 1] = g;
      skinProxy[p + 2] = b;
    } else {
      skinProxy[p] = Math.round(patchMeanSkin.r);
      skinProxy[p + 1] = Math.round(patchMeanSkin.g);
      skinProxy[p + 2] = Math.round(patchMeanSkin.b);
    }
  }

  const smoothSkin = await sharp(skinProxy, { raw: { width: fw, height: fh, channels: 3 } })
    .blur(Math.max(6, Math.round(Math.min(fw, fh) * 0.14)))
    .raw()
    .toBuffer();

  const dstLeft = Math.round(head.w * 0.5 - fw / 2);
  const dstTop = Math.round(head.h * cyFrac - fh / 2);
  const cx = (fw - 1) / 2;
  const cy = (fh - 1) / 2;
  const rx = Math.max(1, fw * featherRx);
  const ry = Math.max(1, fh * featherRy);
  const span = Math.max(0.05, 1 - plateauR);

  for (let y = 0; y < fh; y++) {
    const hy = dstTop + y;
    if (hy < 0 || hy >= head.h) continue;
    const dy = (y - cy) / ry;
    for (let x = 0; x < fw; x++) {
      const hx = dstLeft + x;
      if (hx < 0 || hx >= head.w) continue;
      const hi = hy * head.w + hx;
      if (head.alpha[hi] < 40) continue;

      const pi = y * fw + x;
      if (patchAlpha[pi] < 175) continue;

      const dx = Math.abs((x - cx) / rx);
      const ady = Math.abs(dy);
      const rad = horizExp !== 2.0
        ? Math.pow(Math.pow(dx, horizExp) + Math.pow(ady, 2.0), 0.5)
        : Math.hypot(dx, ady);
      if (rad >= 1.0) continue;

      let wgt = rad <= plateauR ? 1.0 : 0.5 * (1 + Math.cos(Math.PI * ((rad - plateauR) / span)));
      wgt *= smoothstep(175, 250, patchAlpha[pi]);
      if (wgt <= 0.005) continue;

      const pp = pi * 3;
      const hp = hi * 3;
      const pr = patchRgb[pp], pg = patchRgb[pp + 1], pb = patchRgb[pp + 2];
      const sr = Math.max(40, smoothSkin[pp]);
      const sg = Math.max(40, smoothSkin[pp + 1]);
      const sb = Math.max(40, smoothSkin[pp + 2]);
      const tr = head.rgb[hp], tg = head.rgb[hp + 1], tb = head.rgb[hp + 2];

      // Quotient-cloned RGB: matches target face skin 100% where patch == smoothSkin!
      let qr = clampByte(tr * Math.min(1.65, Math.max(0.08, pr / sr)));
      let qg = clampByte(tg * Math.min(1.65, Math.max(0.08, pg / sg)));
      let qb = clampByte(tb * Math.min(1.65, Math.max(0.08, pb / sb)));

      if (preserveFeatureChroma) {
        // Preserve natural sclera/teeth whiteness and blue/green/hazel iris or lip hue!
        const lum = 0.299 * pr + 0.587 * pg + 0.114 * pb;
        const sat = Math.max(pr, pg, pb) - Math.min(pr, pg, pb);
        const isScleraOrTeeth = sat < 24 && lum > 152 && rad < 0.72;
        const isColoredIris = pb >= pr - 4 && lum < 175 && rad < 0.75;
        if (isScleraOrTeeth || isColoredIris) {
          const keep = 0.78;
          qr = clampByte(qr * (1 - keep) + pr * keep);
          qg = clampByte(qg * (1 - keep) + pg * keep);
          qb = clampByte(qb * (1 - keep) + pb * keep);
        }
      }

      head.rgb[hp] = clampByte(tr * (1 - wgt) + qr * wgt);
      head.rgb[hp + 1] = clampByte(tg * (1 - wgt) + qg * wgt);
      head.rgb[hp + 2] = clampByte(tb * (1 - wgt) + qb * wgt);
    }
  }
}

async function buildRgbaPatch(part, box, targetW, targetH, {
  srcSkin = null,
  dstSkin = null,
  gradeStrength = 0.85,
  ellipticalFeather = false,
  plateauR = 0.65,
  featherRx = 0.48,
  featherRy = 0.46,
  blurSigma = 2.0,
} = {}) {
  const { x0, y0, bw, bh } = box;
  const cropRgb = Buffer.alloc(bw * bh * 3);
  const cropAlpha = Buffer.alloc(bw * bh);

  for (let y = 0; y < bh; y++) {
    for (let x = 0; x < bw; x++) {
      const si = (y0 + y) * part.w + (x0 + x);
      const sp = si * part.c;
      const di = y * bw + x;
      cropRgb[di * 3] = part.data[sp];
      cropRgb[di * 3 + 1] = part.data[sp + 1];
      cropRgb[di * 3 + 2] = part.data[sp + 2];
      cropAlpha[di] = part.alpha[si];
    }
  }

  const graded = srcSkin && dstSkin
    ? regradeSkinRgb(cropRgb, cropAlpha, bw, bh, 3, srcSkin, dstSkin, gradeStrength)
    : cropRgb;

  const resizedRgb = await sharp(graded, { raw: { width: bw, height: bh, channels: 3 } })
    .resize(targetW, targetH, { fit: 'fill', kernel: 'lanczos3' })
    .raw()
    .toBuffer();

  let resizedAlpha = await sharp(cropAlpha, { raw: { width: bw, height: bh, channels: 1 } })
    .toColorspace('b-w')
    .resize(targetW, targetH, { fit: 'fill', kernel: 'lanczos3' })
    .extractChannel(0)
    .raw()
    .toBuffer();

  if (ellipticalFeather) {
    const cx = (targetW - 1) / 2, cy = (targetH - 1) / 2;
    const rx = Math.max(1, targetW * featherRx), ry = Math.max(1, targetH * featherRy);
    const span = Math.max(0.05, 1 - plateauR);
    for (let y = 0; y < targetH; y++) {
      const dy = (y - cy) / ry;
      for (let x = 0; x < targetW; x++) {
        const r = Math.hypot((x - cx) / rx, dy);
        let f = 0;
        if (r <= plateauR) f = 1;
        else if (r < 1) f = 0.5 * (1 + Math.cos(Math.PI * ((r - plateauR) / span)));
        const idx = y * targetW + x;
        resizedAlpha[idx] = Math.round(resizedAlpha[idx] * f);
      }
    }
  }

  if (blurSigma > 0) {
    resizedAlpha = await blurMask1Ch(resizedAlpha, targetW, targetH, blurSigma);
  }

  const rgba = Buffer.alloc(targetW * targetH * 4);
  for (let i = 0; i < targetW * targetH; i++) {
    rgba[i * 4] = resizedRgb[i * 3];
    rgba[i * 4 + 1] = resizedRgb[i * 3 + 1];
    rgba[i * 4 + 2] = resizedRgb[i * 3 + 2];
    rgba[i * 4 + 3] = resizedAlpha[i];
  }
  return sharp(rgba, { raw: { width: targetW, height: targetH, channels: 4 } }).png().toBuffer();
}

/**
 * Renders a 3D studio-lit anatomical human neck (with cylindrical shading, chin cast-shadow,
 * sternocleidomastoid contour, and skin micro-pore grain) + woven-fabric crew-neck torso
 * (or loads photographic `bust-masc.png` / `bust-fem.png` when present in `assets/`).
 */
async function loadPhotoBustTemplate(isFeminine) {
  const file = path.join(BUST_ASSETS_DIR, isFeminine ? 'bust-fem.jpg' : 'bust-masc.jpg');
  if (!fs.existsSync(file)) return null;
  if (bustCache.has(file)) return bustCache.get(file);

  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: c } = info;
  const br = data[(12 * w + 12) * c], bg = data[(12 * w + 12) * c + 1], bb = data[(12 * w + 12) * c + 2];

  // Segment dark studio background via border flood-fill so dark shirt shadows inside torso stay 100% opaque!
  const visited = new Uint8Array(w * h);
  const isBg = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let qh = 0, qt = 0;
  const isBgPixel = (p) => {
    const r = data[p], g = data[p + 1], b = data[p + 2];
    // Never classify warm skin (`r - b >= 12`) as dark neutral background, preserving shadowed neck sides!
    if (r - b >= 12) return false;
    return Math.hypot(r - br, g - bg, b - bb) < 16;
  };
  const trySeed = (x, y) => {
    const idx = y * w + x;
    if (visited[idx]) return;
    if (isBgPixel(idx * c)) {
      visited[idx] = 1; isBg[idx] = 1; queue[qt++] = idx;
    }
  };
  for (let x = 0; x < w; x++) trySeed(x, 0);
  for (let y = 0; y < Math.floor(h * 0.85); y++) { trySeed(0, y); trySeed(w - 1, y); }
  while (qh < qt) {
    const cur = queue[qh++];
    const cx = cur % w, cy = (cur - cx) / w;
    for (const nb of [cx > 0 ? cur - 1 : -1, cx + 1 < w ? cur + 1 : -1, cy > 0 ? cur - w : -1, cy + 1 < h ? cur + w : -1]) {
      if (nb < 0 || visited[nb]) continue;
      if (isBgPixel(nb * c)) {
        visited[nb] = 1; isBg[nb] = 1; queue[qt++] = nb;
      }
    }
  }

  let topY = h;
  for (let y = 0; y < h; y++) {
    let fg = 0;
    for (let x = 0; x < w; x++) if (!isBg[y * w + x]) fg++;
    if (fg > 60) { topY = y; break; }
  }

  // Measure neck width & center 28px below top cut, plus median neck skin RGB and shirt RGB.
  const measureY = Math.min(h - 1, topY + 28);
  let nx0 = w, nx1 = -1;
  for (let x = 0; x < w; x++) {
    if (!isBg[measureY * w + x]) {
      if (x < nx0) nx0 = x;
      if (x > nx1) nx1 = x;
    }
  }
  const neckW = Math.max(120, nx1 - nx0 + 1);
  const neckCx = (nx0 + nx1) / 2;

  let sr = 0, sg = 0, sb = 0, sn = 0;
  let tr = 0, tg = 0, tb = 0, tn = 0;
  for (let y = topY + 12; y < h; y += 3) {
    for (let x = 0; x < w; x += 3) {
      const i = y * w + x;
      if (isBg[i]) continue;
      const p = i * c;
      const r = data[p], g = data[p + 1], b = data[p + 2];
      const sat = Math.max(r, g, b) - Math.min(r, g, b);
      if (r > b + 14 && sat >= 18 && y < topY + 220) {
        sr += r; sg += g; sb += b; sn++;
      } else if (sat < 16 && y > h - 220) {
        tr += r; tg += g; tb += b; tn++;
      }
    }
  }
  const refSkin = sn > 10 ? { r: sr / sn, g: sg / sn, b: sb / sn } : { r: 175, g: 132, b: 108 };
  const refShirt = tn > 10 ? { r: tr / tn, g: tg / tn, b: tb / tn } : { r: 90, g: 93, b: 99 };

  const rawAlpha = Buffer.alloc(w * h);
  for (let i = 0; i < w * h; i++) rawAlpha[i] = isBg[i] ? 0 : 255;
  const smoothAlpha = await blurMask1Ch(rawAlpha, w, h, 1.8);

  const tpl = { data, alpha: smoothAlpha, w, h, c, topY, neckW, neckCx, refSkin, refShirt };
  bustCache.set(file, tpl);
  return tpl;
}

async function buildPhotorealBustPng(w, h, headCx, chinY, headW, isFeminine, skinRgb, shirtIdx) {
  const shirt = SHIRT_PALETTES[Math.abs(shirtIdx) % SHIRT_PALETTES.length];
  const tpl = await loadPhotoBustTemplate(isFeminine);

  if (tpl) {
    // Scale template so its photographic neck matches the head's anatomical neck width,
    // and tuck `topY` cleanly behind the chin/jawline (`chinY - headW * 0.22`)!
    const desiredNeckW = headW * (isFeminine ? 0.44 : 0.50);
    const scale = desiredNeckW / tpl.neckW;
    const cropH = tpl.h - tpl.topY;
    const scaledW = Math.round(tpl.w * scale);
    const scaledH = Math.round(cropH * scale);

    // Recolor neck skin -> `skinRgb` and neutral grey cotton shirt -> `shirt` before resizing.
    const cropRgba = Buffer.alloc(tpl.w * cropH * 4);
    const kSr = Math.min(1.55, Math.max(0.42, (skinRgb.r * 0.94) / Math.max(30, tpl.refSkin.r)));
    const kSg = Math.min(1.55, Math.max(0.42, (skinRgb.g * 0.93) / Math.max(30, tpl.refSkin.g)));
    const kSb = Math.min(1.55, Math.max(0.42, (skinRgb.b * 0.92) / Math.max(30, tpl.refSkin.b)));
    const kTr = shirt.r / Math.max(25, tpl.refShirt.r);
    const kTg = shirt.g / Math.max(25, tpl.refShirt.g);
    const kTb = shirt.b / Math.max(25, tpl.refShirt.b);

    for (let y = 0; y < cropH; y++) {
      const sy = tpl.topY + y;
      // Soft under-chin cast shadow on upper neck (`y = 0..115` in template coords)
      const chinShadow = 0.72 + 0.28 * smoothstep(25, 130, y);
      for (let x = 0; x < tpl.w; x++) {
        const si = sy * tpl.w + x;
        const di = (y * tpl.w + x) * 4;
        const a = tpl.alpha[si];
        if (a === 0) continue;
        const sp = si * tpl.c;
        const r = tpl.data[sp], g = tpl.data[sp + 1], b = tpl.data[sp + 2];
        const sat = Math.max(r, g, b) - Math.min(r, g, b);
        const skinWeight = smoothstep(4, 20, (r - b) + sat * 0.35);

        const nr = r * kSr * chinShadow;
        const ng = g * kSg * chinShadow;
        const nb = b * kSb * chinShadow;
        const sr = r * kTr;
        const sg = g * kTg;
        const sb = b * kTb;

        cropRgba[di] = clampByte(sr * (1 - skinWeight) + nr * skinWeight);
        cropRgba[di + 1] = clampByte(sg * (1 - skinWeight) + ng * skinWeight);
        cropRgba[di + 2] = clampByte(sb * (1 - skinWeight) + nb * skinWeight);
        cropRgba[di + 3] = a;
      }
    }

    // Ensure bottom extends all the way to `h` even if `scale < 1`, preserving symmetric center X.
    const dstLeft = Math.round(headCx - (tpl.w * 0.5) * scale);
    const dstTop = Math.round(chinY - headW * (isFeminine ? 0.23 : 0.25));
    const neededH = Math.max(scaledH, h - dstTop + 8);
    const resizedBust = await sharp(cropRgba, { raw: { width: tpl.w, height: cropH, channels: 4 } })
      .resize(scaledW, neededH, { fit: 'fill', kernel: 'lanczos3' })
      .png()
      .toBuffer();

    return sharp({
      create: { width: w, height: h, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
    })
      .composite([{ input: resizedBust, left: dstLeft, top: dstTop }])
      .png()
      .toBuffer();
  }

  // Realistic 3D cylindrical studio-lit pixel-shader neck + textured cotton shirt
  const rgba = Buffer.alloc(w * h * 4);
  const neckHalfW = headW * (isFeminine ? 0.215 : 0.255);
  const neckTop = Math.round(chinY - headW * 0.20);
  const collarCenterY = chinY + headW * (isFeminine ? 0.21 : 0.18);
  const shoulderHalfW = headW * (isFeminine ? 1.12 : 1.28);

  // Fast deterministic hash noise for natural skin pores & cotton fabric weave
  const hashNoise = (x, y) => {
    let n = (x * 374761393 + y * 668265263) | 0;
    n = ((n ^ (n >> 13)) * 1274126177) | 0;
    return ((n ^ (n >> 16)) & 255) / 255 - 0.5;
  };

  for (let y = Math.max(0, neckTop); y < h; y++) {
    // Neck flares smoothly into trapezius muscles above collarbone
    const tNeck = Math.max(0, (y - neckTop) / Math.max(1, collarCenterY - neckTop));
    const trapeziusFlare = Math.pow(Math.max(0, tNeck - 0.45) / 0.55, 2.0) * headW * 0.20;
    const curNeckHalf = neckHalfW + trapeziusFlare;

    for (let x = 0; x < w; x++) {
      const dx = x - headCx;
      const absDx = Math.abs(dx);

      // Shoulder dome curve: y_shoulder(dx)
      const sxNorm = absDx / shoulderHalfW;
      const collarDip = Math.exp(-(dx * dx) / (2 * Math.pow(neckHalfW * 1.18, 2))) * headW * 0.15;
      const shoulderSlope = Math.pow(Math.min(1.5, sxNorm), 1.75) * headW * 0.42;
      const shirtSurfaceY = collarCenterY - headW * 0.06 + collarDip + shoulderSlope;

      const inShirt = sxNorm <= 1.08 && y >= shirtSurfaceY - 2;
      const inNeck = y >= neckTop && y <= collarCenterY + headW * 0.22 && absDx <= curNeckHalf + 2;

      if (!inShirt && !inNeck) continue;
      const idx = (y * w + x) * 4;
      const grain = hashNoise(x, y);

      if (inShirt) {
        const edgeA = smoothstep(1.08, 1.01, sxNorm) * smoothstep(shirtSurfaceY - 2, shirtSurfaceY + 2.5, y);
        // Collar rib rim (`0..11px` below shirtSurfaceY near neck)
        const distFromCollar = y - shirtSurfaceY;
        const nearCollar = absDx < neckHalfW * 1.48 && distFromCollar < 15;
        // 3D studio top-front falloff + subtle shoulder fold shading + cotton weave micro-grain
        const cylLight = 1.08 - 0.28 * Math.pow(sxNorm, 1.5) - 0.14 * Math.min(1, distFromCollar / (headW * 0.65));
        const foldWave = 1 + 0.035 * Math.sin(dx * 0.045 + y * 0.018);
        const ribShade = nearCollar
          ? (distFromCollar < 11 ? 1.08 : 0.78)
          : 1.0;
        const weave = grain * 4.5 + hashNoise(x >> 1, y >> 1) * 3.0;
        const mult = cylLight * foldWave * ribShade;

        rgba[idx] = clampByte(shirt.r * mult + weave);
        rgba[idx + 1] = clampByte(shirt.g * mult + weave);
        rgba[idx + 2] = clampByte(shirt.b * mult + weave);
        rgba[idx + 3] = Math.round(edgeA * 255);
      } else if (inNeck) {
        const nx = dx / Math.max(1, curNeckHalf);
        const edgeA = smoothstep(curNeckHalf + 2, curNeckHalf - 2.5, absDx);
        // Realistic cast shadow under chin (`chinY`) + 3D cylindrical neck shading + subtle tendon contour
        const distBelowChin = (y - chinY) / Math.max(1, headW * 0.24);
        const chinShadow = 0.64 + 0.34 * smoothstep(-0.18, 0.52, distBelowChin - 0.14 * (1 - nx * nx));
        const cylShade = 1.03 - 0.24 * (nx * nx);
        const tendon = 1 - 0.035 * Math.exp(-Math.pow(Math.abs(nx) - 0.38, 2) / 0.025) * smoothstep(0, 0.8, tNeck);
        const skinLight = chinShadow * cylShade * tendon;
        const pore = grain * 3.2;

        rgba[idx] = clampByte(skinRgb.r * skinLight + pore);
        rgba[idx + 1] = clampByte(skinRgb.g * skinLight * 0.99 + pore);
        rgba[idx + 2] = clampByte(skinRgb.b * skinLight * 0.98 + pore);
        rgba[idx + 3] = Math.round(edgeA * 255);
      }
    }
  }
  return sharp(rgba, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
}

export async function composeAvatar(picks = {}, options = {}) {
  const dir = partsDir();
  const bgRgb = parseBgRgb(options.backgroundColor);

  const genderIdx = Number(picks.gender ?? 0);
  const faceShapeIdx = Number(picks.face_shape ?? 0);
  const skinIdx = Number(picks.skin ?? 0);
  const earsIdx = Number(picks.ears ?? 0);
  const eyesIdx = Number(picks.eyes ?? 0);
  const eyebrowsIdx = Number(picks.eyebrows ?? 0);
  const noseIdx = Number(picks.nose ?? 0);
  const mouthIdx = Number(picks.mouth ?? 0);
  const facialHairIdx = Number(picks.facial_hair ?? 0);
  const hairIdx = Number(picks.hair ?? 0);
  const isFeminine = genderIdx >= 8 && genderIdx <= 15;

  const [basePart, targetSkin, widthFactor] = await Promise.all([
    loadSkinOrHeadPart(variantFile(dir, 'gender', genderIdx), { maxBgSat: 18, decontaminateBrightBg: true }),
    getTargetSkinTone(dir, skinIdx),
    getFaceShapeWidthFactor(dir, faceShapeIdx),
  ]);

  const baseSkin = measurePatchSkin(basePart.data, basePart.alpha, basePart.w, basePart.h, basePart.c, {
    x0: basePart.x0 + Math.floor(basePart.bw * 0.22),
    x1: basePart.x0 + Math.floor(basePart.bw * 0.78),
    y0: basePart.y0 + Math.floor(basePart.bh * 0.16),
    y1: basePart.y0 + Math.floor(basePart.bh * 0.56),
  });

  const effectiveSkin = {
    r: baseSkin.r * 0.22 + targetSkin.r * 0.78,
    g: baseSkin.g * 0.22 + targetSkin.g * 0.78,
    b: baseSkin.b * 0.22 + targetSkin.b * 0.78,
  };

  const headH = Math.round(CANVAS_H * 0.495);
  const rawAspect = basePart.bw / Math.max(1, basePart.bh);
  const headW = Math.round(headH * Math.min(0.82, Math.max(0.69, rawAspect)) * widthFactor);
  const headCx = Math.round(CANVAS_W * 0.5);
  const headTop = Math.round(CANVAS_H * 0.16);
  const headLeft = Math.round(headCx - headW / 2);
  const chinY = headTop + headH;

  // 1. Prepare base head (ear-trimmed, scalp-glare suppressed, base features neutralized).
  const head = await prepareBaseHeadRgba(basePart, headW, headH, baseSkin, effectiveSkin);

  // 2. Quotient-clone `eyes`, `eyebrows`, `nose`, and `mouth` directly onto `head`!
  const [eyesPart, browsPart, nosePart, mouthPart] = await Promise.all([
    loadSkinOrHeadPart(variantFile(dir, 'eyes', eyesIdx), { maxBgSat: 14 }),
    loadSkinOrHeadPart(variantFile(dir, 'eyebrows', eyebrowsIdx), { maxBgSat: 18 }),
    loadSkinOrHeadPart(variantFile(dir, 'nose', noseIdx), { maxBgSat: 18 }),
    loadSkinOrHeadPart(variantFile(dir, 'mouth', mouthIdx), { maxBgSat: 18 }),
  ]);

  await cloneFeatureOntoHead(head, eyesPart, 0.79, 0.485, {
    maxHeightFrac: 0.34, plateauR: 0.65, featherRx: 0.48, featherRy: 0.36, horizExp: 2.5, preserveFeatureChroma: true,
  });
  await cloneFeatureOntoHead(head, browsPart, 0.79, 0.402, {
    maxHeightFrac: 0.18, plateauR: 0.52, featherRx: 0.49, featherRy: 0.34, horizExp: 2.8, preserveFeatureChroma: false,
  });
  await cloneFeatureOntoHead(head, nosePart, 0.31, 0.595, {
    maxHeightFrac: 0.30, plateauR: 0.52, featherRx: 0.43, featherRy: 0.42, preserveFeatureChroma: false,
  });
  await cloneFeatureOntoHead(head, mouthPart, 0.45, 0.770, {
    maxHeightFrac: 0.23, plateauR: 0.56, featherRx: 0.45, featherRy: 0.39, horizExp: 2.3, preserveFeatureChroma: true,
  });

  const headRgbaBuf = Buffer.alloc(headW * headH * 4);
  for (let i = 0; i < headW * headH; i++) {
    headRgbaBuf[i * 4] = head.rgb[i * 3];
    headRgbaBuf[i * 4 + 1] = head.rgb[i * 3 + 1];
    headRgbaBuf[i * 4 + 2] = head.rgb[i * 3 + 2];
    headRgbaBuf[i * 4 + 3] = head.alpha[i];
  }
  const headPng = await sharp(headRgbaBuf, { raw: { width: headW, height: headH, channels: 4 } }).png().toBuffer();

  const backComposites = [];
  const frontComposites = [];

  // 3. Single proportionate pair of ears tucked flush against trimmed temples.
  const safeEarsIdx = BACK_HEAD_EARS.has(earsIdx + 1) ? 0 : earsIdx;
  const earsFile = variantFile(dir, 'ears', safeEarsIdx);
  if (fs.existsSync(earsFile)) {
    const earsPart = await loadSkinOrHeadPart(earsFile, { maxBgSat: 18, decontaminateBrightBg: true });
    const midX = Math.floor(earsPart.w / 2);
    const margin = Math.floor(earsPart.w * 0.04);
    const findEarBox = (startX, endX) => {
      const sx = Math.max(margin, startX), ex = Math.min(earsPart.w - margin, endX);
      let x0 = ex, x1 = -1, y0 = earsPart.h - margin, y1 = -1;
      for (let y = margin; y < earsPart.h - margin; y++) {
        for (let x = sx; x < ex; x++) {
          const p = (y * earsPart.w + x) * earsPart.c;
          const sat = Math.max(earsPart.data[p], earsPart.data[p + 1], earsPart.data[p + 2]) -
            Math.min(earsPart.data[p], earsPart.data[p + 1], earsPart.data[p + 2]);
          if (earsPart.alpha[y * earsPart.w + x] > 120 && sat >= 16) {
            if (x < x0) x0 = x;
            if (x > x1) x1 = x;
            if (y < y0) y0 = y;
            if (y > y1) y1 = y;
          }
        }
      }
      return x1 - x0 > 18 && y1 - y0 > 28 ? { x0, y0, bw: x1 - x0 + 1, bh: y1 - y0 + 1 } : null;
    };
    const leftBox = findEarBox(0, midX);
    const rightBox = findEarBox(midX, earsPart.w);
    if (leftBox && rightBox) {
      const earSkin = measurePatchSkin(earsPart.data, earsPart.alpha, earsPart.w, earsPart.h, earsPart.c);
      const earTargetH = Math.round(headH * 0.195);
      const earTargetW = Math.max(20, Math.round(earTargetH * (leftBox.bw / leftBox.bh)));
      const earCy = Math.round(headTop + headH * 0.525);

      const [leftEarPng, rightEarPng] = await Promise.all([
        buildRgbaPatch(earsPart, leftBox, earTargetW, earTargetH, {
          srcSkin: earSkin, dstSkin: effectiveSkin, gradeStrength: 0.92,
          ellipticalFeather: true, plateauR: 0.72, featherRx: 0.49, featherRy: 0.49, blurSigma: 1.5,
        }),
        buildRgbaPatch(earsPart, rightBox, earTargetW, earTargetH, {
          srcSkin: earSkin, dstSkin: effectiveSkin, gradeStrength: 0.92,
          ellipticalFeather: true, plateauR: 0.72, featherRx: 0.49, featherRy: 0.49, blurSigma: 1.5,
        }),
      ]);
      // Tucked against trimmed head width (`~0.425 * headW` from center) so ears never stick out wildly!
      const cheekSpan = Math.round(headW * 0.422);
      backComposites.push(
        { input: leftEarPng, left: Math.round(headCx - cheekSpan - earTargetW * 0.54), top: Math.round(earCy - earTargetH / 2) },
        { input: rightEarPng, left: Math.round(headCx + cheekSpan - earTargetW * 0.46), top: Math.round(earCy - earTargetH / 2) },
      );
    }
  }

  // 4. Facial hair — strictly masculine (or explicit `?facial_hair=` override), anatomically bounded.
  const allowBeard = options.forceFacialHair || (!isFeminine && genderIdx <= 7);
  if (allowBeard && facialHairIdx > 0) {
    const fhNum = facialHairIdx + 1;
    const fhFile = variantFile(dir, 'facial_hair', facialHairIdx);
    if (fs.existsSync(fhFile)) {
      const isSkinBeard = SKIN_PATCH_BEARDS.has(fhNum);
      if (isSkinBeard) {
        // Quotient-clone light/heavy stubble directly onto jaw/chin skin so zero patch border exists!
        const fhPart = await loadSkinOrHeadPart(fhFile, { maxBgSat: 18 });
        const stubbleHead = { rgb: Buffer.from(head.rgb), alpha: head.alpha, w: headW, h: headH };
        await cloneFeatureOntoHead(stubbleHead, fhPart, 0.86, 0.81, {
          maxHeightFrac: 0.40, plateauR: 0.52, featherRx: 0.46, featherRy: 0.42,
        });
        // Re-clone mouth lightly so lips remain sharp above stubble.
        await cloneFeatureOntoHead(stubbleHead, mouthPart, 0.45, 0.770, {
          maxHeightFrac: 0.22, plateauR: 0.50, featherRx: 0.42, featherRy: 0.36, preserveFeatureChroma: true,
        });
        const stRgba = Buffer.alloc(headW * headH * 4);
        for (let i = 0; i < headW * headH; i++) {
          stRgba[i * 4] = stubbleHead.rgb[i * 3];
          stRgba[i * 4 + 1] = stubbleHead.rgb[i * 3 + 1];
          stRgba[i * 4 + 2] = stubbleHead.rgb[i * 3 + 2];
          stRgba[i * 4 + 3] = head.alpha[i];
        }
        frontComposites.push({
          input: await sharp(stRgba, { raw: { width: headW, height: headH, channels: 4 } }).png().toBuffer(),
          left: headLeft,
          top: headTop,
        });
      } else {
        const fhPart = await loadMattedHairOrBeard(fhFile, { isWhiteCardBeard: true, variantNum: fhNum });
        const naturalFrac = fhPart.bw / Math.max(1, fhPart.w);
        const isMustacheOnly = fhNum === 8 || fhNum === 23;
        const isSoulPatch = fhNum === 10;

        // Keep mustaches proportional (`<= 0.52 * headW`, never wider than cheeks!).
        const widthFrac = isSoulPatch
          ? 0.20
          : isMustacheOnly
            ? Math.min(0.50, naturalFrac * 0.72)
            : Math.min(0.92, Math.max(0.28, naturalFrac * 1.15));
        const tw = Math.round(headW * widthFrac);
        const th = Math.max(18, Math.round(tw * (fhPart.bh / Math.max(1, fhPart.bw))));

        let fhTop;
        if (isMustacheOnly) {
          fhTop = Math.round(headTop + headH * 0.715 - th / 2);
        } else if (isSoulPatch) {
          fhTop = Math.round(headTop + headH * 0.84 - th / 2);
        } else if (naturalFrac < 0.56) {
          fhTop = Math.round(headTop + headH * 0.805 - th * 0.45);
        } else {
          fhTop = Math.round(headTop + headH * 1.01 - th * 0.83);
        }

        const fhPngRaw = await buildRgbaPatch(
          fhPart,
          { x0: fhPart.x0, y0: fhPart.y0, bw: fhPart.bw, bh: fhPart.bh },
          tw,
          th,
          { blurSigma: 1.0 },
        );
        // Taper upper sideburn tips softly on full beards (`naturalFrac >= 0.56`) so they blend into hair/temples.
        let fhPng = fhPngRaw;
        if (!isMustacheOnly && !isSoulPatch && naturalFrac >= 0.56) {
          const { data: bd } = await sharp(fhPngRaw).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
          const fadeRows = Math.max(12, Math.round(th * 0.42));
          for (let y = 0; y < fadeRows; y++) {
            const f = smoothstep(0, fadeRows, y);
            for (let x = 0; x < tw; x++) {
              bd[(y * tw + x) * 4 + 3] = Math.round(bd[(y * tw + x) * 4 + 3] * f);
            }
          }
          fhPng = await sharp(bd, { raw: { width: tw, height: th, channels: 4 } }).png().toBuffer();
        }
        frontComposites.push({ input: fhPng, left: Math.round(headCx - tw / 2), top: fhTop });
      }
    }
  }

  // 5. Hair — vignette-compensated matting + 3-family hairline placement + subtle forehead shadow!
  const hairNum = hairIdx + 1;
  if (hairNum !== 1) {
    const hairFile = variantFile(dir, 'hair', hairIdx);
    if (fs.existsSync(hairFile)) {
      const isShortBangs = SHORT_BANGS_HAIR.has(hairNum);
      const isCurtainWig = LONG_CURTAIN_HAIR.has(hairNum);
      const hairPart = await loadMattedHairOrBeard(hairFile, { isWhiteCardBeard: false, variantNum: hairNum });

      const isAfro = hairNum === 14;
      const isLongBack = hairNum === 11 || hairNum === 15 || hairNum === 16;
      const widthScale = isCurtainWig
        ? 1.52
        : isShortBangs
          ? 1.15
          : isAfro
            ? 1.36
            : isLongBack
              ? 1.16
              : 1.11;
      const tw = Math.round(headW * widthScale);
      const th = Math.round(tw * (hairPart.bh / Math.max(1, hairPart.bw)));
      const hairLeft = Math.round(headCx - tw / 2);
      const hairTop = Math.round(
        headTop - headH * (isAfro ? 0.21 : isCurtainWig ? 0.12 : hairNum === 3 ? 0.125 : isShortBangs ? 0.095 : 0.10),
      );

      const fullHairPng = await buildRgbaPatch(
        hairPart,
        { x0: hairPart.x0, y0: hairPart.y0, bw: hairPart.bw, bh: hairPart.bh },
        tw,
        th,
        { blurSigma: 1.0 },
      );

      // Back hair drape behind head & shoulders
      backComposites.unshift({ input: fullHairPng, left: hairLeft, top: hairTop });

      const { data: capData } = await sharp(fullHairPng).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

      if (isShortBangs) {
        // Family A (#3, #4): keep natural photographic bangs on forehead; clear below brow arch.
        const browLineInHair = headTop + headH * (hairNum === 3 ? 0.31 : 0.355) - hairTop;
        const eyeCxInHair = headCx - hairLeft;
        const clearRx = headW * 0.38;
        const cutMask = Buffer.alloc(tw * th);
        for (let y = 0; y < th; y++) {
          for (let x = 0; x < tw; x++) {
            let keep = 1;
            if (y > browLineInHair) {
              const dx = Math.abs(x - eyeCxInHair) / clearRx;
              if (dx < 1.0) {
                const depth = smoothstep(browLineInHair, browLineInHair + headH * 0.07, y);
                const horiz = 1 - smoothstep(0.75, 1.0, dx);
                keep = 1 - depth * horiz;
              }
            }
            cutMask[y * tw + x] = Math.round(capData[(y * tw + x) * 4 + 3] * keep);
          }
        }
        const softCut = await blurMask1Ch(cutMask, tw, th, 3.0);
        for (let i = 0; i < tw * th; i++) capData[i * 4 + 3] = softCut[i];
      } else {
        // Family B (curtain wigs #5..#10) & Family C (crown domes #2, #12..#24):
        // Seat hairline lower (`cy=0.61, ry=0.35` -> hairline at `0.26 * headH`, covering the entire
        // upper bald cranium completely!) while keeping eyes/brows/cheeks 100% clear.
        const faceCxInHair = headCx - hairLeft;
        const faceCyInHair = headTop + headH * (isCurtainWig ? 0.58 : 0.61) - hairTop;
        const faceRx = headW * (isCurtainWig ? 0.425 : 0.435);
        const faceRy = headH * (isCurtainWig ? 0.38 : 0.355);
        const cutMask = Buffer.alloc(tw * th);

        for (let y = 0; y < th; y++) {
          for (let x = 0; x < tw; x++) {
            const dx = (x - faceCxInHair) / faceRx;
            const dy = (y - faceCyInHair) / faceRy;
            const r = Math.hypot(dx, dy);
            let keep = 1;
            if (!isCurtainWig && y > faceCyInHair - faceRy * 0.08 && Math.abs(dx) < 1.12) {
              keep = 0;
            } else if (r < 0.84) {
              keep = 0;
            } else if (r < 1.06) {
              keep = smoothstep(0.84, 1.06, r);
            }
            cutMask[y * tw + x] = Math.round(capData[(y * tw + x) * 4 + 3] * keep);
          }
        }
        const softCut = await blurMask1Ch(cutMask, tw, th, 4.0);
        for (let i = 0; i < tw * th; i++) capData[i * 4 + 3] = softCut[i];
      }

      // Subtle sub-hairline cast shadow onto forehead (`8px` downward offset at 16% warm multiply)
      const shadowMask = Buffer.alloc(tw * th);
      for (let i = 0; i < tw * th; i++) shadowMask[i] = Math.round(capData[i * 4 + 3] * 0.17);
      const blurredShadow = await blurMask1Ch(shadowMask, tw, th, 6.0);
      const shadowRgba = Buffer.alloc(tw * th * 4);
      for (let i = 0; i < tw * th; i++) {
        shadowRgba[i * 4] = 28;
        shadowRgba[i * 4 + 1] = 18;
        shadowRgba[i * 4 + 2] = 14;
        shadowRgba[i * 4 + 3] = blurredShadow[i];
      }
      const shadowPng = await sharp(shadowRgba, { raw: { width: tw, height: th, channels: 4 } }).png().toBuffer();
      const capPng = await sharp(capData, { raw: { width: tw, height: th, channels: 4 } }).png().toBuffer();

      frontComposites.push(
        { input: shadowPng, left: hairLeft, top: hairTop + 7 },
        { input: capPng, left: hairLeft, top: hairTop },
      );
    }
  }

  // Studio radial lighting backdrop
  const hiR = clampByte(bgRgb.r + 24), hiG = clampByte(bgRgb.g + 26), hiB = clampByte(bgRgb.b + 32);
  const backdropSvg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${CANVAS_W}" height="${CANVAS_H}">` +
      `<defs><radialGradient id="bg" cx="50%" cy="40%" r="64%">` +
      `<stop offset="0%" stop-color="rgb(${hiR},${hiG},${hiB})"/>` +
      `<stop offset="100%" stop-color="rgb(${bgRgb.r},${bgRgb.g},${bgRgb.b})"/>` +
      `</radialGradient></defs>` +
      `<rect width="${CANVAS_W}" height="${CANVAS_H}" fill="url(#bg)"/>` +
      `</svg>`,
  );

  // 6. Photorealistic 3D studio-lit bust (neck + collarbone + textured cotton shirt)
  const bustPng = await buildPhotorealBustPng(
    CANVAS_W,
    CANVAS_H,
    headCx,
    chinY,
    headW,
    isFeminine,
    effectiveSkin,
    genderIdx * 5 + hairIdx * 3 + faceShapeIdx,
  );

  const clampLayer = ({ input, left, top }) => ({ input, left: Math.round(left), top: Math.round(top) });
  const allLayers = [
    { input: backdropSvg, left: 0, top: 0 },
    ...backComposites.map(clampLayer),
    { input: bustPng, left: 0, top: 0 },
    { input: headPng, left: headLeft, top: headTop },
    ...frontComposites.map(clampLayer),
  ];

  return sharp({
    create: { width: CANVAS_W, height: CANVAS_H, channels: 3, background: bgRgb },
  })
    .composite(allLayers)
    .sharpen({ sigma: 0.65, m1: 0.6, m2: 1.2 })
    .removeAlpha()
    .png({ compressionLevel: 6 })
    .toBuffer();
}
