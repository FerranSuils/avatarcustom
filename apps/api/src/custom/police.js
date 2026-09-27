/*!
 * "police" — seed-composed 2D avatar style. Police officers in peaked caps and
 * helmets with metal badges and Sillitoe checkerboard bands, optional aviator
 * sunglasses, serious brows, mustaches, and navy uniform shirts with ties,
 * collar numerals, or a hi-vis vest. All parts are authored on the shared
 * template (viewBox 0 0 240 240, face at cx=120) so every cap + glasses +
 * collar combination lines up. A cap hides the crown hair, sunglasses over the
 * eyes suppress the eye render, and a mustache clears the mouth. Add entries to
 * any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('police');
const S = '#141414';
const W = 4;
const NAVY = '#1f2a44';
const DARKNAVY = '#161f36';
const BLACK = '#1a1d21';
const GOLD = '#e0b32a';
const SILVER = '#c9ccd1';

// Diverse complexions, light to deep.
const SKIN = ['#ffdbb4', '#f8d3b0', '#eab188', '#e8b98c', '#dca877', '#c68642', '#a9744f', '#8d5524', '#7a4a2b', '#5c3a21'];
// Natural hair / mustache tones with plenty of grey.
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#caa14a', '#5c3a21', '#8a8f98', '#b0b0b0', '#e8e8e8'];
// Backgrounds: navy, steel grey, slate, badge gold.
const BG = ['#1f2a44', '#25335a', '#2b3a5f', '#3a4a6b', '#6b7280', '#8a9199', '#455a64', '#37474f', '#2f3b52', '#d4af37', '#c9a227', '#5b6470', '#7a8390'];

const NATURAL = HAIRC;
const beardColor = (c) => (NATURAL.includes(c) ? c : '#3a2a20');
// These FACIAL indices are mustaches sitting over the lip — they clear the mouth.
const MUST_CLEARS = new Set([3, 4]);

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M105 192 h30 v24 h-30 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (col) =>
  `<path d="M26 240 C28 214 56 205 96 204 L112 220 Q120 224 128 220 L144 204 C184 205 212 214 214 240 Z" fill="${col}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

// A row of Sillitoe checkerboard squares (two offset rows) for cap bands.
const checkerBand = (x, y, w, h, n) => {
  const cw = w / n;
  let s = '';
  for (let i = 0; i < n; i++) {
    s += `<rect x="${x + i * cw}" y="${y}" width="${cw}" height="${h}" fill="${i % 2 ? '#ffffff' : '#1a1d21'}"/>`;
    s += `<rect x="${x + i * cw}" y="${y + h}" width="${cw}" height="${h}" fill="${i % 2 ? '#1a1d21' : '#ffffff'}"/>`;
  }
  return s;
};

// A five-point star (sheriff / campaign badge), deterministic geometry.
const star = (cx, cy, r, col) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 ? r * 0.45 : r;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${col}" stroke="${S}" stroke-width="1.2" stroke-linejoin="round"/>`;
};

// A small heraldic cap badge with a crest tip.
const capBadge = (cx, cy, col) =>
  `<g transform="translate(${cx} ${cy})" stroke="${S}" stroke-width="1.4" stroke-linejoin="round">` +
  `<path d="M0 -13 V-9" stroke="${col}" stroke-width="2"/>` +
  `<path d="M-9 -9 H9 V1 Q9 9 0 13 Q-9 9 -9 1 Z" fill="${col}"/>` +
  `<circle cx="0" cy="2" r="3" fill="none" stroke="${S}" stroke-width="1.1"/>` +
  `</g>`;

// Diagonal siren wash / spotlight behind the character (over the flat bg).
const BACKDROP = [
  () => '',
  () => '',
  () => '',
  // siren red/blue split in the lower corners
  () => `<path d="M0 130 L120 240 L0 240 Z" fill="#1f6fe0" opacity="0.4"/><path d="M240 130 L120 240 L240 240 Z" fill="#e02b3a" opacity="0.4"/>`,
  // overhead spotlight glow
  () => `<path d="M120 -12 L36 240 L204 240 Z" fill="#ffffff" opacity="0.08"/>`,
  // faint steel diagonals
  () => `<g stroke="#ffffff" stroke-width="10" opacity="0.05"><path d="M-20 60 L60 -20 M-20 140 L140 -20 M-20 220 L220 -20"/></g>`,
];

// Navy uniform shirt with a collar, epaulettes, and buttons; optional tie,
// collar numerals, or a hi-vis vest layered over the top.
const policeShirt = (col, opts = {}) => {
  const tie = opts.tie || false;
  const vest = opts.vest || false;
  const numerals = opts.numerals || false;
  return (
    shoulders(col) +
    `<path d="M98 204 L120 226 L142 204 L132 204 L120 218 L108 204 Z" fill="${DARKNAVY}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<g fill="${col}" stroke="${S}" stroke-width="2"><path d="M60 206 l24 4 l-2 10 l-24 -5 Z"/><path d="M180 206 l-24 4 l2 10 l24 -5 Z"/></g>` +
    `<path d="M120 226 V240" stroke="${S}" stroke-width="2" opacity="0.5"/>` +
    `<g fill="${GOLD}" stroke="${S}" stroke-width="0.8"><circle cx="120" cy="231" r="2.2"/><circle cx="120" cy="239" r="2.2"/></g>` +
    (numerals ? `<g fill="${GOLD}"><circle cx="108" cy="210" r="2.2"/><circle cx="132" cy="210" r="2.2"/></g>` : '') +
    (tie ? `<path d="M120 220 L113 227 L120 246 L127 227 Z" fill="#0f1830" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M116 224 L120 222 L124 224" fill="none" stroke="${S}" stroke-width="1.5"/>` : '') +
    (vest
      ? `<path d="M42 240 C44 218 66 210 96 208 L112 221 Q120 225 128 221 L144 208 C174 210 196 218 198 240 Z" fill="#cfe22e" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
        `<path d="M78 214 V240 M162 214 V240" stroke="${SILVER}" stroke-width="8"/>` +
        `<path d="M58 228 Q120 234 182 228" stroke="${SILVER}" stroke-width="5" fill="none"/>`
      : '')
  );
};

const COLLAR = [
  () => policeShirt(NAVY, { numerals: true }),
  () => policeShirt(NAVY, { tie: true }),
  () => policeShirt(DARKNAVY, { tie: true, numerals: true }),
  () => policeShirt('#2b3a5f', { numerals: true }),
  () => policeShirt(NAVY, { vest: true }),
  () => policeShirt(BLACK, { tie: true }),
];

// Chest insignia: star badge, shield badge, name bar, or whistle.
const CHEST = [
  () => '',
  () => '',
  () => star(98, 222, 9, GOLD),
  () => `<g transform="translate(98 222)" stroke="${S}" stroke-width="1.4" stroke-linejoin="round"><path d="M-8 -8 H8 V0 Q8 8 0 11 Q-8 8 -8 0 Z" fill="${SILVER}"/><path d="M0 -3 l2 4 -2 4 -2 -4 Z" fill="${NAVY}"/></g>`,
  () => `<rect x="130" y="216" width="30" height="7" rx="1.5" fill="${SILVER}" stroke="${S}" stroke-width="1.2"/><path d="M134 219.5 h22" stroke="${S}" stroke-width="1" opacity="0.5"/>`,
  () => `<path d="M100 206 Q120 216 138 206" fill="none" stroke="${SILVER}" stroke-width="2"/><rect x="126" y="212" width="15" height="7" rx="3.5" fill="${SILVER}" stroke="${S}" stroke-width="1.2"/><circle cx="129" cy="215.5" r="1.8" fill="${S}"/>`,
];

// Shoulder radio mic clipped to an epaulette with a coiled cord.
const SHOULDERMIC = [
  () => '',
  () => '',
  () => `<g stroke="${S}" stroke-width="1.5" stroke-linejoin="round"><rect x="66" y="206" width="12" height="20" rx="2.5" fill="#15181c"/><rect x="69" y="209" width="6" height="4" fill="#8fd8ea"/><circle cx="72" cy="220" r="1.5" fill="${SILVER}"/><path d="M78 210 q10 4 4 12 q-8 6 0 14" fill="none" stroke="#22262a" stroke-width="2.5"/></g>`,
  () => `<g stroke="${S}" stroke-width="1.5" stroke-linejoin="round"><rect x="162" y="206" width="12" height="20" rx="2.5" fill="#15181c"/><rect x="165" y="209" width="6" height="4" fill="#8fd8ea"/><circle cx="168" cy="220" r="1.5" fill="${SILVER}"/><path d="M162 210 q-10 4 -4 12 q8 6 0 14" fill="none" stroke="#22262a" stroke-width="2.5"/></g>`,
  () => `<rect x="150" y="206" width="10" height="14" rx="2" fill="#15181c" stroke="${S}" stroke-width="1.5"/><path d="M155 206 v-4" stroke="${S}" stroke-width="2"/>`,
];

const FACIAL = [
  () => '',
  () => '',
  // stubble
  () => `<path d="M70 150 C78 196 96 208 120 208 C144 208 162 196 170 150 C170 176 150 192 120 192 C90 192 70 176 70 150 Z" fill="#00000026"/>`,
  // classic straight mustache — index 3, clears the mouth
  (c) => `<path d="M120 160 C108 153 96 155 90 164 C99 170 110 166 120 163 C130 166 141 170 150 164 C144 155 132 153 120 160 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // horseshoe mustache — index 4, clears the mouth
  (c) => `<path d="M120 158 C106 150 92 153 88 164 C88 172 96 174 104 172 C110 170 116 166 120 164 C124 166 130 170 136 172 C144 174 152 172 152 164 C148 153 134 150 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // full beard (mouth still shows)
  (c) => `<path d="M66 148 C72 198 96 212 120 212 C144 212 168 198 174 148 C174 178 166 188 150 190 C150 176 90 176 90 190 C74 188 66 178 66 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // goatee (mouth still shows)
  (c) => `<path d="M108 172 q12 5 24 0 q3 16 -12 30 q-15 -14 -12 -30 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 159 C112 154 102 156 98 162 C106 165 113 162 120 160 C127 162 134 165 142 162 C138 156 128 154 120 159 Z" fill="${c}" stroke="${S}" stroke-width="2.5"/>`,
];

const BROWS = [
  // authoritative flat
  () => `<path d="M84 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // stern angled
  () => `<path d="M84 102 l26 6" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M156 102 l-26 6" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // thick straight
  () => `<path d="M84 105 h28" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M128 105 h28" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // slightly raised
  () => `<path d="M84 107 q13 -6 26 -1" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 106 q13 -5 26 1" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // furrowed toward the center
  () => `<path d="M86 104 q13 4 24 3" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M154 104 q-13 4 -24 3" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // even, level
  () => `<path d="M85 106 h25" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 106 h25" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
];

const EYES = [
  // steady round
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4.6" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.6" fill="${S}"/>`,
  // focused
  () => `<path d="M86 121 q12 -3 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="128" r="4.4" fill="${S}"/><path d="M130 121 q12 -3 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="128" r="4.4" fill="${S}"/>`,
  // stern deep-set
  () => `<path d="M85 122 q13 -3 26 2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><circle cx="98" cy="128" r="4" fill="${S}"/><path d="M129 122 q13 -3 26 2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><circle cx="142" cy="128" r="4" fill="${S}"/>`,
  // alert wide
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="126" r="5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="126" r="5" fill="${S}"/>`,
  // narrowed
  () => `<path d="M86 124 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="129" r="3.4" fill="${S}"/><path d="M130 124 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="129" r="3.4" fill="${S}"/>`,
  // sharp almond
  () => `<path d="M86 126 q12 -9 24 0 q-12 7 -24 0 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="98" cy="126" r="4" fill="${S}"/><path d="M130 126 q12 -9 24 0 q-12 7 -24 0 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="142" cy="126" r="4" fill="${S}"/>`,
  // side glance
  () => `<ellipse cx="98" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="126" r="4.4" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="126" r="4.4" fill="${S}"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M112 142 q8 6 16 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="112" cy="141" r="1.6" fill="${S}"/><circle cx="128" cy="141" r="1.6" fill="${S}"/>`,
  () => `<path d="M120 130 L120 144 q-5 3 -9 1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

const MOUTH = [
  // set line
  () => `<path d="M104 168 q16 3 32 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // neutral
  () => `<path d="M106 168 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // slight professional smile
  () => `<path d="M104 166 Q120 175 136 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // firm command
  () => `<path d="M104 160 Q120 156 136 160 Q136 174 120 176 Q104 174 104 160 Z" fill="#7a2233" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M106 162 Q120 160 134 162 L132 167 Q120 165 108 167 Z" fill="#fff"/>`,
  // pressed serious
  () => `<path d="M106 167 q14 -2 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // slight frown
  () => `<path d="M104 172 Q120 162 136 172" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // smirk
  () => `<path d="M106 166 q14 6 28 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// Aviator / tactical sunglasses. Every non-empty entry covers the eyes, so the
// render suppresses the eye layer whenever one is worn.
const GLASSES = [
  () => '',
  () => '',
  () => '',
  // black aviators
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M78 117 H114 Q118 117 117 124 Q114 137 98 137 Q82 137 79 126 Q77 118 78 117 Z" fill="#1b2330"/><path d="M162 117 H126 Q122 117 123 124 Q126 137 142 137 Q158 137 161 126 Q163 118 162 117 Z" fill="#1b2330"/><path d="M114 120 q6 -2 12 0" fill="none"/><path d="M78 118 l-12 -4" fill="none"/><path d="M162 118 l12 -4" fill="none"/><path d="M84 123 l9 1" stroke="#5b6f88" stroke-width="2" fill="none" opacity="0.8"/></g>`,
  // mirrored blue aviators
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M78 117 H114 Q118 117 117 124 Q114 137 98 137 Q82 137 79 126 Q77 118 78 117 Z" fill="#3aa0d8"/><path d="M162 117 H126 Q122 117 123 124 Q126 137 142 137 Q158 137 161 126 Q163 118 162 117 Z" fill="#3aa0d8"/><path d="M114 120 q6 -2 12 0" fill="none"/><path d="M78 118 l-12 -4" fill="none"/><path d="M162 118 l12 -4" fill="none"/><path d="M83 122 l10 2" stroke="#eafff9" stroke-width="2" fill="none" opacity="0.85"/><path d="M131 122 l10 2" stroke="#eafff9" stroke-width="2" fill="none" opacity="0.85"/></g>`,
  // rectangular tactical shades
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="79" y="116" width="34" height="22" rx="5" fill="#181c24"/><rect x="127" y="116" width="34" height="22" rx="5" fill="#181c24"/><path d="M113 122 h14" fill="none"/><path d="M79 120 l-13 -4" fill="none"/><path d="M161 120 l13 -4" fill="none"/><path d="M84 121 l8 0" stroke="#4a5c72" stroke-width="2" opacity="0.8" fill="none"/></g>`,
];

const HAIR = [
  () => '',
  // short crop
  (c) => `<path d="M52 116 C52 72 84 46 120 46 C156 46 188 72 188 116 C188 100 172 90 150 92 C150 78 90 78 90 92 C68 90 52 100 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // side part
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.92"/>`,
  // receding sides
  (c) => `<path d="M52 120 C50 98 58 84 70 82 C66 100 66 112 72 126 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M188 120 C190 98 182 84 170 82 C174 100 174 112 168 126 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // short waves
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // low bun
  (c) => `<path d="M50 120 C50 70 84 44 120 44 C156 44 190 70 190 120 C190 96 172 84 150 88 C150 70 90 70 90 88 C68 84 50 96 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="34" r="12" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // tight coils
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="76" cy="78" r="18"/><circle cx="104" cy="62" r="20"/><circle cx="138" cy="62" r="20"/><circle cx="166" cy="80" r="17"/><path d="M58 110 C58 78 84 54 120 54 C156 54 182 78 182 110 C182 96 168 88 150 90 C150 74 90 74 90 90 C72 88 58 96 58 110 Z"/></g>`,
];

// Signature navy/black peaked cap. Checker band, silver or gold badge.
const peakedCap = (crown, opts = {}) => {
  const checker = opts.checker !== false;
  const bandCol = opts.bandCol || GOLD;
  const badge = opts.badge || SILVER;
  const peakTrim = opts.peakTrim || false;
  return (
    `<path d="M42 98 Q120 86 198 98 Q190 112 120 110 Q50 112 42 98 Z" fill="${BLACK}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    (peakTrim ? `<path d="M56 104 Q120 98 184 104" stroke="${GOLD}" stroke-width="2.5" fill="none" opacity="0.85"/>` : '') +
    `<path d="M58 86 C58 52 86 42 120 42 C154 42 182 52 182 86 C150 76 90 76 58 86 Z" fill="${crown}" stroke="${S}" stroke-width="${W}"/>` +
    (checker ? checkerBand(64, 82, 112, 5, 8) : `<rect x="62" y="82" width="116" height="10" fill="${bandCol}"/><path d="M62 82 h116 M62 92 h116" stroke="#8a6d1e" stroke-width="1" opacity="0.6"/>`) +
    capBadge(120, 64, badge)
  );
};

const CAP = [
  () => '',
  () => '',
  // classic navy peaked cap
  () => peakedCap(NAVY, { checker: true, badge: SILVER }),
  // tall custodian helmet
  () =>
    `<rect x="54" y="94" width="132" height="12" rx="4" fill="${DARKNAVY}" stroke="${S}" stroke-width="3"/>` +
    `<path d="M62 100 C58 44 82 22 120 22 C158 22 182 44 178 100 C150 92 90 92 62 100 Z" fill="${NAVY}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M120 30 V92" stroke="${S}" stroke-width="1.5" opacity="0.3"/>` +
    `<circle cx="120" cy="24" r="6" fill="${DARKNAVY}" stroke="${S}" stroke-width="3"/>` +
    star(120, 66, 12, SILVER),
  // sheriff campaign hat
  () =>
    `<path d="M24 100 Q120 92 216 100 Q120 110 24 100 Z" fill="#c9a66b" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M74 98 C74 66 84 50 120 50 C156 50 166 66 166 98 C140 90 100 90 74 98 Z" fill="#c9a66b" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M96 56 Q100 74 100 92 M144 56 Q140 74 140 92 M120 52 V92" stroke="${S}" stroke-width="1.5" opacity="0.3" fill="none"/>` +
    `<path d="M76 92 h88" stroke="#5c3a21" stroke-width="7"/>` +
    star(120, 74, 11, GOLD),
  // sergeant / officer cap with a gold band
  () => peakedCap(NAVY, { checker: false, bandCol: GOLD, badge: GOLD, peakTrim: true }),
  // white ceremonial / traffic cap
  () => peakedCap('#eef1f4', { checker: true, badge: SILVER }),
  // navy patrol utility cap
  () =>
    `<path d="M108 96 Q60 96 44 108 Q60 113 110 106 Z" fill="${DARKNAVY}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M56 100 C56 62 84 46 120 46 C156 46 184 62 184 100 C150 90 90 90 56 100 Z" fill="${NAVY}" stroke="${S}" stroke-width="${W}"/>` +
    `<rect x="92" y="70" width="56" height="9" rx="2" fill="${DARKNAVY}"/>` +
    `<path d="M96 74.5 h48" stroke="${SILVER}" stroke-width="2" opacity="0.7"/>` +
    `<path d="M120 58 l3 6 -3 5 -3 -5 Z" fill="${SILVER}" stroke="${S}" stroke-width="1"/>`,
];

const CATS = {
  bg: BG,
  skin: SKIN,
  hairColor: HAIRC,
  backdrop: BACKDROP,
  collar: COLLAR,
  chest: CHEST,
  shoulderMic: SHOULDERMIC,
  facial: FACIAL,
  brows: BROWS,
  eyes: EYES,
  nose: NOSE,
  mouth: MOUTH,
  glasses: GLASSES,
  hair: HAIR,
  cap: CAP,
};

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const facialIdx = idx(seed, 'facial', FACIAL.length);
  // A cap hides the crown hair; sunglasses hide the eyes; a mustache clears the mouth.
  const capFrag = p('cap')();
  const glassesFrag = p('glasses')();
  const mouthFrag = MUST_CLEARS.has(facialIdx) ? '' : p('mouth')();
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('backdrop')(),
    neck(skin),
    p('collar')(),
    p('chest')(),
    p('shoulderMic')(),
    ears(skin),
    head(skin),
    FACIAL[facialIdx](beardColor(hairc)),
    p('brows')(),
    glassesFrag ? '' : p('eyes')(),
    p('nose')(),
    mouthFrag,
    glassesFrag,
    capFrag ? '' : p('hair')(hairc),
    capFrag,
  ];
  return svgDoc(options.size, layers);
}
