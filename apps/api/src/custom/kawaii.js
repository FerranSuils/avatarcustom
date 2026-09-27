/*!
 * "kawaii" — seed-composed 2D avatar style. Super-cute chibi faces:
 * huge glossy eyes, tiny mouths, rosy blush, soft rounded hair.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('kawaii');
const S = '#6d5560'; // soft plum-grey outline (gentle, not harsh black)
const W = 3;
const EYE = '#3f2d3a'; // deep glossy iris

const SKIN = ['#ffe3d3', '#ffd6c0', '#f6c8a8', '#e5b48d', '#c88f5f', '#9c6b43'];
const HAIRC = ['#3b2f3a', '#5c4033', '#8b5a2b', '#c9884a', '#e6b877', '#f7ddad', '#ff9ec4', '#b3a1e6', '#8fd9c8', '#8ec7e8', '#ffb5a7', '#c7ceea'];
const BG = ['#ffd9e6', '#d9f5e6', '#eaddfb', '#ffe4d1', '#d6ecff', '#fff6cc', '#ffe0ef', '#dff3f0', '#e2f0cb', '#dfe0ff', '#ffe4f2'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="13" ry="16" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="13" ry="16" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 46 C170 46 192 84 192 126 C192 176 160 206 120 206 C80 206 48 176 48 126 C48 84 70 46 120 46 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

const HAIR = [
  // rounded bob
  (c) => `<path d="M46 150 C42 82 78 38 120 38 C162 38 198 82 194 150 C190 122 176 106 158 106 C158 88 82 88 82 106 C64 106 50 122 46 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M92 54 C110 46 138 48 158 62" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.3"/>`,
  // hime cut (blunt fringe + straight side locks)
  (c) => `<path d="M48 168 L48 96 C48 62 80 40 120 40 C160 40 192 62 192 96 L192 168 L168 168 L168 108 C150 100 90 100 72 108 L72 168 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // big buns
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="74" cy="52" r="22"/><circle cx="166" cy="52" r="22"/><path d="M52 128 C50 78 82 44 120 44 C158 44 190 78 188 128 C186 108 172 96 156 98 C156 82 84 82 84 98 C68 96 54 108 52 128 Z"/></g><circle cx="74" cy="52" r="7" fill="#fff" opacity="0.25"/><circle cx="166" cy="52" r="7" fill="#fff" opacity="0.25"/>`,
  // pigtails with bows
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><ellipse cx="48" cy="142" rx="20" ry="26"/><ellipse cx="192" cy="142" rx="20" ry="26"/><path d="M54 120 C52 74 84 46 120 46 C156 46 188 74 186 120 C184 100 170 88 154 90 C154 74 86 74 86 90 C70 88 56 100 54 120 Z"/></g><g fill="#ff6f9c" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M34 104 L48 112 L34 120 Z"/><path d="M62 104 L48 112 L62 120 Z"/><circle cx="48" cy="112" r="4"/><path d="M178 104 L192 112 L178 120 Z"/><path d="M206 104 L192 112 L206 120 Z"/><circle cx="192" cy="112" r="4"/></g>`,
  // little hair tufts (short pixie)
  (c) => `<path d="M54 118 C54 74 84 46 120 46 C156 46 186 74 186 118 C186 100 172 90 156 92 C158 76 138 74 130 84 C132 66 108 64 104 82 C96 68 78 74 82 92 C68 92 54 102 54 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // side ponytail
  (c) => `<path d="M52 122 C52 74 84 44 120 44 C156 44 188 74 188 116 C188 98 172 88 154 90 C154 74 88 72 84 92 C68 92 52 104 52 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M180 92 C212 104 218 152 200 182 C198 160 184 150 168 152 C184 132 180 108 166 98 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><circle cx="180" cy="98" r="6" fill="#ff6f9c" stroke="${S}" stroke-width="2"/>`,
  // long straight, center part
  (c) => `<path d="M44 200 C38 118 44 40 120 40 C196 40 202 118 196 200 L170 200 C178 128 168 104 150 100 C150 82 90 82 90 100 C72 104 62 128 70 200 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 44 L120 82" stroke="${S}" stroke-width="2" opacity="0.5"/>`,
  // twin low pigtails
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="52" cy="158" r="18"/><circle cx="188" cy="158" r="18"/><path d="M54 116 C54 72 84 44 120 44 C156 44 186 72 186 116 C184 98 170 88 154 90 C154 74 86 74 86 90 C70 88 56 98 54 116 Z"/></g><path d="M64 130 C58 142 56 150 58 156" fill="none" stroke="${S}" stroke-width="${W}"/><path d="M176 130 C182 142 184 150 182 156" fill="none" stroke="${S}" stroke-width="${W}"/>`,
  // bubble curls
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M54 120 C54 74 84 46 120 46 C156 46 186 74 186 120 C186 102 172 92 156 94 C156 78 84 78 84 94 C68 92 54 102 54 120 Z"/><circle cx="58" cy="132" r="12"/><circle cx="182" cy="132" r="12"/><circle cx="66" cy="150" r="11"/><circle cx="174" cy="150" r="11"/></g>`,
  // space buns (two little buns high on top)
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="90" cy="42" r="15"/><circle cx="150" cy="42" r="15"/><path d="M56 122 C54 76 84 46 120 46 C156 46 186 76 184 122 C182 104 168 94 154 96 C154 80 86 80 86 96 C72 94 58 104 56 122 Z"/></g><circle cx="90" cy="42" r="5" fill="#fff" opacity="0.25"/><circle cx="150" cy="42" r="5" fill="#fff" opacity="0.25"/>`,
  // wavy long hair, center part
  (c) => `<path d="M44 198 C38 116 44 40 120 40 C196 40 202 116 196 198 C190 206 184 190 178 198 C174 202 172 196 170 198 C178 128 168 104 150 100 C150 82 90 82 90 100 C72 104 62 128 70 198 C66 206 56 190 50 198 C46 202 47 200 44 198 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 44 L120 82" stroke="${S}" stroke-width="2" opacity="0.5"/><path d="M100 54 C114 48 134 48 150 58" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.28"/>`,
  // high ponytail
  (c) => `<path d="M54 120 C54 74 84 44 120 44 C156 44 186 74 186 118 C186 100 172 90 156 92 C156 76 84 76 84 92 C68 90 54 102 54 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 C152 26 178 42 188 70 C176 60 150 60 132 68 C140 48 130 34 120 30 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><circle cx="123" cy="41" r="6.5" fill="#ff6f9c" stroke="${S}" stroke-width="2"/>`,
  // twin braids
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M56 116 C56 72 84 44 120 44 C156 44 184 72 184 116 C182 98 168 88 152 90 C152 74 88 74 88 90 C72 88 58 98 56 116 Z"/>${[50, 190].map((x) => `<ellipse cx="${x}" cy="128" rx="13" ry="14"/><ellipse cx="${x}" cy="148" rx="12" ry="13"/><ellipse cx="${x}" cy="167" rx="10" ry="12"/><ellipse cx="${x}" cy="183" rx="8" ry="9"/>`).join('')}</g>${[50, 190].map((x) => `<path d="M${x - 9} 138 h18 M${x - 8} 158 h16" stroke="${S}" stroke-width="2" opacity="0.45"/><circle cx="${x}" cy="115" r="5" fill="#ff6f9c" stroke="${S}" stroke-width="2"/>`).join('')}`,
];

const EYES = [
  // huge glossy round
  () => `<g>${[98, 142].map((x) => `<ellipse cx="${x}" cy="126" rx="13" ry="15" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="${x}" cy="127" r="10" fill="${EYE}"/><circle cx="${x - 4}" cy="122" r="3.5" fill="#fff"/><circle cx="${x + 3}" cy="132" r="2" fill="#fff"/>`).join('')}</g>`,
  // two-tone glossy iris
  () => `<g>${[98, 142].map((x) => `<ellipse cx="${x}" cy="126" rx="12" ry="15" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="${x}" cy="127" r="10" fill="${EYE}"/><circle cx="${x}" cy="129" r="5" fill="#8a5a86"/><circle cx="${x - 4}" cy="121" r="3.5" fill="#fff"/><circle cx="${x + 3}" cy="132" r="1.8" fill="#fff"/>`).join('')}</g>`,
  // happy closed ^_^
  () => `<path d="M86 128 Q98 116 110 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 128 Q142 116 154 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // wink
  () => `<path d="M86 126 Q98 116 110 126" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="142" cy="126" rx="13" ry="15" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="142" cy="127" r="10" fill="${EYE}"/><circle cx="138" cy="122" r="3.5" fill="#fff"/><circle cx="145" cy="132" r="2" fill="#fff"/>`,
  // sleepy uwu
  () => `<path d="M86 124 Q98 134 110 124" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 124 Q142 134 154 124" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // starry sparkle
  () => `<g>${[98, 142].map((x) => `<ellipse cx="${x}" cy="126" rx="13" ry="15" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="${x}" cy="127" r="10.5" fill="${EYE}"/><path d="M${x} 118 l1.6 4.2 l4.4 0.4 l-3.4 2.9 l1.1 4.3 l-3.7 -2.4 l-3.7 2.4 l1.1 -4.3 l-3.4 -2.9 l4.4 -0.4 Z" fill="#fff"/><circle cx="${x + 4}" cy="133" r="1.8" fill="#fff"/>`).join('')}</g>`,
  // big jewel eyes (layered glossy iris)
  () => `<g>${[98, 142].map((x) => `<ellipse cx="${x}" cy="126" rx="13" ry="16" fill="#fff" stroke="${S}" stroke-width="2.5"/><ellipse cx="${x}" cy="127" rx="10.5" ry="12.5" fill="${EYE}"/><ellipse cx="${x}" cy="130" rx="6" ry="7" fill="#b06a9e"/><circle cx="${x - 4}" cy="121" r="3.8" fill="#fff"/><circle cx="${x + 4}" cy="131" r="2.2" fill="#fff"/>`).join('')}</g>`,
  // big round shimmer eyes
  () => `<g>${[98, 142].map((x) => `<circle cx="${x}" cy="126" r="15" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="${x}" cy="127" r="11" fill="${EYE}"/><ellipse cx="${x - 4}" cy="121" rx="4" ry="5" fill="#fff"/><circle cx="${x + 4}" cy="132" r="2.4" fill="#fff"/><circle cx="${x + 5}" cy="123" r="1.3" fill="#fff" opacity="0.85"/>`).join('')}</g>`,
];

const BROWS = [
  () => '',
  () => `<path d="M88 105 q10 -5 20 -1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M132 104 q10 -4 20 1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M89 106 h18" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M133 106 h18" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
];

const NOSE = [
  () => '',
  () => '',
  () => `<circle cx="120" cy="140" r="1.8" fill="${S}"/>`,
];

const MOUTH = [
  // small 'w' (omega)
  () => `<path d="M111 163 Q116 169 120 163 Q124 169 129 163" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  // tiny 'o'
  () => `<ellipse cx="120" cy="166" rx="4.5" ry="5.5" fill="#c76a7a" stroke="${S}" stroke-width="2.5"/>`,
  // small cat smile
  () => `<path d="M112 163 Q120 171 128 163" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // tiny closed smile
  () => `<path d="M114 165 Q120 169 126 165" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // cat mouth :3
  () => `<path d="M120 158 L120 164" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M112 164 Q116 170 120 164 Q124 170 128 164" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  // little open happy smile
  () => `<path d="M112 162 Q120 176 128 162 Z" fill="#c65f72" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M116 168 Q120 173 124 168 Z" fill="#e58aa0"/>`,
  // tiny heart lips
  () => `<path d="M120 163 Q113 156 111 162 Q113 167 120 166 Q127 167 129 162 Q127 156 120 163 Z" fill="#e07a92" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // tiny wavy squiggle
  () => `<path d="M111 165 q4 -5 8 0 q4 5 8 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  // slight open grin
  () => `<path d="M112 162 Q120 172 128 162 Z" fill="#fff" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M112 162 h16" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // tiny pout
  () => `<path d="M114 164 Q120 160 126 164 Q120 172 114 164 Z" fill="#c76a7a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

const BLUSH = [
  () => '',
  () => `<ellipse cx="80" cy="152" rx="13" ry="8" fill="#ff9ec4" opacity="0.55"/><ellipse cx="160" cy="152" rx="13" ry="8" fill="#ff9ec4" opacity="0.55"/>`,
  () => `<circle cx="80" cy="150" r="8" fill="#ff8fb0" opacity="0.5"/><circle cx="160" cy="150" r="8" fill="#ff8fb0" opacity="0.5"/>`,
  () => `<g stroke="#ff7fa8" stroke-width="3" stroke-linecap="round" opacity="0.7"><path d="M74 148 l10 5"/><path d="M79 154 l9 4"/><path d="M156 148 l10 5"/><path d="M161 154 l9 4"/></g>`,
  () => `<ellipse cx="80" cy="151" rx="15" ry="9" fill="#ff9ec4" opacity="0.45"/><ellipse cx="160" cy="151" rx="15" ry="9" fill="#ff9ec4" opacity="0.45"/><circle cx="80" cy="151" r="4" fill="#ff7fa8" opacity="0.5"/><circle cx="160" cy="151" r="4" fill="#ff7fa8" opacity="0.5"/>`,
];

const FRECKLES = [
  () => '',
  () => '',
  () => `<g fill="#c88f5f" opacity="0.55">${[[104, 140], [112, 142], [96, 142], [136, 140], [128, 142], [144, 142]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8"/>`).join('')}</g>`,
];

const ACCESSORY = [
  () => '',
  () => '',
  // bow
  () => `<g transform="translate(72 66)" fill="#ff6f9c" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-16 -9 L0 0 L-16 9 Z"/><path d="M16 -9 L0 0 L16 9 Z"/><circle cx="0" cy="0" r="4.5"/></g>`,
  // heart clip
  () => `<path d="M166 84 C162 78 154 81 154 88 C154 94 166 100 166 100 C166 100 178 94 178 88 C178 81 170 78 166 84 Z" fill="#ff6f9c" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // tiny crown
  () => `<path d="M100 46 L104 26 L112 40 L120 24 L128 40 L136 26 L140 46 Z" fill="#ffd45e" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="104" cy="27" r="2.4" fill="#ff6f9c"/><circle cx="120" cy="25" r="2.4" fill="#ff6f9c"/><circle cx="136" cy="27" r="2.4" fill="#ff6f9c"/>`,
  // flower
  () => `<g transform="translate(72 84)"><g fill="#ffb3d1" stroke="${S}" stroke-width="2">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-8" rx="5" ry="8" transform="rotate(${a})"/>`).join('')}</g><circle cx="0" cy="0" r="4" fill="#ffd45e"/></g>`,
  // star
  () => `<g transform="translate(166 80)" fill="#ffd45e" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M0 -11 L3.2 -3.5 L11 -3 L4.8 2 L7 9.5 L0 5 L-7 9.5 L-4.8 2 L-11 -3 L-3.2 -3.5 Z"/></g>`,
  // sparkles
  () => `<g fill="#fff2a8" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"><path d="M60 70 l2.6 6 l6 2.6 l-6 2.6 l-2.6 6 l-2.6 -6 l-6 -2.6 l6 -2.6 Z"/><path d="M182 92 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z"/><path d="M170 58 l1.6 4 l4 1.6 l-4 1.6 l-1.6 4 l-1.6 -4 l-4 -1.6 l4 -1.6 Z"/></g>`,
  // star hair clip
  () => `<g transform="translate(70 96)" fill="#8fd0ff" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M0 -9 L2.6 -2.8 L9 -2.4 L4 1.6 L5.6 8 L0 4.2 L-5.6 8 L-4 1.6 L-9 -2.4 L-2.6 -2.8 Z"/></g>`,
  // heart on cheek
  () => `<path d="M158 147 C155 143 149 145 149 150 C149 154 158 159 158 159 C158 159 167 154 167 150 C167 145 161 143 158 147 Z" fill="#ff6f9c" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, blush: BLUSH, freckles: FRECKLES, accessory: ACCESSORY };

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
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    ears(skin),
    head(skin),
    p('blush')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('freckles')(),
    p('mouth')(),
    p('hair')(hairc),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
