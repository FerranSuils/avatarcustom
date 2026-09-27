/*!
 * "valkyrie" — seed-composed 2D avatar style. Norse valkyrie warriors with a
 * flat, bold-outline look. All parts authored on one template (viewBox
 * 0 0 240 240, face at cx=120) so every combination fits: a winged helmet (ONE
 * wide dome with feathered wings sweeping up from the temples), long warrior
 * braids framing the face, war-paint accents, scale/plate armor with a fur
 * mantle at the shoulders, and an avataaars-grade expression set with a battle
 * scream and war-cry. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('valkyrie');
const S = '#1a1712';
const W = 4;
const WINGFEATHER = '#eef1f4';

// Diverse, weathered warrior complexions.
const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#e8b98c'];
// Braid tones — blonde, red, brown and silver.
const HAIRC = ['#e6c878', '#caa14a', '#d9a441', '#b34a2a', '#c0392b', '#7a4a24', '#5b3a1e', '#3a2a1a', '#d9d0c0', '#b0b0b0'];
// Helmet / hardware metals: silver, iron, bronze.
const METAL = ['#c7cdd4', '#b0b7bf', '#9aa1a9', '#7f868e', '#c9a24b', '#b0813f', '#8f7a3e'];
// Fur mantle tones.
const FURC = ['#6b4f36', '#8a6a48', '#b0b0b0', '#d9d0c0', '#3a2a1a'];
// Valhalla gold, storm grey, aurora green, frost blue, battle red…
const BG = ['#d9b24a', '#c9a23c', '#e0c060', '#7a8590', '#5f6b78', '#8b97a3', '#2f7d5b', '#3aa06a', '#4a8f8f', '#6aa6c0', '#4a6fa0', '#8a2a2a', '#a33636', '#b9c4cf'];

// --- shared body geometry -------------------------------------------------
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="14" ry="19" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="14" ry="19" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M104 188 h32 v18 q-16 10 -32 0 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// A woven braid running from (x,y) downward for `len`.
const braid = (x, y, len, c) => {
  let s = `<rect x="${x - 8}" y="${y}" width="16" height="${len}" rx="8" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
  const n = Math.max(2, Math.floor(len / 16));
  for (let i = 0; i < n; i++) {
    const yy = y + 9 + (i * (len - 14)) / n;
    s += `<path d="M${x - 8} ${yy} Q${x} ${yy + 7} ${x + 8} ${yy}" fill="none" stroke="${S}" stroke-width="2.5"/>`;
  }
  return s;
};

// --- braided hair (always shown; helmet sits on top) -----------------------
const crownHair = (c) =>
  `<path d="M50 120 C50 70 82 42 120 42 C158 42 190 70 190 120 C190 98 172 84 152 88 C152 66 88 66 88 88 C68 84 50 98 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const HAIR = [
  // twin long braids
  (c) => crownHair(c) + braid(52, 110, 94, c) + braid(188, 110, 94, c),
  // twin braids under a woven coronet braid
  (c) => crownHair(c) + braid(56, 112, 88, c) + braid(184, 112, 88, c) +
    `<path d="M60 92 Q120 78 180 92" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/><path d="M62 90 Q120 78 178 90" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/>`,
  // one side braid, the other side loose
  (c) => crownHair(c) + braid(52, 112, 96, c) +
    `<path d="M188 96 C196 140 192 176 184 202 C180 188 176 172 172 156 C178 138 182 118 180 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // windswept mane with two thin front braids
  (c) => `<path d="M46 124 C46 72 82 40 120 40 C158 40 194 72 194 124 C194 100 176 84 152 88 C152 66 88 66 88 88 C64 84 46 100 46 124 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M48 112 C40 152 44 186 54 208 L72 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M192 112 C200 152 196 186 186 208 L168 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    braid(66, 118, 70, c) + braid(174, 118, 70, c),
  // high warrior tail with side braids
  (c) => crownHair(c) + `<path d="M120 42 C150 30 176 34 186 20 C180 44 168 54 150 58 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    braid(56, 116, 86, c) + braid(184, 116, 86, c),
];

// --- war paint (optional accents) ------------------------------------------
const WARPAINT = [
  () => '',
  () => '',
  // dark bars down the eyes
  () => `<g fill="#2a2a2a" opacity="0.68"><rect x="92" y="112" width="8" height="46" rx="3"/><rect x="140" y="112" width="8" height="46" rx="3"/></g>`,
  // red slashes on the cheeks
  () => `<g fill="#a33020" opacity="0.8"><path d="M82 140 h26 l-4 8 h-18 Z"/><path d="M158 140 h-26 l4 8 h18 Z"/></g>`,
  // dark band across the eyes
  () => `<rect x="72" y="116" width="96" height="18" fill="#1f1f1f" opacity="0.66"/>`,
  // blue rune marks on the cheeks
  () => `<g stroke="#2e6fb7" stroke-width="3" stroke-linecap="round" opacity="0.85" fill="none"><path d="M86 142 v14 M86 148 l8 -6 M154 142 v14 M154 148 l-8 -6"/></g>`,
];

// --- expression building blocks (avataaars-grade) --------------------------
const eyeO = (cx, r = 11) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx}" cy="127" r="5" fill="${S}"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 140 C${cx - 4} 150 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 150 ${cx} 140 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

const EYES = [
  // fierce steady gaze with heavy upper lids
  () => `<path d="M84 121 q14 -5 28 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(98, 9) + `<path d="M128 121 q14 -5 28 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142, 9),
  // round, determined
  () => eyeO(98, 11) + eyeO(142, 11),
  // hearts
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X
  () => xeye(98, 126) + xeye(142, 126),
  // crying
  () => eyeO(98, 10) + eyeO(142, 10) + tear(90) + tear(150),
  // wink
  () => `<path d="M86 126 q12 8 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142, 11),
  // squint-happy
  () => `<path d="M86 128 Q98 118 110 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 128 Q142 118 154 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => eyeO(97, 13) + eyeO(143, 13),
  // battle glare — narrowed slits, hard focus
  () => `<path d="M86 124 Q98 118 110 124 Q98 130 86 124 Z" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="124" r="4" fill="${S}"/><path d="M130 124 Q142 118 154 124 Q142 130 130 124 Z" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="124" r="4" fill="${S}"/>`,
  // side glance
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
];

const BROWS = [
  // angry V
  () => `<path d="M86 102 L110 110" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M154 102 L130 110" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // heavy flat
  () => `<path d="M84 106 h28" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M128 106 h28" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // furrowed
  () => `<path d="M86 103 Q98 104 110 109" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M154 103 Q142 104 130 109" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // gently arched
  () => `<path d="M86 106 q12 -6 24 0" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M130 106 q12 -6 24 0" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // one raised, skeptical
  () => `<path d="M86 104 h24" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 98 q12 -4 24 0" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M112 146 q8 6 16 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="113" cy="145" r="1.6" fill="${S}"/><circle cx="127" cy="145" r="1.6" fill="${S}"/>`,
];

// MOUTH — avataaars-grade set with a battle scream and war-cry theme.
// Index 8 (eating) takes the skin tone; the rest ignore it.
const MOUTH = [
  // grim set line
  () => `<path d="M104 168 q16 4 32 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // smile
  () => `<path d="M104 164 Q120 178 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big toothy grin
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  // war-cry — teeth bared in a roar (theme)
  () => `<path d="M102 158 Q120 154 138 158 Q134 184 120 186 Q106 184 102 158 Z" fill="#7a2233" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 161 h32" stroke="#fff" stroke-width="5"/><path d="M112 158 v6 M120 158 v7 M128 158 v6" stroke="${S}" stroke-width="1.5"/>`,
  // grimace — teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — one horn of mead too many
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // battle scream — huge dark open mouth (theme)
  () => `<path d="M100 154 Q120 144 140 154 Q146 180 120 194 Q94 180 100 154 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M106 158 h28" stroke="#fff" stroke-width="4"/><path d="M108 184 Q120 176 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // eating — puffed cheeks (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// --- winged helmet (ONE wide dome + feathered wings from the temples) ------
const helmDome = (c) =>
  `<path d="M54 96 C54 54 86 36 120 36 C154 36 186 54 186 96 C150 82 90 82 54 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const helmBand = (c) =>
  `<rect x="50" y="90" width="140" height="14" rx="7" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
// A feathered wing rising up-and-out from the temple. dir -1 left, +1 right.
const wing = (dir, c) =>
  `<g transform="translate(${120 + dir * 64} 92)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round" fill="${c}">` +
  [0, 1, 2, 3, 4].map((i) => `<path transform="rotate(${dir * (4 + i * 17)})" d="M0 0 C${dir * 7} -20 ${dir * 6} -44 0 -60 C${-dir * 8} -44 ${-dir * 7} -20 0 0 Z"/>`).join('') +
  `</g>`;
// A lower, swept-back wing.
const wingSwept = (dir, c) =>
  `<g transform="translate(${120 + dir * 62} 96)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round" fill="${c}">` +
  [0, 1, 2, 3].map((i) => `<path transform="rotate(${dir * (40 + i * 16)})" d="M0 0 C${dir * 7} -16 ${dir * 6} -34 0 -46 C${-dir * 8} -34 ${-dir * 7} -16 0 0 Z"/>`).join('') +
  `</g>`;

const HELMET = [
  // none — full braided hair shows
  () => '',
  // a slim circlet with a star gem (braids show)
  (c) => `<path d="M56 88 Q120 74 184 88 L182 98 Q120 86 58 98 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path transform="translate(120 86)" d="M0 -8 L2.5 -2 L9 -2 L4 2 L6 9 L0 5 L-6 9 L-4 2 L-9 -2 L-2.5 -2 Z" fill="#2e6fb7" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // winged helmet
  (c) => wing(-1, WINGFEATHER) + wing(1, WINGFEATHER) + helmDome(c) + helmBand(c),
  // winged helmet with a nose guard
  (c) => wing(-1, WINGFEATHER) + wing(1, WINGFEATHER) + helmDome(c) + helmBand(c) +
    `<path d="M113 100 L127 100 L124 140 Q120 146 116 140 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // winged helmet with a center ridge and rivets
  (c) => wing(-1, WINGFEATHER) + wing(1, WINGFEATHER) + helmDome(c) + helmBand(c) +
    `<path d="M120 40 L120 90" stroke="${S}" stroke-width="3" opacity="0.4"/><g fill="${S}"><circle cx="66" cy="97" r="2.4"/><circle cx="174" cy="97" r="2.4"/></g>`,
  // swept-wing helmet (lower feathers)
  (c) => wingSwept(-1, WINGFEATHER) + wingSwept(1, WINGFEATHER) + helmDome(c) + helmBand(c),
  // plain domed helm (no wings)
  (c) => helmDome(c) + helmBand(c) + `<path d="M120 38 L120 90" stroke="${S}" stroke-width="3" opacity="0.4"/>`,
];

// --- collar: scale/plate armor + fur mantle + shield hint ------------------
const shoulders = (c) =>
  `<path d="M28 240 C34 210 74 196 120 196 C166 196 206 210 212 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const scaleArmor = (c) => {
  let sc = `<g fill="none" stroke="${S}" stroke-width="2" opacity="0.6">`;
  for (let row = 0; row < 3; row++) {
    const y = 214 + row * 10;
    for (let x = 44; x <= 196; x += 16) {
      const ox = x + (row % 2 ? 8 : 0);
      if (ox <= 200) sc += `<path d="M${ox - 8} ${y} q8 8 16 0"/>`;
    }
  }
  sc += `</g>`;
  return shoulders(c) + sc;
};
const plateArmor = (c) =>
  shoulders(c) +
  `<path d="M120 198 L120 240" stroke="#00000026" stroke-width="6"/><path d="M60 216 q60 20 120 0" fill="none" stroke="#00000026" stroke-width="5"/><g fill="#00000033"><circle cx="70" cy="220" r="2.6"/><circle cx="170" cy="220" r="2.6"/></g>`;
const furTrim = (c) => {
  let t = `<g fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round">`;
  for (let x = 40; x <= 200; x += 20) t += `<path d="M${x - 12} 214 Q${x} 199 ${x + 12} 214 Q${x} 208 ${x - 12} 214 Z"/>`;
  t += `</g>`;
  return t;
};
const shieldHint = (c) =>
  `<g transform="translate(196 218)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><circle cx="0" cy="0" r="22" fill="#8a5a2a"/><circle cx="0" cy="0" r="22" fill="none" stroke="${c}" stroke-width="3"/><circle cx="0" cy="0" r="6" fill="${c}"/><g stroke="${c}" stroke-width="2"><path d="M0 -22 V-8 M0 22 V8 M-22 0 H-8 M22 0 H8"/></g></g>`;
const COLLAR = [
  (metal) => scaleArmor(metal),
  (metal) => plateArmor(metal),
  (metal, fur) => plateArmor(metal) + furTrim(fur),
  (metal, fur) => scaleArmor(metal) + furTrim(fur),
  (metal) => plateArmor(metal) + shieldHint(metal),
  (metal, fur) => scaleArmor(metal) + shieldHint(metal) + furTrim(fur),
];

// Optional Norse props by the shoulders.
const ACCESSORY = [
  () => '',
  () => '',
  // a spear tip rising at the side
  () => `<g transform="translate(206 154)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-3" y="-6" width="6" height="92" fill="#8a5a2a"/><path d="M0 -34 L10 -6 L0 2 L-10 -6 Z" fill="#c7cdd4"/></g>`,
  // a raven friend perched at the shoulder
  () => `<g transform="translate(38 186)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round" fill="#1c1c22"><ellipse cx="0" cy="0" rx="16" ry="11"/><circle cx="-12" cy="-8" r="8"/><path d="M-19 -9 L-31 -7 L-19 -3 Z" fill="#3a3220"/><path d="M11 2 L27 6 L13 10 Z"/></g><circle cx="-16" cy="-10" r="1.7" fill="#e0c060"/>`,
  // a drinking horn
  () => `<g transform="translate(44 208) rotate(16)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-24 -8 C-6 -14 16 -8 22 6 C10 4 -4 2 -18 6 C-24 4 -26 -2 -24 -8 Z" fill="#e6dcc0"/><ellipse cx="20" cy="4" rx="5" ry="7" fill="#caa14a"/><path d="M-24 -6 L-31 -8" stroke-width="4"/></g>`,
  // a round shield held at the side
  () => `<g transform="translate(40 212)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><circle cx="0" cy="0" r="26" fill="#9c6b3a"/><circle cx="0" cy="0" r="26" fill="none" stroke="#c7cdd4" stroke-width="3"/><circle cx="0" cy="0" r="7" fill="#c7cdd4"/><g stroke="#c7cdd4" stroke-width="2.5"><path d="M0 -26 V-9 M0 26 V9 M-26 0 H-9 M26 0 H9"/></g></g>`,
  // a glowing rune
  () => `<g transform="translate(200 152)"><circle cx="0" cy="0" r="16" fill="#2e6fb7" opacity="0.25"/><path d="M0 -12 V12 M0 -6 L8 -12 M0 2 L8 -4" stroke="#7fd0ff" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="0" cy="0" r="14" fill="none" stroke="#7fd0ff" stroke-width="1.5" opacity="0.6"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, metal: METAL, fur: FURC, hairColor: HAIRC, hair: HAIR, helmet: HELMET, warpaint: WARPAINT, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const metal = p('metal');
  const fur = p('fur');
  const hairc = p('hairColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('collar')(metal, fur),
    neck(skin),
    head(skin),
    ears(skin),
    p('warpaint')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('hair')(hairc),
    p('helmet')(metal),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
