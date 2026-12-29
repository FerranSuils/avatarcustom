// real — Avatar fotorrealista determinista (240 piezas PNG, 24 por categoría).
// Mismo patrón que los estilos SVG: pickers('real') desde hash.js (sha256 del
// seed + categoría → índice determinista). render() devuelve un SVG placeholder;
// renderRaster() compone el PNG real con composeReal.js (sharp).
import { pickers, svgDoc } from './hash.js';
import { composeAvatar } from './composeReal.js';

const STYLE = 'real';
const CATS = ['face_shape', 'skin', 'eyes', 'eyebrows', 'nose', 'mouth', 'hair', 'facial_hair', 'ears', 'gender'];
const COUNT = 24;

const picker = pickers(STYLE);

// Índices deterministas por categoría (0-indexed) para un seed dado.
export function traits(seed) {
  const out = {};
  for (const cat of CATS) {
    out[cat] = picker.idx(seed, cat, COUNT);
  }
  return out;
}

// SVG placeholder síncrono (patrón yeti.js): vista previa vectorial simple.
export function render(seed, options = {}) {
  const layers = [
    '<rect width="240" height="240" fill="#18181c"/>',
    '<circle cx="120" cy="104" r="62" fill="#3a3a42"/>',
    '<circle cx="98" cy="96" r="7" fill="#18181c"/>',
    '<circle cx="142" cy="96" r="7" fill="#18181c"/>',
    '<path d="M96 130 Q120 148 144 130" stroke="#18181c" stroke-width="5" fill="none"/>',
    `<text x="120" y="214" font-family="sans-serif" font-size="18" fill="#e8e8ec" text-anchor="middle">real · ${seed}</text>`,
  ];
  return svgDoc(options.size, layers);
}

// PNG fotorrealista compuesto (async): delega en composeAvatar.
export async function renderRaster(seed, options = {}) {
  const t = traits(seed);
  const picks = {};
  for (const cat of CATS) picks[cat] = t[cat];
  const buf = await composeAvatar(picks, options);
  return buf;
}

// JSON con los rasgos del seed (sin SVG).
export async function renderJson(seed) {
  return traits(seed);
}