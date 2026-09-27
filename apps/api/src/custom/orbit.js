/*! "orbit" — concentric rings with an orbiting satellite, per seed. */
import { pickers, svgDoc, normColor, rng } from './hash.js';

const { idx } = pickers('orbit');
const PALETTES = [
  ['#ff6b6b', '#ffd93d', '#6bcB77', '#4d96ff'], ['#22d3ee', '#818cf8', '#c084fc', '#f472b6'],
  ['#f59e0b', '#ef4444', '#ec4899', '#8b5cf6'], ['#10b981', '#34d399', '#a3e635', '#facc15'],
  ['#38bdf8', '#0ea5e9', '#6366f1', '#a78bfa'], ['#fb7185', '#fda4af', '#fbcfe8', '#fef3c7'],
  ['#f97316', '#fb923c', '#fdba74', '#fed7aa'], ['#06b6d4', '#67e8f9', '#a5f3fc', '#cffafe'],
  ['#d946ef', '#e879f9', '#f0abfc', '#f5d0fe'], ['#84cc16', '#bef264', '#4ade80', '#22c55e'],
];
const BG = ['#0f172a', '#111827', '#1e1b4b', '#0c4a6e', '#f8fafc', '#fef2f2', '#1a1a2e', '#042f2e', '#020617', '#1e293b', '#f5f3ff', '#0c0a1a'];

export function traits(seed) {
  return { palette: idx(seed, 'palette', PALETTES.length), bg: idx(seed, 'bg', BG.length), rings: 3 + idx(seed, 'rings', 3) };
}

export function render(seed, options = {}) {
  const rand = rng('orbit', seed);
  const pal = PALETTES[idx(seed, 'palette', PALETTES.length)];
  const bg = normColor(options.backgroundColor) || BG[idx(seed, 'bg', BG.length)];
  const nRings = 3 + Math.floor(rand() * 3);
  const layers = [`<rect width="240" height="240" fill="${bg}"/>`];
  for (let i = nRings; i >= 1; i--) {
    const r = 24 + i * (86 / nRings);
    layers.push(`<circle cx="120" cy="120" r="${r.toFixed(1)}" fill="none" stroke="${pal[i % pal.length]}" stroke-width="${(4 + rand() * 6).toFixed(1)}" opacity="0.9"/>`);
  }
  // satellite on the outer ring
  const a = rand() * Math.PI * 2, rr = 24 + nRings * (86 / nRings);
  layers.push(`<circle cx="${(120 + Math.cos(a) * rr).toFixed(1)}" cy="${(120 + Math.sin(a) * rr).toFixed(1)}" r="${(8 + rand() * 6).toFixed(1)}" fill="${pal[0]}"/>`);
  layers.push(`<circle cx="120" cy="120" r="${(10 + rand() * 10).toFixed(1)}" fill="${pal[1 % pal.length]}"/>`);
  return svgDoc(options.size, layers);
}
