/*!
 * "goblin" — seed-composed 2D avatar style. Mischievous fantasy goblins:
 * green/olive/bog-teal skin, LONG pointed ears sticking out wide, big hooked
 * warty noses, and an avataaars-grade expression set (GOLD heart eyes, jagged
 * cackles, gold-tooth grins, vomit, screams…). Every part is authored on the
 * shared template (viewBox 0 0 240 240, face at cx=120) so any ears + hood +
 * expression combination lines up. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('goblin');
const S = '#1e2418';
const W = 4;

// 10+ goblin greens, olives and bog teals.
const SKIN = ['#8fbf5f', '#7dae4e', '#6b9e43', '#5c8f3a', '#a4c46a', '#93a84b', '#7f9440', '#6e8437', '#57a06b', '#4a9a8c', '#3f8a78', '#6fb3a1', '#b1c878', '#86a05a'];
const HAIRC = ['#1f1b16', '#3a2f24', '#57432c', '#7a3f22', '#a34a1f', '#6b6f5a', '#8a8f7a', '#d8d2bd', '#2f4a3c', '#513a5e'];
// Swamp green, cave brown, dusk purple, moss, torchlight amber — 12+.
const BG = ['#c2d1ab', '#aec49a', '#9db88f', '#d4bfa0', '#c2a884', '#b09878', '#c3b0d4', '#af9cc7', '#eec488', '#e0af6c', '#a7c9bf', '#93b8ae', '#d4cca8'];
const CLOTHC = ['#7a6a4f', '#5d5a44', '#6b4a3a', '#4a5568', '#5a6b4a', '#7d5a6b', '#8a7a55'];
const LEATHERC = ['#8a5a33', '#6f4525', '#5a3a22', '#7a6242', '#4e3b2a'];
const GOLD = '#f2c14e';
const GOLDD = '#c9992e';
const BONE = '#f2ecdc';
const MOUTHD = '#4a1a26';
const TONGUE = '#c9647a';

// Tonal helper (inner ears, warts) — derived from the skin so it stays in-family.
const clamp = (x) => Math.max(0, Math.min(255, Math.round(x)));
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (f <= 1) { r *= f; g *= f; b *= f; }
  else { const t = f - 1; r += (255 - r) * t; g += (255 - g) * t; b += (255 - b) * t; }
  return `#${((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b)).toString(16).slice(1)}`;
};

// Draws the left-side fragment plus its mirror across the face center (x=120).
const mirror = (f) => `${f}<g transform="translate(240 0) scale(-1 1)">${f}</g>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// EARS — the goblin signature: LONG pointed ears sticking out wide from the
// head (roots tuck behind the head at x≈66..70, around cy≈132). All variants
// keep a lobe near (55,144) so earrings sit right on every ear.
const earP = (d, c) => `<path d="${d}" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const EARS = [
  // long straight points, slightly upturned
  (c) => mirror(earP('M68 112 C50 102 26 96 10 104 C24 112 34 126 44 144 C52 156 66 152 68 140 Z', c) +
    `<path d="M60 118 C46 110 31 106 21 108 C31 116 40 127 47 139 C52 145 58 142 60 134 Z" fill="${shade(c, 0.78)}"/>`),
  // upswept bat points
  (c) => mirror(earP('M66 108 C54 94 36 76 18 54 C22 78 30 102 40 124 C46 141 62 146 68 132 Z', c) +
    `<path d="M59 112 C50 100 40 86 30 70 C33 88 40 106 48 122 C52 131 58 130 59 122 Z" fill="${shade(c, 0.78)}"/>`),
  // long droopy points
  (c) => mirror(earP('M68 112 C48 104 24 112 12 150 C26 143 40 143 50 150 C60 156 68 146 68 132 Z', c) +
    `<path d="M60 118 C46 113 30 120 22 140 C33 136 44 138 52 143 C56 145 60 140 60 132 Z" fill="${shade(c, 0.78)}"/>`),
  // huge wide wings with a notched underside
  (c) => mirror(earP('M68 106 C42 90 16 86 6 96 C14 102 20 110 26 120 L34 114 L36 128 C42 142 56 152 68 146 Z', c) +
    `<path d="M60 112 C42 101 26 98 17 103 C25 111 31 121 39 133 C45 141 55 145 60 140 Z" fill="${shade(c, 0.78)}"/>`),
  // tall thin fins swept up
  (c) => mirror(earP('M68 150 C54 148 36 112 24 58 C42 72 60 94 70 110 Z', c) +
    `<path d="M58 132 C48 118 38 96 32 74 C42 88 52 104 60 118 C62 124 60 130 58 132 Z" fill="${shade(c, 0.78)}"/>`),
  // wide points with a forked double tip
  (c) => mirror(earP('M68 110 C48 100 24 96 8 108 L20 112 L6 122 C22 126 36 134 46 146 C54 156 66 150 68 138 Z', c) +
    `<path d="M60 116 C46 108 30 106 20 112 C32 118 43 128 51 140 C55 145 60 142 60 134 Z" fill="${shade(c, 0.78)}"/>`),
  // long points with torn bite-notches on top
  (c) => mirror(earP('M68 112 C58 104 48 100 38 98 L40 106 L30 102 C21 100 14 102 10 108 C22 116 32 128 44 144 C52 154 66 150 68 138 Z', c) +
    `<path d="M60 118 C46 110 32 107 22 109 C32 117 41 128 48 139 C52 145 58 142 60 134 Z" fill="${shade(c, 0.78)}"/>`),
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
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

// Expression building blocks (shared eye anchors: cy 126, cx 98 / 142).
const eyeO = (cx, r = 10) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="127" r="5" fill="${S}"/><circle cx="${cx - 2}" cy="123" r="1.8" fill="#fff"/>`;
const heart = (cx, cy, fill) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="${fill}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 140 C${cx - 4} 150 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 150 ${cx} 140 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set. Index 1 is the signature gag: GOLD hearts,
// because this goblin just spotted treasure.
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // GOLD hearts — shinies!!
  () => heart(98, 126, GOLD) + heart(142, 126, GOLD) +
    `<circle cx="84" cy="112" r="1.7" fill="${GOLD}"/><circle cx="156" cy="112" r="1.7" fill="${GOLD}"/>`,
  // dizzy X-X
  () => xeye(98, 126) + xeye(142, 126),
  // crying — open eyes with welling tears
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy closed
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content arcs
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // shifty side glance
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // sly narrow slits — up to no good
  () => mirror(
    `<path d="M84 124 Q98 131 112 124 Q98 117 84 124 Z" fill="#fff" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="101" cy="124" r="3.2" fill="${S}"/>` +
    `<path d="M82 118 L114 121" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`
  ),
];

// NOSE — big hooked, warty, long goblin noses (all flesh-filled and bold).
const NOSE = [
  // great droopy hook
  (c) => `<path d="M111 127 C107 141 109 152 120 157 C131 152 133 141 129 127 C126 120 114 120 111 127 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="113" cy="148" r="1.8" fill="${S}"/><circle cx="127" cy="148" r="1.8" fill="${S}"/>`,
  // long thin pendulum
  (c) => `<path d="M116 124 C112 140 113 151 120 158 C127 151 128 140 124 124 C122 119 118 119 116 124 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="116" cy="147" r="1.5" fill="${S}"/><circle cx="124" cy="147" r="1.5" fill="${S}"/>`,
  // bulbous and warty
  (c) => `<ellipse cx="120" cy="145" rx="13" ry="11" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="114" cy="139" r="2.4" fill="${shade(c, 0.78)}" stroke="${S}" stroke-width="1.3"/><circle cx="126" cy="147" r="2" fill="${shade(c, 0.78)}" stroke="${S}" stroke-width="1.3"/><ellipse cx="113" cy="152" rx="2.2" ry="1.5" fill="${S}"/><ellipse cx="127" cy="152" rx="2.2" ry="1.5" fill="${S}"/>`,
  // crooked, twice-broken
  (c) => `<path d="M117 122 C109 130 116 135 110 143 C105 151 111 159 120 158 C128 157 128 149 122 144 C128 139 124 129 120 123 C119 121 118 121 117 122 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="114" cy="152" r="1.7" fill="${S}"/>`,
  // wide squashed snout
  (c) => `<path d="M105 149 C105 138 111 131 120 131 C129 131 135 138 135 149 C135 155 128 158 120 158 C112 158 105 155 105 149 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="113" cy="149" rx="2.8" ry="3.8" fill="${S}"/><ellipse cx="127" cy="149" rx="2.8" ry="3.8" fill="${S}"/>`,
  // sharp witchy blade
  (c) => `<path d="M112 126 L120 160 L128 126 C125 121 115 121 112 126 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`,
  // hook with a wart right on the tip
  (c) => `<path d="M111 127 C107 141 109 152 120 157 C131 152 133 141 129 127 C126 120 114 120 111 127 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="120" cy="152" r="2.6" fill="${shade(c, 0.78)}" stroke="${S}" stroke-width="1.4"/>`,
];

// MOUTH — full avataaars-grade set plus goblin exclusives. Takes (skin) for
// the puffed-cheek chewing variant; the rest ignore it. Index 4 is vomit,
// 5 is scream, 10 is the jagged-teeth cackle, 11 the gold-tooth grin.
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big open laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace — wide teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="${TONGUE}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — lurid swamp-lime stream with drips (index 4)
  () => `<path d="M103 158 Q120 150 137 158 Q137 171 120 176 Q103 171 103 158 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 164 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 164 Q120 171 109 164 Z" fill="#c6e86e" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#8fc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#8fc94e"/>` +
    `<circle cx="105" cy="204" r="3" fill="#c6e86e" stroke="${S}" stroke-width="2"/><circle cx="134" cy="202" r="2.6" fill="#c6e86e" stroke="${S}" stroke-width="2"/>`,
  // scream — huge dark open mouth (index 5)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="${TONGUE}"/>`,
  // eating / chewing — puffed cheeks and a wavy closed mouth (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.3"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.3"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // jagged-teeth CACKLE (index 10)
  () => `<path d="M97 155 Q120 147 143 155 Q145 179 120 189 Q95 179 97 155 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="4" stroke-linejoin="round"/>` +
    `<path d="M101 156 L106 167 L111 157 L116 168 L121 157 L126 168 L131 157 L136 167 L141 156 Q120 149 101 156 Z" fill="#fff" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>` +
    `<path d="M108 186 L112 176 L117 185 Z" fill="#fff" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M123 185 L128 176 L132 186 Z" fill="#fff" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // gold-tooth grin (index 11)
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>` +
    `<path d="M120.5 163.5 L127.5 163.5 L126.8 171.5 L121 172.5 Z" fill="${GOLD}" stroke="${S}" stroke-width="1.2"/><circle cx="125" cy="166" r="1" fill="#fff"/>`,
];

// WARTS — optional lumpy face warts, tonal with the skin. Mostly none.
const WARTS = [
  () => '',
  () => '',
  () => '',
  (c) => `<g fill="${shade(c, 0.72)}" stroke="${S}" stroke-width="1.6"><circle cx="86" cy="151" r="3.2"/><circle cx="158" cy="147" r="2.7"/><circle cx="150" cy="156" r="1.8"/></g>`,
  (c) => `<g fill="${shade(c, 0.72)}" stroke="${S}" stroke-width="1.6"><circle cx="78" cy="112" r="2.9"/><circle cx="128" cy="192" r="3.2"/><circle cx="136" cy="187" r="1.9"/></g>`,
  (c) => `<circle cx="90" cy="156" r="4.2" fill="${shade(c, 0.72)}" stroke="${S}" stroke-width="1.8"/><path d="M88 151 l-2 -6 M92 151 l2 -5" stroke="${S}" stroke-width="1.5" stroke-linecap="round"/>`,
];

// HAIR — scraggly goblin styles, shown only without headwear. Index 0 is bald.
const HAIR = [
  () => '',
  // scraggly side tufts + a couple of crown wisps
  (c) => mirror(
    `<g fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round">` +
    `<path d="M60 98 C52 90 48 78 52 66 C57 77 63 85 70 91 Z"/>` +
    `<path d="M56 118 C46 114 40 106 40 96 C47 102 55 107 63 109 Z"/>` +
    `<path d="M112 48 C109 38 111 29 117 23 C116 32 118 40 122 46 Z"/></g>`
  ),
  // thin mohawk wisps
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M110 48 C106 34 110 20 116 12 C114 24 116 36 120 46 Z"/><path d="M118 46 C118 28 122 16 128 10 C125 24 126 34 128 44 Z"/><path d="M126 46 C128 34 134 24 140 20 C136 30 135 38 134 46 Z"/></g>`,
  // tied topknot sprout
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M113 44 C111 36 112 30 116 27 L124 27 C128 30 129 36 127 44 Z"/><path d="M112 28 C105 20 103 12 107 6 C111 14 115 20 119 25 Z"/><path d="M121 26 C121 15 125 8 131 4 C128 13 128 19 128 26 Z"/></g>`,
  // wild spikes all around
  (c) => `<path d="M50 120 L58 62 L74 96 L84 40 L100 88 L110 30 L122 86 L134 32 L146 88 L158 44 L170 98 L182 62 L190 120 C190 76 160 42 120 42 C80 42 50 76 50 120 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`,
  // slick crown with a widow's peak
  (c) => `<path d="M52 116 C52 68 82 42 120 42 C158 42 188 68 188 116 C188 96 168 80 150 84 C144 72 132 78 120 96 C108 78 96 72 90 84 C72 80 52 96 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // greasy stringy strands hanging past the ears
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M54 110 C54 68 84 44 120 44 C156 44 186 68 186 110 C186 92 168 80 150 84 C150 70 90 70 90 84 C72 80 54 92 54 110 Z"/><path d="M52 100 C44 126 42 150 46 174 C52 168 56 156 58 142 C56 126 56 110 58 100 Z"/><path d="M188 100 C196 126 198 150 194 174 C188 168 184 156 182 142 C184 126 184 110 182 100 Z"/></g>`,
  // ragged jagged fringe
  (c) => `<path d="M52 114 C52 66 84 42 120 42 C156 42 188 66 188 114 L176 102 L170 118 L160 102 L152 118 L142 102 L134 118 L124 102 L116 118 L106 102 L98 118 L88 102 L80 118 L70 102 L52 114 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`,
];

// HAT — leather cap and ragged hoods, each ONE wide silhouette whose crown is
// as wide as the head at the meet line (y55→x80..160, y72→x64..176,
// y94→x55..185) so no skin ever pokes out above it. Headwear hides the hair.
const HAT = [
  () => '',
  () => '',
  () => '',
  // stitched leather skullcap
  (lc) => `<path d="M54 96 C54 58 88 40 120 40 C152 40 186 58 186 96 C150 86 90 86 54 96 Z" fill="${lc}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M72 88 l3 6 M94 83 l2 7 M120 81 l0 8 M146 83 l-2 7 M168 88 l-3 6" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="120" cy="38" r="4" fill="${lc}" stroke="${S}" stroke-width="2.5"/>`,
  // ragged patched hood with a jagged hem
  (lc, cc) => `<path d="M46 122 C40 52 82 24 120 24 C158 24 200 52 194 122 L186 126 L182 110 L174 126 L168 110 L162 122 C162 98 146 84 120 84 C94 84 78 98 78 122 L72 110 L66 126 L58 110 L54 126 Z" fill="${cc}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<rect x="78" y="46" width="18" height="14" transform="rotate(-14 87 53)" fill="#00000028"/>` +
    `<path d="M82 46 l4 6 M90 44 l4 6" stroke="${S}" stroke-width="1.8"/>` +
    `<path d="M148 42 q10 6 14 16" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.35"/>`,
  // long pointed goblin hood, tip flopped over with a wee gold bell
  (lc, cc) => `<path d="M48 122 C44 60 74 32 106 26 C118 6 150 2 172 10 C160 14 150 22 148 32 C172 46 192 80 192 122 L186 126 C186 100 160 84 120 84 C80 84 54 100 54 126 Z" fill="${cc}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M108 40 C124 32 144 28 158 30" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.4"/>` +
    `<circle cx="172" cy="12" r="4.5" fill="${GOLD}" stroke="${S}" stroke-width="2.5"/>`,
];

// EARRING — gold hoops and dangles on the long ears. Mostly none.
const hoopL = `<circle cx="55" cy="153" r="5.5" fill="none" stroke="${GOLDD}" stroke-width="3.5"/><circle cx="55" cy="144" r="2.2" fill="${GOLD}" stroke="${S}" stroke-width="1.5"/>`;
const EARRING = [
  () => '',
  () => '',
  () => hoopL,
  () => mirror(hoopL),
  // dangling trophy fang
  () => `<circle cx="55" cy="145" r="2.2" fill="${GOLD}" stroke="${S}" stroke-width="1.5"/><path d="M55 147 L55 152" stroke="${S}" stroke-width="1.6"/><path d="M51 152 L55 164 L59 152 Z" fill="${BONE}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
];

// NECKLACE — goblin trophies at the throat. Mostly none.
const NECKLACE = [
  () => '',
  () => '',
  () => '',
  // string of fangs
  () => `<path d="M88 208 Q120 230 152 208" fill="none" stroke="#6b5537" stroke-width="3"/>` +
    `<g fill="${BONE}" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M96 213 L100 224 L104 214 Z"/><path d="M106 217 L110 228 L114 218 Z"/><path d="M116 219 L120 230 L124 219 Z"/><path d="M126 218 L130 228 L134 217 Z"/><path d="M136 214 L140 224 L144 213 Z"/></g>`,
  // stolen gold medallion
  () => `<path d="M94 206 L120 224 L146 206" fill="none" stroke="#6b5537" stroke-width="3.5"/>` +
    `<circle cx="120" cy="229" r="8" fill="${GOLD}" stroke="${S}" stroke-width="3"/><circle cx="120" cy="229" r="4.5" fill="none" stroke="${GOLDD}" stroke-width="1.8"/>`,
];

// COLLAR — ragged goblin outfits. Takes (cloth, leather).
const shoulders = (c) => `<path d="M54 240 L56 206 C84 222 156 222 184 206 L186 240 Z" fill="${c}"/>`;
const COLLAR = [
  // ragged tunic with a torn neckline and a patch
  (cc) => gw(shoulders(cc)) +
    `<path d="M100 215 L106 223 L112 215 L118 223 L124 215 L130 223 L136 215" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<rect x="146" y="224" width="15" height="13" fill="#00000022"/><path d="M149 227 l9 7 M158 227 l-9 7" stroke="${S}" stroke-width="1.8"/>`,
  // leather vest over a shirt
  (cc, lc) => gw(shoulders(cc) +
    `<path d="M56 240 L57 208 C70 219 82 224 94 227 L94 240 Z" fill="${lc}"/>` +
    `<path d="M184 240 L183 208 C170 219 158 224 146 227 L146 240 Z" fill="${lc}"/>`) +
    `<path d="M62 216 l7 5 M70 224 l7 4 M178 216 l-7 5 M170 224 l-7 4" stroke="${S}" stroke-width="2"/>`,
  // heavy draped cowl
  (cc) => gw(`<path d="M50 240 L53 202 C82 224 158 224 187 202 L190 240 Z" fill="${cc}"/>`) +
    `<path d="M60 214 C88 232 152 232 180 214" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.5"/>` +
    `<path d="M70 226 C94 240 146 240 170 226" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.35"/>`,
  // tunic cinched with a knotted rope
  (cc) => gw(shoulders(cc)) +
    `<path d="M54 231 C90 242 150 242 186 231" fill="none" stroke="#9c7a48" stroke-width="7"/>` +
    `<path d="M68 233 l4 -6 M86 237 l4 -6 M104 239 l3 -6 M122 240 l3 -6 M140 238 l4 -6 M158 235 l4 -6" stroke="${S}" stroke-width="1.8"/>` +
    `<circle cx="170" cy="235" r="5" fill="#9c7a48" stroke="${S}" stroke-width="2.5"/>`,
  // spiked leather pauldron on one shoulder
  (cc, lc) => gw(shoulders(cc) +
    `<path d="M50 232 C48 210 62 199 78 201 C92 203 100 214 98 230 Q74 238 50 232 Z" fill="${lc}"/>`) +
    `<path d="M58 206 L52 190 L66 200 Z" fill="${BONE}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M74 200 L74 184 L86 198 Z" fill="${BONE}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M60 222 l8 3 M74 226 l8 2" stroke="${S}" stroke-width="2"/>`,
];

// ACCESSORY — goblin props by the shoulders. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // coin purse spilling gold — a goblin's dearest treasure
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M199 240 C190 236 185 224 191 214 C188 208 194 203 200 206 C206 202 214 205 212 212 C220 220 218 234 210 240 Z" fill="#8a5a33"/><path d="M191 213 Q202 219 212 212" fill="none"/></g>` +
    `<g stroke="${S}" stroke-width="2.5"><circle cx="186" cy="234" r="6" fill="${GOLD}"/><circle cx="174" cy="240" r="6" fill="${GOLD}"/><circle cx="196" cy="242" r="6" fill="${GOLD}"/></g><path d="M183 232 l5 -2 M171 238 l5 -2" stroke="${GOLDD}" stroke-width="1.6"/>`,
  // dagger hilt tucked by the shoulder
  () => `<g transform="translate(44 212) rotate(-16)" stroke="${S}" stroke-linejoin="round"><path d="M-4 2 L0 -26 L4 2 Z" fill="#c9cdd4" stroke-width="2.5"/><rect x="-10" y="1" width="20" height="5" rx="2.5" fill="#6f4525" stroke-width="2.5"/><rect x="-3.5" y="6" width="7" height="15" rx="3.5" fill="#8a5a33" stroke-width="2.5"/><circle cx="0" cy="24" r="3.5" fill="${GOLD}" stroke-width="2"/></g>`,
  // mushroom friend
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M24 240 L24 224 Q34 220 44 224 L44 240 Z" fill="#e8dcc8"/><path d="M14 224 C8 204 60 204 54 224 Q34 231 14 224 Z" fill="#c94f3f"/></g>` +
    `<circle cx="24" cy="212" r="2.6" fill="#fff"/><circle cx="38" cy="209" r="2.2" fill="#fff"/><circle cx="47" cy="216" r="1.8" fill="#fff"/>` +
    `<circle cx="30" cy="230" r="1.4" fill="${S}"/><circle cx="38" cy="230" r="1.4" fill="${S}"/><path d="M31 235 q3 2 6 0" fill="none" stroke="${S}" stroke-width="1.6" stroke-linecap="round"/>`,
  // stacked coin loot
  () => `<g stroke="${S}" stroke-width="2.5"><ellipse cx="34" cy="235" rx="13" ry="5" fill="${GOLD}"/><ellipse cx="34" cy="227" rx="13" ry="5" fill="${GOLD}"/><ellipse cx="34" cy="219" rx="13" ry="5" fill="${GOLD}"/><ellipse cx="58" cy="237" rx="7" ry="6" fill="${GOLD}"/></g>` +
    `<path d="M26 218 h16 M26 226 h16" stroke="${GOLDD}" stroke-width="1.6"/><path d="M55 234 l6 2" stroke="${GOLDD}" stroke-width="1.6"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, clothColor: CLOTHC, leatherColor: LEATHERC, ears: EARS, hat: HAT, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, warts: WARTS, earring: EARRING, necklace: NECKLACE, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const clothc = p('clothColor');
  const leatherc = p('leatherColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // Headwear hides the crown hair so mohawks and topknots don't poke through.
  const hatFrag = p('hat')(leatherc, clothc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    p('ears')(skin),
    head(skin),
    p('collar')(clothc, leatherc),
    p('necklace')(),
    p('warts')(skin),
    p('brows')(),
    p('eyes')(),
    p('nose')(skin),
    p('mouth')(skin),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('earring')(),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
