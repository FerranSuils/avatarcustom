/*!
 * "phoenix" — seed-composed 2D avatar style. Flat, bold-outline firebird faces.
 * All parts authored on the shared template (viewBox 0 0 240 240, head at
 * cx=120, eyes cy≈126, beak ~y150..175) so every combination lines up.
 * Signature: a flaming crest integrated with the crown, a golden beak carrying
 * avataaars-grade expressions (vomit, scream, fire-breath…), a fiery neck ruff
 * and embers rising. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('phoenix');
const S = '#241410';
const W = 4;

// Plumage: fire palette plus a few mystic flames (violet, teal, white-gold).
const PLUME = ['#e8452c', '#c0271d', '#f2761f', '#f5a623', '#d92f4b', '#b03a8c', '#8a4fd0', '#2fa8a0', '#f3ead8', '#ff7a5c'];
// Moody backdrops: ash black, ember red, dawn gold, night sky, volcanic…
const BG = ['#201c1c', '#38100e', '#553a10', '#141b30', '#3d1606', '#2a1030', '#0f2a28', '#33200a', '#251418', '#101820', '#402008', '#1d1030', '#4a1225'];
const BEAKC = ['#f5c542', '#e8a020', '#ffd166', '#d9862b'];

// Tonal helper (same technique as dragon.js) for in-family accents.
const clamp = (x) => Math.max(0, Math.min(255, Math.round(x)));
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (f <= 1) { r *= f; g *= f; b *= f; }
  else { const t = f - 1; r += (255 - r) * t; g += (255 - g) * t; b += (255 - b) * t; }
  return `#${((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b)).toString(16).slice(1)}`;
};

// Flame two-tone [outer, inner] matched to the plumage so mystic phoenixes
// burn in their own colour; everything else gets classic orange/gold fire.
const FLAME = {
  '#f2761f': ['#e8452c', '#ffd94a'],
  '#f5a623': ['#e8452c', '#ffd94a'],
  '#b03a8c': ['#e05ab0', '#ffb3e0'],
  '#8a4fd0': ['#a86ef0', '#e0c3ff'],
  '#2fa8a0': ['#3fd0c0', '#bff5ea'],
  '#f3ead8': ['#ffd94a', '#fff3c4'],
};
const flameOf = (p) => FLAME[p] || ['#ff9a2e', '#ffd94a'];
// Golden beaks darken against gold-ish bodies so they stay readable.
const beakFor = (bk, plume) =>
  (plume === '#f5a623' || plume === '#f3ead8' || plume === '#ff7a5c') ? shade(bk, 0.68) : bk;

// Mirror a left-side fragment across x=120 so pairs stay perfectly symmetric.
const pair = (m) => `${m}<g transform="translate(240 0) scale(-1 1)">${m}</g>`;

// Feathered head on the shared silhouette, with a lighter facial disc.
const head = (p) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${p}" stroke="${S}" stroke-width="${W}"/>` +
  `<path d="M120 94 C147 94 161 113 161 139 C161 170 145 189 120 189 C95 189 79 170 79 139 C79 113 93 94 120 94 Z" fill="${shade(p, 1.16)}"/>`;

// Zig-zag / scalloped feather rings for the neck ruff (drawn BEHIND the head:
// inner radius hides under the chin, only the flame tips fan out around it).
const rad = (d) => (d * Math.PI) / 180;
const pt = (r, deg, cy = 136) => `${(120 + r * Math.cos(rad(deg))).toFixed(1)} ${(cy + r * Math.sin(rad(deg))).toFixed(1)}`;
const spikeRing = (color, n, r1, r2, d0, d1, sw = 3) => {
  let d = `M${pt(r1, d0)}`;
  for (let k = 0; k < n; k++) {
    const a = d0 + ((d1 - d0) * k) / n;
    const b = d0 + ((d1 - d0) * (k + 1)) / n;
    d += ` L${pt(r2, (a + b) / 2)} L${pt(r1, b)}`;
  }
  return `<path d="${d} Z" fill="${color}"${sw ? ` stroke="${S}" stroke-width="${sw}" stroke-linejoin="round"` : ''}/>`;
};
const scallopRing = (color, n, r1, r2, d0, d1, sw = 3) => {
  let d = `M${pt(r1, d0)}`;
  for (let k = 0; k < n; k++) {
    const a = d0 + ((d1 - d0) * k) / n;
    const b = d0 + ((d1 - d0) * (k + 1)) / n;
    d += ` Q${pt(r2, (a + b) / 2)} ${pt(r1, b)}`;
  }
  return `<path d="${d} Z" fill="${color}"${sw ? ` stroke="${S}" stroke-width="${sw}" stroke-linejoin="round"` : ''}/>`;
};

// Fiery neck RUFF variants. (outer flame, inner flame).
const RUFF = [
  () => '',
  (o, i) => spikeRing(o, 9, 66, 94, 15, 165) + spikeRing(i, 9, 62, 80, 15, 165, 0),
  (o, i) => scallopRing(o, 8, 66, 92, 12, 168) + scallopRing(i, 8, 62, 78, 12, 168, 0),
  // side plume tufts flaring by the cheeks
  (o, i) => pair(
    `<path d="M62 148 C40 146 24 158 18 176 C30 172 38 176 36 188 C50 186 60 172 62 158 Z" fill="${o}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M56 154 C44 156 34 164 30 174" fill="none" stroke="${i}" stroke-width="2.5" stroke-linecap="round"/>`
  ),
  (o, i) => spikeRing(o, 12, 68, 88, 10, 170) + spikeRing(i, 12, 64, 78, 10, 170, 0),
  // wide dramatic collar with ember tips
  (o, i) => spikeRing(o, 6, 66, 102, 20, 160) + spikeRing(i, 6, 62, 84, 20, 160, 0) +
    `<circle cx="207" cy="190" r="3" fill="${i}"/><circle cx="33" cy="190" r="3" fill="${i}"/>`,
];

// SIGNATURE flaming CREST — one connected flame silhouette whose base dips
// below the crown outline so it always reads as part of the head (no skullcap).
const CREST = [
  // classic tri-flame
  (o, i) => `<path d="M88 62 C84 48 92 34 90 20 C99 28 103 36 107 30 C109 16 115 8 121 4 C126 12 126 22 130 28 C135 22 136 14 142 10 C146 24 150 40 152 62 Z" fill="${o}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M100 58 C98 46 104 36 103 26 C108 32 112 34 115 28 C117 18 120 14 122 12 C126 20 126 28 130 32 C133 28 134 24 137 22 C140 34 142 48 142 58 Z" fill="${i}"/>` +
    `<circle cx="112" cy="6" r="2.4" fill="${i}"/><circle cx="146" cy="14" r="2" fill="${i}"/>`,
  // tall single blaze
  (o, i) => `<path d="M96 60 C92 44 100 34 98 22 C104 28 108 26 110 18 C112 8 118 2 122 6 C128 12 126 24 130 30 C136 24 138 30 136 38 C142 44 146 52 146 60 Z" fill="${o}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M106 56 C104 44 110 36 110 26 C114 32 118 28 120 18 C124 24 122 34 126 40 C130 44 132 50 132 56 Z" fill="${i}"/>` +
    `<circle cx="126" cy="2" r="2.2" fill="${i}"/>`,
  // flame mohawk row
  (o, i) => `<path d="M84 62 C82 50 86 42 84 32 C92 40 94 46 96 40 C96 28 100 20 104 16 C108 24 108 34 110 38 C112 26 116 18 120 12 C124 18 128 26 130 38 C132 34 132 24 136 16 C140 20 144 28 144 40 C146 46 148 40 156 32 C154 42 158 50 156 62 Z" fill="${o}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M108 56 C108 44 112 34 120 26 C128 34 132 44 132 56 Z" fill="${i}"/>`,
  // side-swept blaze trailing right
  (o, i) => `<path d="M90 60 C88 48 92 38 100 32 C96 24 102 14 112 10 C110 20 116 24 124 22 C134 18 148 20 158 14 C154 24 160 30 170 30 C162 40 168 44 178 46 C168 54 156 56 148 52 C142 58 132 62 124 60 Z" fill="${o}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M104 52 C102 42 108 34 116 30 C114 24 120 18 126 16 C126 22 132 26 140 24 C138 32 146 36 152 36 C146 44 138 48 130 46 C124 52 114 56 104 52 Z" fill="${i}"/>` +
    `<circle cx="182" cy="38" r="2.4" fill="${i}"/>`,
  // twin flame horns joined by a low fire ridge
  (o, i) => `<path d="M86 60 C80 48 82 36 74 26 C86 30 92 24 90 12 C100 20 104 32 102 44 C108 38 132 38 138 44 C136 32 140 20 150 12 C148 24 154 30 166 26 C158 36 160 48 154 60 Z" fill="${o}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M92 52 C88 42 88 34 84 28 C92 30 96 24 96 18 C100 28 100 40 96 50 Z" fill="${i}"/>` +
    `<path d="M148 52 C152 42 152 34 156 28 C148 30 144 24 144 18 C140 28 140 40 144 50 Z" fill="${i}"/>`,
  // modest ember tuft
  (o, i) => `<path d="M102 58 C100 48 104 40 102 32 C108 38 110 40 112 34 C114 26 118 22 120 18 C124 24 124 32 128 36 C132 32 132 28 136 26 C138 36 140 48 138 58 Z" fill="${o}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M112 54 C112 44 116 36 120 30 C124 36 126 44 126 54 Z" fill="${i}"/>` +
    `<circle cx="121" cy="12" r="2" fill="${i}"/>`,
];

// Flame "eyebrow" accents (~y96..116). Fierce or fiery, seed's choice.
const BROWS = [
  (o) => pair(`<path d="M84 112 C88 100 98 94 112 98 C102 102 94 108 90 116 Z" fill="${o}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`),
  () => `<path d="M86 112 L114 102 M154 112 L126 102" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  (o) => pair(`<path d="M86 110 C88 102 94 98 100 98 C96 102 92 106 92 112 Z M98 108 C100 100 106 96 112 96 C108 100 104 104 104 110 Z" fill="${o}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`),
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// Small expression building blocks (shared eye anchors: cy 126, cx 98 / 142).
const eyeO = (cx, r = 10) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="127" r="5" fill="${S}"/><circle cx="${cx - 2}" cy="123" r="1.8" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 140 C${cx - 4} 150 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 150 ${cx} 140 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set, plus a flame-glint theme variant.
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — in love with the sunrise
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — burnt out
  () => xeye(98, 126) + xeye(142, 126),
  // crying tears (soon steam)
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // flame-glint — golden iris with a little flame reflection
  () => pair(`<circle cx="98" cy="126" r="11" fill="#ffd94a" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="5" fill="${S}"/><path d="M95 118 C94 114 97 112 97 108 C100 112 99 116 97 119 Z" fill="#fff" opacity="0.9"/>`),
];

// BEAK / MOUTH — the golden beak carries the full avataaars-grade expression
// set. Takes (b beak, p plume, fo flame outer, fi flame inner).
const IN = '#3a1208';
const nost = `<ellipse cx="113" cy="151" rx="1.8" ry="2.6" fill="${IN}"/><ellipse cx="127" cy="151" rx="1.8" ry="2.6" fill="${IN}"/>`;
const beakClosed = (b) =>
  `<path d="M96 148 Q120 136 144 148 Q140 166 120 176 Q100 166 96 148 Z" fill="${b}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + nost;
const MOUTH = [
  // smile — upturned seam
  (b) => beakClosed(b) + `<path d="M103 162 Q120 174 137 162" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // big laugh — beak thrown open, tongue showing
  (b) => `<path d="M96 150 Q120 140 144 150 Q142 178 120 188 Q98 178 96 150 Z" fill="${IN}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M96 150 Q120 134 144 150 Q132 158 120 158 Q108 158 96 150 Z" fill="${b}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M108 178 Q120 170 132 178 Q126 187 120 187 Q114 187 108 178 Z" fill="#e5738a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` + nost,
  // scream — huge gape, uvula, shock lines
  (b) => `<path d="M94 148 Q120 134 146 148 Q152 180 120 196 Q88 180 94 148 Z" fill="${IN}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M94 148 Q120 132 146 148 Q133 156 120 156 Q107 156 94 148 Z" fill="${b}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<circle cx="120" cy="165" r="4" fill="#c04545"/>` +
    `<path d="M108 186 Q120 178 132 186 Q126 192 120 192 Q114 192 108 186 Z" fill="#e5738a"/>` +
    `<path d="M78 144 l-10 -4 M162 144 l10 -4" stroke="${S}" stroke-width="3" stroke-linecap="round"/>` + nost,
  // grimace — beak-grit with a serrated band
  (b) => beakClosed(b) +
    `<rect x="100" y="156" width="40" height="12" rx="3" fill="#fff" stroke="${S}" stroke-width="2.5"/>` +
    `<path d="M108 156 v12 M116 156 v12 M124 156 v12 M132 156 v12" stroke="${S}" stroke-width="1.5"/>` +
    `<path d="M92 152 l-7 -3 M148 152 l7 -3" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // tongue out — cheeky
  (b) => beakClosed(b) + `<path d="M103 162 Q120 172 137 162" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M112 168 Q111 185 121 185 Q131 185 130 168 Q121 174 112 168 Z" fill="#e5738a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // vomit — cartoonish light-green stream pouring from the beak
  (b) => `<path d="M96 148 Q120 136 144 148 Q136 158 120 160 Q104 158 96 148 Z" fill="${b}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M104 158 Q120 166 136 158 Q130 170 120 170 Q110 170 104 158 Z" fill="${IN}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M106 162 C102 178 101 192 105 204 Q120 212 135 204 C139 192 138 178 134 162 Q120 170 106 162 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="188" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="126" cy="194" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="100" cy="209" r="2.8" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="140" cy="207" r="2.4" fill="#a8e05f" stroke="${S}" stroke-width="2"/>` + nost,
  // eating — cheeks puffed, wrestling a very alive worm
  (b, p) => `<circle cx="92" cy="160" r="12" fill="${p}" stroke="${S}" stroke-width="3"/><circle cx="148" cy="160" r="12" fill="${p}" stroke="${S}" stroke-width="3"/>` +
    beakClosed(b) + `<path d="M104 162 q8 5 16 0 q8 5 16 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M118 164 C108 168 104 178 110 186 C116 193 124 191 123 184" fill="none" stroke="#e58fa2" stroke-width="5" stroke-linecap="round"/>` +
    `<circle cx="123" cy="182" r="3.2" fill="#e58fa2" stroke="${S}" stroke-width="1.5"/><circle cx="124.2" cy="181.2" r="1" fill="${S}"/>`,
  // sad frown — droopy beak
  (b) => `<path d="M98 152 Q120 142 142 152 Q140 170 120 178 Q100 170 98 152 Z" fill="${b}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + nost +
    `<path d="M104 170 Q120 158 136 170" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // serious — flat clamped seam
  (b) => beakClosed(b) + `<path d="M102 163 h36" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // disbelief — wavy seam
  (b) => beakClosed(b) + `<path d="M100 163 q5 -5 10 0 t10 0 t10 0 t10 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // FIRE-BREATH — theme special: a flame puff blasting from the open beak
  (b, p, fo, fi) => `<path d="M100 150 Q120 140 140 150 Q138 166 120 172 Q102 166 100 150 Z" fill="${IN}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M100 150 Q120 138 140 150 Q130 156 120 156 Q110 156 100 150 Z" fill="${b}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M104 164 C94 180 90 196 96 210 C103 203 110 208 120 214 C130 208 137 203 144 210 C150 196 146 180 136 164 Q120 172 104 164 Z" fill="${fo}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M112 170 C107 182 106 194 111 203 Q120 209 129 203 C134 194 133 182 128 170 Q120 175 112 170 Z" fill="${fi}"/>` +
    `<circle cx="90" cy="182" r="2.5" fill="${fi}"/><circle cx="150" cy="182" r="2.5" fill="${fi}"/>` + nost,
  // whistle — tiny o-beak and a floating note
  (b) => `<path d="M108 150 Q120 142 132 150 Q134 162 120 170 Q106 162 108 150 Z" fill="${b}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<ellipse cx="120" cy="158" rx="6" ry="7" fill="${IN}"/>` +
    `<path d="M156 134 v15" stroke="${S}" stroke-width="3" stroke-linecap="round"/><ellipse cx="152.5" cy="150" rx="4.5" ry="3.5" fill="${S}"/><path d="M156 134 q9 3 9 10" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

// Downy feather flicks on the cheeks (tonal, mostly none).
const CHEEKS = [
  () => '',
  () => '',
  (c) => pair(`<g fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M64 134 l9 6 -9 6"/><path d="M66 150 l9 6 -9 6"/></g>`),
  (c) => pair(`<g fill="${c}"><circle cx="68" cy="136" r="2.6"/><circle cx="74" cy="146" r="2.6"/><circle cx="66" cy="156" r="2.4"/></g>`),
];

// Ember particles rising around the head (several none).
const fleck = (x, y, c) =>
  `<path d="M${x} ${y} C${x - 4} ${y - 6} ${x - 2} ${y - 11} ${x} ${y - 15} C${x + 2} ${y - 11} ${x + 4} ${y - 6} ${x} ${y} Z" fill="${c}"/>`;
const PARTICLES = [
  () => '',
  () => '',
  // sparse embers
  (o, i) => `<g fill="${o}"><circle cx="44" cy="118" r="3"/><circle cx="56" cy="86" r="2.4"/><circle cx="70" cy="56" r="2"/><circle cx="196" cy="110" r="3"/><circle cx="186" cy="76" r="2.2"/><circle cx="206" cy="146" r="2"/></g>` +
    `<g fill="${i}"><circle cx="50" cy="102" r="1.6"/><circle cx="200" cy="92" r="1.6"/><circle cx="64" cy="70" r="1.4"/></g>`,
  // rising flame flecks
  (o, i) => fleck(40, 140, o) + fleck(58, 84, o) + fleck(198, 128, o) + fleck(184, 68, o) +
    `<g fill="${i}"><circle cx="46" cy="112" r="1.8"/><circle cx="192" cy="96" r="1.8"/><circle cx="66" cy="60" r="1.5"/><circle cx="204" cy="150" r="1.5"/></g>`,
  // smoke wisps with a few embers
  (o) => `<g fill="none" stroke="#9aa2ac" stroke-width="3" stroke-linecap="round" opacity="0.7"><path d="M38 150 C32 138 40 130 34 118 C30 110 36 102 34 96"/><path d="M204 142 C210 130 202 122 208 110 C212 102 206 94 208 88"/></g>` +
    `<g fill="${o}"><circle cx="48" cy="160" r="2.4"/><circle cx="196" cy="154" r="2.4"/></g>`,
  // ember storm
  (o, i) => `<g fill="${o}"><circle cx="38" cy="150" r="3"/><circle cx="52" cy="112" r="2.6"/><circle cx="44" cy="76" r="2.2"/><circle cx="68" cy="46" r="2"/><circle cx="202" cy="144" r="3"/><circle cx="190" cy="106" r="2.6"/><circle cx="198" cy="70" r="2.2"/><circle cx="172" cy="42" r="2"/></g>` +
    fleck(30, 128, o) + fleck(210, 120, o) +
    `<g fill="${i}"><circle cx="44" cy="132" r="1.6"/><circle cx="58" cy="94" r="1.4"/><circle cx="196" cy="126" r="1.6"/><circle cx="184" cy="86" r="1.4"/></g>`,
];

// Flame halo ring behind the head (mostly none).
const HALO = [
  () => '',
  () => '',
  (o, i) => `<circle cx="120" cy="122" r="88" fill="none" stroke="${o}" stroke-width="5" opacity="0.85" stroke-dasharray="16 10"/>` +
    `<circle cx="120" cy="122" r="79" fill="none" stroke="${i}" stroke-width="3" opacity="0.6" stroke-dasharray="6 12"/>`,
  (o, i) => `<circle cx="120" cy="122" r="84" fill="none" stroke="${o}" stroke-width="4" opacity="0.8"/>` +
    [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M120 22 L113 36 L127 36 Z" transform="rotate(${a} 120 122)" fill="${i}" opacity="0.85"/>`).join(''),
];

// Tail-feather tips peeking from behind (mostly none).
const TAIL = [
  () => '',
  () => '',
  (o, i) => pair(
    `<path d="M98 196 C76 216 48 224 24 218 C36 210 42 200 42 188 C56 200 76 204 96 198 Z" fill="${o}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M40 208 C58 208 76 204 92 198" fill="none" stroke="${i}" stroke-width="2.5" stroke-linecap="round"/>`
  ),
  (o, i) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round" fill="${o}"><path d="M160 210 C176 200 196 198 214 206 C198 210 188 218 184 228 C176 220 168 214 160 210 Z"/><path d="M166 198 C178 184 198 176 218 178 C204 186 196 196 194 208 C186 202 176 198 166 198 Z"/></g>` +
    `<circle cx="206" cy="204" r="3" fill="${i}"/><circle cx="208" cy="186" r="3" fill="${i}"/>`,
];

// Rebirth egg tucked in a corner (mostly none) — takes flame colours for glow.
const EGG = [
  () => '',
  () => '',
  (o, i) => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M44 190 C56 190 62 202 62 214 C62 226 54 234 44 234 C34 234 26 226 26 214 C26 202 32 190 44 190 Z" fill="#f6e8cc"/><path d="M32 210 l8 6 8 -8 8 8 6 -6" fill="none" stroke-width="2.5"/></g>` +
    `<circle cx="44" cy="184" r="2" fill="${i}"/><circle cx="56" cy="190" r="1.6" fill="${i}"/>`,
  (o, i) => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M196 190 C208 190 214 202 214 214 C214 226 206 234 196 234 C186 234 178 226 178 214 C178 202 184 190 196 190 Z" fill="#f6e8cc"/><path d="M184 206 l8 5 7 -7 9 7" fill="none" stroke-width="2.5"/></g>` +
    `<path d="M196 188 C194 180 198 174 196 168 C202 172 202 178 200 183 Z" fill="${o}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><circle cx="197" cy="171" r="1.4" fill="${i}"/>`,
];

const CATS = { bg: BG, plume: PLUME, beakColor: BEAKC, halo: HALO, tail: TAIL, ruff: RUFF, cheeks: CHEEKS, brows: BROWS, eyes: EYES, mouth: MOUTH, crest: CREST, particles: PARTICLES, egg: EGG };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const plume = p('plume');
  const [fo, fi] = flameOf(plume);
  const beakC = beakFor(p('beakColor'), plume);
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('halo')(fo, fi),
    p('tail')(fo, fi),
    p('ruff')(fo, fi),
    head(plume),
    p('cheeks')(shade(plume, 0.72)),
    p('brows')(fo),
    p('eyes')(),
    p('mouth')(beakC, plume, fo, fi),
    p('crest')(fo, fi),
    p('particles')(fo, fi),
    p('egg')(fo, fi),
  ];
  return svgDoc(options.size, layers);
}
