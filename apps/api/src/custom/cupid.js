/*!
 * "cupid" — seed-composed 2D avatar style. Valentine's cupid cherubs: chubby
 * rosy-cheeked baby faces with little feathered wings peeking behind the
 * shoulders, curly cherub hair (or a rosy bald baby-head), a golden halo or a
 * heart-circlet, a toga with a heart clasp, and love props (bow & heart-arrow,
 * love-letter, chocolates, a rose, a quiver). Expression-rich (avataaars-grade
 * mouths and eyes) with a blowing-a-kiss theme and hearts everywhere. All parts
 * are authored on the shared template (viewBox 0 0 240 240, face at cx=120) so
 * every combination lines up. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('cupid');
const S = '#111';
const W = 4;
const E = '#dcc7cf'; // soft feather edge — gentler than the crisp face outline

// Diverse, chubby-cheeked complexions.
const SKIN = ['#ffe0c4', '#ffd3b6', '#f6c4a0', '#eeb589', '#e0a06e', '#cf8b53', '#b6703c', '#96562b', '#7a4423', '#5e3418', '#fce4d6', '#e8b98c'];
// Curly cherub hair: browns, auburn, black, warm blonde, a soft gold.
const HAIRC = ['#3a2a1e', '#5b3a1e', '#7a4a24', '#a85a2a', '#c0392b', '#caa14a', '#e6c878', '#2b2b2b', '#e8b04a'];
// Wing hues: whites and creams, a few faintly tinted.
const WINGC = ['#ffffff', '#fdf6ee', '#f7efe4', '#fdeef2', '#f1ecfb', '#eef4fb'];
// Halo / heart-circlet hues: golds, valentine rose-reds, a silver.
const HALOC = ['#f4cf5e', '#ffcf33', '#f0b429', '#e8476b', '#ef7aa0', '#cfd4de'];
// Valentine backdrops: pinks, reds, cloud blue, lavender, sunset peach.
const BG = ['#ffe3ec', '#ffd1e0', '#ffc2d4', '#fde2e4', '#f9c6d3', '#fbcfe8', '#eae4ff', '#e6defb', '#dcefff', '#ffe8d6', '#ffd9b8', '#fce1f0', '#f5d0e0'];

// Shared template pieces (same anchors as suils.js).
const neck = (skin) =>
  `<path d="M104 196 L104 214 Q120 224 136 214 L136 196 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

// Reusable heart / star / sparkle (fixed paths, scaled + translated into place).
const HEARTP = 'M0 6.5 C-7.5 0.5 -9 -6 -4.5 -8 C-1.8 -9.2 -0.3 -7 0 -5.5 C0.3 -7 1.8 -9.2 4.5 -8 C9 -6 7.5 0.5 0 6.5 Z';
const heart = (x, y, s, f) =>
  `<path d="${HEARTP}" transform="translate(${x} ${y}) scale(${s})" fill="${f}" stroke="${S}" stroke-width="${(2.4 / s).toFixed(2)}" stroke-linejoin="round"/>`;
const spark = (x, y, s, f, o) =>
  `<path d="M0 -7 L1.8 -1.8 L7 0 L1.8 1.8 L0 7 L-1.8 1.8 L-7 0 L-1.8 -1.8 Z" transform="translate(${x} ${y}) scale(${s})" fill="${f}" opacity="${o}"/>`;

// Small expression building blocks (shared eye anchors: cy 126, cx 98 / 142).
const eyeO = (cx, r = 11) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="127" r="5" fill="${S}"/><circle cx="${cx - 3}" cy="123" r="2" fill="#fff"/>`;
const xeye = (cx) =>
  `<path d="M${cx - 8} 118 L${cx + 8} 134 M${cx + 8} 118 L${cx - 8} 134" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 138 C${cx - 4} 148 ${cx - 4} 155 ${cx} 155 C${cx + 4} 155 ${cx + 4} 148 ${cx} 138 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`;

// WINGS — little feathered cherub wings peeking behind both shoulders (back
// layer, the inner half tucks behind the head). Drawn on the left, mirrored
// across x=120. Always present — the signature.
const mirror = (inner) => `${inner}<g transform="translate(240 0) scale(-1 1)">${inner}</g>`;
const feathers = (c, arr) =>
  mirror(`<g fill="${c}" stroke="${E}" stroke-width="2">` +
    arr.map(([x, y, rx, ry, r]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})"/>`).join('') +
    `</g>`);
const WINGS = [
  // small folded tips
  (c) => feathers(c, [[54, 158, 8, 18, -28], [44, 174, 8, 20, -14], [36, 190, 7, 18, -4]]),
  // spread little fan
  (c) => feathers(c, [[58, 150, 8, 18, -42], [46, 164, 9, 22, -28], [36, 180, 9, 22, -14], [30, 196, 7, 18, -2]]),
  // drooped soft
  (c) => feathers(c, [[58, 164, 8, 18, -16], [48, 180, 8, 20, -8], [40, 196, 7, 18, -2]]),
  // rounded puffy (cherub cloud-wings)
  (c) => mirror(`<g fill="${c}" stroke="${E}" stroke-width="2"><circle cx="52" cy="160" r="12"/><circle cx="42" cy="176" r="11"/><circle cx="38" cy="192" r="9"/></g>`),
  // layered two rows
  (c) => feathers(c, [[58, 150, 7, 16, -40], [48, 164, 8, 20, -26], [38, 180, 8, 20, -12], [34, 196, 6, 16, -2], [52, 160, 6, 14, -26], [44, 174, 6, 15, -14]]),
];

// HAIR — curly cherub hair (several colors) or a rosy bald baby-head. Takes (c).
const HAIR = [
  // rosy bald baby-head
  () => '',
  // a single baby curl on top
  (c) => `<path d="M120 46 C112 34 116 20 128 22 C123 30 127 37 134 39 C129 46 123 48 120 46 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // curly cherub crown (a row of curls along the hairline)
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="78" cy="70" r="16"/><circle cx="100" cy="56" r="17"/><circle cx="124" cy="54" r="17"/><circle cx="148" cy="60" r="16"/><circle cx="166" cy="76" r="14"/><path d="M62 100 C62 70 88 50 120 50 C152 50 178 70 178 100 C178 86 166 78 150 80 C150 66 90 66 90 80 C74 78 62 86 62 100 Z"/></g>`,
  // full curly mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="80" r="22"/><circle cx="100" cy="60" r="24"/><circle cx="140" cy="60" r="24"/><circle cx="168" cy="80" r="22"/><circle cx="62" cy="104" r="16"/><circle cx="178" cy="104" r="16"/><path d="M58 110 C58 74 86 50 120 50 C154 50 182 74 182 110 C182 94 168 84 150 86 C150 70 90 70 90 86 C72 84 58 94 58 110 Z"/></g>`,
  // side-swept curls with a temple ringlet
  (c) => `<path d="M54 116 C54 68 84 44 120 44 C156 44 186 68 186 112 C186 92 170 80 150 84 C150 66 116 62 106 76 C100 66 78 70 72 92 C62 96 54 104 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="60" cy="112" r="9"/><circle cx="72" cy="120" r="8"/></g>`,
  // little top tuft + two side curls
  (c) => `<path d="M104 60 C100 40 110 26 120 24 C130 26 140 40 136 60 C128 50 112 50 104 60 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="80" cy="74" r="12"/><circle cx="160" cy="74" r="12"/></g>`,
  // ringlet curls all around
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="70" cy="72" r="14"/><circle cx="96" cy="58" r="15"/><circle cx="124" cy="56" r="15"/><circle cx="150" cy="62" r="14"/><circle cx="170" cy="80" r="13"/><circle cx="60" cy="96" r="11"/><circle cx="180" cy="96" r="11"/><path d="M62 104 C62 72 88 52 120 52 C152 52 178 72 178 104 C178 90 166 80 150 82 C150 68 90 68 90 82 C74 80 62 90 62 104 Z"/></g>`,
];

// HALO — a golden halo or a heart-circlet hovering above the crown (accessory
// that sits on the hair). A couple of none. Takes (c).
const haloRing = (c, rx, ry, sw) =>
  `<ellipse cx="120" cy="28" rx="${rx}" ry="${ry}" fill="none" stroke="#5a4410" stroke-width="${sw + 1.6}" opacity="0.35"/>` +
  `<ellipse cx="120" cy="28" rx="${rx}" ry="${ry}" fill="none" stroke="${c}" stroke-width="${sw}"/>`;
const HALO = [
  () => '',
  () => '',
  // solid golden ring
  (c) => haloRing(c, 34, 10, 5),
  // heart-circlet across the hairline
  (c) => `<path d="M76 58 Q120 44 164 58" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>` +
    heart(120, 46, 0.8, c) + heart(98, 50, 0.6, c) + heart(142, 50, 0.6, c) + heart(82, 58, 0.5, c) + heart(158, 58, 0.5, c),
  // a single heart floating above
  (c) => heart(120, 26, 1.4, c),
  // tilted golden ring
  (c) => `<g transform="rotate(-12 120 28)">${haloRing(c, 34, 9, 5)}</g>`,
];

// BROWS — soft, thin baby brows around y108.
const BROWS = [
  () => `<path d="M88 108 q10 -5 20 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M132 108 q10 -5 20 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M88 108 h20" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M132 108 h20" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // worried, inner-raised (sweet)
  () => `<path d="M88 110 q10 -3 20 -2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M132 108 q10 1 20 2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // gentle high arch
  () => `<path d="M88 106 q10 -7 20 -1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M132 105 q10 -6 20 1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // faint
  () => `<path d="M90 108 h18" stroke="${S}" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/><path d="M132 108 h18" stroke="${S}" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>`,
];

// EYES — avataaars-grade set. Hearts (the cupid signature), dizzy, crying,
// wink, squint-happy, surprised, closed-content, side-glance + a smitten theme.
const EYES = [
  // round & bright
  () => eyeO(98) + eyeO(142),
  // hearts (signature)
  () => heart(98, 126, 1.25, '#e8476b') + heart(142, 126, 1.25, '#e8476b'),
  // dizzy X-X
  () => xeye(98) + xeye(142),
  // crying
  () => eyeO(98, 10) + eyeO(142, 10) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy
  () => `<path d="M87 128 Q98 118 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 118 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised-wide
  () => `<circle cx="98" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="4.5" fill="${S}"/><circle cx="142" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="4.5" fill="${S}"/>`,
  // closed-content
  () => `<path d="M88 124 q10 8 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 124 q10 8 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side-glance
  () => `<ellipse cx="98" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="126" r="4.5" fill="${S}"/>`,
  // smitten (theme): a wink and a heart eye
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + heart(142, 126, 1.25, '#e8476b'),
];

// NOSE — tiny button noses around y146.
const NOSE = [
  () => '',
  () => `<circle cx="120" cy="146" r="2.6" fill="${S}"/>`,
  () => `<path d="M116 146 q4 3 8 0" fill="none" stroke="${S}" stroke-width="2.6" stroke-linecap="round"/>`,
  () => `<circle cx="116" cy="145" r="1.6" fill="${S}"/><circle cx="124" cy="145" r="1.6" fill="${S}"/>`,
];

// MOUTH — the full avataaars-grade set + a blowing-a-kiss and whistle theme.
// Takes (skin) for the puffed-cheek eating variant; the rest ignore it.
const MOUTH = [
  // smile
  () => `<path d="M104 164 Q120 180 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh (open, upper teeth)
  () => `<path d="M102 160 Q120 166 138 160 Q136 184 120 186 Q104 184 102 160 Z" fill="#c94f6d" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M105 162 q15 4 30 0 l-2 6 q-13 3 -26 0 Z" fill="#fff"/>`,
  // big toothy grin
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  // grimace (teeth grid)
  () => `<rect x="98" y="158" width="44" height="18" rx="7" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M110 158 v18 M120 158 v18 M130 158 v18" stroke="${S}" stroke-width="2"/><path d="M98 167 h44" stroke="${S}" stroke-width="2"/>`,
  // tongue-out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 167 Q113 181 121 181 Q130 181 129 167 Q121 172 114 167 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — too many chocolates (cartoonish stream over the chin)
  () => `<path d="M104 158 Q120 150 136 158 Q136 171 120 175 Q104 171 104 158 Z" fill="#8f3048" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M110 165 C107 178 106 190 109 199 Q120 206 131 199 C134 190 133 178 130 165 Q120 172 110 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="108" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="132" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // scream
  () => `<path d="M102 156 Q120 147 138 156 Q144 178 120 190 Q96 178 102 156 Z" fill="#5a1d28" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 183 Q120 175 132 183 Q120 189 108 183 Z" fill="#e5738a"/>`,
  // eating (puffed cheeks — takes skin)
  (c) => `<circle cx="96" cy="161" r="12" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="144" cy="161" r="12" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 166 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious line
  () => `<path d="M106 168 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy
  () => `<path d="M103 168 q5.5 -6 11 0 q5.5 6 11 0 q5.5 -6 11 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // blowing a kiss (theme): puckered lips + a floating heart
  () => `<path d="M112 166 Q120 160 128 166 Q124 174 120 174 Q116 174 112 166 Z" fill="#d7526e" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` + heart(143, 158, 0.75, '#e8476b'),
  // whistling (theme): a little 'o' with a music note
  () => `<ellipse cx="120" cy="168" rx="5.5" ry="7" fill="#a83a54" stroke="${S}" stroke-width="3"/><g stroke="${S}" stroke-width="2"><path d="M140 150 v12" stroke-linecap="round"/><ellipse cx="137" cy="162" rx="3.5" ry="2.6" fill="${S}"/></g>`,
];

// BLUSH — rosy cherub cheeks. Always present (the signature glow).
const BLUSH = [
  () => `<ellipse cx="80" cy="152" rx="12" ry="7" fill="#ff9aab" opacity="0.6"/><ellipse cx="160" cy="152" rx="12" ry="7" fill="#ff9aab" opacity="0.6"/>`,
  () => `<circle cx="80" cy="153" r="10" fill="#ff8fa3" opacity="0.55"/><circle cx="160" cy="153" r="10" fill="#ff8fa3" opacity="0.55"/><circle cx="76" cy="150" r="2.6" fill="#fff" opacity="0.6"/><circle cx="156" cy="150" r="2.6" fill="#fff" opacity="0.6"/>`,
  () => `<ellipse cx="80" cy="152" rx="13" ry="8" fill="#ffa9b8" opacity="0.55"/><ellipse cx="160" cy="152" rx="13" ry="8" fill="#ffa9b8" opacity="0.55"/><g fill="#ff7a95" opacity="0.5"><circle cx="80" cy="152" r="3"/><circle cx="160" cy="152" r="3"/></g>`,
];

// COLLAR — a soft toga drape over the shoulders with a heart clasp.
const shoulders = (c) => `<path d="M50 240 L54 212 C84 228 156 228 186 212 L190 240 Z" fill="${c}"/>`;
const sash = (c) => `<path d="M62 214 L176 236 L172 244 L58 222 Z" fill="${c}"/>`;
const COLLAR = [
  // white toga, soft fold, gold heart clasp
  () => gw(shoulders('#f6f2ea')) + `<path d="M96 216 Q120 228 144 216" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.4"/>` + heart(120, 214, 1.1, '#f4cf5e'),
  // cream toga with drape folds
  () => gw(shoulders('#efe7d8')) + `<g fill="none" stroke="${S}" stroke-width="2" opacity="0.35"><path d="M80 224 Q120 238 160 224"/><path d="M92 216 Q120 226 148 216"/></g>`,
  // soft pink toga, red heart clasp
  () => gw(shoulders('#fbdce6')) + heart(120, 214, 1.1, '#e8476b'),
  // lavender toga with a pink sash
  () => gw(shoulders('#e9e2fb')) + gw(sash('#f7b8cf')),
  // off-one-shoulder white toga with a gold pin
  () => gw(shoulders('#f6f2ea')) + `<path d="M120 214 L98 240 L122 240 Z" fill="#e7ddc9" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="150" cy="218" r="4" fill="#f4cf5e" stroke="${S}" stroke-width="2"/>`,
];

// ACCESSORY — love props by the shoulders. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // bow & heart-tipped arrow held by the shoulder
  () => `<g transform="translate(198 194) rotate(20)"><path d="M0 -26 Q14 0 0 26" fill="none" stroke="#9b6a34" stroke-width="4.5" stroke-linecap="round"/><path d="M2 -25 L2 25" stroke="#efe6d2" stroke-width="1.6"/><path d="M-20 0 L12 0" stroke="#8a5a2a" stroke-width="3" stroke-linecap="round"/><path d="M12 -4 L20 0 L12 4 Z" fill="#efe6d2" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/></g>` + heart(160, 202, 0.7, '#e8476b'),
  // a love-letter with a heart seal
  () => `<g transform="translate(42 210) rotate(-8)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-20" y="-14" width="40" height="28" rx="3" fill="#fffdf6"/><path d="M-20 -14 L0 3 L20 -14" fill="none"/></g>` + heart(38, 214, 0.7, '#e8476b'),
  // a box of chocolates
  () => `<g transform="translate(44 212)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-20" y="-6" width="40" height="22" rx="3" fill="#c94f6d"/><rect x="-20" y="-14" width="40" height="9" rx="2" fill="#e0728c"/></g>` + heart(44, -5 + 212, 0.6, '#fff') + `<g fill="#5a3420"><circle cx="34" cy="216" r="3"/><circle cx="46" cy="220" r="3"/><circle cx="54" cy="214" r="3"/></g>`,
  // a single rose
  () => `<g transform="translate(198 202) rotate(14)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M0 -8 L0 22" stroke="#3a7d44" stroke-width="4"/><circle cx="0" cy="-16" r="10" fill="#e23b5a"/><path d="M-10 -16 Q0 -26 10 -16 Q0 -10 -10 -16 Z" fill="#c92f4c"/><path d="M0 4 q12 -3 15 -14 q-13 2 -15 14 Z" fill="#4a9a54"/></g>`,
  // a quiver of heart-arrows
  () => `<g transform="translate(198 202) rotate(10)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-12" y="-4" width="24" height="40" rx="9" fill="#8a5a2a"/><g stroke="#efe6d2" stroke-width="3" stroke-linecap="round"><path d="M-6 -4 L-6 -22"/><path d="M0 -4 L0 -26"/><path d="M6 -4 L6 -20"/></g></g>` + heart(192, 178, 0.5, '#e8476b') + heart(198, 174, 0.5, '#ff6f92') + heart(204, 180, 0.5, '#e8476b'),
];

// HEARTS — floating hearts drifting around the scene. Mostly none.
const HEARTS = [
  () => '',
  () => '',
  () => heart(40, 62, 0.9, '#ff5c85') + heart(206, 76, 0.75, '#ff7a9c') + heart(196, 40, 0.55, '#ff93ad'),
  () => heart(34, 150, 0.7, '#ff6f92') + heart(28, 120, 0.55, '#ff89a6') + heart(40, 92, 0.4, '#ffa3ba'),
  () => spark(46, 60, 1, '#fff2c8', '0.9') + heart(206, 66, 0.7, '#ff6f92') + spark(198, 100, 0.8, '#fff2c8', '0.8') + heart(40, 100, 0.5, '#ff89a6'),
  () => heart(42, 58, 1.1, '#ff5c85') + heart(200, 60, 1, '#ff6f92'),
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, wingColor: WINGC, haloColor: HALOC, wings: WINGS, hair: HAIR, halo: HALO, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, blush: BLUSH, collar: COLLAR, accessory: ACCESSORY, hearts: HEARTS };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const wingc = p('wingColor');
  const haloc = p('haloColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('wings')(wingc),
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(),
    p('blush')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    // No headwear hides the hair — the halo floats in front so it stays visible.
    p('hair')(hairc),
    p('halo')(haloc),
    p('accessory')(),
    p('hearts')(),
  ];
  return svgDoc(options.size, layers);
}
