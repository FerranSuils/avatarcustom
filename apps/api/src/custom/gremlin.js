/*!
 * "gremlin" — seed-composed 2D avatar style. A chaotic furry imp: HUGE bat-like
 * furry ears (wider than the head), wild fur tufts on the head and cheeks, big
 * mischievous eyes and sharp little teeth. Distinct from the goblin (this one is
 * a furry-eared chaos gremlin, not a gold-obsessed green goblin). Everything is
 * authored on the shared template (viewBox 0 0 240 240, face at cx=120) so any
 * ears + collar + expression combination lines up. Generic cartoon design only.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('gremlin');
const S = '#221c2b';
const W = 4;

// 12 gremlin hides: teals, purples, greys and browns (never goblin-green).
const SKIN = ['#3aa9a0', '#2f8a86', '#5b6b9e', '#8a6bb0', '#6b4e8a', '#8a8f98', '#6f7d88', '#9a9188', '#8a6a4e', '#6e5238', '#5fa0a0', '#a07a9a'];
// 13 grounds: midnight blue, static grey, neon-green tint, cinema red, warehouse…
const BG = ['#2f3f61', '#b8bcc0', '#c9f0bf', '#d99a9a', '#c2b8a2', '#3a4a6a', '#9aa0a8', '#b7f0a8', '#e2a0a0', '#cfc7b4', '#8a94b0', '#a7b0b8', '#dfe3e6'];

const PINK = '#ff5d8f';
const MOUTHD = '#3a2230';
const TONGUE = '#e0748a';
const VOM = '#b6f06e';
const VOMD = '#8fd24e';

// Tonal helper — fur and inner-ear stay in-family with the hide color.
const clamp = (x) => Math.max(0, Math.min(255, Math.round(x)));
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (f <= 1) { r *= f; g *= f; b *= f; }
  else { const t = f - 1; r += (255 - r) * t; g += (255 - g) * t; b += (255 - b) * t; }
  return `#${((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b)).toString(16).slice(1)}`;
};

// Draws a left-side fragment plus its mirror across the face center (x=120).
const mirror = (f) => `${f}<g transform="translate(240 0) scale(-1 1)">${f}</g>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// EARS — the gremlin signature: HUGE bat-like ears sticking out WIDER than the
// head (tips reach x≈4..34, past the head edge at x50), each with an inner-ear
// shade and a fur tuft where it meets the head. Takes (skin, fur, inner).
const earP = (d, c) => `<path d="${d}" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const bt = (fc) => `<path d="M60 118 C54 108 52 98 56 88 C62 98 70 106 78 112 C72 116 66 118 60 118 Z" fill="${fc}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const EARS = [
  // huge upright fans
  (c, fc, ic) => mirror(earP('M70 148 C44 146 20 92 14 42 C40 64 60 90 76 108 Z', c) +
    `<path d="M64 136 C46 128 30 92 26 58 C44 78 58 96 68 110 Z" fill="${ic}"/>` + bt(fc)),
  // wide sideways bat wings
  (c, fc, ic) => mirror(earP('M72 128 C44 120 16 118 4 132 C22 138 40 146 56 150 C44 158 40 168 46 176 C60 166 70 150 76 138 Z', c) +
    `<path d="M66 130 C46 126 28 128 20 136 C34 140 48 146 58 150 C50 154 48 160 52 164 C60 156 64 146 68 138 Z" fill="${ic}"/>` + bt(fc)),
  // big droopy furry ears
  (c, fc, ic) => mirror(earP('M72 118 C48 112 22 122 12 160 C28 152 44 152 54 160 C64 168 74 156 76 134 Z', c) +
    `<path d="M66 124 C48 120 30 128 22 150 C34 146 46 148 54 154 C60 158 66 150 66 134 Z" fill="${ic}"/>` + bt(fc)),
  // rounded huge mouse-bat ears
  (c, fc, ic) => mirror(earP('M72 120 C40 118 14 96 16 62 C20 34 52 34 70 58 C78 70 78 104 76 120 Z', c) +
    `<path d="M66 116 C44 112 28 96 30 70 C34 50 56 52 64 70 C70 82 70 104 68 116 Z" fill="${ic}"/>` + bt(fc)),
  // tall notched double-point
  (c, fc, ic) => mirror(earP('M70 150 C56 150 40 120 34 96 L46 104 L44 78 C56 96 68 112 76 122 Z', c) +
    `<path d="M64 138 C52 132 44 116 40 100 L48 106 L48 90 C56 104 62 116 66 124 Z" fill="${ic}"/>` + bt(fc)),
  // swept-back big ears (caught mid-chaos)
  (c, fc, ic) => mirror(earP('M70 128 C50 118 26 78 6 44 C10 76 20 116 40 140 C52 154 68 150 74 138 Z', c) +
    `<path d="M64 126 C48 116 30 84 20 58 C24 84 32 114 46 132 C54 142 62 138 64 130 Z" fill="${ic}"/>` + bt(fc)),
  // tattered torn ears with bite notches
  (c, fc, ic) => mirror(earP('M70 146 C58 142 44 120 34 96 L40 104 L30 92 C40 86 52 92 60 104 L58 92 L68 108 C72 118 74 138 70 146 Z', c) +
    `<path d="M64 134 C54 128 44 112 38 98 C46 100 54 108 60 118 C64 124 66 130 64 134 Z" fill="${ic}"/>` + bt(fc)),
];

// Wild fur tufts on top of the head (shown above the dome). Takes (fur). Mostly none.
const FUR = [
  () => '',
  () => '',
  // messy spiky tufts
  (fc) => `<g fill="${fc}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M104 48 C100 34 104 24 110 18 C110 30 114 40 120 46 Z"/><path d="M120 46 C118 30 122 18 130 12 C128 26 130 38 134 46 Z"/><path d="M134 46 C136 34 144 26 150 22 C144 32 140 40 140 48 Z"/></g>`,
  // tall ragged crest
  (fc) => `<path d="M92 50 L100 20 L108 44 L116 14 L124 44 L132 16 L140 44 L148 22 L152 50 C136 42 108 42 92 50 Z" fill="${fc}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`,
  // two big side tufts
  (fc) => mirror(`<path d="M96 46 C86 40 78 28 80 16 C88 24 96 34 104 42 C102 46 98 47 96 46 Z" fill="${fc}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`),
  // single cowlick sprout
  (fc) => `<path d="M118 48 C112 32 118 18 128 12 C124 24 126 36 132 44 C128 48 122 49 118 48 Z" fill="${fc}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

// Cheek fur tufts on the sides of the face. Takes (fur). Mostly none.
const CHEEKFUR = [
  () => '',
  () => '',
  // small fluffy tufts
  (fc) => mirror(`<g fill="${fc}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M72 148 C64 146 56 150 52 158 C60 158 66 156 72 154 Z"/><path d="M74 158 C66 158 58 164 56 172 C64 170 70 166 76 164 Z"/></g>`),
  // big mutton chops
  (fc) => mirror(`<path d="M74 140 C60 142 48 154 46 172 C56 168 64 168 74 172 C78 162 78 150 74 140 Z" fill="${fc}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`),
  // spiky cheek fur
  (fc) => mirror(`<g fill="${fc}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M74 144 L58 148 L72 154 Z"/><path d="M76 156 L58 162 L74 166 Z"/><path d="M76 168 L62 176 L78 178 Z"/></g>`),
];

const BROWS = [
  // relaxed
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // flat
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // worried, uneven
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // scheming angry slant
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised / surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick bushy bars
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// Expression building blocks (shared anchors: cy 126, cx 98 / 142).
const eyeO = (cx, r = 11) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="127" r="${r * 0.46}" fill="${S}"/><circle cx="${cx - 2}" cy="123" r="2" fill="#fff"/>`;
const heart = (cx, cy, fill) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="${fill}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 140 C${cx - 4} 150 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 150 ${cx} 140 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set. Index 1 mischief hearts, 2 dizzy X-X, 3 crying.
const EYES = [
  // big mischievous round
  () => eyeO(98, 12) + eyeO(142, 12),
  // hearts — up to no good
  () => heart(98, 126, PINK) + heart(142, 126, PINK) +
    `<circle cx="84" cy="112" r="1.7" fill="${PINK}"/><circle cx="156" cy="112" r="1.7" fill="${PINK}"/>`,
  // dizzy X-X
  () => xeye(98, 126) + xeye(142, 126),
  // crying
  () => eyeO(98) + eyeO(142) + tear(90) + tear(150),
  // wink
  () => `<path d="M87 127 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy
  () => `<path d="M87 129 Q98 118 109 129" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 129 Q142 118 153 129" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="15" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="15" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content
  () => `<path d="M88 124 Q98 133 108 124" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 124 Q142 133 152 124" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // shifty side-glance
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="104" cy="127" r="5.5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="148" cy="127" r="5.5" fill="${S}"/>`,
  // manic wide — tiny pupils in big whites
  () => `<circle cx="98" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="3" fill="${S}"/><circle cx="142" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="3" fill="${S}"/>`,
  // angry glare
  () => `<circle cx="98" cy="128" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="100" cy="130" r="5" fill="${S}"/><circle cx="142" cy="128" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="140" cy="130" r="5" fill="${S}"/><path d="M86 116 L112 124" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M154 116 L128 124" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
];

// NOSE — small imp noses. Takes (skin) for the fleshy variants.
const NOSE = [
  // dark triangle button
  () => `<path d="M114 149 L120 140 L126 149 Z" fill="${S}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // tiny round
  () => `<circle cx="120" cy="147" r="4.5" fill="${S}"/>`,
  // pink cat nose
  () => `<path d="M114 144 L126 144 L120 151 Z" fill="#c97a86" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // snub with nostrils
  () => `<path d="M112 146 q8 8 16 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="145" r="1.8" fill="${S}"/><circle cx="126" cy="145" r="1.8" fill="${S}"/>`,
  // upturned snout
  (c) => `<path d="M113 150 C113 142 127 142 127 150 C124 154 116 154 113 150 Z" fill="${shade(c, 0.85)}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="117" cy="149" rx="1.8" ry="2.4" fill="${S}"/><ellipse cx="123" cy="149" rx="1.8" ry="2.4" fill="${S}"/>`,
];

// MOUTH — avataaars-grade set, heavy on the sharp little gremlin teeth.
// Index 4 vomit, 5 chaos scream. Anchored ~y165.
const MOUTH = [
  // jagged grin
  () => `<path d="M100 160 Q120 168 140 160 Q138 180 120 182 Q102 180 100 160 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M102 161 L107 170 L112 162 L117 170 L122 162 L127 170 L132 162 L138 161 Q120 166 102 161 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // manic laugh — jagged top and bottom
  () => `<path d="M98 156 Q120 150 142 156 Q144 182 120 190 Q96 182 98 156 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 157 L105 166 L110 158 L115 166 L120 158 L125 166 L130 158 L135 166 L140 157 Q120 151 100 157 Z" fill="#fff" stroke="${S}" stroke-width="1.5"/><path d="M106 188 L110 180 L114 187 L119 180 L123 188 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // grimace — teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="6" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M106 157 v20 M116 157 v20 M126 157 v20 M136 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out with two fangs
  () => `<path d="M104 160 Q120 172 136 160" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M110 162 L114 170 L118 162 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><path d="M122 162 L126 170 L130 162 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><path d="M114 170 Q113 184 122 184 Q131 184 130 170 Q122 175 114 170 Z" fill="${TONGUE}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit (index 4)
  () => `<path d="M104 158 Q120 150 136 158 Q136 170 120 175 Q104 170 104 158 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M110 164 C107 178 106 190 109 199 Q120 206 131 199 C134 190 133 178 130 164 Q120 171 110 164 Z" fill="${VOM}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="115" cy="186" rx="2.6" ry="3.4" fill="${VOMD}"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="${VOMD}"/>` +
    `<circle cx="106" cy="203" r="3" fill="${VOM}" stroke="${S}" stroke-width="2"/><circle cx="133" cy="201" r="2.6" fill="${VOM}" stroke="${S}" stroke-width="2"/>`,
  // chaos scream (index 5)
  () => `<path d="M99 154 Q120 146 141 154 Q147 180 120 194 Q93 180 99 154 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M101 155 L106 164 L111 156 L116 164 L121 156 L126 164 L131 156 L139 155 Q120 149 101 155 Z" fill="#fff" stroke="${S}" stroke-width="1.5"/><path d="M108 186 Q120 178 132 186 Q120 192 108 186 Z" fill="${TONGUE}"/>`,
  // eating / chewing with a morsel
  () => `<path d="M106 165 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><rect x="146" y="155" width="9" height="9" rx="2" transform="rotate(20 150 160)" fill="#e2b06a" stroke="${S}" stroke-width="2"/>`,
  // sad frown with a tiny fang
  () => `<path d="M104 173 Q120 159 136 173" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M118 165 L121 172 L124 165 Z" fill="#fff" stroke="${S}" stroke-width="1.3" stroke-linejoin="round"/>`,
  // serious line with a snaggle fang
  () => `<path d="M104 166 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M126 167 L129 175 L132 167 Z" fill="#fff" stroke="${S}" stroke-width="1.3" stroke-linejoin="round"/>`,
  // disbelief wavy
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // snaggletooth smirk
  () => `<path d="M104 165 q16 6 30 -3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M116 166 L120 178 L124 166 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // hungry drooling open
  () => `<path d="M102 158 Q120 152 138 158 Q140 176 120 184 Q100 176 102 158 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 159 L109 167 L114 160 L119 167 L124 160 L129 167 L136 159 Q120 154 104 159 Z" fill="#fff" stroke="${S}" stroke-width="1.5"/><path d="M132 182 C132 192 130 200 134 204 C138 200 137 192 136 183 Z" fill="${TONGUE}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

// GLASSES — chaotic optics. Mostly none. 3D glasses sit over the eyes.
const GLASSES = [
  () => '',
  () => '',
  // red/cyan 3D glasses
  () => `<g stroke="${S}" stroke-width="3"><rect x="80" y="114" width="34" height="24" rx="4" fill="#e23b3b" opacity="0.82"/><rect x="126" y="114" width="34" height="24" rx="4" fill="#2bb3d6" opacity="0.82"/><path d="M114 120 h12"/><path d="M80 118 l-14 -3"/><path d="M160 118 l14 -3"/></g>`,
  // cracked goggles pushed up on the forehead
  () => `<g stroke="${S}" stroke-width="3" fill="#9aa0a8"><circle cx="98" cy="96" r="14"/><circle cx="142" cy="96" r="14"/></g><path d="M112 96 h16" stroke="${S}" stroke-width="4"/><path d="M92 90 l8 8 M104 90 l-8 8 M136 90 l8 8" stroke="#fff" stroke-width="1.5"/>`,
];

// COLLAR — stolen junk the gremlin is wearing. Mostly none.
const shoulders = (c) => `<path d="M54 240 L56 206 C84 222 156 222 184 206 L186 240 Z" fill="${c}"/>`;
const COLLAR = [
  () => '',
  () => '',
  // torn denim overalls with buckles
  () => gw(shoulders('#4a6a9a')) +
    `<rect x="88" y="206" width="10" height="32" rx="2" fill="#3f5c86" stroke="${S}" stroke-width="2.5"/><rect x="142" y="206" width="10" height="32" rx="2" fill="#3f5c86" stroke="${S}" stroke-width="2.5"/>` +
    `<rect x="86" y="214" width="14" height="9" rx="2" fill="#c9a24a" stroke="${S}" stroke-width="2"/><rect x="140" y="214" width="14" height="9" rx="2" fill="#c9a24a" stroke="${S}" stroke-width="2"/>` +
    `<path d="M62 226 l6 -8 6 8 6 -8 6 8" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`,
  // a stolen sock worn as a scarf
  () => gw(`<path d="M62 212 C90 230 150 230 178 212 L182 226 C150 244 90 244 58 226 Z" fill="#d9846b"/>`) +
    `<path d="M80 222 h64" stroke="#b85f4a" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M170 218 C188 220 192 236 180 244 L166 244 C172 236 168 226 160 224 Z" fill="#e0a08a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // fluffy fur collar
  () => `<g fill="#c3bdb0" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M52 214 q10 -14 20 0 q10 -14 20 0 q10 -14 20 0 q10 -14 20 0 q10 -14 20 0 q10 -14 20 0 L192 240 L48 240 Z"/></g>`,
  // torn rag tank top
  () => gw(shoulders('#7a6b58')) +
    `<path d="M54 240 L60 216 L66 232 L74 218 L82 234 L90 220 L98 236 L98 240 Z" fill="#6b5d4c"/><path d="M186 240 L180 216 L174 232 L166 218 L158 234 L150 220 L142 236 L142 240 Z" fill="#6b5d4c"/>`,
];

// ACCESSORY — chaos props by the shoulders (they break things!). Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // a swiped wrench
  () => `<g transform="translate(198 208) rotate(32)" stroke="${S}" stroke-width="3" stroke-linejoin="round" fill="#b8bcc0"><rect x="-5" y="-2" width="10" height="40" rx="3"/><path d="M-9 -2 C-9 -13 9 -13 9 -2 L4 4 L9 10 C9 21 -9 21 -9 10 L-4 4 Z"/></g>`,
  // a boinging spring
  () => `<g transform="translate(42 214)" stroke="${S}" stroke-width="3" fill="none" stroke-linecap="round"><path d="M0 26 C-15 22 -15 12 0 8 C15 4 15 -6 0 -10 C-13 -13 -15 -20 -4 -24"/></g>`,
  // a chewed cable spitting sparks
  () => `<path d="M40 238 C50 220 44 208 58 200" fill="none" stroke="#333" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M56 202 l-5 -4 M60 200 l5 -3" stroke="#e2604f" stroke-width="2.5" stroke-linecap="round"/>` +
    `<path d="M58 198 l-3 -7 M58 198 l7 -2 M58 198 l1 -8 M58 198 l-7 -1" stroke="${'#f4c542'}" stroke-width="2.5" stroke-linecap="round"/>` +
    `<path d="M62 190 l3 4 3 -4 3 4" fill="none" stroke="#ffd166" stroke-width="2"/>`,
  // a tub of popcorn
  () => `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M28 240 L24 210 L56 210 L52 240 Z" fill="#e23b3b"/><path d="M24 210 h32"/></g><path d="M32 210 v30 M42 210 v30 M50 210 v30" stroke="#fff" stroke-width="3" opacity="0.6"/>` +
    `<g fill="#f7e4a0" stroke="${S}" stroke-width="1.5"><circle cx="32" cy="206" r="5"/><circle cx="42" cy="202" r="5"/><circle cx="52" cy="206" r="5"/><circle cx="38" cy="210" r="4"/><circle cx="48" cy="210" r="4"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, ears: EARS, collar: COLLAR, cheekFur: CHEEKFUR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, glasses: GLASSES, fur: FUR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const furc = shade(skin, 0.66);
  const innerc = shade(skin, 0.82);
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    p('ears')(skin, furc, innerc),
    head(skin),
    p('collar')(),
    p('cheekFur')(furc),
    p('brows')(),
    p('eyes')(),
    p('nose')(skin),
    p('mouth')(),
    p('glasses')(),
    // head-top fur sits above the dome; drawn late so it reads on top
    p('fur')(furc),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
