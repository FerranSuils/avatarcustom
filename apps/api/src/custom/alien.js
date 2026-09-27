/*!
 * "alien" — seed-composed 2D avatar style. Smooth-headed little aliens with
 * big almond eyes. All parts authored on one template (viewBox 0 0 240 240,
 * face at cx=120) so every combination fits. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('alien');
const S = '#1c2430';
const W = 4;

// Classic alien skins (grey / green / purple / blue) and cosmic backgrounds.
const SKIN = ['#a7b3bd', '#8fa0ad', '#c0c9cf', '#93c47d', '#6fbf73', '#b39ddb', '#9575cd', '#7fb3e0', '#64b5f6', '#80cbc4', '#5fd0c0', '#b7d97a', '#d99fd0'];
const BG = ['#0f172a', '#1e293b', '#0b3d4d', '#2e1065', '#111827', '#e0f2fe', '#ecfeff', '#f1f5f9', '#dcfce7', '#ede9fe', '#1a1040', '#052a3a', '#2a0a3a'];
// Glossy eye tints (deep, saturated) used by the colored-eye variants.
const EYEC = ['#0b1020', '#10233f', '#2a1147', '#08301f', '#3a2412', '#301033', '#0a2b3a', '#2a0f0f'];

// Lighter tonal accent from the skin colour so antennae tips read as glowing.
const clamp = (x) => Math.max(0, Math.min(255, Math.round(x)));
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (f <= 1) { r *= f; g *= f; b *= f; }
  else { const t = f - 1; r += (255 - r) * t; g += (255 - g) * t; b += (255 - b) * t; }
  return `#${((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b)).toString(16).slice(1)}`;
};

// Mirror a left-side fragment across x=120 so eye pairs stay perfectly symmetric.
const pair = (m) => `${m}<g transform="translate(240 0) scale(-1 1)">${m}</g>`;

const HEAD = [
  // classic teardrop big cranium
  (c) => `<path d="M120 34 C172 34 196 78 196 116 C196 158 160 190 120 206 C80 190 44 158 44 116 C44 78 68 34 120 34 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // round big head
  (c) => `<ellipse cx="120" cy="122" rx="82" ry="88" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // tall egg cranium
  (c) => `<path d="M120 30 C165 30 188 74 188 118 C188 168 158 202 120 202 C82 202 52 168 52 118 C52 74 75 30 120 30 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // broad-temple grey
  (c) => `<path d="M120 36 C178 36 202 76 198 112 C194 150 156 184 120 204 C84 184 46 150 42 112 C38 76 62 36 120 36 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // sharp inverted-triangle face
  (c) => `<path d="M120 40 C168 40 196 70 194 104 C192 140 150 186 120 206 C90 186 48 140 46 104 C44 70 72 40 120 40 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // wide flat-top cranium
  (c) => `<path d="M120 44 C182 44 196 82 190 118 C184 156 156 192 120 200 C84 192 56 156 50 118 C44 82 58 44 120 44 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // small round bobble head
  (c) => `<ellipse cx="120" cy="126" rx="74" ry="80" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

const DOTS = [
  () => '',
  () => '',
  // three forehead dots
  () => `<circle cx="120" cy="90" r="4" fill="${S}" opacity="0.5"/><circle cx="104" cy="97" r="3" fill="${S}" opacity="0.4"/><circle cx="136" cy="97" r="3" fill="${S}" opacity="0.4"/>`,
  // single forehead ring
  () => `<circle cx="120" cy="88" r="5" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.55"/>`,
  // vertical bindi line
  () => `<circle cx="120" cy="80" r="3" fill="${S}" opacity="0.5"/><circle cx="120" cy="90" r="3" fill="${S}" opacity="0.45"/><circle cx="120" cy="100" r="2.5" fill="${S}" opacity="0.4"/>`,
  // scattered constellation
  () => `<g fill="${S}" opacity="0.45"><circle cx="96" cy="84" r="2.5"/><circle cx="130" cy="78" r="2"/><circle cx="146" cy="92" r="2.5"/><circle cx="110" cy="96" r="2"/></g>`,
  // arc of dots
  () => `<g fill="${S}" opacity="0.5"><circle cx="100" cy="92" r="2.5"/><circle cx="110" cy="84" r="2.5"/><circle cx="120" cy="82" r="2.5"/><circle cx="130" cy="84" r="2.5"/><circle cx="140" cy="92" r="2.5"/></g>`,
];

const MARKS = [
  () => '',
  () => '',
  // faint cheek slashes
  () => `<g fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" opacity="0.5"><path d="M72 140 q6 8 0 16"/><path d="M168 140 q-6 8 0 16"/></g>`,
  // temple circuit lines
  () => `<g fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round" opacity="0.5"><path d="M64 118 h10 v10"/><path d="M176 118 h-10 v10"/></g>`,
  // under-eye tear marks
  () => `<g fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" opacity="0.45"><path d="M98 142 v10"/><path d="M142 142 v10"/></g>`,
  // chin chevron
  () => `<path d="M110 186 L120 194 L130 186" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.5"/>`,
];

const EYES = [
  // slanted solid-black ovals with glint
  () => pair(`<ellipse cx="98" cy="126" rx="21" ry="13" fill="#111" stroke="${S}" stroke-width="3" transform="rotate(18 98 126)"/><ellipse cx="91" cy="120" rx="4" ry="6" fill="#fff" opacity="0.8" transform="rotate(18 91 120)"/>`),
  // big black almonds with highlight
  () => pair(`<path d="M70 116 Q112 104 116 130 Q112 142 94 142 Q74 138 70 116 Z" fill="#111" stroke="${S}" stroke-width="3"/><circle cx="86" cy="122" r="4" fill="#fff" opacity="0.85"/>`),
  // glossy coloured ovals
  (c) => pair(`<ellipse cx="98" cy="126" rx="20" ry="13" fill="${c}" stroke="${S}" stroke-width="3" transform="rotate(16 98 126)"/><ellipse cx="99" cy="127" rx="8" ry="5" fill="#000" opacity="0.3" transform="rotate(16 99 127)"/><circle cx="90" cy="120" r="3.5" fill="#fff"/>`),
  // tall bug-eyed ovals, black
  () => pair(`<ellipse cx="98" cy="124" rx="15" ry="20" fill="#111" stroke="${S}" stroke-width="3"/><ellipse cx="93" cy="116" rx="4" ry="6" fill="#fff" opacity="0.8"/>`),
  // glossy coloured almonds with double glint
  (c) => pair(`<path d="M72 118 Q112 106 116 128 Q112 140 94 140 Q76 138 72 118 Z" fill="${c}" stroke="${S}" stroke-width="3"/><circle cx="88" cy="122" r="4" fill="#fff"/><circle cx="99" cy="132" r="2" fill="#fff" opacity="0.7"/>`),
  // sleepy half-lidded, black
  () => pair(`<path d="M74 124 Q96 116 116 126 Q112 138 94 138 Q78 136 74 124 Z" fill="#111" stroke="${S}" stroke-width="3"/><path d="M74 124 Q96 116 116 126" fill="none" stroke="${S}" stroke-width="3"/>`),
  // huge round wraparound, black
  () => pair(`<ellipse cx="98" cy="126" rx="19" ry="17" fill="#111" stroke="${S}" stroke-width="3"/><circle cx="90" cy="120" r="4.5" fill="#fff" opacity="0.85"/><circle cx="103" cy="131" r="2" fill="#fff" opacity="0.6"/>`),
  // angry down-slanted, coloured
  (c) => pair(`<path d="M72 132 Q108 118 116 128 Q110 140 92 142 Q76 140 72 132 Z" fill="${c}" stroke="${S}" stroke-width="3"/><circle cx="92" cy="132" r="3.5" fill="#fff"/>`),
  // winking (left almond, right lash line)
  () => `<path d="M70 116 Q112 104 116 130 Q112 142 94 142 Q74 138 70 116 Z" fill="#111" stroke="${S}" stroke-width="3"/><circle cx="86" cy="122" r="4" fill="#fff" opacity="0.85"/><path d="M124 130 Q142 122 160 132" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // faceted insect eyes, coloured
  (c) => pair(`<ellipse cx="98" cy="126" rx="20" ry="14" fill="${c}" stroke="${S}" stroke-width="3" transform="rotate(16 98 126)"/><g stroke="#000" stroke-width="1" opacity="0.25"><path d="M84 124 h28 M86 130 h26 M98 114 v24"/></g><circle cx="90" cy="120" r="3" fill="#fff" opacity="0.8"/>`),
];

const NOSE = [
  () => '',
  () => '',
  () => `<path d="M116 150 q4 5 8 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  () => `<circle cx="114" cy="150" r="2" fill="${S}"/><circle cx="126" cy="150" r="2" fill="${S}"/>`,
  () => `<path d="M120 144 L115 152 L125 152 Z" fill="none" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

const MOUTH = [
  // tiny straight line
  () => `<path d="M112 168 h16" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // small neutral oval
  () => `<ellipse cx="120" cy="168" rx="7" ry="4" fill="#111" stroke="${S}" stroke-width="2"/>`,
  // tiny smile
  () => `<path d="M110 165 q10 8 20 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // small serious frown
  () => `<path d="M110 170 q10 -6 20 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // tiny surprised 'o'
  () => `<circle cx="120" cy="168" r="5" fill="#111" stroke="${S}" stroke-width="2"/>`,
  // faint wavy line
  () => `<path d="M108 168 q6 5 12 0 q6 -5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // small wide grin
  () => `<path d="M106 164 q14 12 28 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // tiny gritted teeth
  () => `<rect x="110" y="164" width="20" height="8" rx="2" fill="#111" stroke="${S}" stroke-width="2"/><path d="M116 164 v8 M122 164 v8" stroke="#e8edf2" stroke-width="1.5"/>`,
  // sad zigzag
  () => `<path d="M108 170 l5 -5 5 5 5 -5 5 5" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`,
];

const ANT = [
  () => '',
  // two thin antennae, round tips
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linecap="round" fill="none"><path d="M102 42 C96 26 90 20 88 14"/><path d="M138 42 C144 26 150 20 152 14"/></g><circle cx="87" cy="13" r="7" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="153" cy="13" r="7" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // single central antenna
  (c) => `<path d="M120 34 L120 16" stroke="${S}" stroke-width="${W}" stroke-linecap="round" fill="none"/><circle cx="120" cy="12" r="8" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // two diamond-tip antennae
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linecap="round" fill="none"><path d="M104 40 L90 24"/><path d="M136 40 L150 24"/></g><path d="M90 8 L96 16 L90 24 L84 16 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M150 8 L156 16 L150 24 L144 16 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // two curled antennae
  (c) => `<g stroke="${S}" stroke-width="${W}" fill="none" stroke-linecap="round"><path d="M104 40 C92 26 96 14 108 16"/><path d="M136 40 C148 26 144 14 132 16"/></g><circle cx="108" cy="16" r="5" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="132" cy="16" r="5" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // three stubby antennae
  (c) => `<g stroke="${S}" stroke-width="${W}" fill="none" stroke-linecap="round"><path d="M96 40 L92 24"/><path d="M120 34 L120 18"/><path d="M144 40 L148 24"/></g><circle cx="92" cy="22" r="5" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="16" r="5" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="148" cy="22" r="5" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // two leaf-tip antennae
  (c) => `<g stroke="${S}" stroke-width="${W}" fill="none" stroke-linecap="round"><path d="M104 40 L94 22"/><path d="M136 40 L146 22"/></g><ellipse cx="93" cy="16" rx="6" ry="9" fill="${c}" stroke="${S}" stroke-width="${W}" transform="rotate(-20 93 16)"/><ellipse cx="147" cy="16" rx="6" ry="9" fill="${c}" stroke="${S}" stroke-width="${W}" transform="rotate(20 147 16)"/>`,
  // two long back-swept antennae
  (c) => `<g stroke="${S}" stroke-width="${W}" fill="none" stroke-linecap="round"><path d="M98 42 C80 30 70 22 62 14"/><path d="M142 42 C160 30 170 22 178 14"/></g><circle cx="61" cy="13" r="6" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="179" cy="13" r="6" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // two wide straight antennae, round tips
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linecap="round" fill="none"><path d="M96 42 L82 18"/><path d="M144 42 L158 18"/></g><circle cx="81" cy="16" r="6" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="159" cy="16" r="6" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // two feathery antennae
  (c) => `<g stroke="${S}" stroke-width="${W}" fill="none" stroke-linecap="round"><path d="M104 40 L96 16"/><path d="M100 32 l-8 -3 M98 26 l-8 -3 M96 20 l-8 -3"/><path d="M136 40 L144 16"/><path d="M140 32 l8 -3 M142 26 l8 -3 M144 20 l8 -3"/></g><circle cx="96" cy="14" r="4" fill="${c}" stroke="${S}" stroke-width="3"/><circle cx="144" cy="14" r="4" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // Y-forked central antenna
  (c) => `<path d="M120 34 L120 22 M120 22 L108 10 M120 22 L132 10" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round"/><circle cx="106" cy="9" r="5" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="134" cy="9" r="5" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // floating halo ring
  (c) => `<ellipse cx="120" cy="20" rx="30" ry="9" fill="none" stroke="${c}" stroke-width="4"/><ellipse cx="120" cy="20" rx="30" ry="9" fill="none" stroke="${S}" stroke-width="1.5" opacity="0.4"/>`,
  // single eyestalk
  (c) => `<path d="M120 34 C120 20 128 14 132 10" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round"/><circle cx="134" cy="10" r="9" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="136" cy="11" r="4" fill="${S}"/>`,
];

// Optional brow ridge over the eyes. Several empty so "none" is common.
const BROW = [
  () => '',
  () => '',
  () => '',
  // flat serious ridge
  () => `<path d="M80 108 q18 -6 34 0 M126 108 q18 -6 34 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`,
  // worried raised
  () => `<path d="M82 112 q16 -8 32 -2 M126 110 q16 -6 32 2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`,
];

// Optional spacesuit collar (uses the skin colour). Several empty so "none" is common.
const COLLAR = [
  () => '',
  () => '',
  () => '',
  // suit neck ring
  (c) => `<path d="M78 200 Q120 214 162 200 L166 210 Q120 226 74 210 Z" fill="${shade(c, 0.7)}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // collar with studs
  (c) => `<path d="M82 202 Q120 214 158 202" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="206" r="3" fill="${shade(c, 1.3)}"/><circle cx="120" cy="209" r="3" fill="${shade(c, 1.3)}"/><circle cx="140" cy="206" r="3" fill="${shade(c, 1.3)}"/>`,
];

const CATS = { bg: BG, skin: SKIN, eyeColor: EYEC, head: HEAD, dots: DOTS, marks: MARKS, brow: BROW, eyes: EYES, nose: NOSE, mouth: MOUTH, collar: COLLAR, ant: ANT };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const eyec = p('eyeColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const antc = shade(skin, 1.25);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('head')(skin),
    p('collar')(skin),
    p('dots')(),
    p('marks')(),
    p('brow')(),
    p('eyes')(eyec),
    p('nose')(),
    p('mouth')(),
    p('ant')(antc),
  ];
  return svgDoc(options.size, layers);
}
