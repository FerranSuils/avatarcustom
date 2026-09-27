/*! "aura" — soft radial gradient glow rings, per seed. */
import { pickers, svgDoc, normColor, rng } from './hash.js';

const { idx } = pickers('aura');
const PALETTES = [
  ['#ff6b6b', '#ffd93d'], ['#4d96ff', '#a0e7e5'], ['#f038ff', '#ffd6e0'], ['#22c55e', '#bef264'],
  ['#8b5cf6', '#f0abfc'], ['#0ea5e9', '#a5f3fc'], ['#fb7185', '#fbbf24'], ['#14b8a6', '#a3e635'],
  ['#f97316', '#fef08a'], ['#d946ef', '#a5f3fc'], ['#6366f1', '#f472b6'], ['#10b981', '#67e8f9'],
  ['#e11d48', '#fb923c'], ['#7c3aed', '#22d3ee'],
];
const BG = ['#0f172a', '#111827', '#1e1b4b', '#0c0a1a', '#1a1a2e', '#042f2e', '#020617', '#1e293b', '#2e1065', '#0c4a6e', '#1a0a2e', '#022c22'];

export function traits(seed) {
  return { palette: idx(seed, 'palette', PALETTES.length), bg: idx(seed, 'bg', BG.length) };
}

export function render(seed, options = {}) {
  const rand = rng('aura', seed);
  const pal = PALETTES[idx(seed, 'palette', PALETTES.length)];
  const bg = normColor(options.backgroundColor) || BG[idx(seed, 'bg', BG.length)];
  const id = `a${idx(seed, 'palette', 9999)}${idx(seed, 'bg', 9999)}`;
  const defs = `<defs>
    <radialGradient id="g1${id}" cx="50%" cy="45%" r="60%"><stop offset="0%" stop-color="${pal[0]}" stop-opacity="0.95"/><stop offset="100%" stop-color="${pal[0]}" stop-opacity="0"/></radialGradient>
    <radialGradient id="g2${id}" cx="55%" cy="60%" r="55%"><stop offset="0%" stop-color="${pal[1]}" stop-opacity="0.9"/><stop offset="100%" stop-color="${pal[1]}" stop-opacity="0"/></radialGradient>
  </defs>`;
  const layers = [`<rect width="240" height="240" fill="${bg}"/>`, defs];
  layers.push(`<circle cx="${(90 + rand() * 60).toFixed(0)}" cy="${(80 + rand() * 60).toFixed(0)}" r="${(90 + rand() * 40).toFixed(0)}" fill="url(#g1${id})"/>`);
  layers.push(`<circle cx="${(90 + rand() * 60).toFixed(0)}" cy="${(100 + rand() * 60).toFixed(0)}" r="${(80 + rand() * 40).toFixed(0)}" fill="url(#g2${id})"/>`);
  // a few glowing dots
  for (let i = 0; i < 5; i++) {
    layers.push(`<circle cx="${(30 + rand() * 180).toFixed(0)}" cy="${(30 + rand() * 180).toFixed(0)}" r="${(1.5 + rand() * 2.5).toFixed(1)}" fill="#fff" opacity="${(0.4 + rand() * 0.5).toFixed(2)}"/>`);
  }
  return svgDoc(options.size, layers);
}
