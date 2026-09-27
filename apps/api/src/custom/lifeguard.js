/*!
 * "lifeguard" — seed-composed 2D avatar style. Beach lifeguards with a flat,
 * bold-outline look: the signature red tank with a white CROSS, a whistle on
 * a cord, a zinc nose stripe (white / blue / pink), opaque sunglasses
 * (aviator / sport wrap — they suppress the eye render), a visor / bucket /
 * straw hat category (single wide silhouette, hat rule; none shows the
 * sun-bleached surfer hair), sunburn / freckles / wet-hair-drip marks, and
 * beach props: the floating rescue can (torpedo buoy) by the shoulder,
 * binoculars, a beach-umbrella tip, a seagull and a sunscreen bottle.
 * Avataaars-grade expression sets — from horizon-scanning squints to full
 * comic vomit. Authored on the shared template (viewBox 0 0 240 240, face at
 * cx=120) so every combination fits. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('lifeguard');
const S = '#122b36';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#f2c6a0', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#b87a4b', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21'];
// Sun-bleached blonds and sandy tones, with a few naturals.
const HAIRC = ['#f7e7a8', '#f2d98c', '#e6c878', '#d9b25f', '#caa14a', '#d9a066', '#b8763a', '#a85a2a', '#6f4e37', '#3a2a20'];
// Beach sand, sea teal, sky, sunset coral, pool blue.
const BG = ['#f2d8a7', '#eccaa2', '#f9e2b8', '#2a9d8f', '#5fb8ab', '#7fd4c1', '#b6e3f4', '#8ecbe8', '#ff8b6a', '#ffb066', '#ffd9a8', '#4aa8d8', '#2e86c1'];
// Lifeguard reds for the tank.
const TANKC = ['#e03131', '#d64545', '#c92a2a', '#e8590c'];

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Tank-top building blocks: bare shoulders in skin, a chest panel, straps and
// the signature white cross.
const shoulders = (c) =>
  `<path d="M40 240 C42 216 60 206 92 203 L110 216 Q120 221 130 216 L148 203 C180 206 198 216 200 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const crew = (c) =>
  `<path d="M92 203 L110 216 Q120 221 130 216 L148 203" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
const tankBody = (c) =>
  `<path d="M78 240 L81 214 Q120 228 159 214 L162 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const straps = (c) =>
  `<path d="M95 202 L106 221 M145 202 L134 221" stroke="${S}" stroke-width="13" stroke-linecap="round" fill="none"/>` +
  `<path d="M95 202 L106 221 M145 202 L134 221" stroke="${c}" stroke-width="8" stroke-linecap="round" fill="none"/>`;
const cross = (f) =>
  `<g fill="${f}"><rect x="116" y="223" width="8" height="16" rx="1.5"/><rect x="111.5" y="227" width="17" height="8" rx="1.5"/></g>`;

// COLLAR — red tank with a white cross (signature). Takes (red, skin).
const COLLAR = [
  // classic red tank, white cross
  (c, skin) => shoulders(skin) + tankBody(c) + straps(c) + cross('#fff'),
  // red tank with white trim
  (c, skin) => shoulders(skin) + tankBody(c) + straps(c) +
    `<path d="M81 214 Q120 228 159 214" fill="none" stroke="#fff" stroke-width="3.5"/>` + cross('#fff'),
  // tank with a round white badge and red cross
  (c, skin) => shoulders(skin) + tankBody(c) + straps(c) +
    `<circle cx="120" cy="230" r="11.5" fill="#fff" stroke="${S}" stroke-width="2.5"/>` +
    `<g fill="${c}"><rect x="117" y="222.5" width="6" height="15" rx="1.2"/><rect x="112.5" y="227" width="15" height="6" rx="1.2"/></g>`,
  // long-sleeve red rash guard with a small chest cross
  (c) => shoulders(c) + crew('#f7f4ee') +
    `<g fill="#fff"><rect x="88" y="218" width="6.5" height="16" rx="1.2"/><rect x="83.2" y="222.8" width="16" height="6.5" rx="1.2"/></g>`,
  // surf-club yellow over red, cross on the chest band
  (c) => shoulders('#f5c542') + tankBody(c) + cross('#fff'),
  // white tank with a red cross
  (c, skin) => shoulders(skin) + tankBody('#f7f4ee') + straps('#f7f4ee') + cross(c),
];

// WHISTLE — on a cord around the neck, hanging to the side of the cross.
// The render swaps it out when the whistle-blow expression is drawn.
const whistleAt = (cord, body) =>
  `<path d="M100 205 Q120 215 140 205 M138 206 L146 225" fill="none" stroke="${cord}" stroke-width="2.5"/>` +
  `<g transform="translate(146 228) rotate(20)"><rect x="-13" y="-5" width="15" height="9" rx="2.5" fill="${body}" stroke="${S}" stroke-width="2.5"/><circle cx="7" cy="1" r="8" fill="${body}" stroke="${S}" stroke-width="2.5"/><circle cx="7" cy="1" r="2.2" fill="${S}"/></g>`;
const WHISTLE = [
  () => '',
  () => whistleAt('#d64545', '#c9ced6'),
  () => whistleAt('#122b36', '#e8722a'),
  () => whistleAt('#f7f4ee', '#c9ced6'),
  () => whistleAt('#2a9d8f', '#23262b'),
];

// ZINC — sunscreen stripe over the nose. White, blue or pink; mostly none.
const zinc = (c) =>
  `<path d="M111 132 Q120 127 129 132 L127 149 Q120 153 113 149 Z" fill="${c}" opacity="0.92"/>` +
  `<path d="M113 137 q7 -3 14 0" stroke="#00000018" stroke-width="2" fill="none"/>`;
const ZINC = [
  () => '',
  () => '',
  () => zinc('#ffffff'),
  () => zinc('#8fd0f0'),
  () => zinc('#f7a8c8'),
];

// SUNGLASSES — aviator and sport wrap have opaque lenses: the render skips
// the eyes underneath them (see SHADED). Several none entries.
const SUNGLASSES = [
  () => '',
  () => '',
  () => '',
  () => '',
  // gold-rim aviators (opaque)
  () => `<g stroke="${S}" stroke-width="3"><path d="M80 113 L114 113 Q113 139 97 139 Q80 137 80 113 Z" fill="#26333b"/><path d="M160 113 L126 113 Q127 139 143 139 Q160 137 160 113 Z" fill="#26333b"/><path d="M114 117 q6 -6 12 0" fill="none"/><path d="M80 116 l-14 -4 M160 116 l14 -4" fill="none"/></g>` +
    `<path d="M78 112 h84" stroke="#d4a94e" stroke-width="3.5" stroke-linecap="round"/>` +
    `<path d="M87 118 l9 9 M93 116 l11 11" stroke="#ffffff" stroke-width="2.5" opacity="0.35"/>`,
  // sport wrap visor shades (opaque)
  () => `<path d="M76 111 Q120 103 164 111 L160 133 Q120 143 80 133 Z" fill="#1d262c" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M88 120 q32 -7 64 0" stroke="#4fd0e0" stroke-width="3" fill="none" opacity="0.75"/>` +
    `<path d="M78 114 l-14 -5 M162 114 l14 -5" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];
// Indices of SUNGLASSES whose opaque lenses suppress the eye render.
const SHADED = new Set([4, 5]);

// HAT — visor / bucket / straw, each a single wide silhouette that meets the
// head at full width (hat rule); suppresses the hair category. The visor is
// open-topped, so it paints its own tucked hair dome (takes hairColor).
const HAT = [
  () => '',
  () => '',
  () => '',
  // red visor over tucked hair
  (hc) => `<path d="M58 96 C58 56 88 40 120 40 C152 40 182 56 182 96 Z" fill="${hc}" stroke="${S}" stroke-width="${W}"/>` +
    `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M52 92 C52 92 84 76 120 76 C156 76 188 92 188 92 L186 106 C186 106 156 91 120 91 C84 91 54 106 54 106 Z" fill="#e03131"/><path d="M40 98 C64 88 96 86 120 86 L120 98 C96 98 66 100 46 108 Z" fill="#e03131"/></g>`,
  // white bucket hat with a red band
  () => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M120 38 C156 38 180 54 184 88 L198 106 C158 93 82 93 42 106 L56 88 C60 54 84 38 120 38 Z" fill="#f2ead8"/><path d="M58 80 C100 72 140 72 182 80 L184 88 C140 79 100 79 56 88 Z" fill="#e03131" stroke-width="3"/></g>`,
  // wide-brim straw sun hat
  () => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><ellipse cx="120" cy="90" rx="88" ry="15" fill="#e6c17a"/><path d="M64 90 C64 50 88 34 120 34 C152 34 176 50 176 90 Z" fill="#e6c17a"/><rect x="64" y="72" width="112" height="14" fill="#e03131" stroke-width="3"/></g>`,
];

// HAIR — sun-bleached surfer styles, shown only when there is no hat. Takes (c).
const HAIR = [
  // shaggy surfer mop with flipped side locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M48 124 C48 62 82 38 120 38 C158 38 192 62 192 124 C192 100 176 84 154 86 C152 68 92 68 88 88 C68 84 48 100 48 124 Z"/><path d="M48 116 Q38 134 46 148 Q56 142 56 126 Z"/><path d="M192 116 Q202 134 194 148 Q184 142 184 126 Z"/></g>`,
  // long beach waves with side locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z"/><path d="M50 108 C44 150 46 180 52 200 C60 190 62 176 66 158 C60 140 56 122 58 110 Z"/><path d="M190 108 C196 150 194 180 188 200 C180 190 178 176 174 158 C180 140 184 122 182 110 Z"/></g>`,
  // curly mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  // salty top knot
  (c) => `<circle cx="120" cy="30" r="15" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 L120 60" stroke="${S}" stroke-width="${W}"/><path d="M58 116 C58 74 86 46 120 46 C154 46 182 74 182 116 C182 98 168 86 150 88 C150 72 90 72 90 88 C72 86 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // short crop swoop
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // scalloped sun-dried fringe
  (c) => `<path d="M52 116 C52 66 84 42 120 42 C156 42 188 66 188 116 C188 116 180 118 172 112 C170 118 160 120 156 112 C154 118 144 120 140 112 C138 118 128 120 124 112 C122 118 112 120 108 112 C106 118 96 120 92 112 C90 118 80 120 76 112 C72 118 60 118 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // big beachy afro
  (c) => `<circle cx="120" cy="70" r="60" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M60 120 C60 120 60 96 74 88 C110 84 130 84 166 88 C180 96 180 120 180 120 Z" fill="${c}"/>`,
  // high ponytail with a red tie
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M178 92 Q206 96 202 128 Q198 158 182 168 Q190 138 176 112 Z"/><path d="M56 116 C56 70 84 44 120 44 C156 44 184 70 184 116 C184 96 168 82 150 84 C150 68 90 68 90 84 C72 82 56 96 56 116 Z"/><circle cx="181" cy="98" r="6" fill="#e03131" stroke-width="3"/></g>`,
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
];

// MARKS — sunburn, freckles, wet-hair drips. Mostly none.
const sunburn =
  `<g fill="#ff6b5e" opacity="0.5"><ellipse cx="82" cy="151" rx="11" ry="6"/><ellipse cx="158" cy="151" rx="11" ry="6"/><ellipse cx="120" cy="136" rx="10" ry="5"/></g>`;
const freckles =
  `<g fill="#8d5524" opacity="0.55">${[[100, 150], [108, 154], [92, 154], [140, 150], [132, 154], [148, 154]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`;
const MARKS = [
  () => '',
  () => '',
  // sunburnt cheeks and nose bridge
  () => sunburn,
  // freckles
  () => freckles,
  // wet hair — drips running down the forehead
  () => `<g fill="#9fd8f0" stroke="${S}" stroke-width="1.8"><path d="M88 104 C85 112 85 117 88 119 C91 117 91 112 88 104 Z"/><path d="M152 100 C149 108 149 113 152 115 C155 113 155 108 152 100 Z"/><path d="M120 98 C117 105 117 110 120 112 C123 110 123 105 120 98 Z"/></g><path d="M100 96 q-1 8 2 13 M138 96 q1 8 -2 13" fill="none" stroke="#7ec8e3" stroke-width="3" stroke-linecap="round"/>`,
  // burnt AND freckly — forgot the SPF
  () => sunburn + freckles,
];

const BROWS = [
  // relaxed arcs
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // flat
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised / surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // worried
  () => `<path d="M86 108 l24 -7" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M154 108 l-24 -7" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6.5" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6.5" stroke-linecap="round"/>`,
  // one raised — did that swimmer just wave?
  () => `<path d="M84 98 q13 -8 26 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h26" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// Small expression building blocks (shared eye anchors: cy 126, cx 98 / 142).
const eyeO = (cx, r = 10) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="127" r="5" fill="${S}"/><circle cx="${cx - 2}" cy="123" r="1.8" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 140 C${cx - 4} 150 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 150 ${cx} 140 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// EYES — avataaars-grade expression set (skipped under opaque sunglasses).
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — sunset over the water
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — wiped out by the big one
  () => xeye(98, 126) + xeye(142, 126),
  // crying — sand in both eyes
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide — fin! FIN!
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="4.5" fill="${S}"/>`,
  // closed content — warm sun, calm water
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance — someone's past the flags again
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // horizon-scanning squint (theme)
  () => `<path d="M86 121 q12 -4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M88 131 q10 4 20 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="99" cy="126" r="3.2" fill="${S}"/><path d="M130 121 q12 -4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 131 q10 4 20 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="143" cy="126" r="3.2" fill="${S}"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — full avataaars-grade set, y≈150..206. Takes (skin) — chewing and
// the whistle-blow use it for puffed cheeks. Index 10 is the WHISTLE-BLOW
// (the cord whistle at the chest is hidden while it is drawn).
const MOUTH = [
  // easy smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big open laugh
  () => `<path d="M102 160 Q120 168 138 160 Q136 186 120 188 Q104 186 102 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M105 162 Q120 168 135 162 L135 168 Q120 172 105 168 Z" fill="#fff"/><ellipse cx="120" cy="181" rx="7" ry="4.5" fill="#e5738a"/>`,
  // serious flat line — on duty
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown — beach closed
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grimace — teeth grid, jellyfish incoming
  () => `<g stroke="${S}"><rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke-width="3.5"/><path d="M96 167 h48" stroke-width="2"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke-width="2"/></g>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // scream-open — EVERYBODY OUT OF THE WATER
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 157 Q120 151 136 157 L135 163 Q120 158 105 163 Z" fill="#fff"/><path d="M108 184 Q120 175 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // vomit — cartoonish light-green stream with drips (too much seawater)
  () => `<path d="M103 158 Q120 151 137 158 Q137 171 120 175 Q103 171 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M108 164 C104 178 103 190 107 199 Q120 206 133 199 C137 190 136 178 132 164 Q120 171 108 164 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="185" rx="2.6" ry="3.2" fill="#7cc94e"/><ellipse cx="126" cy="191" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="104" cy="203" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="135" cy="202" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // eating / chewing — snack-shack churro, cheek bulge and crumbs
  (skin) => `<circle cx="147" cy="163" r="11" fill="${skin}" stroke="${S}" stroke-width="3.5"/><path d="M103 169 q9 6 17 1 q9 5 17 -3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="99" cy="180" r="1.8" fill="#d9a066"/><circle cx="141" cy="182" r="1.8" fill="#d9a066"/>`,
  // disbelief wavy — an inflatable flamingo, past the flags
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // WHISTLE-BLOW with puffed cheeks — everyone back to shore (theme, index 10)
  (skin) => `<circle cx="94" cy="163" r="12" fill="${skin}" stroke="${S}" stroke-width="3.5"/><circle cx="146" cy="163" r="12" fill="${skin}" stroke="${S}" stroke-width="3.5"/>` +
    `<ellipse cx="117" cy="167" rx="7" ry="6" fill="#7a2233" stroke="${S}" stroke-width="3"/>` +
    `<g transform="translate(133 170) rotate(-10)"><rect x="-12" y="-5" width="13" height="9" rx="2.5" fill="#e8722a" stroke="${S}" stroke-width="2.5"/><circle cx="8" cy="2" r="8" fill="#e8722a" stroke="${S}" stroke-width="2.5"/><circle cx="8" cy="2" r="2.2" fill="${S}"/></g>` +
    `<g stroke="${S}" stroke-width="2.5" stroke-linecap="round" fill="none"><path d="M152 152 l8 -6 M157 164 l10 -2 M154 176 l9 4"/></g>`,
  // spitting a jet of seawater (theme)
  () => `<ellipse cx="116" cy="167" rx="6.5" ry="8" fill="#7a2233" stroke="${S}" stroke-width="3.5"/><path d="M124 164 q18 -8 34 2" fill="none" stroke="#5ab0e8" stroke-width="4.5" stroke-linecap="round"/><g fill="#9fd8f0"><circle cx="146" cy="156" r="2.5"/><circle cx="157" cy="162" r="2"/><circle cx="151" cy="170" r="1.8"/></g>`,
];

// ACCESSORY — beach and rescue props. Mostly present, a couple of none.
const ACCESSORY = [
  () => '',
  () => '',
  // the red rescue can (torpedo buoy) by the right shoulder
  () => `<g transform="translate(197 196) rotate(18)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-13" y="-36" width="26" height="72" rx="13" fill="#e03131"/><rect x="-13" y="-15" width="26" height="9" fill="#fff" stroke-width="2.5"/><rect x="-13" y="6" width="26" height="9" fill="#fff" stroke-width="2.5"/><path d="M13 -26 q14 10 0 22" fill="none" stroke-width="2.5"/></g>`,
  // orange rescue can with a cross, left shoulder
  () => `<g transform="translate(43 198) rotate(-16)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-13" y="-36" width="26" height="72" rx="13" fill="#e8722a"/><g fill="#fff" stroke="none"><rect x="-3.5" y="-26" width="7" height="18" rx="1.5"/><rect x="-9" y="-20.5" width="18" height="7" rx="1.5"/></g><path d="M-13 -26 q-14 10 0 22" fill="none" stroke-width="2.5"/></g>`,
  // binoculars — scanning the swell
  () => `<g transform="translate(45 204)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-6 -12 h12 v10 h-12 Z" fill="#26333b"/><rect x="-26" y="-16" width="21" height="34" rx="9" fill="#26333b"/><rect x="5" y="-16" width="21" height="34" rx="9" fill="#26333b"/><circle cx="-15.5" cy="-9" r="5" fill="#4fd0e0" stroke-width="2.5"/><circle cx="15.5" cy="-9" r="5" fill="#4fd0e0" stroke-width="2.5"/></g>`,
  // beach-umbrella tip in the corner
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M244 -4 L180 24 Q188 42 202 54 Z" fill="#e03131"/><path d="M244 -4 L202 54 Q216 66 234 71 Z" fill="#f7f4ee"/><path d="M244 -4 L234 71 Q240 72 246 72 Z" fill="#e03131"/></g><path d="M180 24 Q206 62 246 72" fill="none" stroke="${S}" stroke-width="3.5"/><path d="M181 24 L165 31" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="162" cy="32.5" r="3.5" fill="#f5c542" stroke="${S}" stroke-width="2"/>`,
  // a passing seagull
  () => `<path d="M14 34 Q27 21 40 31 Q53 21 66 31" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="40" cy="36" rx="7.5" ry="5" fill="#fff" stroke="${S}" stroke-width="2.5"/><path d="M47 34 l7 2.5 -7 2.5 Z" fill="#f5c542" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // sunscreen bottle
  () => `<g transform="translate(45 208)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-12" y="-22" width="24" height="40" rx="7" fill="#fff"/><rect x="-7" y="-32" width="14" height="10" rx="3" fill="#e8722a"/><circle cx="0" cy="0" r="6" fill="#f5c542" stroke-width="2.5"/><g stroke="#e0a000" stroke-width="2" fill="none"><path d="M0 -10 v-3 M0 10 v3 M-10 0 h-3 M10 0 h3 M-7 -7 l-2 -2 M7 -7 l2 -2 M-7 7 l-2 2 M7 7 l2 2"/></g></g>`,
];

// The whistle-blow expression replaces the cord whistle at the chest.
const WHISTLE_MOUTH = 10;

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, tankColor: TANKC, collar: COLLAR, whistle: WHISTLE, zinc: ZINC, sunglasses: SUNGLASSES, hat: HAT, hair: HAIR, marks: MARKS, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const tankc = p('tankColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const mouthI = idx(seed, 'mouth', MOUTH.length);
  const sgI = idx(seed, 'sunglasses', SUNGLASSES.length);
  // Headwear hides the hair category (the visor paints its own tucked hair).
  const hatFrag = p('hat')(hairc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    p('collar')(tankc, skin),
    mouthI === WHISTLE_MOUTH ? '' : p('whistle')(),
    ears(skin),
    head(skin),
    p('marks')(),
    p('brows')(),
    // Opaque lenses cover the eyes entirely — skip drawing them.
    SHADED.has(sgI) ? '' : p('eyes')(),
    p('nose')(),
    p('zinc')(),
    MOUTH[mouthI](skin),
    SUNGLASSES[sgI](),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
