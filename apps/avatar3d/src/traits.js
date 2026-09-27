/*!
 * Trait system for seed-based 3D avatars.
 *
 * These are the "parts" — but instead of SVG pieces (like the 2D Suils
 * styles), each trait is a prompt fragment. A seed deterministically selects
 * one option per category, which are assembled into a Tripo text-to-3D prompt.
 * Same seed + style -> same traits -> same prompt (and the generated model is
 * then cached by seed, so it is stable across requests).
 */

import crypto from 'node:crypto';

export const STYLES = {
  anime: {
    label: 'Anime',
    template: (t) =>
      `a cute anime-style 3D avatar character, head and shoulders bust, ${t.expression}, ${t.hair}, ${t.eyes}, ${t.accessory}, wearing ${t.outfit}, cel-shaded anime style, clean solid neutral background, centered, high quality game character`,
    traits: {
      hairColor: ['blue', 'pink', 'silver', 'black', 'blonde', 'crimson', 'green', 'purple', 'teal', 'orange'],
      hair: ['spiky {hairColor} hair', 'long flowing {hairColor} hair', 'short messy {hairColor} hair', 'twin-tail {hairColor} hair', 'ponytail {hairColor} hair', 'bob-cut {hairColor} hair', 'wavy {hairColor} hair'],
      eyes: ['big round expressive eyes', 'sharp confident eyes', 'gentle half-closed eyes', 'bright heterochromia eyes'],
      expression: ['a friendly smile', 'a confident smirk', 'a shy soft expression', 'a cheerful open grin', 'a calm neutral look'],
      accessory: ['round glasses', 'no glasses', 'a headband', 'cat-ear headphones', 'a small beret', 'an eyepatch'],
      outfit: ['a school uniform', 'a hoodie', 'a casual bomber jacket', 'a kimono', 'a sailor uniform', 'a futuristic jacket'],
    },
  },
  realistic: {
    label: 'Realistic',
    template: (t) =>
      `a semi-realistic stylized 3D avatar character, head and shoulders portrait, ${t.expression}, ${t.hair}, ${t.eyes}, ${t.accessory}, wearing ${t.outfit}, ${t.skin} skin tone, PBR render, clean solid neutral background, centered, high detail`,
    traits: {
      hairColor: ['brown', 'black', 'blonde', 'auburn', 'grey', 'dark brown', 'ginger'],
      hair: ['short {hairColor} hair', 'curly {hairColor} hair', 'a {hairColor} buzz cut', 'shoulder-length {hairColor} hair', 'a {hairColor} bun', 'braided {hairColor} hair', 'a clean bald head'],
      eyes: ['warm brown eyes', 'blue eyes', 'green eyes', 'hazel eyes', 'dark eyes'],
      expression: ['a warm smile', 'a serious look', 'a slight grin', 'a thoughtful expression', 'a relaxed face'],
      accessory: ['thin glasses', 'no accessory', 'a short beard', 'small earrings', 'a cap'],
      outfit: ['a business shirt', 'a leather jacket', 'a knitted sweater', 'a plain t-shirt', 'a blazer'],
      skin: ['light', 'tan', 'dark', 'olive', 'medium'],
    },
  },
  cartoon: {
    label: 'Cartoon',
    template: (t) =>
      `a cute cartoon 3D avatar character, big head, head and shoulders, ${t.expression}, ${t.hair}, ${t.eyes}, ${t.accessory}, wearing ${t.outfit}, collectible vinyl toy style, clean solid neutral background, centered, smooth render`,
    traits: {
      hairColor: ['red', 'blue', 'green', 'purple', 'yellow', 'pink', 'brown', 'black'],
      hair: ['{hairColor} spiky hair', 'a {hairColor} afro', 'a {hairColor} mohawk', '{hairColor} flat-top hair', '{hairColor} pigtails', 'a {hairColor} beanie'],
      eyes: ['big cartoon eyes', 'winking eyes', 'star-shaped eyes', 'round dot eyes'],
      expression: ['a huge grin', 'a goofy smile', 'a surprised face', 'a happy laugh'],
      accessory: ['big round glasses', 'a party hat', 'no accessory', 'sunglasses', 'a flower'],
      outfit: ['a striped shirt', 'a superhero suit', 'denim overalls', 'a hoodie', 'a lab coat'],
    },
  },
};

/** Deterministic pick: hash(style|seed|category) -> index into the option list. */
function pick(seed, style, category, list) {
  const h = crypto.createHash('sha256').update(`${style}|${seed}|${category}`).digest();
  return list[h.readUInt32BE(0) % list.length];
}

/** Resolves `{other}` placeholders in a trait value using already-picked traits. */
function resolve(value, chosen) {
  return value.replace(/\{(\w+)\}/g, (_, k) => chosen[k] ?? k);
}

/** Returns the resolved trait map for a (style, seed). */
export function pickTraits(style, seed) {
  const def = STYLES[style];
  if (!def) return null;
  const chosen = {};
  // Pick raw values first (so placeholders can reference any category).
  for (const [cat, list] of Object.entries(def.traits)) {
    chosen[cat] = pick(seed, style, cat, list);
  }
  // Resolve placeholders (e.g. hair references hairColor).
  const resolved = {};
  for (const [cat, value] of Object.entries(chosen)) {
    resolved[cat] = resolve(value, chosen);
  }
  return resolved;
}

/** Builds the Tripo text-to-3D prompt for a (style, seed). */
export function buildPrompt(style, seed) {
  const def = STYLES[style];
  if (!def) return null;
  const traits = pickTraits(style, seed);
  return { prompt: def.template(traits), traits };
}

export const styleNames = Object.keys(STYLES);
