/*!
 * "bunny" — seed-composed 2D avatar style. Flat, bold-outline CUTE RABBITS,
 * front-facing. All parts authored on the shared template (viewBox 0 0 240 240,
 * face at cx=120) so every combo lines up: eyes cy≈124 (cx 98/142), a tiny pink
 * twitchy NOSE ~y144, buck TEETH + mouth ~y160, and the signature tall floppy /
 * upright EARS rising toward y≈16 with pink inner ear. Signature variety is fur
 * color + ear shape + fur PATTERN + whiskers, plus avataaars-grade expressions
 * (carrot-nibble, buck-tooth grin, hearts, twitchy-nose wink). Add entries to any
 * array for more.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('bunny');
const S = '#3a2c26';
const W = 4;
const INNER = '#f6bcc8'; // pink inner-ear / nose

// 10 fur tones — white, cream, tan-cream, light grey, grey, golden tan, brown,
// chestnut, dark brown, black (dutch-spotted & lop-cream come from PATTERN).
const FUR = ['#f6f3ec', '#f0e4cf', '#e7cfa8', '#c8ccd2', '#9aa3ac', '#d9ad6a', '#b98a54', '#8a5a3c', '#6f4a34', '#3b3a3c'];
// Dark/warm accents for spots, patches, points (blended over fur so always read).
const MARK = ['#6f4a34', '#3b3a3c', '#8a5a3c', '#9aa3ac', '#5c3a21', '#7a5330'];
// Bow / flower / party-hat accents.
const ACCENT = ['#e0507a', '#f2a1c0', '#f2c14e', '#8ecae6', '#b892e0', '#7bd88f', '#f6935c'];
// 13 spring backgrounds — meadow greens, spring pinks, lavender, sky, cream…
const BG = ['#e3f4e6', '#dcfce7', '#d1fae5', '#fce7f3', '#ffe0ec', '#f3e8ff', '#ede9fe', '#dbeafe', '#e0f2fe', '#fdf3e2', '#fef9c3', '#ffedd5', '#e2e8f0'];

// Shared head oval (fur-colored). Ears layer on top.
const head = (fur) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${fur}" stroke="${S}" stroke-width="${W}"/>`;

// --- expression building blocks (shared eye anchors: cy 124, cx 98 / 142) ---
const eye = (cx, r = 10) =>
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

// EYES — avataaars-grade set: round, hearts, dizzy X-X, crying, twitchy wink,
// squint-happy, surprised, closed-content, side-glance, sleepy.
const EYES = [
  () => eye(98) + eye(142),
  () => heart(98, 124) + heart(142, 124),
  () => xeye(98, 124) + xeye(142, 124),
  () => eye(98) + eye(142) + tear(92) + tear(150),
  () => `<path d="M87 124 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eye(142),
  () => `<path d="M87 127 Q98 117 109 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 127 Q142 117 153 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="97" cy="124" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="126" r="5" fill="${S}"/><circle cx="143" cy="124" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="126" r="5" fill="${S}"/>`,
  () => `<path d="M88 121 Q98 131 108 121" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 121 Q142 131 152 121" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="98" cy="124" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="102" cy="125" r="5.5" fill="${S}"/><circle cx="142" cy="124" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="146" cy="125" r="5.5" fill="${S}"/>`,
  () => `<path d="M86 122 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M89 129 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M130 122 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M133 129 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// EARS — the signature. Tall upright / floppy lop / folded, all with a pink inner
// ear. Takes (fur, inner). Drawn on top of the head so the bases tuck onto it.
const EARS = [
  // upright, gentle outward lean
  (f, i) =>
    `<g transform="rotate(-9 98 62)"><ellipse cx="98" cy="40" rx="13" ry="30" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="98" cy="43" rx="6" ry="21" fill="${i}"/></g>` +
    `<g transform="rotate(9 142 62)"><ellipse cx="142" cy="40" rx="13" ry="30" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="142" cy="43" rx="6" ry="21" fill="${i}"/></g>`,
  // tall alert (taller, straighter)
  (f, i) =>
    `<g transform="rotate(-4 100 62)"><ellipse cx="100" cy="38" rx="12" ry="31" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="100" cy="41" rx="5.5" ry="22" fill="${i}"/></g>` +
    `<g transform="rotate(4 140 62)"><ellipse cx="140" cy="38" rx="12" ry="31" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="140" cy="41" rx="5.5" ry="22" fill="${i}"/></g>`,
  // wide rounded
  (f, i) =>
    `<g transform="rotate(-12 98 60)"><ellipse cx="98" cy="46" rx="16" ry="26" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="98" cy="49" rx="8" ry="18" fill="${i}"/></g>` +
    `<g transform="rotate(12 142 60)"><ellipse cx="142" cy="46" rx="16" ry="26" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="142" cy="49" rx="8" ry="18" fill="${i}"/></g>`,
  // splayed outward
  (f, i) =>
    `<g transform="rotate(-26 100 64)"><ellipse cx="100" cy="42" rx="12" ry="29" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="100" cy="45" rx="5.5" ry="20" fill="${i}"/></g>` +
    `<g transform="rotate(26 140 64)"><ellipse cx="140" cy="42" rx="12" ry="29" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="140" cy="45" rx="5.5" ry="20" fill="${i}"/></g>`,
  // both lop (hanging beside the head)
  (f, i) =>
    `<path d="M98 62 C72 54 48 74 50 110 C51 132 68 142 80 133 C94 122 96 90 102 66 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M95 72 C77 68 64 84 66 108 C67 122 77 128 85 121 C93 112 92 92 97 76 Z" fill="${i}"/>` +
    `<path d="M142 62 C168 54 192 74 190 110 C189 132 172 142 160 133 C146 122 144 90 138 66 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M145 72 C163 68 176 84 174 108 C173 122 163 128 155 121 C147 112 148 92 143 76 Z" fill="${i}"/>`,
  // one up, one flopped
  (f, i) =>
    `<g transform="rotate(-8 98 62)"><ellipse cx="98" cy="40" rx="13" ry="30" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="98" cy="43" rx="6" ry="21" fill="${i}"/></g>` +
    `<path d="M142 62 C168 54 192 74 190 110 C189 132 172 142 160 133 C146 122 144 90 138 66 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M145 72 C163 68 176 84 174 108 C173 122 163 128 155 121 C147 112 148 92 143 76 Z" fill="${i}"/>`,
  // folded tips
  (f, i) =>
    `<g transform="rotate(-8 98 62)"><ellipse cx="98" cy="46" rx="12" ry="26" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="98" cy="50" rx="6" ry="17" fill="${i}"/><path d="M86 32 Q98 20 110 32 Q98 42 86 32 Z" fill="${f}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/></g>` +
    `<g transform="rotate(8 142 62)"><ellipse cx="142" cy="46" rx="12" ry="26" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="142" cy="50" rx="6" ry="17" fill="${i}"/><path d="M130 32 Q142 20 154 32 Q142 42 130 32 Z" fill="${f}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/></g>`,
  // sideways / airplane
  (f, i) =>
    `<g transform="rotate(-42 102 64)"><ellipse cx="102" cy="44" rx="12" ry="27" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="102" cy="47" rx="5.5" ry="19" fill="${i}"/></g>` +
    `<g transform="rotate(42 138 64)"><ellipse cx="138" cy="44" rx="12" ry="27" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="138" cy="47" rx="5.5" ry="19" fill="${i}"/></g>`,
  // short (young bunny)
  (f, i) =>
    `<g transform="rotate(-10 98 62)"><ellipse cx="98" cy="52" rx="12" ry="20" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="98" cy="55" rx="5.5" ry="13" fill="${i}"/></g>` +
    `<g transform="rotate(10 142 62)"><ellipse cx="142" cy="52" rx="12" ry="20" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="142" cy="55" rx="5.5" ry="13" fill="${i}"/></g>`,
];

// PATTERN — fur markings on the face. Takes (mark). Drawn under the features.
const PATTERN = [
  // solid
  () => '',
  // dutch-spotted — white blaze down the face + white muzzle
  () => `<path d="M120 46 C113 76 113 116 116 150 L124 150 C127 116 127 76 120 46 Z" fill="#f8f5ef" opacity="0.92" stroke="${S}" stroke-width="2"/>` +
    `<path d="M120 150 C104 150 96 166 100 182 C98 192 104 200 112 202 L128 202 C136 200 142 192 140 182 C144 166 136 150 120 150 Z" fill="#f8f5ef" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // spots
  (m) => `<g fill="${m}" opacity="0.5"><circle cx="78" cy="92" r="7"/><circle cx="162" cy="92" r="7"/><circle cx="70" cy="128" r="6"/><circle cx="170" cy="128" r="6"/><circle cx="120" cy="80" r="6"/></g>`,
  // dark eye-mask points
  (m) => `<g fill="${m}" opacity="0.34"><ellipse cx="98" cy="120" rx="20" ry="16"/><ellipse cx="142" cy="120" rx="20" ry="16"/></g>`,
  // lop-cream white muzzle
  () => `<ellipse cx="120" cy="158" rx="30" ry="26" fill="#f8f5ef" opacity="0.85"/>`,
  // big patch over one eye
  (m) => `<path d="M132 96 C160 92 178 108 172 132 C150 146 128 138 126 116 Z" fill="${m}" opacity="0.5"/>`,
  // forehead diamond
  (m) => `<path d="M120 60 L132 82 L120 104 L108 82 Z" fill="${m}" opacity="0.45"/>`,
  // cheek freckle dots
  (m) => `<g fill="${m}" opacity="0.5"><circle cx="88" cy="150" r="2.4"/><circle cx="96" cy="156" r="2.4"/><circle cx="80" cy="158" r="2.4"/><circle cx="152" cy="150" r="2.4"/><circle cx="144" cy="156" r="2.4"/><circle cx="160" cy="158" r="2.4"/></g>`,
];

// NOSE — a tiny pink twitchy nose ~y144, with a philtrum to the buck teeth.
const NOSE = [
  () => `<path d="M114 141 Q120 137 126 141 Q124 148 120 151 Q116 148 114 141 Z" fill="${INNER}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M120 151 v3" stroke="${S}" stroke-width="2"/>`,
  () => `<path d="M114 142 L126 142 L120 150 Z" fill="${INNER}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M120 150 v4" stroke="${S}" stroke-width="2"/>`,
  // twitching — nose with little motion ticks
  () => `<path d="M114 141 Q120 137 126 141 Q124 148 120 151 Q116 148 114 141 Z" fill="${INNER}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><g stroke="${S}" stroke-width="1.5" stroke-linecap="round" opacity="0.5"><path d="M106 137 q-4 -1 -6 1"/><path d="M134 137 q4 -1 6 1"/></g>`,
  // heart nose
  () => `<path d="M120 150 C114 142 105 143 105 149 C105 155 114 158 120 162 C126 158 135 155 135 149 C135 143 126 142 120 150 Z" fill="${INNER}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

// Two front buck teeth just under the nose — the rabbit signature.
const buck = `<g fill="#fff" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M114.5 154 h5 v9 q-2.5 2.5 -5 0 Z"/><path d="M120.5 154 h5 v9 q-2.5 2.5 -5 0 Z"/></g>`;

// MOUTH — avataaars-grade set incl. buck-tooth grin & carrot-nibble (theme),
// vomit, scream, tongue-out, grimace, sad, serious, disbelief wavy, big laugh.
const MOUTH = [
  // buck smile (theme)
  () => buck + `<path d="M107 166 Q120 175 133 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big buck grin (theme)
  () => `<path d="M100 162 Q120 174 140 162 Q136 184 120 186 Q104 184 100 162 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/>` +
    `<g fill="#fff" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M112 161 h7 v13 q-3.5 3 -7 0 Z"/><path d="M120 161 h7 v13 q-3.5 3 -7 0 Z"/></g>`,
  // tongue out
  () => `<path d="M106 162 Q120 172 134 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 167 C113 182 127 182 126 167 Q120 172 114 167 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // grimace — teeth grid
  () => `<rect x="100" y="158" width="40" height="17" rx="7" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M110 158 v17 M120 158 v17 M130 158 v17" stroke="${S}" stroke-width="2"/><path d="M100 166 h40" stroke="${S}" stroke-width="2"/>`,
  // eating a carrot (theme) — nibbling the tip, buck teeth biting
  () => `<g transform="translate(120 176) rotate(-6)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-8 -12 L8 -12 L2 30 Q0 35 -2 30 Z" fill="#f0912e"/><path d="M-4 -2 l7 2 M-4 8 l7 2 M-4 18 l6 2" fill="none" stroke="#c86a1e" stroke-width="2"/><g fill="#5fae4a"><path d="M-8 -12 Q-14 -24 -6 -28 Q-2 -18 0 -14 Z"/><path d="M0 -14 Q1 -28 8 -30 Q9 -18 5 -13 Z"/></g></g>` +
    `<g fill="#fff" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M113 158 h6 v9 q-3 2.5 -6 0 Z"/><path d="M120 158 h6 v9 q-3 2.5 -6 0 Z"/></g>`,
  // vomit — dough-green stream over the chin
  () => `<path d="M104 158 Q120 150 136 158 Q136 172 120 176 Q104 172 104 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M110 165 C107 178 106 190 109 199 Q120 207 131 199 C134 190 133 178 130 165 Q120 172 110 165 Z" fill="#8fce4a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="115" cy="186" rx="2.6" ry="3.4" fill="#6fae37"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#6fae37"/>`,
  // scream — big dark open mouth
  () => `<path d="M102 156 Q120 148 138 156 Q144 178 120 192 Q96 178 102 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M110 184 Q120 176 130 184 Q120 190 110 184 Z" fill="#e5738a"/>`,
  // sad frown
  () => `<path d="M106 174 Q120 160 134 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M106 167 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M104 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh — open, buck teeth on top
  () => `<path d="M98 160 Q120 170 142 160 Q140 186 120 190 Q100 186 98 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 178 Q120 172 136 178 Q120 186 104 178 Z" fill="#e5738a"/>` +
    `<g fill="#fff" stroke="${S}" stroke-width="2"><path d="M113 160 h7 v9 h-7 Z"/><path d="M120 160 h7 v9 h-7 Z"/></g>`,
  // buck-tooth nibble (theme) — tiny nibbling mouth with twitch ticks
  () => buck + `<path d="M112 167 q8 4 16 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><g stroke="${S}" stroke-width="1.5" stroke-linecap="round" opacity="0.5"><path d="M138 160 q5 -2 8 0"/><path d="M138 168 q5 2 8 0"/></g>`,
];

const WHISKERS = [
  () => '',
  () => `<g stroke="${S}" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.75"><path d="M92 150 L58 144"/><path d="M92 157 L56 157"/><path d="M92 164 L58 170"/><path d="M148 150 L182 144"/><path d="M148 157 L184 157"/><path d="M148 164 L182 170"/></g>`,
  () => `<g stroke="${S}" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.7"><path d="M96 152 L64 148"/><path d="M96 160 L62 164"/><path d="M144 152 L176 148"/><path d="M144 160 L178 164"/></g>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="80" cy="150" rx="10" ry="5.5" fill="#ff9aa2" opacity="0.6"/><ellipse cx="160" cy="150" rx="10" ry="5.5" fill="#ff9aa2" opacity="0.6"/>`,
  () => `<circle cx="80" cy="152" r="8" fill="#ff8fa3" opacity="0.55"/><circle cx="160" cy="152" r="8" fill="#ff8fa3" opacity="0.55"/><circle cx="77" cy="149" r="2.5" fill="#fff" opacity="0.6"/><circle cx="157" cy="149" r="2.5" fill="#fff" opacity="0.6"/>`,
];

// TOPPER — things on / above the head. Takes (accent). Mostly none.
const TOPPER = [
  () => '',
  () => '',
  // flower crown across the forehead
  (a) => `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round">` +
    [[80, 60], [100, 54], [120, 52], [140, 54], [160, 60]].map(([x, y]) =>
      `<g transform="translate(${x} ${y})" fill="${a}">${[0, 72, 144, 216, 288].map((deg) => `<ellipse cx="0" cy="-6" rx="3.6" ry="5.4" transform="rotate(${deg})"/>`).join('')}<circle cx="0" cy="0" r="3" fill="#f2c14e"/></g>`).join('') +
    `</g>`,
  // bow off to one side
  (a) => `<g transform="translate(150 52)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 0 L-18 -10 L-18 10 Z" fill="${a}"/><path d="M0 0 L18 -10 L18 10 Z" fill="${a}"/><circle cx="0" cy="0" r="4.5" fill="${a}"/></g>`,
  // party hat between the ears (single cone — hat rule)
  (a) => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M120 6 L104 48 L136 48 Z" fill="${a}"/><path d="M108 40 h24" stroke="#ffffff" stroke-width="2.5" opacity="0.6"/></g><circle cx="120" cy="6" r="4.5" fill="#f2c14e" stroke="${S}" stroke-width="2"/>`,
  // tiny crown (bunny prince) between the ears
  () => `<g transform="translate(120 40)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-18 8 L-18 -8 L-9 0 L0 -12 L9 0 L18 -8 L18 8 Z" fill="#f2c14e"/><circle cx="0" cy="-12" r="2.4" fill="#e0507a"/></g>`,
  // sunflower tucked behind an ear
  () => `<g transform="translate(84 58)" stroke="${S}" stroke-width="2" stroke-linejoin="round"><g fill="#f4b942">${[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => `<ellipse cx="0" cy="-10" rx="4" ry="6.5" transform="rotate(${deg})"/>`).join('')}</g><circle cx="0" cy="0" r="6" fill="#8a5a2a"/></g>`,
];

// PROP — a little something held by the corner. Mostly none.
const PROP = [
  () => '',
  () => '',
  // a carrot held at the lower-right
  () => `<g transform="translate(176 176) rotate(24)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-11 -22 L11 -22 L2 34 Q0 40 -2 34 Z" fill="#f0912e"/><path d="M-6 -8 l9 3 M-6 4 l9 3 M-6 16 l8 3" fill="none" stroke="#c86a1e" stroke-width="2"/><g fill="#5fae4a"><path d="M-11 -22 Q-18 -36 -8 -40 Q-4 -30 -2 -24 Z"/><path d="M0 -24 Q0 -40 8 -42 Q10 -30 6 -24 Z"/><path d="M2 -24 Q12 -34 18 -28 Q10 -22 4 -22 Z"/></g></g>`,
  // a decorated easter egg lower-left
  () => `<g transform="translate(56 182) rotate(-12)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M0 -26 C14 -26 20 -6 20 6 C20 20 11 30 0 30 C-11 30 -20 20 -20 6 C-20 -6 -14 -26 0 -26 Z" fill="#8ecae6"/><path d="M-19 2 Q0 12 19 2" fill="none" stroke="#e0507a" stroke-width="3"/><path d="M-17 14 Q0 22 17 14" fill="none" stroke="#f2c14e" stroke-width="3"/><g fill="#fff"><circle cx="-6" cy="-10" r="2.2"/><circle cx="6" cy="-14" r="2.2"/><circle cx="0" cy="-4" r="2.2"/></g></g>`,
  // a lucky four-leaf clover lower-right
  () => `<g transform="translate(178 190)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round" fill="#5fae4a"><path d="M0 0 C-10 -14 -22 -4 -12 4 C-4 8 0 2 0 0 Z"/><path d="M0 0 C14 -10 22 2 10 8 C2 10 0 2 0 0 Z"/><path d="M0 0 C-2 14 12 18 12 6 C11 0 4 -2 0 0 Z"/><path d="M0 0 C-14 8 -10 22 -2 14 C2 8 2 2 0 0 Z"/></g><path d="M178 196 L176 216" stroke="#3f8f3a" stroke-width="2.5" fill="none"/>`,
  // a daisy lower-left
  () => `<g transform="translate(58 190)" stroke="${S}" stroke-width="2" stroke-linejoin="round"><g fill="#fff">${[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => `<ellipse cx="0" cy="-11" rx="4.2" ry="7" transform="rotate(${deg})"/>`).join('')}</g><circle cx="0" cy="0" r="6" fill="#f2c14e"/></g><path d="M58 198 L54 218" stroke="#3f8f3a" stroke-width="2.5" fill="none"/>`,
];

const CATS = { bg: BG, fur: FUR, patternColor: MARK, accentColor: ACCENT, ears: EARS, pattern: PATTERN, eyes: EYES, nose: NOSE, mouth: MOUTH, whiskers: WHISKERS, blush: BLUSH, topper: TOPPER, prop: PROP };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const fur = p('fur');
  const mark = p('patternColor');
  const accent = p('accentColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    head(fur),
    p('pattern')(mark),
    p('blush')(),
    p('whiskers')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('ears')(fur, INNER),
    p('topper')(accent),
    p('prop')(),
  ];
  return svgDoc(options.size, layers);
}
