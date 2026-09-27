/*!
 * "scientist" — seed-composed 2D avatar style. Mad/brilliant scientists with
 * wild Einstein-esque hair, big round lab goggles (worn over the eyes or pushed
 * up on the forehead), lab-coat collars and bubbling glassware.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('scientist');
const S = '#20242b';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#eab188', '#c68642', '#8d5524', '#5c3a21', '#fcece2', '#e8b98c', '#7a4a2b', '#a86b3c'];
// Wild scientist hair: mostly greys and whites, a couple of browns.
const HAIRC = ['#dcdcdc', '#eaeaea', '#c6c6c6', '#b7b0a4', '#9a8b78', '#7a5c3c', '#8f8f8f', '#f2efe9'];
// Lab teal, blueprint blue, clean white-grey, chalkboard green, science purple...
const BG = ['#d7f0ee', '#dbe8fb', '#eef1f4', '#dcefe4', '#efe4fb', '#e8f6f4', '#e3ecfa', '#f2f4f7', '#e2f0e8', '#f0e8fa', '#dff1f2', '#eaf0f6', '#f4eefb'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

const hairFill = (d, c) => `<path d="${d}" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const cloud = (c, pts) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
// Flyaway strands: dark casing + colored core so they read on any background.
const fly = (c, ds) => ds.map((d) => `<path d="${d}" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>`).join('');

const HAIR = [
  // tidy short, combed
  (c) => hairFill('M56 116 C56 70 84 46 120 46 C156 46 184 70 184 116 C184 96 168 84 150 86 C150 66 96 64 90 84 C72 82 56 96 56 116 Z', c) + `<path d="M96 60 q26 -10 52 4" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/>`,
  // tidy side part / comb-over
  (c) => hairFill('M56 112 C54 68 90 46 124 50 C158 54 182 74 184 104 C176 92 162 86 150 88 C150 70 96 66 86 86 C74 84 60 94 56 112 Z', c),
  // Einstein: bald crown, bushy side puffs
  (c) => cloud(c, [[56, 98, 20], [64, 76, 16], [184, 98, 20], [176, 76, 16], [78, 64, 13], [162, 64, 13]]) + fly(c, ['M60 66 q-8 -16 -4 -28', 'M180 66 q8 -16 4 -28', 'M74 54 q-2 -14 4 -22', 'M166 54 q2 -14 -4 -22']),
  // full frizzy cloud
  (c) => cloud(c, [[68, 78, 20], [94, 60, 22], [120, 54, 22], [146, 60, 22], [172, 78, 20], [58, 100, 17], [182, 100, 17], [82, 64, 15], [158, 64, 15]]) + fly(c, ['M68 58 q-6 -16 -2 -28', 'M96 44 q-2 -18 4 -26', 'M144 44 q2 -18 -4 -26', 'M172 58 q6 -16 2 -28', 'M54 92 q-16 -8 -22 -16', 'M186 92 q16 -8 22 -16', 'M120 42 v-16']),
  // receding, wild sides
  (c) => cloud(c, [[56, 96, 19], [64, 74, 15], [184, 96, 19], [176, 74, 15]]) + fly(c, ['M60 62 q-8 -18 -4 -30', 'M180 62 q8 -18 4 -30', 'M72 56 q-4 -16 2 -24', 'M168 56 q4 -16 -2 -24', 'M84 60 q-2 -14 4 -20', 'M156 60 q2 -14 -4 -20']),
  // flyaway (moderate hair, many stray strands)
  (c) => hairFill('M58 110 C58 74 88 52 120 52 C152 52 182 74 182 110 C176 98 166 92 154 94 C154 78 86 78 86 94 C74 92 64 98 58 110 Z', c) + fly(c, ['M74 62 q-6 -18 -14 -24', 'M100 52 q-4 -18 -10 -26', 'M140 52 q4 -18 10 -26', 'M166 62 q6 -18 14 -24', 'M120 50 q0 -16 -6 -24', 'M120 50 q0 -16 6 -24']),
  // tall crazy flames standing on end
  (c) => hairFill('M60 112 C60 82 88 68 120 68 C152 68 180 82 180 112 C174 100 164 94 152 96 C152 84 88 84 88 96 C76 94 66 100 60 112 Z', c) + `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M66 96 L52 46 L88 84 Z"/><path d="M92 84 L84 34 L114 76 Z"/><path d="M118 74 L120 24 L140 74 Z"/><path d="M148 78 L166 36 L156 84 Z"/><path d="M174 96 L192 50 L164 84 Z"/></g>`,
  // wispy comb-over on a balding head
  (c) => cloud(c, [[58, 102, 15], [182, 102, 15]]) + fly(c, ['M64 92 C90 74 150 74 176 92', 'M66 100 C92 84 148 84 174 100', 'M70 86 C96 72 144 72 170 86']),
  // mad frizz, center parted
  (c) => cloud(c, [[74, 72, 19], [104, 58, 20], [136, 58, 20], [166, 72, 19], [60, 96, 16], [180, 96, 16]]) + `<path d="M120 50 v46" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/>` + fly(c, ['M74 54 q-4 -16 2 -24', 'M166 54 q4 -16 -2 -24', 'M104 42 q-2 -14 4 -20', 'M136 42 q2 -14 -4 -20']),
  // short, tidy and neat
  (c) => hairFill('M60 108 C60 74 88 54 120 54 C152 54 180 74 180 108 C176 96 168 90 156 92 C156 80 84 80 84 92 C72 90 64 96 60 108 Z', c),
];

const EYES = [
  // wide-eyed excited
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4.5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.5" fill="${S}"/>`,
  // eureka surprise (very wide)
  () => `<circle cx="98" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="4" fill="${S}"/><circle cx="142" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="127" r="4" fill="${S}"/>`,
  // focused squint
  () => `<path d="M88 125 q10 -3 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="129" r="2.6" fill="${S}"/><path d="M132 125 q10 -3 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="129" r="2.6" fill="${S}"/>`,
  // plain focused
  () => `<circle cx="98" cy="126" r="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="3.5" fill="${S}"/><circle cx="142" cy="126" r="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="3.5" fill="${S}"/>`,
  // cross-eyed genius
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="104" cy="127" r="4.5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="136" cy="127" r="4.5" fill="${S}"/>`,
  // tired, with eye-bags
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4.5" fill="${S}"/><circle cx="94" cy="122" r="1.8" fill="#fff"/><path d="M86 133 q12 4 24 0" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round" opacity="0.5"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.5" fill="${S}"/><circle cx="138" cy="122" r="1.8" fill="#fff"/><path d="M130 133 q12 4 24 0" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round" opacity="0.5"/>`,
  // sparkling excited
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="5.5" fill="${S}"/><circle cx="95" cy="122" r="2.2" fill="#fff"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="5.5" fill="${S}"/><circle cx="139" cy="122" r="2.2" fill="#fff"/>`,
];

const BROWS = [
  // relaxed
  () => `<path d="M86 104 q12 -6 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 104 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // bushy (mad)
  () => `<path d="M84 104 q13 -7 28 -1" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M128 104 q13 -7 28 1" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // one raised
  () => `<path d="M86 107 q12 -3 24 -1" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M130 98 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // furrowed / focused
  () => `<path d="M86 102 L110 108" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M154 102 L130 108" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // high surprised
  () => `<path d="M86 98 q12 -8 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 96 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // flat
  () => `<path d="M86 105 h24" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M130 105 h24" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // bushy raised
  () => `<path d="M84 106 q14 -8 28 -2" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M130 96 q13 -6 28 2" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 134 q-5 10 -2 14 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 145 L120 132 L126 145 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M120 132 q-3 12 0 15 q3 2 5 -1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M116 143 q4 5 8 0" fill="none" stroke="${S}" stroke-width="2.6" stroke-linecap="round"/><circle cx="115" cy="142" r="1.6" fill="${S}"/><circle cx="125" cy="142" r="1.6" fill="${S}"/>`,
  () => `<circle cx="114" cy="145" r="2" fill="${S}"/><circle cx="126" cy="145" r="2" fill="${S}"/>`,
];

const MOUTH = [
  // open grin with teeth
  () => `<path d="M102 160 Q120 180 138 160 Z" fill="#a83b52" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 162 h24 v6 h-24 Z" fill="#fff"/>`,
  // excited open O
  () => `<ellipse cx="120" cy="168" rx="9" ry="11" fill="#a83b52" stroke="${S}" stroke-width="4"/>`,
  // focused straight
  () => `<path d="M106 168 h28" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // slight smile
  () => `<path d="M106 166 q14 8 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // eureka surprise (open, top teeth)
  () => `<path d="M104 162 Q120 178 136 162 Z" fill="#a83b52" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 163 h24 v5 h-24 Z" fill="#fff"/>`,
  // gritted, determined
  () => `<rect x="104" y="162" width="32" height="10" rx="2" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M112 162 v10 M120 162 v10 M128 162 v10" fill="none" stroke="${S}" stroke-width="2"/>`,
  // crooked half-smile
  () => `<path d="M106 168 q14 4 28 -4" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// Round lab goggles / spectacles. Indices in OVER are worn over the eyes and
// replace the eye render; the rest are pushed up on the forehead or see-through.
const EYEWEAR = [
  () => '',
  // plain round spectacles (eyes visible through them)
  () => `<g fill="none" stroke="${S}" stroke-width="3.5"><circle cx="98" cy="126" r="15"/><circle cx="142" cy="126" r="15"/><path d="M113 126 h14"/><path d="M83 123 l-14 -4"/><path d="M157 123 l14 -4"/></g>`,
  // big round goggles over the eyes (opaque glass)
  () => `<g stroke="${S}" stroke-width="4"><circle cx="98" cy="126" r="18" fill="#bfe3ea"/><circle cx="142" cy="126" r="18" fill="#bfe3ea"/></g><path d="M116 126 h8" fill="none" stroke="${S}" stroke-width="4"/><path d="M60 118 q60 -12 120 0" fill="none" stroke="${S}" stroke-width="5"/><circle cx="92" cy="120" r="4" fill="#fff" opacity="0.85"/><circle cx="136" cy="120" r="4" fill="#fff" opacity="0.85"/>`,
  // big round goggles pushed up on the forehead
  () => `<g stroke="${S}" stroke-width="4"><circle cx="98" cy="94" r="15" fill="#bfe3ea"/><circle cx="142" cy="94" r="15" fill="#bfe3ea"/></g><path d="M113 95 h14" fill="none" stroke="${S}" stroke-width="4"/><path d="M60 92 q60 -10 120 0" fill="none" stroke="${S}" stroke-width="5"/><circle cx="93" cy="89" r="3" fill="#fff" opacity="0.85"/><circle cx="137" cy="89" r="3" fill="#fff" opacity="0.85"/>`,
  // square safety goggles over the eyes
  () => `<g stroke="${S}" stroke-width="4"><rect x="78" y="112" width="36" height="28" rx="8" fill="#cfe9d8"/><rect x="126" y="112" width="36" height="28" rx="8" fill="#cfe9d8"/></g><path d="M114 126 h12" fill="none" stroke="${S}" stroke-width="4"/><circle cx="90" cy="120" r="3" fill="#fff" opacity="0.85"/><circle cx="138" cy="120" r="3" fill="#fff" opacity="0.85"/>`,
  // brass goggles pushed up
  () => `<g stroke="${S}" stroke-width="4"><circle cx="100" cy="92" r="13" fill="#d9c27a"/><circle cx="140" cy="92" r="13" fill="#d9c27a"/></g><path d="M113 93 h14" fill="none" stroke="${S}" stroke-width="4"/><path d="M64 96 q56 -16 112 0" fill="none" stroke="${S}" stroke-width="5"/>`,
  // half-moon reading spectacles (eyes visible)
  () => `<g fill="none" stroke="${S}" stroke-width="3.5"><path d="M82 128 a16 11 0 0 0 32 0"/><path d="M126 128 a16 11 0 0 0 32 0"/><path d="M114 127 h12"/><path d="M82 126 l-12 -3"/><path d="M158 126 l12 -3"/></g>`,
  // dark opaque mad-scientist goggles over the eyes
  () => `<g stroke="${S}" stroke-width="4"><circle cx="98" cy="126" r="17" fill="#2b2f38"/><circle cx="142" cy="126" r="17" fill="#2b2f38"/></g><path d="M60 120 q60 -12 120 0" fill="none" stroke="${S}" stroke-width="5"/><circle cx="92" cy="121" r="4" fill="#fff" opacity="0.7"/><circle cx="136" cy="121" r="4" fill="#fff" opacity="0.7"/>`,
];
const OVER = new Set([2, 4, 7]);

// Lab-coat collars, bow ties, turtlenecks (drawn behind the head).
const COLLAR = [
  () => '',
  () => '',
  // white lab-coat lapels
  () => `<path d="M120 206 L92 214 L74 240 L120 240 Z" fill="#f4f6f8" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M120 206 L148 214 L166 240 L120 240 Z" fill="#f4f6f8" stroke="${S}" stroke-width="4" stroke-linejoin="round"/>`,
  // lab coat with breast pocket + pen
  () => `<path d="M120 206 L92 214 L74 240 L120 240 Z" fill="#f4f6f8" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M120 206 L148 214 L166 240 L120 240 Z" fill="#f4f6f8" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><rect x="128" y="224" width="18" height="14" fill="none" stroke="${S}" stroke-width="2.5"/><path d="M134 221 v15" fill="none" stroke="#2e86de" stroke-width="3" stroke-linecap="round"/><circle cx="134" cy="220" r="1.8" fill="#2e86de"/>`,
  // bow tie under the chin
  () => `<path d="M120 206 L106 199 L106 214 Z" fill="#c0392b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M120 206 L134 199 L134 214 Z" fill="#c0392b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><rect x="116" y="203" width="8" height="7" rx="1.5" fill="#a5311f"/>`,
  // shirt collar with tie
  () => `<path d="M98 208 L120 218 L142 208" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M120 218 l-6 8 l6 20 l6 -20 Z" fill="#2e86de" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // turtleneck
  () => `<path d="M92 212 q28 16 56 0 L150 240 L90 240 Z" fill="#6b7a8f" stroke="${S}" stroke-width="4" stroke-linejoin="round"/>`,
];

// Optional wild mustache (color from the hair).
const FACIAL = [
  () => '',
  () => '',
  (c) => `<path d="M120 158 C106 150 90 152 86 163 C99 169 111 162 120 159 C129 162 141 169 154 163 C150 152 134 150 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  (c) => `<path d="M120 158 C108 151 96 152 88 158 C80 164 72 162 66 156 C74 168 88 168 98 162 C106 158 114 158 120 160 C126 158 134 158 142 162 C152 168 166 168 174 156 C168 162 160 164 152 158 C144 152 132 151 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

// Optional soot smudge on the cheek (experiment gone wrong).
const SMUDGE = [
  () => '',
  () => '',
  () => `<g fill="#3a3a3a" opacity="0.5"><ellipse cx="150" cy="150" rx="12" ry="7" transform="rotate(-18 150 150)"/><circle cx="163" cy="146" r="2.5"/><circle cx="138" cy="155" r="2"/><circle cx="156" cy="140" r="1.6"/></g>`,
];

// Glassware held near the shoulder.
const HANDPROP = [
  () => '',
  () => '',
  // test tube with bubbling green liquid
  () => `<g transform="translate(44 198)"><rect x="0" y="0" width="16" height="40" rx="8" fill="#cdeef0" stroke="${S}" stroke-width="3"/><path d="M0.5 24 h15 v8 a7.5 7.5 0 0 1 -15 0 Z" fill="#3fae5a"/><circle cx="5" cy="18" r="2" fill="#7fd6a0"/><circle cx="10" cy="12" r="1.6" fill="#7fd6a0"/><circle cx="6" cy="7" r="1.3" fill="#7fd6a0"/></g>`,
  // Erlenmeyer flask
  () => `<g transform="translate(178 200)"><path d="M4 2 L4 12 L-8 40 Q-8 44 -4 44 L20 44 Q24 44 24 40 L12 12 L12 2 Z" fill="#dfe9f5" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M-5 34 L21 34 L13 20 L3 20 Z" fill="#c0392b" opacity="0.85"/><rect x="2" y="-2" width="12" height="5" rx="1.5" fill="none" stroke="${S}" stroke-width="3"/></g>`,
  // beaker with purple liquid
  () => `<g transform="translate(172 204)"><path d="M0 0 h24 v34 a4 4 0 0 1 -4 4 h-16 a4 4 0 0 1 -4 -4 Z" fill="#e2f0f6" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M0 20 h24 v14 a4 4 0 0 1 -4 4 h-16 a4 4 0 0 1 -4 -4 Z" fill="#7a5fbf"/><path d="M0 8 h6 M0 14 h6" fill="none" stroke="${S}" stroke-width="1.6" opacity="0.5"/></g>`,
  // magnifying glass
  () => `<g transform="translate(44 196)"><circle cx="14" cy="14" r="13" fill="#eaf4f7" stroke="${S}" stroke-width="3"/><circle cx="14" cy="14" r="13" fill="none" stroke="#fff" stroke-width="3" opacity="0.4"/><path d="M5 23 l-11 12" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/></g>`,
];

// Optional floating "eureka" icon near the head.
const EUREKA = [
  () => '',
  () => '',
  // lightbulb with rays
  () => `<g transform="translate(196 52)"><circle cx="0" cy="0" r="12" fill="#ffe680" stroke="${S}" stroke-width="3"/><rect x="-5" y="10" width="10" height="7" fill="#c8c8c8" stroke="${S}" stroke-width="2"/><path d="M-4 -1 q4 -6 8 0" fill="none" stroke="${S}" stroke-width="1.6"/></g><g stroke="#f2c94c" stroke-width="2.6" stroke-linecap="round"><path d="M196 34 v-8"/><path d="M214 42 l7 -5"/><path d="M178 42 l-7 -5"/></g>`,
  // atom / molecule
  () => `<g transform="translate(196 54)" fill="none" stroke="${S}" stroke-width="2.5"><ellipse rx="13" ry="6"/><ellipse rx="13" ry="6" transform="rotate(60)"/><ellipse rx="13" ry="6" transform="rotate(120)"/></g><circle cx="196" cy="54" r="3" fill="#c0392b"/>`,
  // spark star
  () => `<path d="M196 40 l3 9 l9 1 l-7 6 l2 9 l-7 -5 l-7 5 l2 -9 l-7 -6 l9 -1 Z" fill="#f2c94c" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, eyewear: EYEWEAR, collar: COLLAR, facial: FACIAL, smudge: SMUDGE, handprop: HANDPROP, eureka: EUREKA };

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
  const ewi = idx(seed, 'eyewear', EYEWEAR.length);
  const coversEyes = OVER.has(ewi);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('collar')(),
    ears(skin),
    head(skin),
    p('brows')(),
    coversEyes ? '' : p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('facial')(hairc),
    p('smudge')(),
    p('hair')(hairc),
    EYEWEAR[ewi](),
    p('handprop')(),
    p('eureka')(),
  ];
  return svgDoc(options.size, layers);
}
