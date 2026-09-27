/*!
 * "superhero" — seed-composed 2D avatar style. Bold comic-book heroes with
 * domino masks, cowls/helmets and bright primary costumes. All parts authored
 * on one template (viewBox 0 0 240 240, face at cx=120) so every combination
 * fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('superhero');
const S = '#1a1a2e';
const W = 5;

const SKIN = ['#ffdbb4', '#f8d3b0', '#eab188', '#c68642', '#8d5524', '#5c3a21', '#fcece2', '#e8b98c', '#7a4a2b', '#a9d6c4', '#d99a6c', '#c98fd6', '#8fd6c9'];
const HAIRC = ['#1a1a1a', '#3b2415', '#7a4a24', '#c9962f', '#e8c66a', '#b3341f', '#1e5fd0', '#0f8a6a', '#e8e8e8', '#8e44ad', '#d64c8f', '#5a3a8c', '#2fa8a0', '#ff8fce'];
const BG = ['#ffe14d', '#ff6b6b', '#4da3ff', '#57e39a', '#b39dff', '#ff9f43', '#4ecdc4', '#ff7aa8', '#ffd93d', '#5fa8ff', '#7ee081', '#f6f2e7', '#ff5252', '#ffb3c1', '#a0e7e5', '#c3aed6'];
const MASKC = ['#e11d2a', '#1e40af', '#111827', '#0a7d33', '#f59e0b', '#6d28d9', '#0e7490', '#be123c', '#c2410c', '#00897b', '#4527a0', '#37474f'];
const ACCENT = ['#ffd400', '#e11d2a', '#1e63d0', '#00a86b', '#ff7a00', '#ffffff', '#9b1c31', '#00c2d1', '#ff2e63', '#08d9d6', '#f9ed69'];

const ears = (skin) =>
  `<ellipse cx="54" cy="134" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="186" cy="134" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C162 44 186 70 188 112 L186 148 C184 174 158 208 120 208 C82 208 56 174 54 148 L52 112 C54 70 78 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Suit collar / shoulders — sits behind the head so it peeks out below the chin.
const COLLAR = [
  () => '',
  () => '',
  (c) => `<path d="M58 240 L58 210 C82 232 100 236 120 236 C140 236 158 232 182 210 L182 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  (c) => `<path d="M64 240 L66 206 C66 206 92 220 120 220 C148 220 174 206 174 206 L176 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M96 210 L96 240 M144 210 L144 240" stroke="${S}" stroke-width="3"/>`,
  (c) => `<path d="M40 240 L48 208 C48 208 84 224 120 224 C156 224 192 208 192 208 L200 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  (c) => `<path d="M52 240 L52 212 C80 236 100 240 120 240 C140 240 160 236 188 212 L188 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 214 V240" stroke="${S}" stroke-width="3"/><circle cx="120" cy="226" r="4" fill="${S}"/>`,
  (c) => `<path d="M46 240 L54 210 C54 210 90 226 120 226 C150 226 186 210 186 210 L194 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M78 214 L92 240 M162 214 L148 240" stroke="${S}" stroke-width="3"/>`,
  (c) => `<path d="M58 240 L58 210 C82 232 100 236 120 236 C140 236 158 232 182 210 L182 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M92 220 L120 244 L148 220" fill="#ffffff" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

// Cowl / helmet — hides the hair and stands in for the domino mask.
const COWL = [
  () => '',
  () => '',
  () => '',
  (c) => `<path fill-rule="evenodd" d="M120 40 C164 40 190 68 192 112 L190 150 C188 176 158 210 120 212 C82 210 52 176 50 150 L48 112 C50 68 76 40 120 40 Z M120 96 C144 96 158 116 158 146 C158 182 140 208 120 208 C100 208 82 182 82 146 C82 116 96 96 120 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  (c) => `<path fill-rule="evenodd" d="M120 40 C164 40 190 68 192 112 L190 150 C188 176 158 210 120 212 C82 210 52 176 50 150 L48 112 C50 68 76 40 120 40 Z M120 96 C144 96 158 116 158 146 C158 182 140 208 120 208 C100 208 82 182 82 146 C82 116 96 96 120 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M74 54 L82 22 L100 60 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M166 54 L158 22 L140 60 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  (c) => `<path d="M52 108 C52 62 82 38 120 38 C158 38 188 62 188 108 C188 108 156 92 120 92 C84 92 52 108 52 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 C130 34 132 58 120 68 C118 54 118 44 120 30 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  (c) => `<path d="M52 110 C52 62 82 36 120 36 C158 36 188 62 188 110 C188 110 156 94 120 94 C84 94 52 110 52 110 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M50 108 L38 128 L58 124 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M190 108 L202 128 L182 124 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  (c) => `<path fill-rule="evenodd" d="M120 40 C164 40 190 68 192 112 L190 150 C188 176 158 210 120 212 C82 210 52 176 50 150 L48 112 C50 68 76 40 120 40 Z M120 96 C144 96 158 116 158 146 C158 182 140 208 120 208 C100 208 82 182 82 146 C82 116 96 96 120 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 44 C110 30 116 16 120 8 C124 16 130 30 120 44 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  (c) => `<path fill-rule="evenodd" d="M120 40 C164 40 190 68 192 112 L190 150 C188 176 158 210 120 212 C82 210 52 176 50 150 L48 112 C50 68 76 40 120 40 Z M120 96 C144 96 158 116 158 146 C158 182 140 208 120 208 C100 208 82 182 82 146 C82 116 96 96 120 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M50 120 L28 108 L44 132 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M190 120 L212 108 L196 132 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  (c) => `<path fill-rule="evenodd" d="M120 40 C164 40 190 68 192 112 L190 150 C188 176 158 210 120 212 C82 210 52 176 50 150 L48 112 C50 68 76 40 120 40 Z M120 96 C144 96 158 116 158 146 C158 182 140 208 120 208 C100 208 82 182 82 146 C82 116 96 96 120 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="66" cy="60" r="6" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="174" cy="60" r="6" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  (c) => `<path fill-rule="evenodd" d="M120 40 C164 40 190 68 192 112 L190 150 C188 176 158 210 120 212 C82 210 52 176 50 150 L48 112 C50 68 76 40 120 40 Z M120 96 C144 96 158 116 158 146 C158 176 144 200 120 200 C96 200 82 176 82 146 C82 116 96 96 120 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M84 188 Q120 210 156 188" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

const HAIR = [
  () => '',
  // swept back with widow's peak
  (c) => `<path d="M54 116 C54 68 84 44 120 44 C156 44 186 68 186 116 C186 96 168 82 150 86 C150 66 128 60 120 78 C112 60 90 66 90 86 C72 82 54 96 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // bold spikes
  (c) => `<path d="M52 118 L62 66 L82 100 L92 54 L112 96 L120 48 L128 96 L148 54 L158 100 L178 66 L188 118 C188 84 158 44 120 44 C82 44 52 84 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // pompadour / quiff
  (c) => `<path d="M58 114 C56 72 86 44 120 44 C158 44 188 64 188 104 C188 118 176 124 166 120 C176 104 168 86 148 84 C150 68 96 64 88 88 C74 88 62 98 58 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // flat top / high-and-tight
  (c) => `<path d="M56 116 C56 74 84 48 120 48 C156 48 184 74 184 116 C184 100 172 92 150 92 C150 82 90 82 90 92 C68 92 56 100 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // slick side part
  (c) => `<path d="M54 116 C54 68 84 44 120 44 C156 44 186 68 186 116 C186 94 166 82 146 86 C150 70 108 60 96 74 C90 66 74 72 70 92 C62 96 56 104 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long flowing hero locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M50 120 C50 68 84 42 120 42 C156 42 190 68 190 120 C190 98 172 82 150 86 C150 66 90 66 90 86 C68 82 50 98 50 120 Z"/><path d="M52 110 C44 152 48 182 56 200 C64 190 66 174 68 156 C60 140 56 124 58 112 Z"/><path d="M188 110 C196 152 192 182 184 200 C176 190 174 174 172 156 C180 140 184 124 182 112 Z"/></g>`,
  // curly / afro
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="74" cy="80" r="24"/><circle cx="106" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="168" cy="82" r="22"/><path d="M56 108 C56 74 84 50 120 50 C156 50 184 74 184 108 C184 92 168 84 150 86 C150 72 90 72 90 86 C72 84 56 92 56 108 Z"/></g>`,
  // top knot / samurai bun
  (c) => `<path d="M54 116 C54 70 84 46 120 46 C156 46 186 70 186 116 C186 96 168 84 150 88 C150 68 90 68 90 88 C72 84 54 96 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="40" r="12" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // undercut with swoop
  (c) => `<path d="M56 118 C54 74 86 44 122 46 C158 48 186 72 184 112 C176 98 164 92 150 94 C152 74 108 66 92 82 C80 82 62 96 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // mohawk crest
  (c) => `<path d="M100 50 C96 30 144 30 140 50 C150 60 152 90 150 112 C146 96 134 90 120 90 C106 90 94 96 90 112 C88 90 90 60 100 50 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// Domino / eye masks — colored frame plus white comic eye lenses so every eye
// style reads over any mask color. Suppressed when a cowl/helmet is worn.
const MASK = [
  () => '',
  () => '',
  (c) => `<path d="M120 118 C112 108 96 106 84 110 C72 114 70 126 76 134 C84 143 100 143 108 137 C114 132 118 126 120 122 C122 126 126 132 132 137 C140 143 156 143 164 134 C170 126 168 114 156 110 C142 106 128 108 120 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><ellipse cx="98" cy="126" rx="11" ry="8" fill="#fff"/><ellipse cx="142" cy="126" rx="11" ry="8" fill="#fff"/>`,
  (c) => `<path d="M120 116 C110 106 88 104 72 110 C58 116 58 130 66 138 C78 148 100 146 108 138 C114 132 118 126 120 122 C122 126 126 132 132 138 C140 146 162 148 174 138 C182 130 182 116 168 110 C152 104 130 106 120 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><ellipse cx="98" cy="126" rx="11" ry="8" fill="#fff"/><ellipse cx="142" cy="126" rx="11" ry="8" fill="#fff"/>`,
  (c) => `<path d="M120 120 C114 112 98 108 84 112 C72 116 72 128 80 134 C90 141 104 138 110 132 L120 124 L130 132 C136 138 150 141 160 134 C168 128 168 116 156 112 C142 108 126 112 120 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><ellipse cx="98" cy="126" rx="11" ry="8" fill="#fff"/><ellipse cx="142" cy="126" rx="11" ry="8" fill="#fff"/>`,
  (c) => `<path d="M70 118 C70 118 94 112 120 112 C146 112 170 118 170 118 L170 134 C170 134 146 140 120 140 C94 140 70 134 70 134 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><ellipse cx="98" cy="126" rx="10" ry="7" fill="#fff"/><ellipse cx="142" cy="126" rx="10" ry="7" fill="#fff"/>`,
  (c) => `<path d="M120 118 C112 108 94 106 82 112 L70 106 L76 118 C70 126 74 136 84 138 C96 141 106 137 112 131 C116 127 118 123 120 120 C122 123 124 127 128 131 C134 137 144 141 156 138 C166 136 170 126 164 118 L170 106 L158 112 C146 106 128 108 120 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><ellipse cx="98" cy="126" rx="11" ry="8" fill="#fff"/><ellipse cx="142" cy="126" rx="11" ry="8" fill="#fff"/>`,
  // wraparound visor band
  (c) => `<path d="M64 116 Q120 104 176 116 L176 132 Q120 144 64 132 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><ellipse cx="98" cy="126" rx="10" ry="7" fill="#fff"/><ellipse cx="142" cy="126" rx="10" ry="7" fill="#fff"/>`,
  // winged cat-eye domino
  (c) => `<path d="M120 118 C110 110 92 108 78 112 C66 116 66 128 74 134 C84 142 100 140 108 132 C114 127 118 123 120 120 C122 123 126 127 132 132 C140 140 156 142 166 134 C174 128 174 116 162 112 C148 108 130 110 120 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M74 112 L60 102 M166 112 L180 102" stroke="${c}" stroke-width="6" stroke-linecap="round"/><ellipse cx="98" cy="126" rx="11" ry="8" fill="#fff"/><ellipse cx="142" cy="126" rx="11" ry="8" fill="#fff"/>`,
  // goggles
  (c) => `<g stroke="${S}" stroke-width="${W}"><circle cx="98" cy="126" r="16" fill="${c}"/><circle cx="142" cy="126" r="16" fill="${c}"/><path d="M114 124 h12"/></g><ellipse cx="98" cy="126" rx="9" ry="8" fill="#fff"/><ellipse cx="142" cy="126" rx="9" ry="8" fill="#fff"/>`,
];

const BROWS = [
  () => `<path d="M84 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // determined / angled down
  () => `<path d="M84 102 l26 8" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 110 l26 -8" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // heroic raised arch
  () => `<path d="M84 106 q13 -8 26 -1" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 105 q13 -7 26 1" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // thick fierce wedge
  () => `<path d="M82 100 l30 10 l-2 6 l-28 -8 Z" fill="${S}"/><path d="M158 100 l-30 10 l2 6 l28 -8 Z" fill="${S}"/>`,
  // worried curve
  () => `<path d="M84 108 q13 6 26 0" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 108 q13 6 26 0" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // subtle angled
  () => `<path d="M84 104 l26 2 M156 104 l-26 2" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // arched thick wedge
  () => `<path d="M86 100 q12 -6 24 4 l-2 6 q-11 -8 -22 -4 Z" fill="${S}"/><path d="M154 100 q-12 -6 -24 4 l2 6 q11 -8 22 -4 Z" fill="${S}"/>`,
];

const EYES = [
  // determined
  () => `<ellipse cx="98" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="124" r="5" fill="${S}"/><ellipse cx="142" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="124" r="5" fill="${S}"/>`,
  // bold with highlight
  () => `<circle cx="98" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="6" fill="${S}"/><circle cx="96" cy="123" r="2" fill="#fff"/><circle cx="142" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="127" r="6" fill="${S}"/><circle cx="140" cy="123" r="2" fill="#fff"/>`,
  // fierce angled slits
  () => `<path d="M84 118 L112 124 L110 132 L86 130 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="127" r="4.5" fill="${S}"/><path d="M156 118 L128 124 L130 132 L154 130 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="140" cy="127" r="4.5" fill="${S}"/>`,
  // simple bold dots
  () => `<circle cx="98" cy="126" r="6" fill="${S}"/><circle cx="142" cy="126" r="6" fill="${S}"/>`,
  // focused squint
  () => `<path d="M86 122 q12 -3 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="128" r="4" fill="${S}"/><path d="M130 122 q12 -3 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="128" r="4" fill="${S}"/>`,
  // blank white hero lenses
  () => `<path d="M84 120 Q98 114 112 122 Q100 134 84 130 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M156 120 Q142 114 128 122 Q140 134 156 130 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // bright blue irises
  () => `<ellipse cx="98" cy="126" rx="11" ry="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="5" fill="#2b6cb0"/><circle cx="98" cy="126" r="2.5" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="5" fill="#2b6cb0"/><circle cx="142" cy="126" r="2.5" fill="${S}"/>`,
  // angry triangles
  () => `<path d="M86 126 L110 120 L110 132 Z" fill="${S}"/><path d="M154 126 L130 120 L130 132 Z" fill="${S}"/>`,
  // closed happy arcs
  () => `<path d="M86 128 q12 8 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 128 q12 8 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 134 q-5 12 -2 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M112 146 q4 4 8 2 q4 2 8 -2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M114 146 L120 130 L126 146" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`,
  () => `<path d="M116 148 q4 3 8 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="2.5" fill="${S}"/>`,
];

const MOUTH = [
  // confident smile
  () => `<path d="M100 162 Q120 180 140 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // smirk
  () => `<path d="M104 166 q16 8 32 -4" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // determined straight
  () => `<path d="M104 166 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grin with teeth
  () => `<path d="M100 160 Q120 182 140 160 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 160 h40" stroke="${S}" stroke-width="4"/>`,
  // battle shout
  () => `<path d="M108 160 Q120 156 132 160 Q128 182 120 184 Q112 182 108 160 Z" fill="#7a2233" stroke="${S}" stroke-width="4" stroke-linejoin="round"/>`,
  // gritted teeth
  () => `<rect x="104" y="160" width="32" height="12" rx="3" fill="#fff" stroke="${S}" stroke-width="4"/><path d="M114 160 v12 M126 160 v12" stroke="${S}" stroke-width="2"/>`,
  // serious downturn
  () => `<path d="M104 168 q16 -10 32 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // open shout
  () => `<path d="M100 162 Q120 178 140 162 Q120 172 100 162 Z" fill="#7a2233" stroke="${S}" stroke-width="4" stroke-linejoin="round"/>`,
  // clenched teeth block
  () => `<rect x="106" y="160" width="28" height="14" rx="4" fill="#fff" stroke="${S}" stroke-width="4"/><path d="M120 160 v14" stroke="${S}" stroke-width="2"/>`,
];

// Optional forehead emblem (uses the costume accent color).
const EMBLEM = [
  () => '',
  () => '',
  () => '',
  (c) => `<path d="M120 75 L123 84 L133 84 L125 90 L128 100 L120 94 L112 100 L115 90 L107 84 L117 84 Z" fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  (c) => `<path d="M126 74 L112 92 L120 92 L114 104 L130 86 L122 86 Z" fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  (c) => `<path d="M120 76 L131 90 L120 104 L109 90 Z" fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  (c) => `<circle cx="120" cy="90" r="10" fill="${c}" stroke="${S}" stroke-width="2"/><circle cx="120" cy="90" r="4.5" fill="${S}"/>`,
  (c) => `<path d="M108 78 h24 l-6 12 l6 12 h-24 l6 -12 Z" fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  (c) => `<circle cx="120" cy="90" r="11" fill="none" stroke="${c}" stroke-width="4"/><path d="M120 82 v16 M112 90 h16" stroke="${c}" stroke-width="3"/>`,
  (c) => `<path d="M120 76 L128 88 L120 84 L112 88 Z M120 104 L112 92 L120 96 L128 92 Z" fill="${c}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
];

const ACCESSORY = [
  () => '',
  () => '',
  () => '',
  // ear comm device
  () => `<rect x="182" y="128" width="10" height="16" rx="3" fill="#222" stroke="${S}" stroke-width="2"/><circle cx="187" cy="124" r="2" fill="#ff5a5a"/>`,
  // comic scar over the brow
  () => `<path d="M150 96 l6 24" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M149 104 l7 -1 M149 112 l7 -1" stroke="${S}" stroke-width="2"/>`,
  // cheek shading lines
  () => `<path d="M78 150 q6 8 0 16" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/><path d="M162 150 q-6 8 0 16" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
  // cheek war-paint stripes
  () => `<g stroke="${S}" stroke-width="3" stroke-linecap="round"><path d="M74 128 l16 6 M74 138 l16 6"/><path d="M166 128 l-16 6 M166 138 l-16 6"/></g>`,
  // small lightning by the eye
  () => `<path d="M158 118 l-6 10 l4 0 l-4 10" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  // sweat drop
  () => `<path d="M158 96 q6 10 0 14 q-8 -4 0 -14 Z" fill="#9fd3ff" stroke="${S}" stroke-width="2"/>`,
];

// Comic-book flair drawn behind the hero (optional). Uses the accent color.
const MARK = [
  () => '',
  () => '',
  // radiating speed lines
  (c) => `<g stroke="${c}" stroke-width="5" stroke-linecap="round" opacity="0.85"><path d="M0 0 L40 40 M240 0 L200 40 M0 240 L40 200 M240 240 L200 200 M120 0 V34 M120 240 V206 M0 120 H34 M240 120 H206"/></g>`,
  // corner halftone dots
  (c) => `<g fill="${c}" opacity="0.5">${[[20, 20], [40, 24], [24, 40], [220, 20], [200, 24], [216, 40], [20, 220], [42, 216], [216, 216], [200, 220]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>`,
  // starburst behind the head
  (c) => `<path d="M120 -2 L152 61 L222 57 L184 116 L222 175 L152 171 L120 234 L88 171 L18 175 L56 116 L18 57 L88 61 Z" fill="${c}" opacity="0.3"/>`,
];

// Chest insignia peeking below the chin (optional). Uses the accent color.
const CHEST = [
  () => '',
  () => '',
  (c) => `<circle cx="120" cy="226" r="12" fill="${c}" stroke="${S}" stroke-width="3"/><path d="M120 219 L123 226 L120 233 L117 226 Z" fill="${S}"/>`,
  (c) => `<path d="M120 214 L132 236 L108 236 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  (c) => `<path d="M120 216 l4 10 l10 0 l-8 7 l3 10 l-9 -6 l-9 6 l3 -10 l-8 -7 l10 0 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, maskColor: MASKC, accent: ACCENT, mark: MARK, collar: COLLAR, chest: CHEST, cowl: COWL, hair: HAIR, mask: MASK, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, emblem: EMBLEM, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const maskc = p('maskColor');
  const acc = p('accent');
  const bg = normColor(options.backgroundColor) || p('bg');
  // A cowl/helmet hides the hair and stands in for the domino mask.
  const cowlFrag = p('cowl')(maskc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('mark')(acc),
    p('collar')(acc),
    p('chest')(acc),
    ears(skin),
    head(skin),
    cowlFrag,
    cowlFrag ? '' : p('mask')(maskc),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    cowlFrag ? '' : p('hair')(hairc),
    p('emblem')(acc),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
