/*!
 * "skeleton" — seed-composed 2D avatar style. Clean, iconic cartoon skulls.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('skeleton');
const S = '#2a2a2a';
const W = 4;
const H = '#17141a'; // hollow (eye sockets, nasal cavity)

// A few bone-white tones for the skull, moody/colored backgrounds, accents.
const BONE = ['#f5f0e1', '#efe8d5', '#e8dfc8', '#f7f3e8', '#e3dcc6', '#f0ead6', '#e6dcc0', '#faf6ec'];
const BG = ['#2b2f3a', '#37324a', '#1f3b3b', '#3a2b3f', '#402b2b', '#26303c', '#d7e3ea', '#e7dff0', '#2c2f45', '#3a2f28', '#233a34'];
const ACCENT = ['#c0392b', '#2e86de', '#8e44ad', '#e67e22', '#16a085', '#d81b60', '#f1c40f', '#00b894'];

// Jaw (drawn behind) + cranium (front) so the mandible reads as a joint.
const skull = (bone) =>
  `<path d="M86 160 C86 190 102 204 120 204 C138 204 154 190 154 160 Z" fill="${bone}" stroke="${S}" stroke-width="${W}"/>` +
  `<path d="M120 38 C170 38 186 82 186 124 C186 150 174 164 158 172 L82 172 C66 164 54 150 54 124 C54 82 70 38 120 38 Z" fill="${bone}" stroke="${S}" stroke-width="${W}"/>`;

const EYES = [
  // round sockets
  () => `<ellipse cx="96" cy="120" rx="16" ry="18" fill="${H}"/><ellipse cx="144" cy="120" rx="16" ry="18" fill="${H}"/>`,
  // square sockets
  () => `<rect x="80" y="104" width="30" height="32" rx="6" fill="${H}"/><rect x="130" y="104" width="30" height="32" rx="6" fill="${H}"/>`,
  // glowing dots (cyan)
  () => `<ellipse cx="96" cy="120" rx="16" ry="18" fill="${H}"/><ellipse cx="144" cy="120" rx="16" ry="18" fill="${H}"/><circle cx="96" cy="122" r="9" fill="#7ee7ff" opacity="0.3"/><circle cx="144" cy="122" r="9" fill="#7ee7ff" opacity="0.3"/><circle cx="96" cy="122" r="4.5" fill="#7ee7ff"/><circle cx="144" cy="122" r="4.5" fill="#7ee7ff"/>`,
  // angry slanted sockets
  () => `<path d="M80 108 L112 118 L108 134 L84 132 Z" fill="${H}"/><path d="M160 108 L128 118 L132 134 L156 132 Z" fill="${H}"/>`,
  // tall oval sockets
  () => `<ellipse cx="96" cy="120" rx="13" ry="20" fill="${H}"/><ellipse cx="144" cy="120" rx="13" ry="20" fill="${H}"/>`,
  // glowing dots (warm)
  () => `<ellipse cx="96" cy="120" rx="16" ry="18" fill="${H}"/><ellipse cx="144" cy="120" rx="16" ry="18" fill="${H}"/><circle cx="96" cy="122" r="9" fill="#ff8a3c" opacity="0.3"/><circle cx="144" cy="122" r="9" fill="#ff8a3c" opacity="0.3"/><circle cx="96" cy="122" r="4.5" fill="#ffb066"/><circle cx="144" cy="122" r="4.5" fill="#ffb066"/>`,
  // heart-shaped sockets
  () => `<path d="M96 108 C90 100 78 102 78 114 C78 124 88 130 96 138 C104 130 114 124 114 114 C114 102 102 100 96 108 Z" fill="${H}"/><path d="M144 108 C138 100 126 102 126 114 C126 124 136 130 144 138 C152 130 162 124 162 114 C162 102 150 100 144 108 Z" fill="${H}"/>`,
  // keyhole sockets
  () => `<g fill="${H}"><circle cx="96" cy="114" r="12"/><path d="M90 118 L102 118 L106 138 L86 138 Z"/><circle cx="144" cy="114" r="12"/><path d="M138 118 L150 118 L154 138 L134 138 Z"/></g>`,
  // glowing dots (green)
  () => `<ellipse cx="96" cy="120" rx="16" ry="18" fill="${H}"/><ellipse cx="144" cy="120" rx="16" ry="18" fill="${H}"/><circle cx="96" cy="122" r="9" fill="#5dff9e" opacity="0.3"/><circle cx="144" cy="122" r="9" fill="#5dff9e" opacity="0.3"/><circle cx="96" cy="122" r="4.5" fill="#8dffb8"/><circle cx="144" cy="122" r="4.5" fill="#8dffb8"/>`,
  // hypnotic spirals
  () => `<ellipse cx="96" cy="120" rx="16" ry="18" fill="${H}"/><ellipse cx="144" cy="120" rx="16" ry="18" fill="${H}"/><path d="M96 113 a7 7 0 1 1 -6 4" fill="none" stroke="#cdbf9a" stroke-width="2.5"/><path d="M144 113 a7 7 0 1 1 -6 4" fill="none" stroke="#cdbf9a" stroke-width="2.5"/>`,
];

const NOSE = [
  // inverted heart
  () => `<path d="M120 140 C116 146 110 148 110 153 C110 157 116 158 120 154 C124 158 130 157 130 153 C130 148 124 146 120 140 Z" fill="${H}"/>`,
  // triangle
  () => `<path d="M120 138 L111 154 L129 154 Z" fill="${H}"/>`,
  // two slots
  () => `<path d="M114 140 q-4 8 0 14" fill="none" stroke="${H}" stroke-width="5" stroke-linecap="round"/><path d="M126 140 q4 8 0 14" fill="none" stroke="${H}" stroke-width="5" stroke-linecap="round"/>`,
  // single round hole
  () => `<ellipse cx="120" cy="148" rx="7" ry="9" fill="${H}"/>`,
  // wide inverted heart
  () => `<path d="M120 136 C114 144 104 146 104 153 C104 159 113 160 120 154 C127 160 136 159 136 153 C136 146 126 144 120 136 Z" fill="${H}"/>`,
  // upside-down T slots
  () => `<path d="M120 138 v14 M112 152 h16" stroke="${H}" stroke-width="5" stroke-linecap="round"/>`,
];

const MOUTH = [
  // grin — single row of teeth
  () => `<g fill="#fbf8ef" stroke="${S}" stroke-width="2.5">${[92, 104, 116, 128, 140].map((x) => `<rect x="${x}" y="176" width="10" height="16" rx="2"/>`).join('')}</g>`,
  // gritted — clenched grid (upper + lower rows)
  () => `<g stroke="${S}" stroke-width="2.5"><rect x="90" y="172" width="60" height="24" rx="4" fill="#fbf8ef"/><path d="M90 184 H150"/><path d="M100 172 V196"/><path d="M110 172 V196"/><path d="M120 172 V196"/><path d="M130 172 V196"/><path d="M140 172 V196"/></g>`,
  // open — dark cavity with upper teeth
  () => `<path d="M96 174 Q120 176 144 174 L142 190 Q120 202 98 190 Z" fill="${H}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><g fill="#fbf8ef" stroke="${S}" stroke-width="1.5">${[100, 110, 120, 130, 140].map((x) => `<rect x="${x - 4}" y="173" width="8" height="9"/>`).join('')}</g>`,
  // wide grin — six narrower teeth
  () => `<g fill="#fbf8ef" stroke="${S}" stroke-width="2.5">${[88, 99, 110, 121, 132, 143].map((x) => `<rect x="${x}" y="176" width="9" height="17" rx="2"/>`).join('')}</g>`,
  // gap-tooth grin (one missing)
  () => `<g fill="#fbf8ef" stroke="${S}" stroke-width="2.5">${[92, 104, 128, 140].map((x) => `<rect x="${x}" y="176" width="10" height="16" rx="2"/>`).join('')}</g>`,
  // jagged fangs
  () => `<rect x="90" y="172" width="60" height="6" fill="#fbf8ef" stroke="${S}" stroke-width="2"/><g fill="#fbf8ef" stroke="${S}" stroke-width="2" stroke-linejoin="round">${[92, 104, 116, 128, 140].map((x) => `<path d="M${x} 178 l6 0 l-3 12 Z"/>`).join('')}</g>`,
  // wired clench (braces)
  () => `<g fill="#fbf8ef" stroke="${S}" stroke-width="2.5">${[92, 104, 116, 128, 140].map((x) => `<rect x="${x}" y="176" width="10" height="16" rx="2"/>`).join('')}</g><path d="M88 184 H152" stroke="#9aa6ad" stroke-width="3"/><g fill="#9aa6ad">${[97, 109, 121, 133, 145].map((x) => `<circle cx="${x}" cy="184" r="2.5"/>`).join('')}</g>`,
  // broken gappy teeth
  () => `<g fill="#fbf8ef" stroke="${S}" stroke-width="2.5">${[92, 116, 140].map((x) => `<rect x="${x}" y="176" width="10" height="16" rx="2"/>`).join('')}</g>`,
  // screaming cavity
  () => `<path d="M92 172 Q120 176 148 172 L146 196 Q120 208 94 196 Z" fill="${H}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><g fill="#fbf8ef" stroke="${S}" stroke-width="1.5">${[100, 110, 120, 130, 140].map((x) => `<rect x="${x - 4}" y="172" width="8" height="8"/>`).join('')}</g>`,
];

const CRACK = [
  () => '',
  () => '',
  // forehead zigzag
  () => `<path d="M118 44 l-7 15 l9 7 l-6 13" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  // temple starburst (right)
  () => `<g stroke="${S}" stroke-width="2.5" stroke-linecap="round" fill="none"><path d="M172 92 l12 -8"/><path d="M172 92 l14 4"/><path d="M172 92 l6 14"/></g>`,
  // cheek crack (left)
  () => `<g stroke="${S}" stroke-width="2" stroke-linecap="round" fill="none"><path d="M66 138 l-10 -6"/><path d="M66 138 l-12 4"/><path d="M66 138 l-4 12"/></g>`,
  // long crown crack
  () => `<path d="M120 40 l-8 18 l10 8 l-7 16 l9 6" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  // chipped jaw corner (right)
  () => `<path d="M150 168 l10 6 l-6 8 l8 6" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  // hairline web (crown)
  () => `<g stroke="${S}" stroke-width="2" stroke-linecap="round" fill="none"><path d="M100 60 l14 10 l-6 12"/><path d="M114 70 l16 -6"/><path d="M108 82 l-12 4"/></g>`,
  // puncture with radiating cracks (right)
  () => `<circle cx="164" cy="104" r="6" fill="${H}"/><g stroke="${S}" stroke-width="2" stroke-linecap="round" fill="none"><path d="M164 98 l4 -10"/><path d="M170 104 l11 -3"/><path d="M166 110 l6 9"/><path d="M158 108 l-9 5"/></g>`,
];

const HAT = [
  () => '',
  () => '',
  () => '',
  // tilted mini top hat
  (c) => `<g transform="rotate(-14 148 54)"><rect x="126" y="24" width="44" height="32" rx="2" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="112" y="54" width="72" height="9" rx="3" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="126" y="40" width="44" height="8" fill="#f0ead6"/></g>`,
  // party cone
  (c) => `<path d="M120 16 L140 60 L100 60 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><circle cx="120" cy="16" r="5" fill="#fff" stroke="${S}" stroke-width="2"/>`,
  // marigold flower crown
  (c) => `<g stroke="${S}" stroke-width="2"><g fill="${c}">${[64, 92, 120, 148, 176].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? 46 : 42}" r="12"/>`).join('')}</g><g fill="#f5d76e">${[64, 92, 120, 148, 176].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? 46 : 42}" r="4"/>`).join('')}</g></g>`,
  // gold crown
  (c) => `<path d="M74 66 L74 40 L94 54 L110 32 L120 50 L130 32 L146 54 L166 40 L166 66 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g fill="#e84393">${[92, 120, 148].map((x) => `<circle cx="${x}" cy="60" r="3.5"/>`).join('')}</g>`,
  // witch hat
  (c) => `<path d="M120 8 L150 62 L90 62 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M72 62 Q120 52 168 62 Q120 74 72 62 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M104 40 L136 40" stroke="#f5d76e" stroke-width="3"/>`,
];

const ACCESSORY = [
  () => '',
  () => '',
  // bow on top
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M120 42 L98 30 L98 54 Z"/><path d="M120 42 L142 30 L142 54 Z"/></g><circle cx="120" cy="42" r="6" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // side flower
  (c) => `<g transform="translate(160 66)"><g fill="${c}" stroke="${S}" stroke-width="2">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-8" rx="5" ry="8" transform="rotate(${a})"/>`).join('')}</g><circle cx="0" cy="0" r="3.5" fill="#f5d76e"/></g>`,
  () => '',
  // eyepatch over the left socket
  () => `<path d="M74 108 Q96 100 118 110 L114 132 Q96 140 78 130 Z" fill="#15151f" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M60 100 L182 118" stroke="#15151f" stroke-width="3"/>`,
  // monocle on the right socket
  (c) => `<circle cx="144" cy="120" r="20" fill="none" stroke="${c}" stroke-width="3"/><path d="M144 140 q-4 18 -14 26" fill="none" stroke="${c}" stroke-width="2"/>`,
];

// Optional: painted sugar-skull markings (Day of the Dead).
const MARKING = [
  () => '',
  () => '',
  () => '',
  // petals around the sockets
  (c) => `<g fill="none" stroke="${c}" stroke-width="2.5">${[0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="96" cy="120" rx="3.5" ry="9" transform="rotate(${a} 96 120)"/>`).join('')}${[0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="144" cy="120" rx="3.5" ry="9" transform="rotate(${a} 144 120)"/>`).join('')}</g>`,
  // forehead swirl + brow dots
  (c) => `<g fill="none" stroke="${c}" stroke-width="2.5"><path d="M120 58 q-14 6 -14 18 M120 58 q14 6 14 18"/><circle cx="120" cy="52" r="3" fill="${c}"/></g><g fill="${c}">${[86, 106, 134, 154].map((x) => `<circle cx="${x}" cy="150" r="2.5"/>`).join('')}</g>`,
  // cheek scrolls + chin web
  (c) => `<g fill="none" stroke="${c}" stroke-width="2.5"><path d="M96 150 q-8 4 -10 12 M144 150 q8 4 10 12"/><path d="M120 196 v8 M112 200 h16"/></g>`,
];

// Optional: something tucked under the jaw.
const NECKWEAR = [
  () => '',
  () => '',
  () => '',
  // bow tie
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M120 210 L100 202 L100 220 Z"/><path d="M120 210 L140 202 L140 220 Z"/></g><rect x="115" y="205" width="10" height="12" rx="2" fill="${c}" stroke="${S}" stroke-width="2"/>`,
  // pendant on a cord
  (c) => `<circle cx="120" cy="212" r="8" fill="${c}" stroke="${S}" stroke-width="3"/><path d="M112 206 L104 224 M128 206 L136 224" stroke="${S}" stroke-width="2.5"/>`,
  // little scarf
  (c) => `<path d="M96 204 Q120 216 144 204 L150 214 Q120 226 90 214 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

const CATS = { bg: BG, bone: BONE, accent: ACCENT, eyes: EYES, nose: NOSE, mouth: MOUTH, crack: CRACK, marking: MARKING, neckwear: NECKWEAR, hat: HAT, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const bone = p('bone');
  const accent = p('accent');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('neckwear')(accent),
    skull(bone),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('crack')(),
    p('marking')(accent),
    p('hat')(accent),
    p('accessory')(accent),
  ];
  return svgDoc(options.size, layers);
}
