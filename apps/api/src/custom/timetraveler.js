/*!
 * "timetraveler" — seed-composed 2D avatar style. Chrono-adventurers dashing
 * across the ages: brass-and-neon chrono goggles with glowing clock-face or
 * vortex lenses (worn over the eyes or pushed up on the brow), wild
 * time-tossed hair, Victorian-futurist waistcoats trimmed with circuitry, a
 * clock set into the forehead, and floating temporal props (pocket watch,
 * hourglass, lightning-in-a-bottle). Every part is authored on the shared
 * template (viewBox 0 0 240 240, face at cx=120) so any combination lines up.
 * Over-eye goggles suppress the eye render; brow goggles suppress the forehead
 * decal. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('timetraveler');
const S = '#241a12';
const W = 4;
const BRASS = '#c69a4c';
const BRASSD = '#8a6a2f';
const COPPER = '#b06a3a';

// ~12 skin tones, time-bleached + natural hair, temporal glow accents.
const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#e8b98c', '#4a2e1c'];
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#e6c878', '#e8e8e8', '#b8c4d0', '#9b59b6', '#5b6cc4'];
const GLOW = ['#4bd6ff', '#a86bff', '#ffcf3a', '#5fe08a', '#ff6bd0', '#7ad0ff'];
// Time-vortex blues/purples, clockwork gold, starfield navy, sepia past, neon future.
const BG = ['#25336b', '#2c2258', '#3a2b62', '#1e2a5a', '#4a3b1f', '#6b5320', '#141428', '#0e1230', '#5a4632', '#6d5340', '#2a1440', '#124055', '#3b1a52'];
const WAISTC = ['#3a2c4e', '#4a2f2f', '#2f3a4a', '#3f3a2a', '#2e3f36', '#43354a', '#5a4632'];
const ACCENTC = ['#c69a4c', '#4bd6ff', '#a86bff', '#d64545', '#5fe08a', '#e0a000'];

const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

// Reusable brass cog / gear centred at (cx,cy).
const cog = (cx, cy, r, fill, teeth = 8, sw = 1.5) => {
  let t = '';
  for (let i = 0; i < teeth; i++) t += `<rect x="-2.2" y="${(-(r + 4)).toFixed(1)}" width="4.4" height="6" rx="1" transform="rotate(${(360 / teeth * i).toFixed(1)})"/>`;
  return `<g transform="translate(${cx} ${cy})" stroke="${S}" stroke-width="${sw}" stroke-linejoin="round"><g fill="${fill}">${t}</g><circle r="${r}" fill="${fill}"/><circle r="${(r / 2.6).toFixed(1)}" fill="${S}"/></g>`;
};

// Archimedean spiral centred at (cx,cy) — the time vortex.
const spiral = (cx, cy, turns, maxR, color, sw) => {
  let d = `M${cx} ${cy}`;
  const steps = turns * 16;
  for (let i = 1; i <= steps; i++) {
    const a = (i / 16) * Math.PI * 2;
    const rr = (maxR * i) / steps;
    d += ` L${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`;
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
};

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

// A glowing clock-face lens: brass ring, glowing glass, 12 ticks + two hands.
const clockLens = (cx, cy, r, glow) => {
  let ticks = '';
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    const x1 = cx + (r - 3) * Math.cos(a), y1 = cy + (r - 3) * Math.sin(a);
    const x2 = cx + (r - 6) * Math.cos(a), y2 = cy + (r - 6) * Math.sin(a);
    ticks += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}"/>`;
  }
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${BRASS}" stroke="${S}" stroke-width="${W}"/>` +
    `<circle cx="${cx}" cy="${cy}" r="${(r - 3).toFixed(1)}" fill="${glow}"/>` +
    `<circle cx="${cx}" cy="${cy}" r="${(r - 3).toFixed(1)}" fill="#ffffff" opacity="0.16"/>` +
    `<g stroke="${S}" stroke-width="1.4" stroke-linecap="round" opacity="0.75">${ticks}</g>` +
    `<path d="M${cx} ${cy} L${cx} ${(cy - r + 6).toFixed(1)}" stroke="${S}" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M${cx} ${cy} L${(cx + r - 8).toFixed(1)} ${(cy + 1).toFixed(1)}" stroke="${S}" stroke-width="2" stroke-linecap="round"/>` +
    `<circle cx="${cx}" cy="${cy}" r="2" fill="${S}"/>`;
};
// A swirling vortex lens.
const vortexLens = (cx, cy, r, glow) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${BRASS}" stroke="${S}" stroke-width="${W}"/>` +
  `<circle cx="${cx}" cy="${cy}" r="${(r - 3).toFixed(1)}" fill="#12081f"/>` +
  spiral(cx, cy, 3, r - 4, glow, 2.2) +
  `<circle cx="${cx}" cy="${cy}" r="2" fill="#ffffff"/>`;
const goggleStrap =
  `<path d="M78 122 C70 118 62 120 56 128 M162 122 C170 118 178 120 184 128" fill="none" stroke="${BRASSD}" stroke-width="6" stroke-linecap="round"/>` +
  `<rect x="116" y="121" width="8" height="9" rx="2" fill="${BRASSD}"/>`;

// BGFX — behind-the-head temporal effects. Takes the glow accent.
const BGFX = [
  () => '',
  () => '',
  // time-vortex swirl
  (g) => `<g opacity="0.55">${spiral(120, 118, 4, 152, g, 6)}${spiral(120, 118, 4, 140, '#ffffff', 1.6)}</g>`,
  // drifting clockwork gears
  (g) => `<g opacity="0.32">${cog(42, 58, 26, BRASS, 10, 2)}${cog(200, 178, 30, COPPER, 12, 2)}${cog(206, 58, 15, BRASSD, 8, 2)}</g>`,
  // starfield with sparkles
  (g) => `<g fill="#ffffff" opacity="0.85">${[[30, 40], [60, 26], [200, 36], [214, 92], [36, 150], [24, 96], [212, 150], [190, 22], [80, 18], [16, 200], [224, 208]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${x % 3 ? 1.6 : 2.4}"/>`).join('')}</g>` +
    `<g fill="${g}" opacity="0.9">${[[46, 70], [198, 122], [30, 190]].map(([x, y]) => `<path d="M${x} ${y - 5} L${x + 1.4} ${y - 1.4} L${x + 5} ${y} L${x + 1.4} ${y + 1.4} L${x} ${y + 5} L${x - 1.4} ${y + 1.4} L${x - 5} ${y} L${x - 1.4} ${y - 1.4} Z"/>`).join('')}</g>`,
  // sepia sun rays
  (g) => `<g stroke="#d9b98a" stroke-width="7" opacity="0.22" stroke-linecap="round">${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => `<path d="M120 118 L${(120 + 220 * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(118 + 220 * Math.sin(a * Math.PI / 180)).toFixed(1)}"/>`).join('')}</g>`,
  // neon-future perspective grid
  (g) => `<g stroke="${g}" stroke-width="1.5" opacity="0.4">${[168, 182, 196, 210, 224, 238].map((y) => `<path d="M0 ${y} H240"/>`).join('')}${[-40, 0, 40, 80, 120, 160, 200, 240, 280].map((x) => `<path d="M${x} 168 L${(120 + (x - 120) * 3).toFixed(1)} 240"/>`).join('')}</g><path d="M0 168 H240" stroke="${g}" stroke-width="2.5" opacity="0.7"/>`,
];

// HAIR — wild time-tossed manes (8+). Takes the hair colour.
const HAIR = [
  // windswept, blown to one side
  (c) => `<path d="M50 122 C46 66 82 40 120 40 C160 40 196 66 190 120 C190 96 178 84 162 88 C176 74 150 60 120 66 C126 54 96 58 90 84 C70 80 52 98 50 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // spiky, energised
  (c) => `<path d="M50 120 L64 70 L82 100 L96 56 L116 96 L126 52 L146 98 L162 64 L178 104 L190 120 C190 78 160 40 120 40 C80 40 50 78 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // wild mad-scientist frizz
  (c) => `<path d="M50 110 C40 80 44 54 60 44 C54 62 58 72 66 78 C60 60 70 40 88 36 C82 52 84 62 92 68 C92 48 108 34 120 34 C132 34 148 48 148 68 C156 62 158 52 152 36 C170 40 180 60 174 78 C182 72 186 62 180 44 C196 54 200 80 190 110 C180 92 60 92 50 110 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // long flowing with side locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z"/><path d="M50 108 C42 152 46 186 54 206 C62 194 64 178 68 158 C60 140 56 122 58 110 Z"/><path d="M190 108 C198 152 194 186 186 206 C178 194 176 178 172 158 C180 140 184 122 182 110 Z"/></g>`,
  // undercut, volume on top
  (c) => `<path d="M60 112 C58 66 88 44 120 44 C152 44 184 66 182 112 C176 100 166 96 158 98 C154 84 132 78 118 80 C104 82 96 90 92 100 C84 96 70 100 60 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // adventurer's top-knot
  (c) => `<circle cx="120" cy="30" r="15" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 L120 58" stroke="${S}" stroke-width="${W}"/><path d="M58 116 C58 74 86 46 120 46 C154 46 182 74 182 116 C182 98 168 86 150 88 C150 72 90 72 90 88 C72 86 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // slicked back with motion streaks
  (c) => `<path d="M56 116 C56 70 86 44 120 44 C154 44 184 70 184 116 C184 100 176 92 164 92 C168 78 150 72 120 72 C90 72 72 78 76 92 C64 92 56 100 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g stroke="${S}" stroke-width="1.5" opacity="0.35" fill="none">${[74, 92, 110, 128, 146, 164].map((x) => `<path d="M${x} 74 C${x - 4} 90 ${x - 4} 100 ${x - 6} 110"/>`).join('')}</g>`,
  // tousled short crop
  (c) => `<path d="M54 116 C54 66 86 44 120 44 C156 44 186 66 186 116 C186 98 176 88 164 92 C168 80 150 78 138 84 C142 74 122 72 112 82 C116 72 92 74 88 90 C80 84 62 92 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // pompadour quiff
  (c) => `<path d="M60 112 C56 70 86 42 122 42 C150 42 178 58 184 92 C186 104 182 112 182 112 C176 98 164 92 150 94 C150 78 96 74 92 100 C84 96 68 100 60 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 42 C136 40 150 46 156 58 C142 50 128 50 118 56 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // worried, uneven
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // determined, angled in
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised, high arch
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade set (dizzy X-X = temporal sickness).
const EYES = [
  () => eyeO(98) + eyeO(142),
  // hearts — awestruck by history
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — temporal sickness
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
  // side glance — scanning the timeline
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // sleepy half-lidded
  () => `<path d="M86 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M89 131 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M130 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M133 131 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — full avataaars-grade set (index 5 vomit, 6 scream, 7 eating takes skin).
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
  // vomit — time-sick (index 5)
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
  // awe / gasp — witnessing the ages (theme)
  () => `<ellipse cx="120" cy="169" rx="9" ry="11" fill="#7a2233" stroke="${S}" stroke-width="4"/><ellipse cx="120" cy="166" rx="4.5" ry="4" fill="#e5738a" opacity="0.7"/>`,
];

// CHRONO GOGGLES — over the eyes (suppress eyes) or pushed up on the brow.
const GOGGLES = [
  () => '',
  () => '',
  // over the eyes — clock-face lenses
  (g) => clockLens(98, 126, 20, g) + clockLens(142, 126, 20, g) + goggleStrap,
  // over the eyes — vortex lenses
  (g) => vortexLens(98, 126, 20, g) + vortexLens(142, 126, 20, g) + goggleStrap,
  // over the eyes — clock lenses with mounted cogs
  (g) => clockLens(98, 126, 19, g) + clockLens(142, 126, 19, g) + goggleStrap + cog(170, 118, 7, COPPER) + cog(70, 134, 6, BRASS),
  // pushed up on the brow — clock lenses
  (g) => `<rect x="54" y="95" width="132" height="12" rx="6" fill="${COPPER}" stroke="${S}" stroke-width="3"/>` + clockLens(97, 100, 14, g) + clockLens(143, 100, 14, g),
  // pushed up on the brow — vortex lenses
  (g) => `<rect x="54" y="95" width="132" height="12" rx="6" fill="${BRASSD}" stroke="${S}" stroke-width="3"/>` + vortexLens(97, 100, 14, g) + vortexLens(143, 100, 14, g),
];
const GOGGLES_COVERS = new Set([2, 3, 4]);
const GOGGLES_UP = new Set([5, 6]);

// FOREHEAD — a clock or glow set into the brow (suppressed by brow goggles).
const FOREHEAD = [
  () => '',
  () => '',
  // third-eye clock
  (g) => clockLens(120, 100, 11, g),
  // temporal glow gem
  (g) => `<circle cx="120" cy="100" r="8" fill="${g}" stroke="${S}" stroke-width="3"/><circle cx="120" cy="100" r="8" fill="#ffffff" opacity="0.2"/><circle cx="117" cy="97" r="2" fill="#ffffff" opacity="0.8"/>`,
  // brass gear rivet
  () => cog(120, 100, 8, BRASS),
];

// COLLAR — Victorian-futurist waistcoats + circuitry. Takes (waistcoat, accent).
const shoulders = (c) => `<path d="M50 240 L54 204 C84 222 156 222 186 204 L190 240 Z" fill="${c}"/>`;
const COLLAR = [
  // waistcoat, cravat, brass buttons + a circuit trace
  (w, a) => gw(shoulders(w)) +
    `<path d="M104 208 L120 236 L136 208" fill="none" stroke="${S}" stroke-width="3"/>` +
    `<path d="M112 206 Q120 216 128 206 L124 226 Q120 230 116 226 Z" fill="${a}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<g fill="${BRASS}" stroke="${S}" stroke-width="1.5"><circle cx="120" cy="230" r="3"/><circle cx="120" cy="238" r="3"/></g>` +
    `<path d="M150 214 v10 h8" fill="none" stroke="${a}" stroke-width="1.5" opacity="0.8"/><circle cx="150" cy="214" r="2" fill="${a}"/>`,
  // high-collar coat with glowing seams
  (w, a) => gw(shoulders(w) + `<path d="M100 206 Q120 200 140 206 L146 222 L94 222 Z" fill="#00000033"/>`) +
    `<path d="M120 210 V240" stroke="${S}" stroke-width="2.5"/>` +
    `<path d="M110 216 V240 M130 216 V240" stroke="${a}" stroke-width="1.5" opacity="0.7"/>`,
  // bandolier of tiny gears
  (w, a) => gw(shoulders(w)) +
    `<path d="M66 212 L180 240" stroke="#5a3d2b" stroke-width="10" stroke-linecap="round"/>` +
    cog(96, 220, 6, BRASS) + cog(120, 228, 7, COPPER) + cog(146, 235, 6, BRASS),
  // explorer's wrapped scarf
  (w, a) => gw(shoulders(w) + `<path d="M96 206 Q120 214 144 206 L150 226 Q120 240 90 226 Z" fill="${a}"/>`) +
    `<path d="M96 212 q24 8 48 0" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
  // futurist gorget with a power core
  (w, a) => gw(shoulders(w) + `<path d="M98 206 Q120 214 142 206 L138 226 Q120 232 102 226 Z" fill="#9aa4b3"/>`) +
    `<g fill="${BRASSD}"><circle cx="106" cy="212" r="1.8"/><circle cx="134" cy="212" r="1.8"/></g>` +
    `<circle cx="120" cy="220" r="5" fill="${a}" stroke="${S}" stroke-width="2"/>`,
  // plain waistcoat with a watch chain
  (w, a) => gw(shoulders(w)) +
    `<path d="M120 206 L120 240" stroke="${S}" stroke-width="2.5"/>` +
    `<path d="M110 214 Q120 226 132 218" fill="none" stroke="${BRASS}" stroke-width="2.5"/><circle cx="132" cy="218" r="3.5" fill="${BRASS}" stroke="${S}" stroke-width="1.5"/>`,
];

// ACCESSORY — floating temporal props in the corners. Takes the glow accent.
const ACCESSORY = [
  () => '',
  () => '',
  // glowing pocket watch on a chain (top-left)
  (g) => `<g transform="translate(34 40)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M6 -14 Q-8 6 2 22" fill="none" stroke="${BRASS}" stroke-width="2"/><circle cx="6" cy="30" r="15" fill="${BRASS}"/><circle cx="6" cy="30" r="10" fill="${g}"/><circle cx="6" cy="30" r="10" fill="#ffffff" opacity="0.15"/><rect x="2" y="12" width="8" height="6" rx="2" fill="${BRASSD}"/><path d="M6 30 V22 M6 30 L12 32" stroke="${S}" stroke-width="1.5" stroke-linecap="round"/></g>`,
  // hourglass (top-right)
  (g) => `<g transform="translate(206 44)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-14" y="-16" width="28" height="6" rx="2" fill="${BRASS}"/><rect x="-14" y="28" width="28" height="6" rx="2" fill="${BRASS}"/><path d="M-11 -10 L11 -10 L2 9 L11 28 L-11 28 L-2 9 Z" fill="#12081f"/><path d="M-9 -8 L9 -8 L1 8 Z" fill="${g}" opacity="0.85"/><path d="M-6 26 L6 26 L1 14 Z" fill="${g}" opacity="0.85"/></g>`,
  // floating mini clock (bottom-left)
  (g) => `<g transform="translate(32 182)">${clockLens(0, 0, 15, g)}</g>`,
  // lightning-in-a-bottle (bottom-right)
  (g) => `<g transform="translate(208 172)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-11" y="-14" width="22" height="34" rx="8" fill="#bfe0e4" opacity="0.55"/><rect x="-11" y="-14" width="22" height="34" rx="8" fill="none"/><rect x="-5" y="-22" width="10" height="9" rx="2" fill="${COPPER}"/><path d="M2 -8 L-6 4 L0 4 L-4 16 L8 0 L1 0 Z" fill="${g}" stroke="${g}" stroke-width="1"/></g>`,
  // gear cluster (top-right)
  (g) => `<g transform="translate(210 42)">${cog(0, 0, 12, BRASS, 10)}${cog(16, 14, 8, COPPER, 8)}</g>`,
];

const CATS = {
  bg: BG, skin: SKIN, hairColor: HAIRC, glow: GLOW, waistcoat: WAISTC, accent: ACCENTC,
  bgFx: BGFX, hair: HAIR, brows: BROWS, eyes: EYES, goggles: GOGGLES, nose: NOSE,
  mouth: MOUTH, collar: COLLAR, forehead: FOREHEAD, accessory: ACCESSORY,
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
  const glow = p('glow');
  const waist = p('waistcoat');
  const accent = p('accent');
  const bg = normColor(options.backgroundColor) || p('bg');
  const goggI = idx(seed, 'goggles', GOGGLES.length);
  const coversEyes = GOGGLES_COVERS.has(goggI);
  const gogglesUp = GOGGLES_UP.has(goggI);
  // Brow goggles occupy the forehead, so the forehead decal steps aside.
  const foreheadFrag = gogglesUp ? '' : p('forehead')(glow);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('bgFx')(glow),
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(waist, accent),
    p('brows')(),
    coversEyes ? '' : p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('hair')(hairc),
    foreheadFrag,
    GOGGLES[goggI](glow),
    p('accessory')(glow),
  ];
  return svgDoc(options.size, layers);
}
