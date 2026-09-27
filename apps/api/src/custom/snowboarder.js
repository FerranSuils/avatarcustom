/*!
 * "snowboarder" — seed-composed 2D avatar style. Mountain snowboarders with a
 * flat, bold-outline look: chunky knit beanies (pom / slouch / earflaps /
 * stripes — each ONE wide silhouette hugging the head dome) and ski goggles,
 * mirrored lens down OVER the eyes on a minority of seeds (eyes hidden) and
 * pushed UP onto the beanie on others. Rosy wind-burnt cheeks, a breath puff
 * in the cold air, puffy zipped jackets, a neck gaiter that is sometimes
 * pulled up over the chin (those seeds are gated away from the vomit/scream
 * mouths), a snowboard tip by the shoulder, snowflakes, cocoa and mountain
 * peaks. Expression-rich (avataaars-grade mouths and eyes). Authored on the
 * shared template (viewBox 0 0 240 240, face at cx=120) so every combination
 * fits. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('snowboarder');
const S = '#232028';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#e6c878', '#e8e8e8', '#8a8a8a', '#d76fb0', '#5b6cc4'];
// Snow white-blues, powder greys, teal ice, sunset peach, alpine dusk purples.
const BG = ['#eef6fb', '#dceefb', '#c9e2f4', '#b3d4ec', '#cdd6e0', '#b9c2cc', '#a8dcd9', '#7fc4c0', '#f8cfae', '#f4b98a', '#c3b5dd', '#a99cc9', '#e8eef4', '#dff3f0'];
const BEANC = ['#d64545', '#2e86de', '#f0b429', '#7a5cc4', '#2a9d8f', '#e8467c', '#3a3f45', '#f2f1ec'];
const ACCENTC = ['#f2f1ec', '#f5d76e', '#66d9d1', '#ff8fa3', '#2b2f36', '#7ac74f', '#f07830'];
const JACKC = ['#e84a3c', '#f07f2e', '#2e86de', '#7a5cc4', '#2aa876', '#e8467c', '#f2c53d', '#37b6c9'];

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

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
const starPupil = (cx) =>
  `<path d="M${cx} 117 L${cx + 2.6} 122.4 L${cx + 8.5} 123.2 L${cx + 4.2} 127.4 L${cx + 5.2} 133.4 L${cx} 130.4 L${cx - 5.2} 133.4 L${cx - 4.2} 127.4 L${cx - 8.5} 123.2 L${cx - 2.6} 122.4 Z" fill="#2e9dc9"/>`;
const starPt = (x, y, c) =>
  `<path d="M${x} ${y - 7} l2.2 4.6 5 .7 -3.6 3.5 .9 5 -4.5 -2.4 -4.5 2.4 .9 -5 -3.6 -3.5 5 -.7 Z" fill="${c}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`;

// Beanie building blocks. The dome spans x52..188 at the meet line (head is
// x55..185 at y94) so the knit crown + fold band read as ONE wide silhouette
// with the head tucked underneath — never a narrow crown with a skullcap.
const dome = (c) => `<path d="M52 100 C52 52 86 30 120 30 C154 30 188 52 188 100 Z" fill="${c}"/>`;
const band = (c) => `<rect x="50" y="92" width="140" height="17" rx="8.5" fill="${c}"/>`;
const knit =
  `<path d="M88 36 C78 50 72 70 70 92 M120 31 V92 M152 36 C162 50 168 70 170 92" fill="none" stroke="#00000028" stroke-width="3"/>`;
const bandTicks =
  `<path d="${Array.from({ length: 16 }, (_, i) => `M${58 + i * 8} 95 v11`).join(' ')}" fill="none" stroke="#00000030" stroke-width="2"/>`;
const pom = (c) =>
  `<circle cx="120" cy="27" r="13" fill="${c}" stroke="${S}" stroke-width="3"/>` +
  `<path d="M112 21 l6 8 M128 21 l-6 8 M120 15 v10" fill="none" stroke="#00000030" stroke-width="2"/>`;

// HAT — signature knit beanies. Takes (bc, ac). A couple of none entries let
// the full hair show.
const HAT = [
  () => '',
  () => '',
  // classic beanie with a pom
  (bc, ac) => gw(dome(bc) + band(bc)) + knit + bandTicks + pom(ac),
  // deep-fold beanie, no pom
  (bc) => gw(dome(bc) + band(bc)) + knit + bandTicks,
  // striped beanie with a pom
  (bc, ac) => gw(dome(bc) + band(bc)) +
    `<path d="M53 74 C70 56 92 46 120 46 C148 46 170 56 187 74 L187 88 C170 70 148 60 120 60 C92 60 70 70 53 88 Z" fill="${ac}"/>` +
    bandTicks + pom(bc),
  // slouchy beanie flopped back
  (bc) => gw(`<path d="M52 100 C52 66 66 30 106 24 C150 18 188 38 182 64 C192 72 192 88 188 100 Z" fill="${bc}"/>` + band(bc)) +
    `<path d="M72 46 Q94 30 122 30" fill="none" stroke="#00000028" stroke-width="3"/>` + bandTicks,
  // earflap beanie with tassels and a pom
  (bc, ac) => gw(dome(bc) + band(bc) +
    `<path d="M46 100 C46 124 52 142 64 154 C76 152 84 134 84 106 Z" fill="${bc}"/>` +
    `<path d="M194 100 C194 124 188 142 176 154 C164 152 156 134 156 106 Z" fill="${bc}"/>`) +
    `<path d="M62 154 L58 172 M178 154 L182 172" fill="none" stroke="${ac}" stroke-width="3"/>` +
    `<circle cx="57" cy="177" r="5" fill="${ac}" stroke="${S}" stroke-width="2.5"/><circle cx="183" cy="177" r="5" fill="${ac}" stroke="${S}" stroke-width="2.5"/>` +
    knit + pom(ac),
  // two-tone beanie (accent fold band)
  (bc, ac) => gw(dome(bc) + band(ac)) + knit + bandTicks + pom(ac),
  // snow-dusted beanie
  (bc) => gw(dome(bc) + band(bc)) + bandTicks +
    `<g fill="#ffffff" opacity="0.9"><circle cx="92" cy="52" r="3"/><circle cx="124" cy="42" r="2.5"/><circle cx="150" cy="58" r="3"/><circle cx="108" cy="70" r="2"/><circle cx="164" cy="76" r="2"/></g>`,
];

// GOGGLES — down OVER the eyes on a minority (eyes hidden), pushed UP on the
// beanie/forehead on others, plus none. Fixed lens/frame palettes per entry.
const gogUp = (fc, lens) =>
  `<path d="M52 82 L77 74 M163 74 L188 82" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/>` +
  `<rect x="74" y="56" width="92" height="38" rx="17" fill="${fc}" stroke="${S}" stroke-width="${W}"/>` +
  `<rect x="81" y="62" width="78" height="26" rx="12" fill="${lens}" stroke="${S}" stroke-width="2.5"/>` +
  `<path d="M92 84 L110 66" stroke="#ffffff" stroke-width="5" opacity="0.5" stroke-linecap="round"/>`;
const gogOver = (fc, lens, glare) =>
  `<path d="M50 124 L71 120 M169 120 L190 124" stroke="#2b2f36" stroke-width="7" stroke-linecap="round"/>` +
  `<rect x="70" y="104" width="100" height="47" rx="21" fill="${fc}" stroke="${S}" stroke-width="${W}"/>` +
  `<rect x="78" y="111" width="84" height="33" rx="15" fill="${lens}" stroke="${S}" stroke-width="2.5"/>` +
  `<path d="M88 138 L114 116 M100 141 L124 120" stroke="#ffffff" stroke-width="6" opacity="${glare}" stroke-linecap="round"/>`;
const GOGGLES = [
  () => '',
  () => '',
  () => '',
  () => gogUp('#d64545', '#9fd4e8'),
  () => gogUp('#2b2f36', '#f5c95c'),
  () => gogUp('#7a5cc4', '#8fe0d6'),
  // mirrored blue lens down — eyes hidden
  () => gogOver('#f2f1ec', '#8fc9e8', '0.65'),
  // amber mirror lens down — eyes hidden
  () => gogOver('#2b2f36', '#f0a35e', '0.5'),
];
const GOGGLE_MODE = ['none', 'none', 'none', 'up', 'up', 'up', 'over', 'over'];

// HAIR — shown only when there is no beanie. Takes (c).
const HAIR = [
  // shaggy powder mop with jagged ends
  (c) => `<path d="M50 122 C50 68 82 42 120 42 C158 42 190 68 190 122 C186 112 178 110 172 116 C168 106 158 112 154 120 C150 108 140 112 138 120 C132 108 122 112 120 118 C116 108 106 112 102 120 C98 108 88 112 86 120 C82 108 72 110 68 116 C62 110 54 112 50 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // crown swoop
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // wind-blown spikes
  (c) => `<path d="M50 120 L64 70 L82 100 L96 56 L116 96 L126 52 L146 98 L162 64 L178 104 L190 120 C190 78 160 40 120 40 C80 40 50 78 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  // long wavy with side locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z"/><path d="M50 108 C44 150 46 180 52 200 C60 190 62 176 66 158 C60 140 56 122 58 110 Z"/><path d="M190 108 C196 150 194 180 188 200 C180 190 178 176 174 158 C180 140 184 122 182 110 Z"/></g>`,
  // top knot
  (c) => `<circle cx="120" cy="30" r="15" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 L120 60" stroke="${S}" stroke-width="${W}"/><path d="M58 116 C58 74 86 46 120 46 C154 46 182 74 182 116 C182 98 168 86 150 88 C150 72 90 72 90 88 C72 86 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // center-part curtains
  (c) => `<path d="M52 120 C50 70 84 44 120 44 C156 44 190 70 188 120 C182 98 172 92 164 96 C160 72 124 66 120 94 C116 66 80 72 76 96 C68 92 58 98 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // worried, uneven
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // send-it scowl
  () => `<path d="M86 100 l24 8" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M154 100 l-24 8" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // raised / surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade expression set. cy≈126, left cx≈98, right cx≈142.
// Hidden when the goggles are down over them.
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — fresh powder love
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — after a wipeout
  () => xeye(98, 126) + xeye(142, 126),
  // crying — iced over on the lift
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy closed
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content arcs
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance — scoping the line
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // starry — bluebird powder day (theme)
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/>` + starPupil(98) +
    `<circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/>` + starPupil(142),
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// CHEEKS — rosy cold cheeks and windburn. Mostly present (it is cold up here).
const CHEEKS = [
  () => '',
  () => '',
  // rosy cold cheeks
  () => `<ellipse cx="82" cy="150" rx="10" ry="6" fill="#ff8f9e" opacity="0.55"/><ellipse cx="158" cy="150" rx="10" ry="6" fill="#ff8f9e" opacity="0.55"/>`,
  // deeper windburn patches
  () => `<circle cx="81" cy="151" r="10" fill="#ef6a6a" opacity="0.5"/><circle cx="159" cy="151" r="10" fill="#ef6a6a" opacity="0.5"/><circle cx="78" cy="147" r="2.5" fill="#fff" opacity="0.5"/><circle cx="156" cy="147" r="2.5" fill="#fff" opacity="0.5"/>`,
  // rosy cheeks + a frozen red nose tip
  () => `<ellipse cx="82" cy="150" rx="10" ry="6" fill="#ff8f9e" opacity="0.55"/><ellipse cx="158" cy="150" rx="10" ry="6" fill="#ff8f9e" opacity="0.55"/><circle cx="120" cy="145" r="5.5" fill="#ef7d7d" opacity="0.6"/>`,
];

// BREATH — a puff of frozen breath drifting off to the side. Mostly none.
const BREATH = [
  () => '',
  () => '',
  () => '',
  // small puff
  () => `<g fill="#ffffff" opacity="0.85" stroke="${S}" stroke-width="2"><circle cx="158" cy="172" r="6"/><circle cx="169" cy="165" r="4.5"/><circle cx="177" cy="158" r="3"/></g>`,
  // big drifting cloud
  () => `<g fill="#ffffff" opacity="0.9" stroke="${S}" stroke-width="2"><ellipse cx="161" cy="174" rx="9" ry="7"/><circle cx="175" cy="165" r="5.5"/><circle cx="185" cy="156" r="3.5"/><circle cx="170" cy="180" r="3"/></g>`,
];

// MOUTH — the full avataaars-grade set. Takes (skin) for the puffed-cheek
// chewing variant; the rest ignore it. Index 5 is vomit, 6 is scream — the
// gaiter-up collar is gated away from both (see render).
const MOUTH = [
  // smile
  () => `<path d="M104 164 Q120 180 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // stoked toothy grin
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  // big open laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace — wide teeth grid (caught an edge...)
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out — catching snowflakes
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — cartoonish light-green stream over the chin (index 5)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#6d1f2e" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a9dd66" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7fbf47"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7fbf47"/>` +
    `<circle cx="107" cy="204" r="3" fill="#a9dd66" stroke="${S}" stroke-width="2"/><circle cx="133" cy="202" r="2.6" fill="#a9dd66" stroke="${S}" stroke-width="2"/>`,
  // scream — huge dark open mouth (index 6)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#471525" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // eating — puffed cheeks, chewing a lift-line sandwich (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  // sad frown — last run of the season
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // chattering teeth — brrr (theme)
  () => `<g stroke="${S}"><rect x="100" y="156" width="40" height="11" rx="4" fill="#fff" stroke-width="3"/><rect x="104" y="170" width="40" height="11" rx="4" fill="#fff" stroke-width="3"/><path d="M110 156 v11 M120 156 v11 M130 156 v11 M114 170 v11 M124 170 v11 M134 170 v11" stroke-width="1.8"/></g><path d="M92 160 q-4 3 -3 8 M150 168 q4 3 3 8" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];
const VOMIT_I = 5;
const SCREAM_I = 6;
const SAFE_MOUTH = MOUTH.map((_, i) => i).filter((i) => i !== VOMIT_I && i !== SCREAM_I);

// COLLAR — puffy zipped jackets, scarves and neck gaiters. Takes (jc, ac).
// Index 3 pulls the gaiter up over the chin, so it gates the mouth.
const shoulders = (c) => `<path d="M54 240 L56 206 C84 222 156 222 184 206 L186 240 Z" fill="${c}"/>`;
const quilt =
  `<path d="M58 214 C98 227 142 227 182 214 M60 224 C100 236 140 236 180 224" fill="none" stroke="#00000030" stroke-width="2.5"/>`;
const zipper =
  `<path d="M120 222 V240" stroke="#e8e8e8" stroke-width="4"/>` +
  `<path d="M120 222 V240" stroke="${S}" stroke-width="1.2" stroke-dasharray="2 2"/>` +
  `<rect x="116.5" y="224" width="7" height="9" rx="2" fill="#c9ced4" stroke="${S}" stroke-width="1.5"/>`;
const COLLAR = [
  // classic quilted puffer with a zipper
  (jc) => gw(shoulders(jc)) + quilt + zipper,
  // puffer with a high storm collar hugging the jaw
  (jc) => gw(shoulders(jc) + `<path d="M92 200 C86 214 96 222 120 222 C144 222 154 214 148 200 C136 210 104 210 92 200 Z" fill="${jc}"/>`) +
    `<path d="M96 214 q24 8 48 0" fill="none" stroke="#00000035" stroke-width="2.5"/>` + zipper,
  // puffer + accent scarf ring with a hanging tail
  (jc, ac) => gw(shoulders(jc)) + quilt + zipper +
    gw(`<path d="M92 199 C86 211 95 220 120 220 C145 220 154 211 148 199 C136 209 104 209 92 199 Z" fill="${ac}"/>` +
      `<path d="M138 214 L146 236 L128 239 L126 217 Z" fill="${ac}"/>`) +
    `<path d="M131 234 l1 5 M138 232 l2 5" stroke="${S}" stroke-width="2"/>`,
  // gaiter pulled UP over the chin (mouth gate — no vomit/scream here)
  (jc, ac) => gw(shoulders(jc)) + zipper +
    gw(`<path d="M78 240 C76 218 80 202 92 195 Q120 189 148 195 C160 202 164 218 162 240 Z" fill="${ac}"/>`) +
    `<path d="M88 206 q32 10 64 0 M85 218 q35 10 70 0" fill="none" stroke="#00000035" stroke-width="2.5"/>`,
  // two-tone puffer with a chest band
  (jc, ac) => gw(shoulders(jc)) +
    `<path d="M55 222 C95 234 145 234 185 222 L186 232 C146 244 94 244 54 232 Z" fill="${ac}"/>` + zipper,
  // snap-front jacket with a star patch
  (jc, ac) => gw(shoulders(jc)) +
    `<path d="M120 214 L120 240" stroke="${S}" stroke-width="2.5"/>` +
    `<circle cx="120" cy="221" r="3.5" fill="#e8e8e8" stroke="${S}" stroke-width="2"/><circle cx="120" cy="233" r="3.5" fill="#e8e8e8" stroke="${S}" stroke-width="2"/>` +
    starPt(80, 224, ac),
];
const GAITER_UP = new Set([3]);

// BACK — mountain peaks, snowfall, a low winter sun. Mostly none.
const BACK = [
  () => '',
  () => '',
  () => '',
  // mountain peaks with snowy caps
  () => `<path d="M-6 104 L54 30 L98 88 L92 104 Z" fill="#ffffff" opacity="0.55"/><path d="M42 45 L54 30 L66 45 Q54 52 42 45 Z" fill="#e8f1f8" opacity="0.95"/>` +
    `<path d="M142 104 L192 32 L246 104 Z" fill="#ffffff" opacity="0.5"/><path d="M182 46 L192 32 L202 46 Q192 53 182 46 Z" fill="#e8f1f8" opacity="0.95"/>`,
  // falling snow
  () => `<g fill="#ffffff" opacity="0.85"><circle cx="24" cy="34" r="3"/><circle cx="66" cy="18" r="2.5"/><circle cx="176" cy="24" r="3"/><circle cx="216" cy="52" r="2.5"/><circle cx="16" cy="96" r="2.5"/><circle cx="226" cy="110" r="3"/><circle cx="34" cy="180" r="2.5"/><circle cx="208" cy="170" r="2.5"/></g>` +
    `<g stroke="#ffffff" stroke-width="2" opacity="0.8" stroke-linecap="round"><path d="M42 62 v10 M37 67 h10 M38.5 63.5 l7 7 M45.5 63.5 l-7 7"/><path d="M196 84 v10 M191 89 h10 M192.5 85.5 l7 7 M199.5 85.5 l-7 7"/></g>`,
  // low winter sun with a glow
  () => `<circle cx="186" cy="42" r="24" fill="#ffe9a8" opacity="0.75"/><circle cx="186" cy="42" r="34" fill="#ffe9a8" opacity="0.3"/><path d="M0 66 h60 M6 80 h40" stroke="#ffffff" stroke-width="4" opacity="0.45" stroke-linecap="round"/>`,
];

// ACCESSORY — a snowboard tip by the shoulder (several base arts), cocoa, a
// drifting snowflake. Mostly none.
const board = (base, art) =>
  `<g transform="translate(207 174) rotate(8)">` +
  `<path d="M-16 66 L-16 -28 C-16 -60 16 -60 16 -28 L16 66 Z" fill="${base}" stroke="${S}" stroke-width="3.5"/>` +
  art +
  `<rect x="-16" y="34" width="32" height="11" fill="#00000022"/>` +
  `</g>`;
const ACCESSORY = [
  () => '',
  () => '',
  // board tip — cream racing stripes on red
  () => board('#d64545', `<path d="M-16 -8 L16 -20 M-16 8 L16 -4 M-16 24 L16 12" stroke="#f6e7c9" stroke-width="6"/>`),
  // board tip — zigzag flags on teal
  () => board('#2a9d8f', `<path d="M-16 -24 L-4 -16 L-16 -8 Z" fill="#1d3a5f"/><path d="M16 -4 L4 4 L16 12 Z" fill="#1d3a5f"/><circle cx="2" cy="-32" r="4" fill="#f6e7c9"/>`),
  // board tip — gold star on purple
  () => board('#7a5cc4', `<path d="M0 -34 L3 -25 L12 -25 L5 -19 L8 -10 L0 -15 L-8 -10 L-5 -19 L-12 -25 L-3 -25 Z" fill="#f5d76e" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><circle cx="0" cy="8" r="5" fill="#f6e7c9"/>`),
  // hot cocoa with marshmallows and steam
  () => `<g transform="translate(42 208)">` +
    `<path d="M18 -6 q13 1 9 12 q-3 9 -12 7" fill="none" stroke="${S}" stroke-width="3.5"/>` +
    `<rect x="-17" y="-13" width="34" height="26" rx="5" fill="#d64545" stroke="${S}" stroke-width="3"/>` +
    `<path d="M-17 2 h34" stroke="#f6e7c9" stroke-width="4"/>` +
    `<ellipse cx="0" cy="-13" rx="17" ry="5" fill="#6b4226" stroke="${S}" stroke-width="2.5"/>` +
    `<circle cx="-5" cy="-14" r="3" fill="#fff"/><circle cx="4" cy="-12" r="3" fill="#fff"/>` +
    `<path d="M-6 -24 q4 -5 0 -11 M5 -22 q4 -5 0 -11" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.8" stroke-linecap="round"/>` +
    `</g>`,
  // a big drifting snowflake by the cheek
  () => `<g transform="translate(34 112)" fill="none" stroke="#8fc7e8" stroke-width="4" stroke-linecap="round"><path d="M0 -15 V15 M-13 -7.5 L13 7.5 M-13 7.5 L13 -7.5"/><path d="M-4 -11 L0 -15 L4 -11 M-4 11 L0 15 L4 11 M-12 -2 L-13 -7.5 L-8 -8.5 M8 8.5 L13 7.5 L12 2 M-12 2 L-13 7.5 L-8 8.5 M8 -8.5 L13 -7.5 L12 -2" stroke-width="2.5"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, beanieColor: BEANC, accentColor: ACCENTC, jacketColor: JACKC, back: BACK, collar: COLLAR, hat: HAT, goggles: GOGGLES, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, cheeks: CHEEKS, breath: BREATH, mouth: MOUTH, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const beanC = p('beanieColor');
  const accentC = p('accentColor');
  const jackC = p('jacketColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The beanie hides the crown hair; goggles down over the eyes hide the eye
  // render; the gaiter pulled up over the chin skips the vomit/scream mouths.
  const collarI = idx(seed, 'collar', COLLAR.length);
  const gogI = idx(seed, 'goggles', GOGGLES.length);
  let mouthI = idx(seed, 'mouth', MOUTH.length);
  if (GAITER_UP.has(collarI) && (mouthI === VOMIT_I || mouthI === SCREAM_I)) {
    mouthI = SAFE_MOUTH[idx(seed, 'mouthSafe', SAFE_MOUTH.length)];
  }
  const hatFrag = p('hat')(beanC, accentC);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('back')(),
    neck(skin),
    ears(skin),
    head(skin),
    COLLAR[collarI](jackC, accentC),
    p('cheeks')(),
    p('brows')(),
    GOGGLE_MODE[gogI] === 'over' ? '' : p('eyes')(),
    p('nose')(),
    MOUTH[mouthI](skin),
    p('breath')(),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    GOGGLES[gogI](),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
