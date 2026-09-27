/*!
 * "monk" — seed-composed 2D avatar style. Serene, shaven-headed monks with
 * saffron / maroon / grey robes, mala prayer beads and calm meditative faces.
 * Authored on the shared template (viewBox 0 0 240 240, face at cx=120) so
 * every combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('monk');
const S = '#2b2b2b';
const W = 4;

// Diverse complexions, fair through deep brown.
const SKIN = ['#ffe0bd', '#f3c99a', '#e8b489', '#d99e6a', '#c68642', '#a9703f', '#8d5524', '#7a4a2b', '#6b4226', '#5c3a21'];
// Fringe / stubble / beard tones: black, browns, greys, silver, sage white.
const HAIRC = ['#2b2b2b', '#3a2a20', '#4a3826', '#6b4a2f', '#7d7d7d', '#a8a29a', '#d8d8d8', '#5a5550'];
// Robe cloth: saffron, deep orange, maroon, brick, brown, monastic greys.
const ROBEC = ['#e0891e', '#e8a020', '#cf6a1a', '#7a2f2f', '#6a2626', '#9a3b28', '#6f4a2f', '#6b7280', '#868d97'];
// Backgrounds: temple gold, saffron, cream, misty mountain, jade, dawn, lotus.
const BG = ['#f2d27a', '#f6c165', '#f5ead0', '#c4d2da', '#d8dfe0', '#bcd8c4', '#cfe4d0', '#f3d3c0', '#f6ddc4', '#dcd6ec', '#efe0a8', '#e6cfa8', '#f2d6df', '#cbc3d8'];

// Every fringe/beard tone here is natural, so beards read true (safety net only).
const NATURAL = HAIRC;
const beardColor = (c) => NATURAL.includes(c) ? c : '#4a3826';

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M104 190 L102 214 Q120 224 138 214 L136 190 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Robe over the shoulders (drawn behind the head; the chin sits over the collar).
const shoulders = (c, extra = '') =>
  `<path d="M22 240 C26 212 54 204 120 204 C186 204 214 212 218 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>${extra}`;

const ROBE = [
  // simple V-neck wrap
  (c) => shoulders(c, `<path d="M104 206 L120 228 L136 206" fill="none" stroke="${S}" stroke-width="3"/>`),
  // over one shoulder (kasaya), diagonal drape
  (c) => shoulders(c, `<path d="M60 214 Q120 226 150 206" fill="none" stroke="${S}" stroke-width="3" opacity="0.6"/><path d="M150 206 L96 240" stroke="${S}" stroke-width="3" fill="none" opacity="0.5"/>`),
  // robe with a darker trim border
  (c) => shoulders(c, `<path d="M22 240 C26 212 54 204 120 204 C186 204 214 212 218 240" fill="none" stroke="#00000033" stroke-width="8"/><path d="M104 206 L120 226 L136 206" fill="none" stroke="${S}" stroke-width="3"/>`),
  // Franciscan rounded cowl collar
  (c) => `<path d="M74 214 C74 194 98 188 120 188 C142 188 166 194 166 214 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` + shoulders(c, `<path d="M120 204 L120 224" stroke="${S}" stroke-width="3"/>`),
  // folded lapels
  (c) => shoulders(c, `<path d="M120 206 L92 240 M120 206 L148 240" stroke="${S}" stroke-width="3" fill="none"/><path d="M120 206 L108 226 L120 234 L132 226 Z" fill="#00000022"/>`),
  // high collar with a knot
  (c) => shoulders(c, `<path d="M100 206 Q120 214 140 206" fill="none" stroke="${S}" stroke-width="3"/><circle cx="120" cy="212" r="6" fill="#00000022" stroke="${S}" stroke-width="2"/>`),
];

// Mala (prayer beads) worn around the neck.
const beadArc = (r, fill) =>
  `<g fill="${fill}" stroke="${S}" stroke-width="1.5">${[[88, 204], [95, 212], [103, 218], [111, 222], [120, 224], [129, 222], [137, 218], [145, 212], [152, 204]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;

const BEADS = [
  () => '',
  () => '',
  () => beadArc(4, '#8a5a2f'),
  () => beadArc(4.5, '#5a3a22'),
  // with a guru bead and tassel
  () => beadArc(4, '#7a4a24') + `<circle cx="120" cy="230" r="5" fill="#4a2f1c" stroke="${S}" stroke-width="1.5"/><path d="M120 234 v10" stroke="#caa14a" stroke-width="3"/>`,
  // double strand
  () => beadArc(3.5, '#8a5a2f') + `<g fill="#a06a34" stroke="${S}" stroke-width="1.2">${[[92, 212], [100, 220], [110, 226], [120, 228], [130, 226], [140, 220], [148, 212]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>`,
];

const EYES = [
  // closed, gently downcast lids (meditative)
  () => `<path d="M86 126 q12 7 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 126 q12 7 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // softly closed straight with tiny lashes
  () => `<path d="M87 126 h22" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 126 h22" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M92 129 l-2 3 M104 129 l2 3 M136 129 l-2 3 M148 129 l2 3" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`,
  // gently open, half-lidded, low calm pupils
  () => `<path d="M86 122 q12 4 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><circle cx="98" cy="128" r="3" fill="${S}"/><path d="M130 122 q12 4 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><circle cx="142" cy="128" r="3" fill="${S}"/>`,
  // soft almond, small serene pupils
  () => `<ellipse cx="98" cy="126" rx="10" ry="6" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="3.2" fill="${S}"/><ellipse cx="142" cy="126" rx="10" ry="6" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="3.2" fill="${S}"/>`,
  // downcast in meditation
  () => `<path d="M86 123 h24" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><circle cx="98" cy="129" r="2.6" fill="${S}"/><path d="M130 123 h24" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><circle cx="142" cy="129" r="2.6" fill="${S}"/>`,
  // peaceful upturned closed (gentle smiling eyes)
  () => `<path d="M86 128 q12 -7 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 128 q12 -7 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sleepy half-lids with a lower crease
  () => `<path d="M86 124 q12 5 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M90 130 q8 3 16 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M130 124 q12 5 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M134 130 q8 3 16 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // small calm dots
  () => `<circle cx="98" cy="126" r="3.4" fill="${S}"/><circle cx="142" cy="126" r="3.4" fill="${S}"/>`,
];

const BROWS = [
  () => `<path d="M86 108 q12 -4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 q12 -4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 106 q12 -6 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -5 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M88 107 h20" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M132 107 h20" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // gentle, softly sorrowful (inner ends raised)
  () => `<path d="M86 105 q12 3 24 4" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 109 q12 -1 24 -4" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // soft rounded
  () => `<path d="M86 109 q12 -7 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 109 q12 -7 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 132 q-5 12 -2 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="2.8" fill="${S}"/>`,
  () => `<path d="M120 134 v10" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M114 146 q6 4 12 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

const MOUTH = [
  () => `<path d="M104 166 Q120 176 136 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M108 168 q12 3 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M110 167 Q120 173 130 167" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M108 168 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serene closed with soft dimples
  () => `<path d="M106 166 Q120 174 134 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="104" cy="166" r="1.6" fill="${S}"/><circle cx="136" cy="166" r="1.6" fill="${S}"/>`,
  // gently chanting (small open)
  () => `<ellipse cx="120" cy="168" rx="6" ry="7" fill="#7a3a34" stroke="${S}" stroke-width="3"/>`,
  // warm smile
  () => `<path d="M102 164 Q120 180 138 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // tiny content
  () => `<path d="M114 167 q6 3 12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

const FACIAL = [
  () => '',
  () => '',
  // stubble shadow
  () => `<path d="M74 152 C82 190 98 200 120 200 C142 200 158 190 166 152 C166 176 148 188 120 188 C92 188 74 176 74 152 Z" fill="#00000018"/>`,
  // mustache
  (c) => `<path d="M120 158 C108 150 96 152 92 163 C101 167 111 163 120 160 C129 163 139 167 148 163 C144 152 132 150 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // short rounded beard
  (c) => `<path d="M78 156 C84 190 100 200 120 200 C140 200 156 190 162 156 C160 176 146 186 120 186 C94 186 80 176 78 156 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // goatee
  (c) => `<path d="M108 172 q12 6 24 0 q4 20 -12 34 q-16 -14 -12 -34 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long flowing sage beard
  (c) => `<path d="M76 150 C74 196 96 212 108 236 Q120 248 132 236 C144 212 164 196 164 150 C164 182 148 194 120 194 C92 194 76 182 76 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M100 210 q20 8 40 0" fill="none" stroke="${S}" stroke-width="1.5" opacity="0.4"/>`,
  // full beard with mustache
  (c) => `<path d="M70 148 C76 198 98 210 120 210 C142 210 164 198 170 148 C168 178 150 188 120 188 C90 188 72 178 70 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 158 C110 152 100 154 96 162 C104 166 112 163 120 160 C128 163 136 166 144 162 C140 154 130 152 120 158 Z" fill="${c}" stroke="${S}" stroke-width="2"/>`,
];

// Forehead tilaka / dot mark.
const TILAKA = [
  () => '',
  () => '',
  // red bindi dot
  () => `<circle cx="120" cy="98" r="5" fill="#c0392b" stroke="${S}" stroke-width="1"/>`,
  // saffron sandalwood dot
  () => `<circle cx="120" cy="98" r="5" fill="#e0891e" stroke="${S}" stroke-width="1"/>`,
  // Vaishnava U-mark
  () => `<path d="M112 92 L116 108 M128 92 L124 108" stroke="#d9a441" stroke-width="3.5" stroke-linecap="round" fill="none"/><circle cx="120" cy="104" r="2.5" fill="#c0392b"/>`,
  // three horizontal ash lines (Shaiva)
  () => `<path d="M108 94 h24 M108 100 h24 M108 106 h24" stroke="#eae2d2" stroke-width="3" stroke-linecap="round"/>`,
];

const CHEEKS = [
  () => '',
  () => '',
  () => `<ellipse cx="84" cy="152" rx="9" ry="5" fill="#e8918a" opacity="0.45"/><ellipse cx="156" cy="152" rx="9" ry="5" fill="#e8918a" opacity="0.45"/>`,
];

// A single earring on the left ear.
const EARRING = [
  () => '',
  () => `<circle cx="55" cy="153" r="3.5" fill="#d9a441" stroke="${S}" stroke-width="1"/>`,
  () => `<circle cx="55" cy="156" r="6" fill="none" stroke="#d9a441" stroke-width="3"/>`,
];

// Optional conical straw rice-hat (covers the crown; suppresses the fringe).
const HEADWEAR = [
  () => '',
  () => '',
  () => '',
  // conical straw rice hat (nón lá)
  () => `<ellipse cx="120" cy="92" rx="86" ry="16" fill="#dcb85e" stroke="${S}" stroke-width="${W}"/><path d="M120 28 L40 92 Q120 104 200 92 Z" fill="#e6c878" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 28 L70 92 M120 28 L120 100 M120 28 L170 92" stroke="#b8923c" stroke-width="1.5" opacity="0.6"/>`,
  // woven bamboo hat (darker, banded)
  () => `<ellipse cx="120" cy="94" rx="82" ry="15" fill="#c99a54" stroke="${S}" stroke-width="${W}"/><path d="M120 34 C120 34 66 60 54 92 Q120 104 186 92 C174 60 120 34 120 34 Z" fill="#d9b070" stroke="${S}" stroke-width="${W}"/><path d="M64 84 Q120 96 176 84 M74 72 Q120 82 166 72" fill="none" stroke="#a87c40" stroke-width="1.5" opacity="0.7"/>`,
];

// A shaved head: this is mostly empty, with a few fringe / tonsure / stubble rings.
const HAIR = [
  () => '',
  () => '',
  // stubble shadow over the shaved dome
  (c) => `<path d="M56 118 C56 74 84 48 120 48 C156 48 184 74 184 118 C184 100 170 90 150 92 C150 78 90 78 90 92 C70 90 56 100 56 118 Z" fill="${c}" opacity="0.3"/>`,
  // tonsure ring: hair around the sides, bald crown
  (c) => `<path d="M50 130 C46 104 54 90 70 88 C64 100 62 116 66 132 C58 134 52 134 50 130 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M190 130 C194 104 186 90 170 88 C176 100 178 116 174 132 C182 134 188 134 190 130 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // low fringe band around the temples
  (c) => `<path d="M52 122 C52 108 60 100 74 100 L74 112 C64 112 58 116 54 124 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M188 122 C188 108 180 100 166 100 L166 112 C176 112 182 116 186 124 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // fuller grey side hair (older monk)
  (c) => `<path d="M48 132 C42 100 54 84 76 84 C68 98 66 118 72 136 C60 138 52 138 48 132 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M192 132 C198 100 186 84 164 84 C172 98 174 118 168 136 C180 138 188 138 192 132 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // receding low hairline crop
  (c) => `<path d="M62 112 C62 92 84 82 120 82 C156 82 178 92 178 112 C170 104 150 100 120 100 C90 100 70 104 62 112 Z" fill="${c}" opacity="0.85" stroke="${S}" stroke-width="2"/>`,
];

const ACCESSORY = [
  () => '',
  () => '',
  // lotus flower by the left shoulder
  () => `<g transform="translate(52 198)" stroke="${S}" stroke-width="2"><g fill="#f2a9c4">${[-40, -20, 0, 20, 40].map((a) => `<ellipse cx="0" cy="-10" rx="5" ry="11" transform="rotate(${a})"/>`).join('')}</g><circle cx="0" cy="0" r="4" fill="#f6d76a"/></g>`,
  // wooden staff by the right shoulder
  () => `<path d="M188 240 L176 118" stroke="#6f4a2f" stroke-width="7" stroke-linecap="round"/><circle cx="176" cy="116" r="7" fill="#8a5a34" stroke="${S}" stroke-width="2"/>`,
  // hanging amulet pendant
  () => `<path d="M120 206 L120 224" stroke="#caa14a" stroke-width="2"/><circle cx="120" cy="228" r="6" fill="#d9a441" stroke="${S}" stroke-width="2"/><circle cx="120" cy="228" r="2.5" fill="#7a4a24"/>`,
];

const CATS = {
  bg: BG, skin: SKIN, hairColor: HAIRC, robeColor: ROBEC,
  robe: ROBE, beads: BEADS, cheeks: CHEEKS, facialHair: FACIAL,
  brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH,
  tilaka: TILAKA, earring: EARRING, hair: HAIR, headwear: HEADWEAR,
  accessory: ACCESSORY,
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
  const robec = p('robeColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // A rice-hat covers the crown, so the fringe/tonsure is hidden beneath it.
  const hatFrag = p('headwear')();
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('robe')(robec),
    neck(skin),
    p('earring')(),
    ears(skin),
    head(skin),
    p('cheeks')(),
    p('facialHair')(beardColor(hairc)),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('tilaka')(),
    p('beads')(),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
