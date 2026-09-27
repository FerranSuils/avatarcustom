/*!
 * "troll" — seed-composed 2D avatar style. Cute Trolls-doll characters:
 * bright candy skin, HUGE tall vibrant standing hair, big sparkly eyes,
 * rosy cheeks and a gem/flower tucked in the hair. All parts authored on one
 * template (viewBox 0 0 240 240, face at cx=120) so every combination fits.
 * Tall hair rises toward y≈8 but always stays on-canvas. Add entries to any
 * array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('troll');
const S = '#3a2b4a'; // deep plum outline (cohesive with the vibrant palette)
const W = 4;
const EYE = '#2b2038'; // glossy dark iris

// Bright, happy troll skins: teal, pink, purple, blue, mint, coral, lilac…
const SKIN = ['#5fe0d6', '#ff9ec9', '#c39bee', '#8ec5ff', '#a8ecc6', '#ff9e83', '#d3b3f2', '#7fd7ef', '#ffb3d1', '#bfe88f', '#a9b6f0', '#f2a6c2'];
// Neon / rainbow troll hair.
const HAIRC = ['#ff4fa3', '#22e0c8', '#a24ff0', '#3a8dff', '#9ff53a', '#ff8a2b', '#ff3fd0', '#ffd23a', '#22d3ff', '#ff5a6e', '#7c5cff', '#4fe38a'];
// Candy-bright backgrounds: lime, bubblegum, sky, lavender, sunshine, mint…
const BG = ['#e8ffcf', '#ffd6ec', '#d3f0ff', '#ece0ff', '#fff3c4', '#d3ffe8', '#ffe4d6', '#d0fbf4', '#ffe0f0', '#e0e6ff', '#fdffd0', '#ffe0e0', '#f0e0ff'];

const ears = (skin) =>
  `<circle cx="55" cy="132" r="12" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<circle cx="185" cy="132" r="12" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 46 C170 46 192 84 192 126 C192 176 160 206 120 206 C80 206 48 176 48 126 C48 84 70 46 120 46 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// SIGNATURE: huge, tall, wild hair standing high above the head.
const HAIR = [
  // flame-up (five tall flame tips)
  (c) => `<path d="M56 108 L72 50 L88 90 L100 22 L114 88 L128 14 L142 88 L156 28 L170 90 L184 56 L184 108 C184 74 156 52 120 52 C84 52 56 74 56 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // big swoop rising up and to one side
  (c) => `<path d="M62 104 C60 70 90 54 120 54 C154 54 182 72 182 104 C182 88 170 82 158 84 C168 54 150 22 112 20 C130 30 132 58 120 74 C104 66 78 68 70 88 C66 82 64 96 62 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // twin tall tufts
  (c) => `<path d="M60 100 C58 70 88 54 120 54 C152 54 182 70 180 100 C180 84 168 84 158 86 L146 26 L128 82 L120 70 L112 82 L94 26 L82 86 C70 84 60 84 60 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // tall centered mohawk (bald sides)
  (c) => `<path d="M102 112 L92 44 L110 66 L112 20 L120 50 L128 20 L130 66 L148 44 L138 112 C138 88 132 78 120 78 C108 78 102 88 102 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // curly cloud puff (tall)
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="88" cy="46" r="24"/><circle cx="120" cy="30" r="26"/><circle cx="154" cy="44" r="24"/><circle cx="70" cy="74" r="20"/><circle cx="172" cy="74" r="20"/><path d="M64 100 C62 68 90 52 120 52 C150 52 180 68 178 100 C178 80 160 72 148 74 C148 58 92 58 92 74 C78 72 64 80 64 100 Z"/></g>`,
  // dramatic side-sweep
  (c) => `<path d="M60 104 C58 70 88 52 120 52 C158 52 186 74 184 108 C184 90 172 84 160 86 C176 66 172 32 150 22 C120 8 78 20 66 46 C74 40 96 40 108 48 C88 52 72 66 66 84 C64 74 62 92 60 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // topknot spray (fountain of strands)
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M64 102 C62 70 90 54 120 54 C150 54 178 70 176 102 C176 84 164 82 152 86 C152 76 88 76 88 86 C76 82 64 84 64 102 Z"/><path d="M120 62 L102 20 L114 36 L112 10 L122 32 L128 8 L128 34 L140 16 L130 42 Z"/><ellipse cx="120" cy="54" rx="15" ry="9"/></g>`,
  // tall wavy column
  (c) => `<path d="M72 108 C68 74 92 54 120 54 C148 54 172 74 168 108 C168 92 158 88 150 90 C160 70 150 46 160 26 C150 36 140 34 140 24 C150 14 138 8 128 12 C132 20 126 26 120 26 C114 26 108 20 112 12 C102 8 90 14 100 24 C100 34 90 36 80 26 C90 46 80 70 90 90 C82 88 72 92 72 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // spiky crown (many tall spikes)
  (c) => `<path d="M54 112 L68 46 L84 92 L98 34 L112 90 L120 26 L128 90 L142 34 L156 92 L172 46 L186 112 C186 78 158 54 120 54 C82 54 54 78 54 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // tall rounded afro fountain
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="120" cy="40" r="30"/><circle cx="84" cy="56" r="26"/><circle cx="156" cy="56" r="26"/><circle cx="66" cy="84" r="20"/><circle cx="174" cy="84" r="20"/><path d="M62 100 C62 80 92 74 120 74 C148 74 178 80 178 100 C160 84 80 84 62 100 Z"/></g>`,
];

// A gem, flower, leaf or star tucked into the hair (some none).
const HAIRITEM = [
  () => '',
  () => '',
  // jewel gem
  () => `<g transform="translate(150 66)"><path d="M-9 -2 L-4 -9 L4 -9 L9 -2 L0 10 Z" fill="#7ff0ff" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M-9 -2 L9 -2 M-4 -9 L0 10 L4 -9" fill="none" stroke="${S}" stroke-width="1.5"/></g>`,
  // flower
  () => `<g transform="translate(150 66)"><g fill="#ff7fb0" stroke="${S}" stroke-width="2">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-8" rx="5" ry="8" transform="rotate(${a})"/>`).join('')}</g><circle cx="0" cy="0" r="4" fill="#ffd23a"/></g>`,
  // leaf
  () => `<g transform="translate(150 68) rotate(20)"><path d="M0 -12 C8 -8 8 6 0 12 C-8 6 -8 -8 0 -12 Z" fill="#5fe08a" stroke="${S}" stroke-width="2.5"/><path d="M0 -10 L0 10" stroke="${S}" stroke-width="1.5"/></g>`,
  // star
  () => `<g transform="translate(150 66)" fill="#ffd23a" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M0 -11 L3.2 -3.5 L11 -3 L4.8 2 L7 9.5 L0 5 L-7 9.5 L-4.8 2 L-11 -3 L-3.2 -3.5 Z"/></g>`,
  // heart gem
  () => `<g transform="translate(150 66)"><path d="M0 -3 C-3 -9 -12 -8 -12 -1 C-12 5 -3 10 0 12 C3 10 12 5 12 -1 C12 -8 3 -9 0 -3 Z" fill="#ff6f9c" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/></g>`,
];

// Big, round, sparkly eyes.
const EYES = [
  // big glossy round
  () => `<g>${[98, 142].map((x) => `<ellipse cx="${x}" cy="126" rx="14" ry="16" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="${x}" cy="127" r="10" fill="${EYE}"/><circle cx="${x - 4}" cy="122" r="4" fill="#fff"/><circle cx="${x + 4}" cy="131" r="2" fill="#fff"/>`).join('')}</g>`,
  // huge round shimmer
  () => `<g>${[98, 142].map((x) => `<circle cx="${x}" cy="126" r="16" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="${x}" cy="127" r="11" fill="${EYE}"/><ellipse cx="${x - 4}" cy="121" rx="4" ry="5" fill="#fff"/><circle cx="${x + 5}" cy="132" r="2.4" fill="#fff"/><circle cx="${x + 5}" cy="123" r="1.3" fill="#fff" opacity="0.85"/>`).join('')}</g>`,
  // starry sparkle
  () => `<g>${[98, 142].map((x) => `<ellipse cx="${x}" cy="126" rx="14" ry="16" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="${x}" cy="127" r="11" fill="${EYE}"/><path d="M${x} 118 l1.7 4.4 l4.6 0.4 l-3.6 3 l1.2 4.5 l-3.9 -2.5 l-3.9 2.5 l1.2 -4.5 l-3.6 -3 l4.6 -0.4 Z" fill="#fff"/><circle cx="${x + 4}" cy="133" r="1.8" fill="#fff"/>`).join('')}</g>`,
  // happy closed ^^
  () => `<path d="M84 128 Q98 116 112 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M128 128 Q142 116 156 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // wink
  () => `<path d="M84 126 Q98 116 112 126" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="142" cy="126" rx="14" ry="16" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="10" fill="${EYE}"/><circle cx="138" cy="122" r="4" fill="#fff"/><circle cx="146" cy="131" r="2" fill="#fff"/>`,
  // jewel eyes (layered iris)
  () => `<g>${[98, 142].map((x) => `<ellipse cx="${x}" cy="126" rx="14" ry="17" fill="#fff" stroke="${S}" stroke-width="3"/><ellipse cx="${x}" cy="127" rx="11" ry="13" fill="${EYE}"/><ellipse cx="${x}" cy="130" rx="6" ry="7" fill="#b06a9e"/><circle cx="${x - 4}" cy="121" r="4" fill="#fff"/><circle cx="${x + 4}" cy="131" r="2.2" fill="#fff"/>`).join('')}</g>`,
  // big teary sparkle
  () => `<g>${[98, 142].map((x) => `<circle cx="${x}" cy="125" r="15" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="${x}" cy="127" r="10" fill="${EYE}"/><circle cx="${x - 4}" cy="122" r="3.6" fill="#fff"/><circle cx="${x + 4}" cy="131" r="2.4" fill="#fff"/><ellipse cx="${x + 12}" cy="136" rx="3" ry="4.5" fill="#8ecbff"/>`).join('')}</g>`,
];

const BROWS = [
  () => '',
  () => `<path d="M88 104 q10 -6 20 -1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M132 103 q10 -5 20 1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M89 106 h18" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M133 106 h18" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // high surprised
  () => `<path d="M88 100 q10 -7 20 -2" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M132 98 q10 -6 20 2" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // rounded
  () => `<path d="M88 105 q10 4 20 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M132 105 q10 4 20 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
];

const NOSE = [
  () => '',
  () => `<circle cx="120" cy="142" r="2.4" fill="${S}"/>`,
  () => `<path d="M120 136 q-4 8 -1 11 q3 2 5 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  () => `<path d="M115 144 L120 136 L125 144 Z" fill="none" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

const MOUTH = [
  // big open grin with teeth
  () => `<path d="M98 160 Q120 178 142 160 Q120 190 98 160 Z" fill="#c65f72" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M98 160 h44" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M104 162 Q120 170 136 162 L134 168 Q120 174 106 168 Z" fill="#fff"/>`,
  // giggle (open curved smile)
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#c65f72" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M110 172 Q120 178 130 172 Z" fill="#e58aa0"/>`,
  // simple open smile
  () => `<path d="M102 162 Q120 180 138 162 Q120 172 102 162 Z" fill="#c65f72" stroke="${S}" stroke-width="4" stroke-linejoin="round"/>`,
  // uwu
  () => `<path d="M106 164 q7 9 14 0 q7 9 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  // gasp (round o)
  () => `<ellipse cx="120" cy="168" rx="9" ry="11" fill="#c65f72" stroke="${S}" stroke-width="4"/><ellipse cx="120" cy="171" rx="4" ry="5" fill="#7a2b3a"/>`,
  // cat smile
  () => `<path d="M104 164 Q120 176 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // tongue out giggle
  () => `<path d="M102 162 Q120 176 138 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="122" cy="174" rx="8" ry="9" fill="#e5738a" stroke="${S}" stroke-width="3"/>`,
  // wide happy grin
  () => `<path d="M96 160 Q120 186 144 160 Q120 196 96 160 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M96 160 h48" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

const CHEEKS = [
  () => '',
  () => `<circle cx="80" cy="150" r="9" fill="#ff7fb0" opacity="0.55"/><circle cx="160" cy="150" r="9" fill="#ff7fb0" opacity="0.55"/>`,
  () => `<ellipse cx="80" cy="151" rx="13" ry="8" fill="#ff8fc0" opacity="0.5"/><ellipse cx="160" cy="151" rx="13" ry="8" fill="#ff8fc0" opacity="0.5"/>`,
  () => `<g stroke="#ff7fa8" stroke-width="3" stroke-linecap="round" opacity="0.7"><path d="M74 148 l10 5"/><path d="M79 154 l9 4"/><path d="M156 148 l10 5"/><path d="M161 154 l9 4"/></g>`,
];

const FRECKLES = [
  () => '',
  () => '',
  () => `<g fill="#c8607a" opacity="0.55">${[[104, 141], [112, 143], [96, 143], [136, 141], [128, 143], [144, 143]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.9"/>`).join('')}</g>`,
];

// Optional: floating sparkles, a bug friend, or a little headband.
const ACCESSORY = [
  () => '',
  () => '',
  // sparkles
  () => `<g fill="#fff6a8" stroke="${S}" stroke-width="1.2" stroke-linejoin="round"><path d="M40 60 l2.6 6 l6 2.6 l-6 2.6 l-2.6 6 l-2.6 -6 l-6 -2.6 l6 -2.6 Z"/><path d="M200 80 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z"/><path d="M196 150 l1.6 4 l4 1.6 l-4 1.6 l-1.6 4 l-1.6 -4 l-4 -1.6 l4 -1.6 Z"/></g>`,
  // bug friend (little bee, top-right)
  () => `<g transform="translate(198 62)"><ellipse cx="0" cy="0" rx="9" ry="7" fill="#ffd23a" stroke="${S}" stroke-width="2"/><path d="M-3 -6 L-3 6 M2 -6 L2 6" stroke="${S}" stroke-width="2"/><ellipse cx="-6" cy="-7" rx="5" ry="3" fill="#fff" stroke="${S}" stroke-width="1.5" transform="rotate(-30 -6 -7)"/><circle cx="7" cy="-2" r="1.6" fill="${S}"/></g>`,
  // headband with a little bow
  () => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M60 92 C60 92 90 82 120 82 C150 82 180 92 180 92 L178 104 C178 104 150 92 120 92 C90 92 62 104 62 104 Z" fill="#ff5aa0"/><g transform="translate(72 88)" fill="#ff5aa0"><path d="M-13 -8 L0 0 L-13 8 Z"/><path d="M13 -8 L0 0 L13 8 Z"/><circle cx="0" cy="0" r="4"/></g></g>`,
  // sparkles + bug
  () => `<g fill="#fff6a8" stroke="${S}" stroke-width="1.2" stroke-linejoin="round"><path d="M40 70 l2.6 6 l6 2.6 l-6 2.6 l-2.6 6 l-2.6 -6 l-6 -2.6 l6 -2.6 Z"/><path d="M198 148 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z"/></g><g transform="translate(44 150)"><ellipse cx="0" cy="0" rx="8" ry="6" fill="#ff6f9c" stroke="${S}" stroke-width="2"/><path d="M0 -6 L0 6" stroke="${S}" stroke-width="2"/><circle cx="-3" cy="-1" r="1.4" fill="${S}"/><circle cx="3" cy="-1" r="1.4" fill="${S}"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hair: HAIR, hairItem: HAIRITEM, eyes: EYES, brows: BROWS, nose: NOSE, mouth: MOUTH, cheeks: CHEEKS, freckles: FRECKLES, accessory: ACCESSORY };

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
    p('cheeks')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('freckles')(),
    p('mouth')(),
    p('hair')(hairc),
    p('hairItem')(),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
