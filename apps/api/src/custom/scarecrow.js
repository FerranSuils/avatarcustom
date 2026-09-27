/*!
 * "scarecrow" — seed-composed 2D avatar style. Rustic, fun-spooky field
 * scarecrows: burlap sackcloth faces with stitched / button features, straw
 * tufts poking out at the ears and chin, and patched floppy straw hats over a
 * plaid collar. Authored on the shared template (viewBox 0 0 240 240, face at
 * cx=120) so every combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('scarecrow');
const S = '#33271a';
const W = 4;

// Burlap / sackcloth complexions: tan, beige, patched, ruddy, weathered.
const SKIN = ['#dcc088', '#e6d3a3', '#d8b871', '#cf9f6a', '#cbb489', '#be9a5e', '#cabd97', '#e0c493'];
// Straw / hay tones for the crown tuft, side tufts and eyebrows.
const STRAWC = ['#e3c164', '#d8a94a', '#ecd58a', '#c9a24a', '#e6cf7c', '#cba25a'];
// Plaid shirt / collar cloth: barn red, rust, forest, olive, denim, teal, brown.
const SHIRTC = ['#a83e32', '#b5623e', '#4a6b3a', '#6b7a3a', '#3f6484', '#3a6a6a', '#6f4a2f', '#c69a3a'];
// Backgrounds: harvest gold, autumn orange, field green, dusk purple, straw, barn red.
const BG = ['#f0c24e', '#f2b64a', '#e8944a', '#e07a3a', '#8fae5a', '#a7c268', '#e6cd93', '#ddc07a', '#8a7ab0', '#9c8fbe', '#b5503e', '#a8463a', '#f2e3bf', '#bcd0d8'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="14" ry="18" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="14" ry="18" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M104 190 L102 212 Q120 222 138 212 L136 190 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Straw poking out of the collar / neckline.
const strawCollar = () =>
  `<g fill="#e3c164" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"><path d="M96 208 L86 224 L100 210 Z"/><path d="M120 210 L118 228 L128 212 Z"/><path d="M144 208 L154 224 L140 210 Z"/></g>`;
const strawCollar2 = () =>
  `<g fill="#d8a94a" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"><path d="M108 208 L100 226 L114 210 Z"/><path d="M132 208 L140 226 L126 210 Z"/></g>`;

const shirt = (c, extra = '') =>
  `<path d="M20 240 C24 210 52 202 120 202 C188 202 216 210 220 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>${extra}`;

const COLLAR = [
  () => '',
  // plaid shirt with straw at the neck
  (c) => shirt(c, `<g stroke="#ffffff55" stroke-width="3"><path d="M60 210 L70 240 M100 206 L106 240 M140 206 L134 240 M180 210 L170 240"/></g><g stroke="#00000033" stroke-width="3"><path d="M32 216 H214 M28 230 H218"/></g><path d="M104 204 L120 220 L136 204" fill="none" stroke="${S}" stroke-width="3"/>` + strawCollar()),
  // burlap sack collar
  (c) => shirt('#c9a86a', `<path d="M40 220 Q120 236 200 220" fill="none" stroke="${S}" stroke-width="2" stroke-dasharray="4 3"/><path d="M104 204 Q120 216 136 204" fill="none" stroke="${S}" stroke-width="3"/>` + strawCollar()),
  // rope tie at the neck
  (c) => shirt(c, `<path d="M100 206 Q120 214 140 206" fill="none" stroke="#b9925a" stroke-width="5" stroke-linecap="round"/><circle cx="120" cy="212" r="6" fill="#b9925a" stroke="${S}" stroke-width="2"/><path d="M116 216 L112 230 M124 216 L128 230" stroke="#b9925a" stroke-width="4" stroke-linecap="round"/>`),
  // patched plaid with a big patch and straw
  (c) => shirt(c, `<g stroke="#00000033" stroke-width="3"><path d="M30 214 H216 M28 228 H218"/></g><g stroke="#ffffff55" stroke-width="3"><path d="M72 204 L78 240 M150 204 L156 240"/></g><rect x="150" y="214" width="26" height="22" rx="2" fill="#6b7a3a" stroke="${S}" stroke-width="2"/><path d="M150 220 h26 M162 214 v22" stroke="${S}" stroke-width="1" stroke-dasharray="2 2"/>` + strawCollar()),
  // ragged open collar with lots of straw
  (c) => shirt(c, `<path d="M104 204 L96 230 M136 204 L144 230" stroke="${S}" stroke-width="3" fill="none"/>` + strawCollar() + strawCollar2()),
];

// Straw tufts at the ears / chin — always shown, even under a hat.
const SIDETUFTS = [
  () => '',
  // straw at both ears
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M52 128 L26 118 L52 116 Z"/><path d="M52 138 L28 140 L54 132 Z"/><path d="M188 128 L214 118 L188 116 Z"/><path d="M188 138 L212 140 L186 132 Z"/></g>`,
  // bigger side straw
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M50 124 L22 112 L50 112 Z"/><path d="M50 134 L24 132 L52 128 Z"/><path d="M50 144 L26 150 L54 138 Z"/><path d="M190 124 L218 112 L190 112 Z"/><path d="M190 134 L216 132 L188 128 Z"/><path d="M190 144 L214 150 L186 138 Z"/></g>`,
  // straw poking under the chin
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M108 200 L100 226 L116 204 Z"/><path d="M122 204 L132 228 L130 204 Z"/><path d="M116 206 L118 232 L124 206 Z"/></g>`,
  // ears and chin straw combined
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M52 130 L28 122 L52 118 Z"/><path d="M52 140 L30 144 L54 134 Z"/><path d="M188 130 L212 122 L188 118 Z"/><path d="M188 140 L210 144 L186 134 Z"/><path d="M110 202 L104 226 L118 206 Z"/><path d="M124 204 L132 226 L128 205 Z"/></g>`,
];

// Patched floppy straw hats (a couple are empty so the straw hair shows).
// Every crown is a SINGLE wide silhouette (base as wide as the head where they
// meet, ≈x56..184) so the head tucks fully under it — no skull-cap layer.
const HAT = [
  () => '',
  () => '',
  // floppy straw sun hat with a patch — dome hugs the whole head crown
  (c) => `<path d="M28 102 Q120 84 212 102 Q120 120 28 102 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M56 100 C56 52 86 36 120 36 C154 36 184 52 184 100 C150 92 90 92 56 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M60 92 Q120 80 180 92" fill="none" stroke="${S}" stroke-width="2" opacity="0.5"/><rect x="104" y="52" width="16" height="14" rx="2" fill="#a83e32" stroke="${S}" stroke-width="2" transform="rotate(-8 112 59)"/><path d="M105 59 h14 M112 52 v14" stroke="${S}" stroke-width="1" stroke-dasharray="2 2"/>`,
  // pointed rustic straw hat with a patch — wide cone covers the crown
  (c) => `<path d="M30 102 Q120 86 210 102 Q120 118 30 102 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 22 L44 102 Q120 116 196 102 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 22 L88 100 M120 22 L152 100" stroke="${S}" stroke-width="1.5" opacity="0.4"/><rect x="112" y="62" width="15" height="13" rx="2" fill="#4a6b3a" stroke="${S}" stroke-width="2"/>`,
  // flat-brim straw boater with a band — crown as wide as the head
  (c) => `<path d="M30 100 Q120 82 210 100 Q120 116 30 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M58 102 L66 58 Q67 52 78 52 L162 52 Q173 52 174 58 L182 102 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><rect x="66" y="80" width="108" height="13" fill="#a83e32" stroke="${S}" stroke-width="2"/>`,
  // tattered floppy hat with a hole and patch
  (c) => `<path d="M26 106 Q70 92 96 100 Q120 84 150 98 Q180 90 214 106 Q160 124 120 118 Q80 124 26 106 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M54 102 C52 56 88 40 120 40 C152 40 188 58 186 102 C140 90 100 90 54 102 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="102" cy="68" r="4" fill="${S}" opacity="0.5"/><rect x="128" y="56" width="16" height="14" rx="2" fill="#3f6484" stroke="${S}" stroke-width="2" transform="rotate(6 136 63)"/><path d="M129 63 h14" stroke="${S}" stroke-width="1" stroke-dasharray="2 2"/>`,
  // burlap sack hood (already hugs the head)
  (c) => `<path d="M60 104 C56 60 88 40 120 40 C152 40 184 60 180 104 C150 92 90 92 60 104 Z" fill="#c9a86a" stroke="${S}" stroke-width="${W}"/><path d="M120 40 C120 40 104 30 116 20" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><rect x="132" y="66" width="15" height="13" rx="2" fill="#a83e32" stroke="${S}" stroke-width="2"/><path d="M64 100 Q120 90 176 100" fill="none" stroke="${S}" stroke-width="2" stroke-dasharray="3 3" opacity="0.6"/>`,
];

// Straw crown hair (suppressed when a hat is worn; side tufts still show).
const HAIR = [
  () => '',
  // spiky straw tuft on top
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M96 48 L88 14 L104 42 Z"/><path d="M116 46 L112 8 L128 44 Z"/><path d="M136 48 L150 16 L144 46 Z"/><path d="M108 46 L104 18 L120 44 Z"/><path d="M124 46 L136 18 L132 46 Z"/></g>`,
  // messy hay all around the crown
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M60 96 L40 74 L64 84 Z"/><path d="M74 70 L64 40 L86 66 Z"/><path d="M98 56 L92 22 L112 52 Z"/><path d="M120 52 L120 18 L134 50 Z"/><path d="M144 56 L162 28 L150 58 Z"/><path d="M166 70 L182 46 L172 74 Z"/><path d="M180 96 L200 76 L176 86 Z"/></g>`,
  // straw fringe over the forehead
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M62 90 L54 66 L74 84 Z"/><path d="M80 84 L74 58 L94 80 Z"/><path d="M100 80 L96 54 L114 78 Z"/><path d="M120 80 L120 52 L136 78 Z"/><path d="M140 80 L150 56 L146 82 Z"/><path d="M160 86 L174 64 L168 88 Z"/></g>`,
  // wild explosion of straw
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M56 100 L34 90 L58 88 Z"/><path d="M62 78 L44 56 L70 72 Z"/><path d="M84 60 L74 30 L98 56 Z"/><path d="M112 50 L106 14 L124 48 Z"/><path d="M132 52 L146 18 L142 54 Z"/><path d="M158 64 L180 44 L166 70 Z"/><path d="M180 84 L206 78 L182 94 Z"/><path d="M120 46 L120 12 L134 44 Z"/></g>`,
  // flat straw mop with a couple of pokes
  (c) => `<path d="M56 96 C56 66 84 50 120 50 C156 50 184 66 184 96 C170 84 150 80 120 80 C90 80 70 84 56 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M96 54 L92 26 L108 50 Z"/><path d="M126 52 L138 24 L132 54 Z"/></g>`,
];

// Straw eyebrows.
const BROWS = [
  // angled straw strands
  (c) => `<g stroke="${c}" stroke-width="3" stroke-linecap="round"><path d="M86 108 l8 -4 M94 108 l8 -3 M102 109 l8 -2"/><path d="M132 105 l8 2 M140 106 l8 3 M148 108 l8 4"/></g>`,
  // straight straw bars
  (c) => `<path d="M86 107 h24" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M130 107 h24" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  // raised straw
  (c) => `<path d="M86 108 q12 -6 24 -1" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M130 107 q12 -5 24 1" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  // bushy straw tufts
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"><path d="M84 110 L92 100 L98 108 L106 102 L110 110 Z"/><path d="M156 110 L148 100 L142 108 L134 102 L130 110 Z"/></g>`,
  // stitched line brows
  () => `<path d="M86 107 h24" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 3"/><path d="M130 107 h24" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 3"/>`,
];

// Button / cross-stitch eyes.
const EYES = [
  // two-hole dark buttons
  () => `<circle cx="98" cy="126" r="11" fill="#2b2b2b" stroke="${S}" stroke-width="3"/><circle cx="94" cy="126" r="1.8" fill="#e6d3a3"/><circle cx="102" cy="126" r="1.8" fill="#e6d3a3"/><path d="M94 126 h8" stroke="#e6d3a3" stroke-width="1.5"/><circle cx="142" cy="126" r="11" fill="#2b2b2b" stroke="${S}" stroke-width="3"/><circle cx="138" cy="126" r="1.8" fill="#e6d3a3"/><circle cx="146" cy="126" r="1.8" fill="#e6d3a3"/><path d="M138 126 h8" stroke="#e6d3a3" stroke-width="1.5"/>`,
  // four-hole red buttons with thread
  () => `<g fill="#a83e32" stroke="${S}" stroke-width="3"><circle cx="98" cy="126" r="12"/><circle cx="142" cy="126" r="12"/></g><g fill="#33271a"><circle cx="94" cy="122" r="1.6"/><circle cx="102" cy="122" r="1.6"/><circle cx="94" cy="130" r="1.6"/><circle cx="102" cy="130" r="1.6"/><circle cx="138" cy="122" r="1.6"/><circle cx="146" cy="122" r="1.6"/><circle cx="138" cy="130" r="1.6"/><circle cx="146" cy="130" r="1.6"/></g><g stroke="#33271a" stroke-width="1.5"><path d="M94 122 L102 130 M102 122 L94 130 M138 122 L146 130 M146 122 L138 130"/></g>`,
  // cross-stitch X eyes
  () => `<g stroke="${S}" stroke-width="4" stroke-linecap="round"><path d="M89 118 l18 16 M107 118 l-18 16 M133 118 l18 16 M151 118 l-18 16"/></g>`,
  // mismatched buttons (big dark X-thread + small mustard)
  () => `<circle cx="98" cy="126" r="12" fill="#33271a" stroke="${S}" stroke-width="3"/><path d="M93 123 l10 6 M103 123 l-10 6" stroke="#e6d3a3" stroke-width="1.5"/><circle cx="142" cy="127" r="8" fill="#c69a3a" stroke="${S}" stroke-width="3"/><circle cx="139" cy="127" r="1.5" fill="#33271a"/><circle cx="145" cy="127" r="1.5" fill="#33271a"/>`,
  // simple black button dots with a glint
  () => `<circle cx="98" cy="126" r="7" fill="#2b2b2b" stroke="${S}" stroke-width="2"/><circle cx="95" cy="123" r="1.6" fill="#fff"/><circle cx="142" cy="126" r="7" fill="#2b2b2b" stroke="${S}" stroke-width="2"/><circle cx="139" cy="123" r="1.6" fill="#fff"/>`,
  // stitched-shut eyes
  () => `<path d="M86 126 q12 5 24 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 2"/><path d="M130 126 q12 5 24 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 2"/>`,
  // spiral-stitch button eyes
  () => `<circle cx="98" cy="126" r="11" fill="#e6d3a3" stroke="${S}" stroke-width="3"/><path d="M98 126 m0 -6 a6 6 0 1 1 -4 2" fill="none" stroke="${S}" stroke-width="2"/><circle cx="142" cy="126" r="11" fill="#e6d3a3" stroke="${S}" stroke-width="3"/><path d="M142 126 m0 -6 a6 6 0 1 1 -4 2" fill="none" stroke="${S}" stroke-width="2"/>`,
  // one X, one button (asymmetric)
  () => `<g stroke="${S}" stroke-width="4" stroke-linecap="round"><path d="M89 118 l18 16 M107 118 l-18 16"/></g><circle cx="142" cy="126" r="11" fill="#2b2b2b" stroke="${S}" stroke-width="3"/><circle cx="138" cy="126" r="1.8" fill="#e6d3a3"/><circle cx="146" cy="126" r="1.8" fill="#e6d3a3"/>`,
];

const NOSE = [
  () => '',
  // upside-down triangle patch nose (stitched)
  () => `<path d="M112 138 L128 138 L120 152 Z" fill="#cf9f6a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M112 138 L128 138 L120 152 Z" fill="none" stroke="${S}" stroke-width="1" stroke-dasharray="2 2"/>`,
  // button nose
  () => `<circle cx="120" cy="144" r="6" fill="#c69a3a" stroke="${S}" stroke-width="2.5"/><circle cx="117" cy="144" r="1.3" fill="${S}"/><circle cx="123" cy="144" r="1.3" fill="${S}"/>`,
  // stitched cross nose
  () => `<path d="M120 136 v12 M114 142 h12" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 2"/>`,
  // little burlap patch nose
  () => `<rect x="113" y="138" width="14" height="12" rx="2" fill="#d2b073" stroke="${S}" stroke-width="2" transform="rotate(-6 120 144)"/><path d="M113 144 h14" stroke="${S}" stroke-width="1" stroke-dasharray="2 2"/>`,
];

// Stitched mouths.
const MOUTH = [
  // stitched smile with cross ticks
  () => `<path d="M96 164 Q120 180 144 164" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><g stroke="${S}" stroke-width="2.5" stroke-linecap="round"><path d="M104 168 v6 M114 172 v6 M120 173 v6 M126 172 v6 M136 168 v6"/></g>`,
  // stitched straight line with ticks
  () => `<path d="M100 168 h40" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><g stroke="${S}" stroke-width="2.5" stroke-linecap="round"><path d="M108 164 v8 M120 164 v8 M132 164 v8"/></g>`,
  // cross-stitch mouth (row of X)
  () => `<g stroke="${S}" stroke-width="2.5" stroke-linecap="round">${[104, 116, 128, 140].map((x) => `<path d="M${x} 164 l7 8 M${x + 7} 164 l-7 8"/>`).join('')}</g>`,
  // big stitched grin
  () => `<path d="M92 162 Q120 186 148 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><g stroke="${S}" stroke-width="3" stroke-linecap="round"><path d="M100 166 v8 M110 172 v8 M120 175 v8 M130 172 v8 M140 166 v8"/></g>`,
  // zigzag stitched
  () => `<path d="M98 168 l10 -8 l10 8 l10 -8 l10 8" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  // stitched frown
  () => `<path d="M100 176 Q120 162 140 176" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><g stroke="${S}" stroke-width="2.5" stroke-linecap="round"><path d="M108 172 v6 M120 170 v6 M132 172 v6"/></g>`,
  // button-corner stitched smile
  () => `<path d="M100 166 Q120 178 140 166" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="4 3"/><circle cx="100" cy="166" r="2.6" fill="#2b2b2b"/><circle cx="140" cy="166" r="2.6" fill="#2b2b2b"/>`,
  // wide stitched grin with teeth ticks
  () => `<path d="M90 162 Q120 182 150 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M96 166 Q120 178 144 166" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"/><g stroke="${S}" stroke-width="2.5" stroke-linecap="round"><path d="M104 166 v7 M116 170 v7 M128 170 v7 M140 166 v7"/></g>`,
];

// Burlap patches / seams stitched onto the face.
const PATCHES = [
  () => '',
  () => '',
  // cheek burlap patch with a stitched border
  () => `<rect x="138" y="150" width="24" height="20" rx="2" fill="#cf9f6a" stroke="${S}" stroke-width="2" transform="rotate(6 150 160)"/><path d="M138 160 h24 M150 150 v20" stroke="${S}" stroke-width="1" stroke-dasharray="2 2" transform="rotate(6 150 160)"/>`,
  // vertical face seam with cross-ties
  () => `<path d="M120 108 L120 150" stroke="${S}" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.7"/><g stroke="${S}" stroke-width="1.5"><path d="M116 116 h8 M116 126 h8 M116 136 h8"/></g>`,
];

const CHEEKS = [
  () => '',
  // rosy straw cheeks
  () => `<ellipse cx="84" cy="156" rx="9" ry="6" fill="#d9743a" opacity="0.4"/><ellipse cx="156" cy="156" rx="9" ry="6" fill="#d9743a" opacity="0.4"/>`,
  // stitched X cheeks
  () => `<g stroke="${S}" stroke-width="2" stroke-linecap="round"><path d="M80 152 l8 8 M88 152 l-8 8 M152 152 l8 8 M160 152 l-8 8"/></g>`,
];

const ACCESSORY = [
  () => '',
  () => '',
  // sunflower by the left shoulder
  () => `<g transform="translate(50 196)"><g fill="#f2b807" stroke="${S}" stroke-width="1.5">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<ellipse cx="0" cy="-13" rx="4.5" ry="9" transform="rotate(${a})"/>`).join('')}</g><circle cx="0" cy="0" r="7" fill="#6f4a2f" stroke="${S}" stroke-width="1.5"/></g>`,
  // small crow perched on the right shoulder
  () => `<g transform="translate(176 196)"><ellipse cx="0" cy="0" rx="16" ry="10" fill="#2b2b2b"/><circle cx="12" cy="-8" r="7" fill="#2b2b2b"/><path d="M18 -8 L28 -6 L18 -3 Z" fill="#e8944a" stroke="${S}" stroke-width="1"/><circle cx="14" cy="-9" r="1.4" fill="#f0c24e"/><path d="M-14 2 L-24 8 M-12 5 L-22 12" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/></g>`,
  // small pumpkin by the left shoulder
  () => `<g transform="translate(48 214)"><ellipse cx="0" cy="0" rx="16" ry="13" fill="#e07a3a" stroke="${S}" stroke-width="2.5"/><path d="M-8 -11 Q0 -6 -8 11 M8 -11 Q0 -6 8 11 M0 -13 V13" fill="none" stroke="${S}" stroke-width="1.5" opacity="0.6"/><path d="M0 -13 q4 -6 8 -4" fill="none" stroke="#4a6b3a" stroke-width="3" stroke-linecap="round"/></g>`,
];

const CATS = {
  bg: BG, skin: SKIN, strawColor: STRAWC, shirtColor: SHIRTC,
  collar: COLLAR, sideTufts: SIDETUFTS, hat: HAT, hair: HAIR,
  brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH,
  patches: PATCHES, cheeks: CHEEKS, accessory: ACCESSORY,
};

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const strawc = p('strawColor');
  const shirtc = p('shirtColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // A hat covers the crown, so the straw hair is hidden; side tufts still show.
  const hatFrag = p('hat')(strawc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('collar')(shirtc),
    neck(skin),
    p('sideTufts')(strawc),
    ears(skin),
    head(skin),
    p('patches')(),
    p('cheeks')(),
    p('brows')(strawc),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    hatFrag ? '' : p('hair')(strawc),
    hatFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
