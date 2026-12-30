// real — Infinite-seed deterministic photorealistic DNI/studio human portrait engine:
//  - Canonical alias match (e.g. `seed=carmen` or `?avatar=<id>`) serves the exact
//    registered studio portrait.
//  - Every arbitrary seed (`pol`, `ferran`, `desjwrngvdcjx`, `carmen2`, `Suils`, ...)
//    synthesizes a unique human portrait on a crisp white DNI background via:
//      1) 4-level Burt-Adelson Laplacian Pyramid multi-donor feature blending
//         (landmark-aligned eyes+brows, nose, and mouth across compatible studio portraits),
//      2) Continuous 9-DOF 2D anatomical face & cranium morphing,
//      3) Continuous photometric iris color, hair shade, and unified face+neck skin grading.
import fs from 'node:fs';
import { pickers } from './hash.js';
import { composeAvatar } from './composeReal.js';
import {
  findCatalogEntry,
  formatPortraitBuffer,
  inferSeedGender,
  loadGrokCatalog,
  pickCatalogVariant,
  wrapRasterInSvg,
} from './realCatalog.js';
import { loadLandmarks, synthesizePortraitForSeed } from './realSynthesizer.js';

const STYLE = 'real';
export const CATS = [
  'face_shape', 'skin', 'eyes', 'eyebrows', 'nose',
  'mouth', 'hair', 'facial_hair', 'ears', 'gender',
];
const COUNT = 24;
const picker = pickers(STYLE);

const masterSynthCache = new Map();
const MASTER_CACHE_MAX = 96;
const formattedCache = new Map();
const FORMATTED_CACHE_MAX = 192;

function lruGet(map, key) {
  if (!map.has(key)) return null;
  const val = map.get(key);
  map.delete(key);
  map.set(key, val);
  return val;
}

function lruSet(map, max, key, val) {
  if (map.has(key)) map.delete(key);
  else if (map.size >= max) map.delete(map.keys().next().value);
  map.set(key, val);
  return val;
}

export function traits(seed) {
  const gender = inferSeedGender(seed);
  const out = {};
  for (const cat of CATS) out[cat] = picker.idx(seed, cat, COUNT);
  if (gender === 'female') out.facial_hair = 0;
  return out;
}

function getMode(params) {
  return (params?.get('mode') || params?.get('source') || 'synth').toLowerCase();
}

async function resolveMasterPortrait(seed, params = null) {
  const mode = getMode(params);
  const explicitAvatar = params?.get('avatar') || null;

  // 1. Explicit `?avatar=<id>` or exact canonical alias (`seed=carmen`) -> exact studio photo
  const directMatch = explicitAvatar ? findCatalogEntry(explicitAvatar) : findCatalogEntry(seed);
  if (directMatch && mode !== 'synth-force') {
    return {
      pngBuffer: fs.readFileSync(directMatch.path),
      meta: {
        source: 'canonical-portrait',
        avatarId: directMatch.id,
        gender: directMatch.gender,
      },
    };
  }

  // 2. Optional raw catalog lookup (`?mode=catalog`) without multi-donor synthesis
  if (mode === 'catalog' || mode === 'grok') {
    const v = pickCatalogVariant(seed, explicitAvatar);
    if (v) {
      return {
        pngBuffer: fs.readFileSync(v.entry.path),
        flipOverride: v.flip,
        meta: {
          source: 'studio-catalog',
          avatarId: v.entry.id,
          gender: v.entry.gender,
          mirrored: v.flip,
        },
      };
    }
  }

  // 3. Default (`synth`): Infinite-seed Laplacian Pyramid + 9-DOF 2D Morphing + Photometric Grading
  const synthKey = `synth-v1|${seed}`;
  const cached = lruGet(masterSynthCache, synthKey);
  if (cached) return cached;

  const catalog = loadGrokCatalog();
  const landmarks = loadLandmarks();
  const targetGender = inferSeedGender(seed);

  if (catalog.length > 0 && landmarks) {
    const genderPool = catalog.filter((e) => e.gender === targetGender);
    const synth = await synthesizePortraitForSeed(
      seed,
      genderPool.length > 0 ? genderPool : catalog,
      landmarks,
    );
    if (synth) {
      return lruSet(masterSynthCache, MASTER_CACHE_MAX, synthKey, {
        pngBuffer: synth.pngBuffer,
        meta: {
          source: 'laplacian-morph-synthesizer',
          gender: targetGender,
          ...synth.meta,
        },
      });
    }
  }

  // Fallback only if catalog/landmarks absent
  const v = pickCatalogVariant(seed, explicitAvatar);
  if (v) {
    return {
      pngBuffer: fs.readFileSync(v.entry.path),
      flipOverride: v.flip,
      meta: { source: 'studio-catalog', avatarId: v.entry.id, gender: v.entry.gender },
    };
  }
  const pngBuffer = await composeAvatar(traits(seed), { backgroundColor: 'f7f7f7' });
  return { pngBuffer, meta: { source: 'parts-fallback', gender: targetGender } };
}

async function buildFormattedOutput(seed, options = {}, format = 'png', params = null) {
  const aspect = params?.get('aspect') || '1:1';
  const size = options.size;
  const bg = options.backgroundColor || '';
  const mode = getMode(params);

  if (mode === 'parts' || mode === 'collage') {
    const png = await composeAvatar(traits(seed), { backgroundColor: options.backgroundColor || 'f7f7f7' });
    return formatPortraitBuffer(png, { format, size, aspect });
  }

  const fmtKey = `${seed}|${mode}|${params?.get('avatar') || ''}|${format}|${size || 0}|${aspect}|${bg}`;
  const hit = lruGet(formattedCache, fmtKey);
  if (hit) return hit;

  const master = await resolveMasterPortrait(seed, params);
  const res = await formatPortraitBuffer(master.pngBuffer, {
    format,
    size,
    backgroundColor: options.backgroundColor,
    aspect,
    flip: Boolean(master.flipOverride),
    recolorBackdrop: Boolean(options.backgroundColor),
    normalizeWhiteBg: true,
  });
  return lruSet(formattedCache, FORMATTED_CACHE_MAX, fmtKey, res);
}

export async function render(seed, options = {}, params = null) {
  const { buffer, width, height } = await buildFormattedOutput(
    seed,
    { ...options, size: options.size || 512 },
    'webp',
    params,
  );
  return wrapRasterInSvg(buffer, 'image/webp', width, height);
}

export async function renderRaster(seed, options = {}, format = 'png', params = null) {
  const { buffer } = await buildFormattedOutput(seed, options, format, params);
  return buffer;
}

export async function renderJson(seed, params = null) {
  const catalog = loadGrokCatalog();
  const master = await resolveMasterPortrait(seed, params);
  return {
    ...master.meta,
    catalogCount: catalog.length,
    traits: traits(seed),
  };
}
