/*!
 * "astronaut" — seed-composed 2D avatar style. Space-suited faces.
 * A helmet encircles the head; the face reads through a semi-transparent glass
 * visor. All parts authored on one template (viewBox 0 0 240 240, face at
 * cx=120) so every combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('astronaut');
const S = '#0d1b2a';
const W = 4;
const HELM = '#eef3f8';   // helmet shell
const GLASSD = '#12233b'; // visor interior (dark gap behind the face)

// ---- palettes ----
const BG = ['#0b1026', '#05070f', '#0d1b2a', '#1a1035', '#0a1a2f', '#201a3a', '#000814', '#12002e', '#031b2e', '#1b0a2a', '#081226', '#26123a', '#08122a', '#1a0e2e', '#04161a'];
const SKIN = ['#ffdbb4', '#f8d3b0', '#eab188', '#c68642', '#8d5524', '#5c3a21', '#fcece2', '#e8b98c', '#7a4a2b', '#d99a6c', '#a86b3c', '#f0c9a0'];
const SUIT = ['#eef2f7', '#e05a3d', '#d94f37', '#3a6ea5', '#2f9e6f', '#c9ccd4', '#e8b23a', '#b23a48', '#5a4e8c', '#dfe4ea', '#6a7fb0', '#7a3a5a', '#3aa89e'];
const TRIM = ['#c9d3dc', '#e8b23a', '#d94f37', '#3a6ea5', '#8a94a3', '#e0e6ed', '#5ad1e0', '#b6c2cd', '#f2a03a', '#ff6f61', '#9ad1e0', '#c0a0e0'];

// ---- fixed helpers (shared by every combination) ----
const face = (skin) =>
  `<ellipse cx="120" cy="132" rx="46" ry="52" fill="${skin}" stroke="${S}" stroke-width="3"/>`;
const visorFrame = (t) =>
  `<rect x="50" y="66" width="140" height="138" rx="58" fill="${t}" stroke="${S}" stroke-width="${W}"/>`;
const visorInside = () =>
  `<rect x="58" y="74" width="124" height="122" rx="50" fill="${GLASSD}" stroke="${S}" stroke-width="3"/>`;
const star = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`;

// Space backdrop overlay (drawn behind the astronaut). Dark/starry offered.
const STARS = [
  () => '',
  () => `<g opacity="0.85">${star(30, 40, 2)}${star(210, 54, 1.6)}${star(52, 20, 1.4)}${star(196, 26, 2)}${star(20, 120, 1.6)}${star(222, 150, 1.8)}${star(36, 210, 1.6)}${star(206, 206, 2)}</g>`,
  () => `<g opacity="0.9">${[[24, 30, 2], [48, 64, 1.4], [16, 96, 1.6], [30, 150, 1.4], [22, 200, 1.8], [210, 40, 1.6], [224, 88, 1.4], [200, 140, 2], [218, 190, 1.6], [120, 14, 1.6], [80, 14, 1.2], [160, 16, 1.4]].map(([x, y, r]) => star(x, y, r)).join('')}</g>`,
  () => `<g><circle cx="198" cy="42" r="16" fill="#c77dff" opacity="0.9"/><circle cx="192" cy="38" r="5" fill="#e0aaff" opacity="0.7"/><g opacity="0.85">${star(26, 44, 2)}${star(40, 150, 1.6)}${star(24, 200, 1.6)}${star(214, 150, 1.6)}${star(60, 20, 1.4)}</g></g>`,
  () => `<g><path d="M40 40 L70 58" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity="0.7"/><circle cx="70" cy="58" r="2.5" fill="#fff"/><g opacity="0.85">${star(200, 40, 2)}${star(214, 120, 1.6)}${star(26, 150, 1.6)}${star(210, 200, 1.8)}${star(28, 210, 1.4)}</g></g>`,
  () => `<g>${[[28, 50, '#8ecae6'], [206, 70, '#ffb3c1'], [50, 190, '#ffd6a5'], [200, 200, '#caffbf'], [120, 20, '#bdb2ff']].map(([x, y, c]) => `<path d="M${x} ${y - 5} V${y + 5} M${x - 5} ${y} H${x + 5}" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`).join('')}${star(40, 110, 1.6)}${star(210, 140, 1.6)}${star(24, 150, 1.4)}</g>`,
  () => `<g><circle cx="196" cy="46" r="17" fill="#f4a259"/><ellipse cx="196" cy="46" rx="27" ry="8" fill="none" stroke="#e9c46a" stroke-width="3" transform="rotate(-18 196 46)"/><g opacity="0.85">${star(30, 60, 1.8)}${star(48, 150, 1.6)}${star(26, 200, 1.6)}${star(150, 24, 1.4)}</g></g>`,
  () => `<g><g fill="#7b2cbf" opacity="0.32"><circle cx="54" cy="70" r="28"/><circle cx="86" cy="86" r="22"/><circle cx="40" cy="98" r="18"/></g><g opacity="0.9">${star(120, 30, 1.8)}${star(210, 60, 1.6)}${star(196, 150, 1.8)}${star(30, 190, 1.6)}${star(220, 200, 1.6)}</g></g>`,
];

// Helmet shell — always encircles the head. Takes the trim/accent colour.
const HELMET = [
  (t) => `<ellipse cx="120" cy="120" rx="93" ry="94" fill="${HELM}" stroke="${S}" stroke-width="${W}"/><path d="M58 74 Q120 48 182 74" fill="none" stroke="${t}" stroke-width="6" stroke-linecap="round"/>`,
  (t) => `<ellipse cx="120" cy="120" rx="93" ry="94" fill="${HELM}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 C110 42 110 56 120 64 C130 56 130 42 120 30 Z" fill="${t}" stroke="${S}" stroke-width="${W}"/>`,
  (t) => `<rect x="30" y="34" width="180" height="180" rx="72" fill="${HELM}" stroke="${S}" stroke-width="${W}"/><path d="M58 72 Q120 50 182 72" fill="none" stroke="${t}" stroke-width="6" stroke-linecap="round"/>`,
  (t) => `<ellipse cx="120" cy="120" rx="93" ry="94" fill="${HELM}" stroke="${S}" stroke-width="${W}"/><path d="M50 100 Q44 122 50 150" fill="none" stroke="${t}" stroke-width="5" stroke-linecap="round"/><path d="M190 100 Q196 122 190 150" fill="none" stroke="${t}" stroke-width="5" stroke-linecap="round"/>`,
  (t) => `<ellipse cx="120" cy="120" rx="93" ry="94" fill="${HELM}" stroke="${S}" stroke-width="${W}"/><path d="M46 90 Q120 74 194 90" fill="none" stroke="${t}" stroke-width="5" stroke-linecap="round"/><circle cx="72" cy="58" r="3.5" fill="${t}"/><circle cx="168" cy="58" r="3.5" fill="${t}"/>`,
  (t) => `<ellipse cx="120" cy="120" rx="93" ry="94" fill="${HELM}" stroke="${S}" stroke-width="${W}"/><path d="M58 74 Q120 48 182 74" fill="none" stroke="${t}" stroke-width="6" stroke-linecap="round"/><path d="M120 26 V62" stroke="${t}" stroke-width="5" stroke-linecap="round"/>`,
  (t) => `<ellipse cx="120" cy="120" rx="93" ry="94" fill="${HELM}" stroke="${S}" stroke-width="${W}"/><path d="M104 32 L120 14 L136 32 Z" fill="${t}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M58 74 Q120 50 182 74" fill="none" stroke="${t}" stroke-width="5" stroke-linecap="round"/>`,
  (t) => `<ellipse cx="120" cy="120" rx="93" ry="94" fill="${HELM}" stroke="${S}" stroke-width="${W}"/><path d="M46 108 Q120 92 194 108" fill="none" stroke="${t}" stroke-width="5" stroke-linecap="round"/><path d="M46 96 Q120 80 194 96" fill="none" stroke="${t}" stroke-width="3" stroke-linecap="round"/>`,
  (t) => `<rect x="30" y="34" width="180" height="180" rx="72" fill="${HELM}" stroke="${S}" stroke-width="${W}"/><path d="M40 120 h26 M174 120 h26" stroke="${t}" stroke-width="5" stroke-linecap="round"/><path d="M120 26 V60" stroke="${t}" stroke-width="5" stroke-linecap="round"/><circle cx="120" cy="60" r="4" fill="${t}"/>`,
  (t) => `<ellipse cx="120" cy="120" rx="93" ry="94" fill="${HELM}" stroke="${S}" stroke-width="${W}"/><path d="M60 72 Q120 46 180 72" fill="none" stroke="${t}" stroke-width="6" stroke-linecap="round"/><circle cx="60" cy="150" r="5" fill="${t}"/><circle cx="180" cy="150" r="5" fill="${t}"/>`,
  (t) => `<ellipse cx="120" cy="120" rx="93" ry="94" fill="${HELM}" stroke="${S}" stroke-width="${W}"/><path d="M120 28 C104 40 104 58 120 66 C136 58 136 40 120 28 Z" fill="${t}" stroke="${S}" stroke-width="3"/><path d="M50 108 Q46 122 50 140 M190 108 Q194 122 190 140" fill="none" stroke="${t}" stroke-width="4" stroke-linecap="round"/>`,
];

// Suit collar / shoulders at the bottom (behind the helmet). Takes suit colour.
const SHOULDERS = 'M18 240 L18 230 C18 206 54 190 120 190 C186 190 222 206 222 230 L222 240 Z';
const COLLAR = [
  (c) => `<path d="${SHOULDERS}" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  (c) => `<path d="${SHOULDERS}" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 216 V240" stroke="${S}" stroke-width="3"/>`,
  (c) => `<path d="${SHOULDERS}" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="60" cy="220" r="6" fill="#cfd6de" stroke="${S}" stroke-width="2"/><circle cx="180" cy="220" r="6" fill="#cfd6de" stroke="${S}" stroke-width="2"/>`,
  (c) => `<path d="${SHOULDERS}" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="102" y="216" width="36" height="22" rx="4" fill="#cfd6de" stroke="${S}" stroke-width="3"/><circle cx="112" cy="227" r="3" fill="#e05a3d"/><circle cx="128" cy="227" r="3" fill="#2f9e6f"/>`,
  (c) => `<path d="${SHOULDERS}" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M40 216 h50" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M150 216 h50" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  (c) => `<path d="${SHOULDERS}" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M64 214 Q120 232 176 214" fill="none" stroke="${S}" stroke-width="3"/><path d="M120 210 V240" stroke="${S}" stroke-width="2" opacity="0.5"/>`,
  (c) => `<path d="${SHOULDERS}" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="#cfd6de" stroke="${S}" stroke-width="2"><rect x="44" y="212" width="16" height="12" rx="2"/><rect x="180" y="212" width="16" height="12" rx="2"/></g>`,
  (c) => `<path d="${SHOULDERS}" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M96 200 q24 14 48 0" fill="none" stroke="#cfd6de" stroke-width="5" stroke-linecap="round"/>`,
  (c) => `<path d="${SHOULDERS}" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="222" r="9" fill="#cfd6de" stroke="${S}" stroke-width="2"/><circle cx="120" cy="222" r="3" fill="${S}"/>`,
];

// Side comm-pods on the helmet (optional). Takes trim colour.
const EARPODS = [
  () => '',
  (t) => `<circle cx="36" cy="128" r="14" fill="${t}" stroke="${S}" stroke-width="${W}"/><circle cx="204" cy="128" r="14" fill="${t}" stroke="${S}" stroke-width="${W}"/><circle cx="36" cy="128" r="5" fill="${S}"/><circle cx="204" cy="128" r="5" fill="${S}"/>`,
  (t) => `<rect x="22" y="112" width="24" height="34" rx="6" fill="${t}" stroke="${S}" stroke-width="${W}"/><rect x="194" y="112" width="24" height="34" rx="6" fill="${t}" stroke="${S}" stroke-width="${W}"/>`,
  (t) => `<rect x="194" y="110" width="26" height="40" rx="6" fill="${t}" stroke="${S}" stroke-width="${W}"/><circle cx="207" cy="122" r="3" fill="#39e639"/><circle cx="207" cy="134" r="3" fill="#ff3b3b"/>`,
  (t) => `<circle cx="34" cy="128" r="16" fill="${HELM}" stroke="${S}" stroke-width="${W}"/><circle cx="34" cy="128" r="8" fill="${t}"/><circle cx="206" cy="128" r="16" fill="${HELM}" stroke="${S}" stroke-width="${W}"/><circle cx="206" cy="128" r="8" fill="${t}"/>`,
  (t) => `<g stroke="${S}" stroke-width="${W}"><rect x="20" y="110" width="20" height="38" rx="6" fill="${t}"/><rect x="200" y="110" width="20" height="38" rx="6" fill="${t}"/></g><g stroke="${S}" stroke-width="2"><path d="M26 120 h8 M26 130 h8 M26 140 h8 M206 120 h8 M206 130 h8 M206 140 h8"/></g>`,
  (t) => `<circle cx="36" cy="126" r="13" fill="${t}" stroke="${S}" stroke-width="${W}"/><path d="M36 113 V102" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="36" cy="100" r="3" fill="${t}"/><circle cx="204" cy="126" r="13" fill="${t}" stroke="${S}" stroke-width="${W}"/><path d="M204 113 V102" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="204" cy="100" r="3" fill="${t}"/>`,
];

// Antenna on top of the helmet (optional). Takes trim colour.
const ANTENNA = [
  () => '',
  (t) => `<path d="M172 58 L192 30" stroke="${t}" stroke-width="4" stroke-linecap="round"/><circle cx="193" cy="27" r="6" fill="${t}" stroke="${S}" stroke-width="2"/>`,
  (t) => `<path d="M120 28 V10" stroke="${t}" stroke-width="4" stroke-linecap="round"/><circle cx="120" cy="7" r="5" fill="${t}" stroke="${S}" stroke-width="2"/>`,
  (t) => `<path d="M172 58 L188 32" stroke="${t}" stroke-width="4" stroke-linecap="round"/><circle cx="189" cy="29" r="5" fill="${t}" stroke="${S}" stroke-width="2"/><path d="M68 58 L52 32" stroke="${t}" stroke-width="4" stroke-linecap="round"/><circle cx="51" cy="29" r="5" fill="${t}" stroke="${S}" stroke-width="2"/>`,
  (t) => `<path d="M172 56 L192 30" stroke="${t}" stroke-width="4" stroke-linecap="round"/><circle cx="193" cy="27" r="4" fill="${t}"/><path d="M198 22 q8 -4 6 -12" fill="none" stroke="${t}" stroke-width="2.5"/><path d="M200 30 q12 -4 10 -18" fill="none" stroke="${t}" stroke-width="2.5"/>`,
  (t) => `<path d="M68 58 L48 30" stroke="${t}" stroke-width="4" stroke-linecap="round"/><circle cx="47" cy="27" r="6" fill="${t}" stroke="${S}" stroke-width="2"/>`,
  (t) => `<path d="M100 32 V12 M120 30 V8 M140 32 V12" stroke="${t}" stroke-width="3" stroke-linecap="round"/><circle cx="100" cy="12" r="3" fill="${t}"/><circle cx="120" cy="8" r="3" fill="${t}"/><circle cx="140" cy="12" r="3" fill="${t}"/>`,
  (t) => `<path d="M172 56 Q196 44 190 20" fill="none" stroke="${t}" stroke-width="4" stroke-linecap="round"/><circle cx="190" cy="18" r="5" fill="${t}" stroke="${S}" stroke-width="2"/>`,
  (t) => `<path d="M120 28 V6" stroke="${t}" stroke-width="4" stroke-linecap="round"/><path d="M120 6 L138 12 L120 18 Z" fill="${t}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
];

// ---- face parts (read clearly inside the visor) ----
const BROWS = [
  () => '',
  () => `<path d="M88 110 q10 -6 20 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 109 q10 -5 20 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M88 110 h20" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 110 h20" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M88 106 q10 -8 20 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 105 q10 -7 20 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M88 104 q10 4 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 104 q10 4 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M90 108 l18 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 104 l18 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M88 108 h20" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M132 108 h20" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

const EYES = [
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  () => `<circle cx="98" cy="126" r="5" fill="${S}"/><circle cx="142" cy="126" r="5" fill="${S}"/>`,
  () => `<path d="M88 127 Q98 118 108 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 127 Q142 118 152 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<ellipse cx="98" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="100" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="144" cy="126" r="4.5" fill="${S}"/>`,
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="6" fill="#5aa9e6"/><circle cx="98" cy="126" r="3" fill="${S}"/><circle cx="95" cy="123" r="1.6" fill="#fff"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="6" fill="#5aa9e6"/><circle cx="142" cy="126" r="3" fill="${S}"/><circle cx="139" cy="123" r="1.6" fill="#fff"/>`,
  () => `<path d="M88 124 q10 6 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 124 q10 6 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="7" fill="#3a2a1a"/><circle cx="98" cy="127" r="3.5" fill="${S}"/><circle cx="94" cy="123" r="2" fill="#fff"/><circle cx="101" cy="130" r="1.2" fill="#fff"/><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="7" fill="#3a2a1a"/><circle cx="142" cy="127" r="3.5" fill="${S}"/><circle cx="138" cy="123" r="2" fill="#fff"/><circle cx="145" cy="130" r="1.2" fill="#fff"/>`,
  () => `<path d="M88 128 h20 M132 128 h20" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="124" r="3" fill="${S}"/><circle cx="142" cy="124" r="3" fill="${S}"/>`,
  () => `<circle cx="98" cy="123" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="120" r="4.5" fill="${S}"/><circle cx="142" cy="123" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="120" r="4.5" fill="${S}"/>`,
  () => `<path d="M89 122 q9 8 19 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M133 122 q9 8 19 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 134 q-5 10 -2 14 q2 2 4 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="2.6" fill="${S}"/>`,
  () => `<path d="M116 146 l4 4 l4 -4" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  () => `<path d="M120 136 v8" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="120" cy="148" r="2" fill="${S}"/>`,
];

const MOUTH = [
  () => `<path d="M106 162 Q120 176 134 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M108 166 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<ellipse cx="120" cy="166" rx="7" ry="8" fill="#b0324a" stroke="${S}" stroke-width="3"/>`,
  () => `<path d="M108 164 Q120 172 132 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M108 168 Q120 158 132 168" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<ellipse cx="120" cy="166" rx="9" ry="10" fill="#5a1020" stroke="${S}" stroke-width="3"/>`,
  () => `<path d="M104 160 Q120 174 136 160 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M104 160 H136" stroke="${S}" stroke-width="3"/>`,
  () => `<path d="M106 164 q7 4 14 0 q7 -4 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M108 162 q12 10 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M116 170 q4 7 8 0 Z" fill="#c65b73" stroke="${S}" stroke-width="2"/>`,
];

// Semi-transparent visor glass tint (face always reads through it).
const VISOR = [
  () => `<rect x="58" y="74" width="124" height="122" rx="50" fill="#bcd6f0" opacity="0.10"/>`,
  () => `<rect x="58" y="74" width="124" height="122" rx="50" fill="#4a90d9" opacity="0.18"/>`,
  () => `<rect x="58" y="74" width="124" height="122" rx="50" fill="#e8b23a" opacity="0.20"/>`,
  () => `<rect x="58" y="74" width="124" height="122" rx="50" fill="#3fae7a" opacity="0.18"/>`,
  () => `<rect x="58" y="74" width="124" height="122" rx="50" fill="#e07a3a" opacity="0.18"/>`,
  () => `<rect x="58" y="74" width="124" height="122" rx="50" fill="#8a6ad0" opacity="0.18"/>`,
  () => `<rect x="58" y="74" width="124" height="122" rx="50" fill="#d94f37" opacity="0.16"/>`,
  () => `<rect x="58" y="74" width="124" height="122" rx="50" fill="#5ad1e0" opacity="0.16"/>`,
  () => `<rect x="58" y="74" width="124" height="122" rx="50" fill="#c9d3dc" opacity="0.14"/>`,
];

// Visor reflection / glare (optional).
const REFLECTION = [
  () => '',
  () => `<path d="M74 84 L92 80 L78 138 L62 142 Z" fill="#ffffff" opacity="0.16"/>`,
  () => `<path d="M74 84 L86 82 L74 132 L64 134 Z" fill="#ffffff" opacity="0.16"/><path d="M96 82 L102 81 L92 120 L86 121 Z" fill="#ffffff" opacity="0.12"/>`,
  () => `<path d="M70 100 Q92 80 122 80" fill="none" stroke="#ffffff" stroke-width="6" opacity="0.16" stroke-linecap="round"/>`,
  () => `<path d="M70 90 L84 88 L70 110 L58 112 Z" fill="#ffffff" opacity="0.16"/><path d="M150 150 l10 -2 -6 20 -8 2 Z" fill="#ffffff" opacity="0.10"/>`,
  () => `<path d="M120 80 v120 M62 134 h116" stroke="#ffffff" stroke-width="3" opacity="0.10" stroke-linecap="round"/>`,
];

// Flag / mission patch on a shoulder (optional).
const PATCH = [
  () => '',
  () => `<g stroke="${S}" stroke-width="2"><rect x="30" y="206" width="28" height="20" rx="2" fill="#2b3a67"/><rect x="30" y="206" width="28" height="10" rx="2" fill="#c0392b"/><circle cx="44" cy="216" r="3" fill="#f4d03f"/></g>`,
  () => `<g stroke="${S}" stroke-width="2"><circle cx="186" cy="216" r="12" fill="#3a6ea5"/><path d="M186 208 L189 214 L195 216 L189 218 L186 224 L183 218 L177 216 L183 214 Z" fill="#f4d03f"/></g>`,
  () => `<g stroke="${S}" stroke-width="2"><rect x="96" y="200" width="48" height="12" rx="3" fill="#eef2f7"/><path d="M104 206 h32" stroke="${S}" stroke-width="2"/></g>`,
  () => `<g stroke="${S}" stroke-width="2"><rect x="150" y="204" width="40" height="14" rx="3" fill="#eef2f7"/><path d="M156 211 h28" stroke="${S}" stroke-width="1.5" opacity="0.5"/><path d="M156 214 h20" stroke="${S}" stroke-width="1.5" opacity="0.4"/></g>`,
  () => `<g stroke="${S}" stroke-width="2"><circle cx="54" cy="216" r="11" fill="#e05a3d"/><path d="M54 208 L57 214 L63 214 L58 218 L60 224 L54 220 L48 224 L50 218 L45 214 L51 214 Z" fill="#ffd400"/></g>`,
];

// Helmet headlamp mounted on the front dome (optional). Takes trim colour.
const LAMP = [
  () => '',
  () => '',
  (t) => `<g stroke="${S}" stroke-width="3"><rect x="106" y="48" width="28" height="16" rx="4" fill="${t}"/><ellipse cx="120" cy="56" rx="7" ry="4.5" fill="#fff8d6"/></g>`,
  (t) => `<circle cx="120" cy="54" r="10" fill="${t}" stroke="${S}" stroke-width="3"/><circle cx="120" cy="54" r="4.5" fill="#fff8d6"/><path d="M120 44 V54" stroke="${S}" stroke-width="2"/>`,
  (t) => `<g stroke="${S}" stroke-width="3" fill="${t}"><rect x="86" y="52" width="16" height="12" rx="3"/><rect x="138" y="52" width="16" height="12" rx="3"/></g><circle cx="94" cy="58" r="3" fill="#fff8d6"/><circle cx="146" cy="58" r="3" fill="#fff8d6"/>`,
];

// Heads-up display etched on the visor glass (optional). Takes trim colour.
const HUD = [
  () => '',
  () => '',
  (t) => `<g fill="none" stroke="${t}" stroke-width="1.5" opacity="0.5"><path d="M64 84 h14 v10 M176 84 h-14 v10"/><path d="M64 186 h14 v-10 M176 186 h-14 v-10"/></g>`,
  (t) => `<g fill="none" stroke="${t}" stroke-width="1.5" opacity="0.5"><circle cx="120" cy="132" r="20"/><path d="M120 108 v8 M120 148 v8 M96 132 h8 M144 132 h-8"/></g>`,
  (t) => `<g stroke="${t}" stroke-width="1.5" opacity="0.55"><path d="M66 96 h20 M66 104 h12 M66 112 h16"/></g>`,
];

const CATS = { bg: BG, stars: STARS, skin: SKIN, suit: SUIT, trim: TRIM, helmet: HELMET, lamp: LAMP, collar: COLLAR, earpods: EARPODS, antenna: ANTENNA, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, visor: VISOR, hud: HUD, reflection: REFLECTION, patch: PATCH };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const suit = p('suit');
  const trim = p('trim');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('stars')(),
    p('collar')(suit),
    p('helmet')(trim),
    p('lamp')(trim),
    p('earpods')(trim),
    p('antenna')(trim),
    visorFrame(trim),
    visorInside(),
    face(skin),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('visor')(),
    p('hud')(trim),
    p('reflection')(),
    p('patch')(),
  ];
  return svgDoc(options.size, layers);
}
