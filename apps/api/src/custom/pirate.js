/*!
 * "pirate" — seed-composed 2D avatar style. Weathered seafarers: an eyepatch
 * over one eye, a bandana or tricorn, beards, a gold hoop earring.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('pirate');
const S = '#111';
const W = 4;

// Weathered, sun-beaten complexions.
const SKIN = ['#e8b98c', '#d9a066', '#c68642', '#b07b48', '#8d5524', '#a9744f', '#7a4a2b', '#eab188', '#f0c9a0', '#5c3a21'];
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#8a8f98', '#d9c7a0', '#b34a3a', '#e8e8e8', '#5c3a21', '#3a2a20', '#9a7b4f'];
// Bandana / hat colors — deep, salt-faded tones.
const HATC = ['#8b1a1a', '#c0392b', '#1f2a44', '#2c3e50', '#5b2c6f', '#196f3d', '#34495e', '#7d6608', '#922b21', '#283747', '#6d4c41', '#0e6655', '#7b241c'];
// Seafaring backgrounds: sea, sky, sunset, parchment.
const BG = ['#bcd4e6', '#a9cce3', '#7fb3d5', '#d4e6f1', '#a3d5c3', '#f5cba7', '#f0b27a', '#e6d2b5', '#c8d6e5', '#aed6f1', '#85c1e9', '#d6eaf8', '#f8e6c8', '#9fc5d8'];

// Beards keep natural tones; vibrant dye colors fall back to dark brown.
const NATURAL = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#8a8f98', '#d9c7a0', '#e8e8e8', '#5c3a21'];
const beardColor = (c) => NATURAL.includes(c) ? c : '#3a2a20';
const GOLD = '#d4af37';
const SCARC = '#a2673f';

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

const HAIR = [
  () => '',
  // short crop
  (c) => `<path d="M52 116 C52 72 84 46 120 46 C156 46 188 72 188 116 C188 100 172 90 150 92 C150 78 90 78 90 92 C68 90 52 100 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // tied back with a low ponytail
  (c) => `<path d="M50 120 C50 70 84 44 120 44 C156 44 190 70 190 120 C190 96 172 84 150 88 C150 70 90 70 90 88 C68 84 50 96 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M186 112 C204 122 204 152 190 172 L176 152 C186 140 184 124 176 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // balding sides only
  (c) => `<path d="M52 120 C50 98 58 84 70 82 C66 100 66 112 72 126 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M188 120 C190 98 182 84 170 82 C174 100 174 112 168 126 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long, flowing
  (c) => `<path d="M48 120 C48 68 82 42 120 42 C158 42 192 68 192 120 C192 96 174 84 152 88 C152 68 88 68 88 88 C66 84 48 96 48 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M50 110 C42 152 44 184 52 202 L70 152 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M190 110 C198 152 196 184 188 202 L170 152 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // topknot sailor
  (c) => `<path d="M54 112 C54 74 84 50 120 50 C156 50 186 74 186 112 C186 98 172 90 150 92 C150 80 90 80 90 92 C68 90 54 98 54 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="44" r="12" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // dreadlocks
  (c) => `<path d="M50 118 C50 68 84 44 120 44 C156 44 190 68 190 118 C190 98 172 86 150 90 C150 70 90 70 90 90 C68 86 50 98 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="${c}" stroke="${S}" stroke-width="3"><path d="M52 110 l-6 72 l14 0 l-2 -68 Z"/><path d="M70 118 l-3 76 l14 0 l-4 -74 Z"/><path d="M188 110 l6 72 l-14 0 l2 -68 Z"/><path d="M170 118 l3 76 l-14 0 l4 -74 Z"/></g>`,
  // short widow's peak
  (c) => `<path d="M52 116 C52 72 84 48 120 48 C156 48 188 72 188 116 C188 98 172 88 152 90 L128 92 L120 104 L112 92 L88 90 C68 88 52 98 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // wild curly mane
  (c) => `<path d="M48 118 C42 96 46 66 64 70 C60 52 76 46 88 56 C94 42 110 42 116 54 C124 42 140 46 144 60 C158 52 172 60 168 76 C184 72 190 98 184 118 C184 100 168 90 150 92 C150 72 90 72 90 92 C70 90 50 100 48 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

const EYES = [
  // steady round
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4.5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.5" fill="${S}"/>`,
  // squint
  () => `<path d="M88 126 q10 -5 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="126" r="3.5" fill="${S}"/><path d="M132 126 q10 -5 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="3.5" fill="${S}"/>`,
  // weathered, with crow's feet
  () => `<circle cx="98" cy="126" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4" fill="${S}"/><circle cx="142" cy="126" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4" fill="${S}"/><path d="M86 121 l-6 -3 M85 127 l-7 1 M86 132 l-6 3" stroke="${S}" stroke-width="1.5" stroke-linecap="round"/><path d="M154 121 l6 -3 M155 127 l7 1 M154 132 l6 3" stroke="${S}" stroke-width="1.5" stroke-linecap="round"/>`,
  // wide, alert
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="127" r="5" fill="${S}"/>`,
  // side glance
  () => `<ellipse cx="98" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="104" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="148" cy="126" r="4.5" fill="${S}"/>`,
  // tired half-lids
  () => `<path d="M88 124 q10 5 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="128" r="3.5" fill="${S}"/><path d="M132 124 q10 5 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="128" r="3.5" fill="${S}"/>`,
  // angry glare
  () => `<path d="M86 122 L112 130 Q100 133 88 132 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="129" r="4" fill="${S}"/><path d="M154 122 L128 130 Q140 133 152 132 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="140" cy="129" r="4" fill="${S}"/>`,
  // winking
  () => `<path d="M88 127 q10 5 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.5" fill="${S}"/>`,
  // dreamy, looking up
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="122" r="4.5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="122" r="4.5" fill="${S}"/>`,
  // wild bloodshot
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4" fill="${S}"/><path d="M90 122 l5 3 M90 130 l6 -1" stroke="#c0392b" stroke-width="1.2"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4" fill="${S}"/><path d="M150 122 l-5 3 M150 130 l-6 -1" stroke="#c0392b" stroke-width="1.2"/>`,
];

const BROWS = [
  // bushy flat
  () => `<path d="M84 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // angled, fierce
  () => `<path d="M84 104 l26 5" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M156 104 l-26 5" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // raised
  () => `<path d="M84 108 q13 -7 26 -1" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 107 q13 -6 26 1" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // straight
  () => `<path d="M85 106 h25" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 106 h25" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // worried
  () => `<path d="M84 104 q13 6 26 3" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 107 q13 -3 26 -3" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // quizzical, one raised
  () => `<path d="M84 108 h26" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 102 q13 -4 26 2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  () => '',
];

const NOSE = [
  () => '',
  // weathered
  () => `<path d="M120 130 q-7 12 -4 17 q4 3 8 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // bulbous
  () => `<ellipse cx="120" cy="142" rx="8" ry="6" fill="#00000018"/><circle cx="120" cy="143" r="2.5" fill="${S}"/>`,
  // hooked
  () => `<path d="M118 130 q9 8 6 16 q-2 5 -9 4" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // wide flared
  () => `<path d="M112 140 q8 6 16 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="112" cy="139" r="1.6" fill="${S}"/><circle cx="128" cy="139" r="1.6" fill="${S}"/>`,
  // long and straight
  () => `<path d="M120 128 L120 144 q-5 3 -9 1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

const MOUTH = [
  // toothy grin
  () => `<path d="M100 162 Q120 158 140 162 Q134 180 120 180 Q106 180 100 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M112 160 v18 M126 160 v18" stroke="${S}" stroke-width="2"/>`,
  // gold tooth grin
  () => `<path d="M100 162 Q120 158 140 162 Q134 180 120 180 Q106 180 100 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><rect x="112" y="162" width="14" height="15" fill="${GOLD}"/><path d="M112 160 v18 M126 160 v18" stroke="${S}" stroke-width="2"/>`,
  // gap tooth
  () => `<path d="M100 162 Q120 158 140 162 Q134 180 120 180 Q106 180 100 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><rect x="116" y="162" width="8" height="16" fill="${S}"/><path d="M110 160 v18 M130 160 v18" stroke="${S}" stroke-width="2"/>`,
  // few teeth on a dark mouth
  () => `<path d="M102 164 Q120 160 138 164 Q130 178 120 178 Q110 178 102 164 Z" fill="#3a2a25" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><rect x="111" y="164" width="7" height="9" fill="#fff"/><rect x="122" y="164" width="7" height="9" fill="#fff"/>`,
  // grim line
  () => `<path d="M104 168 q16 4 32 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // open laugh
  () => `<path d="M102 160 Q120 156 138 160 Q140 182 120 186 Q100 182 102 160 Z" fill="#7a1f1f" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 Q120 160 136 162 L134 168 Q120 166 106 168 Z" fill="#fff"/>`,
  // snarl / smirk
  () => `<path d="M104 166 q16 8 32 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 165 v6 M124 166 v6" stroke="${S}" stroke-width="2"/>`,
  // whistling
  () => `<ellipse cx="120" cy="170" rx="6" ry="7" fill="#7a1f1f" stroke="${S}" stroke-width="3.5"/>`,
  // clenched pipe
  () => `<path d="M104 168 q16 3 30 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><rect x="126" y="163" width="26" height="7" rx="3" fill="#4a3222" stroke="${S}" stroke-width="2"/><path d="M152 166 q9 -2 11 5" fill="none" stroke="${S}" stroke-width="2.5"/>`,
  // hearty shout
  () => `<path d="M100 158 Q120 154 140 158 Q142 184 120 188 Q98 184 100 158 Z" fill="#7a1f1f" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M102 160 Q120 158 138 160 L136 166 Q120 164 104 166 Z" fill="#fff"/>`,
  // grim scowl
  () => `<path d="M104 172 q16 -8 32 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

const BEARD = [
  () => '',
  () => '',
  // stubble
  () => `<path d="M70 150 C78 196 96 208 120 208 C144 208 162 196 170 150 C170 176 150 192 120 192 C90 192 70 176 70 150 Z" fill="#00000022"/>`,
  // full
  (c) => `<path d="M66 148 C74 198 96 210 120 210 C144 210 166 198 174 148 C174 176 168 186 150 190 C150 176 90 176 90 190 C72 186 66 176 66 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // goatee
  (c) => `<path d="M110 172 q10 6 20 0 q5 18 -10 32 q-15 -14 -10 -32 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // mustache
  (c) => `<path d="M120 158 C108 150 96 152 92 163 C101 167 111 163 120 160 C129 163 139 167 148 163 C144 152 132 150 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // long braided beard with a gold bead
  (c) => `<path d="M72 150 C76 200 92 214 120 214 C148 214 164 200 168 150 C168 176 156 188 140 190 C138 210 132 226 120 232 C108 226 102 210 100 190 C84 188 72 176 72 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M108 202 q12 6 24 0" fill="none" stroke="${S}" stroke-width="2" opacity="0.5"/><circle cx="120" cy="224" r="4" fill="${GOLD}" stroke="${S}" stroke-width="1.5"/>`,
  // mutton chops
  (c) => `<path d="M66 150 C68 186 84 198 96 194 C92 176 92 164 96 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M174 150 C172 186 156 198 144 194 C148 176 148 164 144 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // thin jaw-line beard
  (c) => `<path d="M68 148 C72 190 92 204 120 204 C148 204 168 190 172 148 C172 162 164 170 152 172 C152 162 88 162 88 172 C76 170 68 162 68 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // twin braids with gold beads
  (c) => `<path d="M72 150 C76 194 92 206 120 206 C148 206 164 194 168 150 C168 176 150 188 120 188 C90 188 72 176 72 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M96 196 q-4 22 8 34 q8 -14 4 -34 Z" fill="${c}" stroke="${S}" stroke-width="3"/><path d="M144 196 q4 22 -8 34 q-8 -14 -4 -34 Z" fill="${c}" stroke="${S}" stroke-width="3"/><circle cx="106" cy="228" r="3" fill="${GOLD}"/><circle cx="134" cy="228" r="3" fill="${GOLD}"/>`,
  // van dyke
  (c) => `<path d="M120 158 C110 152 100 154 96 162 C104 165 112 162 120 160 C128 162 136 165 144 162 C140 154 130 152 120 158 Z" fill="${c}" stroke="${S}" stroke-width="2.5"/><path d="M108 174 q12 5 24 0 q4 16 -12 30 q-16 -14 -12 -30 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // broad square beard
  (c) => `<path d="M66 148 C70 200 90 220 120 220 C150 220 170 200 174 148 C174 178 158 190 120 190 C82 190 66 178 66 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M84 210 q36 8 72 0" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
];

const SCAR = [
  () => '',
  () => '',
  // stitched cheek scar
  () => `<path d="M150 112 L154 140" stroke="${SCARC}" stroke-width="3" stroke-linecap="round"/><path d="M148 119 l8 2 M147 129 l8 2" stroke="${SCARC}" stroke-width="2" stroke-linecap="round"/>`,
  // brow scar
  () => `<path d="M96 100 L100 120" stroke="${SCARC}" stroke-width="3" stroke-linecap="round"/>`,
  // scar across an eye
  () => `<path d="M138 106 L150 148" stroke="${SCARC}" stroke-width="3" stroke-linecap="round"/>`,
  // nose cross-scar
  () => `<path d="M112 130 l16 10 M128 130 l-16 10" stroke="${SCARC}" stroke-width="2.5" stroke-linecap="round"/>`,
  // stitched cheek gash
  () => `<path d="M88 112 L84 144" stroke="${SCARC}" stroke-width="3" stroke-linecap="round"/><path d="M90 120 l-8 2 M89 132 l-8 2" stroke="${SCARC}" stroke-width="2" stroke-linecap="round"/>`,
];

const EARRING = [
  () => '',
  () => '',
  // left hoop
  () => `<circle cx="55" cy="160" r="9" fill="none" stroke="${GOLD}" stroke-width="3.5"/>`,
  // right hoop
  () => `<circle cx="185" cy="160" r="9" fill="none" stroke="${GOLD}" stroke-width="3.5"/>`,
  // both hoops
  () => `<circle cx="55" cy="160" r="9" fill="none" stroke="${GOLD}" stroke-width="3.5"/><circle cx="185" cy="160" r="9" fill="none" stroke="${GOLD}" stroke-width="3.5"/>`,
  // left dangly bead
  () => `<circle cx="55" cy="158" r="7" fill="none" stroke="${GOLD}" stroke-width="3"/><circle cx="55" cy="170" r="4" fill="${GOLD}"/>`,
  // right cross charm
  () => `<path d="M185 152 v6" stroke="${GOLD}" stroke-width="2.5"/><circle cx="185" cy="162" r="5" fill="none" stroke="${GOLD}" stroke-width="2.5"/><path d="M185 159 v10 M181 164 h8" stroke="${GOLD}" stroke-width="2"/>`,
];

// Eyepatch — left/right/none. The strap runs diagonally over the head (its top
// end tucks under any hat) and the patch sits over one eye at cy=126.
const EYEPATCH = [
  () => '',
  () => '',
  // over the left eye
  () => `<path d="M58 152 L186 72" stroke="${S}" stroke-width="5" stroke-linecap="round"/><ellipse cx="98" cy="126" rx="16" ry="14" fill="#1a1a1a" stroke="${S}" stroke-width="3"/>`,
  // over the right eye
  () => `<path d="M182 152 L54 72" stroke="${S}" stroke-width="5" stroke-linecap="round"/><ellipse cx="142" cy="126" rx="16" ry="14" fill="#1a1a1a" stroke="${S}" stroke-width="3"/>`,
  // left eye, cross-stitched
  () => `<path d="M58 152 L186 72" stroke="${S}" stroke-width="5" stroke-linecap="round"/><ellipse cx="98" cy="126" rx="16" ry="14" fill="#1a1a1a" stroke="${S}" stroke-width="3"/><path d="M90 126 h16 M98 118 v16" stroke="#5a5a5a" stroke-width="2"/>`,
  // right eye, cross-stitched
  () => `<path d="M182 152 L54 72" stroke="${S}" stroke-width="5" stroke-linecap="round"/><ellipse cx="142" cy="126" rx="16" ry="14" fill="#1a1a1a" stroke="${S}" stroke-width="3"/><path d="M134 126 h16 M142 118 v16" stroke="#5a5a5a" stroke-width="2"/>`,
  // left eye, skull patch
  () => `<path d="M58 152 L186 72" stroke="${S}" stroke-width="5" stroke-linecap="round"/><ellipse cx="98" cy="126" rx="16" ry="14" fill="#1a1a1a" stroke="${S}" stroke-width="3"/><circle cx="98" cy="123" r="4" fill="#e8e8e8"/><path d="M93 132 h10" stroke="#e8e8e8" stroke-width="2"/>`,
  // right eye, skull patch
  () => `<path d="M182 152 L54 72" stroke="${S}" stroke-width="5" stroke-linecap="round"/><ellipse cx="142" cy="126" rx="16" ry="14" fill="#1a1a1a" stroke="${S}" stroke-width="3"/><circle cx="142" cy="123" r="4" fill="#e8e8e8"/><path d="M137 132 h10" stroke="#e8e8e8" stroke-width="2"/>`,
  // left eye, brown leather patch
  () => `<path d="M58 152 L186 72" stroke="#5c3a21" stroke-width="5" stroke-linecap="round"/><ellipse cx="98" cy="126" rx="16" ry="14" fill="#6f4e37" stroke="${S}" stroke-width="3"/><path d="M86 120 l24 3 M86 128 l24 3" stroke="#3a2a20" stroke-width="1.5"/>`,
];

// Skull-and-crossbones emblem for tricorn variants.
const skull =
  `<g transform="translate(120 62)"><circle cx="0" cy="-2" r="7" fill="#f2f2f2"/><circle cx="-2.5" cy="-2" r="1.6" fill="${S}"/><circle cx="2.5" cy="-2" r="1.6" fill="${S}"/><path d="M-4 4 h8" stroke="#f2f2f2" stroke-width="2"/><path d="M-9 8 L9 12 M9 8 L-9 12" stroke="#f2f2f2" stroke-width="2.5" stroke-linecap="round"/></g>`;

const HAT = [
  () => '',
  () => '',
  // bandana, knot on the left with a tail
  (c) => `<path d="M50 98 C50 62 84 44 120 44 C156 44 190 62 190 98 C150 84 90 84 50 98 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M50 92 L28 84 L40 98 L26 108 L48 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M30 104 Q22 124 28 146" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  // bandana, knot on the right with dots
  (c) => `<path d="M50 98 C50 62 84 44 120 44 C156 44 190 62 190 98 C150 84 90 84 50 98 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M190 92 L212 84 L200 98 L214 108 L192 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g fill="#ffffff" opacity="0.85"><circle cx="90" cy="70" r="2.5"/><circle cx="120" cy="62" r="2.5"/><circle cx="150" cy="70" r="2.5"/><circle cx="105" cy="80" r="2.5"/><circle cx="135" cy="80" r="2.5"/></g>`,
  // tricorn
  (c) => `<path d="M120 26 C138 26 150 40 156 58 L208 84 C208 92 202 96 192 96 L48 96 C38 96 32 92 32 84 L84 58 C90 40 102 26 120 26 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M40 90 Q120 100 200 90" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
  // tricorn with skull emblem
  (c) => `<path d="M120 26 C138 26 150 40 156 58 L208 84 C208 92 202 96 192 96 L48 96 C38 96 32 92 32 84 L84 58 C90 40 102 26 120 26 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>${skull}`,
  // captain's hat with brim and band
  (c) => `<path d="M44 96 Q120 84 196 96 L196 102 Q120 92 44 102 Z" fill="#1a1a1a" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M58 92 C58 58 86 42 120 42 C154 42 182 58 182 92 C150 82 90 82 58 92 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="58" y="80" width="124" height="12" fill="#111827" opacity="0.85"/><circle cx="120" cy="86" r="4" fill="${GOLD}"/>`,
  // wide straw sunhat
  (c) => `<path d="M32 96 Q120 80 208 96 Q120 114 32 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M64 96 C64 66 88 48 120 48 C152 48 176 66 176 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M64 90 Q120 98 176 90" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
  // bandana with a skull print
  (c) => `<path d="M50 98 C50 62 84 44 120 44 C156 44 190 62 190 98 C150 84 90 84 50 98 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M50 92 L28 84 L40 98 L26 108 L48 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>${skull}`,
  // tricorn with a feather
  (c) => `<path d="M120 26 C138 26 150 40 156 58 L208 84 C208 92 202 96 192 96 L48 96 C38 96 32 92 32 84 L84 58 C90 40 102 26 120 26 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M168 78 Q182 40 198 30 Q190 54 186 82 Z" fill="#c0392b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // captain's bicorne
  (c) => `<path d="M40 90 Q120 40 200 90 Q196 100 176 96 Q120 82 64 96 Q44 100 40 90 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><circle cx="120" cy="72" r="5" fill="${GOLD}"/>`,
];

// Distant seafaring motifs behind the character (drawn first, mostly hidden by the head).
const BACKDROP = [
  () => '',
  () => '',
  () => '',
  // faint ship's wheel
  () => `<g stroke="#00000018" stroke-width="3" fill="none"><circle cx="40" cy="46" r="18"/><circle cx="40" cy="46" r="6"/><path d="M40 22 v8 M40 62 v8 M16 46 h8 M56 46 h8 M24 30 l6 6 M50 56 l6 6 M56 30 l-6 6 M30 56 l-6 6"/></g>`,
  // compass rose in the corner
  () => `<g opacity="0.12" fill="#000"><path d="M200 44 l5 16 l16 5 l-16 5 l-5 16 l-5 -16 l-16 -5 l16 -5 Z"/></g>`,
  // distant sail on the horizon
  () => `<g fill="#00000012"><path d="M30 156 L30 112 L48 156 Z"/><path d="M27 156 L27 122 L12 156 Z"/></g>`,
];

// Optional cheek marks — weathering and inked tattoos (often hidden by a full beard).
const CHEEKS = [
  () => '',
  () => '',
  () => '',
  // sun-weathered flush
  () => `<ellipse cx="86" cy="150" rx="9" ry="5" fill="#c0392b" opacity="0.16"/><ellipse cx="154" cy="150" rx="9" ry="5" fill="#c0392b" opacity="0.16"/>`,
  // anchor tattoo on the cheek
  () => `<g stroke="#1f3a5f" stroke-width="1.6" fill="none" opacity="0.6" stroke-linecap="round"><circle cx="156" cy="145" r="2"/><path d="M156 147 v13 M150 152 h12 M150 157 q6 6 12 0"/></g>`,
  // star tattoo on the cheek
  () => `<path d="M84 148 l2.5 6 l-5 0 Z M84 148 l-2.5 6 l5 0 Z" fill="#1f3a5f" opacity="0.55"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hatColor: HATC, backdrop: BACKDROP, hair: HAIR, hat: HAT, cheeks: CHEEKS, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, beard: BEARD, scar: SCAR, earring: EARRING, eyepatch: EYEPATCH };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const hatc = p('hatColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // A hat hides the hair so tall styles don't poke through it.
  const hatFrag = p('hat')(hatc);
  // back-to-front: ears/head, weathering, face, eyepatch, then hair/hat on top.
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('backdrop')(),
    ears(skin),
    head(skin),
    p('cheeks')(),
    p('earring')(),
    p('scar')(),
    p('beard')(beardColor(hairc)),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('eyepatch')(),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
  ];
  return svgDoc(options.size, layers);
}
