/*!
 * "fairy" — seed-composed 2D avatar style. Winged flower pixies.
 * Authored on the shared 240×240 template (face at cx=120, same anchors as
 * suils.js) so every combination composes: translucent veined insect wings peek
 * behind both shoulders (back layer), pointed pixie ears frame the face, and a
 * flower crown rests on the hairline in front of flowing pastel hair. Add
 * entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('fairy');
const S = '#3a2a4a'; // soft plum outline — gentler than pure black
const W = 4;

// Diverse complexions plus a few magical pastel tints (mint, lavender, rose, sky).
const SKIN = ['#ffe0c4', '#f8d3b0', '#eab188', '#d99a6c', '#c68642', '#a86a3c', '#8d5524', '#6d4326', '#cdf3e2', '#e7dcff', '#ffd9e7', '#d8f0ff'];
// Natural browns / blonde / white plus pink, lavender, mint, sky, violet.
const HAIRC = ['#3b2a1e', '#5b3a22', '#7a4a24', '#a85a2a', '#c98f3a', '#e6c878', '#f4ecdc', '#f5a6c8', '#d9a6ec', '#a6e6d0', '#a6d4f5', '#c77dff', '#ff9ecb', '#8fe0c0'];
// Enchanted green, blossom pink, twilight purple, meadow, pastel sky, mint, dawn.
const BG = ['#e9f9ee', '#fce7f1', '#f0e6fb', '#eaf7dd', '#e2f3fb', '#e6fbf2', '#fbeef7', '#eef0fb', '#f6fbe4', '#e0f4ec', '#f9ecfb', '#e8f0fb', '#fef0f5'];
// Wing tints — luminous pastels.
const WINGC = ['#f5a6c8', '#a6d4f5', '#c9a6ec', '#a6e6c8', '#f7c98f', '#f2a6b6', '#b6e0f5', '#e0b6f5'];
// Flower / bloom colours for the crown.
const FLOWERC = ['#ff7fa8', '#ffd166', '#c77dff', '#7ec8ff', '#ff9e6d', '#f56ca0', '#8fdc70', '#fff0a6'];

// Mirror a left-side fragment across the vertical centre line x=120.
const mirror = (inner) => `${inner}<g transform="translate(240 0) scale(-1 1)">${inner}</g>`;

// Pointed pixie ears (drawn on the left, mirrored to the right).
const ears = (skin) => mirror(
  `<path d="M68 120 L46 104 C40 120 44 144 58 150 C66 150 70 134 68 120 Z" fill="${skin}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M62 122 C58 130 58 140 60 146" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/>`
);

// Shared skin-face path (same silhouette as suils.js).
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// A wing = translucent coloured membrane + a solid keyline + soft veins; drawn on
// the left and mirrored so a pair peeks behind both shoulders (back layer).
const wing = (c, membrane, veins = '', spots = '') => mirror(
  `<g fill="${c}" fill-opacity="0.7" stroke="${S}" stroke-width="3" stroke-linejoin="round">${membrane}</g>` +
  (veins ? `<g fill="none" stroke="${S}" stroke-width="1.3" stroke-opacity="0.45" stroke-linecap="round">${veins}</g>` : '') +
  spots
);

const WINGS = [
  // classic butterfly (rounded upper + lower)
  (c) => wing(c,
    `<path d="M62 152 C46 126 20 118 12 134 C6 148 20 166 44 166 C54 166 60 160 62 152 Z"/>` +
    `<path d="M60 168 C46 176 22 188 26 204 C30 216 48 214 54 200 C60 186 60 176 60 168 Z"/>`,
    `M60 160 L18 140 M60 160 L14 152 M58 172 L30 198`,
    `<circle cx="24" cy="146" r="4" fill="#ffffff" fill-opacity="0.6"/><circle cx="34" cy="196" r="3.5" fill="#ffffff" fill-opacity="0.6"/>`),
  // swallowtail (pointed lower tail)
  (c) => wing(c,
    `<path d="M62 150 C48 124 22 116 14 130 C8 144 22 160 46 160 C56 160 60 158 62 150 Z"/>` +
    `<path d="M60 166 C48 172 30 180 22 196 L34 198 L28 214 L44 200 C56 190 60 178 60 166 Z"/>`,
    `M60 158 L16 136 M58 168 L26 198`),
  // dragonfly (two long slender wings each side)
  (c) => wing(c,
    `<ellipse cx="32" cy="150" rx="30" ry="8.5" transform="rotate(-24 32 150)"/>` +
    `<ellipse cx="34" cy="178" rx="27" ry="7.5" transform="rotate(18 34 178)"/>`,
    `M18 158 L58 142 M18 184 L58 170`),
  // broad moth (single rounded wing each side)
  (c) => wing(c,
    `<path d="M62 150 C42 120 12 122 10 148 C8 174 36 190 58 176 C64 170 66 160 62 150 Z"/>`,
    `M60 158 L16 144 M58 166 L22 182 M60 152 L20 132`),
  // fairy petal wings (scalloped edges)
  (c) => wing(c,
    `<path d="M62 150 C56 134 44 132 40 140 C30 130 16 138 20 150 C10 156 14 170 26 168 C30 180 46 180 50 168 C58 168 64 160 62 150 Z"/>` +
    `<path d="M58 170 C50 176 40 186 44 198 C48 208 60 202 58 190 Z"/>`,
    `M56 158 L24 150 M54 168 L40 186`),
  // little pixie wings (small, upswept near the shoulders)
  (c) => wing(c,
    `<path d="M60 148 C50 128 32 124 26 138 C22 152 40 162 56 156 Z"/>` +
    `<path d="M58 160 C48 166 36 176 40 190 C44 200 56 196 58 182 Z"/>`,
    `M56 152 L32 140 M56 166 L40 186`),
  // monarch (rounded with a spotted edge)
  (c) => wing(c,
    `<path d="M62 152 C46 126 20 118 12 134 C6 148 20 166 44 166 C54 166 60 160 62 152 Z"/>` +
    `<path d="M60 168 C46 176 22 188 26 204 C30 216 48 214 54 200 C60 186 60 176 60 168 Z"/>`,
    `M60 160 L18 140 M58 172 L30 198`,
    `<g fill="#ffffff" fill-opacity="0.7"><circle cx="16" cy="138" r="3"/><circle cx="22" cy="150" r="3"/><circle cx="30" cy="160" r="2.6"/><circle cx="28" cy="200" r="2.8"/><circle cx="40" cy="204" r="2.6"/></g>`),
];

// Flowing hair — natural and pastel tones alike (framed above the face like angel.js).
const HAIR = [
  // soft wavy bob
  (c) => `<path d="M50 120 C50 66 82 40 120 40 C158 40 190 66 190 120 C190 98 172 82 150 86 C150 66 90 66 90 86 C68 82 50 98 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M50 116 C46 142 50 166 60 184 C62 172 60 158 62 146 C56 138 50 128 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M190 116 C194 142 190 166 180 184 C178 172 180 158 178 146 C184 138 190 128 188 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // loose curls framing the face
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="70" cy="80" r="20"/><circle cx="100" cy="62" r="22"/><circle cx="140" cy="62" r="22"/><circle cx="170" cy="80" r="20"/><circle cx="60" cy="112" r="16"/><circle cx="180" cy="112" r="16"/><path d="M58 112 C58 78 86 52 120 52 C154 52 182 78 182 112 C182 96 168 86 150 88 C150 72 90 72 90 88 C72 86 58 96 58 112 Z"/></g>`,
  // long wavy with side locks
  (c) => `<path d="M48 122 C48 68 82 40 120 40 C158 40 192 68 192 122 C192 100 176 84 152 88 C152 66 88 66 88 88 C64 84 48 100 48 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M50 110 C42 150 46 184 56 202 C64 194 66 178 70 158 C62 140 56 124 58 110 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M190 110 C198 150 194 184 184 202 C176 194 174 178 170 158 C178 140 184 124 182 110 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // short pixie waves
  (c) => `<path d="M54 116 C54 70 84 44 120 44 C156 44 186 70 186 116 C180 104 170 98 160 102 C158 90 150 84 140 88 C136 78 126 76 118 82 C112 76 100 78 98 88 C88 84 78 90 78 100 C68 98 58 104 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // centre-part gentle waves
  (c) => `<path d="M50 120 C50 66 82 40 120 40 C158 40 190 66 190 120 C190 100 176 86 156 88 L124 92 L120 100 L116 92 L84 88 C64 86 50 100 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 46 v44" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.35"/><path d="M52 118 C48 140 50 160 58 176 C60 164 58 150 62 140 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M188 118 C192 140 190 160 182 176 C180 164 182 150 178 140 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // very long flowing locks to the shoulders
  (c) => `<path d="M48 122 C48 68 82 40 120 40 C158 40 192 68 192 122 C192 100 176 84 152 88 C152 66 88 66 88 88 C64 84 48 100 48 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M50 112 C40 150 44 190 50 210 C58 208 62 190 64 168 C58 150 54 130 56 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M190 112 C200 150 196 190 190 210 C182 208 178 190 176 168 C182 150 186 130 184 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // voluminous curly crown
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="120" cy="66" r="30"/><circle cx="82" cy="80" r="24"/><circle cx="158" cy="80" r="24"/><circle cx="66" cy="104" r="18"/><circle cx="174" cy="104" r="18"/><path d="M60 116 C60 84 86 62 120 62 C154 62 180 84 180 116 C180 100 166 90 150 92 C150 76 90 76 90 92 C74 90 60 100 60 116 Z"/></g>`,
  // high pigtails
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M56 116 C56 70 84 44 120 44 C156 44 184 70 184 116 C184 96 168 84 150 86 C150 68 90 68 90 86 C72 84 56 96 56 116 Z"/><circle cx="52" cy="96" r="18"/><circle cx="188" cy="96" r="18"/><path d="M50 108 C44 134 48 156 56 168 C60 156 58 142 60 128 Z"/><path d="M190 108 C196 134 192 156 184 168 C180 156 182 142 180 128 Z"/></g>`,
  // long side braid over one shoulder
  (c) => `<path d="M54 118 C54 68 84 42 120 42 C156 42 186 68 186 118 C186 98 170 84 150 86 C150 66 90 66 90 86 C70 84 54 98 54 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M176 110 C192 132 192 160 184 190 C174 190 168 160 166 136 Z"/></g><g fill="none" stroke="${S}" stroke-width="2" opacity="0.4"><path d="M170 130 q11 6 14 0"/><path d="M169 146 q13 6 16 0"/><path d="M170 162 q11 6 14 0"/></g>`,
];

// Big sparkly doe eyes with long lashes.
const EYES = [
  // doe eyes, double sparkle + lashes
  () => `<circle cx="97" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="128" r="6" fill="${S}"/><circle cx="95" cy="123" r="2.6" fill="#fff"/><circle cx="101" cy="132" r="1.5" fill="#fff"/><circle cx="143" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="145" cy="128" r="6" fill="${S}"/><circle cx="141" cy="123" r="2.6" fill="#fff"/><circle cx="147" cy="132" r="1.5" fill="#fff"/><g stroke="${S}" stroke-width="2.4" stroke-linecap="round"><path d="M85 116 l-6 -4"/><path d="M89 113 l-3 -5"/><path d="M155 116 l6 -4"/><path d="M151 113 l3 -5"/></g>`,
  // shimmering round with a triple-lash fan
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="5.5" fill="${S}"/><circle cx="95" cy="123" r="2.2" fill="#fff"/><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="127" r="5.5" fill="${S}"/><circle cx="139" cy="123" r="2.2" fill="#fff"/><g stroke="${S}" stroke-width="2.4" stroke-linecap="round"><path d="M86 115 l-6 -3"/><path d="M90 112 l-4 -5"/><path d="M95 110 l-1 -5"/><path d="M154 115 l6 -3"/><path d="M150 112 l4 -5"/><path d="M145 110 l1 -5"/></g>`,
  // gentle closed happy curves with lash tips
  () => `<path d="M85 128 q13 -9 26 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M129 128 q13 -9 26 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><g stroke="${S}" stroke-width="2.2" stroke-linecap="round"><path d="M85 128 l-6 -2"/><path d="M155 128 l6 -2"/></g>`,
  // starry four-point sparkle pupils
  () => `<circle cx="98" cy="126" r="12.5" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M98 118 l2.4 6 l6 2.4 l-6 2.4 l-2.4 6 l-2.4 -6 l-6 -2.4 l6 -2.4 Z" fill="${S}"/><circle cx="142" cy="126" r="12.5" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M142 118 l2.4 6 l6 2.4 l-6 2.4 l-2.4 6 l-2.4 -6 l-6 -2.4 l6 -2.4 Z" fill="${S}"/><g stroke="${S}" stroke-width="2.2" stroke-linecap="round"><path d="M85 117 l-5 -4"/><path d="M155 117 l5 -4"/></g>`,
  // soft almond with a colourful iris
  () => `<ellipse cx="98" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="6" fill="#9a6fd6"/><circle cx="98" cy="126" r="3" fill="${S}"/><circle cx="95" cy="123" r="1.8" fill="#fff"/><ellipse cx="142" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="6" fill="#9a6fd6"/><circle cx="142" cy="126" r="3" fill="${S}"/><circle cx="139" cy="123" r="1.8" fill="#fff"/><g stroke="${S}" stroke-width="2.2" stroke-linecap="round"><path d="M86 118 l-5 -4"/><path d="M154 118 l5 -4"/></g>`,
  // sweet wink (left closed, right open doe)
  () => `<path d="M85 126 q13 8 26 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="12.5" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="6" fill="${S}"/><circle cx="139" cy="123" r="2.4" fill="#fff"/><g stroke="${S}" stroke-width="2.2" stroke-linecap="round"><path d="M85 126 l-6 -2"/><path d="M154 116 l6 -4"/><path d="M150 113 l3 -5"/></g>`,
  // dreamy upturned almonds with lashes
  () => `<path d="M86 129 q12 -10 24 -3 q-10 -2 -24 3 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="125" r="4" fill="${S}"/><path d="M130 129 q12 -10 24 -3 q-10 -2 -24 3 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="140" cy="125" r="4" fill="${S}"/><g stroke="${S}" stroke-width="2.2" stroke-linecap="round"><path d="M86 126 l-6 -3"/><path d="M154 126 l6 -3"/></g>`,
];

// Soft, gentle brows.
const BROWS = [
  () => `<path d="M87 108 q11 -6 22 -1" fill="none" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/><path d="M131 107 q11 -5 22 1" fill="none" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/>`,
  () => `<path d="M87 106 q11 -7 22 0" fill="none" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/><path d="M131 106 q11 -7 22 0" fill="none" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/>`,
  () => `<path d="M88 108 q11 -3 22 -1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M130 107 q11 -2 22 1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M88 107 h21" stroke="${S}" stroke-width="3" stroke-linecap="round" opacity="0.85"/><path d="M131 107 h21" stroke="${S}" stroke-width="3" stroke-linecap="round" opacity="0.85"/>`,
  () => `<path d="M87 109 q11 -4 22 -3" fill="none" stroke="${S}" stroke-width="3.2" stroke-linecap="round"/><path d="M131 106 q11 1 22 3" fill="none" stroke="${S}" stroke-width="3.2" stroke-linecap="round"/>`,
  () => `<path d="M87 105 q11 -8 22 -1" fill="none" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/><path d="M131 104 q11 -7 22 1" fill="none" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/>`,
];

// Small, delicate noses.
const NOSE = [
  () => '',
  () => `<circle cx="120" cy="144" r="2.4" fill="${S}"/>`,
  () => `<path d="M120 135 q-4 8 -2 11 q2 2 4 0" fill="none" stroke="${S}" stroke-width="2.4" stroke-linecap="round"/>`,
  () => `<path d="M116 144 q4 3 8 0" fill="none" stroke="${S}" stroke-width="2.4" stroke-linecap="round"/>`,
  () => `<circle cx="116" cy="143" r="1.5" fill="${S}"/><circle cx="124" cy="143" r="1.5" fill="${S}"/>`,
];

// Sweet smiles, soft-o, gentle grins.
const MOUTH = [
  () => `<path d="M107 164 Q120 176 133 164" fill="none" stroke="${S}" stroke-width="3.6" stroke-linecap="round"/>`,
  () => `<path d="M108 162 Q120 176 132 162 Q120 170 108 162 Z" fill="#e8869a" stroke="${S}" stroke-width="3.4" stroke-linejoin="round"/>`,
  () => `<ellipse cx="120" cy="167" rx="6" ry="7.5" fill="#e8869a" stroke="${S}" stroke-width="3.4"/>`,
  () => `<path d="M109 166 q11 5 22 0" fill="none" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/>`,
  () => `<path d="M110 165 Q120 172 130 165" fill="none" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/><path d="M114 162 q6 4 12 0" fill="none" stroke="${S}" stroke-width="2.4" stroke-linecap="round" opacity="0.55"/>`,
  () => `<path d="M112 165 q8 7 16 0" fill="none" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/><path d="M116 164 q4 3 8 0" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round" opacity="0.5"/>`,
];

// Rosy cheeks (often present).
const BLUSH = [
  () => '',
  () => `<ellipse cx="80" cy="152" rx="9" ry="5" fill="#ff9ab0" opacity="0.55"/><ellipse cx="160" cy="152" rx="9" ry="5" fill="#ff9ab0" opacity="0.55"/>`,
  () => `<ellipse cx="80" cy="152" rx="9" ry="5.5" fill="#ff9ab0" opacity="0.5"/><ellipse cx="160" cy="152" rx="9" ry="5.5" fill="#ff9ab0" opacity="0.5"/><g stroke="#ff9ab0" stroke-width="1.5" stroke-linecap="round" opacity="0.5"><path d="M74 148 l2 -4 M84 148 l2 -4 M156 148 l2 -4 M166 148 l2 -4"/></g>`,
];

// Freckles and a beauty sparkle.
const FRECKLES = [
  () => '',
  () => '',
  () => `<g fill="#c67a4a" opacity="0.5">${[[98, 150], [106, 154], [90, 154], [142, 150], [134, 154], [150, 154]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`,
  // a single beauty sparkle on the cheek
  () => `<path d="M150 150 l1.8 4 l4 1.8 l-4 1.8 l-1.8 4 l-1.8 -4 l-4 -1.8 l4 -1.8 Z" fill="#fff3b0" stroke="${S}" stroke-width="1" stroke-linejoin="round"/>`,
  // scattered star freckles
  () => `<g fill="#d98fb0" opacity="0.7">${[[96, 150], [104, 156], [144, 150], [136, 156]].map(([x, y]) => `<path d="M${x} ${y - 3} l1 3 l3 1 l-3 1 l-1 3 l-1 -3 l-3 -1 l3 -1 Z"/>`).join('')}</g>`,
];

// Flower at (x,y): a five-petal bloom with a coloured centre.
const flower = (x, y, r, petal, center) =>
  `<g transform="translate(${x} ${y})"><g fill="${petal}" stroke="${S}" stroke-width="2">` +
  [0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="${-r}" rx="${(r * 0.62).toFixed(1)}" ry="${r}" transform="rotate(${a})"/>`).join('') +
  `</g><circle r="${(r * 0.55).toFixed(1)}" fill="${center}" stroke="${S}" stroke-width="1.5"/></g>`;

// A flower crown / petal circlet resting on the hairline (in front of the hair).
const CROWN = [
  () => '',
  () => '',
  // ring of blooms across the hairline
  (c) => `<path d="M62 98 Q120 62 178 98" fill="none" stroke="${S}" stroke-width="2" opacity="0.2"/>` +
    flower(66, 92, 9, c, '#ffd166') + flower(92, 74, 9, '#fff3d6', '#ffd166') + flower(120, 66, 10, c, '#fff3d6') + flower(148, 74, 9, '#fff3d6', '#ffd166') + flower(174, 92, 9, c, '#ffd166'),
  // a single large side bloom with leaves
  (c) => `<g fill="#7bbf59" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M150 96 q16 2 26 -6 q-6 14 -22 12 Z"/><path d="M150 96 q-14 -2 -22 -12 q4 14 20 14 Z"/></g>` + flower(150, 78, 15, c, '#ffd166'),
  // daisy chain on a green stem
  (c) => `<path d="M56 100 Q120 62 184 100" fill="none" stroke="#6fb04a" stroke-width="3"/>` +
    [[62, 96], [86, 80], [110, 70], [134, 70], [158, 80], [182, 96]].map(([x, y]) => flower(x, y, 7, c, '#fff3cf')).join(''),
  // leafy vine circlet with two little buds
  (c) => `<path d="M58 98 Q120 60 182 98" fill="none" stroke="#5a9e4a" stroke-width="4" stroke-linecap="round"/><g fill="#7bbf59" stroke="${S}" stroke-width="1.6">` +
    [[70, 90, -34], [92, 76, -18], [120, 66, 0], [148, 76, 18], [170, 90, 34]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="11" transform="rotate(${r} ${x} ${y})"/>`).join('') +
    `</g>` + flower(104, 72, 6, c, '#ffd166') + flower(136, 72, 6, c, '#ffd166'),
  // rosebud circlet
  (c) => `<path d="M60 98 Q120 62 180 98" fill="none" stroke="#6fb04a" stroke-width="3"/>` +
    [[72, 92], [104, 74], [136, 74], [168, 92]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="8" fill="${c}" stroke="${S}" stroke-width="2"/><path d="M-3 2 a4 4 0 1 1 4 -4" fill="none" stroke="${S}" stroke-width="1.4" opacity="0.5"/></g>`).join('') +
    `<g fill="#7bbf59" stroke="${S}" stroke-width="1.4"><ellipse cx="88" cy="86" rx="4" ry="7" transform="rotate(-24 88 86)"/><ellipse cx="152" cy="86" rx="4" ry="7" transform="rotate(24 152 86)"/></g>`,
  // two-tone flower ring
  (c) => `<path d="M62 98 Q120 62 178 98" fill="none" stroke="${S}" stroke-width="2" opacity="0.2"/>` +
    flower(68, 92, 9, c, '#ff7fa8') + flower(96, 74, 9, '#c77dff', '#fff3d6') + flower(120, 66, 10, c, '#ffd166') + flower(144, 74, 9, '#c77dff', '#fff3d6') + flower(172, 92, 9, c, '#ff7fa8'),
];

// Tiny insect antennae peeking above the crown (coloured bulbs).
const ANTENNAE = [
  () => '',
  () => '',
  (c) => `<g fill="none" stroke="${S}" stroke-width="2.6" stroke-linecap="round"><path d="M106 50 q-10 -18 -16 -24"/><path d="M134 50 q10 -18 16 -24"/></g><circle cx="89" cy="25" r="4.5" fill="${c}" stroke="${S}" stroke-width="2"/><circle cx="151" cy="25" r="4.5" fill="${c}" stroke="${S}" stroke-width="2"/>`,
  (c) => `<g fill="none" stroke="${S}" stroke-width="2.6" stroke-linecap="round"><path d="M108 48 C102 34 98 26 96 20"/><path d="M132 48 C138 34 142 26 144 20"/></g><g fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M96 20 l2.2 5 l5 2.2 l-5 2.2 l-2.2 5 l-2.2 -5 l-5 -2.2 l5 -2.2 Z"/><path d="M144 20 l2.2 5 l5 2.2 l-5 2.2 l-2.2 5 l-2.2 -5 l-5 -2.2 l5 -2.2 Z"/></g>`,
];

// A tiny critter perched near the fairy.
const CRITTER = [
  () => '',
  () => '',
  // a ladybug on the cheek
  () => `<g transform="translate(160 138)"><ellipse cx="0" cy="0" rx="8" ry="9" fill="#e0483f" stroke="${S}" stroke-width="2"/><path d="M0 -9 V9" stroke="${S}" stroke-width="2"/><path d="M-8 -6 a8 6 0 0 1 16 0 Z" fill="#2a2030"/><g fill="#2a2030"><circle cx="-4" cy="2" r="1.6"/><circle cx="4" cy="2" r="1.6"/><circle cx="-3" cy="6" r="1.4"/><circle cx="3" cy="6" r="1.4"/></g></g>`,
  // a little butterfly fluttering by the temple
  () => `<g transform="translate(58 78)"><g fill="#f5a6c8" stroke="${S}" stroke-width="1.6"><ellipse cx="-6" cy="-4" rx="6" ry="5"/><ellipse cx="6" cy="-4" rx="6" ry="5"/><ellipse cx="-5" cy="5" rx="4.5" ry="4"/><ellipse cx="5" cy="5" rx="4.5" ry="4"/></g><path d="M0 -8 V8" stroke="${S}" stroke-width="2.4" stroke-linecap="round"/><path d="M0 -8 q-3 -5 -6 -6 M0 -8 q3 -5 6 -6" fill="none" stroke="${S}" stroke-width="1.4"/></g>`,
];

// Floating sparkles, pollen, or a wand.
const SPARKLE = [
  () => '',
  // scattered fairy sparkles
  () => `<g fill="#fff3b0" stroke="#e7c65a" stroke-width="1" stroke-linejoin="round"><path d="M58 60 l2.4 6 l6 2.4 l-6 2.4 l-2.4 6 l-2.4 -6 l-6 -2.4 l6 -2.4 Z"/><path d="M182 92 l1.8 4.4 l4.4 1.8 l-4.4 1.8 l-1.8 4.4 l-1.8 -4.4 l-4.4 -1.8 l4.4 -1.8 Z"/><path d="M64 168 l1.5 3.6 l3.6 1.5 l-3.6 1.5 l-1.5 3.6 l-1.5 -3.6 l-3.6 -1.5 l3.6 -1.5 Z"/></g>`,
  // drifting pollen dots
  () => `<g fill="#ffd166" opacity="0.85">${[[54, 72, 3], [46, 92, 2.4], [60, 150, 2.6], [186, 84, 3], [192, 110, 2.4], [180, 150, 2.6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`,
  // a star-tipped wand by the shoulder
  () => `<g transform="rotate(24 44 172)"><path d="M44 210 L44 168" stroke="#b98a5a" stroke-width="4" stroke-linecap="round"/><path d="M44 160 l3.4 8 l8 3.4 l-8 3.4 l-3.4 8 l-3.4 -8 l-8 -3.4 l8 -3.4 Z" fill="#ffe066" stroke="${S}" stroke-width="2" stroke-linejoin="round"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, wingColor: WINGC, flowerColor: FLOWERC, wings: WINGS, hair: HAIR, eyes: EYES, brows: BROWS, nose: NOSE, mouth: MOUTH, blush: BLUSH, freckles: FRECKLES, crown: CROWN, antennae: ANTENNAE, critter: CRITTER, sparkle: SPARKLE };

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
  const flowerc = p('flowerColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    // Wings are a back layer behind the head — a pair peeks past both shoulders.
    p('wings')(wingc),
    ears(skin),
    head(skin),
    p('blush')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('freckles')(),
    p('hair')(hairc),
    // The flower crown sits on the hairline, in front of the hair.
    p('crown')(flowerc),
    p('antennae')(flowerc),
    p('critter')(),
    p('sparkle')(),
  ];
  return svgDoc(options.size, layers);
}
