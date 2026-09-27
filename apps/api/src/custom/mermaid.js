/*!
 * "mermaid" — seed-composed 2D avatar style. Aquatic mermaids:
 * signature long flowing sea-colored waves, shell & pearl headpieces,
 * pointed ears, big shimmery eyes. All parts authored on one template
 * (viewBox 0 0 240 240, face at cx=120) so every combination fits.
 * Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('mermaid');
const S = '#2b3a4a';   // deep sea-blue outline (soft, not harsh black)
const W = 4;
const DARK = '#22303c'; // pupils / deep accents
const PEARL = '#fbf6ec';
const SHELLC = '#ff9e86';
const GOLDC = '#f2c66a';
const SEAWEED = '#3f9b6a';
const STARC = '#ff9a5a';

// Human tones PLUS a few sea-tinted (teal / sea-blue / lavender / pearl / aqua).
const SKIN = ['#ffe0c4', '#f6cea6', '#e3ab7f', '#c68642', '#9c6640', '#6b4526', '#bfe7dd', '#c7dcf2', '#e4d6f0', '#f3e9e6', '#cdeaef'];
// Sea hair: teal, aqua, seafoam, coral, ocean blue, violet, pearl blonde, magenta, sea green, cornflower, light violet.
const HAIRC = ['#1ea3a3', '#4ecfd6', '#7fd6a8', '#ff8b94', '#2a5ca8', '#9b6fd4', '#ece0c8', '#d94fa0', '#38b0a0', '#5b8fd6', '#c9a0e8'];
const IRIS = ['#3fb0c8', '#6f7fd8', '#9b6fd4', '#2a8fb0', '#57c4b0', '#c05fa8'];
const BG = ['#d6f5ef', '#c3ebe6', '#b3e0ec', '#a7d8ef', '#cfe6f7', '#dcdcf5', '#e7dbf2', '#ffe0e0', '#ffd9d0', '#d9f0e0', '#c9ecdd', '#bfe3d6', '#e0f4f0'];

// Pointed mermaid ears (cx ~55 & 185, tips angled up-and-out).
const ears = (skin) =>
  `<path d="M70 138 L44 110 C39 124 43 142 56 150 C63 153 69 149 71 141 Z" fill="${skin}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M170 138 L196 110 C201 124 197 142 184 150 C177 153 171 149 169 141 Z" fill="${skin}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M100 190 L100 206 C64 212 42 230 38 240 L202 240 C198 230 176 212 140 206 L140 190 Z" fill="${skin}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

// SIGNATURE: long flowing waves. Back + front are indexed by the SAME 'hair'
// pick so each style's crown and its trailing waves always match.
const HAIR_BACK = [
  // 0 loose waves — scalloped hem across the shoulders
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M46 118 C34 152 34 190 46 216 C52 208 58 208 64 216 C72 206 80 206 86 218 C98 210 108 212 120 212 C132 212 142 210 154 218 C160 206 168 206 176 216 C182 208 188 208 194 216 C206 190 206 152 194 118 C194 94 176 76 154 80 C154 60 86 60 86 80 C64 76 46 94 46 118 Z"/></g>`,
  // 1 high volume — wider, fuller
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M40 116 C22 150 24 194 40 220 C48 210 56 210 64 220 C74 208 84 210 94 220 C106 212 116 214 120 214 C124 214 134 212 146 220 C156 210 166 208 176 220 C184 210 192 210 200 220 C216 194 218 150 200 116 C202 88 180 66 150 72 C150 52 90 52 90 72 C60 66 38 88 40 116 Z"/></g>`,
  // 2 twin waves — two big side sweeps with a gap
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M46 118 C34 150 36 196 54 220 C64 206 72 200 80 206 C86 196 88 168 82 150 C64 150 50 134 48 118 Z"/><path d="M194 118 C206 150 204 196 186 220 C176 206 168 200 160 206 C154 196 152 168 158 150 C176 150 190 134 192 118 Z"/><path d="M50 116 C50 66 84 44 120 44 C156 44 190 66 190 116 C190 96 172 80 150 84 C150 64 90 64 90 84 C68 80 50 96 50 116 Z"/></g>`,
  // 3 side-swept — short left lock, long right sweep
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M52 116 C48 90 40 140 48 176 C52 194 60 202 68 206 C64 180 66 150 74 132 C64 128 56 122 52 116 Z"/><path d="M188 116 C210 150 214 200 196 224 C186 212 176 208 166 214 C176 190 178 152 172 132 C182 128 186 122 188 116 Z"/><path d="M50 118 C50 66 84 42 120 42 C158 42 192 66 192 118 C192 96 172 80 150 84 C150 62 88 64 84 86 C64 82 50 98 50 118 Z"/></g>`,
  // 4 braided — a shell-less side braid (stacked segments) on the left
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M50 116 C50 66 84 42 120 42 C158 42 192 66 192 116 C192 96 172 80 150 84 C150 62 90 62 86 84 C66 80 50 96 50 116 Z"/><path d="M188 116 C200 150 198 186 186 210 C180 198 172 196 166 202 C172 180 174 150 168 130 Z"/><ellipse cx="58" cy="140" rx="16" ry="15"/><ellipse cx="56" cy="164" rx="15" ry="14"/><ellipse cx="56" cy="186" rx="13" ry="13"/><ellipse cx="57" cy="205" rx="11" ry="11"/></g><path d="M46 140 h24 M44 164 h24 M45 186 h22" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
  // 5 long straight with a gentle wave at the hem
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M48 118 C42 150 44 196 50 224 C58 218 66 218 74 224 C74 190 74 150 74 130 C64 128 54 124 48 118 Z"/><path d="M192 118 C198 150 196 196 190 224 C182 218 174 218 166 224 C166 190 166 150 166 130 C176 128 186 124 192 118 Z"/><path d="M50 120 C50 68 84 44 120 44 C156 44 190 68 190 120 C190 98 172 82 150 86 C150 64 90 64 90 86 C68 82 50 98 50 120 Z"/></g>`,
  // 6 wavy layered — two-tier scalloped hem
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M46 116 C34 150 34 188 46 214 C54 204 62 206 70 214 C80 202 90 204 100 214 C110 204 118 206 120 210 C122 206 130 204 140 214 C150 204 160 202 170 214 C178 206 186 204 194 214 C206 188 206 150 194 116 C194 94 176 78 154 82 C154 62 86 62 86 82 C64 78 46 94 46 116 Z"/><path d="M62 150 C70 172 82 176 92 168 M148 168 C158 176 170 172 178 150" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/></g>`,
  // 7 voluminous curls — a row of curls at the hem
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M44 116 C32 150 34 186 46 206 C40 214 44 220 52 220 C52 210 60 206 66 210 C70 200 68 186 74 176 C64 160 52 140 44 116 Z"/><path d="M196 116 C208 150 206 186 194 206 C200 214 196 220 188 220 C188 210 180 206 174 210 C170 200 172 186 166 176 C176 160 188 140 196 116 Z"/><path d="M50 116 C50 66 84 44 120 44 C156 44 190 66 190 116 C190 96 172 80 150 84 C150 64 90 64 90 84 C68 80 50 96 50 116 Z"/><g><circle cx="58" cy="196" r="12"/><circle cx="74" cy="210" r="11"/><circle cx="182" cy="196" r="12"/><circle cx="166" cy="210" r="11"/></g></g>`,
];

const HAIR_FRONT = [
  // 0 center-part soft waves
  (c) => `<path d="M50 120 C50 66 84 42 120 42 C156 42 190 66 190 120 C190 98 172 82 150 86 C150 64 120 60 120 60 C120 60 90 64 90 86 C68 82 50 98 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 60 C112 76 104 84 92 88 M120 60 C128 76 136 84 148 88" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/>`,
  // 1 full rounded fringe
  (c) => `<path d="M50 116 C50 64 84 40 120 40 C156 40 190 64 190 116 C190 116 180 118 172 110 C170 118 158 120 154 110 C152 118 140 120 136 110 C134 118 122 120 118 110 C116 118 104 120 100 110 C98 118 86 120 82 110 C78 118 60 118 50 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // 2 side-swept bang
  (c) => `<path d="M50 118 C50 64 84 40 120 40 C156 40 190 64 190 118 C190 100 174 84 152 88 C158 74 150 66 138 72 C150 84 120 92 96 92 C104 82 92 74 84 84 C74 78 50 96 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // 3 curtain bangs
  (c) => `<path d="M50 118 C50 64 84 40 120 40 C156 40 190 64 190 118 C190 98 172 84 152 88 C150 100 140 108 128 110 C138 96 134 78 120 74 C106 78 102 96 112 110 C100 108 90 100 88 88 C68 84 50 98 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // 4 slick crown with a shimmer strand
  (c) => `<path d="M52 118 C52 66 84 42 120 42 C156 42 188 66 188 118 C188 96 170 80 150 84 C150 64 90 64 90 84 C70 80 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M78 60 C98 50 140 50 162 62" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.3"/>`,
  // 5 widow's-peak crown
  (c) => `<path d="M52 118 C52 66 84 42 120 42 C156 42 188 66 188 118 C188 96 170 80 150 84 C150 66 138 62 120 84 C102 62 90 66 90 84 C70 80 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // 6 scalloped (pointed) bangs
  (c) => `<path d="M50 116 C50 64 84 40 120 40 C156 40 190 64 190 116 C184 106 178 104 172 112 C166 100 160 100 154 112 C148 100 142 100 136 112 C130 100 124 100 120 112 C116 100 110 100 104 112 C98 100 92 100 86 112 C80 104 74 106 68 112 C62 104 56 106 50 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // 7 half-up little knot on top + crown
  (c) => `<path d="M52 118 C52 66 84 42 120 42 C156 42 188 66 188 118 C188 96 170 80 150 84 C150 64 90 64 90 84 C70 80 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="34" r="13" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M108 30 C112 22 128 22 132 30" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
];

// Big, bright, shimmery eyes. Both eyes share one inner() drawn at cx 98 & 142.
const eyePair = (inner) => `<g>${[98, 142].map((x, i) => inner(x, i === 0 ? -1 : 1)).join('')}</g>`;
const EYES = [
  // 0 big round shimmer + long outer lashes
  (ec) => eyePair((x, d) => `<ellipse cx="${x}" cy="126" rx="13" ry="16" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="${x}" cy="128" r="10" fill="${ec}"/><circle cx="${x}" cy="128" r="5" fill="${DARK}"/><circle cx="${x - 4}" cy="122" r="3.5" fill="#fff"/><circle cx="${x + 3}" cy="132" r="1.8" fill="#fff"/><path d="M${x - 13} 118 Q${x} 108 ${x + 13} 118" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M${x + d * 12} 116 l${d * 6} -4" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M${x + d * 13} 121 l${d * 7} -1" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`),
  // 1 almond with winged lashes
  (ec) => eyePair((x, d) => `<path d="M${x - 13} 126 Q${x} 114 ${x + 13} 126 Q${x} 134 ${x - 13} 126 Z" fill="#fff" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${x}" cy="125" r="8" fill="${ec}"/><circle cx="${x}" cy="125" r="4" fill="${DARK}"/><circle cx="${x - 3}" cy="121" r="2.4" fill="#fff"/><path d="M${x + d * 13} 126 l${d * 8} -5 M${x + d * 12} 122 l${d * 8} -3" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`),
  // 2 wide with a star sparkle
  (ec) => eyePair((x, d) => `<circle cx="${x}" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="${x}" cy="126" r="10.5" fill="${ec}"/><circle cx="${x}" cy="126" r="5" fill="${DARK}"/><path d="M${x - 4} 121 l1.4 3.6 l3.8 0.3 l-3 2.5 l1 3.7 l-3.2 -2 l-3.2 2 l1 -3.7 l-3 -2.5 l3.8 -0.3 Z" fill="#fff"/><path d="M${x - 14} 116 Q${x} 106 ${x + 14} 116" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`),
  // 3 dreamy half-lidded
  (ec) => eyePair((x, d) => `<path d="M${x - 13} 124 Q${x} 118 ${x + 13} 124" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M${x - 12} 126 Q${x} 140 ${x + 12} 126 Z" fill="#fff" stroke="${S}" stroke-width="2"/><circle cx="${x}" cy="128" r="7" fill="${ec}"/><circle cx="${x}" cy="128" r="3.5" fill="${DARK}"/><circle cx="${x - 3}" cy="125" r="2" fill="#fff"/>`),
  // 4 happy closed ^_^ with lashes
  (ec) => eyePair((x, d) => `<path d="M${x - 12} 130 Q${x} 118 ${x + 12} 130" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M${x + d * 12} 128 l${d * 7} -4 M${x + d * 11} 124 l${d * 7} -3" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`),
  // 5 sultry cat-eye with winged liner
  (ec) => eyePair((x, d) => { const ox = x + d * 12; const ix = x - d * 12; return `<ellipse cx="${x}" cy="127" rx="11" ry="9" fill="#fff" stroke="${S}" stroke-width="2"/><circle cx="${x}" cy="127" r="6.5" fill="${ec}"/><circle cx="${x}" cy="127" r="3" fill="${DARK}"/><circle cx="${x - 3}" cy="124" r="2" fill="#fff"/><path d="M${ix} 122 Q${x} 114 ${ox} 120 l${d * 6} -3" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`; }),
  // 6 big dewy
  (ec) => eyePair((x, d) => `<ellipse cx="${x}" cy="126" rx="12" ry="15" fill="#fff" stroke="${S}" stroke-width="2.5"/><ellipse cx="${x}" cy="127" rx="9" ry="11" fill="${ec}"/><circle cx="${x}" cy="128" r="4.5" fill="${DARK}"/><ellipse cx="${x - 4}" cy="121" rx="3" ry="4" fill="#fff"/><circle cx="${x + 4}" cy="132" r="2" fill="#fff"/>`),
  // 7 playful wink (left closed)
  (ec) => `<path d="M86 126 Q98 116 110 126" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M86 122 l-6 -4 M88 118 l-5 -3" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="142" cy="126" rx="13" ry="16" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="142" cy="128" r="10" fill="${ec}"/><circle cx="142" cy="128" r="5" fill="${DARK}"/><circle cx="138" cy="122" r="3.5" fill="#fff"/><path d="M155 116 l6 -4 M156 121 l7 -1" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// Soft arched brows.
const BROWS = [
  () => `<path d="M86 106 q12 -8 24 -2" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 104 q12 -6 24 2" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M87 105 q11 -5 23 -3" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 102 q12 -2 23 3" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M86 104 q12 5 24 1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 105 q12 -4 24 -1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M86 102 q12 -9 24 -1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 101 q12 -8 24 1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M88 106 q10 -4 20 -2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M132 106 q10 -3 20 2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M86 105 h22" stroke="${S}" stroke-width="3.5" stroke-linecap="round" opacity="0.9"/><path d="M132 105 h22" stroke="${S}" stroke-width="3.5" stroke-linecap="round" opacity="0.9"/>`,
];

// Small cute noses.
const NOSE = [
  () => '',
  () => `<circle cx="120" cy="144" r="2.6" fill="${S}"/>`,
  () => `<path d="M120 136 q-4 8 -1 11 q2 2 4 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  () => `<path d="M115 145 L120 135 L125 145 Z" fill="none" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  () => `<circle cx="115" cy="143" r="1.8" fill="${S}"/><circle cx="125" cy="143" r="1.8" fill="${S}"/>`,
  () => `<path d="M118 134 q-5 9 -2 12 q3 2 7 1" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// Gentle smiles, glossy lips, soft 'o', playful.
const MOUTH = [
  () => `<path d="M106 164 Q120 176 134 164" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M108 163 Q120 176 132 163 Q120 170 108 163 Z" fill="#e06a8a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M112 165 q8 4 16 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity="0.5"/>`,
  () => `<ellipse cx="120" cy="167" rx="6" ry="7.5" fill="#d76a86" stroke="${S}" stroke-width="3"/><ellipse cx="118" cy="165" rx="2" ry="2.5" fill="#fff" opacity="0.5"/>`,
  () => `<path d="M108 165 q12 5 24 -2" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M104 163 Q120 180 136 163 Z" fill="#fff" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M104 163 h32" stroke="${S}" stroke-width="3"/>`,
  () => `<path d="M110 163 q10 8 20 0 q-10 12 -20 0 Z" fill="#e06a8a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M108 164 q6 7 12 0 q6 7 12 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  () => `<path d="M110 166 Q120 172 130 166" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="120" cy="171" rx="6" ry="5" fill="#e88aa0" stroke="${S}" stroke-width="2"/>`,
];

// Head accessory: shell / pearl crown, seaweed circlet, starfish, coral tiara.
const HEADPIECE = [
  () => '',
  () => '',
  // 2 pearl strand across the forehead
  () => `<g>${[64, 78, 92, 106, 120, 134, 148, 162, 176].map((x) => `<circle cx="${x}" cy="${96 - Math.round(Math.abs(120 - x) / 6)}" r="4" fill="${PEARL}" stroke="${S}" stroke-width="1.5"/>`).join('')}</g>`,
  // 3 scallop-shell crown with pearls
  () => `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M102 74 C102 52 138 52 138 74 Z" fill="${SHELLC}"/><path d="M120 54 L120 74 M110 56 L113 74 M130 56 L127 74" fill="none" stroke="${S}" stroke-width="1.5"/><circle cx="120" cy="50" r="4" fill="${PEARL}"/><circle cx="98" cy="84" r="3.5" fill="${PEARL}"/><circle cx="142" cy="84" r="3.5" fill="${PEARL}"/></g>`,
  // 4 seaweed circlet
  () => `<path d="M56 92 C70 78 76 96 90 84 C100 74 104 92 118 82 C130 74 136 92 150 82 C162 74 168 92 184 84" fill="none" stroke="${SEAWEED}" stroke-width="5" stroke-linecap="round"/>`,
  // 5 starfish tuck (one side)
  () => `<g transform="translate(158 78)" fill="${STARC}" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M0 -12 L3.5 -3 L13 -3 L5.5 3 L8 12 L0 6 L-8 12 L-5.5 3 L-13 -3 L-3.5 -3 Z"/><circle cx="0" cy="0" r="2.5" fill="${PEARL}"/></g>`,
  // 6 coral tiara (gold branching)
  () => `<g stroke="${GOLDC}" stroke-width="4" stroke-linecap="round" fill="none"><path d="M90 88 Q92 74 88 66 M92 78 Q98 74 100 68 M120 90 Q120 70 120 58 M120 72 Q112 66 108 60 M120 72 Q128 66 132 60 M150 88 Q148 74 152 66 M148 78 Q142 74 140 68"/></g><circle cx="120" cy="56" r="4" fill="${GOLDC}" stroke="${S}" stroke-width="1.5"/><circle cx="88" cy="64" r="3" fill="${GOLDC}"/><circle cx="152" cy="64" r="3" fill="${GOLDC}"/>`,
  // 7 pearl + shell tiara
  () => `<g stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M70 92 C90 82 150 82 170 92" fill="none" stroke="${GOLDC}" stroke-width="4"/><path d="M108 74 C108 60 132 60 132 74 Z" fill="${SHELLC}"/><circle cx="120" cy="60" r="5" fill="${PEARL}"/><circle cx="92" cy="86" r="3.5" fill="${PEARL}"/><circle cx="148" cy="86" r="3.5" fill="${PEARL}"/><circle cx="78" cy="90" r="2.5" fill="${PEARL}"/><circle cx="162" cy="90" r="2.5" fill="${PEARL}"/></g>`,
];

// Scale-shimmer accent on the cheek/temple (subtle, optional).
const SCALES = [
  () => '',
  () => '',
  () => `<g fill="none" stroke="#4fd0d8" stroke-width="1.6" opacity="0.55">${[[150, 150], [158, 150], [154, 158], [162, 158], [146, 158]].map(([x, y]) => `<path d="M${x - 5} ${y} q5 -6 10 0"/>`).join('')}</g>`,
  () => `<g fill="#7fe0e0" opacity="0.5">${[[86, 150], [94, 150], [90, 158], [82, 158], [98, 158]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4"/>`).join('')}</g>`,
];

// Ear jewellery: pearl studs, seashell dangle, pearl drops.
const EARRING = [
  () => '',
  () => `<circle cx="55" cy="150" r="4" fill="${PEARL}" stroke="${S}" stroke-width="1.5"/><circle cx="185" cy="150" r="4" fill="${PEARL}" stroke="${S}" stroke-width="1.5"/>`,
  () => `<g stroke="${S}" stroke-width="1.5"><line x1="55" y1="150" x2="55" y2="158" stroke="${GOLDC}"/><path d="M49 158 C49 168 61 168 61 158 C57 164 51 164 49 158 Z" fill="${SHELLC}"/><line x1="185" y1="150" x2="185" y2="158" stroke="${GOLDC}"/><path d="M179 158 C179 168 191 168 191 158 C187 164 181 164 179 158 Z" fill="${SHELLC}"/></g>`,
  () => `<g><circle cx="55" cy="150" r="2.5" fill="${GOLDC}"/><circle cx="55" cy="160" r="4" fill="${PEARL}" stroke="${S}" stroke-width="1.5"/><circle cx="185" cy="150" r="2.5" fill="${GOLDC}"/><circle cx="185" cy="160" r="4" fill="${PEARL}" stroke="${S}" stroke-width="1.5"/></g>`,
  () => `<g fill="${PEARL}" stroke="${S}" stroke-width="1.5"><circle cx="55" cy="150" r="3"/><circle cx="55" cy="159" r="3.4"/><circle cx="185" cy="150" r="3"/><circle cx="185" cy="159" r="3.4"/></g>`,
];

// Floating bubbles at the sides (behind the head).
const BUBBLES = [
  () => '',
  () => '',
  () => `<g fill="#ffffff" opacity="0.5" stroke="#bfe3e0" stroke-width="1.5">${[[30, 90, 7], [24, 120, 5], [34, 150, 9], [208, 100, 6], [214, 132, 8], [204, 164, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`,
  () => `<g fill="#eaffff" opacity="0.55" stroke="#bfe3e0" stroke-width="1.5">${[[28, 80, 6], [20, 110, 4], [210, 90, 7], [218, 120, 5], [206, 150, 9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x - r / 3}" cy="${y - r / 3}" r="${Math.max(1, Math.round(r / 4))}" fill="#fff" stroke="none"/>`).join('')}</g>`,
];

// Cheek freckles / scales.
const FRECKLES = [
  () => '',
  () => '',
  () => `<g fill="#c98a6a" opacity="0.5">${[[100, 150], [108, 153], [92, 153], [140, 150], [132, 153], [148, 153]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8"/>`).join('')}</g>`,
];

// A dewdrop / sparkle accent.
const DEWDROP = [
  () => '',
  () => `<path d="M150 138 C147 143 147 147 150 148 C153 147 153 143 150 138 Z" fill="#bfeff5" stroke="#7fcfd8" stroke-width="1.2"/><circle cx="149" cy="144" r="1.2" fill="#fff"/>`,
  () => `<g fill="#fff" stroke="#bfe3e0" stroke-width="1"><path d="M70 120 l1.6 4 l4 1.6 l-4 1.6 l-1.6 4 l-1.6 -4 l-4 -1.6 l4 -1.6 Z"/><path d="M172 110 l1.2 3 l3 1.2 l-3 1.2 l-1.2 3 l-1.2 -3 l-3 -1.2 l3 -1.2 Z"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, eyeColor: IRIS, hair: HAIR_FRONT, eyes: EYES, brows: BROWS, nose: NOSE, mouth: MOUTH, headpiece: HEADPIECE, scales: SCALES, earring: EARRING, bubbles: BUBBLES, freckles: FRECKLES, dewdrop: DEWDROP };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const ec = p('eyeColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const hi = idx(seed, 'hair', HAIR_FRONT.length);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('bubbles')(),
    HAIR_BACK[hi](hairc),
    neck(skin),
    head(skin),
    ears(skin),
    p('earring')(),
    p('scales')(),
    p('brows')(),
    p('eyes')(ec),
    p('nose')(),
    p('freckles')(),
    p('mouth')(),
    HAIR_FRONT[hi](hairc),
    p('headpiece')(),
    p('dewdrop')(),
  ];
  return svgDoc(options.size, layers);
}
