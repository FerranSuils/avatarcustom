import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { avatarsDir } from './realCatalog.js';

// Real-time continuous photorealistic face synthesizer:
// Combines exact 478-point MediaPipe facial landmarks (`assets/avatars/landmarks.json`)
// across the studio DNI portrait bank via:
//   1. Multi-donor 4-level Burt-Adelson Laplacian Pyramid blending (eyes+brows, nose, mouth)
//      with sub-pixel similarity alignment and local Reinhard skin mean/variance matching.
//   2. Continuous 9-DOF diffeomorphic 2D anatomical facial morphing (jaw taper, chin length,
//      cranium width, eye spacing, eye scale/tilt, brow arch, nose width/tip, mouth width/fullness/smile).
//   3. Continuous photometric grading (iris color, hair shade, unified face+neck skin melanin/undertone,
//      and garment tone) on a crisp white (#F7F7F7) DNI studio background.

let cachedLandmarks = null;
let cachedLmMtime = -1;
const decodedPortraitCache = new Map();
const PORTRAIT_CACHE_MAX = 24;

export function loadLandmarks() {
  const file = path.join(avatarsDir(), 'landmarks.json');
  if (!fs.existsSync(file)) return null;
  const mtime = fs.statSync(file).mtimeMs;
  if (cachedLandmarks && mtime === cachedLmMtime) return cachedLandmarks;
  cachedLandmarks = JSON.parse(fs.readFileSync(file, 'utf8'));
  cachedLmMtime = mtime;
  return cachedLandmarks;
}

async function loadPortraitRgb(entry) {
  const key = entry.path;
  if (decodedPortraitCache.has(key)) return decodedPortraitCache.get(key);
  const { data, info } = await sharp(entry.path)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const val = { data, w: info.width, h: info.height, c: info.channels };
  if (decodedPortraitCache.size >= PORTRAIT_CACHE_MAX) {
    decodedPortraitCache.delete(decodedPortraitCache.keys().next().value);
  }
  decodedPortraitCache.set(key, val);
  return val;
}

function clampByte(v) {
  return v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
}

function smoothstep(e0, e1, x) {
  if (e0 > e1) return 1 - smoothstep(e1, e0, x);
  const t = Math.min(1, Math.max(0, (x - e0) / Math.max(1e-5, e1 - e0)));
  return t * t * (3 - 2 * t);
}

/** Deterministic PRNG stream in [0, 1) and signed [-1, +1] for a seed. */
function makeSeedRng(seed) {
  let counter = 0;
  let buf = Buffer.alloc(0);
  let offset = 0;
  const nextU32 = () => {
    if (offset + 4 > buf.length) {
      buf = crypto.createHash('sha256').update(`real-synth-v1|${seed}|${counter++}`).digest();
      offset = 0;
    }
    const v = buf.readUInt32BE(offset);
    offset += 4;
    return v;
  };
  const float01 = () => nextU32() / 4294967296;
  const signed = () => float01() * 2 - 1;
  // Smooth bell-shaped random in [-1, 1] (average of 2 uniforms -> triangular distribution)
  const bell = () => (float01() + float01()) - 1;
  const int = (n) => nextU32() % n;
  return { float01, signed, bell, int };
}

/** Bilinear RGB sampler from a 3-channel Uint8/Float32 buffer. */
function sampleBilinear(buf, w, h, c, fx, fy, out, outIdx) {
  const x = Math.min(w - 1.001, Math.max(0, fx));
  const y = Math.min(h - 1.001, Math.max(0, fy));
  const x0 = x | 0;
  const y0 = y | 0;
  const dx = x - x0;
  const dy = y - y0;
  const w00 = (1 - dx) * (1 - dy);
  const w10 = dx * (1 - dy);
  const w01 = (1 - dx) * dy;
  const w11 = dx * dy;

  const p00 = (y0 * w + x0) * c;
  const p10 = p00 + c;
  const p01 = p00 + w * c;
  const p11 = p01 + c;

  out[outIdx] = buf[p00] * w00 + buf[p10] * w10 + buf[p01] * w01 + buf[p11] * w11;
  out[outIdx + 1] = buf[p00 + 1] * w00 + buf[p10 + 1] * w10 + buf[p01 + 1] * w01 + buf[p11 + 1] * w11;
  out[outIdx + 2] = buf[p00 + 2] * w00 + buf[p10 + 2] * w10 + buf[p01 + 2] * w01 + buf[p11 + 2] * w11;
}

// ---------------------------------------------------------------------------
// 4-Level Burt-Adelson Multi-Band Laplacian Pyramid (Float32, separable 5-tap)
// ---------------------------------------------------------------------------

function blur5Tap(src, w, h, ch) {
  const tmp = new Float32Array(w * h * ch);
  const dst = new Float32Array(w * h * ch);
  // Horizontal [1, 4, 6, 4, 1] / 16
  for (let y = 0; y < h; y++) {
    const row = y * w;
    for (let x = 0; x < w; x++) {
      const xm2 = Math.max(0, x - 2), xm1 = Math.max(0, x - 1);
      const xp1 = Math.min(w - 1, x + 1), xp2 = Math.min(w - 1, x + 2);
      const o = (row + x) * ch;
      for (let k = 0; k < ch; k++) {
        tmp[o + k] =
          (src[(row + xm2) * ch + k] +
            4 * src[(row + xm1) * ch + k] +
            6 * src[(row + x) * ch + k] +
            4 * src[(row + xp1) * ch + k] +
            src[(row + xp2) * ch + k]) *
          0.0625;
      }
    }
  }
  // Vertical [1, 4, 6, 4, 1] / 16
  for (let y = 0; y < h; y++) {
    const ym2 = Math.max(0, y - 2) * w, ym1 = Math.max(0, y - 1) * w;
    const y0 = y * w;
    const yp1 = Math.min(h - 1, y + 1) * w, yp2 = Math.min(h - 1, y + 2) * w;
    for (let x = 0; x < w; x++) {
      const o = (y0 + x) * ch;
      for (let k = 0; k < ch; k++) {
        dst[o + k] =
          (tmp[(ym2 + x) * ch + k] +
            4 * tmp[(ym1 + x) * ch + k] +
            6 * tmp[(y0 + x) * ch + k] +
            4 * tmp[(yp1 + x) * ch + k] +
            tmp[(yp2 + x) * ch + k]) *
          0.0625;
      }
    }
  }
  return dst;
}

function pyrDown(src, w, h, ch) {
  const blurred = blur5Tap(src, w, h, ch);
  const dw = Math.max(2, (w + 1) >> 1);
  const dh = Math.max(2, (h + 1) >> 1);
  const dst = new Float32Array(dw * dh * ch);
  for (let y = 0; y < dh; y++) {
    const sy = Math.min(h - 1, y * 2);
    for (let x = 0; x < dw; x++) {
      const sx = Math.min(w - 1, x * 2);
      const so = (sy * w + sx) * ch;
      const doff = (y * dw + x) * ch;
      for (let k = 0; k < ch; k++) dst[doff + k] = blurred[so + k];
    }
  }
  return { data: dst, w: dw, h: dh };
}

function pyrUp(src, sw, sh, dw, dh, ch) {
  // Bilinear upsample to (dw, dh) followed by gentle 5-tap smoothing
  const up = new Float32Array(dw * dh * ch);
  for (let y = 0; y < dh; y++) {
    const fy = Math.min(sh - 1.001, Math.max(0, y * 0.5));
    const y0 = fy | 0;
    const dy = fy - y0;
    const y1 = Math.min(sh - 1, y0 + 1);
    for (let x = 0; x < dw; x++) {
      const fx = Math.min(sw - 1.001, Math.max(0, x * 0.5));
      const x0 = fx | 0;
      const dx = fx - x0;
      const x1 = Math.min(sw - 1, x0 + 1);
      const w00 = (1 - dx) * (1 - dy), w10 = dx * (1 - dy);
      const w01 = (1 - dx) * dy, w11 = dx * dy;
      const p00 = (y0 * sw + x0) * ch, p10 = (y0 * sw + x1) * ch;
      const p01 = (y1 * sw + x0) * ch, p11 = (y1 * sw + x1) * ch;
      const o = (y * dw + x) * ch;
      for (let k = 0; k < ch; k++) {
        up[o + k] = src[p00 + k] * w00 + src[p10 + k] * w10 + src[p01 + k] * w01 + src[p11 + k] * w11;
      }
    }
  }
  return blur5Tap(up, dw, dh, ch);
}

function buildGaussianPyr(buf, w, h, ch, levels) {
  const pyr = [{ data: buf, w, h }];
  for (let l = 1; l <= levels; l++) {
    const prev = pyr[l - 1];
    pyr.push(pyrDown(prev.data, prev.w, prev.h, ch));
  }
  return pyr;
}

function buildLaplacianPyr(buf, w, h, ch, levels) {
  const gPyr = buildGaussianPyr(buf, w, h, ch, levels);
  const lPyr = [];
  for (let l = 0; l < levels; l++) {
    const cur = gPyr[l];
    const next = gPyr[l + 1];
    const up = pyrUp(next.data, next.w, next.h, cur.w, cur.h, ch);
    const lap = new Float32Array(cur.w * cur.h * ch);
    for (let i = 0; i < lap.length; i++) lap[i] = cur.data[i] - up[i];
    lPyr.push({ data: lap, w: cur.w, h: cur.h });
  }
  lPyr.push(gPyr[levels]); // coarsest low-pass residual
  return lPyr;
}

function collapseLaplacianPyr(lPyr, ch) {
  let cur = lPyr[lPyr.length - 1];
  for (let l = lPyr.length - 2; l >= 0; l--) {
    const target = lPyr[l];
    const up = pyrUp(cur.data, cur.w, cur.h, target.w, target.h, ch);
    const sum = new Float32Array(target.w * target.h * ch);
    for (let i = 0; i < sum.length; i++) sum[i] = target.data[i] + up[i];
    cur = { data: sum, w: target.w, h: target.h };
  }
  return cur.data;
}

// ---------------------------------------------------------------------------
// Donor Alignment + Local Skin Statistics Matching + Region Masks
// ---------------------------------------------------------------------------

function eyeMetrics(lm) {
  const dx = lm.rightPupil[0] - lm.leftPupil[0];
  const dy = lm.rightPupil[1] - lm.leftPupil[1];
  return {
    ipd: Math.hypot(dx, dy),
    angle: Math.atan2(dy, dx),
    midX: (lm.leftPupil[0] + lm.rightPupil[0]) * 0.5,
    midY: (lm.leftPupil[1] + lm.rightPupil[1]) * 0.5,
  };
}

/**
 * Resamples a donor portrait onto Base A's facial ROI `(rx0, ry0, rw, rh)` using an exact
 * landmark similarity transform anchored at `anchorA` -> `anchorD`, then matches the donor's
 * local peri-feature skin mean & contrast to Base A so skin transitions are 100% invisible.
 */
function alignAndMatchDonor(baseRoi, donorImg, rw, rh, rx0, ry0, lmA, lmD, mode, maskBuf) {
  const mA = eyeMetrics(lmA);
  const mD = eyeMetrics(lmD);
  const scaleX = mD.ipd / Math.max(1, mA.ipd);
  let scaleY = scaleX;
  let ancAX, ancAY, ancDX, ancDY;

  if (mode === 'eyes') {
    ancAX = mA.midX; ancAY = mA.midY;
    ancDX = mD.midX; ancDY = mD.midY;
  } else if (mode === 'nose') {
    ancAX = (lmA.noseBridge[0] + lmA.noseBot[0]) * 0.5;
    ancAY = (lmA.noseBridge[1] + lmA.noseBot[1]) * 0.5;
    ancDX = (lmD.noseBridge[0] + lmD.noseBot[0]) * 0.5;
    ancDY = (lmD.noseBridge[1] + lmD.noseBot[1]) * 0.5;
    const nhA = Math.max(20, lmA.noseBot[1] - lmA.noseBridge[1]);
    const nhD = Math.max(20, lmD.noseBot[1] - lmD.noseBridge[1]);
    scaleY = nhD / nhA;
  } else {
    ancAX = lmA.mouthCenter[0]; ancAY = lmA.mouthCenter[1];
    ancDX = lmD.mouthCenter[0]; ancDY = lmD.mouthCenter[1];
  }

  const dAngle = mD.angle - mA.angle;
  const cosA = Math.cos(dAngle), sinA = Math.sin(dAngle);

  const aligned = new Float32Array(rw * rh * 3);
  for (let y = 0; y < rh; y++) {
    const gy = ry0 + y - ancAY;
    for (let x = 0; x < rw; x++) {
      const gx = rx0 + x - ancAX;
      const rx = (gx * cosA - gy * sinA) * scaleX + ancDX;
      const ry = (gx * sinA + gy * cosA) * scaleY + ancDY;
      sampleBilinear(donorImg.data, donorImg.w, donorImg.h, donorImg.c, rx, ry, aligned, (y * rw + x) * 3);
    }
  }

  // Match local skin mean & standard deviation over the mask transition ring (`0.08 <= mask <= 0.85`)
  let sumA = [0, 0, 0], sumA2 = [0, 0, 0];
  let sumD = [0, 0, 0], sumD2 = [0, 0, 0];
  let count = 0;

  for (let i = 0; i < rw * rh; i++) {
    const m = maskBuf[i];
    if (m < 0.08 || m > 0.88) continue;
    const p = i * 3;
    const ar = baseRoi[p], ag = baseRoi[p + 1], ab = baseRoi[p + 2];
    const dr = aligned[p], dg = aligned[p + 1], db = aligned[p + 2];
    const alum = 0.299 * ar + 0.587 * ag + 0.114 * ab;
    const dlum = 0.299 * dr + 0.587 * dg + 0.114 * db;
    // Only sample genuine mid-tone skin pixels (skip dark brows/lashes/beard & speculars)
    if (alum < 75 || alum > 232 || dlum < 75 || dlum > 232) continue;
    if (ar < ab + 6 || dr < db + 6) continue;
    sumA[0] += ar; sumA[1] += ag; sumA[2] += ab;
    sumA2[0] += ar * ar; sumA2[1] += ag * ag; sumA2[2] += ab * ab;
    sumD[0] += dr; sumD[1] += dg; sumD[2] += db;
    sumD2[0] += dr * dr; sumD2[1] += dg * dg; sumD2[2] += db * db;
    count++;
  }

  if (count >= 30) {
    const muA = sumA.map((v) => v / count);
    const muD = sumD.map((v) => v / count);
    const stdA = sumA2.map((v, k) => Math.sqrt(Math.max(16, v / count - muA[k] * muA[k])));
    const stdD = sumD2.map((v, k) => Math.sqrt(Math.max(16, v / count - muD[k] * muD[k])));
    const gain = [0, 1, 2].map((k) => Math.min(1.22, Math.max(0.80, stdA[k] / stdD[k])));

    for (let i = 0; i < rw * rh; i++) {
      if (maskBuf[i] <= 0.001) continue;
      const p = i * 3;
      const r = aligned[p], g = aligned[p + 1], b = aligned[p + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const sat = Math.max(r, g, b) - Math.min(r, g, b);
      // Protect white sclera/teeth and deep black pupils from color shifting
      let transferW = 1.0;
      if (lum < 45) transferW = Math.max(0, (lum - 18) / 27);
      else if (sat < 20 && lum > 165) transferW = 0.25;
      for (let k = 0; k < 3; k++) {
        const mapped = muA[k] + (aligned[p + k] - muD[k]) * gain[k];
        aligned[p + k] = Math.min(255, Math.max(0, aligned[p + k] * (1 - transferW) + mapped * transferW));
      }
    }
  }
  return aligned;
}

function superEllipseMask(rw, rh, rx0, ry0, cx, cy, radX, radY, expX = 2.4, plateau = 0.58) {
  const out = new Float32Array(rw * rh);
  const span = Math.max(0.05, 1 - plateau);
  for (let y = 0; y < rh; y++) {
    const dy = Math.abs((ry0 + y - cy) / Math.max(1, radY));
    if (dy >= 1.0) continue;
    for (let x = 0; x < rw; x++) {
      const dx = Math.abs((rx0 + x - cx) / Math.max(1, radX));
      if (dx >= 1.0) continue;
      const r = Math.sqrt(Math.pow(dx, expX) + dy * dy);
      if (r >= 1.0) continue;
      out[y * rw + x] = r <= plateau ? 1.0 : 0.5 * (1 + Math.cos(Math.PI * ((r - plateau) / span)));
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Continuous 9-DOF 2D Diffeomorphic Anatomical Face & Head Morphing
// ---------------------------------------------------------------------------

function applyAnatomicalWarp(rgbFloat, w, h, lm, rng) {
  const m = eyeMetrics(lm);
  const ipd = m.ipd;
  const faceCx = (m.midX + lm.noseTip[0] + lm.mouthCenter[0]) / 3;
  const faceCy = (m.midY + lm.mouthCenter[1]) * 0.5;
  const faceH = Math.max(140, lm.chinTip[1] - lm.foreheadTop[1]);

  // 9 continuous anatomical shape genes per seed (smooth bell distribution for 100% natural proportions)
  const craniumWidth = rng.bell() * 0.048;   // ±4.8% overall head width
  const jawTaper = rng.bell() * 0.082;       // ±8.2% lower jaw/cheek width
  const chinLen = rng.bell() * 0.052;        // ±5.2% lower face / chin vertical length
  const eyeSpacing = rng.bell() * 0.045;     // ±4.5% inter-pupillary spacing
  const eyeSize = rng.bell() * 0.065;        // ±6.5% eye aperture scale
  const browLift = rng.bell() * 0.032;       // ±3.2% of IPD brow arch height
  const noseWidth = rng.bell() * 0.105;      // ±10.5% nasal wing width
  const noseTipDy = rng.bell() * 0.025;      // ±2.5% nose tip elevation/droop
  const mouthWidth = rng.bell() * 0.082;     // ±8.2% mouth width
  const lipFullness = rng.bell() * 0.11;     // ±11% vertical lip fullness
  const microSmile = rng.bell() * 0.022;     // subtle corner lift/neutrality

  const out = new Float32Array(w * h * 3);
  // Precompute Gaussian falloff constants
  const headSigX = ipd * 1.45, headSigY = faceH * 0.72;
  const jawCy = (lm.mouthCenter[1] + lm.chinTip[1]) * 0.52;
  const jawSigX = ipd * 1.25, jawSigY = faceH * 0.34;
  const chinCy = lm.chinTip[1];
  const chinSig = faceH * 0.28;
  const eyeSig = ipd * 0.34;
  const browSigX = ipd * 0.38, browSigY = ipd * 0.20;
  const noseCx = lm.noseTip[0], noseCy = (lm.noseTip[1] + lm.noseBot[1]) * 0.5;
  const noseSigX = ipd * 0.34, noseSigY = ipd * 0.26;
  const mCx = lm.mouthCenter[0], mCy = lm.mouthCenter[1];
  const mSigX = ipd * 0.44, mSigY = ipd * 0.22;

  const lEyeCx = lm.leftPupil[0], lEyeCy = lm.leftPupil[1];
  const rEyeCx = lm.rightPupil[0], rEyeCy = lm.rightPupil[1];
  const lBrowCx = lm.leftBrow.cx, lBrowCy = lm.leftBrow.cy;
  const rBrowCx = lm.rightBrow.cx, rBrowCy = lm.rightBrow.cy;

  // Bounding box where warp displacement is non-negligible
  const yMin = Math.max(0, Math.floor(lm.foreheadTop[1] - faceH * 0.55));
  const yMax = Math.min(h - 1, Math.ceil(lm.chinTip[1] + faceH * 0.45));
  const xMin = Math.max(0, Math.floor(faceCx - ipd * 2.5));
  const xMax = Math.min(w - 1, Math.ceil(faceCx + ipd * 2.5));

  out.set(rgbFloat);

  for (let y = yMin; y <= yMax; y++) {
    for (let x = xMin; x <= xMax; x++) {
      let dx = 0;
      let dy = 0;

      // 1. Overall head/cranium width
      const hdx = (x - faceCx) / headSigX;
      const hdy = (y - faceCy) / headSigY;
      const wHead = Math.exp(-0.5 * (hdx * hdx + hdy * hdy));
      dx += (x - faceCx) * craniumWidth * wHead;

      // 2. Jawline & lower cheek width
      const jdx = (x - faceCx) / jawSigX;
      const jdy = (y - jawCy) / jawSigY;
      const wJaw = Math.exp(-0.5 * (jdx * jdx + jdy * jdy));
      dx += (x - faceCx) * jawTaper * wJaw;

      // 3. Chin / lower-face vertical length
      const cdx = (x - faceCx) / (ipd * 1.05);
      const cdy = (y - chinCy) / chinSig;
      const wChin = Math.exp(-0.5 * (cdx * cdx + cdy * cdy));
      dy += faceH * chinLen * wChin;

      // 4. Left & right eye spacing + eye aperture size
      const dlx = x - lEyeCx, dly = y - lEyeCy;
      const wLEye = Math.exp(-0.5 * (dlx * dlx + dly * dly) / (eyeSig * eyeSig));
      if (wLEye > 0.01) {
        dx += (-ipd * eyeSpacing + dlx * eyeSize) * wLEye;
        dy += (dly * eyeSize * 1.15) * wLEye;
      }

      const drx = x - rEyeCx, dry = y - rEyeCy;
      const wREye = Math.exp(-0.5 * (drx * drx + dry * dry) / (eyeSig * eyeSig));
      if (wREye > 0.01) {
        dx += (ipd * eyeSpacing + drx * eyeSize) * wREye;
        dy += (dry * eyeSize * 1.15) * wREye;
      }

      // 5. Eyebrow arch elevation
      const wLBrow = Math.exp(-0.5 * (Math.pow((x - lBrowCx) / browSigX, 2) + Math.pow((y - lBrowCy) / browSigY, 2)));
      const wRBrow = Math.exp(-0.5 * (Math.pow((x - rBrowCx) / browSigX, 2) + Math.pow((y - rBrowCy) / browSigY, 2)));
      dy -= ipd * browLift * (wLBrow + wRBrow);

      // 6. Nose wing width & tip elevation
      const wNose = Math.exp(-0.5 * (Math.pow((x - noseCx) / noseSigX, 2) + Math.pow((y - noseCy) / noseSigY, 2)));
      if (wNose > 0.01) {
        dx += (x - noseCx) * noseWidth * wNose;
        dy += ipd * noseTipDy * wNose;
      }

      // 7. Mouth width, lip fullness & micro-smile curve
      const mdx = x - mCx, mdy = y - mCy;
      const wMouth = Math.exp(-0.5 * (Math.pow(mdx / mSigX, 2) + Math.pow(mdy / mSigY, 2)));
      if (wMouth > 0.01) {
        dx += mdx * mouthWidth * wMouth;
        dy += mdy * lipFullness * wMouth;
        const cornerFactor = Math.min(1.4, Math.pow(mdx / (ipd * 0.36), 2));
        dy -= ipd * microSmile * cornerFactor * wMouth;
      }

      // Inverse warp lookup
      sampleBilinear(rgbFloat, w, h, 3, x - dx, y - dy, out, (y * w + x) * 3);
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Continuous Photometric Appearance Grading (Iris, Hair, Skin Undertone)
// ---------------------------------------------------------------------------

// Natural human iris target chromaticities (normalized RGB multipliers around luma 1.0)
const IRIS_PALETTES = [
  { r: 1.24, g: 0.90, b: 0.62, lumLift: 0.92 }, // deep warm brown
  { r: 1.30, g: 0.98, b: 0.56, lumLift: 1.12 }, // golden amber
  { r: 1.12, g: 1.06, b: 0.72, lumLift: 1.16 }, // honey hazel
  { r: 0.88, g: 1.12, b: 0.84, lumLift: 1.18 }, // natural olive-green
  { r: 0.78, g: 1.04, b: 1.18, lumLift: 1.22 }, // blue-green / teal-gray
  { r: 0.74, g: 0.98, b: 1.32, lumLift: 1.26 }, // clear ocean blue
  { r: 0.88, g: 0.98, b: 1.16, lumLift: 1.20 }, // cool steel gray
];

function pointInPoly(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1];
    const xj = poly[j][0], yj = poly[j][1];
    const intersect = (yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / ((yj - yi) || 1e-6) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function applyPhotometricGrading(rgbFloat, w, h, lm, rng) {
  // 1. Continuous Iris Color Grading (interpolated smoothly between 2 palettes!)
  const pIdxA = rng.int(IRIS_PALETTES.length);
  const pIdxB = rng.int(IRIS_PALETTES.length);
  const pMix = rng.float01();
  const irisStrength = 0.55 + rng.float01() * 0.35;
  const irisTarget = {
    r: IRIS_PALETTES[pIdxA].r * (1 - pMix) + IRIS_PALETTES[pIdxB].r * pMix,
    g: IRIS_PALETTES[pIdxA].g * (1 - pMix) + IRIS_PALETTES[pIdxB].g * pMix,
    b: IRIS_PALETTES[pIdxA].b * (1 - pMix) + IRIS_PALETTES[pIdxB].b * pMix,
    lumLift: IRIS_PALETTES[pIdxA].lumLift * (1 - pMix) + IRIS_PALETTES[pIdxB].lumLift * pMix,
  };

  const eyes = [
    { pupil: lm.leftPupil, r: lm.leftIrisR, box: lm.leftEye },
    { pupil: lm.rightPupil, r: lm.rightIrisR, box: lm.rightEye },
  ];
  for (const eye of eyes) {
    const cx = eye.pupil[0], cy = eye.pupil[1], ir = eye.r * 0.96;
    const lidTop = eye.box.cy - eye.box.ry * 0.92;
    const lidBot = eye.box.cy + eye.box.ry * 0.92;
    const x0 = Math.max(0, Math.floor(cx - ir - 2)), x1 = Math.min(w - 1, Math.ceil(cx + ir + 2));
    const y0 = Math.max(0, Math.floor(Math.max(lidTop, cy - ir - 2))), y1 = Math.min(h - 1, Math.ceil(Math.min(lidBot, cy + ir + 2)));

    for (let y = y0; y <= y1; y++) {
      const lidFade = smoothstep(lidTop, lidTop + 2.5, y) * smoothstep(lidBot, lidBot - 2.5, y);
      if (lidFade <= 0) continue;
      for (let x = x0; x <= x1; x++) {
        const dist = Math.hypot(x - cx, y - cy) / Math.max(1, ir);
        if (dist >= 1.0) continue;
        // Annular iris mask: 0 inside dark pupil core (`dist < 0.34`), smooth peak in `0.42..0.82`, fade at limbal ring (`0.82..1.0`)
        const ring = smoothstep(0.28, 0.44, dist) * smoothstep(1.0, 0.80, dist) * lidFade;
        if (ring <= 0.01) continue;

        const p = (y * w + x) * 3;
        const r = rgbFloat[p], g = rgbFloat[p + 1], b = rgbFloat[p + 2];
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        const sat = Math.max(r, g, b) - Math.min(r, g, b);
        if (lum < 24 || (lum > 178 && sat < 32)) continue;
        const catchFade = lum > 145 && sat < 35 ? smoothstep(178, 145, lum) : 1.0;
        const wgt = ring * irisStrength * catchFade;

        const liftedLum = Math.min(168, Math.pow(Math.max(1, lum) / 255, 0.84) * 255 * irisTarget.lumLift);
        const nr = liftedLum * irisTarget.r;
        const ng = liftedLum * irisTarget.g;
        const nb = liftedLum * irisTarget.b;

        rgbFloat[p] = r * (1 - wgt) + nr * wgt;
        rgbFloat[p + 1] = g * (1 - wgt) + ng * wgt;
        rgbFloat[p + 2] = b * (1 - wgt) + nb * wgt;
      }
    }
  }

  // 2. Unified Skin Undertone & Safe Hair Color Synthesis (zero temple/ear smudges!)
  // Uses exact `lm.skinRgb` chromaticity + `lm.faceOval` polygon so shadowed forehead/temples
  // and ears ALWAYS stay natural skin tone and NEVER turn grey.
  const HAIR_SHADES = [
    { r: 0.98, g: 0.97, b: 1.00, gamma: 1.42 }, // jet black / off-black
    { r: 1.10, g: 0.97, b: 0.86, gamma: 1.22 }, // dark espresso brown
    { r: 1.18, g: 0.98, b: 0.80, gamma: 1.04 }, // medium warm chestnut
    { r: 1.07, g: 1.00, b: 0.93, gamma: 1.02 }, // cool neutral ash brown
    { r: 1.24, g: 1.04, b: 0.76, gamma: 0.84 }, // golden honey brown / dark blonde
    { r: 1.32, g: 0.93, b: 0.70, gamma: 0.96 }, // rich copper auburn
    { r: 1.03, g: 1.01, b: 1.00, gamma: 0.92 }, // natural charcoal / salt-pepper
  ];
  const hA = HAIR_SHADES[rng.int(HAIR_SHADES.length)];
  const hB = HAIR_SHADES[rng.int(HAIR_SHADES.length)];
  const hMix = rng.float01();
  const hairTarget = {
    r: hA.r * (1 - hMix) + hB.r * hMix,
    g: hA.g * (1 - hMix) + hB.g * hMix,
    b: hA.b * (1 - hMix) + hB.b * hMix,
    gamma: hA.gamma * (1 - hMix) + hB.gamma * hMix,
  };
  const hairBlendStrength = 0.55 + rng.float01() * 0.28;

  const skinGamma = 1.0 + rng.bell() * 0.075;     // subtle natural fair <-> tan melanin shift
  const skinWarmth = rng.bell() * 0.04;           // subtle rosy <-> golden-olive undertone

  const faceCx = (lm.leftPupil[0] + lm.rightPupil[0]) * 0.5;
  const ipdSpan = Math.max(120, lm.rightPupil[0] - lm.leftPupil[0]);
  const shirtTopY = lm.chinTip[1] + (lm.chinTip[1] - lm.mouthCenter[1]) * 1.15;
  const neckHalfW = ipdSpan * 0.95;

  // Reference skin chromaticity (luminance-invariant!) from `lm.skinRgb`
  const sr0 = lm.skinRgb?.[0] ?? 205;
  const sg0 = lm.skinRgb?.[1] ?? 162;
  const sb0 = lm.skinRgb?.[2] ?? 138;
  const sSum0 = Math.max(1, sr0 + sg0 + sb0);
  const sChR = sr0 / sSum0;
  const sChG = sg0 / sSum0;
  const sLumRef = lm.skinLum ?? (0.299 * sr0 + 0.587 * sg0 + 0.114 * sb0);

  // Ear exclusion vertical band (protects ears cleanly from hair dye)
  const earTopY = Math.min(lm.leftBrow.cy, lm.rightBrow.cy) - ipdSpan * 0.05;
  const earBotY = lm.noseBot[1] + ipdSpan * 0.18;
  const earOuterX = ipdSpan * 1.48;
  const oval = lm.faceOval || [];
  const hasOval = oval.length >= 12;

  // Softly protect pixels strictly inside the face oval
  const headSkinRy = (lm.chinTip[1] - lm.foreheadTop[1]) * 0.62;
  const faceCy = (lm.foreheadTop[1] + lm.chinTip[1]) * 0.50;

  for (let y = 0; y < h; y++) {
    const inEarBand = y >= earTopY && y <= earBotY;
    for (let x = 0; x < w; x++) {
      const p = (y * w + x) * 3;
      const r = rgbFloat[p], g = rgbFloat[p + 1], b = rgbFloat[p + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const sat = Math.max(r, g, b) - Math.min(r, g, b);

      // Pure white/light studio background: untouched crisp DNI white!
      if (lum > 232 && sat < 14) continue;

      const rgbSum = Math.max(1, r + g + b);
      const chDist = Math.hypot(r / rgbSum - sChR, g / rgbSum - sChG);

      // Chromaticity-based skin confidence: catches bright cheeks AND shadowed temples/ears/neck equally!
      const skinChromaConf = smoothstep(0.085, 0.032, chDist) * smoothstep(236, 212, lum) * smoothstep(38, 68, lum);

      // Unified skin micro-grading (no hard `if/else` cutoff -> zero visible seams!)
      if (skinChromaConf > 0.02) {
        const gScale = Math.pow(Math.max(1, lum) / 255, skinGamma) / (Math.max(1, lum) / 255);
        const nr = r * gScale * (1 + skinWarmth * 0.6);
        const ng = g * gScale * (1 + skinWarmth * 0.15);
        const nb = b * gScale * (1 - skinWarmth * 0.7);
        rgbFloat[p] = r * (1 - skinChromaConf) + nr * skinChromaConf;
        rgbFloat[p + 1] = g * (1 - skinChromaConf) + ng * skinChromaConf;
        rgbFloat[p + 2] = b * (1 - skinChromaConf) + nb * skinChromaConf;
      }

      // Hair recoloring: strictly OUTSIDE `faceOval`, outside neck, and clearly NOT skin!
      if (y >= shirtTopY + 38 || lum >= Math.min(185, sLumRef * 0.88)) continue;
      if (y >= lm.chinTip[1] - 24 && Math.abs(x - faceCx) < neckHalfW) continue;
      if (hasOval && pointInPoly(x, y, oval)) continue;

      // Also keep a smooth forehead/temple safety margin so soft hairline wisps blend seamlessly
      const inTempleEllipse = Math.hypot((x - faceCx) / (ipdSpan * 1.05), (y - faceCy) / headSkinRy);
      if (inTempleEllipse < 1.02) continue;

      // Exclude shaded skin on ears (warm hue inside ear band) while allowing dark hair covering ears
      const inEarBox = inEarBand && Math.abs(x - faceCx) <= earOuterX;
      if (inEarBox && lum > sLumRef * 0.42 && chDist < 0.075) continue;

      // Only shift genuine hair pixels: clearly darker than skin OR strongly distinct chroma (e.g. copper/auburn)
      const darkBelowSkin = smoothstep(sLumRef * 0.78, sLumRef * 0.50, lum);
      const distinctFromSkin = smoothstep(0.055, 0.095, chDist);
      const isHairSignal = Math.max(darkBelowSkin, distinctFromSkin * smoothstep(185, 130, lum));
      const notSkin = 1 - skinChromaConf * smoothstep(sLumRef * 0.48, sLumRef * 0.72, lum);
      const bottomFade = smoothstep(shirtTopY + 38, shirtTopY - 22, y);
      const hairConf = isHairSignal * notSkin * bottomFade * smoothstep(1.02, 1.12, inTempleEllipse) * hairBlendStrength;

      if (hairConf > 0.02) {
        // Use the post-graded base value smoothly so skin/hair transitions never fight
        const cr = rgbFloat[p], cg = rgbFloat[p + 1], cb = rgbFloat[p + 2];
        const clum = 0.299 * cr + 0.587 * cg + 0.114 * cb;
        const newLum = Math.pow(Math.max(1, clum) / 255, hairTarget.gamma) * 255;
        const nr = newLum * hairTarget.r;
        const ng = newLum * hairTarget.g;
        const nb = newLum * hairTarget.b;
        rgbFloat[p] = cr * (1 - hairConf) + nr * hairConf;
        rgbFloat[p + 1] = cg * (1 - hairConf) + ng * hairConf;
        rgbFloat[p + 2] = cb * (1 - hairConf) + nb * hairConf;
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Main Entry Point: Synthesize Unique Cohesive DNI Studio Portrait per Seed
// ---------------------------------------------------------------------------

export async function synthesizePortraitForSeed(seed, genderPool, allLandmarks) {
  const rng = makeSeedRng(seed);

  // Exclude `carmen-espanola-01` as an unmodified base for random seeds so `carmen` is never duplicated!
  const candidates = genderPool.filter((e) => e.id !== 'carmen-espanola-01' && allLandmarks[e.id]);
  const pool = candidates.length > 0 ? candidates : genderPool.filter((e) => allLandmarks[e.id]);
  if (pool.length === 0) return null;

  const baseEntry = pool[rng.int(pool.length)];
  const lmA = allLandmarks[baseEntry.id];

  // Compatible feature donors within natural skin-luminance neighborhood (`|ΔL| <= 36`)
  const compat = pool.filter((e) => Math.abs(allLandmarks[e.id].skinLum - lmA.skinLum) <= 36);
  const donorPool = compat.length >= 2 ? compat : pool;

  const eyesEntry = donorPool[rng.int(donorPool.length)];
  const noseEntry = donorPool[rng.int(donorPool.length)];
  // Match beard compatibility for mouth donor so clean-shaven skin never cuts into a full beard!
  const mouthCompat = donorPool.filter((e) => allLandmarks[e.id].hasBeard === lmA.hasBeard);
  const mouthPool = mouthCompat.length > 0 ? mouthCompat : [baseEntry];
  const mouthEntry = mouthPool[rng.int(mouthPool.length)];

  const [baseImg, eyesImg, noseImg, mouthImg] = await Promise.all([
    loadPortraitRgb(baseEntry),
    eyesEntry.id === baseEntry.id ? loadPortraitRgb(baseEntry) : loadPortraitRgb(eyesEntry),
    noseEntry.id === baseEntry.id ? loadPortraitRgb(baseEntry) : loadPortraitRgb(noseEntry),
    mouthEntry.id === baseEntry.id ? loadPortraitRgb(baseEntry) : loadPortraitRgb(mouthEntry),
  ]);

  const { w, h } = baseImg;
  const fullFloat = new Float32Array(w * h * 3);
  for (let i = 0; i < w * h * 3; i++) fullFloat[i] = baseImg.data[i];

  // 1. 4-Level Multi-Band Laplacian Pyramid Feature Synthesis inside the facial ROI
  const needBlend =
    eyesEntry.id !== baseEntry.id ||
    noseEntry.id !== baseEntry.id ||
    mouthEntry.id !== baseEntry.id;

  if (needBlend) {
    const mA = eyeMetrics(lmA);
    const ipd = mA.ipd;
    const rx0 = Math.max(0, Math.floor(mA.midX - ipd * 1.15));
    const rx1 = Math.min(w, Math.ceil(mA.midX + ipd * 1.15));
    const ry0 = Math.max(0, Math.floor(Math.min(lmA.leftBrow.cy, lmA.rightBrow.cy) - ipd * 0.48));
    const ry1 = Math.min(h, Math.ceil(lmA.chinTip[1] - ipd * 0.04));
    const rw = rx1 - rx0;
    const rh = ry1 - ry0;

    if (rw > 64 && rh > 64) {
      const baseRoi = new Float32Array(rw * rh * 3);
      for (let y = 0; y < rh; y++) {
        const srcOff = ((ry0 + y) * w + rx0) * 3;
        baseRoi.set(fullFloat.subarray(srcOff, srcOff + rw * 3), y * rw * 3);
      }

      // Smooth anatomical masks for Eyes+Brows, Nose, and Mouth
      const browTopY = Math.min(lmA.leftBrow.cy - lmA.leftBrow.ry, lmA.rightBrow.cy - lmA.rightBrow.ry);
      const eyeBotY = Math.max(lmA.leftEye.cy + lmA.leftEye.ry, lmA.rightEye.cy + lmA.rightEye.ry);
      const eyesCy = (browTopY + eyeBotY) * 0.5 + ipd * 0.02;
      const eyesRy = (eyeBotY - browTopY) * 0.5 + ipd * 0.16;
      const eyesRx = ipd * 0.92;

      const maskEyes = eyesEntry.id !== baseEntry.id
        ? superEllipseMask(rw, rh, rx0, ry0, mA.midX, eyesCy, eyesRx, eyesRy, 2.8, 0.56)
        : new Float32Array(rw * rh);

      const noseCy = (lmA.noseBridge[1] + lmA.noseBot[1]) * 0.52;
      const noseRy = (lmA.noseBot[1] - lmA.noseBridge[1]) * 0.56 + ipd * 0.08;
      const noseRx = Math.max(ipd * 0.34, (lmA.noseRight[0] - lmA.noseLeft[0]) * 0.68);
      const maskNose = noseEntry.id !== baseEntry.id
        ? superEllipseMask(rw, rh, rx0, ry0, lmA.noseTip[0], noseCy, noseRx, noseRy, 2.2, 0.50)
        : new Float32Array(rw * rh);

      const mouthRx = Math.max(ipd * 0.44, (lmA.mouthRight[0] - lmA.mouthLeft[0]) * 0.66);
      const mouthRy = Math.max(ipd * 0.22, (lmA.mouthBot[1] - lmA.mouthTop[1]) * 0.78);
      const maskMouth = mouthEntry.id !== baseEntry.id
        ? superEllipseMask(rw, rh, rx0, ry0, lmA.mouthCenter[0], lmA.mouthCenter[1], mouthRx, mouthRy, 2.4, 0.52)
        : new Float32Array(rw * rh);

      // Partition unity smoothly so `wBase + wEyes + wNose + wMouth === 1.0` everywhere
      const wBase = new Float32Array(rw * rh);
      for (let i = 0; i < rw * rh; i++) {
        // Nose bridge takes priority over inner-eye saddle where they overlap
        const mn = maskNose[i];
        const mm = maskMouth[i] * (1 - mn * 0.7);
        const me = maskEyes[i] * (1 - mn * 0.85);
        const sum = me + mn + mm;
        if (sum > 1.0) {
          maskEyes[i] = me / sum;
          maskNose[i] = mn / sum;
          maskMouth[i] = mm / sum;
          wBase[i] = 0;
        } else {
          maskEyes[i] = me;
          maskNose[i] = mn;
          maskMouth[i] = mm;
          wBase[i] = 1.0 - sum;
        }
      }

      const LEVELS = 4;
      const lBase = buildLaplacianPyr(baseRoi, rw, rh, 3, LEVELS);
      const gWBase = buildGaussianPyr(wBase, rw, rh, 1, LEVELS);

      const sources = [{ lPyr: lBase, gMask: gWBase }];

      if (eyesEntry.id !== baseEntry.id) {
        const dEyes = alignAndMatchDonor(baseRoi, eyesImg, rw, rh, rx0, ry0, lmA, allLandmarks[eyesEntry.id], 'eyes', maskEyes);
        sources.push({
          lPyr: buildLaplacianPyr(dEyes, rw, rh, 3, LEVELS),
          gMask: buildGaussianPyr(maskEyes, rw, rh, 1, LEVELS),
        });
      }
      if (noseEntry.id !== baseEntry.id) {
        const dNose = alignAndMatchDonor(baseRoi, noseImg, rw, rh, rx0, ry0, lmA, allLandmarks[noseEntry.id], 'nose', maskNose);
        sources.push({
          lPyr: buildLaplacianPyr(dNose, rw, rh, 3, LEVELS),
          gMask: buildGaussianPyr(maskNose, rw, rh, 1, LEVELS),
        });
      }
      if (mouthEntry.id !== baseEntry.id) {
        const dMouth = alignAndMatchDonor(baseRoi, mouthImg, rw, rh, rx0, ry0, lmA, allLandmarks[mouthEntry.id], 'mouth', maskMouth);
        sources.push({
          lPyr: buildLaplacianPyr(dMouth, rw, rh, 3, LEVELS),
          gMask: buildGaussianPyr(maskMouth, rw, rh, 1, LEVELS),
        });
      }

      const blendedPyr = [];
      for (let l = 0; l <= LEVELS; l++) {
        const lw = lBase[l].w, lh = lBase[l].h;
        const band = new Float32Array(lw * lh * 3);
        for (let i = 0; i < lw * lh; i++) {
          let wSum = 0;
          let r = 0, g = 0, b = 0;
          const p = i * 3;
          for (const src of sources) {
            const mw = src.gMask[l].data[i];
            wSum += mw;
            r += src.lPyr[l].data[p] * mw;
            g += src.lPyr[l].data[p + 1] * mw;
            b += src.lPyr[l].data[p + 2] * mw;
          }
          const inv = wSum > 1e-4 ? 1 / wSum : 1;
          band[p] = r * inv;
          band[p + 1] = g * inv;
          band[p + 2] = b * inv;
        }
        blendedPyr.push({ data: band, w: lw, h: lh });
      }

      const blendedRoi = collapseLaplacianPyr(blendedPyr, 3);
      for (let y = 0; y < rh; y++) {
        const dstOff = ((ry0 + y) * w + rx0) * 3;
        const srcOff = y * rw * 3;
        for (let k = 0; k < rw * 3; k++) {
          fullFloat[dstOff + k] = Math.min(255, Math.max(0, blendedRoi[srcOff + k]));
        }
      }
    }
  }

  // 2. Continuous Photometric Grading (iris color, hair shade, unified face+neck skin undertone)
  applyPhotometricGrading(fullFloat, w, h, lmA, rng);

  // 3. Continuous 9-DOF 2D Anatomical Facial & Head Morphing
  const warpedFloat = applyAnatomicalWarp(fullFloat, w, h, lmA, rng);

  // 4. Encode to Uint8 RGB + optional deterministic mirror flip
  const outBytes = Buffer.alloc(w * h * 3);
  const flip = rng.int(2) === 1;
  if (!flip) {
    for (let i = 0; i < w * h * 3; i++) outBytes[i] = clampByte(warpedFloat[i]);
  } else {
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const si = (y * w + (w - 1 - x)) * 3;
        const di = (y * w + x) * 3;
        outBytes[di] = clampByte(warpedFloat[si]);
        outBytes[di + 1] = clampByte(warpedFloat[si + 1]);
        outBytes[di + 2] = clampByte(warpedFloat[si + 2]);
      }
    }
  }

  const pngBuffer = await sharp(outBytes, { raw: { width: w, height: h, channels: 3 } })
    .png({ compressionLevel: 5 })
    .toBuffer();

  return {
    pngBuffer,
    meta: {
      baseId: baseEntry.id,
      eyesId: eyesEntry.id,
      noseId: noseEntry.id,
      mouthId: mouthEntry.id,
      mirrored: flip,
    },
  };
}
