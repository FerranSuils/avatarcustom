/*! "mosaic" — low-poly grid of two-tone triangle tiles, per seed. */
import { pickers, svgDoc, normColor, rng } from './hash.js';

const { idx } = pickers('mosaic');
const PALETTES = [
  ['#ff6b6b', '#ffd93d', '#6bcB77', '#4d96ff', '#f038ff'], ['#22d3ee', '#818cf8', '#c084fc', '#f472b6', '#34d399'],
  ['#f59e0b', '#ef4444', '#ec4899', '#8b5cf6', '#14b8a6'], ['#0ea5e9', '#38bdf8', '#a5f3fc', '#6366f1', '#a78bfa'],
  ['#84cc16', '#22c55e', '#10b981', '#eab308', '#f97316'], ['#e11d48', '#fb7185', '#fda4af', '#fecdd3', '#f43f5e'],
  ['#1e293b', '#334155', '#64748b', '#94a3b8', '#cbd5e1'], ['#7c2d12', '#c2410c', '#ea580c', '#f97316', '#fdba74'],
  ['#312e81', '#4338ca', '#6366f1', '#818cf8', '#c7d2fe'], ['#064e3b', '#047857', '#10b981', '#6ee7b7', '#d1fae5'],
];

export function traits(seed) {
  return { palette: idx(seed, 'palette', PALETTES.length), grid: 4 + idx(seed, 'grid', 3) };
}

export function render(seed, options = {}) {
  const rand = rng('mosaic', seed);
  const pal = PALETTES[idx(seed, 'palette', PALETTES.length)];
  const n = 4 + Math.floor(rand() * 3); // 4..6 cells per side
  const s = 240 / n;
  const layers = [];
  const col = () => pal[Math.floor(rand() * pal.length)];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const x0 = x * s, y0 = y * s, x1 = x0 + s, y1 = y0 + s;
      if (rand() < 0.5) {
        layers.push(`<polygon points="${x0},${y0} ${x1},${y0} ${x0},${y1}" fill="${col()}"/>`);
        layers.push(`<polygon points="${x1},${y0} ${x1},${y1} ${x0},${y1}" fill="${col()}"/>`);
      } else {
        layers.push(`<polygon points="${x0},${y0} ${x1},${y0} ${x1},${y1}" fill="${col()}"/>`);
        layers.push(`<polygon points="${x0},${y0} ${x1},${y1} ${x0},${y1}" fill="${col()}"/>`);
      }
    }
  }
  if (options.backgroundColor) layers.unshift(`<rect width="240" height="240" fill="${normColor(options.backgroundColor)}"/>`);
  return svgDoc(options.size, layers);
}
