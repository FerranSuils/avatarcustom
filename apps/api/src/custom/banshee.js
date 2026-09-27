/*!
 * "banshee" — seed-composed 2D avatar style. Wailing banshee spirits: pale
 * spectral faces with a faint glow, long ethereal hair streaming up-and-out,
 * hollow glowing eyes, and a translucent shroud dissolving into drifting wisps.
 * The WAIL is the signature. All parts authored on one template (viewBox
 * 0 0 240 240, face at cx=120) so every combination fits. Expression-rich
 * (avataaars-grade). Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('banshee');
const S = '#3a3550';
const W = 4;
const GLOW = '#9fe8e0';
const CORE = '#e8fffb';

// Pale spectral "skin" — ghost white, pale blue, grey-green, translucent lilac.
const SKIN = ['#f4f7fb', '#e9f0f7', '#dce8f0', '#d6e6e2', '#cfe0dd', '#dfe0ee', '#e6dcf0', '#d8d2e6', '#cfd8e0', '#e0e8e6', '#c8d4dc'];
// Streaming ethereal hair — white, grey, pale blue, grey-green, lilac-white.
const HAIRC = ['#ffffff', '#f0f4fb', '#dbe6f2', '#c4d4e6', '#b8c8dc', '#cdd6e0', '#d8e8e4', '#c0d0cc', '#e8e0f2'];
// Shroud / veil / gown cloth — pale mourning greys, faded blue and lilac.
const VEILC = ['#dfe4ee', '#cdd4e0', '#bcc4d2', '#aab2c4', '#9aa2b6', '#b6bccc', '#c6ccd8', '#a2aabe', '#8f96ac'];
// Graveyard night, moonlit fog, moor grey, spectral teal, deep purple.
const BG = ['#1a2130', '#232b3c', '#2b3446', '#3a4152', '#4a5263', '#26343a', '#2e4a4a', '#1f3a3a', '#2a2340', '#342a4e', '#1e2536', '#3b3550', '#141a26'];

const neck = (skin) => `<path d="M106 194 L106 214 Q120 222 134 214 L134 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="12" ry="17" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="12" ry="17" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
// A gaunt spectral head with a pointed chin.
const head = (skin) =>
  `<path d="M120 44 C173 44 187 90 187 126 C187 172 156 208 120 210 C84 208 53 172 53 126 C53 90 67 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Hollow-eye building blocks.
const socket = (cx) =>
  `<ellipse cx="${cx}" cy="126" rx="9" ry="12" fill="#182130"/>` +
  `<ellipse cx="${cx}" cy="126" rx="9" ry="12" fill="none" stroke="${GLOW}" stroke-width="2" opacity="0.7"/>`;
const glowCore = (cx, r = 3.5) => `<circle cx="${cx}" cy="126" r="${r}" fill="${CORE}"/>`;
const ghostTear = (cx) =>
  `<path d="M${cx} 138 C${cx - 4} 156 ${cx - 4} 176 ${cx} 196 C${cx + 4} 176 ${cx + 4} 156 ${cx} 138 Z" fill="${GLOW}" opacity="0.55" stroke="${GLOW}" stroke-width="1.5"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e88ac0" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${GLOW}" stroke-width="5" stroke-linecap="round"/>`;

// Ethereal sheen overlaid on the smoother hair variants.
const sheen = `<path d="M96 60 C88 78 86 98 92 116" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.3"/><path d="M144 60 C152 78 154 98 148 116" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.3"/>`;
const hairFill = (d, c) => `<path d="${d}" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

// BACKDROP — gothic scenery drawn behind everything (light-on-dark, faint).
const BACKDROP = [
  () => '',
  () => '',
  // pale full moon
  () => `<circle cx="120" cy="44" r="42" fill="#e8ecf2" opacity="0.13"/><circle cx="120" cy="44" r="30" fill="#e8ecf2" opacity="0.1"/>`,
  // graveyard headstones
  () => `<g fill="#0a0e16" opacity="0.5"><path d="M20 240 L20 205 Q20 192 33 192 Q46 192 46 205 L46 240 Z"/><path d="M52 240 L52 214 L74 214 L74 240 Z"/><path d="M196 240 L196 200 Q196 188 208 188 Q220 188 220 200 L220 240 Z"/></g>`,
  // bats in the corners
  () => `<g fill="#0a0e16" opacity="0.45"><path d="M28 50 q7 -7 14 0 q7 -7 14 0 q-5 7 -14 7 q-9 0 -14 -7 Z"/><path d="M188 66 q6 -6 12 0 q6 -6 12 0 q-4 6 -12 6 q-8 0 -12 -6 Z"/></g>`,
  // low fog bank
  () => `<g fill="#c8d2dc" opacity="0.1"><ellipse cx="120" cy="210" rx="120" ry="26"/><ellipse cx="70" cy="188" rx="70" ry="16"/><ellipse cx="180" cy="196" rx="66" ry="14"/></g>`,
  // bare branches reaching in from the corners
  () => `<g fill="none" stroke="#0a0e16" stroke-width="3" opacity="0.4" stroke-linecap="round"><path d="M0 40 C20 44 30 30 34 14 M18 42 C24 32 22 20 16 10 M30 40 C40 34 52 34 62 24"/><path d="M240 60 C222 62 214 50 210 36 M228 60 C232 50 230 40 224 32"/></g>`,
];

// BODY — a translucent shroud/gown dissolving into drifting wisps (behind the
// head). Takes the veil color.
const BODY = [
  // straight gown, torn hem
  (c) => `<path d="M88 182 C74 200 62 220 58 240 L182 240 C178 220 166 200 152 182 Q120 198 88 182 Z" fill="${c}" opacity="0.82" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g fill="${c}" opacity="0.6"><path d="M58 240 L66 220 L74 240 Z"/><path d="M74 240 L82 224 L92 240 Z"/><path d="M150 240 L158 224 L166 240 Z"/><path d="M166 240 L174 220 L182 240 Z"/></g>`,
  // gown drifting to one side
  (c) => `<path d="M92 182 C72 202 48 218 30 238 L150 240 C150 216 150 198 150 182 Q120 196 92 182 Z" fill="${c}" opacity="0.82" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // three long trailing wisps
  (c) => `<g fill="${c}" opacity="0.8" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M96 184 C86 210 76 226 64 240 L92 240 C96 220 100 202 108 188 Z"/><path d="M112 190 C110 212 108 228 112 240 L128 240 C132 228 130 212 128 190 Z"/><path d="M144 184 C154 210 164 226 176 240 L148 240 C144 220 140 202 132 188 Z"/></g>`,
  // wide misty gown
  (c) => `<path d="M80 180 C60 200 46 220 44 240 L196 240 C194 220 180 200 160 180 Q120 200 80 180 Z" fill="${c}" opacity="0.7" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g fill="#ffffff" opacity="0.12"><ellipse cx="120" cy="232" rx="80" ry="12"/></g>`,
];

// HAIR — long ethereal hair, always present, streaming up and out. Takes color.
const HAIR = [
  // long wavy streaming down both sides
  (c) => hairFill('M52 120 C48 66 84 40 120 40 C156 40 192 66 188 120 C188 96 172 82 150 86 C150 66 90 66 90 86 C68 82 52 96 52 120 Z', c)
    + hairFill('M52 110 C40 150 42 186 54 210 C64 196 66 178 70 156 C60 140 54 124 58 108 Z', c)
    + hairFill('M188 110 C200 150 198 186 186 210 C176 196 174 178 170 156 C180 140 186 124 182 108 Z', c) + sheen,
  // wild upward floating flames of hair
  (c) => hairFill('M56 116 C56 78 86 56 120 56 C154 56 184 78 184 116 C178 104 168 98 156 100 C156 88 84 88 84 100 C72 98 62 104 56 116 Z', c)
    + `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M64 100 C54 60 60 34 74 20 C74 48 84 72 92 92 Z"/><path d="M96 92 C88 50 98 26 112 16 C110 46 116 70 122 90 Z"/><path d="M128 90 C126 46 140 24 154 20 C148 48 150 72 152 92 Z"/><path d="M158 96 C160 56 176 38 188 30 C180 58 176 78 172 100 Z"/></g>`,
  // wind-blown, all streaming to one side
  (c) => hairFill('M52 118 C50 64 84 40 120 40 C158 40 192 66 188 118 C188 96 172 82 150 86 C150 66 90 66 88 86 C70 82 54 96 52 118 Z', c)
    + hairFill('M56 96 C28 96 12 84 4 70 C20 78 40 78 58 74 C34 88 18 104 12 124 C34 108 58 102 78 108 Z', c),
  // center-parted long with two big side streams
  (c) => hairFill('M52 120 C50 64 84 40 120 40 C156 40 190 64 188 120 C188 98 174 84 158 86 L124 88 L120 96 L116 88 L82 86 C66 84 52 98 52 120 Z', c)
    + hairFill('M54 112 C42 152 46 190 60 212 L78 204 C68 178 64 150 70 116 Z', c)
    + hairFill('M186 112 C198 152 194 190 180 212 L162 204 C172 178 176 150 170 116 Z', c) + sheen,
  // messy floating tendrils all around
  (c) => hairFill('M54 116 C54 74 86 50 120 50 C154 50 186 74 186 116 C180 102 168 96 156 98 C156 84 84 84 84 98 C72 96 60 102 54 116 Z', c)
    + `<g fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"><path d="M60 92 C40 78 30 60 30 40"/><path d="M84 74 C74 50 76 34 86 20"/><path d="M120 66 C120 42 116 28 108 16"/><path d="M156 74 C166 50 164 34 154 20"/><path d="M180 92 C200 78 210 60 210 40"/></g><g fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"><path d="M60 92 C40 78 30 60 30 40"/><path d="M84 74 C74 50 76 34 86 20"/><path d="M120 66 C120 42 116 28 108 16"/><path d="M156 74 C166 50 164 34 154 20"/><path d="M180 92 C200 78 210 60 210 40"/></g>`,
  // very long straight curtains down past the shoulders
  (c) => hairFill('M52 116 C52 66 84 42 120 42 C156 42 188 66 188 116 C182 102 172 96 158 98 C158 84 82 84 82 98 C68 96 58 102 52 116 Z', c)
    + hairFill('M52 108 L52 226 Q66 232 80 226 L74 108 Z', c)
    + hairFill('M188 108 L188 226 Q174 232 160 226 L166 108 Z', c) + sheen,
  // upswept swirling side crests
  (c) => hairFill('M54 118 C50 70 84 42 120 42 C156 42 190 70 186 118 C186 96 170 82 150 86 C150 66 90 66 90 86 C70 82 54 96 54 118 Z', c)
    + `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M50 92 C30 70 34 44 56 34 C48 52 54 70 70 82 Z"/><path d="M190 92 C210 70 206 44 184 34 C192 52 186 70 170 82 Z"/></g>` + sheen,
  // short spiky spectral wisps
  (c) => hairFill('M58 114 C58 78 88 58 120 58 C152 58 182 78 182 114 C176 102 166 96 156 98 C156 86 84 86 84 98 C74 96 64 102 58 114 Z', c)
    + `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M70 92 L60 68 L84 86 Z"/><path d="M96 82 L90 56 L112 78 Z"/><path d="M124 78 L130 54 L146 80 Z"/><path d="M150 84 L166 62 L162 90 Z"/></g>`,
  // a huge voluminous mane with trailing locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><circle cx="72" cy="80" r="26"/><circle cx="104" cy="58" r="28"/><circle cx="140" cy="58" r="28"/><circle cx="170" cy="80" r="26"/><path d="M46 130 C40 92 70 58 120 58 C170 58 200 92 194 130 C194 108 176 92 152 94 C152 76 88 76 88 94 C64 92 46 108 46 130 Z"/><path d="M46 120 C34 168 40 200 54 222 L74 212 C62 184 58 150 64 118 Z"/><path d="M194 120 C206 168 200 200 186 222 L166 212 C178 184 182 150 176 118 Z"/></g>` + sheen,
];

// UNDEREYE — gaunt hollows below the eyes, optional.
const UNDEREYE = [
  () => '',
  () => '',
  () => `<ellipse cx="98" cy="138" rx="11" ry="5" fill="#5a6472" opacity="0.3"/><ellipse cx="142" cy="138" rx="11" ry="5" fill="#5a6472" opacity="0.3"/>`,
  () => `<path d="M86 136 q12 6 24 0" fill="none" stroke="#5a6472" opacity="0.35" stroke-width="4" stroke-linecap="round"/><path d="M130 136 q12 6 24 0" fill="none" stroke="#5a6472" opacity="0.35" stroke-width="4" stroke-linecap="round"/>`,
];

// BROWS — faint, drawn in the stroke color so they read on pale skin.
const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // worried, pleading
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // raised / anguished
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // angled, wrathful
  () => `<path d="M88 103 l22 5" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 l22 -5" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thin high arch
  () => `<path d="M85 102 q13 -6 26 -2" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M129 100 q13 -4 26 2" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// EYES — hollow glowing sockets (signature) + the avataaars-grade set (hearts,
// dizzy, crying with streaming ghost-tears, wink, squint, surprised, closed,
// side-glance) + a blazing hollow flare.
const EYES = [
  // hollow glowing sockets
  () => socket(98) + glowCore(98) + socket(142) + glowCore(142),
  // smitten spectral hearts
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X
  () => xeye(98, 126) + xeye(142, 126),
  // crying — hollow eyes streaming long ghost-tears
  () => socket(98) + glowCore(98) + socket(142) + glowCore(142) + ghostTear(94) + ghostTear(146),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${GLOW}" stroke-width="4" stroke-linecap="round"/>` + socket(142) + glowCore(142),
  // squint-happy (closed upward arcs, glowing)
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${GLOW}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${GLOW}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised, wide hollow
  () => `<ellipse cx="98" cy="126" rx="11" ry="14" fill="#182130"/><ellipse cx="98" cy="126" rx="11" ry="14" fill="none" stroke="${GLOW}" stroke-width="2" opacity="0.7"/><circle cx="98" cy="126" r="3" fill="${CORE}"/><ellipse cx="142" cy="126" rx="11" ry="14" fill="#182130"/><ellipse cx="142" cy="126" rx="11" ry="14" fill="none" stroke="${GLOW}" stroke-width="2" opacity="0.7"/><circle cx="142" cy="126" r="3" fill="${CORE}"/>`,
  // closed, content arcs
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${GLOW}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${GLOW}" stroke-width="4" stroke-linecap="round"/>`,
  // side-glance (glowing cores shifted)
  () => socket(98) + `<circle cx="103" cy="127" r="3.5" fill="${CORE}"/>` + socket(142) + `<circle cx="147" cy="127" r="3.5" fill="${CORE}"/>`,
  // blazing hollow flare
  () => `<circle cx="98" cy="126" r="14" fill="${GLOW}" opacity="0.25"/>` + socket(98) + glowCore(98, 4.5) + `<path d="M98 108 v-5 M80 126 h-5 M116 126 h5 M98 144 v5" stroke="${GLOW}" stroke-width="1.5" opacity="0.6"/>` + `<circle cx="142" cy="126" r="14" fill="${GLOW}" opacity="0.25"/>` + socket(142) + glowCore(142, 4.5) + `<path d="M142 108 v-5 M124 126 h-5 M160 126 h5 M142 144 v5" stroke="${GLOW}" stroke-width="1.5" opacity="0.6"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 130 q-5 10 -2 14 q3 3 6 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  () => `<path d="M114 145 q-3 -3 0 -5 M126 145 q3 -3 0 -5" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  () => `<path d="M120 128 v16" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// MOUTH — full avataaars-grade set. Takes (skin) for the eating variant. Index 2
// is the signature WAIL; index 5 is an ectoplasm-vomit.
const MOUTH = [
  // faint smile
  () => `<path d="M106 164 Q120 176 134 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // open laugh
  () => `<path d="M102 160 Q120 166 138 160 Q136 184 120 186 Q104 184 102 160 Z" fill="#141a26" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M106 162 q14 4 28 0 l-2 6 q-12 3 -24 0 Z" fill="#c8d2dc" opacity="0.6"/>`,
  // WAIL — the signature scream (huge vertical maw + sound-waves) (index 2)
  () => `<ellipse cx="120" cy="172" rx="16" ry="24" fill="#141a26" stroke="${S}" stroke-width="4"/><ellipse cx="120" cy="162" rx="9" ry="6" fill="#3a4456" opacity="0.6"/><g stroke="${GLOW}" stroke-width="2" fill="none" opacity="0.6" stroke-linecap="round"><path d="M90 152 q-10 4 -14 14"/><path d="M150 152 q10 4 14 14"/></g>`,
  // grimace — teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#eef3f7" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#c98bb0" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // ectoplasm vomit — spectral stream over the chin (index 5)
  () => `<path d="M104 158 Q120 150 136 158 Q136 172 120 176 Q104 172 104 158 Z" fill="#243040" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`
    + `<path d="M110 165 C107 178 106 190 109 199 Q120 206 131 199 C134 190 133 178 130 165 Q120 172 110 165 Z" fill="#8fe0b0" opacity="0.8" stroke="${GLOW}" stroke-width="2.5" stroke-linejoin="round"/>`
    + `<circle cx="108" cy="204" r="3" fill="#8fe0b0" opacity="0.8"/><circle cx="132" cy="202" r="2.6" fill="#8fe0b0" opacity="0.8"/>`,
  // gaping moan — a tall dark oval
  () => `<ellipse cx="120" cy="170" rx="10" ry="16" fill="#141a26" stroke="${S}" stroke-width="4"/>`,
  // eating / chewing — hollow spectral cheeks (takes skin) (index 7)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // wailing wide (theme) — a broad open cry with sound-waves
  () => `<path d="M98 158 Q120 150 142 158 Q140 186 120 190 Q100 186 98 158 Z" fill="#141a26" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 182 Q120 172 132 182 Q120 188 108 182 Z" fill="#c98bb0" opacity="0.7"/><g stroke="${GLOW}" stroke-width="2" fill="none" opacity="0.5" stroke-linecap="round"><path d="M86 156 q-8 4 -10 12"/><path d="M154 156 q8 4 10 12"/></g>`,
];

// VEIL — a sheer mourning veil, drawn translucent over the hair (never hides
// the face). Takes the veil color.
const VEIL = [
  () => '',
  () => '',
  () => '',
  // sheer veil draping over the crown and down the sides
  (c) => `<path d="M60 70 C60 44 88 30 120 30 C152 30 180 44 180 70 C180 120 176 170 168 210 L156 206 C162 168 164 120 160 78 C150 62 90 62 80 78 C76 120 78 168 84 206 L72 210 C64 170 60 120 60 70 Z" fill="${c}" stroke="#eef4ff" stroke-width="2" stroke-linejoin="round" opacity="0.42"/>`,
  // tattered mourning veil, torn hem
  (c) => `<path d="M64 68 C64 42 90 30 120 30 C150 30 176 42 176 68 C176 110 172 150 164 190 L158 178 L150 194 L142 180 L134 196 L126 180 L120 196 L114 180 L106 196 L98 180 L90 194 L82 178 L76 190 C68 150 64 110 64 68 Z" fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round" opacity="0.5"/>`,
  // a thin mourning circlet with a dark gem
  (c) => `<path d="M60 78 Q120 58 180 78" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M60 78 Q120 58 180 78" fill="none" stroke="#eef4ff" stroke-width="1.5" opacity="0.5"/><path d="M120 62 l6 8 l-6 8 l-6 -8 Z" fill="#2a2340" stroke="${c}" stroke-width="1.5"/>`,
];

// COLLAR — a tattered shroud at the neck (drawn in front, at the throat).
const COLLAR = [
  () => '',
  // high tattered collar, torn points
  (c) => `<path d="M96 206 L88 232 L100 224 L104 240 L116 226 L120 240 L124 226 L136 240 L140 224 L152 232 L144 206 Q120 218 96 206 Z" fill="${c}" opacity="0.9" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // draped veil collar
  (c) => `<path d="M92 204 C92 224 106 236 120 236 C134 236 148 224 148 204 Q120 216 92 204 Z" fill="${c}" opacity="0.55" stroke="#eef4ff" stroke-width="2" stroke-linejoin="round"/>`,
  // ragged wrap
  (c) => `<path d="M84 206 Q120 218 156 206 L152 220 Q120 230 88 220 Z" fill="${c}" opacity="0.9" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M88 220 l-8 10 M152 220 l8 10" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  // dissolving wispy collar
  (c) => `<g fill="${c}" opacity="0.7" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M98 206 Q120 216 142 206 L138 226 Q120 234 102 226 Z"/></g><g fill="${c}" opacity="0.4"><circle cx="86" cy="224" r="4"/><circle cx="78" cy="232" r="3"/><circle cx="154" cy="224" r="4"/><circle cx="162" cy="232" r="3"/></g>`,
];

// ACCESSORY — a spectral companion or prop (soul wisp, raven, cracked mirror,
// mist, mourning candle). Fixed colors.
const ACCESSORY = [
  () => '',
  () => '',
  // a floating soul wisp
  () => `<g transform="translate(196 90)"><circle cx="0" cy="0" r="10" fill="#bdeee6" opacity="0.5"/><path d="M-5 6 C-6 16 0 20 0 28 C0 20 6 16 5 6 Z" fill="#bdeee6" opacity="0.4"/><circle cx="-2" cy="-2" r="4" fill="#e8fffb" opacity="0.85"/></g>`,
  // a perched raven
  () => `<g transform="translate(190 196)" fill="#0d1016" stroke="${S}" stroke-width="2" stroke-linejoin="round"><ellipse cx="0" cy="0" rx="16" ry="10"/><circle cx="12" cy="-8" r="7"/><path d="M18 -10 l10 -2 l-8 5 Z" fill="#3a3020"/><path d="M-14 2 l-14 4 l12 4 Z"/><circle cx="14" cy="-9" r="1.4" fill="#d0d0d0"/></g>`,
  // a cracked hand mirror
  () => `<g transform="translate(48 200)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><ellipse cx="0" cy="-4" rx="16" ry="20" fill="#aebfc8"/><ellipse cx="0" cy="-4" rx="16" ry="20" fill="none" stroke="#7a5a2a" stroke-width="4"/><rect x="-4" y="16" width="8" height="20" rx="3" fill="#7a5a2a"/><path d="M-2 -18 L2 -6 L-4 2 L4 8" fill="none" stroke="#3a4450" stroke-width="1.6"/></g>`,
  // drifting mist
  () => `<g fill="#d0dae2" opacity="0.16"><ellipse cx="80" cy="214" rx="60" ry="16"/><ellipse cx="168" cy="222" rx="56" ry="14"/><ellipse cx="120" cy="230" rx="90" ry="16"/></g>`,
  // a mourning candle
  () => `<g transform="translate(196 206)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-7" y="0" width="14" height="34" rx="3" fill="#e6e0d2"/><ellipse cx="0" cy="-2" rx="10" ry="10" fill="#ffd27a" opacity="0.18" stroke="none"/><path d="M0 -14 C-6 -6 -6 0 0 2 C6 0 6 -6 0 -14 Z" fill="#ffd27a" stroke="none"/><path d="M0 -8 C-3 -4 -3 0 0 1 C3 0 3 -4 0 -8 Z" fill="#fff6d0" stroke="none"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, veilColor: VEILC, backdrop: BACKDROP, body: BODY, undereye: UNDEREYE, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, hair: HAIR, veil: VEIL, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const veilc = p('veilColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('backdrop')(),
    `<ellipse cx="120" cy="130" rx="84" ry="94" fill="${skin}" opacity="0.16"/>`,
    p('body')(veilc),
    ears(skin),
    head(skin),
    p('collar')(veilc),
    p('undereye')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('hair')(hairc),
    p('veil')(veilc),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
