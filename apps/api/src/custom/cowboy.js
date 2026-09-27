/*!
 * "cowboy" — seed-composed 2D avatar style. Wild-west gunslingers with a flat,
 * bold-outline look. All parts authored on one template (viewBox 0 0 240 240,
 * face at cx=120) so every combination fits. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('cowboy');
const S = '#111';
const W = 4;

// Sun-worn, dust-tanned skin tones.
const SKIN = ['#f0c19a', '#e6ab7d', '#d99a63', '#c68642', '#b3743a', '#e0a878', '#a86a38'];
// Hair / stubble tones — trail-worn browns through greys.
const HAIRC = ['#2b2b2b', '#3a2a1a', '#5b3a1e', '#7a4a24', '#a85a2a', '#b34a2a', '#caa14a', '#e6c878', '#b0b0b0', '#8a8a8a'];
// Warm desert dusk and big-sky backdrops.
const BG = ['#f4e3c4', '#f1d9ab', '#ead0a0', '#f2dfbf', '#dfe8ee', '#cddced', '#e7d4b2', '#efe1c6', '#d8c5a2'];
// Felt / leather hat colors.
const HATC = ['#8a5a2b', '#6b4423', '#4a3524', '#2b2b2b', '#3a4a5a', '#b08d57', '#7a6a58'];
// Neckerchief / bandana colors.
const BANDANAC = ['#c0392b', '#b03a48', '#2e6da4', '#3b7a57', '#d99a2b', '#7a5230'];

// Trail hair colors are all natural, so stubble inherits the hair tone; the guard
// keeps things safe if an off-palette color ever passes through.
const NATURAL = HAIRC;
const beardColor = (c) => NATURAL.includes(c) ? c : '#3a2a20';

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

const HAIR = [
  () => '',
  // short, parted
  (c) => `<path d="M54 116 C54 74 84 48 120 48 C156 48 186 74 186 116 C186 100 172 90 152 92 C152 76 120 74 110 82 C104 76 78 82 72 98 C62 100 54 106 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // slicked back
  (c) => `<path d="M56 112 C56 70 86 46 120 46 C154 46 184 70 184 112 C184 96 170 88 150 90 C150 74 90 74 90 90 C70 88 56 96 56 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // short with long sideburns
  (c) => `<path d="M54 118 C54 72 84 46 120 46 C156 46 186 72 186 118 C186 100 172 90 152 92 C152 76 88 76 88 92 C68 90 54 100 54 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M56 118 L58 150 L66 150 L66 116 Z" fill="${c}" stroke="${S}" stroke-width="3"/><path d="M184 118 L182 150 L174 150 L174 116 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // shaggy, longer at the sides
  (c) => `<path d="M52 124 C50 76 84 44 120 44 C156 44 190 76 188 124 C188 104 176 92 156 94 C156 78 84 78 84 94 C64 92 52 104 52 124 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M54 120 l-2 34 l12 -2 l2 -30 Z" fill="${c}" stroke="${S}" stroke-width="3"/><path d="M186 120 l2 34 l-12 -2 l-2 -30 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
];

const BROWS = [
  // straight, set low
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // furrowed
  () => `<path d="M86 105 q12 3 24 3" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 108 q12 -3 24 -3" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // angled squint, inner ends low
  () => `<path d="M86 104 L110 110" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M154 104 L130 110" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // thick and flat
  () => `<path d="M85 107 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 107 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // one cocked, wary
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 102 q12 -3 24 1" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
];

const EYES = [
  // sun-squint with lower crease
  () => `<path d="M86 126 q12 -4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M88 130 q10 3 20 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><circle cx="98" cy="127" r="3.5" fill="${S}"/><path d="M130 126 q12 -4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 130 q10 3 20 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><circle cx="142" cy="127" r="3.5" fill="${S}"/>`,
  // steely almond
  () => `<path d="M85 126 Q98 119 111 126 Q98 131 85 126 Z" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="125" r="4" fill="${S}"/><path d="M129 126 Q142 119 155 126 Q142 131 129 126 Z" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="141" cy="125" r="4" fill="${S}"/>`,
  // hard narrowed slit
  () => `<path d="M86 126 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="126" r="3" fill="${S}"/><path d="M130 126 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="3" fill="${S}"/>`,
  // small, determined
  () => `<circle cx="98" cy="126" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4" fill="${S}"/><circle cx="142" cy="126" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4" fill="${S}"/>`,
  // deep squint under the hat brim
  () => `<path d="M85 123 q13 -2 26 1" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><circle cx="98" cy="128" r="3.5" fill="${S}"/><path d="M129 123 q13 -2 26 1" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><circle cx="142" cy="128" r="3.5" fill="${S}"/>`,
  // one eye narrowed, taking aim
  () => `<path d="M86 126 q12 -3 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="127" r="3" fill="${S}"/><ellipse cx="142" cy="126" rx="10" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="126" r="4" fill="${S}"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M114 146 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="115" cy="145" r="1.5" fill="${S}"/><circle cx="125" cy="145" r="1.5" fill="${S}"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
];

const MOUTH = [
  // thin, steady line
  () => `<path d="M106 168 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious set
  () => `<path d="M106 170 Q120 162 134 170" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // easy grin
  () => `<path d="M106 166 Q120 176 134 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // dry smirk
  () => `<path d="M106 168 q14 6 28 -3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // flat, unimpressed
  () => `<path d="M108 168 q12 3 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

const FACIAL = [
  () => '',
  // stubble
  () => `<path d="M72 152 C80 194 98 206 120 206 C142 206 160 194 168 152 C168 176 150 190 120 190 C90 190 72 176 72 152 Z" fill="#00000022"/>`,
  // handlebar mustache
  (c) => `<path d="M120 160 C112 153 100 153 92 158 C86 162 84 170 80 170 C86 172 92 168 96 163 C102 160 112 162 120 164 C128 162 138 160 144 163 C148 168 154 172 160 170 C156 170 154 162 148 158 C140 153 128 153 120 160 Z" fill="${c}" stroke="${S}" stroke-width="2.5"/>`,
  // horseshoe mustache
  (c) => `<path d="M120 158 C110 152 98 154 94 162 L90 186 C96 186 96 172 100 166 C108 162 114 163 120 164 C126 163 132 162 140 166 C144 172 144 186 150 186 L146 162 C142 154 130 152 120 158 Z" fill="${c}" stroke="${S}" stroke-width="2.5"/>`,
  // bushy mustache
  (c) => `<path d="M120 159 C110 151 94 152 86 160 C94 166 106 164 120 163 C134 164 146 166 154 160 C146 152 130 151 120 159 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // mustache with a soul patch
  (c) => `<path d="M120 158 C111 152 99 153 92 160 C100 165 110 163 120 162 C130 163 140 165 148 160 C141 153 129 152 120 158 Z" fill="${c}" stroke="${S}" stroke-width="2.5"/><path d="M114 178 q6 8 12 0 q-2 10 -6 12 q-4 -2 -6 -12 Z" fill="${c}" stroke="${S}" stroke-width="2"/>`,
  // short full beard and mustache
  (c) => `<path d="M70 150 C78 194 98 208 120 208 C142 208 162 194 170 150 C170 176 154 186 140 188 C140 178 100 178 100 188 C86 186 70 176 70 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 158 C111 152 99 153 92 160 C100 165 110 163 120 162 C130 163 140 165 148 160 C141 153 129 152 120 158 Z" fill="${c}" stroke="${S}" stroke-width="2.5"/>`,
];

const BANDANA = [
  () => '',
  () => '',
  // neckerchief knotted at the throat
  (c) => `<path d="M84 196 L120 236 L156 196 C140 208 100 208 84 196 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M84 196 q-9 5 -11 14 M156 196 q9 5 11 14" fill="none" stroke="${S}" stroke-width="${W}"/>`,
  // wider neckerchief, pulled high
  (c) => `<path d="M78 190 L120 232 L162 190 C142 204 98 204 78 190 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g fill="#00000018"><circle cx="108" cy="204" r="2.5"/><circle cx="132" cy="204" r="2.5"/><circle cx="120" cy="214" r="2.5"/></g>`,
  // bandit mask drawn up over nose and mouth
  (c) => `<path d="M60 148 C92 140 148 140 180 148 C178 176 156 198 120 198 C84 198 62 176 60 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M62 150 C94 144 146 144 178 150" fill="none" stroke="#0000002e" stroke-width="3"/><path d="M120 142 L120 196" stroke="#0000001f" stroke-width="4"/>`,
  // polka-dot bandit mask with a side knot
  (c) => `<path d="M64 150 C92 143 150 143 176 150 C174 174 156 194 120 194 C84 194 66 174 64 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M176 150 l16 -6 l-6 12 l10 6 l-14 2 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g fill="#00000022"><circle cx="98" cy="164" r="2.5"/><circle cx="120" cy="168" r="2.5"/><circle cx="142" cy="164" r="2.5"/><circle cx="110" cy="178" r="2.5"/><circle cx="132" cy="178" r="2.5"/></g>`,
];

const STRAW = [
  () => '',
  () => '',
  // stalk of wheat clenched in the teeth
  () => `<path d="M134 168 L166 150" stroke="#caa14a" stroke-width="3" stroke-linecap="round"/><g fill="#caa14a" stroke="${S}" stroke-width="0.6"><ellipse cx="164" cy="150" rx="3" ry="6" transform="rotate(35 164 150)"/><ellipse cx="158" cy="154" rx="2.5" ry="5" transform="rotate(35 158 154)"/><ellipse cx="170" cy="146" rx="2.5" ry="5" transform="rotate(35 170 146)"/></g>`,
  // matchstick at the corner of the mouth
  () => `<path d="M134 167 L156 163" stroke="#e0c9a0" stroke-width="3" stroke-linecap="round"/><circle cx="156" cy="163" r="2.5" fill="#c0392b"/>`,
];

const HAT = [
  () => '',
  // classic cattleman with a banded crown and concho
  (c) => `<ellipse cx="120" cy="102" rx="92" ry="15" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M78 100 C78 50 92 34 120 34 C148 34 162 50 162 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M104 40 Q120 52 136 40" fill="none" stroke="#00000030" stroke-width="4"/><rect x="80" y="86" width="80" height="9" fill="#00000044"/><circle cx="120" cy="90" r="4" fill="#d9b03a" stroke="${S}" stroke-width="1.5"/>`,
  // tall creased crown
  (c) => `<ellipse cx="120" cy="100" rx="88" ry="13" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M76 98 C76 44 90 30 120 30 C150 30 164 44 164 98 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M98 36 Q120 50 142 36" fill="none" stroke="#00000030" stroke-width="4"/><path d="M120 34 L120 96" stroke="#00000022" stroke-width="6"/><rect x="78" y="84" width="84" height="9" fill="#00000044"/>`,
  // flat-brimmed preacher / gambler
  (c) => `<ellipse cx="120" cy="102" rx="96" ry="12" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M82 98 L82 46 Q82 38 92 38 L148 38 Q158 38 158 46 L158 98 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="82" y="84" width="76" height="10" fill="#00000044"/>`,
  // weathered, wavy-brimmed
  (c) => `<path d="M28 98 Q120 84 212 98 Q200 116 120 118 Q40 116 28 98 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M80 100 C80 52 92 36 120 36 C148 36 160 52 160 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M104 42 Q120 54 136 42" fill="none" stroke="#00000030" stroke-width="4"/><rect x="82" y="86" width="76" height="9" fill="#00000044"/>`,
  // short rounded crown with concho band
  (c) => `<ellipse cx="120" cy="102" rx="86" ry="14" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M82 100 C82 62 96 48 120 48 C144 48 158 62 158 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="84" y="88" width="72" height="9" fill="#00000044"/><circle cx="120" cy="92" r="4" fill="#d9b03a" stroke="${S}" stroke-width="1.5"/>`,
  // tall crown with a feather tucked in the band
  (c) => `<ellipse cx="120" cy="100" rx="88" ry="13" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M78 98 C78 46 92 30 120 30 C148 30 162 46 162 98 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="80" y="84" width="80" height="9" fill="#00000044"/><path d="M150 84 C160 66 166 54 164 42 C158 52 152 66 148 82 Z" fill="#c0392b" stroke="${S}" stroke-width="2.5"/><path d="M104 38 Q120 50 136 38" fill="none" stroke="#00000030" stroke-width="4"/>`,
  // low drover with a chin cord
  (c) => `<ellipse cx="120" cy="102" rx="90" ry="14" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M80 100 C80 54 94 38 120 38 C146 38 160 54 160 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M104 44 Q120 56 136 44" fill="none" stroke="#00000030" stroke-width="4"/><rect x="82" y="86" width="76" height="9" fill="#00000044"/><path d="M92 108 Q120 128 148 108" fill="none" stroke="#3a2a1a" stroke-width="2.5"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hatColor: HATC, bandanaColor: BANDANAC, hat: HAT, hair: HAIR, bandana: BANDANA, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, facial: FACIAL, straw: STRAW };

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
  // A hat hides the hair so tall crowns and sideburns don't clash with the brim.
  const hatFrag = p('hat')(p('hatColor'));
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    ears(skin),
    head(skin),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('facial')(beardColor(hairc)),
    p('mouth')(),
    p('bandana')(p('bandanaColor')),
    p('straw')(),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
  ];
  return svgDoc(options.size, layers);
}
