/*!
 * Deterministic, style-namespaced selection shared by all custom styles.
 * pickers('anime').pick('Anna', 'hair', HAIR) always returns the same option
 * for the same (style, seed, category).
 */
import crypto from 'node:crypto';

export function pickers(styleName) {
  const idx = (seed, cat, len) =>
    crypto.createHash('sha256').update(`${styleName}|${seed}|${cat}`).digest().readUInt32BE(0) % len;
  const pick = (seed, cat, arr) => arr[idx(seed, cat, arr.length)];
  return { idx, pick };
}

/** Common SVG document wrapper (all styles share the 240×240 template). */
export function svgDoc(size, layers) {
  const s = Math.min(Math.max(Math.trunc(Number(size) || 240), 1), 2048);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="${s}" height="${s}" fill="none">${layers.join('')}</svg>`;
}

/** Normalizes a backgroundColor option (`b6e3f4` or `#b6e3f4`). */
export function normColor(c) {
  if (!c) return null;
  return String(c).startsWith('#') ? c : `#${c}`;
}

/**
 * A dome that hugs the top of the shared head, filled `color`. The head domes up
 * to y44 and is wide (≈x52..188 near the hairline), so a hat with a narrow crown
 * (top hat, boater, cap, beret) leaves the head poking out above the brim. Prepend
 * this BEHIND such a hat so its crown reads as head-width and no skin shows above
 * the brim. Pass a stroke to give the widened base a clean outline when it isn't
 * already drawn inside a stroked group.
 */
export function crownFill(color, stroke, w = 4) {
  const s = stroke ? ` stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"` : '';
  return `<path d="M120 42 C178 42 192 76 192 96 L48 96 C48 76 62 42 120 42 Z" fill="${color}"${s}/>`;
}

/** Deterministic float stream in [0,1) for a (style, seed) — for pattern styles. */
export function rng(styleName, seed) {
  let i = 0;
  return () =>
    crypto.createHash('sha256').update(`${styleName}|${seed}|${i++}`).digest().readUInt32BE(0) / 4294967296;
}
