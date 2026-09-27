/*!
 * "raccoon" — seed-composed 2D avatar style. Flat, bold-outline CUTE RACCOONS
 * (mischievous trash-pandas), front-facing. Authored on the shared template
 * (viewBox 0 0 240 240, face cx=120) so every combo lines up: eyes cy≈124
 * (cx 98/142), pale pointy snout + round nose ~y150, mouth ~y162, rounded ears
 * with pale insides on top. The SIGNATURE is the black bandit EYE-MASK (a category
 * of mask shapes) with pale eye-sockets so expressions read on the dark band —
 * avataaars-grade set incl. a mischief side-glance theme, snack-eating and hearts.
 * They love shinies and "wash" their food. Add entries to any array for more.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('raccoon');
const S = '#2b2320';
const W = 4;
const MASKC = '#26221e'; // the signature bandit mask
const INNER = '#edd7c6'; // pale inner-ear
const NOSEC = '#2b2320'; // round snout nose
const SOCK = '#f4efe6';  // pale eye-socket so features read on the dark mask

// 10 fur tones — classic grey, warm grey, brown, silver, dark, blonde/cream…
const FUR = ['#9aa0a8', '#a7a29a', '#9c7a5a', '#c2c6cc', '#6f6f74', '#d8c4a0', '#8f8578', '#a86f45', '#b4b8be', '#c9b48f'];
// 13 backgrounds — forest night, dumpster teal, moonlit, autumn, cream, dusk…
const BG = ['#f6c58a', '#6fb3ac', '#8aa0cf', '#fdf3e2', '#cbb8e6', '#a9c9a8', '#d5dae0', '#e0c39a', '#dbeafe', '#efe0fb', '#ffd6c2', '#b6d7cf', '#c7bfe0'];
// Accent — party hat / beanie / gem pops.
const ACCENTC = ['#e0507a', '#f2a03d', '#7a5cc4', '#4f9dd8', '#e05a5a', '#f2c14e', '#63b26a'];

// Shared head oval (fur-colored). Mask bands the eyes; ears round on top.
const head = (f) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${f}" stroke="${S}" stroke-width="${W}"/>`;
// Pale pointy snout + the classic dark bridge stripe down to the nose.
const muzzle = () =>
  `<path d="M120 128 C102 128 94 146 98 162 C101 178 109 188 120 188 C131 188 139 178 142 162 C146 146 138 128 120 128 Z" fill="#f2ece1" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M116 138 Q120 148 124 138 L123 150 Q120 154 117 150 Z" fill="#3a332c"/>`;
// Rounded ears with pale insides (mirrored pairs). Takes (fur).
const EARS = [
  // perky rounded
  (f) => `<path d="M56 78 C50 42 74 30 92 46 C100 54 104 66 106 74 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M184 78 C190 42 166 30 148 46 C140 54 136 66 134 74 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M66 68 C62 46 78 40 88 50 C93 56 95 63 96 68 Z" fill="${INNER}"/><path d="M174 68 C178 46 162 40 152 50 C147 56 145 63 144 68 Z" fill="${INNER}"/>`,
  // wide-set, lower
  (f) => `<path d="M48 84 C44 52 68 42 88 56 C96 62 100 72 102 80 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M192 84 C196 52 172 42 152 56 C144 62 140 72 138 80 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M60 74 C58 56 74 50 84 60 C89 65 91 70 92 74 Z" fill="${INNER}"/><path d="M180 74 C182 56 166 50 156 60 C151 65 149 70 148 74 Z" fill="${INNER}"/>`,
  // one perky, one flopped
  (f) => `<path d="M56 78 C50 42 74 30 92 46 C100 54 104 66 106 74 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M66 68 C62 46 78 40 88 50 C93 56 95 63 96 68 Z" fill="${INNER}"/><path d="M186 76 C202 58 196 34 178 36 C160 38 144 56 134 72 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M180 66 C190 54 184 44 174 46 C164 50 156 60 150 68 Z" fill="${INNER}"/>`,
];

// --- expression building blocks (shared eye anchors: cy 124, cx 98 / 142) ---
// Pale socket so strokes/hearts/X read against the dark mask.
const sock = (cx) => `<ellipse cx="${cx}" cy="124" rx="13" ry="12" fill="${SOCK}"/>`;
const eye = (cx, r = 11) =>
  `<circle cx="${cx}" cy="124" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx}" cy="125.5" r="5.5" fill="${S}"/><circle cx="${cx - 3}" cy="120.5" r="2" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 138 C${cx - 4} 148 ${cx - 4} 155 ${cx} 157 C${cx + 4} 155 ${cx + 4} 148 ${cx} 138 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set incl. hearts, dizzy, crying, wink, squint-happy,
// surprised, closed-content, side-glance + mischief sly theme.
const EYES = [
  () => eye(98) + eye(142),
  () => sock(98) + sock(142) + heart(98, 124) + heart(142, 124),
  () => sock(98) + sock(142) + xeye(98, 124) + xeye(142, 124),
  () => eye(98) + eye(142) + tear(92) + tear(150),
  () => sock(98) + `<path d="M87 124 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eye(142),
  () => sock(98) + sock(142) + `<path d="M87 127 Q98 117 109 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 127 Q142 117 153 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="97" cy="124" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="126" r="5" fill="${S}"/><circle cx="143" cy="124" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="126" r="5" fill="${S}"/>`,
  () => sock(98) + sock(142) + `<path d="M88 121 Q98 131 108 121" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 121 Q142 131 152 121" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="98" cy="124" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="102" cy="125" r="5.5" fill="${S}"/><circle cx="142" cy="124" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="146" cy="125" r="5.5" fill="${S}"/>`,
  // mischief sly (theme) — heavy lids, pupils sliding sideways
  () => sock(98) + sock(142) + `<path d="M88 119 q10 5 20 1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M132 119 q10 5 20 1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><circle cx="104" cy="127" r="4" fill="${S}"/><circle cx="148" cy="127" r="4" fill="${S}"/>`,
];

// MASK (signature) — the black bandit eye-band. Several shapes. Drawn UNDER the
// eyes; pale sockets in the EYES layer keep expressions legible on the dark band.
const MASK = [
  // classic connected band with temple points
  (m) => `<path d="M58 112 Q60 98 78 98 Q96 98 106 110 Q113 118 120 118 Q127 118 134 110 Q144 98 162 98 Q180 98 182 112 Q184 130 170 140 Q150 150 134 140 Q126 134 120 134 Q114 134 106 140 Q90 150 70 140 Q56 130 58 112 Z" fill="${m}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // two separate rounded patches (goggles)
  (m) => `<ellipse cx="98" cy="123" rx="24" ry="19" fill="${m}" stroke="${S}" stroke-width="3"/><ellipse cx="142" cy="123" rx="24" ry="19" fill="${m}" stroke="${S}" stroke-width="3"/>`,
  // wide bandit — reaches the temples, taller
  (m) => `<path d="M50 110 Q54 94 80 94 Q104 94 118 112 Q120 114 122 112 Q136 94 160 94 Q186 94 190 110 Q192 134 172 144 Q148 154 132 142 Q124 136 120 136 Q116 136 108 142 Q92 154 68 144 Q48 134 50 110 Z" fill="${m}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // narrow sleek band
  (m) => `<path d="M62 116 Q80 106 98 112 Q112 118 120 120 Q128 118 142 112 Q160 106 178 116 Q172 132 154 134 Q142 132 132 128 Q124 126 120 126 Q116 126 108 128 Q98 132 86 134 Q68 132 62 116 Z" fill="${m}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // pointed / angled (villain upsweep)
  (m) => `<path d="M56 118 L84 100 Q100 96 108 110 Q114 118 120 118 Q126 118 132 110 Q140 96 156 100 L184 118 Q176 136 158 138 Q142 136 132 130 Q124 126 120 126 Q116 126 108 130 Q98 136 82 138 Q64 136 56 118 Z" fill="${m}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // connected band + pale brow spots
  (m) => `<path d="M58 112 Q60 98 78 98 Q96 98 106 110 Q113 118 120 118 Q127 118 134 110 Q144 98 162 98 Q180 98 182 112 Q184 130 170 140 Q150 150 134 140 Q126 134 120 134 Q114 134 106 140 Q90 150 70 140 Q56 130 58 112 Z" fill="${m}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="90" cy="104" r="4.5" fill="#efe7db"/><circle cx="150" cy="104" r="4.5" fill="#efe7db"/>`,
];

// NOSE — always a little round snout nose, with variants.
const NOSE = [
  () => `<ellipse cx="120" cy="150" rx="8" ry="6" fill="${NOSEC}" stroke="${S}" stroke-width="2.5"/><ellipse cx="116" cy="147.5" rx="2.4" ry="1.6" fill="#fff" opacity="0.6"/>`,
  () => `<path d="M120 156 C115 149 108 150 108 155 C108 160 115 164 120 168 C125 164 132 160 132 155 C132 150 125 149 120 156 Z" fill="${NOSEC}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  () => `<ellipse cx="120" cy="150" rx="6.5" ry="5" fill="${NOSEC}" stroke="${S}" stroke-width="2.5"/>`,
  () => `<path d="M110 148 Q120 158 130 148 Q120 156 110 148 Z" fill="${NOSEC}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

// MOUTH — avataaars-grade set. Takes (fur) for the chewing puffed cheeks.
// Includes a sly grin (theme), snack-chewing, tongue-out, grimace, vomit, scream…
const MOUTH = [
  // smile
  () => `<path d="M104 162 Q120 174 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sly grin (theme) — asymmetric smirk
  () => `<path d="M104 164 q16 8 32 -3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh open
  () => `<path d="M104 160 Q120 168 136 160 Q134 182 120 184 Q106 182 104 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 178 Q120 172 132 178 Q120 184 108 178 Z" fill="#e5738a"/>`,
  // tongue out
  () => `<path d="M104 161 Q120 172 136 161" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M113 166 C112 182 128 182 127 166 Q120 171 113 166 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // grimace — teeth grid
  () => `<rect x="98" y="157" width="44" height="18" rx="7" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M110 157 v18 M120 157 v18 M130 157 v18" stroke="${S}" stroke-width="2"/><path d="M98 166 h44" stroke="${S}" stroke-width="2"/>`,
  // chewing a snack (theme) — puffed cheeks + wavy closed mouth (takes fur)
  (f) => `<circle cx="94" cy="160" r="12" fill="${f}" stroke="${S}" stroke-width="3.5"/><circle cx="146" cy="160" r="12" fill="${f}" stroke="${S}" stroke-width="3.5"/><path d="M108 166 q6 6 12 0 q6 6 12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // vomit — queasy green stream over the chin
  () => `<path d="M104 158 Q120 150 136 158 Q136 172 120 176 Q104 172 104 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M110 165 C107 178 106 190 109 199 Q120 207 131 199 C134 190 133 178 130 165 Q120 172 110 165 Z" fill="#8fce4a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="115" cy="186" rx="2.6" ry="3.4" fill="#6fae37"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#6fae37"/>`,
  // scream — huge dark open mouth
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // sad frown
  () => `<path d="M104 173 Q120 159 136 173" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M106 166 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 166 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // content little :3
  () => `<path d="M105 163 Q113 170 120 163 Q127 170 135 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="80" cy="152" rx="10" ry="5.5" fill="#ff9aa2" opacity="0.55"/><ellipse cx="160" cy="152" rx="10" ry="5.5" fill="#ff9aa2" opacity="0.55"/>`,
];

// HAT — single-silhouette headwear over the crown (hat rule). Takes (accent).
const HAT = [
  () => '',
  () => '',
  // trash-can lid — the raccoon crown jewel
  (a) => `<path d="M58 58 Q120 20 182 58 Q184 68 120 68 Q56 68 58 58 Z" fill="#9aa2a8" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><ellipse cx="120" cy="40" rx="13" ry="7" fill="#7f878d" stroke="${S}" stroke-width="3"/><path d="M74 60 Q120 50 166 60" stroke="${S}" stroke-width="2" opacity="0.35" fill="none"/>`,
  // party hat cone
  (a) => `<path d="M120 6 L102 52 L138 52 Z" fill="${a}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="120" cy="6" r="4.5" fill="#f2c14e" stroke="${S}" stroke-width="2"/><path d="M108 36 h24 M112 23 h16" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`,
  // knit beanie
  (a) => `<path d="M56 62 Q120 16 184 62 Z" fill="${a}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><rect x="54" y="58" width="132" height="14" rx="7" fill="${a}" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="22" r="8" fill="${a}" stroke="${S}" stroke-width="${W}"/>`,
  // autumn leaf perched
  (a) => `<g transform="translate(120 30) rotate(16)"><path d="M0 -22 C10 -14 12 0 0 20 C-12 0 -10 -14 0 -22 Z" fill="#e07a3c" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M0 -18 V16 M0 -6 l8 -4 M0 4 l-8 -4 M0 -1 l-8 -2 M0 8 l8 -2" stroke="${S}" stroke-width="1.6" opacity="0.6" fill="none"/></g>`,
];

// HELD — a "washed"/held snack in the front paws at the chin. Takes (fur).
const paws = (f) =>
  `<ellipse cx="102" cy="200" rx="11" ry="9" fill="${f}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="138" cy="200" rx="11" ry="9" fill="${f}" stroke="${S}" stroke-width="${W}"/>` +
  `<g stroke="${S}" stroke-width="1.5"><path d="M98 200 v6 M102 201 v6 M106 200 v6 M134 200 v6 M138 201 v6 M142 200 v6"/></g>`;
const drips = `<g fill="#8fd0e8"><circle cx="100" cy="180" r="2"/><circle cx="140" cy="182" r="2"/><circle cx="120" cy="174" r="1.6"/></g>`;
const HELD = [
  () => '',
  () => '',
  // washing a cookie
  (f) => drips + paws(f) + `<circle cx="120" cy="192" r="14" fill="#c8963f" stroke="${S}" stroke-width="3"/><g fill="#6a4523"><circle cx="115" cy="188" r="2"/><circle cx="124" cy="190" r="2"/><circle cx="120" cy="197" r="2"/><circle cx="127" cy="185" r="1.6"/></g>`,
  // washing an egg (trash-treasure)
  (f) => drips + paws(f) + `<ellipse cx="120" cy="190" rx="12" ry="15" fill="#f6f1e6" stroke="${S}" stroke-width="3"/>`,
  // holding a berry
  (f) => paws(f) + `<circle cx="120" cy="192" r="12" fill="#c0324a" stroke="${S}" stroke-width="3"/><circle cx="115" cy="188" r="2.5" fill="#fff" opacity="0.6"/><path d="M120 182 l5 -6" stroke="#4a7c2f" stroke-width="2.5" stroke-linecap="round"/>`,
  // clutching a shiny gem
  (f) => paws(f) + `<g transform="translate(120 190)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-12 -4 L0 -14 L12 -4 L0 14 Z" fill="#5ec8e0"/><path d="M-12 -4 h24 M0 -14 v28 M-6 -4 L0 14 M6 -4 L0 14" stroke-width="1.5" fill="none"/></g><path d="M133 176 l2.5 5 l5 2.5 l-5 2.5 l-2.5 5 l-2.5 -5 l-5 -2.5 l5 -2.5 Z" fill="#fff" opacity="0.85"/>`,
];

// CORNER — a striped tail / critter / shiny by the edge. Mostly none.
const CORNER = [
  () => '',
  () => '',
  // ringed tail tip curling by the shoulder
  () => `<g fill="none" stroke-linecap="round" transform="translate(196 210)"><path d="M4 18 C-26 20 -34 -10 -12 -16 C6 -22 16 -6 8 6" stroke="${S}" stroke-width="22"/><path d="M4 18 C-26 20 -34 -10 -12 -16 C6 -22 16 -6 8 6" stroke="#b3aca2" stroke-width="16"/><path d="M4 18 C-26 20 -34 -10 -12 -16 C6 -22 16 -6 8 6" stroke="#3f3830" stroke-width="16" stroke-dasharray="7 13"/></g>`,
  // a moth friend, top-left
  () => `<g transform="translate(52 62)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><ellipse cx="-8" cy="0" rx="9" ry="12" fill="#cdbf9c"/><ellipse cx="8" cy="0" rx="9" ry="12" fill="#cdbf9c"/><ellipse cx="0" cy="0" rx="3.5" ry="11" fill="#7a6a4a"/><path d="M0 -11 l-4 -6 M0 -11 l4 -6" fill="none" stroke-linecap="round"/></g>`,
  // a shiny gem, bottom-left
  () => `<g transform="translate(46 200)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-10 -3 L0 -11 L10 -3 L0 12 Z" fill="#6ce0d0"/><path d="M-10 -3 h20 M0 -11 v23" stroke-width="1.5" fill="none"/></g><path d="M60 188 l2 4 l4 2 l-4 2 l-2 4 l-2 -4 l-4 -2 l4 -2 Z" fill="#fff" opacity="0.85"/>`,
  // trash treasure (a soda can), bottom-left
  () => `<g transform="translate(48 202) rotate(-12)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-9" y="-16" width="18" height="32" rx="4" fill="#d84b4b"/><ellipse cx="0" cy="-16" rx="9" ry="3.5" fill="#c0c4c8"/><path d="M-5 2 h10" stroke="#fff" stroke-width="2" opacity="0.7" fill="none"/></g>`,
];

const CATS = { bg: BG, fur: FUR, accent: ACCENTC, mask: MASK, ears: EARS, eyes: EYES, nose: NOSE, mouth: MOUTH, blush: BLUSH, hat: HAT, held: HELD, corner: CORNER };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const fur = p('fur');
  const accent = p('accent');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    head(fur),
    muzzle(),
    p('blush')(),
    p('mask')(MASKC),
    p('eyes')(),
    p('nose')(),
    p('mouth')(fur),
    p('ears')(fur),
    p('hat')(accent),
    p('held')(fur),
    p('corner')(),
  ];
  return svgDoc(options.size, layers);
}
