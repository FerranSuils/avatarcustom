/*!
 * "paladin" — seed-composed 2D avatar style. Holy armored paladins in shining
 * silver-and-gold plate. All parts authored on one template (viewBox 0 0 240 240,
 * face at cx=120) so every combination fits. The helmet drives whether the face
 * shows: most are OPEN crusader helms that FRAME a visible, expressive face; a
 * minority are CLOSED (a glowing holy visor slit, face hidden); a couple are NONE
 * (bare noble hair, optionally a gold circlet). Expression-rich on the open faces
 * (avataaars-grade mouths and eyes, incl. a noble smile and a battle scream), with
 * holy crosses, sun emblems, halos, tabards and relic props. Add entries to any
 * array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('paladin');
const S = '#1a1622';
const W = 4;
const DARK = '#00000022';
const LITE = '#ffffff44';
const GOLD = '#e3c15a';
const GLINT = '#fff3c8';
const GLOWSLIT = '#ffe08a'; // glowing holy visor slit
const HOLYGLOW = '#ffe9a8'; // radiant eye glow
const MAIL = '#a6adb6';

// Diverse human skin tones.
const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#a9744f'];
// Plate: bright silvers grading to iron, plus warm golds.
const STEEL = ['#e6ebf2', '#d5dce6', '#c2c8d2', '#aeb4be', '#9298a2', '#7a808a', '#f0d98a', '#e3c15a', '#c99a3e', '#b0813f'];
// Heraldic holy colours for crest, emblem, mantle and props.
const HOLY = ['#ffffff', '#ffe9a8', '#f2c14e', '#c0392b', '#2e6fb7', '#3aa0a0', '#7d3ca5', '#2e8b57'];
// Tabard / surcoat cloth.
const TABARD = ['#f4f1e8', '#c0392b', '#2e6fb7', '#e0b53a', '#2e8b57', '#7d3ca5', '#e8e4d8'];
// Noble hair, for the bare-headed variants.
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#caa14a', '#e6c878', '#e8e8e8'];
// Holy gold, sky blue, cathedral stone, crusader red, dawn.
const BG = ['#fbf2d8', '#fdf6e3', '#dbeafe', '#cfe6ff', '#e8ebf0', '#dfe3ea', '#d4dae2', '#fee2e2', '#f7d7d0', '#fff3c7', '#e7f0e4', '#efe7dd', '#eae0f2', '#ffe9c8'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M100 184 h40 v20 q-20 10 -40 0 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

const rivets = (pts) => `<g fill="${DARK}">${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2"/>`).join('')}</g>`;

// HALO — a holy glow behind the head. Mostly none.
const HALO = [
  () => '',
  () => '',
  // thin gold ring
  () => `<circle cx="120" cy="96" r="70" fill="none" stroke="${GOLD}" stroke-width="6" opacity="0.9"/><circle cx="120" cy="96" r="70" fill="none" stroke="${GLINT}" stroke-width="2" opacity="0.7"/>`,
  // radiant disc with rays
  () => `<circle cx="120" cy="92" r="76" fill="${HOLYGLOW}" opacity="0.35"/><g stroke="${GOLD}" stroke-width="3" opacity="0.6" stroke-linecap="round">${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => `<path transform="rotate(${a} 120 92)" d="M120 16 L120 4"/>`).join('')}</g>`,
];

// HELMET — takes (c), the steel colour. Parallel HELMET_KIND flags each as
// 'open' (face frames through), 'closed' (face hidden, glowing slit) or 'none'
// (no helm; bare hair, optional circlet). Open helms are the majority.
const HELMET = [
  // 0 OPEN raised-visor armet (visor lifted above the brow, cheek plates frame)
  (c) => `<path d="M56 100 C56 56 84 32 120 32 C156 32 184 56 184 100 C168 92 148 88 120 88 C92 88 72 92 56 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M60 44 C60 36 88 30 120 30 C152 30 180 36 180 44 L184 30 C184 22 150 16 120 16 C90 16 56 22 56 30 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M64 40 L176 40" stroke="${LITE}" stroke-width="4"/>` +
    `<path d="M54 104 C50 134 56 170 74 190 C64 164 62 134 70 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M186 104 C190 134 184 170 166 190 C176 164 178 134 170 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M56 96 Q120 86 184 96" fill="none" stroke="${LITE}" stroke-width="3"/>`,
  // 1 OPEN great-helm-open (flat-topped bucket with a wide face opening)
  (c) => `<path d="M58 60 C58 44 84 34 120 34 C156 34 182 44 182 60 L182 92 C160 84 80 84 58 92 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M58 60 L182 60" stroke="${LITE}" stroke-width="3"/>` +
    `<path d="M52 92 C52 86 84 82 120 82 C156 82 188 86 188 92 L182 104 C160 96 80 96 58 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    rivets([[70, 58], [170, 58], [68, 96], [172, 96]]),
  // 2 OPEN barbute (rounded shell, T-shaped opening)
  (c) => `<path fill-rule="evenodd" d="M56 116 C56 60 86 36 120 36 C154 36 184 60 184 116 C184 168 158 202 120 202 C82 202 56 168 56 116 Z M84 112 H156 V132 H136 V186 H104 V132 H84 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M120 40 L120 112" stroke="${LITE}" stroke-width="5"/>` +
    rivets([[64, 110], [176, 110], [70, 150], [170, 150], [92, 190], [148, 190]]),
  // 3 OPEN sallet with a low gorget brim
  (c) => `<path d="M50 92 C50 52 84 30 120 30 C156 30 190 52 190 92 C190 98 186 102 178 102 L62 102 C54 102 50 98 50 92 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M178 96 C202 92 214 104 206 120 C194 116 184 110 178 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M56 96 Q120 106 184 96" fill="none" stroke="${LITE}" stroke-width="4"/>` +
    rivets([[60, 92], [180, 92]]),
  // 4 OPEN nasal helm (conical spangenhelm with a nasal bar)
  (c) => `<path d="M120 26 C150 26 168 58 174 96 C174 102 170 106 162 106 L78 106 C70 106 66 102 66 96 C72 58 90 26 120 26 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M62 96 L178 96 L178 110 L62 110 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M113 108 L127 108 L125 150 Q120 156 115 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M120 30 L120 96" stroke="${LITE}" stroke-width="4"/>` +
    rivets([[72, 103], [96, 103], [144, 103], [168, 103]]),
  // 5 OPEN winged helm (rounded open shell with feathered side wings)
  (c) => `<g fill="#f4f1e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M58 80 C36 68 16 68 6 78 C20 76 24 82 36 82 C22 84 16 92 8 94 C24 96 32 88 46 90 C36 94 32 102 26 106 C42 104 54 94 62 88 Z"/><path d="M182 80 C204 68 224 68 234 78 C220 76 216 82 204 82 C218 84 224 92 232 94 C216 96 208 88 194 90 C204 94 208 102 214 106 C198 104 186 94 178 88 Z"/></g>` +
    `<path d="M56 100 C56 56 84 32 120 32 C156 32 184 56 184 100 C168 92 148 88 120 88 C92 88 72 92 56 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M56 96 Q120 86 184 96" fill="none" stroke="${LITE}" stroke-width="3"/>` +
    `<path d="M54 104 C48 128 52 150 68 160 C60 142 60 122 68 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M186 104 C192 128 188 150 172 160 C180 142 180 122 172 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // 6 CLOSED great helm with a glowing holy cross visor slit
  (c) => `<path d="M60 52 C60 44 80 40 120 40 C160 40 180 44 180 52 L180 176 C180 196 152 206 120 206 C88 206 60 196 60 176 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M60 96 L180 96" stroke="${LITE}" stroke-width="4"/>` +
    `<rect x="86" y="112" width="68" height="12" rx="4" fill="${GLOWSLIT}"/>` +
    `<rect x="114" y="72" width="12" height="94" rx="3" fill="${GLOWSLIT}"/>` +
    `<rect x="114" y="72" width="12" height="94" rx="3" fill="${GLOWSLIT}" opacity="0.4"/>` +
    rivets([[68, 60], [172, 60], [68, 150], [172, 150], [68, 186], [172, 186]]),
  // 7 CLOSED armet with a glowing vision slit
  (c) => `<path d="M56 118 C56 66 84 40 120 40 C156 40 184 66 184 118 C184 170 156 206 120 206 C84 206 56 170 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M58 118 Q120 106 182 118" fill="none" stroke="${LITE}" stroke-width="5"/>` +
    `<path d="M74 118 Q120 108 166 118 L166 128 Q120 118 74 128 Z" fill="${GLOWSLIT}"/>` +
    `<path d="M120 60 L120 40" stroke="${LITE}" stroke-width="3"/>` +
    `<path d="M120 132 L120 200" stroke="${DARK}" stroke-width="5"/>` +
    rivets([[62, 110], [178, 110], [70, 150], [170, 150]]),
  // 8 NONE — bare noble head
  () => '',
  // 9 NONE — a gold circlet resting on the hair
  () => `<path d="M72 62 Q120 48 168 62 L164 74 Q120 60 76 74 Z" fill="${GOLD}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M120 50 l6 12 l-12 0 Z" fill="${GOLD}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>` +
    `<circle cx="120" cy="66" r="4" fill="#c0392b" stroke="${S}" stroke-width="1.5"/>`,
];
const HELMET_KIND = ['open', 'open', 'open', 'open', 'open', 'open', 'closed', 'closed', 'none', 'none'];

// HAIR — noble styles, shown only when there is no helm. Takes (c).
const HAIR = [
  // side part
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // crown swoop
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  // long noble locks to the shoulders
  (c) => `<path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M50 108 C44 150 46 180 52 200 C60 190 62 176 66 158 C60 140 56 122 58 110 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M190 108 C196 150 194 180 188 200 C180 190 178 176 174 158 C180 140 184 122 182 110 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // top knot
  (c) => `<circle cx="120" cy="30" r="15" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 L120 60" stroke="${S}" stroke-width="${W}"/><path d="M58 116 C58 74 86 46 120 46 C154 46 182 74 182 116 C182 98 168 86 150 88 C150 72 90 72 90 88 C72 86 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // buzz
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // scalloped fringe
  (c) => `<path d="M52 116 C52 66 84 42 120 42 C156 42 188 66 188 116 C188 116 180 118 172 112 C170 118 160 120 156 112 C154 118 144 120 140 112 C138 118 128 120 124 112 C122 118 112 120 108 112 C106 118 96 120 92 112 C90 118 80 120 76 112 C72 118 60 118 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // swept back
  (c) => `<path d="M54 116 C54 68 84 44 120 44 C156 44 186 68 186 116 C182 100 168 92 150 92 C160 78 120 72 120 82 C120 72 80 78 90 92 C72 92 58 100 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// CREST — plume/finial toppers on the helm. Takes (pc), the heraldic colour.
const CREST = [
  () => '',
  // feather fan
  (pc) => `<g>` +
    [-34, -18, 0, 18, 34].map((a) =>
      `<path transform="translate(120 44) rotate(${a})" d="M0 0 C-7 -16 -7 -34 0 -44 C7 -34 7 -16 0 0 Z" fill="${pc}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path transform="translate(120 44) rotate(${a})" d="M0 -6 L0 -40" stroke="${S}" stroke-width="1.4"/>`).join('') +
    `<circle cx="120" cy="42" r="6" fill="${pc}" stroke="${S}" stroke-width="2.5"/></g>`,
  // single tall plume swept aside
  (pc) => `<path d="M120 44 C112 22 128 6 152 10 C138 18 140 30 128 44 Z" fill="${pc}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M122 42 C120 28 130 16 146 14" fill="none" stroke="${S}" stroke-width="1.4"/><circle cx="120" cy="44" r="5" fill="${pc}" stroke="${S}" stroke-width="2.5"/>`,
  // brush comb
  (pc) => `<path d="M92 44 C96 20 108 8 120 6 C132 8 144 20 148 44 C140 28 128 22 120 22 C112 22 100 28 92 44 Z" fill="${pc}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><g stroke="${S}" stroke-width="1.4">${[100, 110, 120, 130, 140].map((x) => `<path d="M${x} 38 L${x} 18"/>`).join('')}</g>`,
  // pennant on a pole
  (pc) => `<path d="M120 46 L120 4" stroke="${S}" stroke-width="3"/><path d="M120 6 L156 14 L120 24 Z" fill="${pc}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="120" cy="4" r="3" fill="${pc}" stroke="${S}" stroke-width="2"/>`,
  // three short feathers
  (pc) => `<g>` +
    [-16, 0, 16].map((a) => `<path transform="translate(120 46) rotate(${a})" d="M0 0 C-5 -12 -5 -26 0 -34 C5 -26 5 -12 0 0 Z" fill="${pc}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`).join('') +
    `<circle cx="120" cy="44" r="5" fill="${pc}" stroke="${S}" stroke-width="2.5"/></g>`,
  // cross finial
  (pc) => `<path d="M120 46 L120 12" stroke="${S}" stroke-width="3"/><path d="M115 20 h10 v6 h6 v8 h-6 v8 h-10 v-8 h-6 v-8 h6 Z" fill="${pc}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
];

// EMBLEM — a holy device on the helm brow. Takes (pc), the heraldic colour.
const EMBLEM = [
  () => '',
  // latin cross
  (pc) => `<path d="M116 66 h8 v10 h9 v8 h-9 v14 h-8 v-14 h-9 v-8 h9 Z" fill="${pc}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // radiant sun
  (pc) => `<g stroke="${pc}" stroke-width="2.5" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path transform="rotate(${a} 120 82)" d="M120 68 L120 62"/>`).join('')}</g><circle cx="120" cy="82" r="7" fill="${pc}" stroke="${S}" stroke-width="1.5"/>`,
  // five-point star
  (pc) => `<path transform="translate(120 82)" d="M0 -11 L3.2 -3.4 L11 -3.4 L4.6 1.3 L6.8 9 L0 4.4 L-6.8 9 L-4.6 1.3 L-11 -3.4 L-3.2 -3.4 Z" fill="${pc}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // chi-rho monogram
  (pc) => `<path d="M120 68 L120 96 M120 68 q11 0 11 9 q0 9 -11 9 M110 88 L130 98 M130 88 L110 98" stroke="${pc}" stroke-width="3" stroke-linecap="round" fill="none"/>`,
  // chalice
  (pc) => `<path d="M112 70 h16 q-1 12 -8 15 q-7 -3 -8 -15 Z" fill="${pc}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><path d="M120 85 v8 M112 95 h16" stroke="${pc}" stroke-width="2.5" stroke-linecap="round"/>`,
  // winged device
  (pc) => `<path d="M108 82 q12 -9 24 -2 q-7 2 -12 6 q7 -2 12 0 q-7 5 -14 4 q5 0 9 3 q-9 3 -19 -3 Z" fill="${pc}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
];

// EYES — avataaars-grade set (shown only on open/none faces). Takes (g), the
// holy eye-glow, used by the radiant variant.
const eyeO = (cx) => `<circle cx="${cx}" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="${cx}" cy="127" r="5" fill="${S}"/><circle cx="${cx - 2}" cy="123" r="1.7" fill="#fff"/>`;
const heartE = (cx) => `<path d="M${cx} 135 C${cx - 11} 127 ${cx - 10} 116 ${cx - 4.5} 116 C${cx - 2} 116 ${cx - 0.5} 118 ${cx} 120.5 C${cx + 0.5} 118 ${cx + 2} 116 ${cx + 4.5} 116 C${cx + 10} 116 ${cx + 11} 127 ${cx} 135 Z" fill="#e8476b" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`;
const xE = (cx) => `<path d="M${cx - 8} 118 L${cx + 8} 134 M${cx + 8} 118 L${cx - 8} 134" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tearE = (cx) => `<path d="M${cx} 140 C${cx - 4} 150 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 150 ${cx} 140 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;
const EYES = [
  // round open
  (g) => eyeO(98) + eyeO(142),
  // holy radiant glow (theme)
  (g) => `<circle cx="98" cy="126" r="14" fill="${g}" opacity="0.25"/><circle cx="98" cy="126" r="11" fill="${g}"/><circle cx="98" cy="126" r="4" fill="#fff"/><circle cx="142" cy="126" r="14" fill="${g}" opacity="0.25"/><circle cx="142" cy="126" r="11" fill="${g}"/><circle cx="142" cy="126" r="4" fill="#fff"/>`,
  // hearts
  (g) => heartE(98) + heartE(142),
  // dizzy X-X
  (g) => xE(98) + xE(142),
  // crying
  (g) => eyeO(98) + eyeO(142) + tearE(92) + tearE(148),
  // wink
  (g) => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy
  (g) => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  (g) => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content
  (g) => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  (g) => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M120 130 q-7 14 -5 19 q5 4 10 1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — full avataaars-grade set. Takes (skin) for the puffed eating variant.
// Index 5 is vomit, index 6 is a battle scream.
const MOUTH = [
  // noble smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big toothy grin
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  // open laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace — teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit (index 5)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // battle scream (index 6)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // eating (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // resolute smirk
  () => `<path d="M106 166 q14 6 28 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// GORGET — plate neck-guard, tabard and shoulders. Takes (steel, tabard, holy).
const shoulders = (st) => `<path d="M28 240 C34 208 74 194 120 194 C166 194 206 208 212 240 Z" fill="${st}" stroke="${S}" stroke-width="${W}"/><path d="M62 214 q58 20 116 0" fill="none" stroke="${DARK}" stroke-width="5"/>`;
const tabard = (tc) => `<path d="M104 206 L136 206 L132 240 L108 240 Z" fill="${tc}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const gorgetPlate = (st) => `<path d="M78 196 C78 188 98 182 120 182 C142 182 162 188 162 196 L166 210 Q120 222 74 210 Z" fill="${st}" stroke="${S}" stroke-width="${W}"/><path d="M80 200 q40 12 80 0" fill="none" stroke="${GOLD}" stroke-width="3"/>`;
const GORGET = [
  // plate gorget + tabard
  (st, tc) => shoulders(st) + tabard(tc) + gorgetPlate(st),
  // plate gorget + tabard with a gold cross
  (st, tc) => shoulders(st) + tabard(tc) + `<path d="M118 214 h4 v8 h6 v4 h-6 v10 h-4 v-10 h-6 v-4 h6 Z" fill="${GOLD}" stroke="${S}" stroke-width="1.2" stroke-linejoin="round"/>` + gorgetPlate(st),
  // mail drape + gorget
  (st, tc) => shoulders(st) + `<path d="M44 200 C44 216 54 232 72 240 L96 240 C74 232 66 216 66 202 Z" fill="${MAIL}" stroke="${S}" stroke-width="${W}"/><path d="M196 200 C196 216 186 232 168 240 L144 240 C166 232 174 216 174 202 Z" fill="${MAIL}" stroke="${S}" stroke-width="${W}"/>` + gorgetPlate(st),
  // ornate pauldrons + gold trim + tabard
  (st, tc) => shoulders(st) + `<g fill="${st}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M30 240 C28 216 44 200 66 200 C80 200 88 210 88 224 L88 240 Z"/><path d="M210 240 C212 216 196 200 174 200 C160 200 152 210 152 224 L152 240 Z"/></g><path d="M34 224 q28 -14 50 0 M156 224 q28 -14 50 0" fill="none" stroke="${GOLD}" stroke-width="2.5"/>` + tabard(tc) + gorgetPlate(st),
  // holy mantle + tabard + gorget
  (st, tc, ho) => shoulders(st) + `<path d="M40 240 C44 214 78 200 120 200 C162 200 196 214 200 240 Z" fill="${ho}" opacity="0.9" stroke="${S}" stroke-width="${W}"/>` + tabard(tc) + gorgetPlate(st),
];

// ACCESSORY — a relic or weapon prop. Mostly none. Takes (ho), the holy colour.
const ACCESSORY = [
  () => '',
  () => '',
  // sword hilt over the right shoulder
  (ho) => `<g transform="translate(196 152) rotate(18)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-4" y="-4" width="8" height="60" rx="3" fill="#cfd4da"/><rect x="-18" y="-10" width="36" height="8" rx="3" fill="${GOLD}"/><rect x="-6" y="-24" width="12" height="16" rx="3" fill="#8a5a2a"/><circle cx="0" cy="-30" r="6" fill="${GOLD}"/></g>`,
  // kite shield with a cross (left)
  (ho) => `<g transform="translate(40 176)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-22 -22 L22 -22 L22 6 Q22 30 0 42 Q-22 30 -22 6 Z" fill="${ho}"/><path d="M-4 -16 h8 v14 h12 v8 h-12 v18 h-8 v-18 h-12 v-8 h12 Z" fill="#f4f1e8" stroke-width="1.5"/></g>`,
  // shaft of holy light from the corner
  (ho) => `<g opacity="0.5"><path d="M240 0 L150 240 L120 240 Z" fill="${ho}" opacity="0.25"/><path d="M240 0 L120 200 L108 240 Z" fill="#ffffff" opacity="0.2"/></g>`,
  // warhammer over the right shoulder
  (ho) => `<g transform="translate(198 150) rotate(14)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-3" y="-8" width="6" height="70" rx="3" fill="#8a5a2a"/><rect x="-16" y="-28" width="32" height="22" rx="4" fill="#9298a2"/><path d="M-16 -24 h32 M-16 -12 h32" stroke="${DARK}" stroke-width="2"/></g>`,
  // laurel wreath framing the head
  (ho) => `<g fill="#3f8a52" stroke="${S}" stroke-width="1"><path d="M66 190 C50 162 50 130 66 106" fill="none" stroke="#3f7a4a" stroke-width="4"/><path d="M174 190 C190 162 190 130 174 106" fill="none" stroke="#3f7a4a" stroke-width="4"/>` +
    [[62, 116], [58, 134], [58, 152], [62, 170], [70, 184]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="4" transform="rotate(-50 ${x} ${y})"/>`).join('') +
    [[178, 116], [182, 134], [182, 152], [178, 170], [170, 184]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="4" transform="rotate(50 ${x} ${y})"/>`).join('') +
    `</g>`,
];

const CATS = { bg: BG, skin: SKIN, steel: STEEL, holy: HOLY, tabard: TABARD, hairColor: HAIRC, halo: HALO, helmet: HELMET, hair: HAIR, crest: CREST, emblem: EMBLEM, eyes: EYES, brows: BROWS, nose: NOSE, mouth: MOUTH, gorget: GORGET, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const steel = p('steel');
  const holy = p('holy');
  const tabardC = p('tabard');
  const hairc = p('hairColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const helmetI = idx(seed, 'helmet', HELMET.length);
  const kind = HELMET_KIND[helmetI];
  const faceShows = kind !== 'closed';
  const helmetFrag = HELMET[helmetI](steel);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('halo')(),
    p('gorget')(steel, tabardC, holy),
    neck(skin),
    head(skin),
    ears(skin),
    kind === 'none' ? p('hair')(hairc) : '',
    faceShows ? p('brows')() : '',
    faceShows ? p('eyes')(HOLYGLOW) : '',
    faceShows ? p('nose')() : '',
    faceShows ? p('mouth')(skin) : '',
    helmetFrag,
    kind !== 'none' ? p('crest')(holy) : '',
    kind !== 'none' ? p('emblem')(holy) : '',
    p('accessory')(holy),
  ];
  return svgDoc(options.size, layers);
}
