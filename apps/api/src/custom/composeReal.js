import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Composición fotorrealista (puerto fiel de scripts/compose_avatar.py, que es la
// referencia canónica):
//   1. cada pieza se recorta a su contenido (diff de LUMINANCIA >30 frente al píxel
//      de esquina (5,5), como img.convert("L") en PIL);
//   2. se escala al ancho canónico int(SIZE_FRAC*W) conservando la proporción del
//      bbox recortado (truncado hacia abajo, como int() en Python);
//   3. se aplica feathering DESPUÉS de escalar: máscara binaria (diff de luminancia
//      >30 frente a la esquina), dilatación MaxFilter(9) y GaussianBlur
//      max(4, int(0.12*min(size))) — igual que PIL en el compositor de referencia;
//   4. se pegan anclados según las posiciones normalizadas de face-template.json
//      con truncado hacia abajo (int(cx - w/2) en Python);
//   5. las capas se pegan ordenadas por z (sorted en Python);
//   6. la foto del seed (DNI) se inserta centrada y ajustada al lienzo completo
//      (thumbnail((W,H)) en la referencia; aquí resize fit inside).
// El canvas de salida es RGB (sin alfa), igual que la referencia.

// Z-order de cada categoría (igual que los campos "z" de face-template.json);
// se usa para pegar las piezas en orden de apilado idéntico a la referencia Python.
const Z = {
  eyes: 3, eyebrows: 3, nose: 3, mouth: 3, facial_hair: 3,
  gender: -1, ears: 2, skin: 1, hair: 4, face_shape: 0,
};

// Orden de composición fijo (z ascendente, estable): la referencia Python ordena
// por z; este orden estable garantiza el mismo resultado con el mismo seed.
const LAYER_ORDER = ['face_shape', 'skin', 'ears', 'nose', 'mouth', 'facial_hair', 'eyebrows', 'eyes', 'hair'];

const SIZE_FRAC = {
  eyes: 0.20, eyebrows: 0.24, nose: 0.13, mouth: 0.18,
  facial_hair: 0.30, gender: 0.30, ears: 0.10, skin: 0.30, hair: 0.42, face_shape: 0.34,
};
const CANVAS_W = 864;
const CANVAS_H = 1152;

// Umbral de diff de canal (composición) para considerar contenido frente al fondo
// plano de la pieza (idéntico al `> 30` de compose_avatar.py).
const CONTENT_DIFF = 30;

// Resuelve el directorio de piezas: env PARTS_DIR, o junto al paquete.
function partsDir() {
  if (process.env.PARTS_DIR) return process.env.PARTS_DIR;
  return path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../../assets/parts');
}

// Recorta al contenido (diff de LUMINANCIA > umbral frente al píxel de esquina
// (5,5)), igual que crop_content() de la referencia: PIL hace img.convert("L")
// (luma ITU-R 601-2: 0.299R + 0.587G + 0.114B) y compara contra L[5,5].
async function cropContent(buf) {
  const { data, info } = await sharp(buf).raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels } = info;
  const cornerAt = (5 * w + 5) * channels; // píxel (5,5), como la referencia.
  const cornerL = 0.299 * data[cornerAt] + 0.587 * data[cornerAt + 1] + 0.114 * data[cornerAt + 2];
  let left = w, right = -1, top = h, bottom = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * channels;
      const L = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      if (Math.abs(L - cornerL) > CONTENT_DIFF) {
        if (x < left) left = x;
        if (x > right) right = x;
        if (y < top) top = y;
        if (y > bottom) bottom = y;
      }
    }
  }
  // Fallback: bbox vacío -> imagen completa (igual que la referencia Python).
  if (right < left || bottom < top) { left = 0; top = 0; right = w - 1; bottom = h - 1; }
  return await sharp(buf)
    .extract({ left, top, width: right - left + 1, height: bottom - top + 1 })
    .toBuffer();
}

// Feathering idéntico a feathered_rgba() de la referencia: máscara binaria
// (diff de LUMINANCIA >30 frente al píxel de esquina (5,5)), dilatación
// MaxFilter(9), GaussianBlur(max(4, int(0.12*min(size)))) y putalpha. Se aplica
// sobre la pieza YA escalada al tamaño destino.
async function feathered(buf, w, h) {
  const { data, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const channels = info.channels; // RGBA = 4
  // Esquina (5,5) y diff de luminancia, como en la referencia Python.
  const ci = 5 * w * channels + 5 * channels;
  const cornerL = 0.299 * data[ci] + 0.587 * data[ci + 1] + 0.114 * data[ci + 2];
  const mask = Buffer.alloc(w * h);
  for (let i = 0; i < w * h; i++) {
    const p = i * channels;
    const L = 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];
    mask[i] = Math.abs(L - cornerL) > CONTENT_DIFF ? 255 : 0;
  }
  // Dilatación MaxFilter(9): cada píxel toma el máximo de su vecindario 9x9
  // (equivalente a PIL ImageFilter.MaxFilter(9)).
  const dilated = Buffer.alloc(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let mx = 0;
      for (let dy = -4; dy <= 4; dy++) {
        const yy = y + dy;
        if (yy < 0 || yy >= h) continue;
        for (let dx = -4; dx <= 4; dx++) {
          const xx = x + dx;
          if (xx < 0 || xx >= w) continue;
          const v = mask[yy * w + xx];
          if (v > mx) mx = v;
        }
      }
      dilated[y * w + x] = mx;
    }
  }
  // GaussianBlur con sigma = max(4, int(0.12*min(size))) — la referencia usa int().
  const sigma = Math.max(4, Math.floor(0.12 * Math.min(w, h)));
  const blurred = await sharp(dilated, { raw: { width: w, height: h, channels: 1 } })
    .blur(sigma)
    .raw()
    .toBuffer();
  // putalpha: alfa = máscara difuminada.
  const out = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    out[i * 4] = data[i * 4];
    out[i * 4 + 1] = data[i * 4 + 1];
    out[i * 4 + 2] = data[i * 4 + 2];
    out[i * 4 + 3] = blurred[i];
  }
  return out;
}

// Compone el avatar fotorrealista. `picks` es {cat: índice 1-indexed}.
// `options.seedBuffer` es opcional (foto DNI); si falta, se salta su pegado.
// Devuelve un buffer PNG (RGB, como la referencia).
export async function composeAvatar(picks = {}, options = {}) {
  const { seedBuffer } = options;
  const dir = partsDir();

  // Foto del seed (DNI): ajustada al lienzo completo (thumbnail en la referencia),
  // pegada centrada. Opcional.
  let seed = null;
  let sx = 0;
  let sy = 0;
  if (seedBuffer) {
    seed = await sharp(seedBuffer)
      .resize(CANVAS_W, CANVAS_H, { fit: 'inside', kernel: 'lanczos3' })
      .png()
      .toBuffer();
    const seedMeta = await sharp(seed).metadata();
    sx = Math.floor((CANVAS_W - seedMeta.width) / 2);
    sy = Math.floor((CANVAS_H - seedMeta.height) / 2);
  }

  // Piezas: recorte -> escala -> feather -> pegado centrado según la plantilla.
  const layers = [];
  for (const [cat, frac] of Object.entries(SIZE_FRAC)) {
    const idx = picks[cat];
    if (idx == null) continue;
    // Ficheros 1-indexed (variant-01..variant-24); idx del hash es 0-indexed.
    const file = path.join(dir, cat, `variant-${String(Number(idx) + 1).padStart(2, '0')}.png`);
    if (!fs.existsSync(file)) continue;

    const cropped = await cropContent(fs.readFileSync(file));
    if (!cropped) continue;

    // Escala al ancho canónico conservando proporción del bbox recortado
    // (target_w = max(8, int(SIZE_FRAC*W)); target_h = max(8, int(target_w*h/w))).
    const targetW = Math.max(8, Math.floor(frac * CANVAS_W));
    const meta = await sharp(cropped).metadata();
    const targetH = Math.max(8, Math.floor(targetW * meta.height / meta.width));
    const resized = await sharp(cropped).resize(targetW, targetH, { kernel: 'lanczos3' }).toBuffer();

    const withAlpha = await feathered(resized, targetW, targetH);
    // composite() exige buffer codificado; el feather devuelve raw RGBA.
    const buf = await sharp(withAlpha, { raw: { width: targetW, height: targetH, channels: 4 } })
      .png()
      .toBuffer();
    layers.push({ cat, buf, w: targetW, h: targetH });
  }
  // Pegado en orden z (sorted por "z" en la referencia Python; sort estable de
  // V8 preserva el orden de inserción como desempate, idéntico al resultado).
  layers.sort((a, b) => Z[a.cat] - Z[b.cat] || LAYER_ORDER.indexOf(a.cat) - LAYER_ORDER.indexOf(b.cat));

  // Plantilla de posiciones (normalizada 0..1).
  const template = JSON.parse(fs.readFileSync(path.join(dir, 'face-template.json'), 'utf8'));

  // Composición: canvas RGB (24,24,28) -> seed -> piezas.
  let canvas = sharp({
    create: { width: CANVAS_W, height: CANVAS_H, channels: 3, background: { r: 24, g: 24, b: 28 } },
  });
  const composites = [];
  if (seed) composites.push({ input: seed, left: sx, top: sy });
  for (const layer of layers) {
    const pos = template.parts?.[layer.cat]?.position;
    // Réplica exacta de paste_blend() en Python: anclaje por centro con truncamiento int().
    let left, top;
    if (pos?.left?.cx != null && pos?.left?.cy != null) {
      left = Math.trunc(pos.left.cx * CANVAS_W - layer.w / 2);
      top = Math.trunc(pos.left.cy * CANVAS_H - layer.h / 2);
    } else if (pos?.cx != null && pos?.cy != null) {
      left = Math.trunc(pos.cx * CANVAS_W - layer.w / 2);
      top = Math.trunc(pos.cy * CANVAS_H - layer.h / 2);
    } else {
      left = Math.trunc(CANVAS_W / 2 - layer.w / 2);
      top = Math.trunc(CANVAS_H / 2 - layer.h / 2);
    }
    composites.push({ input: layer.buf, left, top });
  }
  // Aplanar a RGB como hace la referencia Python (paste_blend sobre canvas RGB).
  // sharp 0.34.5: composite() con entrada RGBA siempre devuelve 4 canales y
  // .flatten() NO elimina el alfa; .removeAlpha() sí (3 canales, hasAlpha:false).
  const out = await canvas
    .composite(composites)
    .removeAlpha()
    .png()
    .toBuffer();
  return out;
}