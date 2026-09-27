/*!
 * "rockstar" — seed-composed 2D avatar style. Rock guitarists and singers:
 * wild hair (manes, mullets, teased big-hair, mohawk-lite, shags, side-shaves)
 * in black/blond/red/dyed colors, bandanas, opaque sunglasses (which replace
 * the eyes), lightning face paint, studded leather jackets, guitars, mics and
 * the horns. Expression-rich (avataaars-grade mouths and eyes) — rock scream
 * and tongue-out are core. All parts are authored on one template (viewBox
 * 0 0 240 240, face at cx=120) so every combination fits. Add entries to any
 * array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('rockstar');
const S = '#111';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#e8b98c', '#fcece2'];
// Stage manes: blacks, browns, bleach blond, platinum, fire reds, loud dye jobs.
const HAIRC = ['#15151a', '#2b2b2b', '#4a3222', '#6f4e37', '#b3342e', '#d1462f', '#caa14a', '#e6c878', '#e8e8e8', '#8338ec', '#3a86ff', '#ff3cac', '#00e5ff'];
// Stage blacks, purple haze, electric blues, crimson, a warm spotlight gold.
const BG = ['#15151d', '#1a1a24', '#23232e', '#3d1e5f', '#5a189a', '#1d3a8f', '#2563eb', '#7f1d1d', '#a11d33', '#f2d17c', '#0f4c5c', '#3d2645', '#33415c'];
// Tee / vest colors under the leather.
const TEEC = ['#f2f2f2', '#1d1d24', '#7f1d1d', '#3c1f5e', '#0f4c5c', '#4a4e69'];

const STARP = 'M0 -10 L2.9 -3.4 L10 -3.4 L4.4 1.2 L6.2 8.1 L0 4.2 L-6.2 8.1 L-4.4 1.2 L-10 -3.4 L-2.9 -3.4 Z';
const star = (x, y, s, f) =>
  `<path d="${STARP}" transform="translate(${x} ${y}) scale(${s})" fill="${f}" stroke="${S}" stroke-width="${(2.5 / s).toFixed(2)}" stroke-linejoin="round"/>`;
const HEARTP = 'M0 6.5 C-7.5 0.5 -9 -6 -4.5 -8 C-1.8 -9.2 -0.3 -7 0 -5.5 C0.3 -7 1.8 -9.2 4.5 -8 C9 -6 7.5 0.5 0 6.5 Z';
const heart = (x, y, s, f) =>
  `<path d="${HEARTP}" transform="translate(${x} ${y}) scale(${s})" fill="${f}" stroke="${S}" stroke-width="${(2.5 / s).toFixed(2)}" stroke-linejoin="round"/>`;
const SPARK = 'M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z';
const spark = (x, y, s, f, o) =>
  `<path d="${SPARK}" transform="translate(${x} ${y}) scale(${s})" fill="${f}" opacity="${o}"/>`;
const BOLT = 'M4 -14 L-5 2 L-1 3 L-4 14 L6 -1 L2 -2 Z';
const bolt = (x, y, s, f) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="${BOLT}" fill="${f}" stroke="${S}" stroke-width="${(2.2 / s).toFixed(2)}" stroke-linejoin="round"/></g>`;

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// HAIR — the wild signature, always shown (no hat in this band). Takes (c).
const HAIR = [
  // long metal mane cascading past the jaw, jagged ends
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M46 122 C46 66 82 40 120 40 C158 40 194 66 194 122 C194 98 176 82 152 86 C152 66 88 66 88 86 C64 82 46 98 46 122 Z"/><path d="M48 108 C38 150 38 182 46 204 L58 196 L60 208 L72 198 C64 172 60 140 62 112 Z"/><path d="M192 108 C202 150 202 182 194 204 L182 196 L180 208 L168 198 C176 172 180 140 178 112 Z"/></g>`,
  // mullet — business up front, party in the back
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M54 100 L64 74 L76 88 L88 62 L102 82 L116 56 L128 80 L142 60 L154 84 L168 70 L186 100 C186 74 158 44 120 44 C82 44 54 74 54 100 Z"/><path d="M44 128 C38 168 42 196 50 210 L62 200 C58 178 58 152 62 132 Z"/><path d="M196 128 C202 168 198 196 190 210 L178 200 C182 178 182 152 178 132 Z"/></g>`,
  // teased big-hair (glam cloud)
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="52" cy="96" r="26"/><circle cx="72" cy="62" r="26"/><circle cx="104" cy="42" r="27"/><circle cx="140" cy="44" r="27"/><circle cx="172" cy="64" r="25"/><circle cx="190" cy="98" r="24"/><circle cx="44" cy="132" r="20"/><circle cx="196" cy="134" r="20"/><path d="M56 112 C56 74 84 46 120 46 C156 46 184 74 184 112 C184 94 168 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 112 Z"/></g>`,
  // mohawk-lite fin with shaved sides
  (c) => `<path d="M96 60 C96 60 98 26 120 18 C142 26 144 60 144 60 C136 52 104 52 96 60 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M60 96 C66 78 82 64 96 60 M180 96 C174 78 158 64 144 60" fill="none" stroke="${S}" stroke-width="3" opacity="0.35"/>`,
  // shag with a jagged fringe
  (c) => `<path d="M50 118 C50 64 84 40 120 40 C156 40 190 64 190 118 L178 106 L172 120 L162 104 L154 118 L146 102 L136 116 L128 100 L118 116 L110 100 L102 116 L94 102 L86 118 L78 104 L70 120 L62 106 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // side-shave sweep with a falling lock
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M46 132 C40 70 84 36 128 42 C168 48 186 74 186 104 C168 88 150 84 138 88 C120 64 84 70 76 96 C62 104 50 116 46 132 Z"/><path d="M46 128 C42 158 46 180 54 194 L66 182 C60 164 58 146 60 132 Z"/></g><g fill="${c}" opacity="0.4"><circle cx="168" cy="96" r="2"/><circle cx="176" cy="106" r="2"/><circle cx="166" cy="110" r="2"/><circle cx="176" cy="120" r="2"/></g>`,
  // windswept spikes blown stage-right
  (c) => `<path d="M54 112 C50 60 90 34 128 42 L118 54 L142 46 L134 60 L160 52 L150 68 L176 64 L164 80 L186 84 C188 94 188 102 188 110 C180 92 164 82 150 86 C150 70 92 70 90 88 C70 86 56 98 54 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // big round afro
  (c) => `<circle cx="120" cy="74" r="62" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M58 118 C58 118 60 94 76 88 C108 82 132 82 164 88 C180 94 182 118 182 118 Z" fill="${c}"/>`,
  // long straight center-part curtains
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M50 120 C50 64 84 40 120 40 C156 40 190 64 190 120 C190 98 176 84 156 88 C146 74 128 72 121 84 L119 84 C112 72 94 74 84 88 C64 84 50 98 50 120 Z"/><path d="M50 112 C42 150 44 178 50 198 C58 190 62 174 64 156 C60 138 58 122 60 110 Z"/><path d="M190 112 C198 150 196 178 190 198 C182 190 178 174 176 156 C180 138 182 122 180 110 Z"/></g><path d="M120 42 L120 80" stroke="${S}" stroke-width="2" opacity="0.5"/>`,
];

// BANDANA — worn across the hairline, over the hair. Mostly none.
const BANDANA = [
  () => '',
  () => '',
  () => '',
  // red bandana knotted at the right
  () => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M52 92 C52 92 84 74 120 74 C156 74 188 92 188 92 L186 106 C186 106 156 90 120 90 C84 90 54 106 54 106 Z" fill="#c0392b"/><path d="M184 96 l22 -8 l-7 15 l15 5 l-18 6 Z" fill="#c0392b"/></g><g fill="#ffffff" opacity="0.5"><circle cx="86" cy="88" r="2"/><circle cx="120" cy="82" r="2"/><circle cx="154" cy="88" r="2"/></g>`,
  // black studded headband
  () => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M52 92 C52 92 84 76 120 76 C156 76 188 92 188 92 L186 104 C186 104 156 90 120 90 C84 90 54 104 54 104 Z" fill="#1d1d24"/></g><g fill="#d9d9d9">${[[80, 89], [100, 85], [120, 83], [140, 85], [160, 89]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g>`,
  // white band with red stripes
  () => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M52 92 C52 92 84 76 120 76 C156 76 188 92 188 92 L186 104 C186 104 156 90 120 90 C84 90 54 104 54 104 Z" fill="#f2f2f2"/></g><g stroke="#c0392b" stroke-width="5" stroke-linecap="round">${[[72, 95, 75, 85], [94, 90, 96, 81], [120, 88, 120, 79], [146, 90, 144, 81], [168, 95, 165, 85]].map(([x1, y1, x2, y2]) => `<path d="M${x1} ${y1} L${x2} ${y2}"/>`).join('')}</g>`,
  // purple bandana with gold dots, knotted at the left
  () => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M52 92 C52 92 84 74 120 74 C156 74 188 92 188 92 L186 106 C186 106 156 90 120 90 C84 90 54 106 54 106 Z" fill="#6d28d9"/><path d="M56 96 l-22 -8 l7 15 l-15 5 l18 6 Z" fill="#6d28d9"/></g><g fill="#f5c542"><circle cx="84" cy="88" r="2.2"/><circle cx="104" cy="82" r="2.2"/><circle cx="124" cy="81" r="2.2"/><circle cx="144" cy="84" r="2.2"/><circle cx="164" cy="90" r="2.2"/></g>`,
];

// SUNGLASSES — opaque stage shades; when worn they replace the eye render.
const SUNGLASSES = [
  () => '',
  () => '',
  () => '',
  () => '',
  // aviators with a gold top bar
  () => `<path d="M76 111 h88" stroke="#d4a017" stroke-width="3.5"/><path d="M76 112 l-12 -3 M164 112 l12 -3" stroke="${S}" stroke-width="3.5"/><g stroke="${S}" stroke-width="3.5" stroke-linejoin="round"><path d="M80 112 L116 112 C116 118 116 124 113 131 C109 142 87 145 83 133 C80 124 80 117 80 112 Z" fill="#23232b"/><path d="M160 112 L124 112 C124 118 124 124 127 131 C131 142 153 145 157 133 C160 124 160 117 160 112 Z" fill="#23232b"/></g><path d="M87 119 l8 -4 M131 119 l8 -4" stroke="#ffffff" stroke-width="2" opacity="0.5" stroke-linecap="round"/>`,
  // round-dark lennons
  () => `<g stroke="${S}" stroke-width="3.5" fill="none"><path d="M113 122 h14"/><path d="M83 122 l-15 -4 M157 122 l15 -4"/></g><circle cx="98" cy="126" r="15" fill="#1c1c22" stroke="${S}" stroke-width="3.5"/><circle cx="142" cy="126" r="15" fill="#1c1c22" stroke="${S}" stroke-width="3.5"/><path d="M91 120 l7 -4 M135 120 l7 -4" stroke="#ffffff" stroke-width="2" opacity="0.5" stroke-linecap="round"/>`,
  // star-shaped glam shades with gold rims
  () => `<g stroke="${S}" stroke-width="3.5" fill="none"><path d="M112 124 h16"/><path d="M82 120 l-15 -4 M158 120 l15 -4"/></g><path d="${STARP}" transform="translate(98 126) scale(2)" fill="#23232b" stroke="#d4a017" stroke-width="1.6" stroke-linejoin="round"/><path d="${STARP}" transform="translate(142 126) scale(2)" fill="#23232b" stroke="#d4a017" stroke-width="1.6" stroke-linejoin="round"/>`,
];

// FACEPAINT — stage paint, drawn under the features. Mostly none.
const FACEPAINT = [
  () => '',
  () => '',
  () => '',
  // Bowie bolt across the right eye
  () => `<path d="M148 100 L134 130 L142 132 L128 164 L146 138 L138 136 L154 104 Z" fill="#e63946" opacity="0.9" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // blue star on the left cheek
  () => `<g opacity="0.9">${star(84, 152, 1.1, '#3a86ff')}</g>`,
  // war-paint stripes under both eyes
  () => `<g fill="#e63946" opacity="0.85"><rect x="84" y="142" width="26" height="6" rx="3" transform="rotate(-6 97 145)"/><rect x="130" y="142" width="26" height="6" rx="3" transform="rotate(6 143 145)"/></g>`,
];

// BROWS — stage attitude around y98–108.
const BROWS = [
  // determined angle-in
  () => `<path d="M84 102 l26 6" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 108 l26 -6" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // flat
  () => `<path d="M86 107 h24" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 107 h24" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // raised showoff
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // worried uneven
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6.5" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6.5" stroke-linecap="round"/>`,
  // one cocked
  () => `<path d="M86 100 q12 -8 24 -2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
];

// Small expression building blocks (shared eye anchors: cy 126, cx 98 / 142).
const eyeO = (cx, r = 11) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="127" r="5" fill="${S}"/><circle cx="${cx - 3}" cy="123" r="2" fill="#fff"/>`;

// EYES — avataaars-grade expression set. cy≈126, left cx≈98, right cx≈142.
// Hidden when opaque sunglasses are worn.
const EYES = [
  // classic round with a stage glint
  () => eyeO(98) + eyeO(142),
  // hearts (front-row crush)
  () => heart(98, 126, 1.3, '#e0426a') + heart(142, 126, 1.3, '#e0426a'),
  // dizzy X-X (stage-dived too hard)
  () => `<path d="M89 117 L107 135 M107 117 L89 135" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M133 117 L151 135 M151 117 L133 135" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // crying tear (power ballad)
  () => eyeO(98, 10) + eyeO(142, 10) + `<path d="M92 139 C87 149 88 156 92 156 C96 156 97 149 92 139 Z" fill="#4aa3df" stroke="${S}" stroke-width="2"/>`,
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised-wide
  () => `<circle cx="98" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="129" r="4" fill="${S}"/><circle cx="94" cy="121" r="2" fill="#fff" stroke="${S}" stroke-width="1"/><circle cx="142" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="129" r="4" fill="${S}"/><circle cx="138" cy="121" r="2" fill="#fff" stroke="${S}" stroke-width="1"/>`,
  // closed-content (feeling the solo)
  () => `<path d="M88 124 q10 8 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 124 q10 8 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side-glance (checking the drummer)
  () => `<ellipse cx="98" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="126" r="4.5" fill="${S}"/>`,
  // half-lidded too-cool (theme)
  () => `<path d="M86 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M89 131 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M130 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M133 131 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// NOSE — small noses around y132–146.
const NOSE = [
  () => '',
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

// MOUTH — full avataaars-grade set around y154–198 (vomit runs over the chin).
// Rock scream and the long tongue are the core signatures.
const MOUTH = [
  // smile
  () => `<path d="M104 164 Q120 180 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh
  () => `<path d="M104 160 Q120 166 136 160 Q134 184 120 186 Q106 184 104 160 Z" fill="#7d2231" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 161 h32" stroke="#fff" stroke-width="4"/>`,
  // ROCK SCREAM — huge open mouth, teeth strip, uvula, shout lines
  () => `<path d="M100 154 Q120 144 140 154 Q148 178 120 192 Q92 178 100 154 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 155 Q120 149 136 155 L136 161 Q120 155 104 161 Z" fill="#fff" stroke="${S}" stroke-width="1.5"/><circle cx="120" cy="177" r="4.5" fill="#e5738a" stroke="${S}" stroke-width="2"/><g stroke="${S}" stroke-width="2.5" stroke-linecap="round"><path d="M86 150 l-9 -6 M154 150 l9 -6"/></g>`,
  // long rock tongue (all the way out)
  () => `<path d="M104 160 Q120 172 136 160" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 166 C110 186 112 198 120 198 C128 198 130 186 128 166 Q120 172 112 166 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M120 172 L120 190" stroke="${S}" stroke-width="1.5" opacity="0.5"/>`,
  // grimace (teeth grid)
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // vomit — cartoonish light-green stream with drips over the chin
  () => `<ellipse cx="120" cy="163" rx="12" ry="7.5" fill="#5a1d24" stroke="${S}" stroke-width="3.5"/><path d="M109 165 Q120 172 131 165 L129 200 Q120 207 111 200 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="116" cy="182" r="1.8" fill="#7cbf3f"/><circle cx="124" cy="191" r="1.8" fill="#7cbf3f"/><circle cx="112" cy="208" r="3.5" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="127" cy="206" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // chewing gum with a side bubble (eating/chewing)
  () => `<path d="M106 166 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="141" cy="174" r="9" fill="#ff9ec4" stroke="${S}" stroke-width="2.5"/><circle cx="138" cy="171" r="2.5" fill="#ffffff" opacity="0.5"/>`,
  // sad frown (the label dropped us)
  () => `<path d="M104 173 Q120 159 136 173" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious line
  () => `<path d="M106 168 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy
  () => `<path d="M103 168 q5.5 -6 11 0 q5.5 6 11 0 q5.5 -6 11 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // elvis lip-curl snarl (theme)
  () => `<path d="M102 168 Q112 156 122 164 Q130 170 138 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M108 161 l4 6" stroke="${S}" stroke-width="2" opacity="0.5"/>`,
  // belting an "oh" with a floating note (theme)
  () => `<ellipse cx="120" cy="170" rx="9" ry="11" fill="#4a1420" stroke="${S}" stroke-width="3.5"/><path d="M112 166 q8 -5 16 0" fill="none" stroke="#fff" stroke-width="2.5"/><g transform="translate(153 148)"><path d="M3 -11 L3 6" stroke="${S}" stroke-width="2.5"/><path d="M3 -11 q8 2 9 8" fill="none" stroke="${S}" stroke-width="2.5"/><circle cx="0" cy="7" r="4" fill="${S}"/></g>`,
];

// COLLAR — stage wardrobe. Takes the tee color.
const jacket = (c) =>
  `<path d="M58 240 Q62 210 96 204 L144 204 Q178 210 182 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const teeV = (c) =>
  `<path d="M100 206 Q120 224 140 206 L146 240 L94 240 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const lapels =
  `<path d="M100 206 L94 228 L112 219 Z M140 206 L146 228 L128 219 Z" fill="#0f0f15" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;
const studs = (xs, y) => `<g fill="#d9d9d9" stroke="#7d818a" stroke-width="1">${xs.map((x) => `<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g>`;
const COLLAR = [
  // studded leather jacket over a white tee, zip lines
  () => jacket('#1d1d24') + teeV('#f2f2f2') + lapels + studs([64, 72, 80], 213) + studs([160, 168, 176], 213) + `<path d="M97 218 L94 240 M143 218 L146 240" stroke="#9aa0a8" stroke-width="2.5"/>`,
  // band tee with a gold bolt print
  (tee) => jacket(tee) + `<path d="M104 205 Q120 219 136 205 L138 211 Q120 226 102 211 Z" fill="#111" opacity="0.85" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` + bolt(120, 231, 0.9, '#f5c542'),
  // studded leather vest over a colored tee
  (tee) => jacket(tee) + `<path d="M58 240 Q62 210 96 204 L104 210 L98 240 Z" fill="#1d1d24" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M182 240 Q178 210 144 204 L136 210 L142 240 Z" fill="#1d1d24" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` + studs([66, 74, 82], 214) + studs([158, 166, 174], 214),
  // charcoal jacket with a chain and bolt pendant
  (tee) => jacket('#26262e') + teeV(tee) + lapels + `<path d="M103 212 Q120 230 137 212" fill="none" stroke="#c9cdd4" stroke-width="3" stroke-dasharray="4 3"/>` + bolt(120, 233, 0.7, '#c9cdd4'),
  // denim vest with enamel pins
  (tee) => jacket('#33549c') + teeV(tee) + `<path d="M100 206 L96 226 L110 218 Z M140 206 L144 226 L130 218 Z" fill="#26437f" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="74" cy="216" r="3.5" fill="#e63946" stroke="${S}" stroke-width="1.5"/><circle cx="83" cy="222" r="3" fill="#f5c542" stroke="${S}" stroke-width="1.5"/><circle cx="166" cy="216" r="3.5" fill="#3a86ff" stroke="${S}" stroke-width="1.5"/>`,
];

// EARRING — metal, of course. Mostly none.
const EARRING = [
  () => '',
  () => '',
  () => `<circle cx="55" cy="152" r="6" fill="none" stroke="#d9d9d9" stroke-width="3"/><circle cx="185" cy="152" r="6" fill="none" stroke="#d9d9d9" stroke-width="3"/>`,
  () => `<g fill="#d9d9d9">${[144, 150, 156].map((y) => `<circle cx="55" cy="${y}" r="2.4"/>`).join('')}${[144, 150, 156].map((y) => `<circle cx="185" cy="${y}" r="2.4"/>`).join('')}</g>`,
  () => `<g stroke="#d9d9d9" stroke-width="3"><path d="M55 148 v14 M50 155 h10"/></g><circle cx="55" cy="146" r="2.4" fill="#d9d9d9"/>`,
];

// ACCESSORY — stage props by the shoulders. Takes (skin) for the hands.
const ACCESSORY = [
  () => '',
  () => '',
  // guitar headstock rising by the shoulder
  () => `<g transform="translate(42 192) rotate(-14)"><g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-6 22 L6 22 L9 70 L-9 70 Z" fill="#5c3a21"/><path d="M-10 -34 L10 -34 L13 22 L-13 22 Z" fill="#7a4a24"/></g><g fill="#d9d9d9" stroke="${S}" stroke-width="1.6">${[-26, -13, 0].map((y) => `<circle cx="-15" cy="${y}" r="3.6"/>`).join('')}${[-20, -7, 6].map((y) => `<circle cx="15" cy="${y}" r="3.6"/>`).join('')}</g><path d="M-4 -34 L-6 70 M0 -34 L0 70 M4 -34 L6 70" stroke="#e8e8e8" stroke-width="1.2"/></g>`,
  // mic in hand
  (skin) => `<g stroke="${S}" stroke-width="3.5" stroke-linejoin="round"><rect x="188" y="178" width="14" height="30" rx="7" transform="rotate(-20 195 193)" fill="#2f2f38"/><circle cx="203" cy="172" r="12" fill="#8a8f98"/></g><path d="M196 166 l7 3 M195 172 l9 2 M197 178 l8 1" stroke="#3d3d46" stroke-width="1.6"/><circle cx="190" cy="211" r="11" fill="${skin}" stroke="${S}" stroke-width="3.5"/><path d="M184 206 q6 -4 12 0" fill="none" stroke="${S}" stroke-width="2"/>`,
  // throwing the horns by the shoulder
  (skin) => `<g stroke="${S}" stroke-width="3.5" stroke-linejoin="round" fill="${skin}"><path d="M28 240 L28 212 Q28 202 38 202 L58 202 Q68 202 68 212 L68 240 Z"/><path d="M30 214 L27 186 Q26 179 32 178 Q38 178 39 185 L42 208 Z"/><path d="M66 214 L69 186 Q70 179 64 178 Q58 178 57 185 L54 208 Z"/></g><path d="M40 210 q8 -5 16 0 M42 218 h13" fill="none" stroke="${S}" stroke-width="2" opacity="0.5"/>`,
  // big lightning bolt crackling stage-right
  () => `<path d="M214 22 L196 58 L205 60 L192 96 L219 56 L210 54 L225 24 Z" fill="#f5c542" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="189" cy="34" r="2.2" fill="#f5c542"/><circle cx="221" cy="72" r="2.2" fill="#f5c542"/>`,
  // amp corner with gold knobs
  () => `<g stroke="${S}" stroke-width="3.5" stroke-linejoin="round"><rect x="174" y="194" width="62" height="46" rx="6" fill="#26262e"/><rect x="180" y="212" width="50" height="24" rx="4" fill="#191920"/></g><g stroke="#5a5a68" stroke-width="2.5">${[184, 192, 200, 208, 216, 224].map((x) => `<path d="M${x} 214 L${x + 4} 234"/>`).join('')}</g><g fill="#d4a017" stroke="${S}" stroke-width="2">${[186, 199, 212, 225].map((x) => `<circle cx="${x}" cy="203" r="3.6"/>`).join('')}</g>`,
];

// BACKDROP — stage lighting over the flat background. Mostly none.
const BACKDROP = [
  () => '',
  () => '',
  // crossed spotlight beams
  () => `<path d="M70 0 L110 0 L170 240 L60 240 Z" fill="#ffffff" opacity="0.10"/><path d="M130 0 L170 0 L180 240 L70 240 Z" fill="#ffffff" opacity="0.10"/>`,
  // starry sparkles
  () => spark(36, 38, 1, '#ffffff', 0.55) + spark(206, 30, 0.8, '#ffffff', 0.5) + spark(190, 72, 0.6, '#ffffff', 0.45) + spark(28, 86, 0.6, '#ffffff', 0.45) + `<g fill="#ffffff" opacity="0.4"><circle cx="60" cy="24" r="2"/><circle cx="176" cy="20" r="1.8"/><circle cx="18" cy="52" r="1.6"/><circle cx="226" cy="66" r="1.6"/></g>`,
  // equalizer bars along the bottom edges
  () => `<g fill="#ffffff" opacity="0.18">${[[8, 36], [24, 64], [40, 48], [56, 80], [184, 52], [200, 76], [216, 44], [228, 68]].map(([x, h]) => `<rect x="${x}" y="${240 - h}" width="10" height="${h}" rx="3"/>`).join('')}</g>`,
  // lightning crackle
  () => `<g fill="#f5c542" opacity="0.5" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M36 18 L24 44 L31 45 L20 72 L40 42 L33 41 L44 20 Z"/><path d="M212 30 L202 52 L208 53 L199 76 L216 50 L210 49 L219 32 Z"/></g>`,
];

const CATS = { bg: BG, backdrop: BACKDROP, skin: SKIN, hairColor: HAIRC, teeColor: TEEC, hair: HAIR, bandana: BANDANA, facepaint: FACEPAINT, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, sunglasses: SUNGLASSES, earring: EARRING, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const tee = p('teeColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // Opaque shades replace the eyes so expressions never fight the lenses.
  const shades = p('sunglasses')();
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('backdrop')(),
    neck(skin),
    p('earring')(),
    ears(skin),
    head(skin),
    p('collar')(tee),
    p('facepaint')(),
    p('brows')(),
    shades ? '' : p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('hair')(hairc),
    p('bandana')(),
    shades,
    p('accessory')(skin),
  ];
  return svgDoc(options.size, layers);
}
