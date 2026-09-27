/*!
 * "wastelander" — seed-composed 2D avatar style. Post-apocalyptic survivors
 * with Mad-Max / Fallout energy: gas masks and canister respirators (a
 * mask-OFF majority so the mouth expressions show, a mask-ON minority read
 * through the eyes), welding goggles and scrap bandanas, mohawks and wild
 * survivor manes, dirt-and-soot smudges with scars, salvaged leather-and-scrap
 * spiked collars, a lone glowing-eye cybernetic, and junk props (rifle barrel,
 * gas can, spiked bat, geiger counter, lizard buddy, radiation trefoil). Every
 * part is authored on the shared template (viewBox 0 0 240 240, face at
 * cx=120) so any combination lines up. A mask suppresses the nose+mouth; over-
 * eye goggles suppress the eye render. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('wastelander');
const S = '#211a14';
const W = 4;

// ~12 skin tones, natural hair, salvage leather / scrap-metal / warning accents.
const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#d29b68', '#4a2e1c'];
const HAIRC = ['#2b2b2b', '#1c1c1c', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#9a9a9a', '#d8d8d8', '#3a2a20', '#8a3a2a'];
const LEATHER = ['#5a3d2b', '#3f2d20', '#6b4a2f', '#4a3a2a', '#2f2a26', '#7a5230'];
const METAL = ['#8a8f96', '#a7adb4', '#6f757c', '#9aa0a6', '#b8412e'];
const ACCENT = ['#8fdb52', '#e0a000', '#d64545', '#5fd0e0', '#c7cbd1', '#a8e05f'];
// Rust wasteland, toxic green, dust storm, sunset dune, nuclear night.
const BG = ['#8a4a2f', '#7a3f28', '#5a6b2f', '#6b7a35', '#b09258', '#c2a06a', '#a85a30', '#c06a2a', '#2a3320', '#1f2a1c', '#3a2e22', '#4a3a2a', '#324028'];

const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

const HEADPATH = 'M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z';
const neck = (skin) => `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) => `<path d="${HEADPATH}" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Shared expression building blocks (eye anchors: cy 126, cx 98 / 142).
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

// A dark tinted goggle/welding lens with a metal ring.
const weldLens = (cx, cy, r, tint, m) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${m}" stroke="${S}" stroke-width="${W}"/>` +
  `<circle cx="${cx}" cy="${cy}" r="${(r - 4).toFixed(1)}" fill="${tint}" stroke="${S}" stroke-width="2"/>` +
  `<path d="M${(cx - r + 5).toFixed(1)} ${cy - 3} q${(r - 5).toFixed(1)} -5 ${(2 * (r - 5)).toFixed(1)} 0" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.25"/>`;

// Respirator building blocks.
const maskStraps = `<path d="M92 152 L52 146 M148 152 L188 146" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`;
const maskCup = (m) => `<path d="M88 138 Q120 132 152 138 Q156 172 148 188 Q120 204 92 188 Q84 172 88 138 Z" fill="${m}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

// BGFX — behind-the-head wasteland effects. Takes the accent colour.
const BGFX = [
  () => '',
  () => '',
  // dust horizon with a haze band
  () => `<rect x="0" y="150" width="240" height="30" fill="#000000" opacity="0.12"/><path d="M0 168 H240" stroke="#000000" stroke-width="2" opacity="0.2"/><path d="M0 168 Q60 156 120 168 T240 168 V240 H0 Z" fill="#000000" opacity="0.1"/>`,
  // toxic radiation rings
  (a) => `<g fill="none" stroke="${a}" opacity="0.22" stroke-width="4">${[40, 70, 100, 130].map((r) => `<circle cx="120" cy="120" r="${r}"/>`).join('')}</g>`,
  // low sunset sun + dune
  (a) => `<circle cx="120" cy="150" r="78" fill="${a}" opacity="0.18"/><path d="M0 196 Q80 176 160 190 T240 196 V240 H0 Z" fill="#000000" opacity="0.18"/>`,
  // dust-storm diagonal streaks
  () => `<g stroke="#000000" stroke-width="6" opacity="0.08" stroke-linecap="round">${[0, 30, 60, 90, 120, 150, 180, 210].map((y) => `<path d="M${y - 40} ${y} L${y + 120} ${y - 60}"/>`).join('')}</g>`,
  // ruined skyline
  (a) => `<g fill="#000000" opacity="0.25"><path d="M0 200 L0 168 L14 168 L14 156 L26 156 L26 176 L40 176 L40 160 L48 160 L48 200 Z"/><path d="M186 200 L186 172 L198 172 L198 150 L206 150 L206 172 L222 172 L222 162 L232 162 L232 200 Z"/></g><path d="M0 200 H240" stroke="${a}" stroke-width="1.5" opacity="0.3"/>`,
];

// HAIR — mohawks + wild survivor manes (8+). Takes the hair colour.
const HAIR = [
  // mohawk with shaved-fade sides
  (c) => `<path d="M104 44 C108 20 132 20 136 44 L134 96 C134 104 106 104 106 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M64 104 C62 84 74 78 88 82 L88 96 C78 94 70 98 66 106 Z" fill="${c}" opacity="0.5"/><path d="M176 104 C178 84 166 78 152 82 L152 96 C162 94 170 98 174 106 Z" fill="${c}" opacity="0.5"/>`,
  // liberty spikes
  (c) => `<path d="M52 108 C52 88 60 78 72 78 L60 44 L84 74 L96 40 L112 72 L120 38 L128 72 L144 40 L156 74 L180 44 L168 78 C180 78 188 88 188 108 C170 96 70 96 52 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // wild frizzed mane
  (c) => `<path d="M50 110 C40 80 44 54 60 44 C54 62 58 72 66 78 C60 60 70 40 88 36 C82 52 84 62 92 68 C92 48 108 34 120 34 C132 34 148 48 148 68 C156 62 158 52 152 36 C170 40 180 60 174 78 C182 72 186 62 180 44 C196 54 200 80 190 110 C180 92 60 92 50 110 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // warrior top-knot on shaved sides
  (c) => `<circle cx="120" cy="28" r="14" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 28 L120 54" stroke="${S}" stroke-width="${W}"/><path d="M62 112 C62 82 84 60 120 60 C156 60 178 82 178 112 C170 100 150 96 150 96 C150 84 90 84 90 96 C82 96 70 100 62 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // hanging dreadlocks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M54 116 C54 68 84 44 120 44 C156 44 186 68 186 116 C186 96 168 84 150 86 C150 68 90 68 90 86 C72 84 54 96 54 116 Z"/><rect x="44" y="110" width="12" height="72" rx="6"/><rect x="58" y="122" width="12" height="84" rx="6"/><rect x="170" y="122" width="12" height="84" rx="6"/><rect x="184" y="110" width="12" height="72" rx="6"/></g>`,
  // undercut, volume on top
  (c) => `<path d="M60 112 C58 66 88 44 120 44 C152 44 184 66 182 112 C176 100 166 96 158 98 C154 84 132 78 118 80 C104 82 96 90 92 100 C84 96 70 100 60 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // greased-back survivor
  (c) => `<path d="M56 116 C56 70 86 44 120 44 C154 44 184 70 184 116 C184 100 176 92 164 92 C168 78 150 72 120 72 C90 72 72 78 76 92 C64 92 56 100 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // buzz crop with a shaved part-scar
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.92"/><path d="M100 60 L128 92" stroke="${S}" stroke-width="3" opacity="0.5"/>`,
  // matted side-swept mane
  (c) => `<path d="M50 122 C46 66 82 40 120 40 C160 40 196 66 190 120 C190 96 178 84 162 88 C176 74 150 60 120 66 C126 54 96 58 90 84 C70 80 52 98 50 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // furrowed, angry (angled down to centre)
  () => `<path d="M88 102 l22 6" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 108 l22 -6" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // worried, uneven
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised, high arch
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade set (index 10 = the lone glowing cybernetic eye).
// Takes the accent colour for the cybernetic implant.
const EYES = [
  () => eyeO(98) + eyeO(142),
  // hearts
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — rad-sick
  () => xeye(98, 126) + xeye(142, 126),
  // crying
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy closed
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content arcs
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance — wary
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // sleepy half-lidded
  () => `<path d="M86 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M89 131 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M130 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M133 131 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // lone glowing cybernetic eye (right)
  (g) => eyeO(98) + `<circle cx="142" cy="126" r="11" fill="${g}" opacity="0.9" stroke="${S}" stroke-width="3"/><path d="M142 117 V135 M133 126 H151" stroke="${S}" stroke-width="1.5"/><circle cx="142" cy="126" r="2.6" fill="#fff"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — full avataaars-grade set (5 vomit, 6 scream, 7 eating takes skin, 11 snarl).
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big toothy grin
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  // open laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace — teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — bad water (index 5)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // scream (index 6)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // eating / chewing (index 7 — takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // snarl — bared gritted teeth (theme)
  () => `<path d="M102 163 Q120 158 138 163 L134 175 Q120 179 106 175 Z" fill="#2a1a1a" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M104 166 h32" stroke="#fff" stroke-width="4"/><path d="M110 165 v7 M120 165 v8 M130 165 v7" stroke="${S}" stroke-width="1.2"/>`,
];

// MASK — gas masks / respirators over the nose+mouth. 5 none up front keep a
// mask-OFF majority; the rest suppress the nose+mouth. Takes (metal, accent).
const MASK = [
  () => '',
  () => '',
  () => '',
  () => '',
  () => '',
  // single round-filter respirator
  (m, a) => maskStraps + maskCup(m) +
    `<circle cx="120" cy="180" r="13" fill="#2a2a2a" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="120" cy="180" r="7.5" fill="none" stroke="${m}" stroke-width="2"/>` +
    `<g fill="${m}"><circle cx="120" cy="174" r="1.8"/><circle cx="114" cy="184" r="1.8"/><circle cx="126" cy="184" r="1.8"/></g>` +
    `<path d="M96 150 h48" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
  // dual-canister gas mask
  (m, a) => maskStraps + maskCup(m) +
    `<g stroke="${S}" stroke-width="3"><rect x="70" y="160" width="15" height="26" rx="6" fill="#3a3a3a"/><rect x="155" y="160" width="15" height="26" rx="6" fill="#3a3a3a"/></g>` +
    `<circle cx="120" cy="176" r="7" fill="#2a2a2a" stroke="${S}" stroke-width="2.5"/>` +
    `<rect x="104" y="149" width="32" height="7" rx="2" fill="${a}"/>`,
  // half respirator with an exhale valve
  (m, a) => maskStraps +
    `<path d="M92 148 Q120 142 148 148 Q152 174 146 186 Q120 200 94 186 Q88 174 92 148 Z" fill="${m}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M100 162 h40 M100 170 h40" stroke="${S}" stroke-width="2" opacity="0.45"/>` +
    `<circle cx="120" cy="184" r="6" fill="#2a2a2a" stroke="${S}" stroke-width="2.5"/><path d="M120 184 L114 180 M120 184 L126 180 M120 184 L120 190" stroke="${m}" stroke-width="1.5"/>`,
  // scrap cloth bandana
  (m, a) => `<path d="M82 138 Q120 150 158 138 L162 150 Q120 200 78 150 Z" fill="${a}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M84 146 Q120 156 156 146" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>` +
    `<path d="M158 140 l16 -6 l-4 12 l12 2 l-14 6 Z" fill="${a}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<g stroke="${S}" stroke-width="1.5" opacity="0.3" fill="none">${[100, 116, 132].map((x) => `<path d="M${x} 150 L${x - 4} 178"/>`).join('')}</g>`,
];
const MASK_COVERS = new Set([5, 6, 7, 8]);

// EYEWEAR — welding / scavenger goggles, some pushed up, an eyepatch.
// Takes (metal, accent). Over-eye variants suppress the eye render.
const EYEWEAR = [
  () => '',
  () => '',
  // welding goggles over the eyes (dark green glass)
  (m, a) => `<rect x="56" y="120" width="128" height="12" rx="5" fill="#3a2d20" stroke="${S}" stroke-width="3"/>` +
    weldLens(98, 126, 19, '#2a3a2a', m) + weldLens(142, 126, 19, '#2a3a2a', m) +
    `<rect x="116" y="122" width="8" height="8" rx="2" fill="${m}"/>`,
  // leather scavenger goggles over the eyes (amber glass)
  (m, a) => `<path d="M70 126 C70 112 88 108 98 108 C108 108 114 116 120 116 C126 116 132 108 142 108 C152 108 170 112 170 126 C170 140 152 146 142 146 C132 146 126 138 120 138 C114 138 108 146 98 146 C88 146 70 140 70 126 Z" fill="#5a3d2b" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    weldLens(98, 126, 14, '#c9902f', m) + weldLens(142, 126, 14, '#c9902f', m),
  // welding goggles pushed up on the brow
  (m, a) => `<rect x="54" y="94" width="132" height="12" rx="5" fill="#3a2d20" stroke="${S}" stroke-width="3"/>` +
    weldLens(97, 100, 14, '#2a3a2a', m) + weldLens(143, 100, 14, '#2a3a2a', m),
  // eyepatch over one eye
  (m, a) => `<rect x="84" y="115" width="30" height="24" rx="6" fill="#241a12" stroke="${S}" stroke-width="3"/>` +
    `<path d="M84 120 L60 112 M114 120 L182 110" stroke="${S}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M92 122 l14 10 M106 122 l-14 10" stroke="#4a3a2e" stroke-width="1.5"/>`,
];
const EYEWEAR_COVERS = new Set([2, 3]);

// GRIME — dirt, soot and scars. Survivors are rarely clean (only one none).
const GRIME = [
  () => '',
  // soot smudge on one cheek
  () => `<g fill="#2a2018" opacity="0.32"><ellipse cx="156" cy="150" rx="13" ry="8"/><circle cx="168" cy="142" r="2.4"/><circle cx="146" cy="160" r="2"/></g>`,
  // scar through the eyebrow
  () => `<path d="M96 96 L100 118" stroke="#7a4a3a" stroke-width="3" stroke-linecap="round"/><path d="M92 102 h12 M93 110 h12" stroke="#7a4a3a" stroke-width="2" stroke-linecap="round"/>`,
  // diagonal cheek scar
  () => `<path d="M150 138 L164 166" stroke="#7a4a3a" stroke-width="3" stroke-linecap="round"/><path d="M150 146 l10 -3 M156 158 l10 -3" stroke="#7a4a3a" stroke-width="2" stroke-linecap="round"/>`,
  // dirt across the nose bridge + grime specks
  () => `<ellipse cx="120" cy="140" rx="12" ry="4" fill="#3a2a20" opacity="0.4"/><g fill="#2a2018" opacity="0.3">${[[100, 150], [110, 156], [140, 150], [130, 156], [150, 146]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8"/>`).join('')}</g>`,
  // heavy soot — cheeks + forehead streaks
  () => `<g fill="#2a2018" opacity="0.28"><ellipse cx="80" cy="150" rx="13" ry="8"/><ellipse cx="160" cy="150" rx="13" ry="8"/></g><g stroke="#2a2018" stroke-width="4" fill="none" opacity="0.3" stroke-linecap="round"><path d="M96 100 q8 6 4 16"/><path d="M144 100 q-8 6 -4 16"/></g>`,
];

// COLLAR — salvaged leather-and-scrap spiked gear. Takes (leather, metal).
const shoulders = (c) => `<path d="M48 240 L52 202 C84 222 156 222 188 202 L192 240 Z" fill="${c}"/>`;
const COLLAR = [
  // spiked leather collar with upward studs
  (l, m) => gw(shoulders(l)) +
    gw(`<path d="M96 200 Q120 210 144 200 L148 214 Q120 224 92 214 Z" fill="#3f2d20"/>`) +
    `<g fill="${m}" stroke="${S}" stroke-width="1.5">${[100, 110, 120, 130, 140].map((x) => `<path d="M${x} 203 l4 -10 l4 10 Z"/>`).join('')}</g>`,
  // scrap-metal pauldron on one shoulder
  (l, m) => gw(shoulders(l)) +
    gw(`<path d="M150 214 Q184 200 192 220 L190 240 L150 240 Z" fill="${m}"/>`) +
    `<g fill="${S}" opacity="0.5"><circle cx="164" cy="224" r="2"/><circle cx="178" cy="222" r="2"/><circle cx="172" cy="234" r="2"/></g>` +
    `<path d="M156 218 q18 -6 32 6" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
  // crossed-strap harness with a buckle
  (l, m) => gw(shoulders(l)) +
    `<path d="M92 206 L150 240 M148 206 L90 240" stroke="#3f2d20" stroke-width="11" stroke-linecap="round"/>` +
    `<rect x="112" y="220" width="16" height="12" rx="2" fill="${m}" stroke="${S}" stroke-width="2"/>`,
  // riveted metal gorget
  (l, m) => gw(shoulders(l) + `<path d="M98 204 Q120 214 142 204 L138 224 Q120 230 102 224 Z" fill="${m}"/>`) +
    `<g fill="${S}" opacity="0.5"><circle cx="106" cy="210" r="1.8"/><circle cx="134" cy="210" r="1.8"/><circle cx="120" cy="222" r="1.8"/></g>`,
  // fur-lined collar
  (l, m) => gw(shoulders(l)) +
    `<path d="M84 210 Q92 198 100 210 Q108 198 116 210 Q124 198 132 210 Q140 198 148 210 Q156 198 164 210 L160 226 Q120 236 80 226 Z" fill="#6b5238" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // ammo bandolier
  (l, m) => gw(shoulders(l)) +
    `<path d="M66 210 L182 240" stroke="#3f2d20" stroke-width="12" stroke-linecap="round"/>` +
    `<g fill="${m}" stroke="${S}" stroke-width="1.2">${[0, 1, 2, 3, 4].map((i) => { const x = 84 + i * 22, y = 214 + i * 6; return `<rect x="${x}" y="${y}" width="6" height="11" rx="2" transform="rotate(14 ${x + 3} ${y + 5})"/>`; }).join('')}</g>`,
];

// ACCESSORY — salvaged junk props in the corners. Takes the accent colour.
const ACCESSORY = [
  () => '',
  () => '',
  // slung rifle barrel (top-right)
  (a) => `<g transform="translate(168 70) rotate(-32)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-4" y="-2" width="70" height="9" rx="2" fill="#4a4a4a"/><rect x="-20" y="-6" width="18" height="17" rx="3" fill="#5a3d2b"/><rect x="28" y="7" width="8" height="14" rx="2" fill="#4a4a4a"/><circle cx="66" cy="2.5" r="3" fill="#2a2a2a"/></g>`,
  // jerry gas can (bottom-left)
  (a) => `<g transform="translate(40 196)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-16" y="-18" width="32" height="40" rx="4" fill="#b8412e"/><path d="M-16 -8 L16 -8 M-8 -18 L-8 22 M8 -18 L8 22" stroke="${S}" stroke-width="1.5" opacity="0.4"/><rect x="-6" y="-24" width="12" height="7" rx="2" fill="#7a2a1e"/><path d="M-16 -14 L-24 -18" stroke="${S}" stroke-width="3"/></g>`,
  // spiked bat (top-right)
  (a) => `<g transform="translate(196 60) rotate(30)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-6" y="-6" width="14" height="70" rx="6" fill="#7a5230"/><g fill="#9aa0a6"><path d="M-6 4 l-7 -3 l3 7 Z"/><path d="M8 14 l7 -3 l-3 7 Z"/><path d="M-6 24 l-7 -3 l3 7 Z"/><path d="M8 34 l7 -3 l-3 7 Z"/></g></g>`,
  // geiger counter with a glowing needle (bottom-left)
  (a) => `<g transform="translate(42 190)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-16" y="-14" width="32" height="30" rx="4" fill="#3a4a2a"/><rect x="-11" y="-9" width="22" height="12" rx="2" fill="#cfe0b0"/><path d="M0 -3 L7 -8" stroke="${a}" stroke-width="2" stroke-linecap="round"/><circle cx="0" cy="-3" r="1.6" fill="${S}"/><circle cx="-8" cy="10" r="3" fill="#2a2a2a"/><circle cx="2" cy="10" r="3" fill="#2a2a2a"/></g>`,
  // lizard buddy (left shoulder)
  (a) => `<g transform="translate(54 196)" stroke="${S}" stroke-width="2" stroke-linejoin="round" fill="#6a9a3a"><ellipse cx="0" cy="0" rx="16" ry="8"/><circle cx="-14" cy="-3" r="6"/><path d="M14 0 q14 -2 20 6 q-14 -2 -20 2 Z"/></g><g stroke="#6a9a3a" stroke-width="3" stroke-linecap="round"><path d="M-4 8 l-3 8 M6 8 l3 8"/></g><circle cx="-16" cy="-4" r="1.4" fill="${S}"/>`,
  // radiation trefoil badge (chest)
  (a) => `<g transform="translate(120 216)"><circle r="15" fill="#f2d21a"/><circle r="15" fill="none" stroke="${S}" stroke-width="2.5"/><g fill="${S}">${[0, 120, 240].map((ang) => `<path transform="rotate(${ang})" d="M0 0 L-6 -13 A14 14 0 0 1 6 -13 Z"/>`).join('')}</g><circle r="3" fill="${S}"/></g>`,
];

const CATS = {
  bg: BG, skin: SKIN, hairColor: HAIRC, leather: LEATHER, metal: METAL, accent: ACCENT,
  bgFx: BGFX, hair: HAIR, brows: BROWS, eyes: EYES, eyewear: EYEWEAR, nose: NOSE,
  mouth: MOUTH, mask: MASK, grime: GRIME, collar: COLLAR, accessory: ACCESSORY,
};

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const leather = p('leather');
  const metal = p('metal');
  const accent = p('accent');
  const bg = normColor(options.backgroundColor) || p('bg');
  const maskI = idx(seed, 'mask', MASK.length);
  const eyewearI = idx(seed, 'eyewear', EYEWEAR.length);
  const masked = MASK_COVERS.has(maskI);
  const eyesCovered = EYEWEAR_COVERS.has(eyewearI);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('bgFx')(accent),
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(leather, metal),
    p('brows')(),
    eyesCovered ? '' : p('eyes')(accent),
    masked ? '' : p('nose')(),
    masked ? '' : p('mouth')(skin),
    p('grime')(),
    p('hair')(hairc),
    MASK[maskI](metal, accent),
    EYEWEAR[eyewearI](metal, accent),
    p('accessory')(accent),
  ];
  return svgDoc(options.size, layers);
}
