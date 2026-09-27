/*!
 * "mothman" — seed-composed 2D avatar style. The cute-spooky cryptid Mothman.
 * Fuzzy grey/brown/charcoal/dusty-mauve moth-folk with big glowing RED eyes,
 * feathered antennae, a fuzzy fur ruff round the neck+cheeks and patterned
 * moth-wing tips peeking behind the shoulders. Everything is authored on the
 * shared template (viewBox 0 0 240 240, face at cx=120) so any wings + ruff +
 * antennae + expression line up. Avataaars-grade expressions. Generic cryptid.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('mothman');
const S = '#1c1822';
const W = 4;

// 12 fuzzy moth hides: greys, warm greys, mushroom browns, charcoal, dusty mauve.
const SKIN = ['#8a8a8a', '#9a9088', '#7d7a82', '#a89a8c', '#8a7a6a', '#6f6a6a', '#5f5a62', '#a78a95', '#b09a9a', '#7a6a5a', '#9a8a7a', '#6a6f6a'];
// 13 moody nocturnal grounds: midnight blue, foggy woods, dusk plum, eerie green…
const BG = ['#1a2338', '#232a4a', '#3a4a44', '#2e2740', '#4a3a1e', '#1e3a2a', '#2a3552', '#22232a', '#34424a', '#3a2a3a', '#1c2a20', '#33383f', '#423226'];

// Tonal helper — fur, wings and antennae stay in-family with the hide color.
const clamp = (x) => Math.max(0, Math.min(255, Math.round(x)));
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (f <= 1) { r *= f; g *= f; b *= f; }
  else { const t = f - 1; r += (255 - r) * t; g += (255 - g) * t; b += (255 - b) * t; }
  return `#${((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b)).toString(16).slice(1)}`;
};

// Draws a left-side fragment plus its mirror across the face center (x=120).
const mirror = (f) => `${f}<g transform="translate(240 0) scale(-1 1)">${f}</g>`;

const neck = (skin) =>
  `<path d="M104 196 L104 216 Q120 224 136 216 L136 196 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Expression building blocks (shared anchors: cy 126, cx 98 / 142).
const eyeO = (cx, r = 11) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="127" r="${(r * 0.46).toFixed(1)}" fill="${S}"/><circle cx="${cx - 2}" cy="123" r="2" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 140 C${cx - 4} 150 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 150 ${cx} 140 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;
// The signature: a big glowing RED moth eye — concentric reds fake the glow.
const redGlow = (cx, r = 12) =>
  `<circle cx="${cx}" cy="126" r="${r + 7}" fill="#ff2a2a" opacity="0.16"/>` +
  `<circle cx="${cx}" cy="126" r="${r + 3}" fill="#ff3838" opacity="0.34"/>` +
  `<circle cx="${cx}" cy="126" r="${r}" fill="#d81e1e" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx}" cy="126" r="${(r * 0.55).toFixed(1)}" fill="#ff6a6a"/>` +
  `<circle cx="${(cx - r * 0.3).toFixed(1)}" cy="${(126 - r * 0.3).toFixed(1)}" r="2.4" fill="#fff" opacity="0.9"/>`;

// SCENE — nocturnal backdrop touches drawn behind the moth. Mostly atmospheric,
// never over the face. A flat backgroundColor still fills the rect underneath.
const SCENE = [
  () => '',
  // full moon, top-right
  () => `<circle cx="202" cy="46" r="26" fill="#e9e6cf" opacity="0.9"/><g fill="#d3d0b6" opacity="0.6"><circle cx="194" cy="40" r="4"/><circle cx="210" cy="52" r="3.5"/><circle cx="200" cy="56" r="2.5"/></g>`,
  // scattered stars
  () => `<g fill="#f2ead0">${[[30, 40, 2], [60, 26, 1.6], [120, 20, 2], [180, 34, 1.6], [210, 90, 2], [24, 110, 1.6], [216, 150, 2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`,
  // drifting fog bands
  () => `<g fill="#ffffff" opacity="0.06"><rect x="0" y="150" width="240" height="34"/><rect x="0" y="196" width="240" height="28"/></g>`,
  // streetlight glow spilling from the top-left
  () => `<g><circle cx="40" cy="44" r="42" fill="#ffcf6b" opacity="0.12"/><circle cx="40" cy="44" r="26" fill="#ffdf8f" opacity="0.16"/></g>`,
  // crescent moon
  () => `<path d="M214 30 A24 24 0 1 0 214 78 A30 30 0 1 1 214 30 Z" fill="#e9e6cf" opacity="0.9"/>`,
];

// WINGS — patterned moth-wing tips peeking behind the shoulders (back layer).
// Takes (main, pattern) tones derived from the hide. Left tip is mirrored.
const wingEye = (x, y, wd) => `<circle cx="${x}" cy="${y}" r="7" fill="${wd}"/><circle cx="${x}" cy="${y}" r="3" fill="#f2ead2"/>`;
const WINGS = [
  // rounded wing with a margin band and an eyespot
  (wm, wd) => mirror(`<path d="M70 190 C40 182 12 196 8 224 C10 242 46 244 62 234 C74 227 76 206 70 190 Z" fill="${wm}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M16 214 Q40 226 58 214" fill="none" stroke="${wd}" stroke-width="6" stroke-linecap="round"/>` + wingEye(30, 222, wd)),
  // luna-moth long tail
  (wm, wd) => mirror(`<path d="M72 188 C44 184 18 194 12 212 C20 214 30 216 36 222 C30 236 26 250 32 252 L46 242 C52 232 62 226 68 218 C74 208 76 196 72 188 Z" fill="${wm}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M22 208 q22 8 40 -2" fill="none" stroke="${wd}" stroke-width="5" stroke-linecap="round"/>`),
  // angular striped underwing
  (wm, wd) => mirror(`<path d="M72 186 L16 200 L8 228 L42 240 L66 224 Z" fill="${wm}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g stroke="${wd}" stroke-width="3.5" stroke-linecap="round"><path d="M22 208 l42 -8"/><path d="M18 220 l46 -6"/><path d="M26 232 l40 -6"/></g>`),
  // scalloped edge with dots
  (wm, wd) => mirror(`<path d="M70 190 C46 184 18 192 10 214 Q20 220 12 230 Q26 230 22 240 Q36 236 42 244 C56 236 66 224 70 208 Z" fill="${wm}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g fill="${wd}"><circle cx="30" cy="212" r="3.5"/><circle cx="44" cy="222" r="3.5"/><circle cx="24" cy="228" r="3"/></g>`),
  // small folded wing
  (wm, wd) => mirror(`<path d="M66 196 C48 192 30 200 26 220 C24 234 42 240 54 232 C64 226 68 210 66 196 Z" fill="${wm}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M34 216 q16 6 28 -2" fill="none" stroke="${wd}" stroke-width="5" stroke-linecap="round"/>`),
  // big fanned wing with a heavy margin and eyespot
  (wm, wd) => mirror(`<path d="M74 182 C38 176 8 190 4 224 C8 246 50 248 68 236 C82 228 82 200 74 182 Z" fill="${wm}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M12 218 C32 232 54 232 68 220" fill="none" stroke="${wd}" stroke-width="7" stroke-linecap="round"/>` + wingEye(30, 214, wd)),
];

// RUFF — fuzzy moth-fur mane framing the neck+cheeks, drawn over the head edge.
const ruffArc = (fc, a0, a1, n, rad, r) => {
  let s = '';
  for (let i = 0; i <= n; i++) {
    const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180;
    s += `<circle cx="${(120 + rad * Math.cos(a)).toFixed(1)}" cy="${(126 + rad * Math.sin(a)).toFixed(1)}" r="${r}"/>`;
  }
  return `<g fill="${fc}" stroke="${S}" stroke-width="3" stroke-linejoin="round">${s}</g>`;
};
const ruffSpikes = (fc, a0, a1, n, rad, len, half) => {
  let s = '';
  for (let i = 0; i <= n; i++) {
    const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180;
    const c = Math.cos(a), si = Math.sin(a);
    s += `<path d="M${(120 + rad * c - si * half).toFixed(1)} ${(126 + rad * si + c * half).toFixed(1)} ` +
      `L${(120 + (rad + len) * c).toFixed(1)} ${(126 + (rad + len) * si).toFixed(1)} ` +
      `L${(120 + rad * c + si * half).toFixed(1)} ${(126 + rad * si - c * half).toFixed(1)} Z"/>`;
  }
  return `<g fill="${fc}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round">${s}</g>`;
};
const furCollar = (fc, y, bumps) => {
  let d = `M48 ${y}`;
  const w = 144 / bumps;
  for (let i = 0; i < bumps; i++) d += ` q${(w / 2).toFixed(1)} -14 ${w.toFixed(1)} 0`;
  return `<path d="${d} L192 240 L48 240 Z" fill="${fc}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
};
const RUFF = [
  // classic fluffy mane
  (fc) => furCollar(fc, 212, 7) + ruffArc(fc, -12, 192, 14, 78, 11),
  // spiky mane
  (fc) => furCollar(fc, 214, 9) + ruffSpikes(fc, -12, 192, 16, 74, 15, 7),
  // shaggy double-row mane
  (fc) => furCollar(fc, 208, 8) + ruffArc(fc, -16, 196, 12, 82, 13) + ruffArc(fc, -6, 186, 12, 70, 9),
  // tidy low ruff
  (fc) => furCollar(fc, 220, 6) + ruffArc(fc, 18, 162, 10, 76, 9),
];

// ANTENNAE — fuzzy feathered moth antennae with comb barbs and a club tip.
const antenna = (fc, nodes, tipR) => {
  const stalk = nodes.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
  let barbs = '';
  for (let i = 1; i < nodes.length; i++) {
    const [x, y] = nodes[i];
    const l = Math.max(3.5, 9 - (i - 1) * 1.2);
    barbs += `<path d="M${x} ${y} l${-l} ${(-l * 0.5).toFixed(1)}"/><path d="M${x} ${y} l${(-l * 0.45).toFixed(1)} ${-l}"/>`;
  }
  const [tx, ty] = nodes[nodes.length - 1];
  const left = `<g fill="none" stroke="${S}" stroke-linecap="round" stroke-linejoin="round"><g stroke-width="2.2">${barbs}</g><path d="${stalk}" stroke-width="3.4"/></g>` +
    `<circle cx="${tx}" cy="${ty}" r="${tipR}" fill="${fc}" stroke="${S}" stroke-width="2.4"/>`;
  return mirror(left);
};
const ANT = [
  // upright plume
  (c) => antenna(c, [[101, 50], [97, 40], [92, 30], [88, 21], [84, 13]], 4.5),
  // swept-out wide
  (c) => antenna(c, [[101, 51], [93, 43], [82, 38], [70, 33], [60, 28]], 4),
  // tall straight
  (c) => antenna(c, [[100, 51], [96, 39], [93, 27], [91, 16], [90, 8]], 4),
  // curled tip
  (c) => antenna(c, [[101, 51], [95, 41], [88, 34], [82, 30], [78, 34]], 5),
  // droopy
  (c) => antenna(c, [[101, 52], [95, 47], [87, 45], [80, 48], [75, 54]], 4.5),
  // short bushy
  (c) => antenna(c, [[102, 52], [99, 44], [95, 36], [92, 29]], 4.5),
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade set led by the iconic glowing RED moth eyes (0,1,2 and
// the winking 6 keep the red glow). Then hearts, dizzy, crying, squint, surprised…
const EYES = [
  // classic big glowing red
  () => redGlow(98) + redGlow(142),
  // menacing red glow under heavy slanted lids
  () => redGlow(98, 11) + redGlow(142, 11) + `<path d="M82 116 L110 123" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M158 116 L130 123" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // huge red glow with a cross glint
  () => redGlow(98, 15) + redGlow(142, 15) + `<g stroke="#fff" stroke-width="2" opacity="0.8" stroke-linecap="round"><path d="M98 118 v15 M91 126 h15"/><path d="M142 118 v15 M135 126 h15"/></g>`,
  // hearts
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X
  () => xeye(98, 126) + xeye(142, 126),
  // crying
  () => eyeO(98) + eyeO(142) + tear(90) + tear(150),
  // wink — one glowing red eye open
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + redGlow(142, 11),
  // squint-happy
  () => `<path d="M87 129 Q98 118 109 129" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 129 Q142 118 153 129" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content
  () => `<path d="M88 124 Q98 133 108 124" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 124 Q142 133 152 124" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="104" cy="127" r="5.5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="148" cy="127" r="5.5" fill="${S}"/>`,
];

// NOSE — subtle; mostly none. A tiny dark button or two moth nostril dots.
const NOSE = [
  () => '',
  () => '',
  () => `<ellipse cx="120" cy="146" rx="4.5" ry="3.2" fill="${S}"/>`,
  () => `<circle cx="114" cy="145" r="2" fill="${S}"/><circle cx="126" cy="145" r="2" fill="${S}"/>`,
];

// MOUTH — full avataaars-grade set. Index 5 vomit, 6 scream, 7 eating (takes
// skin), 11 is the themed little curled proboscis. Anchored ~y165.
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big toothy grin
  () => `<path d="M100 160 Q120 184 140 160 Z" fill="#3a2230" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 161 h32 l-3 9 q-13 4 -26 0 Z" fill="#fff"/><path d="M114 161 v9 M122 161 v10 M130 161 v9" stroke="${S}" stroke-width="1.4"/>`,
  // open laugh
  () => `<path d="M100 159 Q120 165 140 159 Q138 185 120 187 Q102 185 100 159 Z" fill="#3a1622" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 161 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace
  () => `<rect x="96" y="157" width="48" height="20" rx="7" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e0748a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — eerie green stream (index 5)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#3a2230" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // scream (index 6)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#2a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e0748a"/>`,
  // eating / chewing — puffed cheeks (takes skin, index 7)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // little curled proboscis (theme, index 11)
  () => `<path d="M110 163 q10 5 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M120 166 C120 180 134 182 134 171 C134 164 127 164 127 170" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="80" cy="150" rx="10" ry="5" fill="#c56b7a" opacity="0.45"/><ellipse cx="160" cy="150" rx="10" ry="5" fill="#c56b7a" opacity="0.45"/>`,
];

// ACCESSORY — cryptid props by the margins (things the moth is drawn to). None-heavy.
const ACCESSORY = [
  () => '',
  () => '',
  // a street-lamp it's drawn to (right edge)
  () => `<g stroke="${S}" stroke-width="3.5" stroke-linejoin="round"><rect x="214" y="82" width="6" height="158" fill="#565a61"/><path d="M217 82 C217 64 199 62 191 68" fill="none"/><path d="M181 60 h18 l-4 16 h-10 Z" fill="#3b3f46"/></g><circle cx="190" cy="70" r="16" fill="#ffe08a" opacity="0.28"/><circle cx="190" cy="70" r="7" fill="#fff3c0"/>`,
  // a generic road sign (left edge)
  () => `<g stroke="${S}" stroke-width="3.5" stroke-linejoin="round"><rect x="25" y="118" width="5" height="122" fill="#7c7c7c"/><rect x="8" y="116" width="36" height="22" rx="3" fill="#356a48"/></g><path d="M14 127 h20 M30 122 l6 5 -6 5" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  // a hanging lightbulb (top-left)
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M44 0 L44 40" fill="none"/><path d="M44 40 C34 40 33 56 44 60 C55 56 54 40 44 40 Z" fill="#fff3b0"/><rect x="38" y="59" width="12" height="7" rx="2" fill="#8a8a8a"/></g><circle cx="44" cy="50" r="20" fill="#fff3b0" opacity="0.22"/>`,
  // a little moth friend fluttering (top-left)
  () => `<g transform="translate(42 58)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><ellipse cx="-7" cy="1" rx="8" ry="6" fill="#cbab8e"/><ellipse cx="7" cy="1" rx="8" ry="6" fill="#cbab8e"/><ellipse cx="0" cy="0" rx="3" ry="7" fill="#54473a"/><path d="M-1 -6 l-3 -6 M1 -6 l3 -6" fill="none" stroke-width="2"/></g>`,
  // floating spores
  () => `<g fill="#dfeecf">${[[34, 66], [52, 120], [30, 168], [204, 96], [212, 156], [196, 206]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" opacity="0.75"/><circle cx="${x}" cy="${y}" r="8" opacity="0.14"/>`).join('')}</g>`,
];

const CATS = { bg: BG, skin: SKIN, scene: SCENE, wings: WINGS, ruff: RUFF, antennae: ANT, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, blush: BLUSH, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const bg = normColor(options.backgroundColor) || p('bg');
  const furc = shade(skin, 0.78);
  const antc = shade(skin, 0.68);
  const wingMain = shade(skin, 1.18);
  const wingPat = shade(skin, 0.6);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('scene')(),
    p('wings')(wingMain, wingPat),
    neck(skin),
    head(skin),
    p('ruff')(furc),
    p('blush')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('antennae')(antc),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
