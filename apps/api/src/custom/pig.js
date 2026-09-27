/*!
 * "pig" — seed-composed 2D avatar style. Flat, bold-outline CUTE PIGS,
 * front-facing. Every part is authored on the shared template (viewBox
 * 0 0 240 240, face at cx=120) so any ear + snout + expression lines up:
 * eyes cy≈116 (cx 97/143), the signature round SNOUT with two nostrils
 * centered ~y150, mouth just below ~y173, floppy triangle EARS on top.
 * The signature variety is skin tone + ear shape + snout style + rosy
 * cheeks + a curly-tail tip, plus avataaars-grade expressions (snorty
 * grin, mud-happy, hearts, squeal, vomit). Add entries to any array.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('pig');
const S = '#3a2a2a';
const W = 4;
const INNER = '#ef8fa6'; // pink inner-ear
const NOSTRIL = '#6e4148';

// 12 skin tones — classic pink, ginger, black, grey, sandy…
const SKIN = ['#f9b3c7', '#f7a8be', '#f6c9b8', '#e88fa6', '#d98a5a', '#c77b4a', '#5c5150', '#3f3a3a', '#9aa0a6', '#b7bcc2', '#e6c8a0', '#dcb589'];
// Dark/warm accents for spots & patches (blended over skin so always read).
const MARK = ['#5c4a48', '#3f3634', '#7a5a52', '#8a6a5c', '#caa07a', '#6a5f5e'];
// 16 cozy backdrops — farm pink, mud brown, meadow, sky, barn red, hay…
const BG = ['#fde4ee', '#fbd0e0', '#f7c8d8', '#e8d5c0', '#d9b99b', '#c9a883', '#d6f0d0', '#c3e8b8', '#dcfce7', '#dbeafe', '#cfe8f7', '#bfe3ef', '#f4b6ae', '#e89a90', '#fef3c7', '#fff7d6'];
// Accent for hats / neckwear / props.
const ACCENT = ['#d64545', '#2e86de', '#5b8c5a', '#8e5db0', '#e08a2e', '#3aa6a6', '#d8617f', '#e0a000'];

const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

// Snout is always pink even on black/grey/ginger pigs; pinker pigs get a
// deeper rose so the snout reads against the face.
const PINKISH = new Set(['#f9b3c7', '#f7a8be', '#f6c9b8', '#e88fa6']);
const snoutColor = (s) => PINKISH.has(s) ? '#ef7f9c' : '#f0a6ba';

const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// --- expression building blocks (shared eye anchors: cy 116, cx 97 / 143) ---
const eyeO = (cx, r = 10) =>
  `<circle cx="${cx}" cy="116" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="117" r="5" fill="${S}"/><circle cx="${cx - 2}" cy="113" r="1.8" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 130 C${cx - 4} 140 ${cx - 4} 146 ${cx} 148 C${cx + 4} 146 ${cx + 4} 140 ${cx} 130 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set incl. hearts, dizzy X-X, crying, wink,
// squint-happy, surprised, closed-content, side-glance.
const EYES = [
  // round open
  () => eyeO(97) + eyeO(143),
  // hearts — smitten
  () => heart(97, 116) + heart(143, 116),
  // dizzy X-X
  () => xeye(97, 116) + xeye(143, 116),
  // crying — round eyes with blue tears
  () => eyeO(97) + eyeO(143) + tear(91) + tear(149),
  // wink
  () => `<path d="M86 118 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(143),
  // squint-happy ^ ^
  () => `<path d="M86 118 Q97 108 108 118" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 118 Q143 108 154 118" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => eyeO(97, 13) + eyeO(143, 13),
  // closed content arcs
  () => `<path d="M87 113 Q97 122 107 113" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M133 113 Q143 122 153 113" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  () => `<circle cx="97" cy="116" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="102" cy="117" r="5" fill="${S}"/><circle cx="143" cy="116" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="148" cy="117" r="5" fill="${S}"/>`,
  // sleepy half-lidded
  () => `<path d="M86 114 q11 6 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M88 120 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M132 114 q11 6 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M134 120 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// EARS — floppy triangle pig ears, the signature variety. Takes (skin, inner).
// Rooted at the head top (~y60), tips kept above the eyes so they can also
// peek out below a hat brim.
const EARS = [
  // classic floppy — drooping outward
  (f, i) => `<path d="M96 62 L54 54 L74 98 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M144 62 L186 54 L166 98 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M90 66 L66 61 L78 86 Z" fill="${i}"/><path d="M150 66 L174 61 L162 86 Z" fill="${i}"/>`,
  // perky upright triangle
  (f, i) => `<path d="M94 62 L66 22 L110 56 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M146 62 L174 22 L130 56 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M92 58 L74 34 L102 52 Z" fill="${i}"/><path d="M148 58 L166 34 L138 52 Z" fill="${i}"/>`,
  // big floppy — larger, drooping low
  (f, i) => `<path d="M98 58 L48 52 L70 104 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M142 58 L192 52 L170 104 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M92 62 L64 58 L76 92 Z" fill="${i}"/><path d="M148 62 L176 58 L164 92 Z" fill="${i}"/>`,
  // rounded floppy tips
  (f, i) => `<path d="M96 62 C72 46 54 52 56 70 C58 88 78 98 90 90 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M144 62 C168 46 186 52 184 70 C182 88 162 98 150 90 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M90 66 C74 56 64 60 66 72 C68 84 80 88 86 82 Z" fill="${i}"/><path d="M150 66 C166 56 176 60 174 72 C172 84 160 88 154 82 Z" fill="${i}"/>`,
  // one perky, one flopped
  (f, i) => `<path d="M94 62 L66 22 L110 56 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M92 58 L74 34 L102 52 Z" fill="${i}"/><path d="M142 58 L192 52 L170 104 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M148 62 L176 58 L164 92 Z" fill="${i}"/>`,
  // small alert
  (f, i) => `<path d="M96 60 L76 30 L108 54 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M144 60 L164 30 L132 54 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M94 56 L82 38 L102 50 Z" fill="${i}"/><path d="M146 56 L158 38 L138 50 Z" fill="${i}"/>`,
  // wide-set low floppy
  (f, i) => `<path d="M90 66 L46 64 L70 100 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M150 66 L194 64 L170 100 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M86 68 L60 66 L74 90 Z" fill="${i}"/><path d="M154 68 L180 66 L166 90 Z" fill="${i}"/>`,
];

// PATTERN — fur markings on the face. Takes (mark). Drawn under the features.
const PATTERN = [
  // solid
  () => '',
  // spotted pink/black — scattered dark blobs
  (m) => `<g fill="${m}" opacity="0.5"><ellipse cx="82" cy="96" rx="14" ry="11"/><ellipse cx="158" cy="150" rx="12" ry="9"/><ellipse cx="150" cy="92" rx="8" ry="7"/><ellipse cx="78" cy="150" rx="9" ry="7"/></g>`,
  // dark patch over one eye + ear
  (m) => `<path d="M60 96 C56 68 80 52 102 58 C120 64 120 86 110 100 C96 112 70 112 60 96 Z" fill="${m}" opacity="0.55"/>`,
  // saddle band across the back / crown
  (m) => `<path d="M58 94 C58 74 90 62 120 62 C150 62 182 74 182 94 Q120 80 58 94 Z" fill="${m}" opacity="0.4"/>`,
  // lighter belly / muzzle
  () => `<path d="M120 150 C102 150 92 170 98 186 Q120 196 142 186 C148 170 138 150 120 150 Z" fill="#ffffff" opacity="0.35"/>`,
  // speckles
  (m) => `<g fill="${m}" opacity="0.5"><circle cx="80" cy="100" r="4"/><circle cx="160" cy="100" r="4"/><circle cx="70" cy="130" r="4"/><circle cx="170" cy="130" r="4"/><circle cx="86" cy="150" r="3.5"/><circle cx="154" cy="150" r="3.5"/></g>`,
];

// SNOUT — the signature big round snout with two nostrils. Several styles,
// always present (equally weighted). Takes the snout color.
const nostrils = (dx, ry) =>
  `<ellipse cx="${120 - dx}" cy="150" rx="2.7" ry="${ry}" fill="${NOSTRIL}"/><ellipse cx="${120 + dx}" cy="150" rx="2.7" ry="${ry}" fill="${NOSTRIL}"/>`;
const SNOUT = [
  // round classic
  (sn) => `<ellipse cx="120" cy="150" rx="16" ry="13" fill="${sn}" stroke="${S}" stroke-width="${W}"/>${nostrils(7, 5)}<ellipse cx="113" cy="144" rx="4" ry="2" fill="#fff" opacity="0.35"/>`,
  // wide oval
  (sn) => `<ellipse cx="120" cy="150" rx="20" ry="12" fill="${sn}" stroke="${S}" stroke-width="${W}"/>${nostrils(9, 5)}`,
  // tall oval
  (sn) => `<ellipse cx="120" cy="150" rx="14" ry="15" fill="${sn}" stroke="${S}" stroke-width="${W}"/>${nostrils(6, 6)}`,
  // big round
  (sn) => `<ellipse cx="120" cy="150" rx="18" ry="15" fill="${sn}" stroke="${S}" stroke-width="${W}"/>${nostrils(8, 6)}<ellipse cx="112" cy="143" rx="5" ry="2.5" fill="#fff" opacity="0.35"/>`,
  // upturned / heart-topped
  (sn) => `<path d="M104 150 C104 140 112 138 120 144 C128 138 136 140 136 150 C136 160 128 165 120 165 C112 165 104 160 104 150 Z" fill="${sn}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>${nostrils(7, 5)}`,
  // tilted
  (sn) => `<g transform="rotate(-6 120 150)"><ellipse cx="120" cy="150" rx="17" ry="12" fill="${sn}" stroke="${S}" stroke-width="${W}"/>${nostrils(8, 5)}</g>`,
];

// MOUTH — avataaars-grade set, drawn just below the snout (~y173). Takes
// (skin) for the puffed-cheek eating variant. Index 5 vomit, 6 squeal.
const MOUTH = [
  // smile
  () => `<path d="M106 171 Q120 181 134 171" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh — open mouth
  () => `<path d="M104 170 Q120 176 136 170 Q134 190 120 192 Q106 190 104 170 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 186 Q120 181 132 186 Q120 191 108 186 Z" fill="#e5738a"/>`,
  // tongue out
  () => `<path d="M106 170 Q120 180 134 170" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 175 Q113 188 122 188 Q131 188 130 175 Q122 180 114 175 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // grimace — teeth grid
  () => `<rect x="100" y="167" width="40" height="16" rx="7" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M110 167 v16 M120 167 v16 M130 167 v16" stroke="${S}" stroke-width="2"/><path d="M100 175 h40" stroke="${S}" stroke-width="2"/>`,
  // eating / chewing — puffed cheeks (takes skin)
  (c) => `<circle cx="90" cy="170" r="11" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="150" cy="170" r="11" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M107 173 q7 6 13 0 q7 6 13 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // vomit — dough-green stream over the chin (index 5)
  () => `<path d="M106 168 Q120 162 134 168 Q134 180 120 184 Q106 180 106 168 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M111 176 C108 188 107 198 110 205 Q120 210 130 205 C133 198 132 188 129 176 Q120 182 111 176 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="115" cy="194" rx="2.4" ry="3" fill="#7cc94e"/><ellipse cx="126" cy="200" rx="2.2" ry="2.8" fill="#7cc94e"/>`,
  // squeal / scream — huge dark open mouth (index 6)
  () => `<path d="M104 166 Q120 158 136 166 Q142 184 120 196 Q98 184 104 166 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M110 188 Q120 180 130 188 Q120 193 110 188 Z" fill="#e5738a"/>`,
  // sad frown
  () => `<path d="M106 179 Q120 167 134 179" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M108 174 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M106 174 q5 -6 11 0 t11 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // snorty grin (theme) — wide grin with two little snort puffs by the snout
  () => `<path d="M102 170 Q120 184 138 170" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><g fill="#bcd9ef" opacity="0.85" stroke="${S}" stroke-width="1.5"><circle cx="95" cy="150" r="3.5"/><circle cx="145" cy="150" r="3.5"/></g>`,
  // little open "oh"
  () => `<ellipse cx="120" cy="174" rx="7" ry="9" fill="#a5283b" stroke="${S}" stroke-width="4"/>`,
];

// MUD — pigs love mud! Splats on the cheeks / forehead (mud-happy theme).
const MUD = [
  () => '',
  () => '',
  // cheek splats
  () => `<g fill="#6b4a2f" opacity="0.8"><ellipse cx="76" cy="150" rx="9" ry="6"/><ellipse cx="164" cy="150" rx="8" ry="5"/><circle cx="66" cy="142" r="2.4"/><circle cx="86" cy="160" r="2.2"/><circle cx="174" cy="158" r="2.2"/></g>`,
  // forehead + cheek smudge
  () => `<g fill="#6b4a2f" opacity="0.78"><ellipse cx="100" cy="92" rx="11" ry="6"/><circle cx="140" cy="96" r="3.4"/><ellipse cx="70" cy="146" rx="7" ry="5"/><circle cx="86" cy="138" r="2.2"/></g>`,
];

// BLUSH — the signature rosy cheeks (only one "none" so they show often).
const BLUSH = [
  () => '',
  () => `<ellipse cx="80" cy="154" rx="10" ry="6" fill="#ff8fa3" opacity="0.6"/><ellipse cx="160" cy="154" rx="10" ry="6" fill="#ff8fa3" opacity="0.6"/>`,
  () => `<circle cx="80" cy="155" r="9" fill="#ff8095" opacity="0.55"/><circle cx="160" cy="155" r="9" fill="#ff8095" opacity="0.55"/><circle cx="77" cy="152" r="2.5" fill="#fff" opacity="0.6"/><circle cx="157" cy="152" r="2.5" fill="#fff" opacity="0.6"/>`,
  () => `<ellipse cx="82" cy="153" rx="9" ry="5.5" fill="#ff9aa2" opacity="0.6"/><ellipse cx="158" cy="153" rx="9" ry="5.5" fill="#ff9aa2" opacity="0.6"/>`,
];

// HAT — any hat is a SINGLE wide silhouette (never a narrow crown behind a
// skullcap). Floppy ears peek out below the brim. Takes accent color.
const HAT = [
  () => '',
  () => '',
  // straw farmer's hat — domed crown + wide brim = one wide straw silhouette
  (a) => gw(
    `<path d="M74 72 C74 40 96 26 120 26 C144 26 166 40 166 72 Z" fill="#e6c56e"/>` +
    `<ellipse cx="120" cy="74" rx="90" ry="21" fill="#eccb78"/>` +
    `<path d="M78 66 Q120 80 162 66" fill="none" stroke="#c79a3e" stroke-width="6" stroke-linecap="round"/>`
  ),
  // flat farmer's cap
  (a) => gw(
    `<path d="M58 78 C58 46 88 32 120 32 C152 32 182 46 182 78 C150 64 90 64 58 78 Z" fill="${a}"/>` +
    `<path d="M56 78 Q38 80 42 92 Q84 80 122 80 L122 72 Q86 72 56 78 Z" fill="${a}"/>`
  ),
  // flower crown across the head top (single decorative band)
  (a) => `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round">` +
    [[64, 62], [90, 52], [120, 48], [150, 52], [176, 62]].map(([x, y]) =>
      `<g transform="translate(${x} ${y})"><g fill="${a}">${[0, 72, 144, 216, 288].map((r) => `<circle cx="0" cy="-6" r="4.5" transform="rotate(${r})"/>`).join('')}</g><circle cx="0" cy="0" r="3" fill="#ffe08a"/></g>`).join('') +
    `</g>`,
  // kerchief / headscarf tied at the top
  (a) => gw(
    `<path d="M52 96 C52 54 84 38 120 38 C156 38 188 54 188 96 Q120 82 52 96 Z" fill="${a}"/>` +
    `<path d="M182 84 l22 -6 l-8 15 l14 5 l-18 6 Z" fill="${a}"/>`
  ) + `<g fill="#ffffff" opacity="0.7"><circle cx="92" cy="66" r="2.6"/><circle cx="122" cy="56" r="2.6"/><circle cx="150" cy="70" r="2.6"/></g>`,
];

// COLLAR / NECKWEAR — at the base of the face (~y196). SINGLE silhouette.
const COLLAR = [
  () => '',
  () => '',
  // bow
  (a) => `<g transform="translate(120 198)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 0 L-20 -11 L-20 11 Z" fill="${a}"/><path d="M0 0 L20 -11 L20 11 Z" fill="${a}"/><rect x="-5" y="-7" width="10" height="14" rx="3" fill="${a}"/></g>`,
  // collar with a bell
  (a) => `<path d="M78 196 Q120 214 162 196" fill="none" stroke="${a}" stroke-width="9" stroke-linecap="round"/><circle cx="120" cy="210" r="6.5" fill="#f2c14e" stroke="${S}" stroke-width="2.5"/><path d="M120 205 v10" stroke="${S}" stroke-width="1.5"/><circle cx="120" cy="211" r="1.7" fill="${S}"/>`,
  // bandana
  (a) => `<path d="M82 195 Q120 210 158 195 L138 214 L120 222 L102 214 Z" fill="${a}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><g fill="#fff" opacity="0.65"><circle cx="110" cy="204" r="2.5"/><circle cx="122" cy="209" r="2.5"/><circle cx="132" cy="204" r="2.5"/></g>`,
];

// PROP — a themed prop by the corner. Mostly none.
const PROP = [
  () => '',
  () => '',
  // a daisy flower
  () => `<g transform="translate(196 158)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><g fill="#fff">${[0, 60, 120, 180, 240, 300].map((r) => `<ellipse cx="0" cy="-11" rx="5" ry="9" transform="rotate(${r})"/>`).join('')}</g><circle cx="0" cy="0" r="5.5" fill="#f2c14e"/></g>`,
  // an apple
  () => `<g transform="translate(194 160)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 -8 C-10 -14 -20 -6 -18 6 C-16 16 -8 20 0 16 C8 20 16 16 18 6 C20 -6 10 -14 0 -8 Z" fill="#d64545"/><path d="M0 -8 L2 -18" fill="none" stroke-width="3"/><path d="M2 -16 q10 -6 14 2 q-10 4 -14 -2 Z" fill="#5b8c5a"/></g>`,
  // a truffle
  () => `<g transform="translate(46 168)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-13 2 C-15 -10 -4 -16 6 -13 C16 -11 18 2 12 10 C4 18 -10 14 -13 2 Z" fill="#4a3a30"/><g fill="#2e2420"><circle cx="-4" cy="-4" r="2"/><circle cx="5" cy="2" r="1.8"/><circle cx="-2" cy="6" r="1.6"/></g><circle cx="-8" cy="-6" r="1.6" fill="#fff" opacity="0.4"/></g>`,
  // a slop bucket
  () => `<g transform="translate(48 190)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-16 -8 L16 -8 L12 18 L-12 18 Z" fill="#9aa4ac"/><ellipse cx="0" cy="-8" rx="16" ry="5" fill="#7a5a3c"/><path d="M-14 -8 Q0 -26 14 -8" fill="none" stroke-width="2.5"/></g>`,
  // a piglet friend peeking in the corner
  () => `<g transform="translate(198 176)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-20 6 L-30 -6 L-14 -2 Z" fill="#f7a8be"/><path d="M18 6 L28 -6 L12 -2 Z" fill="#f7a8be"/><circle cx="0" cy="6" r="20" fill="#f9b3c7"/><ellipse cx="0" cy="12" rx="9" ry="6" fill="#ef7f9c"/><ellipse cx="-3" cy="12" rx="1.6" ry="2.6" fill="${NOSTRIL}"/><ellipse cx="3" cy="12" rx="1.6" ry="2.6" fill="${NOSTRIL}"/><circle cx="-8" cy="0" r="2.4" fill="${S}"/><circle cx="8" cy="0" r="2.4" fill="${S}"/></g>`,
];

// TAIL — the little curly-tail tip peeking by the shoulder. Takes snout pink.
const TAIL = [
  () => '',
  // curl at the left shoulder
  (p) => `<path d="M56 190 C42 188 40 176 50 174 C59 172 61 182 52 184 C46 185 46 178 51 178" fill="none" stroke="${p}" stroke-width="6" stroke-linecap="round"/>`,
  // curl at the right shoulder
  (p) => `<path d="M184 190 C198 188 200 176 190 174 C181 172 179 182 188 184 C194 185 194 178 189 178" fill="none" stroke="${p}" stroke-width="6" stroke-linecap="round"/>`,
  // bigger loopy curl (left)
  (p) => `<path d="M54 196 C36 194 34 174 50 172 C64 170 66 186 52 186 C44 186 44 176 52 176" fill="none" stroke="${p}" stroke-width="7" stroke-linecap="round"/>`,
];

const CATS = { bg: BG, skin: SKIN, markColor: MARK, accentColor: ACCENT, tail: TAIL, ears: EARS, pattern: PATTERN, snout: SNOUT, eyes: EYES, mouth: MOUTH, mud: MUD, blush: BLUSH, hat: HAT, collar: COLLAR, prop: PROP };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const mark = p('markColor');
  const accent = p('accentColor');
  const sn = snoutColor(skin);
  const bg = normColor(options.backgroundColor) || p('bg');
  // The hat hides the crown of the ears; floppy tips still peek below the brim.
  const hatFrag = p('hat')(accent);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('tail')(sn),
    head(skin),
    p('pattern')(mark),
    p('ears')(skin, INNER),
    p('mud')(),
    p('blush')(),
    p('eyes')(),
    p('snout')(sn),
    p('mouth')(skin),
    p('collar')(accent),
    hatFrag,
    p('prop')(),
  ];
  return svgDoc(options.size, layers);
}
