/*!
 * "alchemist" — seed-composed 2D avatar style. Medieval alchemists: hooded
 * robe cowls or wild frazzled (singed!) hair, brass goggles worn over the eyes
 * or pushed up on the forehead, bubbling potions and floating arcane symbols.
 * Distinct from the "scientist" style — robes and arcana, not a lab coat.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120) so
 * every combination fits. Expression-rich (avataaars-grade): one drank the
 * wrong potion. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('alchemist');
const S = '#241a10';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
// Wild alchemist hair: frazzled greys and whites, singed browns, a little ginger.
const HAIRC = ['#6f4e37', '#4a3222', '#2b2b2b', '#7a4a24', '#a85a2a', '#b34a3a', '#8f8f8f', '#c6c6c6', '#e0dccf', '#5b4a3a', '#3a2a20', '#9a7b5a'];
// Robe / hood / apron hues — earthy browns, arcane purples, verdigris, burgundy.
const ROBEC = ['#5a3e2b', '#6b4e2e', '#4a3d6b', '#3a2f55', '#2f5b4a', '#3e6b52', '#7a5a2a', '#8a6d2f', '#6b2f2f', '#4a2f3a', '#3a3a44', '#556b2f'];
// Bubbling potion liquids.
const POTIONC = ['#4fae5a', '#3fa0d0', '#8e5fd0', '#d0503f', '#e0a020', '#3fbfa0', '#d040a0'];
// Arcane purple, parchment, verdigris green, alchemical gold, candlelit brown.
const BG = ['#2e2350', '#3a2b5e', '#efe2c0', '#e8d8b0', '#2f5b4a', '#356b54', '#c9a227', '#d9b64a', '#4a3520', '#5c4326', '#241a3a', '#3e2c4a', '#1f3a34'];

// Vibrant dyes shouldn't tint a beard; keep singed-natural tones, else dark brown.
const NATURAL = ['#6f4e37', '#4a3222', '#2b2b2b', '#7a4a24', '#a85a2a', '#b34a3a', '#8f8f8f', '#c6c6c6', '#e0dccf', '#5b4a3a', '#3a2a20', '#9a7b5a'];
const beardColor = (c) => (NATURAL.includes(c) ? c : '#3a2a20');

const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;
const neck = (skin) => `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Shared expression building blocks (eye anchors cy126, cx 98 / 142).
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

// Wild-hair helpers (frazzled / singed).
const hairFill = (d, c) => `<path d="${d}" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const cloud = (c, pts) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
// Flyaway singed strands: dark casing + colored core so they read on any bg.
const fly = (c, ds) => ds.map((d) => `<path d="${d}" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>`).join('');

// HAIR — 10 frazzled / wild variants, shown only when no hood covers the head.
const HAIR = [
  // tidy short, combed (the rare composed alchemist)
  (c) => hairFill('M56 116 C56 70 84 46 120 46 C156 46 184 70 184 116 C184 96 168 84 150 86 C150 66 96 64 90 84 C72 82 56 96 56 116 Z', c) + `<path d="M96 60 q26 -10 52 4" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/>`,
  // side part / comb-over
  (c) => hairFill('M56 112 C54 68 90 46 124 50 C158 54 182 74 184 104 C176 92 162 86 150 88 C150 70 96 66 86 86 C74 84 60 94 56 112 Z', c),
  // singed bald crown, bushy side puffs
  (c) => cloud(c, [[56, 98, 20], [64, 76, 16], [184, 98, 20], [176, 76, 16], [78, 64, 13], [162, 64, 13]]) + fly(c, ['M60 66 q-8 -16 -4 -28', 'M180 66 q8 -16 4 -28', 'M74 54 q-2 -14 4 -22', 'M166 54 q2 -14 -4 -22']),
  // full frizzy cloud
  (c) => cloud(c, [[68, 78, 20], [94, 60, 22], [120, 54, 22], [146, 60, 22], [172, 78, 20], [58, 100, 17], [182, 100, 17], [82, 64, 15], [158, 64, 15]]) + fly(c, ['M68 58 q-6 -16 -2 -28', 'M96 44 q-2 -18 4 -26', 'M144 44 q2 -18 -4 -26', 'M172 58 q6 -16 2 -28', 'M120 42 v-16']),
  // receding, wild singed sides
  (c) => cloud(c, [[56, 96, 19], [64, 74, 15], [184, 96, 19], [176, 74, 15]]) + fly(c, ['M60 62 q-8 -18 -4 -30', 'M180 62 q8 -18 4 -30', 'M72 56 q-4 -16 2 -24', 'M168 56 q4 -16 -2 -24', 'M84 60 q-2 -14 4 -20', 'M156 60 q2 -14 -4 -20']),
  // flyaway (moderate hair, many stray strands)
  (c) => hairFill('M58 110 C58 74 88 52 120 52 C152 52 182 74 182 110 C176 98 166 92 154 94 C154 78 86 78 86 94 C74 92 64 98 58 110 Z', c) + fly(c, ['M74 62 q-6 -18 -14 -24', 'M100 52 q-4 -18 -10 -26', 'M140 52 q4 -18 10 -26', 'M166 62 q6 -18 14 -24', 'M120 50 q0 -16 -6 -24', 'M120 50 q0 -16 6 -24']),
  // tall crazy flames standing on end (a botched reaction)
  (c) => hairFill('M60 112 C60 82 88 68 120 68 C152 68 180 82 180 112 C174 100 164 94 152 96 C152 84 88 84 88 96 C76 94 66 100 60 112 Z', c) + `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M66 96 L52 46 L88 84 Z"/><path d="M92 84 L84 34 L114 76 Z"/><path d="M118 74 L120 24 L140 74 Z"/><path d="M148 78 L166 36 L156 84 Z"/><path d="M174 96 L192 50 L164 84 Z"/></g>`,
  // wispy comb-over on a balding head
  (c) => cloud(c, [[58, 102, 15], [182, 102, 15]]) + fly(c, ['M64 92 C90 74 150 74 176 92', 'M66 100 C92 84 148 84 174 100', 'M70 86 C96 72 144 72 170 86']),
  // mad frizz, center parted
  (c) => cloud(c, [[74, 72, 19], [104, 58, 20], [136, 58, 20], [166, 72, 19], [60, 96, 16], [180, 96, 16]]) + `<path d="M120 50 v46" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/>` + fly(c, ['M74 54 q-4 -16 2 -24', 'M166 54 q4 -16 -2 -24', 'M104 42 q-2 -14 4 -20', 'M136 42 q2 -14 -4 -20']),
  // short, tidy and neat
  (c) => hairFill('M60 108 C60 74 88 54 120 54 C152 54 180 74 180 108 C176 96 168 90 156 92 C156 80 84 80 84 92 C72 90 64 96 60 108 Z', c),
];


// HAT — hooded robe cowl (the hat rule: a single wide silhouette covering the
// whole dome). Drawn as an even-odd frame so the face shows through the opening;
// a hood hides the hair. Several none entries let the wild hair show instead.
const HAT = [
  () => '',
  () => '',
  () => '',
  // rounded monk cowl
  (c) => `<path fill-rule="evenodd" d="M120 22 C172 22 208 62 208 122 C206 168 200 206 198 240 L42 240 C40 206 34 168 32 122 C32 62 68 22 120 22 Z M120 60 C158 60 176 94 176 130 C176 176 152 200 120 200 C88 200 64 176 64 130 C64 94 82 60 120 60 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // pointed wizard cowl
  (c) => `<path fill-rule="evenodd" d="M120 14 C138 22 176 40 196 92 C206 118 204 190 196 240 L44 240 C36 190 34 118 44 92 C64 40 102 22 120 14 Z M120 60 C158 60 176 94 176 130 C176 176 152 200 120 200 C88 200 64 176 64 130 C64 94 82 60 120 60 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // cowl with a shoulder mantle
  (c) => `<path fill-rule="evenodd" d="M120 22 C172 22 208 62 208 122 C206 168 200 206 198 240 L42 240 C40 206 34 168 32 122 C32 62 68 22 120 22 Z M120 60 C158 60 176 94 176 130 C176 176 152 200 120 200 C88 200 64 176 64 130 C64 94 82 60 120 60 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 208 C152 208 178 218 184 240 L56 240 C62 218 88 208 120 208 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // deep cowl, face set back
  (c) => `<path fill-rule="evenodd" d="M120 20 C174 20 210 60 210 122 C208 170 200 208 198 240 L42 240 C40 208 32 170 30 122 C30 60 66 20 120 20 Z M120 66 C154 66 172 96 172 130 C172 172 150 196 120 196 C90 196 68 172 68 130 C68 96 86 66 120 66 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 66 C154 66 172 96 172 118 C160 108 80 108 68 118 C68 96 86 66 120 66 Z" fill="#000000" opacity="0.16"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // worried, uneven
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // angled, scheming
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised / eureka
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick, singed and bushy
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade set (hearts, dizzy, crying, wink, squint, surprised,
// closed, side-glance) + a hypnotised alchemy swirl (theme).
const EYES = [
  () => eyeO(98) + eyeO(142),
  () => heart(98, 126) + heart(142, 126),
  () => xeye(98, 126) + xeye(142, 126),
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // hypnotised alchemy swirl — stared into the transmutation circle too long
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M98 126 q4 -4 4 0 q0 6 -6 6 q-8 0 -8 -8 q0 -10 10 -10" fill="none" stroke="${S}" stroke-width="2.5"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M142 126 q4 -4 4 0 q0 6 -6 6 q-8 0 -8 -8 q0 -10 10 -10" fill="none" stroke="${S}" stroke-width="2.5"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — full avataaars-grade set. Takes (skin) for the puffed-cheek eating
// variant; the rest ignore it. Index 5 is vomit (drank the wrong potion!),
// index 6 is scream.
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big toothy grin — eureka!
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  // open laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace — wide teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — drank the wrong potion! green stream + drips over the chin (index 5)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`
    + `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#8fd14a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`
    + `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#6fb83a"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#6fb83a"/>`
    + `<circle cx="107" cy="205" r="3" fill="#8fd14a" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#8fd14a" stroke="${S}" stroke-width="2"/>`,
  // scream (index 6)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // eating / chewing — puffed cheeks (takes skin) (index 7)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // muttering an incantation (theme) — small open oval with breath marks
  () => `<ellipse cx="120" cy="167" rx="7" ry="9" fill="#7a2233" stroke="${S}" stroke-width="3.5"/><path d="M150 160 q6 0 6 6 M150 174 q8 0 8 -6" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round" opacity="0.55"/>`,
];

// BEARD — frazzled and singed, optional (color from the hair, natural-mapped).
const BEARD = [
  () => '',
  () => '',
  () => '',
  // frazzled forked beard, singed dark tips
  (c) => `<path d="M74 150 C80 196 100 214 120 214 C140 214 160 196 166 150 C160 176 150 184 138 188 L142 206 L130 190 L124 210 L118 192 L110 208 L106 188 C94 184 80 176 74 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g stroke="#2a1a12" stroke-width="3" stroke-linecap="round" opacity="0.7"><path d="M130 192 v6 M118 194 v6 M141 190 v5"/></g>`,
  // long singed beard
  (c) => `<path d="M72 148 C78 200 100 222 120 222 C140 222 162 200 168 148 C162 174 150 182 138 186 C138 172 102 172 102 186 C90 182 78 174 72 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M110 214 q10 4 20 0" stroke="#2a1a12" stroke-width="3" fill="none" opacity="0.6"/>`,
  // wild mustache
  (c) => `<path d="M120 158 C106 150 90 152 86 163 C99 169 111 162 120 159 C129 162 141 169 154 163 C150 152 134 150 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // pointed goatee
  (c) => `<path d="M108 172 q12 6 24 0 q4 20 -12 34 q-16 -14 -12 -34 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

// GOGGLES — brass alchemist goggles. Indices in OVER cover the eyes and replace
// the eye render; the rest sit up on the forehead or are see-through.
const GOGGLES = [
  () => '',
  () => '',
  // brass round goggles over the eyes (index 2)
  () => `<g stroke="${S}" stroke-width="4"><circle cx="98" cy="126" r="18" fill="#b9863a"/><circle cx="98" cy="126" r="12" fill="#bfe3ea"/><circle cx="142" cy="126" r="18" fill="#b9863a"/><circle cx="142" cy="126" r="12" fill="#bfe3ea"/></g><path d="M116 126 h8" stroke="${S}" stroke-width="4"/><path d="M60 118 q60 -12 120 0" fill="none" stroke="#6b4e2e" stroke-width="6"/><circle cx="93" cy="121" r="3.5" fill="#fff" opacity="0.8"/><circle cx="137" cy="121" r="3.5" fill="#fff" opacity="0.8"/>`,
  // brass round goggles pushed up on the forehead (index 3)
  () => `<g stroke="${S}" stroke-width="4"><circle cx="98" cy="92" r="14" fill="#b9863a"/><circle cx="98" cy="92" r="9" fill="#bfe3ea"/><circle cx="142" cy="92" r="14" fill="#b9863a"/><circle cx="142" cy="92" r="9" fill="#bfe3ea"/></g><path d="M112 93 h16" stroke="${S}" stroke-width="4"/><path d="M60 96 q60 -14 120 0" fill="none" stroke="#6b4e2e" stroke-width="6"/>`,
  // square brass goggles over the eyes (index 4)
  () => `<g stroke="${S}" stroke-width="4"><rect x="80" y="112" width="36" height="28" rx="7" fill="#b9863a"/><rect x="82" y="116" width="32" height="20" rx="4" fill="#bfe3ea"/><rect x="124" y="112" width="36" height="28" rx="7" fill="#b9863a"/><rect x="126" y="116" width="32" height="20" rx="4" fill="#bfe3ea"/></g><path d="M116 126 h8" stroke="${S}" stroke-width="4"/><path d="M60 118 q60 -12 120 0" fill="none" stroke="#6b4e2e" stroke-width="6"/>`,
  // jeweller's brass monocle over one eye (index 5, eye shows through)
  () => `<circle cx="142" cy="126" r="16" fill="#bfe3ea" opacity="0.18"/><circle cx="142" cy="126" r="16" fill="none" stroke="#b9863a" stroke-width="4"/><path d="M150 140 q6 10 -2 18" fill="none" stroke="${S}" stroke-width="2"/><circle cx="146" cy="160" r="2" fill="#b9863a"/>`,
];
const OVER = new Set([2, 4]);

// COLLAR — robe / apron with alchemical stains (drawn behind the head).
const shoulders = (c) => `<path d="M50 240 L54 206 C84 224 156 224 186 206 L190 240 Z" fill="${c}"/>`;
const COLLAR = [
  // plain robe
  (c) => gw(shoulders(c)),
  // robe with an apron bib splashed with potion stains
  (c) => gw(shoulders(c) + `<path d="M96 240 L96 214 Q120 224 144 214 L144 240 Z" fill="#d8c8a8"/>`)
    + `<g opacity="0.7"><circle cx="112" cy="226" r="4" fill="#6f9f3a"/><circle cx="130" cy="232" r="3.4" fill="#8e5fd0"/><path d="M120 218 q-3 8 0 14" stroke="#d0503f" stroke-width="2.5" fill="none"/></g>`,
  // robe with a crossed sash
  (c) => gw(shoulders(c)) + `<path d="M58 210 L182 240 L164 240 L54 220 Z" fill="#8a6d2f" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // hooded mantle drape over the shoulders
  (c) => gw(shoulders(c) + `<path d="M40 240 C56 214 86 202 120 202 C154 202 184 214 200 240 Z" fill="${c}"/>`) + `<path d="M120 202 v38" stroke="${S}" stroke-width="2.5" opacity="0.5"/>`,
  // robe with a laced neckline
  (c) => gw(shoulders(c)) + `<path d="M108 210 L132 210 M110 218 L130 218 M112 226 L128 226" stroke="#d8c8a8" stroke-width="2.5"/><path d="M120 206 L120 236" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
];

// POTION — a bubbling bottle by the right shoulder (liquid color passed in).
const POTION = [
  () => '',
  () => '',
  // round-bottom florence flask, bubbling
  (l) => `<g transform="translate(178 200)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-4 -16 L-4 -3 A15 15 0 1 0 4 -3 L4 -16 Z" fill="${l}"/><rect x="-6" y="-20" width="12" height="6" rx="2" fill="#b9863a"/><path d="M-11 4 A13 13 0 0 1 -6 -6" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.5"/></g><g fill="${l}" opacity="0.85"><circle cx="176" cy="182" r="2.6"/><circle cx="182" cy="176" r="2"/><circle cx="174" cy="172" r="1.6"/></g>`,
  // conical Erlenmeyer flask
  (l) => `<g transform="translate(168 198)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M4 2 L4 12 L-10 42 Q-10 46 -6 46 L22 46 Q26 46 26 42 L12 12 L12 2 Z" fill="#e4eef2"/><path d="M-7 36 L23 36 L14 22 L2 22 Z" fill="${l}"/><rect x="2" y="-2" width="12" height="5" rx="1.5" fill="#b9863a"/></g><circle cx="176" cy="228" r="1.6" fill="#fff" opacity="0.6"/><circle cx="182" cy="232" r="1.3" fill="#fff" opacity="0.6"/>`,
  // corked potion bottle
  (l) => `<g transform="translate(178 202)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-9 -8 L-9 -14 Q-9 -16 -7 -16 L7 -16 Q9 -16 9 -14 L9 -8 Q16 0 16 16 Q16 40 0 40 Q-16 40 -16 16 Q-16 0 -9 -8 Z" fill="#e4eef2"/><path d="M-14 16 Q-14 36 0 36 Q14 36 14 16 Q14 8 8 2 L-8 2 Q-14 8 -14 16 Z" fill="${l}"/><rect x="-6" y="-23" width="12" height="9" rx="2" fill="#8a5a2a"/></g>`,
];

// ACCESSORY — a prop by the left shoulder (philosopher's stone, scroll, mortar,
// smoke). Fixed colors.
const ACCESSORY = [
  () => '',
  () => '',
  // philosopher's stone — a glowing red gem
  () => `<g transform="translate(52 204)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><circle cx="0" cy="0" r="16" fill="#e01020" opacity="0.16" stroke="none"/><path d="M0 -12 L11 -4 L7 10 L-7 10 L-11 -4 Z" fill="#d0303a"/><path d="M0 -12 L0 10 M-11 -4 L11 -4 M0 -12 L-7 10 M0 -12 L7 10" stroke="#ffffff" stroke-width="1" opacity="0.5" fill="none"/><circle cx="-4" cy="-3" r="2" fill="#fff" opacity="0.7" stroke="none"/></g>`,
  // scroll of formulae
  () => `<g transform="translate(46 198)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-14" y="-2" width="28" height="34" rx="2" fill="#e8d8b0"/><ellipse cx="-14" cy="15" rx="4" ry="17" fill="#dcc79a"/><ellipse cx="14" cy="15" rx="4" ry="17" fill="#dcc79a"/><g stroke="${S}" stroke-width="1.4" opacity="0.5"><path d="M-8 6 h16 M-8 12 h16 M-8 18 h12 M-8 24 h14"/></g></g>`,
  // mortar & pestle
  () => `<g transform="translate(50 210)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-16 0 Q-16 16 0 16 Q16 16 16 0 Z" fill="#b0a89a"/><ellipse cx="0" cy="0" rx="16" ry="5" fill="#cfc7ba"/><g transform="rotate(18 9 -10)"><rect x="6" y="-22" width="6" height="24" rx="3" fill="#a86e3c"/></g></g>`,
  // a puff of transmutation smoke with sparks
  () => `<g transform="translate(50 198)" fill="#c9c2d6" opacity="0.7" stroke="${S}" stroke-width="2"><circle cx="0" cy="8" r="10"/><circle cx="-10" cy="2" r="7"/><circle cx="8" cy="-2" r="8"/><circle cx="-2" cy="-8" r="6"/></g><g fill="#e0a020"><circle cx="54" cy="198" r="1.6"/><circle cx="44" cy="204" r="1.3"/></g>`,
];

// SYMBOL — an arcane glyph floating near the head (top corner).
const SYMBOL = [
  () => '',
  () => '',
  // transmutation circle
  () => `<g transform="translate(196 50)" fill="none" stroke="#c9a24a" stroke-width="2.5"><circle r="16"/><circle r="11"/><path d="M0 -12 L10.4 6 L-10.4 6 Z"/></g>`,
  // pentagram
  () => `<g transform="translate(196 50)" fill="none" stroke="#b58fd0" stroke-width="2.5"><circle r="15"/><path d="M0 -14 L4.1 4.5 L-11.9 -4.3 L11.9 -4.3 L-4.1 4.5 Z"/></g>`,
  // a trio of glowing runes
  () => `<g transform="translate(198 48)" stroke="#c9a24a" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M-12 -8 v18 M-12 -6 l7 6 M-3 -8 v18 M-3 1 l7 -7 M-3 1 l7 7 M8 -8 v18 M8 -8 l6 4"/></g>`,
  // a mercury sigil
  () => `<g transform="translate(196 52)" fill="none" stroke="#9ad0c0" stroke-width="2.5"><circle cx="0" cy="0" r="6"/><path d="M-5 -6 a6 6 0 0 1 10 0"/><path d="M0 6 v10 M-5 12 h10"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, robeColor: ROBEC, potionColor: POTIONC, hat: HAT, hair: HAIR, beard: BEARD, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, goggles: GOGGLES, collar: COLLAR, potion: POTION, accessory: ACCESSORY, symbol: SYMBOL };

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
  const potionc = p('potionColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // A hood hides the hair; goggles worn over the eyes suppress the eye render.
  const hatFrag = p('hat')(robec);
  const gi = idx(seed, 'goggles', GOGGLES.length);
  const coversEyes = OVER.has(gi);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(robec),
    p('beard')(beardColor(hairc)),
    p('brows')(),
    coversEyes ? '' : p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    GOGGLES[gi](),
    p('potion')(potionc),
    p('accessory')(),
    p('symbol')(),
  ];
  return svgDoc(options.size, layers);
}
