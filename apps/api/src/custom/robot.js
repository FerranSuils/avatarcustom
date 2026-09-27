/*!
 * "robot" — seed-composed robot-head avatar style. Metal/coloured heads with
 * antennae, LED/screen eyes, speaker-grille mouths, side ear-knobs and rivets.
 * All parts authored on the shared template (viewBox 0 0 240 240, face at
 * cx=120). Metallic greys + a bright accent colour. Add entries to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('robot');
const OUT = '#39424f'; // metal panel outline
const BOLT = '#6b7280'; // bolt / rod grey
const DARKS = '#0a0e17'; // screen / grille dark

const METAL = ['#b8c0c8', '#9aa4ad', '#c9ced4', '#8b98a5', '#a7b0c0', '#c0a888', '#7f8c99', '#cfd6dc', '#93a1b0', '#adb8c4', '#bfa76a', '#8aa0b8', '#c9b8c0'];
const ACCENT = ['#ff3b3b', '#ffb020', '#ffe14d', '#4dff88', '#22d3ee', '#3b82f6', '#a855f7', '#ff4dd2', '#00e5ff', '#7cfc00', '#ff6a00', '#b026ff', '#00ffa2'];
const BG = ['#0f172a', '#1e293b', '#0b3a53', '#122b1e', '#2b2140', '#3a1f1f', '#12343b', '#1a1a2e', '#102a43', '#1f1147', '#0e2a22'];

// A rivet / bolt head — reused for corners, cheeks, collar.
const rivet = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="${BOLT}"/><circle cx="${x}" cy="${y}" r="1.6" fill="#2b3340"/>`;

// Side ear-knobs (volume dials) — drawn behind the head so the inner edge tucks under.
const ears = (metal) =>
  `<rect x="38" y="110" width="14" height="40" rx="4" fill="${metal}" stroke="${OUT}" stroke-width="3"/><circle cx="45" cy="130" r="5" fill="${BOLT}"/>` +
  `<rect x="188" y="110" width="14" height="40" rx="4" fill="${metal}" stroke="${OUT}" stroke-width="3"/><circle cx="195" cy="130" r="5" fill="${BOLT}"/>`;

// Metal head panel: rounded plate, top sheen, bottom shadow, corner rivets.
const head = (metal) =>
  `<rect x="50" y="48" width="140" height="150" rx="16" fill="${metal}" stroke="${OUT}" stroke-width="4"/>` +
  `<rect x="60" y="56" width="120" height="14" rx="7" fill="#ffffff" opacity="0.16"/>` +
  `<rect x="60" y="182" width="120" height="12" rx="6" fill="#000000" opacity="0.14"/>` +
  rivet(66, 64) + rivet(174, 64) + rivet(66, 182) + rivet(174, 182);

const ANTENNA = [
  () => '',
  () => '',
  // single rod + glowing ball
  (a) => `<rect x="117" y="20" width="6" height="32" fill="${BOLT}"/><circle cx="120" cy="16" r="12" fill="${a}" opacity="0.2"/><circle cx="120" cy="16" r="8" fill="${a}"/>`,
  // twin antennae
  (a) => `<rect x="90" y="22" width="5" height="30" fill="${BOLT}"/><circle cx="92" cy="18" r="6" fill="${a}"/><rect x="145" y="22" width="5" height="30" fill="${BOLT}"/><circle cx="148" cy="18" r="6" fill="${a}"/>`,
  // bent L antenna
  (a) => `<path d="M120 52 V28 H142" fill="none" stroke="${BOLT}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="144" cy="28" r="7" fill="${a}"/>`,
  // satellite dish
  (a) => `<rect x="118" y="34" width="4" height="18" fill="${BOLT}"/><ellipse cx="120" cy="28" rx="26" ry="12" fill="#9aa4ad" stroke="${OUT}" stroke-width="3"/><circle cx="120" cy="28" r="4" fill="${a}"/>`,
  // spring / coil
  (a) => `<path d="M120 52 L112 45 L128 39 L112 33 L128 27 L120 21" fill="none" stroke="${BOLT}" stroke-width="4" stroke-linejoin="round"/><circle cx="120" cy="16" r="7" fill="${a}"/>`,
  // light bulb
  (a) => `<rect x="116" y="40" width="8" height="12" fill="${BOLT}"/><circle cx="120" cy="32" r="16" fill="${a}" opacity="0.18"/><circle cx="120" cy="32" r="12" fill="${a}"/><circle cx="116" cy="28" r="3" fill="#fff" opacity="0.7"/>`,
  // fin / mohawk plate
  (a) => `<path d="M120 52 L102 52 L120 18 L138 52 Z" fill="${a}" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>`,
  // triple sensor prongs
  (a) => `<g stroke="${BOLT}" stroke-width="4" stroke-linecap="round"><path d="M104 52 V32"/><path d="M120 52 V26"/><path d="M136 52 V32"/></g><circle cx="104" cy="30" r="4" fill="${a}"/><circle cx="120" cy="24" r="4" fill="${a}"/><circle cx="136" cy="30" r="4" fill="${a}"/>`,
  // wifi signal arcs
  (a) => `<rect x="117" y="40" width="6" height="12" fill="${BOLT}"/><circle cx="120" cy="44" r="4" fill="${a}"/><path d="M108 40 A18 18 0 0 1 132 40" fill="none" stroke="${a}" stroke-width="3"/><path d="M102 34 A26 26 0 0 1 138 34" fill="none" stroke="${a}" stroke-width="3" opacity="0.6"/>`,
  // propeller / rotor
  (a) => `<rect x="117" y="30" width="6" height="22" fill="${BOLT}"/><rect x="92" y="26" width="56" height="6" rx="3" fill="${a}"/><circle cx="120" cy="29" r="5" fill="${BOLT}"/>`,
  // zigzag lightning rod
  (a) => `<path d="M120 52 V40 L110 34 L120 28 L112 20" fill="none" stroke="${BOLT}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M116 22 L126 22 L120 12 Z" fill="${a}" stroke="${OUT}" stroke-width="2" stroke-linejoin="round"/>`,
  // twin flexible whips with beads
  (a) => `<path d="M100 52 C96 34 108 30 104 18" fill="none" stroke="${BOLT}" stroke-width="4" stroke-linecap="round"/><path d="M140 52 C144 34 132 30 136 18" fill="none" stroke="${BOLT}" stroke-width="4" stroke-linecap="round"/><circle cx="104" cy="16" r="6" fill="${a}"/><circle cx="136" cy="16" r="6" fill="${a}"/>`,
];

const PANEL = [
  () => '',
  () => '',
  () => '',
  // forehead sensor light
  (a) => `<circle cx="120" cy="86" r="6" fill="${a}" opacity="0.3"/><circle cx="120" cy="86" r="3.5" fill="${a}"/>`,
  // name plate with LEDs
  (a) => `<rect x="98" y="78" width="44" height="10" rx="2" fill="${DARKS}" stroke="${OUT}" stroke-width="1.5"/><rect x="102" y="82" width="4" height="2" fill="${a}"/><rect x="108" y="82" width="4" height="2" fill="${a}"/><rect x="114" y="82" width="4" height="2" fill="${a}"/>`,
  // seam strip
  () => `<rect x="100" y="80" width="40" height="7" rx="2" fill="${OUT}" opacity="0.5"/>`,
  // forehead gauge dial
  (a) => `<circle cx="120" cy="84" r="9" fill="${DARKS}" stroke="${OUT}" stroke-width="2"/><path d="M120 84 L125 79" stroke="${a}" stroke-width="2" stroke-linecap="round"/><circle cx="120" cy="84" r="1.5" fill="${a}"/>`,
  // vent slats
  () => `<g fill="${OUT}"><rect x="102" y="78" width="36" height="3" rx="1"/><rect x="102" y="83" width="36" height="3" rx="1"/><rect x="102" y="88" width="36" height="3" rx="1"/></g>`,
  // triple status lights
  (a) => `<circle cx="108" cy="84" r="4" fill="${a}"/><circle cx="120" cy="84" r="4" fill="${DARKS}" stroke="${OUT}" stroke-width="1.5"/><circle cx="132" cy="84" r="4" fill="${a}" opacity="0.5"/>`,
];

const BROWS = [
  () => '',
  () => '',
  () => `<rect x="86" y="104" width="24" height="5" rx="2" fill="${OUT}"/><rect x="130" y="104" width="24" height="5" rx="2" fill="${OUT}"/>`,
  () => `<rect x="86" y="102" width="24" height="5" rx="2" fill="${OUT}" transform="rotate(8 98 104)"/><rect x="130" y="102" width="24" height="5" rx="2" fill="${OUT}" transform="rotate(-8 142 104)"/>`,
];

const EYES = [
  // glowing round dots
  (a) => `<circle cx="98" cy="126" r="12" fill="${a}" opacity="0.25"/><circle cx="98" cy="126" r="7" fill="${a}"/><circle cx="95" cy="123" r="2.2" fill="#fff"/><circle cx="142" cy="126" r="12" fill="${a}" opacity="0.25"/><circle cx="142" cy="126" r="7" fill="${a}"/><circle cx="139" cy="123" r="2.2" fill="#fff"/>`,
  // rectangular LED bars
  (a) => `<rect x="84" y="119" width="28" height="14" rx="3" fill="${DARKS}" stroke="${OUT}" stroke-width="2"/><rect x="87" y="122" width="22" height="8" rx="2" fill="${a}"/><rect x="128" y="119" width="28" height="14" rx="3" fill="${DARKS}" stroke="${OUT}" stroke-width="2"/><rect x="131" y="122" width="22" height="8" rx="2" fill="${a}"/>`,
  // single visor screen
  (a) => `<rect x="78" y="114" width="84" height="24" rx="6" fill="${DARKS}" stroke="${OUT}" stroke-width="3"/><circle cx="98" cy="126" r="6" fill="${a}"/><circle cx="142" cy="126" r="6" fill="${a}"/><rect x="82" y="120" width="76" height="2" fill="${a}" opacity="0.3"/>`,
  // square pixel eyes
  (a) => `<rect x="90" y="118" width="16" height="16" fill="${a}"/><rect x="96" y="124" width="4" height="4" fill="${DARKS}"/><rect x="134" y="118" width="16" height="16" fill="${a}"/><rect x="140" y="124" width="4" height="4" fill="${DARKS}"/>`,
  // angry slanted LEDs
  (a) => `<g fill="${a}"><rect x="86" y="120" width="24" height="9" rx="2" transform="rotate(10 98 125)"/><rect x="130" y="120" width="24" height="9" rx="2" transform="rotate(-10 142 125)"/></g>`,
  // camera lens
  (a) => `<circle cx="98" cy="126" r="11" fill="${DARKS}" stroke="${OUT}" stroke-width="2"/><circle cx="98" cy="126" r="6" fill="${a}"/><circle cx="98" cy="126" r="2" fill="${DARKS}"/><circle cx="142" cy="126" r="11" fill="${DARKS}" stroke="${OUT}" stroke-width="2"/><circle cx="142" cy="126" r="6" fill="${a}"/><circle cx="142" cy="126" r="2" fill="${DARKS}"/>`,
  // heart LEDs
  (a) => `<path d="M98 134 C88 124 92 117 98 123 C104 117 108 124 98 134 Z" fill="${a}"/><path d="M142 134 C132 124 136 117 142 123 C148 117 152 124 142 134 Z" fill="${a}"/>`,
  // winking (left bar, right dash)
  (a) => `<rect x="84" y="119" width="28" height="14" rx="3" fill="${DARKS}" stroke="${OUT}" stroke-width="2"/><rect x="87" y="122" width="22" height="8" rx="2" fill="${a}"/><rect x="128" y="124" width="28" height="5" rx="2" fill="${a}"/>`,
  // error X eyes
  (a) => `<g stroke="${a}" stroke-width="4" stroke-linecap="round"><path d="M91 119 l14 14 M105 119 l-14 14"/><path d="M135 119 l14 14 M149 119 l-14 14"/></g>`,
  // targeting reticles
  (a) => `<g fill="none" stroke="${a}" stroke-width="2.5" stroke-linecap="round"><circle cx="98" cy="126" r="11"/><path d="M98 116 v6 M98 130 v6 M88 126 h6 M104 126 h6"/><circle cx="142" cy="126" r="11"/><path d="M142 116 v6 M142 130 v6 M132 126 h6 M148 126 h6"/></g><circle cx="98" cy="126" r="2.5" fill="${a}"/><circle cx="142" cy="126" r="2.5" fill="${a}"/>`,
];

const NOSE = [
  () => '',
  () => '',
  () => `<circle cx="120" cy="146" r="5" fill="${BOLT}"/><circle cx="120" cy="146" r="2" fill="#2b3340"/>`,
  () => `<rect x="112" y="140" width="16" height="10" rx="2" fill="${DARKS}"/><rect x="115" y="142" width="2" height="6" fill="${BOLT}"/><rect x="119" y="142" width="2" height="6" fill="${BOLT}"/><rect x="123" y="142" width="2" height="6" fill="${BOLT}"/>`,
];

const MOUTH = [
  // speaker grille (vertical bars)
  () => `<rect x="96" y="158" width="48" height="20" rx="4" fill="${DARKS}" stroke="${OUT}" stroke-width="2"/>` + [102, 110, 118, 126, 134].map((x) => `<rect x="${x}" y="161" width="4" height="14" rx="1" fill="${BOLT}"/>`).join(''),
  // mesh grille (horizontal lines)
  () => `<rect x="96" y="158" width="48" height="18" rx="4" fill="${DARKS}" stroke="${OUT}" stroke-width="2"/>` + [161, 166, 171].map((y) => `<rect x="100" y="${y}" width="40" height="2" fill="${BOLT}"/>`).join(''),
  // row of bolts
  () => [104, 120, 136].map((x) => `<circle cx="${x}" cy="167" r="5" fill="${BOLT}"/><circle cx="${x}" cy="167" r="2" fill="#2b3340"/>`).join(''),
  // LED display smile
  (a) => `<rect x="94" y="160" width="52" height="16" rx="4" fill="${DARKS}" stroke="${OUT}" stroke-width="2"/>` + [[102, 166], [110, 170], [120, 172], [130, 170], [138, 166]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${a}"/>`).join(''),
  // straight LED line
  (a) => `<rect x="98" y="164" width="44" height="8" rx="4" fill="${DARKS}" stroke="${OUT}" stroke-width="2"/><rect x="102" y="167" width="36" height="2" fill="${a}"/>`,
  // oscilloscope waveform
  (a) => `<rect x="92" y="158" width="56" height="18" rx="4" fill="${DARKS}" stroke="${OUT}" stroke-width="2"/><path d="M96 167 h8 l4 -6 4 12 4 -8 4 6 h16" fill="none" stroke="${a}" stroke-width="2"/>`,
  // round speaker
  () => `<circle cx="120" cy="167" r="12" fill="${DARKS}" stroke="${OUT}" stroke-width="2"/><circle cx="120" cy="167" r="7" fill="${BOLT}"/><circle cx="120" cy="167" r="3" fill="#2b3340"/>`,
  // LED frown
  (a) => `<rect x="94" y="160" width="52" height="16" rx="4" fill="${DARKS}" stroke="${OUT}" stroke-width="2"/>` + [[102, 170], [110, 166], [120, 164], [130, 166], [138, 170]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${a}"/>`).join(''),
  // zigzag teeth grille
  () => `<rect x="96" y="158" width="48" height="20" rx="4" fill="${DARKS}" stroke="${OUT}" stroke-width="2"/><path d="M100 160 L106 170 L112 160 L118 170 L124 160 L130 170 L136 160 L140 170" fill="none" stroke="${BOLT}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

const CHEEK = [
  () => '',
  () => '',
  () => '',
  // cheek rivets
  () => rivet(72, 150) + rivet(168, 150),
  // cheek vents
  () => `<g fill="${OUT}"><rect x="66" y="140" width="16" height="3" rx="1"/><rect x="66" y="146" width="16" height="3" rx="1"/><rect x="158" y="140" width="16" height="3" rx="1"/><rect x="158" y="146" width="16" height="3" rx="1"/></g>`,
];

const ACCESSORY = [
  () => '',
  () => '',
  () => '',
  // collar bolts
  () => [96, 120, 144].map((x) => `<circle cx="${x}" cy="196" r="4" fill="${BOLT}"/>`).join(''),
  // side power LED
  () => `<rect x="52" y="150" width="10" height="14" rx="2" fill="${DARKS}" stroke="${OUT}" stroke-width="2"/><circle cx="57" cy="157" r="2.4" fill="#4dff88"/>`,
  // side ear cans
  () => `<rect x="40" y="120" width="12" height="26" rx="3" fill="${DARKS}" stroke="${OUT}" stroke-width="2"/><rect x="188" y="120" width="12" height="26" rx="3" fill="${DARKS}" stroke="${OUT}" stroke-width="2"/>`,
  // warning decal
  () => `<path d="M158 150 l10 18 h-20 Z" fill="#ffd21a" stroke="${OUT}" stroke-width="1.5" stroke-linejoin="round"/><rect x="157" y="158" width="2" height="6" fill="${OUT}"/><rect x="157" y="166" width="2" height="2" fill="${OUT}"/>`,
  // barcode label
  () => `<rect x="66" y="150" width="26" height="12" rx="1" fill="#e8edf2" stroke="${OUT}" stroke-width="1"/><g fill="${DARKS}"><rect x="69" y="152" width="1.5" height="8"/><rect x="72" y="152" width="1" height="8"/><rect x="75" y="152" width="2" height="8"/><rect x="79" y="152" width="1" height="8"/><rect x="82" y="152" width="2.5" height="8"/><rect x="86" y="152" width="1" height="8"/></g>`,
];

// Optional jaw / chin plate (uses the metal colour). Several empty so "none" is common.
const JAW = [
  () => '',
  () => '',
  () => '',
  // hinged jaw plate
  (metal) => `<rect x="92" y="180" width="56" height="18" rx="5" fill="${metal}" stroke="${OUT}" stroke-width="3"/><circle cx="92" cy="184" r="3" fill="${BOLT}"/><circle cx="148" cy="184" r="3" fill="${BOLT}"/>`,
  // trapezoid chin
  (metal) => `<path d="M98 182 H142 L134 200 H106 Z" fill="${metal}" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>`,
];

// Optional extra rivet clusters. Several empty so "none" is common.
const RIVETS = [
  () => '',
  () => '',
  () => '',
  // forehead bolts
  () => rivet(90, 74) + rivet(150, 74),
  // side seam bolts
  () => rivet(60, 112) + rivet(60, 140) + rivet(180, 112) + rivet(180, 140),
];

const CATS = { bg: BG, metal: METAL, accent: ACCENT, antenna: ANTENNA, panel: PANEL, rivets: RIVETS, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, jaw: JAW, cheek: CHEEK, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const metal = p('metal');
  const accent = p('accent');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    ears(metal),
    head(metal),
    p('panel')(accent),
    p('rivets')(),
    p('brows')(),
    p('eyes')(accent),
    p('nose')(),
    p('mouth')(accent),
    p('jaw')(metal),
    p('cheek')(),
    p('antenna')(accent),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
