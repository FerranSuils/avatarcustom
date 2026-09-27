/*!
 * "doctor" — seed-composed 2D avatar style. Medical doctors & surgeons:
 * surgical scrub caps, face masks, stethoscopes, white coats and scrubs.
 * Every part is authored on the shared template (viewBox 0 0 240 240, face at
 * cx=120) so any cap + mask + stethoscope + collar lines up. A scrub cap hides
 * the crown hair; a mask worn up covers (and suppresses) the nose and mouth.
 * Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('doctor');
const S = '#20303a';
const W = 4;
const STEEL = '#cdd6db';
const STEEL2 = '#a9b3b9';

// Diverse complexions.
const SKIN = ['#ffdbb4', '#f8d3b0', '#eab188', '#e8b98c', '#dca877', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21'];
// Tidy, natural hair tones (shown when no scrub cap).
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#caa14a', '#8a8f98', '#b0b0b0', '#e8e8e8', '#3a2a20'];
// Clinical backgrounds: teal, soft blue, mint, clean white-grey, lavender, pale green.
const BG = ['#e6f4f4', '#d9edf7', '#e0f7f1', '#eef2f4', '#efe7fb', '#e6f5e6', '#dbeef5', '#e8f6ef', '#eaf0f6', '#e2f0ee', '#f3ecfa', '#dff1f6'];

// Scrub / garment accent colors.
const SCRUB = ['#2e7fb8', '#2fa38a', '#1f9a9a', '#3f5b8c', '#7a3b52', '#5a6b7a'];
// Scrub-cap fabric colors.
const CAPCOL = ['#2e7fb8', '#3a9d7e', '#1f9a9a', '#6b6fae', '#7a3b52'];
// Surgical-mask fabric colors.
const MASKCOL = ['#7fb2d6', '#86c1a8', '#eef1f3', '#9fb0bd'];
// Stethoscope tubing colors.
const STCOL = ['#2b3a45', '#2e7fb8', '#3a9d7e', '#5a6b7a'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M105 192 h30 v24 h-30 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (col) =>
  `<path d="M26 240 C28 214 56 205 96 204 L112 220 Q120 224 128 220 L144 204 C184 205 212 214 214 240 Z" fill="${col}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

// Collar / garment. Accent color `c` styles the tie (coats) or the scrubs.
const COLLAR = [
  // white coat, shirt + tie
  (c) =>
    shoulders('#f4f6f7') +
    `<path d="M96 205 L120 234 L110 240 L90 240 C88 224 91 212 96 205 Z" fill="#e9eef1" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M144 205 L120 234 L130 240 L150 240 C152 224 149 212 144 205 Z" fill="#e9eef1" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M108 206 L120 228 L132 206 Z" fill="#ffffff" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>` +
    `<path d="M120 210 l-6 6 l6 24 l6 -24 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // white coat, open shirt collar (no tie)
  (c) =>
    shoulders('#f4f6f7') +
    `<path d="M96 205 L120 234 L110 240 L90 240 C88 224 91 212 96 205 Z" fill="#e9eef1" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M144 205 L120 234 L130 240 L150 240 C152 224 149 212 144 205 Z" fill="#e9eef1" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M110 206 L120 224 L130 206 Z" fill="#ffffff" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // scrubs V-neck
  (c) =>
    shoulders(c) +
    `<path d="M114 204 L120 216 L126 204" fill="none" stroke="#00000033" stroke-width="6" stroke-linejoin="round"/>` +
    `<path d="M108 204 L120 224 L132 204" fill="none" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`,
  // scrubs V-neck with chest pocket
  (c) =>
    shoulders(c) +
    `<path d="M108 204 L120 224 L132 204" fill="none" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<rect x="150" y="216" width="26" height="20" rx="2" fill="#00000018" stroke="${S}" stroke-width="2"/>`,
  // white coat over colored scrubs
  (c) =>
    shoulders('#f4f6f7') +
    `<path d="M106 205 L120 224 L134 205 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M96 205 L116 222 L108 240 L90 240 C88 224 91 212 96 205 Z" fill="#e9eef1" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M144 205 L124 222 L132 240 L150 240 C152 224 149 212 144 205 Z" fill="#e9eef1" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // scrubs round neck with drawstring
  (c) =>
    shoulders(c) +
    `<path d="M104 206 C104 218 112 224 120 224 C128 224 136 218 136 206" fill="none" stroke="${S}" stroke-width="3"/>` +
    `<path d="M116 216 l-4 12 M124 216 l4 12" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>`,
];

// Stethoscope draped over the collar, hung on the chest. `t` is tubing color.
const STETH = [
  () => '',
  () => '',
  // chestpiece low-right
  (t) =>
    `<g fill="none" stroke="${t}" stroke-width="5" stroke-linecap="round"><path d="M110 196 C102 212 100 226 104 236"/><path d="M130 196 C140 212 148 224 150 232"/></g>` +
    `<circle cx="110" cy="196" r="3.5" fill="${t}"/>` +
    `<circle cx="150" cy="234" r="9" fill="${STEEL}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="150" cy="234" r="4" fill="${STEEL2}"/>`,
  // chestpiece low-left
  (t) =>
    `<g fill="none" stroke="${t}" stroke-width="5" stroke-linecap="round"><path d="M130 196 C138 212 140 226 136 236"/><path d="M110 196 C100 212 92 224 90 232"/></g>` +
    `<circle cx="130" cy="196" r="3.5" fill="${t}"/>` +
    `<circle cx="90" cy="234" r="9" fill="${STEEL}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="90" cy="234" r="4" fill="${STEEL2}"/>`,
  // both tubes meet, chestpiece centered
  (t) =>
    `<g fill="none" stroke="${t}" stroke-width="5" stroke-linecap="round"><path d="M110 196 C104 214 112 224 120 226"/><path d="M130 196 C136 214 128 224 120 226"/><path d="M120 226 V232"/></g>` +
    `<circle cx="120" cy="234" r="8" fill="${STEEL}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="120" cy="234" r="3.5" fill="${STEEL2}"/>`,
  // symmetric drape, eartips up
  (t) =>
    `<g fill="none" stroke="${t}" stroke-width="5" stroke-linecap="round"><path d="M112 195 C104 210 102 224 106 236"/><path d="M128 195 C136 210 138 224 134 236"/></g>` +
    `<circle cx="112" cy="195" r="3.5" fill="${t}"/>` +
    `<circle cx="128" cy="195" r="3.5" fill="${t}"/>` +
    `<circle cx="106" cy="238" r="8" fill="${STEEL}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="106" cy="238" r="3.5" fill="${STEEL2}"/>`,
];

// Headwear. Indices 2..5 are scrub caps that hide the crown hair; index 6 is a
// head-mirror band worn on the forehead (hair still shows). `c` is cap fabric.
const HEADWEAR = [
  () => '',
  () => '',
  // tie-back scrub cap
  (c) =>
    `<path d="M52 102 C52 58 84 38 120 38 C156 38 188 58 188 102 C188 102 156 96 120 96 C84 96 52 102 52 102 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M186 96 l16 -5 l-5 12 l11 4 l-15 4 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M74 78 q10 6 20 2 M104 70 q10 6 20 2 M134 74 q9 5 16 2" stroke="${S}" stroke-width="1.5" fill="none" opacity="0.2"/>`,
  // puffy bouffant surgical cap
  (c) =>
    `<path d="M46 100 C40 50 86 30 120 30 C154 30 200 50 194 100 C194 100 170 92 120 92 C70 92 46 100 46 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<rect x="46" y="92" width="148" height="12" rx="6" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<g stroke="${S}" stroke-width="1.5" fill="none" opacity="0.25"><path d="M62 82 q6 8 12 0"/><path d="M86 76 q6 8 12 0"/><path d="M110 74 q6 8 12 0"/><path d="M134 76 q6 8 12 0"/><path d="M158 82 q6 8 12 0"/></g>`,
  // patterned (dotted) scrub cap
  () =>
    `<path d="M52 102 C52 58 84 38 120 38 C156 38 188 58 188 102 C188 102 156 96 120 96 C84 96 52 102 52 102 Z" fill="#2e7fb8" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<g fill="#eaf3fb"><circle cx="74" cy="70" r="3.5"/><circle cx="98" cy="58" r="3.5"/><circle cx="120" cy="52" r="3.5"/><circle cx="142" cy="58" r="3.5"/><circle cx="166" cy="70" r="3.5"/><circle cx="86" cy="84" r="3.5"/><circle cx="120" cy="78" r="3.5"/><circle cx="154" cy="84" r="3.5"/></g>`,
  // fitted skull cap with trailing ties
  (c) =>
    `<path d="M54 100 C54 58 84 40 120 40 C156 40 186 58 186 100 C160 92 80 92 54 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M120 40 L120 92" stroke="${S}" stroke-width="1.5" opacity="0.2"/>` +
    `<path d="M184 92 q16 6 20 18 M184 98 q14 8 14 20" stroke="${S}" stroke-width="3" fill="none" stroke-linecap="round"/>` +
    `<path d="M184 92 q12 4 16 12 l-6 3 q-6 -8 -12 -10 Z" fill="${c}" stroke="${S}" stroke-width="2"/>`,
  // head mirror on a forehead band (does not hide hair)
  () =>
    `<circle cx="120" cy="84" r="15" fill="#eef2f4" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="120" cy="84" r="8" fill="#9fb6c2"/>` +
    `<circle cx="120" cy="84" r="3" fill="#243b47"/>` +
    `<circle cx="116" cy="80" r="2.5" fill="#ffffff" opacity="0.8"/>` +
    `<rect x="54" y="90" width="132" height="12" rx="6" fill="#3a4048" stroke="${S}" stroke-width="3"/>`,
];
const HW_HIDES = [false, false, true, true, true, true, false];

// Tidy hair (shown when no scrub cap). `c` is hair color.
const HAIR = [
  () => '',
  // short crop
  (c) => `<path d="M52 116 C52 72 84 46 120 46 C156 46 188 72 188 116 C188 100 172 90 150 92 C150 78 90 78 90 92 C68 90 52 100 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // side-swept part
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // classic short waves
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // neat top bun
  (c) => `<circle cx="120" cy="34" r="14" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M54 116 C54 70 84 46 120 46 C156 46 186 70 186 116 C186 98 170 86 150 88 C150 72 90 72 90 88 C72 86 54 98 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // chin-length bob
  (c) => `<path d="M50 120 C50 68 84 42 120 42 C156 42 190 68 190 120 C190 150 184 168 178 180 L166 176 C172 150 170 108 150 92 C120 84 100 86 90 92 C70 108 68 150 74 176 L62 180 C56 168 50 150 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // low ponytail
  (c) => `<path d="M50 120 C50 70 84 44 120 44 C156 44 190 70 190 120 C190 96 172 84 150 88 C150 70 90 70 90 88 C68 84 50 96 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M186 112 C204 122 204 152 190 172 L176 152 C186 140 184 124 176 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 100 q12 -8 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// Kind, focused eyes.
const EYES = [
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="4.6" fill="${S}"/><circle cx="96" cy="123" r="1.8" fill="#fff"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="127" r="4.6" fill="${S}"/><circle cx="140" cy="123" r="1.8" fill="#fff"/>`,
  () => `<path d="M88 128 Q98 118 108 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 128 Q142 118 152 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<ellipse cx="98" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="4.5" fill="${S}"/>`,
  () => `<circle cx="98" cy="126" r="6" fill="${S}"/><circle cx="142" cy="126" r="6" fill="${S}"/><circle cx="95.5" cy="123.5" r="1.6" fill="#fff"/><circle cx="139.5" cy="123.5" r="1.6" fill="#fff"/>`,
  () => `<path d="M86 126 q12 -9 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><circle cx="98" cy="127" r="4" fill="${S}"/><path d="M130 126 q12 -9 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><circle cx="142" cy="127" r="4" fill="${S}"/>`,
  () => `<ellipse cx="98" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="101" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="145" cy="126" r="4.5" fill="${S}"/>`,
  () => `<circle cx="98" cy="126" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4" fill="${S}"/><path d="M89 132 q9 4 18 0" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/><circle cx="142" cy="126" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4" fill="${S}"/><path d="M133 132 q9 4 18 0" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
];

const GLASSES = [
  () => '',
  // round wire
  () => `<g fill="none" stroke="${S}" stroke-width="4"><circle cx="98" cy="126" r="16"/><circle cx="142" cy="126" r="16"/><path d="M114 126 h12"/><path d="M82 122 l-14 -4"/><path d="M158 122 l14 -4"/></g>`,
  // rectangular
  () => `<g fill="none" stroke="${S}" stroke-width="4"><rect x="80" y="113" width="34" height="26" rx="5"/><rect x="126" y="113" width="34" height="26" rx="5"/><path d="M114 126 h12"/><path d="M80 121 l-14 -3"/><path d="M160 121 l14 -3"/></g>`,
  // thin round
  () => `<g fill="none" stroke="${S}" stroke-width="3"><circle cx="98" cy="126" r="13"/><circle cx="142" cy="126" r="13"/><path d="M111 126 h18"/><path d="M85 124 l-16 -4"/><path d="M155 124 l16 -4"/></g>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="145" r="3" fill="${S}"/>`,
  () => `<path d="M113 144 q7 5 14 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

// Kind mouths (shown when no mask is worn up).
const MOUTH = [
  () => `<path d="M104 164 Q120 178 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M106 166 q14 8 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M108 166 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M106 164 Q120 174 134 164 Q120 170 106 164 Z" fill="#c96a6a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M104 163 Q120 176 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M110 168 q10 4 20 0" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
  () => `<path d="M108 165 q12 5 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="104" cy="164" r="1.6" fill="${S}"/><circle cx="136" cy="164" r="1.6" fill="${S}"/>`,
];

// Surgical mask. Indices 2..5 are worn up (they cover the nose + mouth, which
// are suppressed); index 6 is pulled down around the neck. `c` is fabric color.
const MASK = [
  () => '',
  () => '',
  // classic pleated mask, up
  (c) =>
    `<path d="M74 140 C92 135 148 135 166 140 C176 160 172 188 120 196 C68 188 64 160 74 140 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M74 140 C96 148 144 148 166 140" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/>` +
    `<path d="M70 152 h100 M68 164 h104 M70 176 h100" stroke="${S}" stroke-width="2" opacity="0.28"/>` +
    `<path d="M74 142 C58 140 54 152 62 158" fill="none" stroke="${S}" stroke-width="3"/>` +
    `<path d="M166 142 C182 140 186 152 178 158" fill="none" stroke="${S}" stroke-width="3"/>`,
  // moulded respirator cup, up
  (c) =>
    `<path d="M74 140 C92 135 148 135 166 140 C176 152 176 178 120 198 C64 178 64 152 74 140 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M120 135 V196" stroke="${S}" stroke-width="1.5" opacity="0.22"/>` +
    `<path d="M74 158 C100 150 140 150 166 158" fill="none" stroke="${S}" stroke-width="2" opacity="0.3"/>` +
    `<rect x="104" y="166" width="32" height="7" rx="3" fill="#00000018" stroke="${S}" stroke-width="1.5"/>` +
    `<path d="M74 142 C58 140 54 152 62 158" fill="none" stroke="${S}" stroke-width="3"/>` +
    `<path d="M166 142 C182 140 186 152 178 158" fill="none" stroke="${S}" stroke-width="3"/>`,
  // plain smooth mask, up
  (c) =>
    `<path d="M74 140 C92 135 148 135 166 140 C174 162 168 186 120 194 C72 186 66 162 74 140 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M74 142 C58 140 54 152 62 158" fill="none" stroke="${S}" stroke-width="3"/>` +
    `<path d="M166 142 C182 140 186 152 178 158" fill="none" stroke="${S}" stroke-width="3"/>`,
  // patterned mask, up
  () =>
    `<path d="M74 140 C92 135 148 135 166 140 C176 160 172 188 120 196 C68 188 64 160 74 140 Z" fill="#7fb2d6" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<g stroke="#ffffff" stroke-width="2" opacity="0.85" stroke-linecap="round">${[[92, 152], [120, 148], [148, 152], [104, 168], [136, 168], [120, 180]].map(([x, y]) => `<path d="M${x - 4} ${y} h8 M${x} ${y - 4} v8"/>`).join('')}</g>` +
    `<path d="M74 142 C58 140 54 152 62 158" fill="none" stroke="${S}" stroke-width="3"/>` +
    `<path d="M166 142 C182 140 186 152 178 158" fill="none" stroke="${S}" stroke-width="3"/>`,
  // pulled down around the neck (face shows)
  (c) =>
    `<path d="M96 196 C104 189 136 189 144 196 C150 210 147 221 120 224 C93 221 90 210 96 196 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M97 205 h46 M95 213 h50" stroke="${S}" stroke-width="1.5" opacity="0.3"/>` +
    `<path d="M100 197 C86 180 68 160 60 150" fill="none" stroke="${S}" stroke-width="2.5"/>` +
    `<path d="M140 197 C154 180 172 160 180 150" fill="none" stroke="${S}" stroke-width="2.5"/>`,
];
const MASK_COVERS = [false, false, true, true, true, true, false];

const ACCESSORY = [
  () => '',
  () => '',
  // surgical head lamp on a strap
  () =>
    `<path d="M96 96 h48" stroke="#2b3138" stroke-width="7" stroke-linecap="round"/>` +
    `<circle cx="120" cy="90" r="9" fill="#f2f5a0" stroke="${S}" stroke-width="2.5"/>` +
    `<circle cx="120" cy="90" r="4" fill="#ffffff"/>`,
  // clear face shield over the whole face
  () =>
    `<rect x="52" y="64" width="136" height="10" rx="5" fill="#cfd6db" stroke="${S}" stroke-width="3"/>` +
    `<path d="M56 74 L184 74 Q192 74 192 90 L192 176 Q192 196 120 204 Q48 196 48 176 L48 90 Q48 74 56 74 Z" fill="#bfe0ef" opacity="0.22" stroke="#8fb8cc" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M62 84 q-3 46 0 92" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.4"/>`,
  // clip-on name badge
  () =>
    `<rect x="60" y="212" width="28" height="18" rx="3" fill="#ffffff" stroke="${S}" stroke-width="2.5"/>` +
    `<rect x="63" y="215" width="8" height="8" rx="1.5" fill="#7fb2d6"/>` +
    `<path d="M74 216 h11 M74 220 h11 M63 226 h22" stroke="#9aa4ac" stroke-width="1.5" stroke-linecap="round"/>`,
  // pens in the breast pocket
  () =>
    `<rect x="150" y="212" width="4" height="18" rx="2" fill="#2e7fb8" stroke="${S}" stroke-width="1.5"/>` +
    `<rect x="158" y="212" width="4" height="18" rx="2" fill="#c0392b" stroke="${S}" stroke-width="1.5"/>`,
  // thermometer in the pocket
  () =>
    `<rect x="152" y="208" width="6" height="22" rx="3" fill="#eef2f4" stroke="${S}" stroke-width="1.5"/>` +
    `<circle cx="155" cy="210" r="3.5" fill="#e0533a" stroke="${S}" stroke-width="1.2"/>`,
];

const CATS = {
  bg: BG,
  skin: SKIN,
  hairColor: HAIRC,
  scrubColor: SCRUB,
  capColor: CAPCOL,
  maskColor: MASKCOL,
  stethColor: STCOL,
  collar: COLLAR,
  stethoscope: STETH,
  headwear: HEADWEAR,
  hair: HAIR,
  brows: BROWS,
  eyes: EYES,
  glasses: GLASSES,
  nose: NOSE,
  mouth: MOUTH,
  mask: MASK,
  accessory: ACCESSORY,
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
  const scrub = p('scrubColor');
  const capC = p('capColor');
  const maskC = p('maskColor');
  const stC = p('stethColor');
  const bg = normColor(options.backgroundColor) || p('bg');

  const hwi = idx(seed, 'headwear', HEADWEAR.length);
  const mki = idx(seed, 'mask', MASK.length);
  const hidesHair = HW_HIDES[hwi];
  const covers = MASK_COVERS[mki];

  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    p('collar')(scrub),
    p('stethoscope')(stC),
    ears(skin),
    head(skin),
    p('brows')(),
    p('eyes')(),
    p('glasses')(),
    covers ? '' : p('nose')(),
    covers ? '' : p('mouth')(),
    hidesHair ? '' : p('hair')(hairc),
    HEADWEAR[hwi](capC),
    MASK[mki](maskC),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
