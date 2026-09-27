/*!
 * "sloth" — seed-composed 2D avatar style. Flat, bold-outline CUTE SLOTHS,
 * front-facing. Authored on the shared template (viewBox 0 0 240 240, face at
 * cx=120): eyes cy124 (cx 98/142), tiny nose ~y150, gentle mouth ~y163. Signature
 * variety is fur + shaggy fur texture + the pale FACE-MASK + the dark sloth
 * EYE-STRIPES + an algae-moss patch. Always-sleepy half-lidded eyes are a strong
 * theme, but the full avataaars-grade expression set is present (a sloth doing a
 * scream/vomit is comedy). Add array entries for more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('sloth');
const S = '#3a2c22';
const W = 4;

// 8 fur tones — grey-brown, tan, mossy-green-tinged, pale grey, cream, dark
// taupe, warm cream, greige.
const FUR = ['#a8977f', '#bfa985', '#9caf88', '#c4c2b6', '#e6dcc6', '#8f7f68', '#d8c8a8', '#b0a894'];
// 6 pale face-mask tones.
const FACEC = ['#efe6d4', '#f2ead9', '#e8ddc8', '#f0e4cf', '#ebe0cd', '#f4ecdd'];
// 5 dark eye-stripe tones.
const STRIPEC = ['#5a3a2a', '#4a3326', '#6a4a30', '#3f2c20', '#5f4636'];
// 13 backgrounds — rainforest green, mossy, dawn, cream, dusk, sky.
const BG = ['#cfe6cf', '#bfe4c0', '#a9d8b0', '#dcebc8', '#f0ead6', '#f5ecd8', '#fde8c8', '#f6d9b8', '#e8d3e8', '#d8c8ec', '#c9e6f0', '#e2f0d8', '#d6ead0'];
// Floral / warm accents for hats, flowers, mug.
const ACCENT = ['#e0507a', '#e06a4a', '#d98cae', '#c0392b', '#8e6fb0', '#e0a000', '#e57e57'];

// --- expression building blocks (shared eye anchors: cy 124, cx 98 / 142) ---
const eye = (cx, r = 10) =>
  `<circle cx="${cx}" cy="124" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx}" cy="125" r="5" fill="${S}"/><circle cx="${cx - 2.5}" cy="121" r="1.8" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 138 C${cx - 4} 148 ${cx - 4} 155 ${cx} 157 C${cx + 4} 155 ${cx + 4} 148 ${cx} 138 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// Shared head oval (fur-colored).
const head = (f) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${f}" stroke="${S}" stroke-width="${W}"/>`;
// Shaggy fur fringe — fur-colored bumps drawn BEHIND the head so only the outer
// tufts show, giving the head a shaggy silhouette.
const shag = (f) =>
  `<g fill="${f}" stroke="${S}" stroke-width="3" stroke-linejoin="round">` +
  [[120, 44, 12], [150, 52, 12], [172, 72, 12], [186, 100, 11], [190, 128, 11], [184, 158, 11], [168, 182, 11],
   [90, 52, 12], [68, 72, 12], [54, 100, 11], [50, 128, 11], [56, 158, 11], [72, 182, 11], [120, 206, 12]]
    .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('') + `</g>`;

// ALGAE — the signature mossy-green patches that grow in sloth fur. Mostly none.
const ALGAE = [
  () => '',
  () => '',
  () => `<g fill="#7fae5a" opacity="0.75"><ellipse cx="66" cy="112" rx="12" ry="9"/><circle cx="58" cy="104" r="4"/><circle cx="74" cy="102" r="3.5"/><circle cx="60" cy="122" r="3"/></g>`,
  () => `<g fill="#7fae5a" opacity="0.7"><ellipse cx="64" cy="110" rx="11" ry="8"/><ellipse cx="176" cy="150" rx="10" ry="7"/><circle cx="150" cy="72" r="4"/><circle cx="80" cy="150" r="3.5"/><circle cx="120" cy="66" r="3.5"/></g>`,
];

// FACE — the pale sloth FACE-MASK. Round faces; the eye-stripes layer on top.
const FACE = [
  // round
  (c) => `<ellipse cx="120" cy="148" rx="54" ry="52" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // wide
  (c) => `<ellipse cx="120" cy="150" rx="60" ry="48" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // rounded-top heart
  (c) => `<path d="M120 100 C92 100 72 118 72 146 C72 176 94 198 120 198 C146 198 168 176 168 146 C168 118 148 100 120 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // two-lobe (dips at center top between the eyes)
  (c) => `<path d="M120 108 C108 98 92 100 84 110 C74 122 74 140 80 152 C74 164 76 182 88 192 C100 200 140 200 152 192 C164 182 166 164 160 152 C166 140 166 122 156 110 C148 100 132 98 120 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

// STRIPE — the signature dark sloth EYE-STRIPES over the pale face. Takes stripe color.
const STRIPE = [
  // classic diagonal bands rising toward the crown
  (c) => `<g stroke="${c}" stroke-width="15" fill="none" stroke-linecap="round" opacity="0.9"><path d="M82 154 C90 138 96 126 106 114 C110 108 115 104 119 101"/><path d="M158 154 C150 138 144 126 134 114 C130 108 125 104 121 101"/></g>`,
  // teardrop patches ringing each eye
  (c) => `<g fill="${c}" opacity="0.88" stroke="${S}" stroke-width="2"><path d="M98 104 C112 104 118 118 116 132 C114 148 104 156 96 152 C86 146 82 128 86 116 C89 108 92 104 98 104 Z"/><path d="M142 104 C128 104 122 118 124 132 C126 148 136 156 144 152 C154 146 158 128 154 116 C151 108 148 104 142 104 Z"/></g>`,
  // thin double stripes
  (c) => `<g stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.85"><path d="M84 150 C92 134 98 120 110 108"/><path d="M92 156 C100 142 106 130 116 118"/><path d="M156 150 C148 134 142 120 130 108"/><path d="M148 156 C140 142 134 130 124 118"/></g>`,
  // connected bandit band across both eyes
  (c) => `<path d="M78 116 C96 106 144 106 162 116 C168 128 166 140 158 146 C150 138 90 138 82 146 C74 140 72 128 78 116 Z" fill="${c}" opacity="0.86" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // short upper stripes only
  (c) => `<g stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round" opacity="0.88"><path d="M88 116 C96 110 104 108 112 110"/><path d="M152 116 C144 110 136 108 128 110"/></g>`,
];

// EYES — sleepy/serene half-lids feature heavily, plus the full avataaars set
// (hearts, dizzy, crying, wink, surprised, content, side-glance).
const EYES = [
  // sleepy half-lidded (theme)
  () => `<g stroke="${S}" stroke-linecap="round" fill="none"><path d="M86 121 q12 6 24 0" stroke-width="4"/><path d="M130 121 q12 6 24 0" stroke-width="4"/><path d="M89 128 q9 2 18 0" stroke-width="2.5"/><path d="M133 128 q9 2 18 0" stroke-width="2.5"/></g><circle cx="98" cy="126" r="2.4" fill="${S}"/><circle cx="142" cy="126" r="2.4" fill="${S}"/>`,
  // super-sleepy, nearly closed (theme)
  () => `<path d="M86 125 q12 5 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 125 q12 5 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // content closed, upward arcs
  () => `<path d="M87 127 Q98 118 109 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 127 Q142 118 153 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // round open (awake)
  () => eye(98) + eye(142),
  // hearts
  () => heart(98, 124) + heart(142, 124),
  // dizzy X-X
  () => xeye(98, 124) + xeye(142, 124),
  // crying — sleepy lids with tears
  () => `<path d="M86 123 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 123 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + tear(92) + tear(150),
  // wink
  () => `<path d="M87 124 q11 7 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eye(142),
  // surprised wide
  () => `<circle cx="98" cy="124" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="125" r="4.5" fill="${S}"/><circle cx="142" cy="124" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="125" r="4.5" fill="${S}"/>`,
  // side glance
  () => `<circle cx="98" cy="124" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="102" cy="125" r="5" fill="${S}"/><circle cx="142" cy="124" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="146" cy="125" r="5" fill="${S}"/>`,
];

// NOSE — tiny round sloth nose around y150.
const NOSE = [
  () => `<ellipse cx="120" cy="150" rx="7" ry="5.5" fill="#4a3326" stroke="${S}" stroke-width="2.5"/>`,
  () => `<path d="M112 147 L128 147 L120 156 Z" fill="#4a3326" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  () => `<path d="M120 148 C115 144 109 146 110 151 C111 155 116 158 120 160 C124 158 129 155 130 151 C131 146 125 144 120 148 Z" fill="#4a3326" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  () => `<ellipse cx="120" cy="150" rx="8" ry="6" fill="#4a3326" stroke="${S}" stroke-width="2.5"/><ellipse cx="117" cy="148" rx="2" ry="1.4" fill="#fff" opacity="0.6"/>`,
];

// MOUTH — the gentle serene smile is the theme, but the full avataaars-grade set
// is present: vomit, scream, tongue-out, grimace, leaf-eating, sad, serious,
// smile, big laugh, disbelief wavy + a sleepy yawn.
const MOUTH = [
  // gentle serene smile (theme)
  () => `<path d="M106 162 Q120 172 134 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // soft content smile with philtrum
  () => `<path d="M120 158 v5" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M104 164 Q120 174 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh open
  () => `<path d="M102 160 Q120 168 138 160 Q136 184 120 186 Q104 184 102 160 Z" fill="#8a3b48" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M106 162 Q120 167 134 162 L131 170 Q120 173 109 170 Z" fill="#fff"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 172 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 166 C113 180 127 180 126 166 Q120 171 114 166 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // grimace — teeth grid
  () => `<rect x="100" y="158" width="40" height="16" rx="7" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M110 158 v16 M120 158 v16 M130 158 v16" stroke="${S}" stroke-width="2"/><path d="M100 166 h40" stroke="${S}" stroke-width="2"/>`,
  // eating a leaf (theme)
  () => `<path d="M104 166 q16 6 32 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><g transform="translate(120 160)"><path d="M0 0 C10 -10 26 -12 34 -6 C26 0 12 4 0 0 Z" fill="#5aa845" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M4 -2 C14 -6 24 -8 30 -6" fill="none" stroke="${S}" stroke-width="1.5"/></g>`,
  // vomit (comedy)
  () => `<path d="M104 158 Q120 150 136 158 Q136 172 120 176 Q104 172 104 158 Z" fill="#6a2a20" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
        `<path d="M110 165 C107 178 106 190 109 199 Q120 207 131 199 C134 190 133 178 130 165 Q120 172 110 165 Z" fill="#8fce4a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
        `<ellipse cx="115" cy="186" rx="2.6" ry="3.4" fill="#6fae37"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#6fae37"/>` +
        `<circle cx="107" cy="205" r="3" fill="#8fce4a" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#8fce4a" stroke="${S}" stroke-width="2"/>`,
  // scream (comedy)
  () => `<path d="M102 156 Q120 148 138 156 Q144 176 120 190 Q96 176 102 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M109 182 Q120 175 131 182 Q120 188 109 182 Z" fill="#e5738a"/>`,
  // sad frown
  () => `<path d="M104 172 Q120 158 136 172" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M106 166 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 166 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sleepy yawn (theme)
  () => `<ellipse cx="120" cy="167" rx="11" ry="14" fill="#7a3040" stroke="${S}" stroke-width="4"/><ellipse cx="120" cy="173" rx="6" ry="5" fill="#e5738a"/>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="82" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.5"/><ellipse cx="158" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.5"/>`,
];

// HAT — tiny toppers on the shaggy crown, SINGLE silhouette (hat rule). Takes accent.
const HAT = [
  () => '',
  () => '',
  // a single perched leaf
  () => `<g transform="translate(120 48)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M0 4 C-6 -18 8 -34 26 -34 C22 -14 14 2 0 4 Z" fill="#5aa845"/><path d="M2 0 C8 -12 16 -22 24 -30" fill="none" stroke="${S}" stroke-width="1.5"/></g>`,
  // party hat (single cone)
  (a) => `<path d="M120 22 L100 72 L140 72 Z" fill="${a}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><circle cx="120" cy="22" r="5" fill="#f2c14e" stroke="${S}" stroke-width="2"/><g fill="#fff" opacity="0.8"><circle cx="116" cy="52" r="2.6"/><circle cx="126" cy="44" r="2.6"/></g>`,
  // little flower tucked at the crown
  (a) => `<g transform="translate(150 60)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><g fill="${a}">${[0, 72, 144, 216, 288].map((ang) => `<ellipse cx="0" cy="-9" rx="6" ry="9" transform="rotate(${ang})"/>`).join('')}</g><circle cx="0" cy="0" r="3.5" fill="#f2c14e"/></g>`,
];

// ACCESSORY — themed sloth props. Takes accent. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // a tree branch across the top with three-toed claws gripping it (hanging)
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="8" y="14" width="224" height="12" rx="6" fill="#8a5a34"/></g>` +
        `<g fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"><path d="M70 26 C66 34 66 42 70 48 M78 26 C74 34 74 42 78 48 M86 26 C82 34 82 42 86 48"/><path d="M154 26 C150 34 150 42 154 48 M162 26 C158 34 158 42 162 48 M170 26 C166 34 166 42 170 48"/></g>`,
  // hibiscus flower in the corner
  (a) => `<g transform="translate(50 196)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><g fill="${a}">${[0, 72, 144, 216, 288].map((ang) => `<ellipse cx="0" cy="-12" rx="8" ry="12" transform="rotate(${ang})"/>`).join('')}</g><circle cx="0" cy="0" r="5" fill="#f2c14e"/><path d="M0 0 l10 14" stroke="#e0a000" stroke-width="2"/></g>`,
  // leaf sprig in the corner
  () => `<g transform="translate(196 196) rotate(20)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round" fill="#5aa845"><path d="M0 0 C-4 -20 8 -34 24 -34 C22 -14 14 2 0 0 Z"/><path d="M-8 6 C-10 -8 0 -18 12 -20 C8 -8 2 2 -8 6 Z"/></g>`,
  // ironic coffee mug
  () => `<g transform="translate(186 200)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-16" y="-14" width="30" height="26" rx="4" fill="#e8e2d8"/><path d="M14 -8 q12 0 12 10 q0 10 -12 10" fill="none"/><path d="M-16 -14 h30" fill="none"/><g stroke="#c9b8a8" stroke-width="2.5" fill="none" opacity="0.8"><path d="M-8 -22 q-3 -5 0 -9 M0 -22 q-3 -5 0 -9 M8 -22 q-3 -5 0 -9"/></g></g>`,
  // a moth friend perched on the fur
  () => `<g transform="translate(60 96)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><ellipse cx="0" cy="0" rx="4" ry="7" fill="#a88a6a"/><path d="M-3 -4 C-16 -12 -20 0 -8 4 Z" fill="#c9b49a"/><path d="M3 -4 C16 -12 20 0 8 4 Z" fill="#c9b49a"/><path d="M-2 -6 l-4 -5 M2 -6 l4 -5" fill="none" stroke-width="2"/><circle cx="-11" cy="-2" r="1.6" fill="#6a5340"/><circle cx="11" cy="-2" r="1.6" fill="#6a5340"/></g>`,
];

const CATS = { bg: BG, fur: FUR, faceColor: FACEC, stripeColor: STRIPEC, accent: ACCENT, algae: ALGAE, face: FACE, stripe: STRIPE, eyes: EYES, nose: NOSE, mouth: MOUTH, blush: BLUSH, hat: HAT, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const fur = p('fur');
  const fc = p('faceColor');
  const sc = p('stripeColor');
  const accent = p('accent');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    shag(fur),
    head(fur),
    p('algae')(),
    p('face')(fc),
    p('stripe')(sc),
    p('blush')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('hat')(accent),
    p('accessory')(accent),
  ];
  return svgDoc(options.size, layers);
}
