import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { normColor } from './hash.js';

const IMAGE_RE = /\.(?:png|jpe?g|webp)$/i;
const DEFAULT_SIZE = 512;

// Subtle realistic shirt color palettes for per-seed photographic clothing variation
// (applied ONLY to lower-frame non-skin, non-background clothing pixels).
const CLOTHING_TINTS = [
  null,                         // 0: original studio clothing color
  { r: 28, g: 43, b: 68 },      // 1: classic navy
  { r: 42, g: 45, b: 50 },      // 2: charcoal gray
  { r: 30, g: 52, b: 44 },      // 3: deep forest green
  { r: 60, g: 32, b: 42 },      // 4: muted burgundy
  { r: 44, g: 58, b: 74 },      // 5: slate blue
];

const FEM_PREFIXES = [
  'carmen', 'maria', 'ana', 'anna', 'lucia', 'sofia', 'sophia', 'elena', 'helena',
  'laura', 'alba', 'paula', 'sara', 'sarah', 'julia', 'claudia', 'marta', 'martina',
  'valentina', 'valeria', 'daniela', 'carla', 'emma', 'noa', 'chloe', 'mia', 'lia',
  'luna', 'aneka', 'vega', 'irene', 'nora', 'clara', 'alicia', 'rocio', 'pilar',
  'cristina', 'patricia', 'andrea', 'natalia', 'beatriz', 'silvia', 'nuria', 'mireia',
  'laia', 'aina', 'gemma', 'montserrat', 'montse', 'eva', 'ines', 'olivia', 'isabella',
  'camila', 'victoria', 'gabriela', 'mariana', 'zoe', 'ivy', 'lily', 'ella', 'grace',
  'alice', 'jane', 'female', 'woman', 'girl', 'chica', 'mujer',
];

const MASC_PREFIXES = [
  'ferran', 'suils', 'carlos', 'juan', 'pablo', 'david', 'javier', 'daniel', 'alejandro',
  'alex', 'hugo', 'mateo', 'leo', 'lucas', 'martin', 'marc', 'marco', 'marcos',
  'adrian', 'alvaro', 'diego', 'sergio', 'jorge', 'alberto', 'fernando', 'raul',
  'ruben', 'ivan', 'oscar', 'victor', 'miguel', 'antonio', 'manuel', 'jose', 'pedro',
  'francisco', 'jesus', 'angel', 'rafael', 'luis', 'eduardo', 'oriol', 'jordi', 'pol',
  'pau', 'arnau', 'gerard', 'xavier', 'xavi', 'joan', 'enric', 'albert', 'sergi',
  'felix', 'milo', 'sam', 'max', 'rex', 'kai', 'gael', 'bruno', 'enzo', 'liam', 'noah',
  'oliver', 'james', 'john', 'robert', 'michael', 'william', 'thomas', 'jack', 'harry',
  'male', 'man', 'boy', 'chico', 'hombre',
];

export function inferSeedGender(seed) {
  const token = String(seed || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z]+/g, ' ')
    .trim()
    .split(/\s+/)[0] || '';

  if (token.length >= 3) {
    for (const p of FEM_PREFIXES) {
      if (token === p || (p.length >= 4 && token.startsWith(p))) return 'female';
    }
    for (const p of MASC_PREFIXES) {
      if (token === p || (p.length >= 4 && token.startsWith(p))) return 'male';
    }
  }
  const h = crypto.createHash('sha256').update(`gender|${seed}`).digest().readUInt32BE(0);
  return h % 2 === 0 ? 'male' : 'female';
}

export function avatarsDir() {
  if (process.env.AVATARS_DIR) return process.env.AVATARS_DIR;
  return path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../../assets/avatars');
}

let cachedCatalog = null;
let cachedMtimeMs = -1;

export function loadGrokCatalog() {
  const dir = avatarsDir();
  if (!fs.existsSync(dir)) return [];

  let mtimeMs = fs.statSync(dir).mtimeMs;
  const manifestPath = path.join(dir, 'manifest.json');
  if (fs.existsSync(manifestPath)) {
    mtimeMs = Math.max(mtimeMs, fs.statSync(manifestPath).mtimeMs);
  }
  if (cachedCatalog && mtimeMs === cachedMtimeMs) return cachedCatalog;

  const entries = [];
  const seenFiles = new Set();

  if (fs.existsSync(manifestPath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      for (const item of parsed.avatars ?? []) {
        if (!item?.file) continue;
        const fullPath = path.join(dir, item.file);
        if (!fs.existsSync(fullPath)) continue;
        seenFiles.add(item.file);
        if (item.hidden) continue;
        entries.push({
          id: String(item.id || path.parse(item.file).name),
          file: item.file,
          path: fullPath,
          name: item.name || String(item.id || path.parse(item.file).name),
          gender: item.gender === 'male' || item.gender === 'female'
            ? item.gender
            : (String(item.id || item.file).includes('male') && !String(item.id || item.file).includes('female') ? 'male' : 'female'),
          aliases: Array.isArray(item.aliases)
            ? item.aliases.map((a) => String(a).trim().toLowerCase()).filter(Boolean)
            : [],
          traits: item.traits ?? null,
        });
      }
    } catch {
      // Fall back to filesystem auto-discovery if manifest is malformed.
    }
  }

  const files = fs.readdirSync(dir)
    .filter((f) => IMAGE_RE.test(f) && !f.startsWith('preview-') && !seenFiles.has(f))
    .sort();

  for (const file of files) {
    const id = path.parse(file).name;
    const lower = id.toLowerCase();
    const gender = lower.includes('female') || lower.includes('carmen')
      ? 'female'
      : lower.includes('male')
        ? 'male'
        : 'female';
    entries.push({
      id,
      file,
      path: path.join(dir, file),
      name: id,
      gender,
      aliases: [lower],
      traits: null,
    });
  }

  cachedCatalog = entries;
  cachedMtimeMs = mtimeMs;
  return entries;
}

export function findCatalogEntry(query) {
  if (!query) return null;
  const q = String(query).trim().toLowerCase();
  if (!q) return null;
  const catalog = loadGrokCatalog();
  return (
    catalog.find(
      (e) =>
        e.id.toLowerCase() === q ||
        path.parse(e.file).name.toLowerCase() === q ||
        e.aliases.includes(q),
    ) ?? null
  );
}

/**
 * Selects a cohesive photorealistic DNI portrait for ANY seed, matching gender and
 * returning deterministic photographic variation parameters (`flip`, `shirtIdx`) so
 * every seed gets a realistic Carmen-grade studio photograph on a white background.
 */
export function pickCatalogVariant(seed, avatarId = null) {
  const catalog = loadGrokCatalog();
  if (catalog.length === 0) return null;

  if (avatarId) {
    const explicit = findCatalogEntry(avatarId);
    if (explicit) return { entry: explicit, flip: false, shirtIdx: 0, matchedAlias: true };
  }

  const byAlias = findCatalogEntry(seed);
  if (byAlias) {
    return { entry: byAlias, flip: false, shirtIdx: 0, matchedAlias: true };
  }

  const targetGender = inferSeedGender(seed);
  let pool = catalog.filter((e) => e.gender === targetGender);
  // If seed is a variant of an alias (e.g. `carmen2`) and pool has multiple portraits,
  // prefer non-Carmen portraits so `carmen2` is distinctly a different woman from `carmen`!
  if (String(seed || '').toLowerCase().startsWith('carmen') && pool.length > 1) {
    const others = pool.filter((e) => !e.id.startsWith('carmen'));
    if (others.length > 0) pool = others;
  }
  if (pool.length === 0) pool = catalog;

  const hash = crypto.createHash('sha256').update(`dni-portrait|${seed}`).digest();
  const idx = hash.readUInt32BE(0) % pool.length;
  const flip = (hash[4] & 1) === 1;

  return { entry: pool[idx], flip, shirtIdx: 0, matchedAlias: false };
}

export function pickCatalogEntry(seed, avatarId = null) {
  return pickCatalogVariant(seed, avatarId)?.entry ?? null;
}

function clampByte(v) {
  return v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
}

function parseHexRgb(hex) {
  const norm = normColor(hex);
  if (!norm) return null;
  const clean = norm.slice(1);
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    return {
      r: parseInt(clean[0] + clean[0], 16),
      g: parseInt(clean[1] + clean[1], 16),
      b: parseInt(clean[2] + clean[2], 16),
    };
  }
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16),
    };
  }
  return null;
}

/**
 * Applies optional photographic variations (mirror flip, subtle clothing color tint,
 * and clean studio backdrop normalization / custom `backgroundColor` replacement)
 * while keeping 100% real camera skin, hair, collar, and studio lighting intact.
 */
export async function processStudioPortrait(
  inputBuf,
  { flip = false, shirtIdx = 0, backgroundColor = null, normalizeWhiteBg = true } = {},
) {
  const customBg = parseHexRgb(backgroundColor);
  const tint = CLOTHING_TINTS[shirtIdx] ?? null;

  let pipeline = sharp(inputBuf).removeAlpha();
  if (flip) pipeline = pipeline.flop();

  if (!customBg && !tint && !normalizeWhiteBg) {
    return pipeline.png().toBuffer();
  }

  const { data, info } = await pipeline.raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: c } = info;

  // Sample outer top/side corners to detect the portrait's native studio background RGB.
  const samples = [
    [4, 4], [w - 5, 4], [Math.floor(w * 0.5), 4],
    [4, Math.floor(h * 0.22)], [w - 5, Math.floor(h * 0.22)],
  ];
  let br = 0, bg = 0, bb = 0;
  for (const [sx, sy] of samples) {
    const p = (sy * w + sx) * c;
    br += data[p]; bg += data[p + 1]; bb += data[p + 2];
  }
  br /= samples.length; bg /= samples.length; bb /= samples.length;
  const bgLum = 0.299 * br + 0.587 * bg + 0.114 * bb;

  const targetBg = customBg ?? (normalizeWhiteBg && bgLum < 243 ? { r: 247, g: 247, b: 247 } : null);
  const bgMask = new Float32Array(w * h);

  if (targetBg || tint) {
    // Border-connected flood fill to identify studio backdrop without touching eyes/teeth/skin.
    const visited = new Uint8Array(w * h);
    const queue = new Int32Array(w * h);
    let qHead = 0, qTail = 0;

    const tryPush = (x, y) => {
      const idx = y * w + x;
      if (visited[idx]) return;
      const p = idx * c;
      const r = data[p], g = data[p + 1], b = data[p + 2];
      // Warm skin or dark hair stops backdrop flood fill immediately.
      if (r - b > 18) return;
      const dist = Math.hypot(r - br, g - bg, b - bb);
      if (dist <= 40) {
        visited[idx] = 1;
        bgMask[idx] = dist <= 18 ? 1 : 1 - (dist - 18) / 22;
        queue[qTail++] = idx;
      }
    };

    for (let x = 0; x < w; x++) tryPush(x, 0);
    for (let y = 0; y < Math.floor(h * 0.88); y++) {
      tryPush(0, y);
      tryPush(w - 1, y);
    }
    while (qHead < qTail) {
      const cur = queue[qHead++];
      const cx = cur % w, cy = (cur - cx) / w;
      if (cx > 0) tryPush(cx - 1, cy);
      if (cx + 1 < w) tryPush(cx + 1, cy);
      if (cy > 0) tryPush(cx, cy - 1);
      if (cy + 1 < h) tryPush(cx, cy + 1);
    }
  }

  const out = Buffer.from(data);

  // Apply crisp white DNI backdrop (or custom `backgroundColor`).
  if (targetBg) {
    for (let i = 0; i < w * h; i++) {
      const m = bgMask[i];
      if (m <= 0) continue;
      const p = i * c;
      out[p] = clampByte(out[p] * (1 - m) + targetBg.r * m);
      out[p + 1] = clampByte(out[p + 1] * (1 - m) + targetBg.g * m);
      out[p + 2] = clampByte(out[p + 2] * (1 - m) + targetBg.b * m);
    }
  }

  // Subtle photographic garment tint in the lower torso band (`y > 0.72 * h`),
  // preserving 100% of fabric folds, skin neck V, hair ends, and white background.
  if (tint) {
    const yStart = Math.floor(h * 0.70);
    const yFull = Math.floor(h * 0.78);
    const tintLum = Math.max(20, 0.299 * tint.r + 0.587 * tint.g + 0.114 * tint.b);
    for (let y = yStart; y < h; y++) {
      const yFade = y >= yFull ? 1 : (y - yStart) / Math.max(1, yFull - yStart);
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        if (bgMask[i] > 0.05) continue;
        const p = i * c;
        const r = out[p], g = out[p + 1], b = out[p + 2];
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        // Skip warm skin (`r > g + 10 && g > b + 8 && lum > 85`), brown/blonde hair highlights, and white shirts.
        const isWarmSkinOrHair = r > b + 16 && r > g + 6;
        if (isWarmSkinOrHair || lum > 175) continue;
        const wgt = yFade * 0.68;
        const scale = lum / tintLum;
        const tr = tint.r * scale;
        const tg = tint.g * scale;
        const tb = tint.b * scale;
        out[p] = clampByte(r * (1 - wgt) + tr * wgt);
        out[p + 1] = clampByte(g * (1 - wgt) + tg * wgt);
        out[p + 2] = clampByte(b * (1 - wgt) + tb * wgt);
      }
    }
  }

  return sharp(out, { raw: { width: w, height: h, channels: c } }).png().toBuffer();
}

/**
 * Formats an 864×1152 portrait buffer into `1:1` headshot avatar (preserving full
 * top hair crown + white DNI headroom + neck & shoulders) or `3:4` full portrait,
 * resized to `size` and encoded as `png` / `jpeg` / `webp` / `avif`.
 */
export async function formatPortraitBuffer(
  pngBuffer,
  {
    format = 'png',
    size,
    backgroundColor,
    aspect = '1:1',
    flip = false,
    shirtIdx = 0,
    recolorBackdrop = false,
    normalizeWhiteBg = false,
  } = {},
) {
  let working = pngBuffer;
  if (flip || shirtIdx || normalizeWhiteBg || (backgroundColor && recolorBackdrop)) {
    working = await processStudioPortrait(working, {
      flip,
      shirtIdx,
      backgroundColor: recolorBackdrop ? backgroundColor : null,
      normalizeWhiteBg: !backgroundColor && normalizeWhiteBg,
    });
  }

  const meta = await sharp(working).metadata();
  const srcW = meta.width || 864;
  const srcH = meta.height || 1152;
  const isPortrait = aspect === '3:4' || aspect === 'portrait';

  let img = sharp(working);
  let outW, outH;

  if (!isPortrait && srcH > srcW) {
    // Top-aligned DNI crop (`0.03`): keeps white headroom above hair crown AND shoulders/collar below!
    const side = srcW;
    const top = Math.min(Math.max(Math.round((srcH - side) * 0.03), 0), srcH - side);
    img = img.extract({ left: 0, top, width: side, height: side });
    outW = size || DEFAULT_SIZE;
    outH = outW;
  } else {
    outW = size || srcW;
    outH = size ? Math.max(1, Math.round((size * srcH) / srcW)) : srcH;
  }

  img = img.resize(outW, outH, { fit: 'cover', kernel: 'lanczos3' });

  const fmt = format === 'jpg' ? 'jpeg' : format;
  if (fmt === 'jpeg') return { buffer: await img.jpeg({ quality: 91, mozjpeg: true }).toBuffer(), width: outW, height: outH };
  if (fmt === 'webp') return { buffer: await img.webp({ quality: 90 }).toBuffer(), width: outW, height: outH };
  if (fmt === 'avif') return { buffer: await img.avif({ quality: 70 }).toBuffer(), width: outW, height: outH };
  return { buffer: await img.png({ compressionLevel: 7 }).toBuffer(), width: outW, height: outH };
}

export function wrapRasterInSvg(buffer, mime, width, height) {
  const b64 = buffer.toString('base64');
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">` +
    `<image href="data:${mime};base64,${b64}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid slice"/>` +
    `</svg>`
  );
}
