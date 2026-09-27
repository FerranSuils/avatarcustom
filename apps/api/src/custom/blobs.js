/*! "blobs" — organic overlapping blob shapes, deterministic per seed. */
import { pickers, svgDoc, normColor, rng } from './hash.js';

const { idx } = pickers('blobs');
const PALETTES = [
  ['#ff6b6b', '#ffd93d', '#6bcB77'], ['#4d96ff', '#6bcbff', '#a0e7e5'],
  ['#f038ff', '#ff8dc7', '#ffd6e0'], ['#ffa62b', '#ff6363', '#ffe15d'],
  ['#22c55e', '#86efac', '#bef264'], ['#8b5cf6', '#c4b5fd', '#f0abfc'],
  ['#0ea5e9', '#38bdf8', '#a5f3fc'], ['#ef4444', '#fb923c', '#fbbf24'],
  ['#14b8a6', '#5eead4', '#99f6e4'], ['#e11d48', '#fb7185', '#fecdd3'],
  ['#7c3aed', '#a78bfa', '#ddd6fe'], ['#65a30d', '#a3e635', '#d9f99d'],
  ['#0891b2', '#22d3ee', '#cffafe'], ['#db2777', '#f472b6', '#fbcfe8'],
];
const BG = ['#0f172a', '#111827', '#1e293b', '#f8fafc', '#fef9c3', '#ecfeff', '#fdf2f8', '#1a1a2e', '#020617', '#0c4a6e', '#f0fdfa', '#fef2f2'];

function blob(cx, cy, r, rand) {
  const n = 8, pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rr = r * (0.72 + rand() * 0.5);
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  let d = `M${((pts[0][0] + pts[n - 1][0]) / 2).toFixed(1)},${((pts[0][1] + pts[n - 1][1]) / 2).toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const cur = pts[i], nx = pts[(i + 1) % n];
    d += ` Q${cur[0].toFixed(1)},${cur[1].toFixed(1)} ${((cur[0] + nx[0]) / 2).toFixed(1)},${((cur[1] + nx[1]) / 2).toFixed(1)}`;
  }
  return d + 'Z';
}

export function traits(seed) {
  return { palette: idx(seed, 'palette', PALETTES.length), bg: idx(seed, 'bg', BG.length) };
}

export function render(seed, options = {}) {
  const rand = rng('blobs', seed);
  const pal = PALETTES[idx(seed, 'palette', PALETTES.length)];
  const bg = normColor(options.backgroundColor) || BG[idx(seed, 'bg', BG.length)];
  const layers = [`<rect width="240" height="240" fill="${bg}"/>`];
  const centers = [[95, 100], [150, 130], [110, 160]];
  for (let i = 0; i < 3; i++) {
    const [cx, cy] = centers[i];
    layers.push(`<path d="${blob(cx + (rand() - 0.5) * 20, cy + (rand() - 0.5) * 20, 46 + rand() * 22, rand)}" fill="${pal[i % pal.length]}" opacity="0.85"/>`);
  }
  for (let i = 0; i < 3; i++) {
    layers.push(`<circle cx="${(40 + rand() * 160).toFixed(0)}" cy="${(40 + rand() * 160).toFixed(0)}" r="${(4 + rand() * 6).toFixed(0)}" fill="${pal[(i + 1) % pal.length]}"/>`);
  }
  return svgDoc(options.size, layers);
}
