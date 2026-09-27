/*!
 * "sailor" — seed-composed 2D avatar style. Weathered sea captains and sailors:
 * a peaked captain's cap or dixie-cup hat with a gold anchor badge, sea-worn
 * squints, bushy brows, full nautical beards, an optional clenched pipe, and a
 * navy sailor / peacoat / turtleneck collar. All parts authored on one template
 * (viewBox 0 0 240 240, face at cx=120) so every combination fits. Add entries
 * to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('sailor');
const S = '#111';
const W = 4;
const GOLD = '#d4af37';
const NAVY = '#1f2a44';
const WHITE = '#f4f4f4';
const BLACK = '#1a1a1a';
const TAT = '#1f3a5f';

// Weathered, sun-and-salt complexions across a broad range.
const SKIN = ['#ffdbb4', '#f8d3b0', '#eab188', '#e8b98c', '#dca877', '#c68642', '#b07b48', '#a9744f', '#8d5524', '#7a4a2b', '#5c3a21', '#f3cfa6'];
// Hair / beard tones — lots of grey and salt-and-pepper for old salts.
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#5c3a21', '#3a2a20', '#8a8f98', '#b0b0b0', '#d9d0c0', '#e8e8e8', '#c7b299'];
// Backgrounds: navy, sea blue, teal, foggy grey, rope-tan, sunset.
const BG = ['#1f3a5f', '#274b73', '#2e5c86', '#3b7ea1', '#2f6f6a', '#3a9188', '#5f7d8c', '#8a9ba8', '#b8c6d6', '#d9c7a3', '#e8d5a8', '#f0a868', '#e07a5f'];

// Every sailor hair color is a natural tone, so a beard just inherits it; the
// guard keeps things safe if an off-palette color is ever added.
const NATURAL = HAIRC;
const beardColor = (c) => (NATURAL.includes(c) ? c : '#3a2a20');

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M105 192 h30 v24 h-30 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (col) =>
  `<path d="M26 240 C28 214 56 205 96 204 L112 220 Q120 224 128 220 L144 204 C184 205 212 214 214 240 Z" fill="${col}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

// A small fouled-anchor badge for cap fronts.
const anchorBadge = (cx, cy, col) =>
  `<g transform="translate(${cx} ${cy})" stroke="${col}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">` +
  `<circle cx="0" cy="-9" r="2.6"/>` +
  `<path d="M0 -6 V9"/>` +
  `<path d="M-6 -2 H6"/>` +
  `<path d="M-8 3 Q0 12 8 3"/>` +
  `<path d="M-8 3 l-3 -1 M8 3 l3 -1"/>` +
  `</g>`;

// Distant nautical motifs behind the character (mostly hidden by head/shoulders).
const BACK = [
  () => '',
  () => '',
  () => '',
  // gulls in the sky
  () => `<g fill="none" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity="0.6"><path d="M26 46 q9 -9 18 0 q9 -9 18 0"/><path d="M60 32 q6 -6 12 0 q6 -6 12 0"/></g>`,
  // coiled rope in the corner
  () => `<g fill="none" stroke="#b8925a" stroke-width="4" opacity="0.5"><circle cx="206" cy="206" r="10"/><circle cx="206" cy="206" r="18"/><circle cx="206" cy="206" r="26"/></g>`,
  // faint ship's wheel
  () => `<g stroke="#00000020" stroke-width="3" fill="none"><circle cx="40" cy="46" r="18"/><circle cx="40" cy="46" r="6"/><path d="M40 22 v8 M40 62 v8 M16 46 h8 M56 46 h8 M24 30 l6 6 M50 56 l6 6 M56 30 l-6 6 M30 56 l-6 6"/></g>`,
  // striped lighthouse on the horizon
  () => `<g opacity="0.5"><rect x="12" y="150" width="16" height="82" fill="#e8e8e8" stroke="${S}" stroke-width="2"/><rect x="12" y="150" width="16" height="12" fill="#c0392b"/><rect x="12" y="176" width="16" height="12" fill="#c0392b"/><rect x="12" y="202" width="16" height="12" fill="#c0392b"/><rect x="8" y="140" width="24" height="12" fill="#f5d76e" stroke="${S}" stroke-width="2"/></g>`,
];

const HAIR = [
  () => '',
  // short crop
  (c) => `<path d="M52 116 C52 72 84 46 120 46 C156 46 188 72 188 116 C188 100 172 90 150 92 C150 78 90 78 90 92 C68 90 52 100 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // side-swept part
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // receding, hair at the sides only
  (c) => `<path d="M52 120 C50 98 58 84 70 82 C66 100 66 112 72 126 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M188 120 C190 98 182 84 170 82 C174 100 174 112 168 126 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // classic short waves
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // widow's peak
  (c) => `<path d="M52 116 C52 72 84 48 120 48 C156 48 188 72 188 116 C188 98 172 88 152 90 L128 92 L120 104 L112 92 L88 90 C68 88 52 98 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // low sailor's ponytail
  (c) => `<path d="M50 120 C50 70 84 44 120 44 C156 44 190 70 190 120 C190 96 172 84 150 88 C150 70 90 70 90 88 C68 84 50 96 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M186 112 C204 122 204 152 190 172 L176 152 C186 140 184 124 176 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly short mop
  (c) => `<path d="M48 118 C42 96 46 66 64 70 C60 52 76 46 88 56 C94 42 110 42 116 54 C124 42 140 46 144 60 C158 52 172 60 168 76 C184 72 190 98 184 118 C184 100 168 90 150 92 C150 72 90 72 90 92 C70 90 50 100 48 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

const EYES = [
  // steady round
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4.5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.5" fill="${S}"/>`,
  // weathered squint
  () => `<path d="M88 126 q10 -5 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="126" r="3.5" fill="${S}"/><path d="M132 126 q10 -5 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="3.5" fill="${S}"/>`,
  // crow's feet, seen a lot of weather
  () => `<circle cx="98" cy="126" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4" fill="${S}"/><circle cx="142" cy="126" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4" fill="${S}"/><path d="M86 121 l-6 -3 M85 127 l-7 1 M86 132 l-6 3" stroke="${S}" stroke-width="1.5" stroke-linecap="round"/><path d="M154 121 l6 -3 M155 127 l7 1 M154 132 l6 3" stroke="${S}" stroke-width="1.5" stroke-linecap="round"/>`,
  // wide, scanning the horizon
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="126" r="5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="126" r="5" fill="${S}"/>`,
  // side glance
  () => `<ellipse cx="98" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="104" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="148" cy="126" r="4.5" fill="${S}"/>`,
  // tired half-lids
  () => `<path d="M88 124 q10 5 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="128" r="3.5" fill="${S}"/><path d="M132 124 q10 5 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="128" r="3.5" fill="${S}"/>`,
  // deep-set, stern
  () => `<path d="M85 121 q13 -3 26 2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><circle cx="98" cy="128" r="4" fill="${S}"/><path d="M129 121 q13 -3 26 2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><circle cx="142" cy="128" r="4" fill="${S}"/>`,
];

const BROWS = [
  // bushy flat
  () => `<path d="M84 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // angled, weathered
  () => `<path d="M84 104 l26 5" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M156 104 l-26 5" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // raised
  () => `<path d="M84 108 q13 -7 26 -1" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 107 q13 -6 26 1" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // straight
  () => `<path d="M85 106 h25" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 106 h25" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // worried
  () => `<path d="M84 104 q13 6 26 3" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 107 q13 -3 26 -3" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // one raised, skeptical
  () => `<path d="M84 108 h26" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 102 q13 -4 26 2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // heavy grey brows
  () => `<path d="M84 106 h28" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M128 106 h28" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
];

const NOSE = [
  () => '',
  // weathered
  () => `<path d="M120 130 q-7 12 -4 17 q4 3 8 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // bulbous, wind-burned
  () => `<ellipse cx="120" cy="142" rx="8" ry="6" fill="#00000018"/><circle cx="120" cy="143" r="2.5" fill="${S}"/>`,
  // hooked
  () => `<path d="M118 130 q9 8 6 16 q-2 5 -9 4" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // wide, flared
  () => `<path d="M112 140 q8 6 16 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="112" cy="139" r="1.6" fill="${S}"/><circle cx="128" cy="139" r="1.6" fill="${S}"/>`,
  // long and straight
  () => `<path d="M120 128 L120 144 q-5 3 -9 1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

const MOUTH = [
  // faint smile
  () => `<path d="M104 166 Q120 176 136 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grim, set line
  () => `<path d="M104 168 q16 4 32 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // neutral
  () => `<path d="M106 168 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // downturned scowl
  () => `<path d="M104 172 Q120 158 136 172" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // whistling / pursed
  () => `<ellipse cx="120" cy="168" rx="5" ry="6" fill="#7a1f1f" stroke="${S}" stroke-width="3.5"/>`,
  // hearty open laugh
  () => `<path d="M102 160 Q120 156 138 160 Q140 182 120 186 Q100 182 102 160 Z" fill="#7a1f1f" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 Q120 160 136 162 L134 168 Q120 166 106 168 Z" fill="#fff"/>`,
  // smirk
  () => `<path d="M106 166 q14 6 28 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // broad toothy grin
  () => `<path d="M104 162 Q120 158 136 162 Q132 180 120 180 Q108 180 104 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M114 160 v18 M126 160 v18" stroke="${S}" stroke-width="2"/>`,
];

const BEARD = [
  () => '',
  () => '',
  // stubble
  () => `<path d="M70 150 C78 196 96 208 120 208 C144 208 162 196 170 150 C170 176 150 192 120 192 C90 192 70 176 70 150 Z" fill="#00000022"/>`,
  // full sea-captain beard
  (c) => `<path d="M64 146 C70 200 96 214 120 214 C144 214 170 200 176 146 C176 178 168 188 150 192 C150 178 90 178 90 192 C72 188 64 178 64 146 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // chin-strap / jaw-line
  (c) => `<path d="M68 148 C72 190 92 204 120 204 C148 204 168 190 172 148 C172 162 164 170 152 172 C152 162 88 162 88 172 C76 170 68 162 68 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // walrus mustache only (clears the mouth at y>=164)
  (c) => `<path d="M120 158 C104 148 90 151 86 164 C97 169 110 164 120 160 C130 164 143 169 154 164 C150 151 136 148 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // goatee + mustache (van dyke)
  (c) => `<path d="M120 158 C110 152 100 154 96 162 C104 165 112 162 120 160 C128 162 136 165 144 162 C140 154 130 152 120 158 Z" fill="${c}" stroke="${S}" stroke-width="2.5"/><path d="M108 174 q12 5 24 0 q4 16 -12 30 q-16 -14 -12 -30 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // mutton chops
  (c) => `<path d="M66 150 C68 186 84 198 96 194 C92 176 92 164 96 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M174 150 C172 186 156 198 144 194 C148 176 148 164 144 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// Clenched pipe, held in the right corner of the mouth. Several none.
const PIPE = [
  () => '',
  () => '',
  () => '',
  // briar pipe
  () => `<path d="M134 172 h22" stroke="#4a3222" stroke-width="6" stroke-linecap="round"/><path d="M156 175 q5 2 9 0 l-1 -17 q0 -4 -5 -4 q-5 0 -5 4 Z" fill="#6f4e37" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M133 170 q-4 0 -6 3" stroke="${S}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  // corncob pipe
  () => `<path d="M134 172 h18" stroke="#c9a24b" stroke-width="5" stroke-linecap="round"/><rect x="150" y="155" width="16" height="21" rx="3" fill="#e8d5a0" stroke="${S}" stroke-width="2.5"/><path d="M155 157 v18 M160 157 v18 M150 162 h16 M150 169 h16" stroke="#b58f4a" stroke-width="1"/>`,
  // long churchwarden
  () => `<path d="M134 172 q28 8 42 -10" stroke="#3a2a20" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M172 160 q4 -2 8 0 l-2 -15 q-1 -3 -4 -3 q-3 0 -4 3 Z" fill="#5c3a21" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

// Neck / shoulder garment. Always present, plenty of variety.
const COLLAR = [
  // Breton striped shirt
  (sk) =>
    shoulders(NAVY) +
    `<g fill="${WHITE}"><rect x="60" y="214" width="48" height="5"/><rect x="132" y="214" width="48" height="5"/><rect x="60" y="226" width="48" height="5"/><rect x="132" y="226" width="48" height="5"/><rect x="50" y="236" width="140" height="5"/></g>`,
  // navy sailor "middy" collar with white trim over a white shirt
  (sk) =>
    shoulders(WHITE) +
    `<path d="M96 205 C90 222 90 236 96 240 M144 205 C150 222 150 236 144 240" stroke="${NAVY}" stroke-width="11" fill="none" stroke-linecap="round"/>` +
    `<path d="M100 204 L120 240 L140 204 Z" fill="${NAVY}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M105 210 L120 232 L135 210" stroke="${WHITE}" stroke-width="2.5" fill="none"/>` +
    `<path d="M94 212 C90 224 90 234 94 240 M146 212 C150 224 150 234 146 240" stroke="${WHITE}" stroke-width="2" fill="none"/>`,
  // navy peacoat, notched lapels, gold buttons
  (sk) =>
    shoulders(NAVY) +
    `<path d="M96 205 L120 226 L112 240 L92 240 C90 224 92 212 96 205 Z" fill="#151d33" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M144 205 L120 226 L128 240 L148 240 C150 224 148 212 144 205 Z" fill="#151d33" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<g fill="${GOLD}" stroke="${S}" stroke-width="1"><circle cx="106" cy="228" r="3"/><circle cx="134" cy="228" r="3"/><circle cx="104" cy="238" r="3"/><circle cx="136" cy="238" r="3"/></g>`,
  // cream roll-neck / turtleneck
  (sk) =>
    shoulders('#c7b299') +
    `<path d="M100 200 C100 216 108 224 120 224 C132 224 140 216 140 200 C140 210 132 214 120 214 C108 214 100 210 100 200 Z" fill="#d8c7a8" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M104 206 q16 6 32 0" stroke="${S}" stroke-width="1.5" fill="none" opacity="0.3"/>`,
  // captain's jacket — gold buttons and epaulettes
  (sk) =>
    shoulders(NAVY) +
    `<path d="M98 206 L120 240 L142 206 Z" fill="#141c30" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<g fill="${GOLD}" stroke="${S}" stroke-width="1"><circle cx="112" cy="224" r="2.6"/><circle cx="128" cy="224" r="2.6"/><circle cx="114" cy="234" r="2.6"/><circle cx="126" cy="234" r="2.6"/></g>` +
    `<g fill="${GOLD}" stroke="${S}" stroke-width="2"><rect x="34" y="212" width="26" height="12" rx="3"/><rect x="180" y="212" width="26" height="12" rx="3"/></g>` +
    `<path d="M40 216 h14 M186 216 h14" stroke="#8a6d1e" stroke-width="1.5"/>`,
  // open white collar shirt
  (sk) =>
    shoulders(WHITE) +
    `<path d="M104 205 L120 230 L136 205 L128 205 L120 220 L112 205 Z" fill="#e6e6e6" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M104 205 L96 216 M136 205 L144 216" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
];

const CAP = [
  () => '',
  () => '',
  // captain's peaked cap: white crown, navy band, gold anchor, black peak
  () =>
    `<path d="M40 98 Q120 86 200 98 Q192 112 120 110 Q48 112 40 98 Z" fill="${BLACK}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M58 92 C58 56 86 42 120 42 C154 42 182 56 182 92 C150 82 90 82 58 92 Z" fill="${WHITE}" stroke="${S}" stroke-width="${W}"/>` +
    `<rect x="64" y="78" width="112" height="14" fill="${NAVY}"/>` +
    `<rect x="64" y="78" width="112" height="14" fill="none" stroke="${S}" stroke-width="1.5" opacity="0.5"/>` +
    anchorBadge(120, 85, GOLD),
  // classic white "dixie cup" sailor cap
  () =>
    `<path d="M66 90 C66 62 90 54 120 54 C150 54 174 62 174 90 C150 84 90 84 66 90 Z" fill="${WHITE}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M54 90 Q120 80 186 90 Q184 104 176 106 Q120 98 64 106 Q56 104 54 90 Z" fill="${WHITE}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M64 96 Q120 90 176 96" stroke="${S}" stroke-width="1.5" fill="none" opacity="0.3"/>`,
  // navy officer cap: gold braid band, white anchor
  () =>
    `<path d="M40 98 Q120 86 200 98 Q192 112 120 110 Q48 112 40 98 Z" fill="${BLACK}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M58 90 C58 56 86 42 120 42 C154 42 182 56 182 90 C150 80 90 80 58 90 Z" fill="${NAVY}" stroke="${S}" stroke-width="${W}"/>` +
    `<rect x="62" y="80" width="116" height="12" fill="${GOLD}"/>` +
    `<path d="M62 86 h116" stroke="#8a6d1e" stroke-width="1.5" opacity="0.6"/>` +
    anchorBadge(120, 64, WHITE),
  // bosun / skipper cap: black brim, low navy crown, gold anchor
  () =>
    `<path d="M44 96 Q120 88 196 96 Q190 106 120 106 Q50 106 44 96 Z" fill="${BLACK}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M60 92 C60 66 86 52 120 52 C154 52 180 66 180 92 C150 84 90 84 60 92 Z" fill="${NAVY}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M60 88 h120" stroke="${S}" stroke-width="1.5" opacity="0.35"/>` +
    anchorBadge(120, 72, GOLD),
  // knit watch cap
  () =>
    `<path d="M56 96 C56 60 86 46 120 46 C154 46 184 60 184 96 Z" fill="${NAVY}" stroke="${S}" stroke-width="${W}"/>` +
    `<rect x="54" y="90" width="132" height="16" rx="8" fill="${NAVY}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M70 90 V104 M86 88 V106 M102 87 V106 M118 86 V106 M134 86 V106 M150 87 V106 M166 88 V106" stroke="${S}" stroke-width="1.2" opacity="0.25"/>`,
  // naval bicorne with gold trim and a cockade
  () =>
    `<path d="M40 92 Q120 44 200 92 Q196 104 174 100 Q120 84 66 100 Q44 104 40 92 Z" fill="${NAVY}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M48 92 Q120 78 192 92" stroke="${GOLD}" stroke-width="2.5" fill="none"/>` +
    `<circle cx="120" cy="74" r="5" fill="${GOLD}" stroke="${S}" stroke-width="1.5"/>`,
];

const EARRING = [
  () => '',
  () => '',
  // left gold hoop
  () => `<circle cx="55" cy="152" r="8" fill="none" stroke="${GOLD}" stroke-width="3"/>`,
  // right gold hoop
  () => `<circle cx="185" cy="152" r="8" fill="none" stroke="${GOLD}" stroke-width="3"/>`,
  // both hoops
  () => `<circle cx="55" cy="152" r="8" fill="none" stroke="${GOLD}" stroke-width="3"/><circle cx="185" cy="152" r="8" fill="none" stroke="${GOLD}" stroke-width="3"/>`,
  // left gold stud
  () => `<circle cx="55" cy="150" r="4" fill="${GOLD}" stroke="${S}" stroke-width="1"/>`,
];

// Inked cheek/neck tattoos (often hidden by a full beard).
const TATTOO = [
  () => '',
  () => '',
  () => '',
  // anchor on the right cheek
  () => `<g stroke="${TAT}" stroke-width="1.6" fill="none" opacity="0.6" stroke-linecap="round"><circle cx="156" cy="148" r="2"/><path d="M156 150 v14 M149 155 h14 M150 160 q6 7 12 0"/></g>`,
  // star on the left cheek
  () => `<path d="M84 148 l2.5 6 -5 0 Z M84 156 l2.5 -6 -5 0 Z" fill="${TAT}" opacity="0.6"/>`,
  // small swallow on the right cheek
  () => `<path d="M150 150 q7 -6 14 -2 q-5 1 -7 6 q-2 -4 -7 -4 Z" fill="${TAT}" opacity="0.55"/>`,
];

// Whistle / boatswain's call on a cord (worn over the collar). Several none.
const NECKWEAR = [
  () => '',
  () => '',
  () => '',
  // whistle on a cord
  () => `<path d="M100 198 Q120 212 140 198" fill="none" stroke="#3a2a20" stroke-width="2.5"/><rect x="128" y="204" width="18" height="8" rx="4" fill="#c9a24b" stroke="${S}" stroke-width="1.5"/><circle cx="131" cy="208" r="2" fill="${S}"/>`,
  // boatswain's pipe on a cord
  () => `<path d="M100 198 Q120 212 140 198" fill="none" stroke="#3a2a20" stroke-width="2.5"/><path d="M124 206 q10 -2 18 3 q-4 4 -12 4 q-6 0 -6 -7 Z" fill="${GOLD}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
];

const CATS = {
  bg: BG,
  skin: SKIN,
  hairColor: HAIRC,
  backAccent: BACK,
  collar: COLLAR,
  cap: CAP,
  hair: HAIR,
  earring: EARRING,
  tattoo: TATTOO,
  beard: BEARD,
  brows: BROWS,
  eyes: EYES,
  nose: NOSE,
  mouth: MOUTH,
  pipe: PIPE,
  neckwear: NECKWEAR,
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
  // A cap hides the crown hair so nothing pokes through the peak.
  const capFrag = p('cap')();
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('backAccent')(),
    neck(skin),
    p('collar')(skin),
    ears(skin),
    head(skin),
    p('earring')(),
    p('tattoo')(),
    p('beard')(beardColor(hairc)),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('pipe')(),
    capFrag ? '' : p('hair')(hairc),
    capFrag,
    p('neckwear')(),
  ];
  return svgDoc(options.size, layers);
}
