/*!
 * "cyclist" — seed-composed 2D avatar style. Road cyclists with a flat,
 * bold-outline look: an aero road helmet with slanted vent slits in several
 * liveries (ONE wide silhouette hugging the head dome, straps down the
 * cheeks) or a little cycling cap with an upturned brim, wraparound sport
 * sunglasses that hide the eyes when worn, zipped jerseys with generic
 * sponsor-shape blocks (bars / dots / chevrons — no real brands), bib
 * straps and a pinned race number. Sweat, windburn and a goggle tan line;
 * a water bottle, drop bars, a spoked wheel, a KOM mountain badge and an
 * energy gel by the shoulders. Expression-rich (avataaars-grade mouths and
 * eyes — the vomit comes right after the sprint). Authored on the shared
 * template (viewBox 0 0 240 240, face at cx=120) so every combination fits.
 * Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('cyclist');
const S = '#242129';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#e6c878', '#e8e8e8', '#8a8a8a', '#d76fb0', '#5b6cc4'];
// Road greys, alpine blues, sunflower yellows, teal, sunrise orange, cream.
const BG = ['#c2c6cc', '#aab0b8', '#8f959e', '#a8cbe8', '#7fa8d9', '#f5d76e', '#f0c94a', '#7fc9c0', '#4fb0a5', '#f4a86a', '#ef8f56', '#f2ead8', '#dceefb', '#a4b075'];
const JERSC = ['#d64545', '#2e86de', '#2aa876', '#f0b429', '#8e44ad', '#e8467c', '#23262b', '#f2f1ec'];
const ACCENTC = ['#f5d76e', '#66d9d1', '#ff8fa3', '#2b2f36', '#7ac74f', '#f07830', '#f2f1ec'];

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;
const shoulders = (c) => `<path d="M54 240 L56 206 C84 222 156 222 184 206 L186 240 Z" fill="${c}"/>`;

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

// Aero-helmet building blocks. ONE wide silhouette hugging the head dome: the
// shell base spans x50..190 (head is x55..185 at y94) so the head tucks fully
// underneath — never a narrow crown with a skullcap behind. Slanted teardrop
// vent slits give it the aero look; thin straps run down in front of the ears.
const shell = (c) =>
  `<path d="M50 98 C50 66 62 38 92 28 C110 22 130 22 148 28 C178 38 190 66 190 98 C190 105 184 108 177 105 C138 94 102 94 63 105 C56 108 50 105 50 98 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const vents = () =>
  `<g fill="#242a33"><path d="M90 38 Q94 34 98 37 L94 74 Q89 77 85 73 Z"/><path d="M116 32 Q120 29 124 32 L122 72 Q118 75 114 72 Z"/><path d="M142 37 Q146 34 150 38 L155 73 Q151 77 146 74 Z"/><path d="M68 52 Q71 48 75 50 L72 80 Q68 83 64 79 Z"/><path d="M165 50 Q169 48 172 52 L176 79 Q172 83 168 80 Z"/></g>`;
const aeroStripe = (a) =>
  `<path d="M112 25 Q120 22 128 25 L130 90 Q120 86 110 90 Z" fill="${a}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`;
const aeroTwin = (a) =>
  `<path d="M98 28 Q104 25 110 27 L112 90 Q106 87 100 89 Z" fill="${a}" stroke="${S}" stroke-width="1.8"/><path d="M130 27 Q136 25 142 28 L140 89 Q134 87 128 90 Z" fill="${a}" stroke="${S}" stroke-width="1.8"/>`;
const browPad = (a) =>
  `<path d="M62 96 C100 86 140 86 178 96 L177 104 C139 93 101 93 63 104 Z" fill="${a}"/>`;
const checkerRim =
  Array.from({ length: 9 }, (_, i) => `<rect x="${64 + i * 12.5}" y="${i % 2 ? 84 : 86}" width="12.5" height="10" fill="${i % 2 ? '#f2f1ec' : '#23262b'}"/>`).join('');
const straps = () =>
  `<g fill="none" stroke="#3a3f45" stroke-width="4" stroke-linecap="round"><path d="M72 102 C72 126 76 142 84 154"/><path d="M168 102 C168 126 164 142 156 154"/></g>` +
  `<rect x="80" y="148" width="8" height="8" rx="2" fill="#c9ced4" stroke="${S}" stroke-width="1.8"/>`;
// Little cycling cap: a close dome + a short upturned brim across the brow.
const cap = (c, bc2) =>
  gw(`<path d="M54 100 C54 56 86 34 120 34 C154 34 186 56 186 100 Z" fill="${c}"/>`) +
  `<path d="M120 35 C106 48 98 70 96 96 M120 35 C134 48 142 70 144 96" fill="none" stroke="#00000022" stroke-width="2.5"/>` +
  `<path d="M112 36 L112 88 M120 34 L120 88 M128 36 L128 88" stroke="${bc2}" stroke-width="4"/>` +
  `<path d="M84 94 C104 82 136 82 156 94 L151 105 C135 95 105 95 89 105 Z" fill="${bc2}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;

// HEADWEAR — aero helmet liveries + cycling caps; none entries show the hair.
const HEADWEAR = [
  () => '',
  () => '',
  // red with a white center stripe
  () => shell('#d64545') + aeroStripe('#f2f1ec') + vents() + browPad('#00000026') + straps(),
  // white with twin red stripes
  () => shell('#f2f1ec') + aeroTwin('#d64545') + vents() + browPad('#00000018') + straps(),
  // teal with a navy brow bumper
  () => shell('#2a9d8f') + vents() + browPad('#1d3a5f') + straps(),
  // black with a gold center stripe
  () => shell('#23262b') + aeroStripe('#f0b429') + vents() + browPad('#00000030') + straps(),
  // orange with a checkered rim
  () => shell('#e8833a') + checkerRim + vents() + browPad('#00000022') + straps(),
  // blue cycling cap, white brim + stripes
  () => cap('#2e86de', '#f2f1ec'),
  // white cycling cap, red brim + stripes
  () => cap('#f2f1ec', '#d64545'),
];

// SUNGLASSES — wraparound sport shield over the eyes (eyes hidden) or none.
const wrapShades = (lens, glare, frame) =>
  `<path d="M68 111 Q120 100 172 111 L171 119 Q120 108 69 119 Z" fill="${frame}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M70 114 Q120 104 170 114 L167 133 Q152 146 131 141 Q124 136 120 136 Q116 136 109 141 Q88 146 73 133 Z" fill="${lens}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M82 121 L106 138 M94 117 L114 132" stroke="#ffffff" stroke-width="5" opacity="${glare}" stroke-linecap="round"/>` +
  `<path d="M70 116 L52 121 M170 116 L188 121" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`;
const SHADES = [
  () => '',
  () => '',
  () => '',
  () => '',
  () => '',
  // mirrored ice-blue shield — eyes hidden
  () => wrapShades('#8fd0e8', '0.6', '#f2f1ec'),
  // amber shield — eyes hidden
  () => wrapShades('#f0a35e', '0.5', '#23262b'),
  // smoke shield with a red top bar — eyes hidden
  () => wrapShades('#3a4250', '0.35', '#d64545'),
];
const SHADE_MODE = ['none', 'none', 'none', 'none', 'none', 'over', 'over', 'over'];

// HAIR — shown only when there is no helmet/cap. Takes (c). First = shaved.
const HAIR = [
  () => '',
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // short crop with a side part
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // crown swoop
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  // pressed flat by the helmet, with a band dent
  (c) => `<path d="M58 116 C58 78 86 54 120 54 C154 54 182 78 182 116 C182 102 168 94 150 96 C150 84 90 84 90 96 C72 94 58 102 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M64 106 Q120 92 176 106" fill="none" stroke="#00000045" stroke-width="3"/>`,
  // wind-blown spikes
  (c) => `<path d="M50 120 L64 70 L82 100 L96 56 L116 96 L126 52 L146 98 L162 64 L178 104 L190 120 C190 78 160 40 120 40 C80 40 50 78 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // low ponytail swept to the side
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M182 100 C200 114 204 144 194 172 C188 158 184 132 176 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // breakaway-effort scowl
  () => `<path d="M86 100 l24 8" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M154 100 l-24 8" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // worried (bonk incoming)
  () => `<path d="M86 108 l24 -7" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M154 108 l-24 -7" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised / surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade expression set. cy≈126, left cx≈98, right cx≈142.
// Hidden when the wraparound shades are on.
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — new bike day
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — cracked on the col
  () => xeye(98, 126) + xeye(142, 126),
  // crying — dropped by the group ride
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy closed
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content arcs — tailwind home
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance — checking over the shoulder
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // aero-tuck stare with a glint (theme)
  () => `<path d="M85 121 h26" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><circle cx="98" cy="128" r="4.5" fill="${S}"/><circle cx="96" cy="126" r="1.4" fill="#fff"/><path d="M129 121 h26" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><circle cx="142" cy="128" r="4.5" fill="${S}"/><circle cx="140" cy="126" r="1.4" fill="#fff"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MARKS — sweat, windburn and a shades tan line. Mostly none.
const MARKS = [
  () => '',
  () => '',
  // sweat drops at the temples
  () => `<g fill="#9fd8f0" stroke="${S}" stroke-width="1.8"><path d="M84 146 C80 154 80 159 84 161 C88 159 88 154 84 146 Z"/><path d="M158 142 C154 150 154 155 158 157 C162 155 162 150 158 142 Z"/></g>`,
  // pouring sweat + a flying drop
  () => `<g fill="#9fd8f0" stroke="${S}" stroke-width="1.8"><path d="M84 144 C80 152 80 157 84 159 C88 157 88 152 84 144 Z"/><path d="M158 140 C154 148 154 153 158 155 C162 153 162 148 158 140 Z"/><path d="M96 112 C93 118 93 122 96 124 C99 122 99 118 96 112 Z"/><circle cx="176" cy="112" r="3.5"/></g>`,
  // windburn cheeks
  () => `<ellipse cx="82" cy="150" rx="11" ry="6" fill="#ef6a5a" opacity="0.5"/><ellipse cx="158" cy="150" rx="11" ry="6" fill="#ef6a5a" opacity="0.5"/>`,
  // shades tan line across the eyes
  () => `<path d="M74 112 Q120 104 166 112 L164 140 Q120 148 76 140 Z" fill="#ffffff" opacity="0.18"/><path d="M74 112 Q120 104 166 112 M76 140 Q120 148 164 140" fill="none" stroke="#00000018" stroke-width="2"/>`,
];

// MOUTH — the full avataaars-grade set, y≈154..211. Takes (skin) for the
// gel-chewing variant; the rest ignore it. The vomit comes after the sprint.
const MOUTH = [
  // smile
  () => `<path d="M104 164 Q120 180 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big open laugh
  () => `<path d="M102 160 Q120 168 138 160 Q136 186 120 188 Q104 186 102 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M105 162 Q120 168 135 162 L135 168 Q120 172 105 168 Z" fill="#fff" stroke="${S}" stroke-width="1.5"/><ellipse cx="120" cy="181" rx="8" ry="5" fill="#e5738a"/>`,
  // serious flat line
  () => `<path d="M106 167 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown — flatted 10 km out
  () => `<path d="M104 173 Q120 158 136 173" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grimace — the 400-watt effort face (teeth grid)
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // scream — huge open mouth (watch that pothole!)
  () => `<path d="M120 154 C132 154 138 165 136 179 C134 192 128 199 120 199 C112 199 106 192 104 179 C102 165 108 154 120 154 Z" fill="#4a1420" stroke="${S}" stroke-width="4"/><path d="M109 158 Q120 153 131 158 L130 164 Q120 160 110 164 Z" fill="#fff" stroke="${S}" stroke-width="1.5"/><path d="M112 193 Q120 197 128 193 Q126 187 120 187 Q114 187 112 193 Z" fill="#c95b70"/>`,
  // vomit — cartoonish light-green stream, right after the sprint
  () => `<path d="M104 161 Q120 156 136 161 Q137 174 120 176 Q103 174 104 161 Z" fill="#5b1f2b" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M106 168 C101 182 100 193 105 202 C112 208 128 208 135 202 C140 193 139 182 134 168 C125 174 115 174 106 168 Z" fill="#a8e05f" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="113" cy="188" r="2.6" fill="#7fb84d"/><circle cx="125" cy="194" r="3" fill="#7fb84d"/><circle cx="119" cy="181" r="2" fill="#7fb84d"/><path d="M104 205 q-1 6 2 8" stroke="#a8e05f" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="136" cy="208" r="3.4" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="98" cy="200" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // eating — chewing an energy gel (cheek bulge + gel at the mouth corner)
  (skin) => `<circle cx="147" cy="163" r="11" fill="${skin}" stroke="${S}" stroke-width="3.5"/><path d="M103 169 q9 6 17 1 q9 5 17 -3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><g transform="rotate(-22 94 174)"><path d="M80 168 L96 168 L98 180 Q88 185 78 180 Z" fill="#e8467c" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M80 168 L76 161 L86 165 Z" fill="#c9305f" stroke="${S}" stroke-width="2"/></g>`,
  // disbelief wavy (a headwind both ways?)
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // breathless gasp with little puff lines (theme)
  () => `<ellipse cx="120" cy="172" rx="12" ry="14" fill="#5b1f2b" stroke="${S}" stroke-width="4"/><path d="M112 180 Q120 186 128 180 Q126 176 120 176 Q114 176 112 180 Z" fill="#c95b70"/><path d="M142 164 h9 M144 172 h11 M142 180 h8" stroke="#b9d4e0" stroke-width="3" stroke-linecap="round"/>`,
  // gritted "hold the wheel" determination (theme)
  () => `<path d="M101 163 L139 160 L137 177 L103 179 Z" fill="#fff" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M102 171 L138 168" stroke="${S}" stroke-width="2"/><path d="M110 162 v16 M120 161 v17 M130 161 v16" stroke="${S}" stroke-width="2"/><path d="M97 166 q-3 2 -2 6 M143 163 q3 2 2 6" stroke="${S}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
];

// COLLAR — zipped jerseys with generic sponsor-shape blocks (no real brands).
const pBar = (x, c1, c2) =>
  `<rect x="${x - 10}" y="216" width="20" height="11" rx="2.5" fill="${c1}" stroke="${S}" stroke-width="2"/><path d="M${x - 10} 221.5 h20" stroke="${c2}" stroke-width="3"/>`;
const pDot = (x, c1, c2) =>
  `<circle cx="${x}" cy="222" r="8" fill="${c1}" stroke="${S}" stroke-width="2"/><circle cx="${x}" cy="222" r="3.2" fill="${c2}"/>`;
const pTri = (x, c) =>
  `<path d="M${x} 213 L${x + 9} 229 L${x - 9} 229 Z" fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`;
const pChev = (x, c) =>
  `<path d="M${x - 9} 226 L${x} 216 L${x + 9} 226 M${x - 9} 234 L${x} 224 L${x + 9} 234" fill="none" stroke="${c}" stroke-width="3.5"/>`;
const zipper =
  `<path d="M120 224 V240" stroke="#dfe3e8" stroke-width="4"/>` +
  `<path d="M120 224 V240" stroke="${S}" stroke-width="1.2" stroke-dasharray="2 2"/>` +
  `<rect x="116.5" y="226" width="7" height="9" rx="2" fill="#9aa4ac" stroke="${S}" stroke-width="1.5"/>`;
const jersey = (c, extras) =>
  gw(shoulders(c) + `<path d="M100 206 L108 216 M140 206 L132 216" fill="none"/>`) + zipper + extras;
const sidePanels = (a) =>
  `<path d="M54 240 L56 206 C64 211 74 215 86 217 L84 240 Z" fill="${a}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M186 240 L184 206 C176 211 166 215 154 217 L156 240 Z" fill="${a}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const chestChevrons = (a) =>
  `<path d="M60 231 L120 215 L180 231" fill="none" stroke="${a}" stroke-width="6"/><path d="M60 241 L120 225 L180 241" fill="none" stroke="${a}" stroke-width="6"/>`;
const bib = (a) =>
  `<path d="M88 208 L94 240 M152 208 L146 240" stroke="${a}" stroke-width="11"/><path d="M88 208 L94 240 M152 208 L146 240" stroke="${S}" stroke-width="2" opacity="0.35"/>`;
const raceNumber =
  `<g transform="rotate(-3 120 229)"><rect x="102" y="218" width="36" height="22" rx="2" fill="#f6f4ee" stroke="${S}" stroke-width="2.5"/><path d="M110 226 h20 M110 232 h14" stroke="#8a8f98" stroke-width="3"/><path d="M104 220 l5 4 M136 220 l-5 4" stroke="#9aa4ac" stroke-width="2"/></g>`;
const COLLAR = [
  // classic jersey — bar + dot blocks
  (jc, ac) => jersey(jc, pBar(78, '#f2f1ec', ac) + pDot(164, ac, '#f2f1ec')),
  // side-panel jersey — triangle + bar blocks
  (jc, ac) => jersey(jc, sidePanels(ac) + pTri(120 - 42, '#f2f1ec') + pBar(164, ac, '#23262b')),
  // chevron chest stripes
  (jc, ac) => jersey(jc, chestChevrons(ac)),
  // bib straps over the jersey — dot block
  (jc, ac) => jersey(jc, bib(ac) + pDot(76, ac, '#f2f1ec')),
  // race number pinned on
  (jc) => jersey(jc, raceNumber),
  // two-tone jersey — chevron + bar blocks
  (jc, ac) => jersey(ac, `<path d="M55 222 C95 234 145 234 185 222 L186 232 C146 244 94 244 54 232 Z" fill="${jc}"/>` + pChev(78, '#f2f1ec') + pBar(162, jc, '#f2f1ec')),
];

// BACK — race-day scenery. Mostly none.
const BACK = [
  () => '',
  () => '',
  () => '',
  // triangle mountain peaks (the queen stage)
  () => `<path d="M2 100 L46 40 L84 100 Z" fill="#ffffff" opacity="0.45"/><path d="M38 51 L46 40 L54 51 Q46 56 38 51 Z" fill="#eef4f8" opacity="0.9"/>` +
    `<path d="M150 100 L196 30 L242 100 Z" fill="#ffffff" opacity="0.45"/><path d="M188 42 L196 30 L204 42 Q196 48 188 42 Z" fill="#eef4f8" opacity="0.9"/>`,
  // sunrise roll-out
  () => `<circle cx="120" cy="44" r="28" fill="#ffd98a" opacity="0.6"/><path d="M120 6 v10 M78 16 l7 8 M162 16 l-7 8" stroke="#ffffff" stroke-width="4" opacity="0.5" stroke-linecap="round"/><path d="M0 58 h70 M170 58 h70" stroke="#ffffff" stroke-width="4" opacity="0.4"/>`,
  // speed lines off the wheels
  () => `<g stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.5"><path d="M8 62 h52 M16 86 h36 M180 54 h50 M188 78 h42"/></g>`,
];

// ACCESSORY — bidon, drop bars, a wheel, the KOM badge, an energy gel. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // water bottle (bidon)
  () => `<g transform="translate(44 206) rotate(-8)"><rect x="-10" y="-16" width="20" height="42" rx="7" fill="#2e86de" stroke="${S}" stroke-width="3"/><path d="M-10 0 h20" stroke="#f2f1ec" stroke-width="5"/><rect x="-6" y="-24" width="12" height="9" rx="3" fill="#23262b" stroke="${S}" stroke-width="2.5"/><rect x="-2.5" y="-31" width="5" height="8" rx="2" fill="#9aa4ac" stroke="${S}" stroke-width="2"/></g>`,
  // drop handlebar with taped curl and a lever hood
  () => `<g transform="translate(38 206)" fill="none"><path d="M-16 -22 C8 -22 14 -14 14 2 C14 18 4 26 -8 26" stroke="${S}" stroke-width="9" stroke-linecap="round"/><path d="M-16 -22 C8 -22 14 -14 14 2 C14 18 4 26 -8 26" stroke="#4a4f57" stroke-width="5" stroke-linecap="round"/><path d="M-2 24 L-8 27 M12 12 L15 6 M8 -16 L13 -11" stroke="#c9ced4" stroke-width="3"/><rect x="-26" y="-29" width="14" height="11" rx="4" fill="#23262b" stroke="${S}" stroke-width="2.5"/></g>`,
  // spoked road wheel
  () => `<g transform="translate(198 200)"><circle r="36" fill="none" stroke="${S}" stroke-width="8"/><circle r="36" fill="none" stroke="#2b2f36" stroke-width="4.5"/><circle r="29" fill="none" stroke="#9aa4ac" stroke-width="3"/><path d="M0 -29 L0 29 M-29 0 L29 0 M-20 -20 L20 20 M-20 20 L20 -20" stroke="#c9ced4" stroke-width="2"/><circle r="5" fill="#3a3f45" stroke="${S}" stroke-width="2"/></g>`,
  // KOM mountain badge (generic triangle-mountain icon)
  () => `<g transform="translate(42 196)"><circle r="17" fill="#f5d76e" stroke="${S}" stroke-width="3"/><path d="M-10 6 L-2 -7 L3 0 L7 -4 L11 6 Z" fill="#23262b"/><path d="M-4 -4 L-2 -7 L0 -4 Z" fill="#f2f1ec"/></g>`,
  // energy gel, corner torn
  () => `<g transform="translate(196 202) rotate(-14)"><path d="M-9 -14 L9 -14 L12 16 Q0 24 -12 16 Z" fill="#e8467c" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M-9 -14 L-13 -22 L-3 -17 Z" fill="#c9305f" stroke="${S}" stroke-width="2"/><path d="M-6 -4 h12" stroke="#f2f1ec" stroke-width="3"/><path d="M-13 -24 q-3 -5 1 -8" stroke="#f5d76e" stroke-width="2.5" fill="none"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, jerseyColor: JERSC, accentColor: ACCENTC, back: BACK, collar: COLLAR, headwear: HEADWEAR, shades: SHADES, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, marks: MARKS, mouth: MOUTH, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const jersC = p('jerseyColor');
  const accentC = p('accentColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The helmet/cap hides the crown hair; wraparound shades hide the eye render.
  const shadeI = idx(seed, 'shades', SHADES.length);
  const hw = p('headwear')();
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('back')(),
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(jersC, accentC),
    p('marks')(),
    p('brows')(),
    SHADE_MODE[shadeI] === 'over' ? '' : p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    hw ? '' : p('hair')(hairc),
    hw,
    SHADES[shadeI](),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
