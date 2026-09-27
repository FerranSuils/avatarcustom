/*!
 * "necromancer" — seed-composed 2D avatar style. Gaunt dark sorcerers of the
 * undeath arts: a hollow-cheeked living face (NOT a bare skull) framed by a deep
 * dark hood, with sunken sockets that glow with a sickly green/violet undeath
 * light. All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits. A full hood frames the face and hides the lank hair;
 * a bone circlet / skull crown or "none" lets the lank hair show. Expression-rich
 * (avataaars-grade mouths and eyes, incl. a cackling laugh and a scream). Add
 * entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('necromancer');
const S = '#15121c'; // deep purple-black outline
const W = 4;
const H = '#0a0710'; // hollow void (sockets, mouth interiors, cowl shadow)
const BONE = '#dad3c0';

// Gaunt undead flesh: pale ash, bone grey, grey-green, sickly green, corpse
// teal, pallid lavender + a couple of still-living tones.
const SKIN = ['#e4e7e1', '#d6dcd0', '#c8d1bd', '#bcc8a9', '#b3c0b8', '#c3bcd0', '#aeb6a4', '#9fb0a2', '#b9ada0', '#e6d2b8', '#caa079', '#9c6f4e'];
// Lank, greasy hair — dark greys and dead purples, plus an elder grey/white.
const HAIRC = ['#20202a', '#2b2733', '#3a3340', '#1a1a1f', '#4a4550', '#5b5560', '#6a6270', '#8a8290', '#c9c3cf'];
// Undeath glow: toxic greens, violets, cold cyan, corpse-fire yellow.
const GLOW = ['#57ff8a', '#3ef2a0', '#8affc0', '#b45cff', '#c98aff', '#8f7bff', '#4dd9ff', '#d6ff5a'];
// Deep dark hood cloth: black, charcoal, grave-purple, midnight, gloom-green.
const HOODC = ['#141018', '#1b1622', '#22182c', '#191a24', '#12161a', '#241d30', '#0f1414', '#2a2136'];
// Moody backdrops: crypt green, void purple, blood, bone grey, midnight.
const BG = ['#14211a', '#101020', '#1d1226', '#241016', '#20242a', '#0d1512', '#181422', '#22202c', '#101a20', '#231a12', '#0e0e14', '#1a1420', '#12241e'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M104 190 L104 214 Q120 222 136 214 L136 190 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Always-on gaunt modelling: sunken eye hollows, hollow cheeks and gaunt temple
// shadows, painted as soft translucent darkening over the flesh.
const gaunt =
  `<ellipse cx="98" cy="126" rx="18" ry="15" fill="#00000026"/>` +
  `<ellipse cx="142" cy="126" rx="18" ry="15" fill="#00000026"/>` +
  `<path d="M76 138 Q86 168 102 180 Q86 162 82 136 Z" fill="#0000001f"/>` +
  `<path d="M164 138 Q154 168 138 180 Q154 162 158 136 Z" fill="#0000001f"/>` +
  `<path d="M94 152 Q90 132 98 116 Q94 136 102 154 Z" fill="#00000016"/>` +
  `<path d="M146 152 Q150 132 142 116 Q146 136 138 154 Z" fill="#00000016"/>`;

// A framed hood: an outer cowl silhouette with an inner face opening cut out
// (fill-rule evenodd) so the gaunt flesh shows through and the rim outlines it.
const FACEHOLE = 'M120 58 C92 58 76 90 76 128 C76 170 96 202 120 202 C144 202 164 170 164 128 C164 90 148 58 120 58 Z';
const hood = (outer, c) =>
  `<path fill-rule="evenodd" d="${outer} ${FACEHOLE}" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

// Glowing sunken eye helpers (shared anchors cy126, cx 98 / 142).
const glowEye = (cx, g, r) => {
  const R = r || 5.5;
  return `<ellipse cx="${cx}" cy="126" rx="${R + 4}" ry="${R + 5}" fill="${H}"/>` +
    `<circle cx="${cx}" cy="126" r="${R + 5}" fill="${g}" opacity="0.2"/>` +
    `<circle cx="${cx}" cy="126" r="${R}" fill="${g}"/>` +
    `<circle cx="${cx - 1.6}" cy="124" r="1.6" fill="#fff"/>`;
};
const xEye = (cx, g) =>
  `<ellipse cx="${cx}" cy="126" rx="10" ry="11" fill="${H}"/>` +
  `<path d="M${cx - 7} 119 L${cx + 7} 133 M${cx + 7} 119 L${cx - 7} 133" stroke="${g}" stroke-width="5" stroke-linecap="round"/>`;
const heartEye = (cx, g) =>
  `<path d="M${cx} 134 C${cx - 11} 125 ${cx - 10} 114 ${cx - 4.5} 114 C${cx - 2} 114 ${cx - 0.5} 116 ${cx} 118.5 C${cx + 0.5} 116 ${cx + 2} 114 ${cx + 4.5} 114 C${cx + 10} 114 ${cx + 11} 125 ${cx} 134 Z" fill="${g}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`;
const tearG = (cx, g) =>
  `<path d="M${cx} 138 C${cx - 4} 149 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 149 ${cx} 138 Z" fill="${g}" opacity="0.85" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`;

// HOOD — the signature. Five full framing hoods (hide hair), a bone circlet and
// a skull crown (show hair), and a bare "none". Takes (c, g); g lights any gem.
const HOOD = [
  // classic peaked cowl
  (c) => hood('M120 14 C68 14 42 54 40 104 C38 152 44 210 44 240 L196 240 C196 210 202 152 200 104 C198 54 172 14 120 14 Z', c),
  // tall witch-peak with a drooping tip
  (c) => hood('M120 8 C64 14 42 56 40 106 C38 156 44 208 44 240 L196 240 C196 208 202 156 200 106 C198 56 176 14 120 8 Z', c) +
    `<path d="M120 8 q-5 12 -1 24" fill="none" stroke="${S}" stroke-width="2" opacity="0.3"/>`,
  // wide slouched cowl
  (c) => hood('M120 22 C58 20 34 60 32 108 C30 158 36 210 34 240 L206 240 C204 210 210 158 208 108 C206 60 182 20 120 22 Z', c),
  // tattered ragged hem
  (c) => hood('M120 14 C68 14 42 54 40 104 C38 152 44 210 44 240 L56 228 L68 240 L80 228 L92 240 L104 228 L116 240 L128 228 L140 240 L152 228 L164 240 L176 228 L188 240 L196 240 C196 210 202 152 200 104 C198 54 172 14 120 14 Z', c),
  // high-collared cowl with draped side folds
  (c) => hood('M120 16 C66 16 44 56 42 106 C40 154 46 208 46 240 L194 240 C194 208 200 154 198 106 C196 56 174 16 120 16 Z', c) +
    `<path d="M66 70 Q56 150 70 232" fill="none" stroke="${S}" stroke-width="2" opacity="0.25"/><path d="M174 70 Q184 150 170 232" fill="none" stroke="${S}" stroke-width="2" opacity="0.25"/>`,
  // bone circlet with a glowing gem (shows hair)
  (c, g) => `<path d="M72 106 Q120 92 168 106 L166 116 Q120 102 74 116 Z" fill="${BONE}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<circle cx="120" cy="99" r="8" fill="${g}" opacity="0.3"/><path d="M120 92 l6 8 l-6 6 l-6 -6 Z" fill="${g}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>` +
    `<path d="M92 103 l0 -9 M148 103 l0 -9" stroke="${BONE}" stroke-width="4" stroke-linecap="round"/>`,
  // crown of little skulls (shows hair)
  (c, g) => `<path d="M70 110 Q120 92 170 110 L168 118 Q120 104 72 118 Z" fill="${BONE}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    [[92, 96], [120, 90], [148, 96]].map(([x, y]) =>
      `<circle cx="${x}" cy="${y}" r="7" fill="${BONE}" stroke="${S}" stroke-width="2"/><circle cx="${x - 2.6}" cy="${y}" r="1.6" fill="${H}"/><circle cx="${x + 2.6}" cy="${y}" r="1.6" fill="${H}"/>`).join(''),
  // none — lank hair shows
  () => '',
];
const HOOD_COVERS = [true, true, true, true, true, false, false, false];

// HAIR — lank, greasy strands, shown only when the hood does not cover. Takes (c).
const HAIR = [
  // long lank centre-part with hanging side curtains
  (c) => `<path d="M56 122 C54 74 84 46 120 46 C156 46 186 74 184 122 C184 102 168 86 150 90 C150 72 90 72 90 90 C72 86 56 102 56 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M56 112 C48 154 50 196 58 220 L74 214 C66 184 64 152 68 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M184 112 C192 154 190 196 182 220 L166 214 C174 184 176 152 172 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // thin balding wisps, receding
  (c) => `<path d="M64 116 C64 84 90 60 120 60 C150 60 176 84 176 116 C170 104 156 96 140 98 C138 84 102 84 100 98 C84 96 70 104 64 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long straight, framing to the shoulders
  (c) => `<path d="M54 120 C54 72 84 44 120 44 C156 44 186 72 186 120 L186 214 L170 214 C176 176 176 130 172 116 C160 92 80 92 68 116 C64 130 64 176 70 214 L54 214 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // slicked widow's peak
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C176 100 160 92 150 96 C150 78 130 74 120 88 C110 74 90 78 90 96 C80 92 64 100 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // wild frizzed strands
  (c) => `<path d="M50 122 L60 78 L78 104 L92 66 L110 100 L120 62 L130 100 L148 66 L162 104 L180 78 L190 122 C190 84 160 48 120 48 C80 48 50 84 50 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // side-swept fringe over one brow
  (c) => `<path d="M56 120 C56 72 84 44 120 44 C160 44 186 74 184 118 C176 98 156 90 140 96 C120 70 84 74 72 100 C64 104 58 112 56 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M140 96 C122 104 106 112 98 118 L106 96 Z" fill="${c}" stroke="${S}" stroke-width="2"/>`,
  // long elder hair to the chest
  (c) => `<path d="M52 124 C52 72 84 44 120 44 C156 44 188 72 188 124 L184 224 L168 224 C176 180 176 132 170 118 C158 96 82 96 70 118 C64 132 64 180 72 224 L56 224 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

const BROWS = [
  // furrowed, angled inward
  () => `<path d="M84 108 L110 116" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M156 108 L130 116" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thin flat
  () => `<path d="M86 108 h22" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M132 108 h22" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // raised manic arch
  () => `<path d="M86 104 q12 -8 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 102 q12 -6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // worried
  () => `<path d="M86 106 q12 5 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 q12 -4 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // heavy bushy
  () => `<path d="M84 107 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 107 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // sparse wisps
  () => `<path d="M88 108 h16" stroke="${S}" stroke-width="3" stroke-linecap="round" opacity="0.8"/><path d="M136 108 h16" stroke="${S}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>`,
];

// EYES — sunken glowing-undeath set. Takes (g), the undeath glow colour.
const EYES = [
  // glowing undeath eyes (theme)
  (g) => glowEye(98, g) + glowEye(142, g),
  // smitten hearts
  (g) => heartEye(98, g) + heartEye(142, g),
  // dizzy X-X
  (g) => xEye(98, g) + xEye(142, g),
  // weeping ectoplasm
  (g) => glowEye(98, g) + glowEye(142, g) + tearG(93, g) + tearG(147, g),
  // wink
  (g) => `<path d="M88 127 q10 7 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + glowEye(142, g),
  // squint-happy, faint glow
  (g) => `<path d="M87 129 Q98 119 109 129" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 129 Q142 119 153 129" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="126" r="2.5" fill="${g}" opacity="0.7"/><circle cx="142" cy="126" r="2.5" fill="${g}" opacity="0.7"/>`,
  // surprised wide
  (g) => glowEye(98, g, 8) + glowEye(142, g, 8),
  // closed content
  (g) => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  (g) => `<ellipse cx="98" cy="126" rx="10" ry="11" fill="${H}"/><ellipse cx="142" cy="126" rx="10" ry="11" fill="${H}"/><circle cx="103" cy="126" r="5" fill="${g}"/><circle cx="147" cy="126" r="5" fill="${g}"/><circle cx="101.5" cy="124" r="1.5" fill="#fff"/><circle cx="145.5" cy="124" r="1.5" fill="#fff"/>`,
];

const NOSE = [
  // thin gaunt bridge
  () => `<path d="M120 130 q-5 13 -2 18 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // shadowed nostrils
  () => `<path d="M114 146 q-1 4 1 6 M126 146 q1 4 -1 6" stroke="${H}" stroke-width="3.5" stroke-linecap="round" fill="none"/><path d="M114 148 q6 5 12 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // bony triangle
  () => `<path d="M120 132 L112 150 L128 150 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // skull-ish nasal shadow
  () => `<path d="M120 140 C116 146 111 148 111 152 C111 155 116 156 120 153 C124 156 129 155 129 152 C129 148 124 146 120 140 Z" fill="${H}" opacity="0.85"/>`,
];

// MOUTH — avataaars-grade set. Takes (skin) for the puffed eating variant.
// Index 6 is vomit (soul-bile), index 7 is a scream.
const MOUTH = [
  // faint smile
  () => `<path d="M104 165 Q120 180 136 165" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // cackling laugh (theme) — open with upper teeth
  () => `<path d="M100 160 Q120 166 140 160 Q138 188 120 190 Q102 188 100 160 Z" fill="#3a0f18" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#e9e4d5"/><path d="M112 162 v7 M120 162 v8 M128 162 v7" stroke="${S}" stroke-width="1.2"/>`,
  // serious flat line
  () => `<path d="M105 168 h30" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grimace — teeth grid
  () => `<rect x="96" y="158" width="48" height="19" rx="7" fill="#e9e4d5" stroke="${S}" stroke-width="3.5"/><path d="M108 158 v19 M120 158 v19 M132 158 v19" stroke="${S}" stroke-width="1.8"/><path d="M96 168 h48" stroke="${S}" stroke-width="1.8"/>`,
  // tongue out
  () => `<path d="M104 163 Q120 176 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#7bbf5a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — sickly green soul-bile stream (index 6)
  () => `<path d="M104 158 Q120 150 136 158 Q136 172 120 176 Q104 172 104 158 Z" fill="#2a0f18" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M110 165 C107 178 106 190 109 199 Q120 207 131 199 C134 190 133 178 130 165 Q120 172 110 165 Z" fill="#8fdf5f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#6fc244"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#6fc244"/>` +
    `<circle cx="108" cy="205" r="3" fill="#8fdf5f" stroke="${S}" stroke-width="2"/><circle cx="132" cy="203" r="2.6" fill="#8fdf5f" stroke="${S}" stroke-width="2"/>`,
  // scream — huge dark open mouth (index 7)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#2a0710" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#7a2233"/>`,
  // eating / muttering an incantation (takes skin)
  (c) => `<circle cx="95" cy="161" r="12" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="12" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 168 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // cold smirk
  () => `<path d="M106 167 q14 6 28 -3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // gritted rictus (theme)
  () => `<path d="M100 162 Q120 158 140 162 L138 172 Q120 176 102 172 Z" fill="#e9e4d5" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M100 167 h40 M110 160 v12 M120 159 v13 M130 160 v12" stroke="${S}" stroke-width="1.6"/>`,
];

// COLLAR — tattered dark robe with bone pauldrons and skull clasps. Takes (c),
// the robe colour (matches the hood cloth).
const shoulders = (c) => `<path d="M38 240 C46 210 82 196 120 196 C158 196 194 210 202 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const bonePauldron = (x, flip) =>
  `<g transform="translate(${x} 204)${flip ? ' scale(-1 1)' : ''}"><path d="M0 -6 C-22 -6 -30 8 -28 24 L4 24 Z" fill="${BONE}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M-22 2 q-2 8 0 16 M-12 -2 q-3 12 0 22" fill="none" stroke="${S}" stroke-width="1.5" opacity="0.6"/></g>`;
const COLLAR = [
  // tattered V-collar
  (c) => shoulders(c) + `<path d="M92 198 L120 226 L148 198 L156 214 L146 240 L94 240 L84 214 Z" fill="${H}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // robe + left bone pauldron
  (c) => shoulders(c) + bonePauldron(74, false) + `<path d="M104 200 L120 220 L136 200 L142 240 L98 240 Z" fill="${H}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // robe + skull clasp at the throat
  (c) => shoulders(c) + `<path d="M96 198 L120 216 L144 198 L150 240 L90 240 Z" fill="${H}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<g transform="translate(120 210)"><circle cx="0" cy="0" r="9" fill="${BONE}" stroke="${S}" stroke-width="2"/><rect x="-5" y="6" width="10" height="6" rx="1.5" fill="${BONE}" stroke="${S}" stroke-width="1.5"/><circle cx="-3" cy="-1" r="1.8" fill="${H}"/><circle cx="3" cy="-1" r="1.8" fill="${H}"/></g>`,
  // high ragged collar with bone spikes
  (c) => shoulders(c) + `<path d="M84 202 L96 216 L104 202 L114 218 L120 204 L126 218 L136 202 L144 216 L156 202 L162 220 Q120 236 78 220 Z" fill="${H}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<g fill="${BONE}" stroke="${S}" stroke-width="1.5">${[[92, 200], [120, 196], [148, 200]].map(([x, y]) => `<path d="M${x - 4} ${y + 8} L${x} ${y - 6} L${x + 4} ${y + 8} Z"/>`).join('')}</g>`,
  // robe + double bone pauldrons
  (c) => shoulders(c) + bonePauldron(74, false) + bonePauldron(166, true) + `<path d="M104 202 L120 218 L136 202 L140 240 L100 240 Z" fill="${H}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

// STAFF — a caster's implement rising behind a shoulder. Mostly none. Takes (g).
const STAFF = [
  () => '',
  () => '',
  // skull-topped staff over the left shoulder
  (g) => `<path d="M44 240 L34 60" stroke="#3a3030" stroke-width="6" stroke-linecap="round"/>` +
    `<g transform="translate(34 48)"><circle cx="0" cy="0" r="16" fill="${g}" opacity="0.18"/><circle cx="0" cy="0" r="13" fill="${BONE}" stroke="${S}" stroke-width="2.5"/><rect x="-7" y="9" width="14" height="7" rx="1.5" fill="${BONE}" stroke="${S}" stroke-width="2"/><circle cx="-4.5" cy="-1" r="2.6" fill="${g}"/><circle cx="4.5" cy="-1" r="2.6" fill="${g}"/></g>`,
  // glowing orb staff over the right shoulder
  (g) => `<path d="M196 240 L206 64" stroke="#2c2436" stroke-width="6" stroke-linecap="round"/>` +
    `<circle cx="206" cy="52" r="16" fill="${g}" opacity="0.22"/><circle cx="206" cy="52" r="11" fill="${g}"/><circle cx="202" cy="48" r="3" fill="#fff" opacity="0.7"/>` +
    `<path d="M197 60 q9 -6 18 0" fill="none" stroke="#2c2436" stroke-width="4"/>`,
  // gnarled staff with a green soul-flame (left)
  (g) => `<path d="M40 240 L40 70 q-6 -8 2 -16" stroke="#3a3226" stroke-width="6" stroke-linecap="round" fill="none"/>` +
    `<path d="M42 54 q10 -14 2 -30 q-10 12 -14 4 q-2 12 12 26 Z" fill="${g}" opacity="0.85"/><path d="M42 50 q5 -8 1 -16 q-5 7 -7 3 q-1 7 6 13 Z" fill="#fff" opacity="0.5"/>`,
];

// FAMILIAR — a hovering companion or relic at the front. Mostly none. Takes (g).
const FAMILIAR = [
  () => '',
  () => '',
  // floating skull familiar (upper right)
  (g) => `<g transform="translate(200 168)"><circle cx="0" cy="0" r="18" fill="${g}" opacity="0.14"/><circle cx="0" cy="0" r="14" fill="${BONE}" stroke="${S}" stroke-width="2.5"/><rect x="-8" y="10" width="16" height="8" rx="2" fill="${BONE}" stroke="${S}" stroke-width="2"/><path d="M-5 15 v3 M0 15 v4 M5 15 v3" stroke="${S}" stroke-width="1.2"/><circle cx="-5" cy="-1" r="3.2" fill="${H}"/><circle cx="5" cy="-1" r="3.2" fill="${H}"/><circle cx="-5" cy="-1" r="1.5" fill="${g}"/><circle cx="5" cy="-1" r="1.5" fill="${g}"/><path d="M0 5 l-3 5 h6 Z" fill="${H}"/></g>`,
  // rising soul wisps (upper left)
  (g) => `<g transform="translate(40 150)"><path d="M0 0 C-12 -8 -12 -26 0 -40 C12 -26 12 -8 0 0 Z" fill="${g}" opacity="0.8" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><circle cx="0" cy="-16" r="3" fill="#fff" opacity="0.6"/></g><circle cx="30" cy="182" r="4" fill="${g}" opacity="0.6"/><circle cx="52" cy="198" r="3" fill="${g}" opacity="0.5"/>`,
  // a raven perched at the shoulder (lower right)
  (g) => `<g transform="translate(186 196)" fill="#14121a" stroke="${S}" stroke-width="2" stroke-linejoin="round"><ellipse cx="0" cy="6" rx="16" ry="11"/><circle cx="12" cy="-6" r="9"/><path d="M20 -8 l12 2 l-11 5 Z" fill="#e0a000"/><path d="M-14 6 l-16 -3 l14 8 Z"/></g><circle cx="199" cy="188" r="1.8" fill="${g}"/>`,
  // a spellbook with glowing runes (lower left)
  (g) => `<g transform="translate(52 208) rotate(-8)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-22 -14 L2 -18 L2 16 L-22 20 Z" fill="#3a2b40"/><path d="M2 -18 L26 -14 L26 20 L2 16 Z" fill="#4a3752"/><path d="M2 -18 L2 16"/></g><g fill="${g}"><circle cx="66" cy="200" r="2.2"/><circle cx="60" cy="208" r="1.8"/></g><path d="M60 194 l4 0 m-2 -2 l0 4" stroke="${g}" stroke-width="1.5"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hoodColor: HOODC, glow: GLOW, staff: STAFF, hood: HOOD, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, collar: COLLAR, familiar: FAMILIAR };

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
  const hoodc = p('hoodColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const hoodI = idx(seed, 'hood', HOOD.length);
  const covers = HOOD_COVERS[hoodI];
  const hoodFrag = HOOD[hoodI](hoodc, glow);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('staff')(glow),
    neck(skin),
    ears(skin),
    head(skin),
    gaunt,
    covers ? '' : p('hair')(hairc),
    hoodFrag,
    p('collar')(hoodc),
    p('brows')(),
    p('eyes')(glow),
    p('nose')(),
    p('mouth')(skin),
    p('familiar')(glow),
  ];
  return svgDoc(options.size, layers);
}
