/*!
 * "programmer" — seed-composed 2D avatar style. Software developers: hoodies
 * (hood down bunched around the neck mostly; hood UP over the crown on a
 * couple — one wide silhouette that follows the head), headphones around the
 * neck, a glasses wardrobe with a blue-light tint, bedhead hair, dark-circle
 * under-eyes, floating code snippets, a laptop lid at the bottom, coffee in
 * every size and the rubber duck — plus the full avataaars-grade expression
 * set (dizzy X-X after the 3 a.m. deploy, vomit for the code review).
 * Authored on the shared template (viewBox 0 0 240 240, face at cx=120) so
 * every combination fits. Add entries to any array for more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('programmer');
const S = '#20242e';
const W = 4;

// Diverse complexions.
const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
// Natural tones plus the dev-team dye jobs (blue, purple, teal, pink).
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#a85a2a', '#caa14a', '#e6c878', '#b34a3a', '#e8e8e8', '#5b6cc4', '#9b59b6', '#3aa0a0', '#d76fb0'];
// Terminal dark, VS-code blue-grey, matrix green tint, purple glow, off-whites.
const BG = ['#14181f', '#1e2430', '#263238', '#122b1c', '#1d3a2a', '#2a1e3f', '#3b2a5a', '#f2f0ea', '#e6e9ef', '#dbeafe', '#d5f0e0', '#e8e0f5', '#f5ead2'];
// Hoodie cloths.
const HOODIEC = ['#3a3f4b', '#23232e', '#35507c', '#4a2e5c', '#2e6b4f', '#8c3b4a', '#b5651d', '#4a6b8a'];
// Tees and under-shirts.
const SHIRTC = ['#e8e4da', '#cfd8e2', '#d9e6d5', '#e6d5dc', '#dcd2ea', '#f0e0c8'];
// Syntax-highlight accents (glyphs, plaid, headphone cups).
const ACCENTC = ['#3ddc84', '#5ac8fa', '#f0b429', '#e05d5d', '#9b6dd6', '#4cc2b0'];

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (c) =>
  `<path d="M26 240 C28 214 56 205 96 204 L112 220 Q120 224 128 220 L144 204 C184 205 212 214 214 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
// Hood bunched behind the neck (the head overlaps its middle).
const hoodRoll = (c) =>
  `<path d="M76 216 C78 200 96 194 120 194 C144 194 162 200 164 216 C148 206 92 206 76 216 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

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

// COLLAR — outfits, hood-down hoodies first. Takes (hoodie, shirt, accent).
const COLLAR = [
  // classic hoodie, hood down, white drawstrings
  (hc) => shoulders(hc) + hoodRoll(hc) +
    `<path d="M106 212 C104 222 104 230 106 238 M134 212 C136 222 136 230 134 238" fill="none" stroke="#f2f0ea" stroke-width="3.5" stroke-linecap="round"/>` +
    `<circle cx="106" cy="239" r="2.5" fill="${S}"/><circle cx="134" cy="239" r="2.5" fill="${S}"/>`,
  // zip hoodie, hood down
  (hc) => shoulders(hc) + hoodRoll(hc) +
    `<path d="M120 210 V240" stroke="#c8ccd4" stroke-width="4"/><path d="M120 210 V240" stroke="${S}" stroke-width="1.5" stroke-dasharray="2 2"/>` +
    `<rect x="117" y="212" width="6" height="9" rx="2" fill="#c8ccd4" stroke="${S}" stroke-width="1.5"/>`,
  // open hoodie over a tee
  (hc, sc) => shoulders(hc) + hoodRoll(hc) +
    `<path d="M103 240 L106 209 Q120 219 134 209 L137 240 Z" fill="${sc}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M100 214 q-3 12 -1 22 M140 214 q3 12 1 22" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // plain crew-neck tee
  (hc, sc) => shoulders(sc) +
    `<path d="M102 205 Q120 219 138 205" fill="none" stroke="${S}" stroke-width="3"/>`,
  // flannel shirt with a plaid weave
  (hc, sc, a) => shoulders(a) +
    `<g stroke="#00000030" stroke-width="4" fill="none"><path d="M60 210 L74 240 M96 206 L104 240 M136 206 L144 240 M180 210 L166 240"/><path d="M40 222 Q120 200 200 222"/></g>` +
    `<path d="M120 208 V240" stroke="${S}" stroke-width="2.5"/><circle cx="120" cy="218" r="2.2" fill="${S}"/><circle cx="120" cy="230" r="2.2" fill="${S}"/>`,
  // conference tee with a tiny </> print
  (hc, sc, a) => shoulders(sc) +
    `<path d="M104 204 Q120 216 136 204 L139 210 Q120 222 101 210 Z" fill="${sc}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<g stroke="${a}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M108 224 L102 230 L108 236"/><path d="M132 224 L138 230 L132 236"/><path d="M123 222 L117 238"/></g>`,
];

// HOOD — the hood-UP silhouette (acts as headwear: suppresses crown hair).
// One evenodd ring that follows the head — outer edge, face opening, and a
// drape over the shoulders — so it always reads as a single garment.
const HOOD = [
  () => '',
  () => '',
  () => '',
  () => '',
  () => '',
  // hood up, relaxed
  (hc) =>
    `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">` +
    `<path fill-rule="evenodd" fill="${hc}" d="M120 18 C196 18 218 88 218 140 C218 170 210 192 196 204 C210 212 218 224 221 240 L19 240 C22 224 30 212 44 204 C30 192 22 170 22 140 C22 88 44 18 120 18 Z ` +
    `M120 60 C154 60 176 92 176 134 C176 176 154 204 120 210 C86 204 64 176 64 134 C64 92 86 60 120 60 Z"/></g>` +
    `<path d="M120 20 C152 22 172 42 180 68" fill="none" stroke="${S}" stroke-width="2" opacity="0.3"/>` +
    `<path d="M104 214 C102 222 102 231 104 238 M136 214 C138 222 138 231 136 238" fill="none" stroke="#f2f0ea" stroke-width="3.5" stroke-linecap="round"/>` +
    `<circle cx="104" cy="239" r="2.5" fill="${S}"/><circle cx="136" cy="239" r="2.5" fill="${S}"/>`,
  // hood up, cinched tight (crunch mode)
  (hc) =>
    `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">` +
    `<path fill-rule="evenodd" fill="${hc}" d="M120 18 C196 18 218 88 218 140 C218 170 210 192 196 204 C210 212 218 224 221 240 L19 240 C22 224 30 212 44 204 C30 192 22 170 22 140 C22 88 44 18 120 18 Z ` +
    `M120 72 C150 72 168 100 168 134 C168 170 150 198 120 206 C90 198 72 170 72 134 C72 100 90 72 120 72 Z"/></g>` +
    `<path d="M100 208 C96 220 96 230 100 238 M140 208 C144 220 144 230 140 238" fill="none" stroke="#f2f0ea" stroke-width="3.5" stroke-linecap="round"/>` +
    `<circle cx="100" cy="239" r="2.5" fill="${S}"/><circle cx="140" cy="239" r="2.5" fill="${S}"/>`,
];

// HAIR — dev cuts, shown only when the hood is down. Takes (c).
const HAIR = [
  // messy spikes
  (c) => `<path d="M50 120 L64 70 L82 100 L96 56 L116 96 L126 52 L146 98 L162 64 L178 104 L190 120 C190 78 160 40 120 40 C80 40 50 78 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // bedhead — side-swept with stray cowlicks
  (c) => `<path d="M54 116 C54 68 84 44 120 44 C160 44 186 70 186 112 C186 94 170 80 150 84 C150 66 116 62 106 74 C102 66 78 70 72 92 C60 96 54 104 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<g fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"><path d="M70 62 q-12 -6 -12 -18"/><path d="M112 48 q-2 -12 6 -18"/><path d="M162 66 q12 -4 14 -14"/></g>`,
  // man-bun top knot
  (c) => `<circle cx="120" cy="30" r="15" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 L120 60" stroke="${S}" stroke-width="${W}"/><path d="M58 116 C58 74 86 46 120 46 C154 46 182 74 182 116 C182 98 168 86 150 88 C150 72 90 72 90 88 C72 86 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // neat side part (the one tidy dev)
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // rounded afro
  (c) => `<circle cx="120" cy="70" r="60" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M60 120 C60 120 60 96 74 88 C110 84 130 84 166 88 C180 96 180 120 180 120 Z" fill="${c}"/>`,
  // long with a center part
  (c) => `<path d="M50 200 C46 100 52 60 120 48 C188 60 194 100 190 200 L170 200 C180 120 178 100 160 94 C160 80 80 80 80 94 C62 100 60 120 70 200 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 50 V64" stroke="${S}" stroke-width="2" opacity="0.35"/>`,
  // scalloped fringe
  (c) => `<path d="M52 116 C52 66 84 42 120 42 C156 42 188 66 188 116 C188 116 180 118 172 112 C170 118 160 120 156 112 C154 118 144 120 140 112 C138 118 128 120 124 112 C122 118 112 120 108 112 C106 118 96 120 92 112 C90 118 80 120 76 112 C72 118 60 118 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

const BROWS = [
  // soft
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // flat
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // furrowed debugging scowl
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised (it compiled?!)
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // skeptical code-review brow (one raised, one flat)
  () => `<path d="M86 98 q12 -8 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade set. cy≈126, left cx≈98, right cx≈142.
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts (a new framework just dropped)
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X (the 3 a.m. deploy)
  () => xeye(98, 126) + xeye(142, 126),
  // crying (prod is down)
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy (tests green on the first run)
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised-wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed-content (merged without conflicts)
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side-glance (reviewing your PR)
  () => `<ellipse cx="98" cy="126" rx="11" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="104" cy="127" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="148" cy="127" r="4.5" fill="${S}"/>`,
  // screen-glare — dark eyes with glowing terminal reflections (theme)
  () => `<circle cx="98" cy="126" r="11" fill="#1a2230" stroke="${S}" stroke-width="3"/><rect x="92" y="121" width="12" height="9" rx="2" fill="#7fd4ff" opacity="0.9"/><circle cx="142" cy="126" r="11" fill="#1a2230" stroke="${S}" stroke-width="3"/><rect x="136" y="121" width="12" height="9" rx="2" fill="#7fd4ff" opacity="0.9"/>`,
];

// UNDEREYE — the crunch look. Mostly none.
const UNDEREYE = [
  () => '',
  () => '',
  () => '',
  // light dark circles
  () => `<g fill="none" stroke="#5b5470" stroke-width="3" opacity="0.5" stroke-linecap="round"><path d="M88 139 q10 5 20 0"/><path d="M132 139 q10 5 20 0"/></g>`,
  // heavy bags — two rings deep
  () => `<g fill="none" stroke="#4a4460" opacity="0.55" stroke-linecap="round"><path d="M87 138 q11 7 22 0" stroke-width="3.5"/><path d="M90 145 q8 4 16 0" stroke-width="2.5"/><path d="M131 138 q11 7 22 0" stroke-width="3.5"/><path d="M134 145 q8 4 16 0" stroke-width="2.5"/></g>`,
];

// GLASSES — rectangular, round, thick-rim, blue-light tint (+ none).
const GLASSES = [
  () => '',
  () => '',
  // slim rectangular
  () => `<g fill="none" stroke="${S}" stroke-width="4"><rect x="80" y="113" width="34" height="26" rx="5"/><rect x="126" y="113" width="34" height="26" rx="5"/><path d="M114 126 h12"/><path d="M80 121 l-14 -3"/><path d="M160 121 l14 -3"/></g>`,
  // round wire
  () => `<g fill="none" stroke="${S}" stroke-width="4"><circle cx="98" cy="126" r="16"/><circle cx="142" cy="126" r="16"/><path d="M114 126 h12"/><path d="M82 122 l-14 -4"/><path d="M158 122 l14 -4"/></g>`,
  // thick-rim squares
  () => `<g fill="none" stroke="${S}" stroke-width="5.5"><rect x="79" y="111" width="36" height="28" rx="6"/><rect x="125" y="111" width="36" height="28" rx="6"/></g><path d="M115 124 h10 M79 120 l-14 -4 M161 120 l14 -4" stroke="${S}" stroke-width="4"/>`,
  // blue-light tint
  () => `<g stroke="${S}" stroke-width="4"><rect x="80" y="113" width="34" height="26" rx="6" fill="#5ac8fa" fill-opacity="0.35"/><rect x="126" y="113" width="34" height="26" rx="6" fill="#5ac8fa" fill-opacity="0.35"/><path d="M114 126 h12" fill="none"/><path d="M80 121 l-14 -3" fill="none"/><path d="M160 121 l14 -3" fill="none"/></g>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

// MOUTH — full avataaars-grade set (~y165). Takes the skin color for the
// snack-cheek variant; the rest ignore it. Vomit runs over the chin to ~y205.
const MOUTH = [
  // smile
  () => `<path d="M104 164 Q120 180 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh
  () => `<path d="M98 158 Q120 154 142 158 Q140 186 120 190 Q100 186 98 158 Z" fill="#a03a44" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 160 Q120 157 140 160 L138 167 Q120 164 102 167 Z" fill="#fff"/>`,
  // serious line (in the zone)
  () => `<path d="M106 167 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown (works on my machine)
  () => `<path d="M104 173 Q120 159 136 173" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grimace — merge conflict incoming (teeth grid)
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // scream-open (rm -rf in the wrong terminal)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // tongue-out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — the code review (green stream over the chin)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // eating / chewing — desk-snack cheeks (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  // disbelief wavy (who wrote this? …git blame says me)
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // deep-focus corner tongue (theme)
  () => `<path d="M106 166 h26" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 166 q10 2 8 9 q-8 3 -10 -4 Z" fill="#e5738a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // smug smirk — "it's not a bug, it's a feature" (theme)
  () => `<path d="M104 168 q16 8 32 -6" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M138 158 q4 2 3 6" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>`,
];

// HEADPHONES — around the neck. Mostly none. Takes (accent).
const HEADPHONES = [
  () => '',
  () => '',
  () => '',
  // black cans
  () => `<path d="M92 212 C94 232 146 232 148 212" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><rect x="80" y="202" width="16" height="24" rx="7" fill="#2b2f38" stroke="${S}" stroke-width="3"/><rect x="144" y="202" width="16" height="24" rx="7" fill="#2b2f38" stroke="${S}" stroke-width="3"/>`,
  // accent-colored cups
  (a) => `<path d="M92 212 C94 232 146 232 148 212" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><rect x="80" y="202" width="16" height="24" rx="7" fill="${a}" stroke="${S}" stroke-width="3"/><rect x="144" y="202" width="16" height="24" rx="7" fill="${a}" stroke="${S}" stroke-width="3"/>`,
  // retro silver band, orange foam pads
  () => `<path d="M90 210 C94 230 146 230 150 210" fill="none" stroke="#9aa4ac" stroke-width="4.5" stroke-linecap="round"/><circle cx="88" cy="214" r="9" fill="#e8833a" stroke="${S}" stroke-width="3"/><circle cx="152" cy="214" r="9" fill="#e8833a" stroke="${S}" stroke-width="3"/>`,
];

// ACCESSORY — desk-life props. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // floating </> snippet chip
  () => `<g transform="translate(36 54)"><rect x="-22" y="-14" width="44" height="28" rx="6" fill="#1c2430" stroke="${S}" stroke-width="2.5"/><g stroke="#3ddc84" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M-11 -6 L-16 0 L-11 6"/><path d="M11 -6 L16 0 L11 6"/><path d="M3 -8 L-3 8"/></g></g>`,
  // floating { } braces chip
  () => `<g transform="translate(204 54)"><rect x="-20" y="-14" width="40" height="28" rx="6" fill="#241c30" stroke="${S}" stroke-width="2.5"/><g stroke="#c39bf0" stroke-width="3" fill="none" stroke-linecap="round"><path d="M-6 -8 Q-11 -8 -11 -3 Q-11 0 -14 0 Q-11 0 -11 3 Q-11 8 -6 8"/><path d="M6 -8 Q11 -8 11 -3 Q11 0 14 0 Q11 0 11 3 Q11 8 6 8"/></g><circle cx="0" cy="0" r="1.8" fill="#c39bf0"/></g>`,
  // laptop lid across the bottom
  () => `<g stroke="${S}" stroke-width="3.5" stroke-linejoin="round"><path d="M58 240 L66 216 Q120 208 174 216 L182 240 Z" fill="#2e3440"/><circle cx="120" cy="226" r="7" fill="none" stroke="#9fb8d8" stroke-width="2.5"/><path d="M116 226 l3 3 l6 -6" fill="none" stroke="#9fb8d8" stroke-width="2.5"/></g>`,
  // steaming red mug
  () => `<g transform="translate(42 216)"><rect x="-16" y="-12" width="32" height="28" rx="4" fill="#d9503f" stroke="${S}" stroke-width="3"/><path d="M16 -6 a9 9 0 0 1 0 15" fill="none" stroke="${S}" stroke-width="3"/><path d="M-16 -12 h32" stroke="${S}" stroke-width="3"/><g fill="none" stroke="#9aa4ac" stroke-width="2.5" stroke-linecap="round"><path d="M-6 -18 q3 -5 0 -10"/><path d="M4 -18 q3 -5 0 -10"/></g></g>`,
  // the XL refactor mug
  () => `<g transform="translate(198 214)"><rect x="-19" y="-16" width="38" height="34" rx="5" fill="#3e6b8a" stroke="${S}" stroke-width="3"/><path d="M-19 -8 a10 10 0 0 0 0 18" fill="none" stroke="${S}" stroke-width="3"/><path d="M-19 -16 h38" stroke="${S}" stroke-width="3"/><path d="M-10 -2 h20 M-10 6 h20" stroke="#ffffff44" stroke-width="3"/><g fill="none" stroke="#9aa4ac" stroke-width="2.5" stroke-linecap="round"><path d="M-8 -22 q3 -5 0 -10"/><path d="M2 -22 q3 -5 0 -10"/><path d="M10 -22 q3 -6 0 -11"/></g></g>`,
  // energy drink can
  () => `<g transform="translate(44 210)"><rect x="-9" y="-20" width="18" height="40" rx="5" fill="#22303c" stroke="${S}" stroke-width="3"/><path d="M-9 -12 h18 M-9 12 h18" stroke="#3ddc84" stroke-width="2.5"/><path d="M2 -8 L-4 2 h5 L-2 10 L6 -2 h-5 Z" fill="#3ddc84" stroke="none"/><ellipse cx="0" cy="-20" rx="9" ry="3" fill="#9aa4ac" stroke="${S}" stroke-width="2"/></g>`,
  // rubber duck code reviewer
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><circle cx="197" cy="196" r="13" fill="#f7c948"/><circle cx="188" cy="180" r="9" fill="#f7c948"/><path d="M179 179 l-9 3 l9 4 Z" fill="#f08c28"/><path d="M196 194 q7 -4 9 2 q-4 5 -9 -2 Z" fill="#e8b93a" stroke-width="2"/></g><circle cx="186" cy="178" r="1.8" fill="${S}"/>`,
  // lanyard badge covered in stickers
  () => `<path d="M108 206 L114 222 M132 206 L126 222" stroke="#d64545" stroke-width="4"/><rect x="104" y="220" width="32" height="20" rx="3" fill="#f2f0ea" stroke="${S}" stroke-width="3"/><circle cx="112" cy="227" r="3" fill="#3ddc84"/><rect x="118" y="224" width="12" height="5" rx="2" fill="#5ac8fa"/><circle cx="126" cy="235" r="3" fill="#f0b429"/><rect x="108" y="232" width="9" height="4" rx="2" fill="#e05d5d"/>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="82" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.5"/><ellipse cx="158" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.5"/>`,
];

const CATS = {
  bg: BG,
  skin: SKIN,
  hairColor: HAIRC,
  hoodieColor: HOODIEC,
  shirtColor: SHIRTC,
  accentColor: ACCENTC,
  collar: COLLAR,
  hood: HOOD,
  hair: HAIR,
  brows: BROWS,
  eyes: EYES,
  undereye: UNDEREYE,
  glasses: GLASSES,
  nose: NOSE,
  mouth: MOUTH,
  headphones: HEADPHONES,
  accessory: ACCESSORY,
  blush: BLUSH,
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
  const hoodC = p('hoodieColor');
  const shirtC = p('shirtColor');
  const accentC = p('accentColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // A raised hood suppresses crown hair and drapes over the collar so the
  // whole thing reads as one hoodie.
  const hoodFrag = p('hood')(hoodC);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    p('collar')(hoodC, shirtC, accentC),
    ears(skin),
    head(skin),
    p('undereye')(),
    p('blush')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('glasses')(),
    hoodFrag ? '' : p('hair')(hairc),
    hoodFrag,
    p('headphones')(accentC),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
