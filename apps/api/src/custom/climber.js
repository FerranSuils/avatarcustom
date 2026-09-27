/*!
 * "climber" — seed-composed 2D avatar style. Rock climbers with a flat,
 * bold-outline look: a rounded climbing helmet with vent holes (several
 * colors, incl. a headlamp rig) or a tied head-wrap bandana, chalk dust on
 * cheeks and a chalky handprint, harness straps / a rope coil over the tee
 * and carabiners clinking on the chest. Expression-rich (avataaars-grade
 * mouths and eyes) — the grimace teeth-grid is the crux-move effort face.
 * Authored on the shared template (viewBox 0 0 240 240, face at cx=120) so
 * every combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('climber');
const S = '#26221e';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#e6c878', '#e8e8e8', '#8a8a8a', '#d76fb0', '#5b6cc4'];
// Granite greys, sandstone, alpine blues, forest, sunrise, chalk cream.
const BG = ['#b8bcc2', '#9aa0a8', '#7d838c', '#dcb488', '#cfa070', '#e8cba4', '#a8cbe8', '#7fa8d9', '#5c86b8', '#7a9e7e', '#5c8a5e', '#f4a86a', '#f6c98a', '#efe9dc'];

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;
const shoulders = (c) => `<path d="M54 240 L56 206 C84 222 156 222 184 206 L186 240 Z" fill="${c}"/>`;

// Helmet building blocks. ONE wide silhouette hugging the head dome: the rim
// spans x52..188 (head is x55..185 at y94) so the head tucks fully under it —
// never a narrow crown with a skullcap behind. Rim sits just above the brows.
const shell = (c) =>
  `<path d="M52 98 C52 46 84 26 120 26 C156 26 188 46 188 98 C188 104 183 107 177 105 C140 95 100 95 63 105 C57 107 52 104 52 98 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const vents = () =>
  `<g fill="#2b3038"><ellipse cx="94" cy="54" rx="6" ry="13" transform="rotate(22 94 54)"/><ellipse cx="120" cy="45" rx="6" ry="14"/><ellipse cx="146" cy="54" rx="6" ry="13" transform="rotate(-22 146 54)"/></g>`;
const stripe = (a) =>
  `<path d="M110 27 Q120 24 130 27 L131 95 Q120 91 109 95 Z" fill="${a}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`;
const lamp = () =>
  `<path d="M52 90 C84 79 156 79 188 90 L188 99 C156 88 84 88 52 99 Z" fill="#2b3038"/>` +
  `<rect x="104" y="72" width="32" height="20" rx="4" fill="#3a3f45" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="113" cy="82" r="5.5" fill="#f5d76e" stroke="${S}" stroke-width="2"/>` +
  `<rect x="122" y="76" width="10" height="12" rx="2" fill="#c9ced4" stroke="${S}" stroke-width="2"/>`;
const strap = () =>
  `<g fill="none" stroke="#3a3f45" stroke-width="4" stroke-linecap="round"><path d="M67 104 C69 146 78 170 97 187"/><path d="M173 104 C171 146 162 170 143 187"/><path d="M97 187 Q120 198 143 187"/></g>` +
  `<rect x="88" y="179" width="9" height="9" rx="2" fill="#c9ced4" stroke="${S}" stroke-width="1.8"/>`;
// Head-wrap bandana tied at the back (zigzag hem, knot tails by the ear).
const bandanaWrap = (a) => gw(
  `<path d="M52 102 C52 58 84 38 120 38 C156 38 188 58 188 102 L178 96 Q169 104 160 96 Q151 104 142 96 Q133 104 124 96 Q115 104 106 96 Q97 104 88 96 Q79 104 70 96 L52 102 Z" fill="${a}"/>` +
  `<path d="M56 100 C50 112 40 116 30 116 Q40 122 50 118 Q44 128 36 132 Q52 130 58 116 Z" fill="${a}"/>`
);

// HEADWEAR — signature vented climbing helmets (several colors + a headlamp
// rig) and head-wrap bandanas; a few none entries let the hair show.
const HEADWEAR = [
  () => '',
  () => '',
  () => '',
  // red helmet
  () => shell('#d64545') + vents() + strap(),
  // blue helmet
  () => shell('#2e86de') + vents() + strap(),
  // yellow helmet
  () => shell('#f0b429') + vents() + strap(),
  // white helmet with a red center stripe
  () => shell('#f2f1ec') + stripe('#d64545') + vents() + strap(),
  // green helmet with a headlamp rig
  () => shell('#2e9e5b') + vents() + lamp() + strap(),
  // orange helmet
  () => shell('#e8833a') + vents() + strap(),
  // red polka-dot head-wrap bandana
  () => bandanaWrap('#c0392b') + `<g fill="#ffffff" opacity="0.75"><circle cx="96" cy="66" r="2.5"/><circle cx="126" cy="56" r="2.5"/><circle cx="150" cy="72" r="2.5"/><circle cx="112" cy="80" r="2.5"/><circle cx="140" cy="84" r="2"/></g>`,
  // stitched teal head-wrap bandana
  () => bandanaWrap('#3a6ea8') + `<path d="M60 90 C90 76 150 76 180 90" fill="none" stroke="#00000030" stroke-width="2.5" stroke-dasharray="5 4"/>`,
];

// HAIR — shown only when there is no headwear. Takes (c). First entry = shaved.
const HAIR = [
  () => '',
  // crown swoop
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // messy flicks
  (c) => `<path d="M50 118 C50 68 82 40 120 40 C158 40 190 68 190 118 C184 100 176 88 162 92 L170 78 L152 86 C146 72 134 68 120 70 C106 68 94 72 88 86 L70 78 L78 92 C64 88 56 100 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // wind-blown spikes
  (c) => `<path d="M50 120 L64 70 L82 100 L96 56 L116 96 L126 52 L146 98 L162 64 L178 104 L190 120 C190 78 160 40 120 40 C80 40 50 78 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // top knot
  (c) => `<circle cx="120" cy="30" r="15" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 L120 60" stroke="${S}" stroke-width="${W}"/><path d="M58 116 C58 74 86 46 120 46 C154 46 182 74 182 116 C182 98 168 86 150 88 C150 72 90 72 90 88 C72 86 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // pigtails
  (c) => `<circle cx="52" cy="128" r="22" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="188" cy="128" r="22" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M56 116 C56 70 84 44 120 44 C156 44 184 70 184 116 C184 96 168 82 150 84 C150 68 90 68 90 84 C72 82 56 96 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // scalloped fringe
  (c) => `<path d="M52 116 C52 66 84 42 120 42 C156 42 188 66 188 116 C188 116 180 118 172 112 C170 118 160 120 156 112 C154 118 144 120 140 112 C138 118 128 120 124 112 C122 118 112 120 108 112 C106 118 96 120 92 112 C90 118 80 120 76 112 C72 118 60 118 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long wavy with side locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z"/><path d="M50 108 C44 150 46 180 52 200 C60 190 62 176 66 158 C60 140 56 122 58 110 Z"/><path d="M190 108 C196 150 194 180 188 200 C180 190 178 176 174 158 C180 140 184 122 182 110 Z"/></g>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // crux-focus scowl
  () => `<path d="M86 100 l24 8" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M154 100 l-24 8" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // worried (run-out above the bolt)
  () => `<path d="M86 108 l24 -7" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M154 108 l-24 -7" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // one raised (eyeing the next hold)
  () => `<path d="M84 98 q13 -8 26 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h26" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade expression set. cy≈126, left cx≈98, right cx≈142.
const EYES = [
  // open round
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  // hearts — in love with this line
  () => `<g fill="#e0426e" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M98 134 C90 126 85 119 89 113 C92 108 97 109 98 114 C99 109 104 108 107 113 C111 119 106 126 98 134 Z"/><path d="M142 134 C134 126 129 119 133 113 C136 108 141 109 142 114 C143 109 148 108 151 113 C155 119 150 126 142 134 Z"/></g>`,
  // dizzy X-X — pumped out
  () => `<g stroke="${S}" stroke-width="5" stroke-linecap="round"><path d="M90 118 L106 134 M106 118 L90 134"/><path d="M134 118 L150 134 M150 118 L134 134"/></g>`,
  // crying a tear
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="4.6" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="4.6" fill="${S}"/><path d="M86 140 C82 148 82 154 86 157 C90 154 90 148 86 140 Z" fill="#7ec8e3" stroke="${S}" stroke-width="2"/><path d="M154 144 C151 150 151 155 154 157 C157 155 157 150 154 144 Z" fill="#7ec8e3" stroke="${S}" stroke-width="2" opacity="0.85"/>`,
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  // squint-happy
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="4" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="4" fill="${S}"/>`,
  // closed content (topped out, sun on the face)
  () => `<path d="M88 127 q10 7 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 127 q10 7 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M92 132 l-3 4 M104 133 l3 4 M136 133 l-3 4 M148 132 l3 4" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // side glance (checking the last piece)
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="4.5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="4.5" fill="${S}"/>`,
  // route-reading look-up (pupils high, scanning the next hold)
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="120" r="5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="120" r="5" fill="${S}"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// CHALK — dustings of climbing chalk on the face (and a handprint). Mostly none.
const CHALK = [
  () => '',
  () => '',
  // cheek dusting
  () => `<g fill="#f4f2ea" opacity="0.85"><ellipse cx="82" cy="150" rx="11" ry="6"/><ellipse cx="158" cy="150" rx="11" ry="6"/><circle cx="72" cy="142" r="1.8"/><circle cx="92" cy="158" r="1.8"/><circle cx="150" cy="142" r="1.8"/><circle cx="168" cy="156" r="1.8"/></g>`,
  // smudge across the nose
  () => `<ellipse cx="121" cy="139" rx="8" ry="6" fill="#f4f2ea" opacity="0.9"/><g fill="#f4f2ea" opacity="0.85"><circle cx="110" cy="132" r="1.6"/><circle cx="131" cy="130" r="1.6"/><circle cx="126" cy="147" r="1.6"/></g>`,
  // heavy dusting + a chalky handprint slapped on the shoulder
  () => `<g fill="#f4f2ea" opacity="0.8"><ellipse cx="82" cy="150" rx="12" ry="7"/><ellipse cx="158" cy="150" rx="12" ry="7"/><ellipse cx="120" cy="140" rx="8" ry="5"/><ellipse cx="100" cy="98" rx="10" ry="5"/><circle cx="140" cy="100" r="3"/><circle cx="90" cy="164" r="2"/><circle cx="152" cy="166" r="2"/></g>` +
    `<g fill="#f4f2ea" opacity="0.9"><ellipse cx="76" cy="226" rx="9" ry="12"/><ellipse cx="65" cy="212" rx="3" ry="5" transform="rotate(-24 65 212)"/><ellipse cx="72" cy="209" rx="3" ry="5.5" transform="rotate(-8 72 209)"/><ellipse cx="80" cy="209" rx="3" ry="5.5" transform="rotate(6 80 209)"/><ellipse cx="87" cy="212" rx="3" ry="5" transform="rotate(22 87 212)"/></g>`,
];

// MARKS — sweat and crag scrapes. Mostly none.
const MARKS = [
  () => '',
  () => '',
  () => '',
  // sweat drops at the temples
  () => `<g fill="#9fd8f0" stroke="${S}" stroke-width="1.8"><path d="M84 146 C80 154 80 159 84 161 C88 159 88 154 84 146 Z"/><path d="M158 142 C154 150 154 155 158 157 C162 155 162 150 158 142 Z"/></g>`,
  // pouring sweat + a flying drop
  () => `<g fill="#9fd8f0" stroke="${S}" stroke-width="1.8"><path d="M84 144 C80 152 80 157 84 159 C88 157 88 152 84 144 Z"/><path d="M158 140 C154 148 154 153 158 155 C162 153 162 148 158 140 Z"/><path d="M96 112 C93 118 93 122 96 124 C99 122 99 118 96 112 Z"/><circle cx="176" cy="112" r="3.5"/></g>`,
  // crux scrape on the cheek
  () => `<g stroke="#c0392b" stroke-width="2.5" stroke-linecap="round" opacity="0.7"><path d="M148 146 l14 10 M146 154 l14 10"/></g>`,
];

// MOUTH — the full avataaars-grade set, y≈154..213. Takes (skin) (the
// energy-bar chewing variant uses it for the cheek bulge).
const MOUTH = [
  // smile
  () => `<path d="M104 164 Q120 180 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh
  () => `<path d="M102 160 Q120 168 138 160 Q136 186 120 188 Q104 186 102 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M105 162 Q120 168 135 162 L135 168 Q120 172 105 168 Z" fill="#fff" stroke="${S}" stroke-width="1.5"/><ellipse cx="120" cy="181" rx="8" ry="5" fill="#e5738a"/>`,
  // serious line
  () => `<path d="M106 167 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown (came off at the anchors)
  () => `<path d="M104 173 Q120 158 136 173" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grimace — teeth grid, the crux-move effort face
  () => `<g stroke="${S}"><rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke-width="3.5"/><path d="M96 167 h48" stroke-width="2"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke-width="2"/></g>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 170 C114 182 118 187 122 187 C127 187 130 181 128 169 Q121 174 114 170 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // scream open (taking a whipper)
  () => `<path d="M120 154 C132 154 138 165 136 179 C134 192 128 199 120 199 C112 199 106 192 104 179 C102 165 108 154 120 154 Z" fill="#5b1f2b" stroke="${S}" stroke-width="4"/><path d="M109 158 Q120 153 131 158 L130 164 Q120 160 110 164 Z" fill="#fff" stroke="${S}" stroke-width="1.5"/><path d="M112 193 Q120 197 128 193 Q126 187 120 187 Q114 187 112 193 Z" fill="#c95b70"/>`,
  // vomit — cartoonish light-green stream over the chin with drips
  () => `<path d="M104 161 Q120 156 136 161 Q137 174 120 176 Q103 174 104 161 Z" fill="#5b1f2b" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M106 168 C101 182 100 193 105 202 C112 208 128 208 135 202 C140 193 139 182 134 168 C125 174 115 174 106 168 Z" fill="#a8d96c" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="113" cy="188" r="2.6" fill="#7fb84d"/><circle cx="125" cy="194" r="3" fill="#7fb84d"/><circle cx="119" cy="181" r="2" fill="#7fb84d"/><path d="M104 205 q-1 6 2 8" stroke="#a8d96c" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="136" cy="208" r="3.4" fill="#a8d96c" stroke="${S}" stroke-width="2"/><circle cx="98" cy="200" r="2.6" fill="#a8d96c" stroke="${S}" stroke-width="2"/>`,
  // eating — chewing an energy bar (cheek bulge + bar at the mouth corner)
  (skin) => `<circle cx="147" cy="163" r="11" fill="${skin}" stroke="${S}" stroke-width="3.5"/><path d="M103 169 q9 6 17 1 q9 5 17 -3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><g transform="rotate(-18 96 172)"><rect x="72" y="167" width="26" height="10" rx="3" fill="#8a5a2c" stroke="${S}" stroke-width="2.5"/><path d="M79 167 v10 M87 167 v10" stroke="${S}" stroke-width="1.5"/></g>`,
  // disbelief wavy (the topo said 5a...)
  () => `<path d="M102 167 q5 -6 10 0 t10 0 t10 0 t8 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // gritted "one more move" determination
  () => `<path d="M101 163 L139 160 L137 177 L103 179 Z" fill="#fff" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M102 171 L138 168" stroke="${S}" stroke-width="2"/><path d="M110 162 v16 M120 161 v17 M130 161 v16" stroke="${S}" stroke-width="2"/><path d="M97 166 q-3 2 -2 6 M143 163 q3 2 2 6" stroke="${S}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  // "whew" — puckered exhale with a puff of chalk dust
  () => `<ellipse cx="117" cy="168" rx="6" ry="7.5" fill="#a5283b" stroke="${S}" stroke-width="3.5"/><g fill="#f4f2ea" stroke="${S}" stroke-width="1.5"><circle cx="140" cy="163" r="4.5"/><circle cx="150" cy="158" r="3.5"/><circle cx="156" cy="166" r="2.8"/></g>`,
];

// Harness / rope hardware for the collar.
const biner = (x, y, c, rot = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-5" y="-9" width="10" height="18" rx="5" fill="none" stroke="${S}" stroke-width="6"/><rect x="-5" y="-9" width="10" height="18" rx="5" fill="none" stroke="${c}" stroke-width="3"/><path d="M5 -3 L5 5" stroke="#eceff2" stroke-width="1.8"/></g>`;
const strapH = (c) =>
  `<path d="M57 216 C96 230 144 230 183 216 L183 226 C144 240 96 240 57 226 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M70 221 v6 M120 226 v6 M170 221 v6" stroke="#00000035" stroke-width="2"/>`;
const strapX = (c) =>
  `<path d="M62 210 L164 240 L144 240 L58 218 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M178 210 L76 240 L96 240 L182 218 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;
const sling = (c) =>
  `<path d="M62 206 C96 216 132 228 158 240 L142 240 C116 228 86 218 58 214 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;
const ropeCoil = (rc) =>
  `<path d="M56 202 C94 210 134 224 160 240 L134 240 C110 226 82 216 54 210 Z" fill="${rc}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M56 206 C92 213 126 226 148 240 M55 210 C88 217 118 228 138 240" fill="none" stroke="#00000038" stroke-width="2"/>` +
  `<path d="M60 203 q-6 -8 2 -12 q9 -4 12 4 q2 6 -5 8" fill="none" stroke="${rc}" stroke-width="4" stroke-linecap="round"/>`;
const tank = (c, skin) =>
  shoulders(skin) +
  `<path d="M76 240 L82 210 Q120 228 158 210 L164 240 Z" fill="${c}"/>` +
  `<path d="M84 212 L76 205 M156 212 L164 205" fill="none"/>`;

// COLLAR — harness straps / rope coils over a tee or tank. Takes (skin).
const COLLAR = [
  // red tee + webbing chest strap with two carabiners clipped on
  (skin) => gw(shoulders('#d64545')) + strapH('#7a5230') + biner(88, 231, '#c9ced4', -6) + biner(148, 231, '#f5d76e', 6),
  // blue tee + rope coil over the left shoulder
  (skin) => gw(shoulders('#2e86de')) + ropeCoil('#e8833a'),
  // olive tee + crossed harness straps, carabiner at the cross
  (skin) => gw(shoulders('#7a9e7e')) + strapX('#6b4f34') + biner(120, 231, '#e8833a'),
  // grey tee + gear sling with two carabiners
  (skin) => gw(shoulders('#8a93a0')) + sling('#8a6d4a') + biner(103, 227, '#c9ced4', 18) + biner(126, 235, '#f5d76e', 18),
  // yellow tank + chest strap
  (skin) => gw(tank('#e0a000', skin)) + strapH('#4a4f57') + biner(118, 231, '#c9ced4'),
  // teal tank + chalk-bag cord with a dusty pouch
  (skin) => gw(tank('#3aa0a0', skin)) +
    `<path d="M58 222 C99 234 141 234 182 222" fill="none" stroke="#6b4f34" stroke-width="3.5"/>` +
    `<path d="M147 225 C145 239 173 239 171 225 Q159 230 147 225 Z" fill="#7a5cc4" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<g fill="#f4f2ea" opacity="0.9"><circle cx="159" cy="221" r="3.5"/><circle cx="166" cy="218" r="2.5"/></g>`,
];

// ACCESSORY — crag props by the shoulders. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  () => '',
  // a big orange carabiner by the jaw
  () => `<g transform="translate(186 158) rotate(18)"><rect x="-8" y="-14" width="16" height="28" rx="8" fill="none" stroke="${S}" stroke-width="8"/><rect x="-8" y="-14" width="16" height="28" rx="8" fill="none" stroke="#e8833a" stroke-width="4.5"/><path d="M8 -5 L8 8" stroke="#eceff2" stroke-width="2.5"/></g>`,
  // chalk bag with a dust puff
  () => `<g transform="translate(46 206)"><path d="M-15 -6 C-17 17 17 17 15 -6 Q0 1 -15 -6 Z" fill="#7a5cc4" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M-13 0 Q0 6 13 0" fill="none" stroke="#00000030" stroke-width="2"/><g fill="#f4f2ea" opacity="0.9"><circle cx="0" cy="-13" r="5"/><circle cx="9" cy="-18" r="3.5"/><circle cx="-8" cy="-17" r="3"/><circle cx="15" cy="-11" r="2.5"/></g></g>`,
  // a piton
  () => `<g transform="translate(48 198) rotate(-34)"><path d="M-3.5 -14 L3.5 -14 L2 12 L0 20 L-2 12 Z" fill="#b8bec6" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="0" cy="-20" r="6.5" fill="none" stroke="${S}" stroke-width="7"/><circle cx="0" cy="-20" r="6.5" fill="none" stroke="#b8bec6" stroke-width="4"/></g>`,
  // summit flag with a little white peak
  () => `<g transform="translate(190 186)"><rect x="-2.5" y="-30" width="5" height="72" rx="2.5" fill="#8a6d4a" stroke="${S}" stroke-width="2.5"/><path d="M2.5 -30 L38 -19 L2.5 -8 Z" fill="#d64545" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M10 -14 L17 -25 L24 -14 Z" fill="#f2f1ec"/></g>`,
  // energy bar, wrapper peeled
  () => `<g transform="translate(192 204) rotate(-16)"><path d="M-8 -16 L-8 -26 Q0 -31 8 -26 L8 -16 Z" fill="#8a5a2c" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="-2" cy="-24" r="1.4" fill="#5c3a21"/><circle cx="4" cy="-21" r="1.4" fill="#5c3a21"/><rect x="-10" y="-16" width="20" height="36" rx="5" fill="#2e86de" stroke="${S}" stroke-width="3"/><path d="M-10 -4 h20" stroke="#f5d76e" stroke-width="4"/><path d="M-10 -16 l4 3 4 -3 4 3 4 -3 4 3" fill="none" stroke="#f5d76e" stroke-width="2"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, headwear: HEADWEAR, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, chalk: CHALK, marks: MARKS, mouth: MOUTH, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // Headwear (helmet or head-wrap) hides the crown hair so tall styles don't
  // poke through the shell.
  const hw = p('headwear')();
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(skin),
    p('marks')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('chalk')(),
    p('mouth')(skin),
    hw ? '' : p('hair')(hairc),
    hw,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
