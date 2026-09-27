/*!
 * "werewolf" — seed-composed 2D avatar style. Menacing-but-fun wolf-men with a
 * flat, bold-outline look. All parts authored on one template (viewBox 0 0 240
 * 240, face at cx=120) so every combination fits. The head oval (y44–206) is the
 * fur-colored muzzled face; wolf ears sit on top, a protruding snout with a black
 * nose and fangs occupies the lower-centre, and a wild mane frames the neck.
 * Add entries to any array to add more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('werewolf');
const S = '#181410';
const W = 4;

// Wolf fur (skin) palette — grey, black, brown, white, russet, silver, tan.
const FUR = ['#8a94a0', '#5b6570', '#2e2e33', '#6b4a34', '#4a3324', '#ece8e2', '#9c5a34', '#b8c0c8', '#c9a878', '#3a3f47'];
// Lighter/darker accents for the muzzle patch, inner ears and fur tufts.
const MARK = ['#ece8e2', '#d8d2c8', '#b8b0a4', '#5a5560', '#3a3640', '#c9a878', '#8a6a4a'];
// Fierce glowing eye colors — yellow, amber, red, green, orange, ice.
const GLOW = ['#f4d03f', '#f5b041', '#e74c3c', '#7dc855', '#e67e22', '#5dade2', '#e8e84a', '#c0392b'];
// Moody nocturnal backdrops — midnight, moon-grey, forest, blood-moon, storm.
const BG = ['#1a2238', '#232d4b', '#3a4250', '#2f3640', '#1e3a2b', '#24402f', '#4a1e1e', '#3a1520', '#363b45', '#2a3340', '#22252b', '#2c2340', '#34404d'];

// The fur-colored head (wolf-man face). Drawn first; ears layer on top.
const head = (fur) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${fur}" stroke="${S}" stroke-width="${W}"/>`;

// MOON — full-moon back layer behind the head. Self-colored (glows).
const MOON = [
  () => '',
  // full moon
  () => `<circle cx="188" cy="50" r="38" fill="#f4f1e4" opacity="0.14"/><circle cx="188" cy="50" r="28" fill="#f4f1e4"/><g fill="#000000" opacity="0.08"><circle cx="180" cy="44" r="6"/><circle cx="197" cy="56" r="5"/><circle cx="185" cy="60" r="3.5"/></g>`,
  // blood moon
  () => `<circle cx="188" cy="50" r="38" fill="#c0392b" opacity="0.2"/><circle cx="188" cy="50" r="28" fill="#a83226"/><g fill="#000000" opacity="0.14"><circle cx="180" cy="44" r="6"/><circle cx="197" cy="56" r="5"/><circle cx="185" cy="60" r="3.5"/></g>`,
  // crescent moon
  () => `<path d="M196 22 A29 29 0 1 0 196 80 A22 22 0 1 1 196 22 Z" fill="#eef0e0"/>`,
  // full moon behind drifting clouds
  () => `<circle cx="186" cy="46" r="26" fill="#eef0e0"/><g fill="#4a5260" opacity="0.5"><ellipse cx="176" cy="64" rx="34" ry="10"/><ellipse cx="200" cy="56" rx="20" ry="8"/></g>`,
];

// MANE — wild fur framing the face/neck, drawn behind the head. Takes (fur).
const MANE = [
  // shaggy spiky ruff
  (c) => `<path d="M50 118 C34 142 34 178 46 202 L62 176 L72 200 L86 178 L98 202 L110 182 L120 206 L130 182 L142 202 L154 178 L168 200 L178 176 L194 202 C206 178 206 142 190 118 C186 158 168 190 120 194 C72 190 54 158 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // rounded side masses with a chin tuft
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M52 116 C30 140 30 180 44 206 L70 178 C58 160 52 138 56 118 Z"/><path d="M188 116 C210 140 210 180 196 206 L170 178 C182 160 188 138 184 118 Z"/><path d="M90 194 L104 214 L120 198 L136 214 L150 194 C130 206 110 206 90 194 Z"/></g>`,
  // long windblown side sweeps
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M50 116 C34 150 40 188 52 212 L76 166 C60 148 52 132 54 116 Z"/><path d="M190 116 C206 150 200 188 188 212 L164 166 C180 148 188 132 186 116 Z"/><path d="M86 190 C98 214 120 210 120 210 C120 210 142 214 154 190 C134 202 106 202 86 190 Z"/></g>`,
  // short neat ruff
  (c) => `<path d="M64 150 C60 176 74 196 92 202 L100 188 L110 200 L120 190 L130 200 L140 188 L148 202 C166 196 180 176 176 150 C170 176 150 192 120 192 C90 192 70 176 64 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // thick full ruff with a furred lower edge
  (c) => `<path d="M46 120 C36 158 46 196 66 210 C88 220 152 220 174 210 C194 196 204 158 194 120 C186 162 164 194 120 198 C76 194 54 162 46 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M70 200 l6 12 l8 -10 l8 12 l8 -12 l8 12 l8 -10 l6 12" fill="none" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // asymmetric wild mane
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M46 112 C30 150 38 192 52 212 L78 170 C62 150 52 130 52 112 Z"/><path d="M188 128 C202 156 198 186 188 204 L168 172 C180 156 186 142 184 128 Z"/><path d="M88 192 L100 212 L120 196 L138 210 L150 192 C130 202 108 202 88 192 Z"/></g>`,
];

// EARS — pointed wolf ears atop the head. Takes (fur, mark) for inner-ear accent.
const EARS = [
  // perked upright
  (fur, mark) => `<path d="M54 74 L66 18 L104 62 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M186 74 L174 18 L136 62 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M66 62 L72 34 L92 58 Z" fill="${mark}"/><path d="M174 62 L168 34 L148 58 Z" fill="${mark}"/>`,
  // torn / notched
  (fur, mark) => `<path d="M54 74 L60 20 L72 40 L82 22 L104 62 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M186 74 L180 20 L168 40 L158 22 L136 62 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M66 60 L72 36 L90 56 Z" fill="${mark}"/><path d="M174 60 L168 36 L150 56 Z" fill="${mark}"/>`,
  // back-swept
  (fur, mark) => `<path d="M58 78 L26 46 L98 60 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M182 78 L214 46 L142 60 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M64 68 L44 52 L86 60 Z" fill="${mark}"/><path d="M176 68 L196 52 L154 60 Z" fill="${mark}"/>`,
  // tufted (pointed with fur wisps)
  (fur, mark) => `<path d="M56 74 L64 16 L100 60 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M184 74 L176 16 L140 60 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M64 58 L70 30 L88 54 Z" fill="${mark}"/><path d="M176 58 L170 30 L152 54 Z" fill="${mark}"/><g stroke="${fur}" stroke-width="3" stroke-linecap="round"><path d="M66 40 L58 30 M74 34 L70 22 M166 34 L170 22 M174 40 L182 30"/></g>`,
  // tall alert forward
  (fur, mark) => `<path d="M60 72 L66 12 L98 58 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M180 72 L174 12 L142 58 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M68 56 L72 28 L88 52 Z" fill="${mark}"/><path d="M172 56 L168 28 L152 52 Z" fill="${mark}"/>`,
  // asymmetric — one perked, one torn-back
  (fur, mark) => `<path d="M56 74 L64 16 L100 60 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M64 58 L70 30 L88 54 Z" fill="${mark}"/><path d="M184 76 L206 40 L140 60 L162 50 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M176 66 L192 46 L156 58 Z" fill="${mark}"/>`,
];

// BROWS — heavy brow ridge around y100–112.
const BROWS = [
  // heavy angry V
  () => `<path d="M82 100 L112 112" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M158 100 L128 112" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // thick flat ridge
  () => `<path d="M82 104 h30" stroke="${S}" stroke-width="8" stroke-linecap="round"/><path d="M128 104 h30" stroke="${S}" stroke-width="8" stroke-linecap="round"/>`,
  // furrowed scowl
  () => `<path d="M84 102 Q98 104 112 110" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M156 102 Q142 104 128 110" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M116 100 v-6 M124 100 v-6" stroke="${S}" stroke-width="2"/>`,
  // low heavy straight
  () => `<path d="M84 108 h28" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M128 108 h28" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // jagged furry brow
  () => `<path d="M82 106 l10 -6 l8 6 l10 -4" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M158 106 l-10 -6 l-8 6 l-10 -4" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
  // one raised, menacing
  () => `<path d="M84 108 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M128 98 Q140 94 156 100" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
];

// EYES — fierce glowing eyes. cy≈126, left cx≈98, right cx≈142. Takes (glow).
const EYES = [
  // round glowing
  (g) => `<circle cx="98" cy="126" r="13" fill="${g}" opacity="0.22"/><circle cx="98" cy="126" r="8.5" fill="${g}" stroke="${S}" stroke-width="3"/><ellipse cx="98" cy="126" rx="3" ry="7" fill="${S}"/><circle cx="142" cy="126" r="13" fill="${g}" opacity="0.22"/><circle cx="142" cy="126" r="8.5" fill="${g}" stroke="${S}" stroke-width="3"/><ellipse cx="142" cy="126" rx="3" ry="7" fill="${S}"/>`,
  // fierce narrowed almond
  (g) => `<path d="M86 126 Q98 116 110 126 Q98 134 86 126 Z" fill="${g}" stroke="${S}" stroke-width="3"/><ellipse cx="98" cy="126" rx="2.5" ry="6" fill="${S}"/><path d="M130 126 Q142 116 154 126 Q142 134 130 126 Z" fill="${g}" stroke="${S}" stroke-width="3"/><ellipse cx="142" cy="126" rx="2.5" ry="6" fill="${S}"/>`,
  // slit-pupil round
  (g) => `<circle cx="98" cy="126" r="10" fill="${g}" stroke="${S}" stroke-width="3"/><ellipse cx="98" cy="126" rx="2" ry="8.5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="${g}" stroke="${S}" stroke-width="3"/><ellipse cx="142" cy="126" rx="2" ry="8.5" fill="${S}"/>`,
  // wide staring glow
  (g) => `<circle cx="98" cy="126" r="13" fill="${g}" opacity="0.2"/><circle cx="98" cy="125" r="11" fill="${g}" stroke="${S}" stroke-width="3"/><circle cx="98" cy="125" r="4" fill="${S}"/><circle cx="142" cy="126" r="13" fill="${g}" opacity="0.2"/><circle cx="142" cy="125" r="11" fill="${g}" stroke="${S}" stroke-width="3"/><circle cx="142" cy="125" r="4" fill="${S}"/>`,
  // angry angled glare
  (g) => `<path d="M86 120 L112 128 L108 134 L88 130 Z" fill="${g}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="99" cy="128" r="3" fill="${S}"/><path d="M154 120 L128 128 L132 134 L152 130 Z" fill="${g}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="141" cy="128" r="3" fill="${S}"/>`,
  // half-lidded menace
  (g) => `<path d="M87 122 q11 -5 22 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M88 126 Q98 132 108 126 Q98 122 88 126 Z" fill="${g}" stroke="${S}" stroke-width="2.5"/><circle cx="98" cy="127" r="3" fill="${S}"/><path d="M131 122 q11 -5 22 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M132 126 Q142 132 152 126 Q142 122 132 126 Z" fill="${g}" stroke="${S}" stroke-width="2.5"/><circle cx="142" cy="127" r="3" fill="${S}"/>`,
  // glowing with glint
  (g) => `<circle cx="98" cy="126" r="9" fill="${g}" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="4" fill="${S}"/><circle cx="95" cy="123" r="2" fill="#ffffff"/><circle cx="142" cy="126" r="9" fill="${g}" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="4" fill="${S}"/><circle cx="139" cy="123" r="2" fill="#ffffff"/>`,
];

// Shared muzzle: fur snout shape + lighter under-patch + black nose + philtrum.
const muzzle = (fur, mark) =>
  `<path d="M120 126 C98 130 92 158 104 174 C112 184 128 184 136 174 C148 158 142 130 120 126 Z" fill="${fur}" stroke="${S}" stroke-width="3"/>` +
  `<ellipse cx="120" cy="162" rx="20" ry="15" fill="${mark}" opacity="0.45"/>` +
  `<path d="M111 139 L129 139 L120 149 Z" fill="${S}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
  `<path d="M120 149 v6" fill="none" stroke="${S}" stroke-width="2.5"/>`;

// SNOUT — the protruding muzzle unit (snout + nose + mouth/fangs). Takes (fur, mark).
const SNOUT = [
  // fanged snarl
  (fur, mark) => muzzle(fur, mark) +
    `<path d="M104 156 q8 -5 16 -2 q8 -3 16 2" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>` +
    `<path d="M106 160 Q120 158 134 160 Q130 176 120 178 Q110 176 106 160 Z" fill="#3a141a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M106 161 h28" stroke="#f4f1e4" stroke-width="2.5"/>` +
    `<path d="M112 161 L109 172 L115 161 Z" fill="#f4f1e4" stroke="${S}" stroke-width="1"/>` +
    `<path d="M128 161 L131 172 L125 161 Z" fill="#f4f1e4" stroke="${S}" stroke-width="1"/>`,
  // open howl
  (fur, mark) => muzzle(fur, mark) +
    `<ellipse cx="120" cy="167" rx="10" ry="14" fill="#3a141a" stroke="${S}" stroke-width="3"/>` +
    `<ellipse cx="120" cy="173" rx="6" ry="7" fill="#c65b6a"/>` +
    `<path d="M114 155 l2 8 l3 -8 Z" fill="#f4f1e4"/><path d="M126 155 l-2 8 l-3 -8 Z" fill="#f4f1e4"/>`,
  // toothy grin
  (fur, mark) => muzzle(fur, mark) +
    `<path d="M102 158 Q120 168 138 158 Q134 176 120 178 Q106 176 102 158 Z" fill="#3a141a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M103 158 L110 168 L117 158 L124 168 L131 158 L137 166 L137 158 Z" fill="#f4f1e4" stroke="${S}" stroke-width="1.2" stroke-linejoin="round"/>`,
  // growl — bared teeth, closed
  (fur, mark) => muzzle(fur, mark) +
    `<path d="M108 154 q6 -4 12 -1 q6 -3 12 1" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M104 164 Q120 160 136 164" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>` +
    `<path d="M108 164 l4 8 l4 -8 l4 8 l4 -8 l4 8" fill="none" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // panting — open with hanging tongue
  (fur, mark) => muzzle(fur, mark) +
    `<path d="M106 158 Q120 166 134 158 Q130 178 120 180 Q110 178 106 158 Z" fill="#3a141a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M112 170 C110 186 130 186 128 170 Z" fill="#d16b78" stroke="${S}" stroke-width="2.5"/>` +
    `<path d="M120 172 v10" fill="none" stroke="#a04553" stroke-width="1.5"/>` +
    `<path d="M110 159 l2 7 l3 -7 Z" fill="#f4f1e4"/><path d="M130 159 l-2 7 l-3 -7 Z" fill="#f4f1e4"/>`,
  // closed grimace with corner fangs
  (fur, mark) => muzzle(fur, mark) +
    `<path d="M104 166 Q120 162 136 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M110 166 l-2 7 l5 -1 Z" fill="#f4f1e4" stroke="${S}" stroke-width="1"/>` +
    `<path d="M130 166 l2 7 l-5 -1 Z" fill="#f4f1e4" stroke="${S}" stroke-width="1"/>`,
];

// SCAR — old battle scars. Mostly none.
const SCAR = [
  () => '',
  () => '',
  // scar over the left eye
  () => `<path d="M96 104 L100 146" stroke="#b58a72" stroke-width="3" stroke-linecap="round"/><path d="M92 116 h13 M92 128 h14 M94 138 h11" stroke="#b58a72" stroke-width="1.6"/>`,
  // slash across the right cheek
  () => `<path d="M138 138 L156 166" stroke="#b58a72" stroke-width="3" stroke-linecap="round"/><path d="M140 146 l7 -3 M146 156 l7 -3" stroke="#b58a72" stroke-width="1.6"/>`,
  // scar across the nose bridge
  () => `<path d="M104 120 L136 132" stroke="#b58a72" stroke-width="3" stroke-linecap="round"/>`,
];

// COLLAR — torn/spiked collar at the neck. Mostly none.
const COLLAR = [
  () => '',
  () => '',
  // torn leather collar
  () => `<path d="M72 198 Q120 216 168 198" fill="none" stroke="#5a3a24" stroke-width="10" stroke-linecap="round"/><path d="M104 210 l-4 10 l8 -6 l4 8 l4 -10" fill="none" stroke="#5a3a24" stroke-width="4" stroke-linejoin="round"/>`,
  // spiked collar
  () => `<path d="M70 200 Q120 216 170 200" fill="none" stroke="#3a2a20" stroke-width="9" stroke-linecap="round"/><g fill="#b7c0c8" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"><path d="M90 210 l-4 12 l8 0 Z"/><path d="M120 214 l-4 12 l8 0 Z"/><path d="M150 210 l-4 12 l8 0 Z"/></g>`,
  // chain collar with a tag
  () => `<path d="M74 200 Q120 214 166 200" fill="none" stroke="#9aa4ac" stroke-width="4"/><circle cx="120" cy="212" r="5" fill="#c9a24b" stroke="${S}" stroke-width="1.5"/>`,
];

// EXTRA — themed extras (claw marks, drool, fur-tuft cheeks). Takes (fur). Mostly none.
const EXTRA = [
  () => '',
  () => '',
  // claw marks raked across the face
  () => `<g stroke="#d8d2c8" stroke-width="3" stroke-linecap="round" opacity="0.7"><path d="M70 96 L120 176"/><path d="M84 90 L134 170"/><path d="M98 86 L148 166"/></g>`,
  // drool dripping from the mouth
  () => `<g fill="#cfe4ee" opacity="0.75" stroke="#a9c6d4" stroke-width="1"><path d="M108 178 C106 190 110 196 108 204 C104 198 104 188 106 178 Z"/><path d="M132 176 C134 186 131 192 133 200 C137 194 136 184 134 176 Z"/></g>`,
  // fur-tuft cheeks
  (fur) => `<g fill="${fur}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M58 150 L40 146 L54 158 L38 160 L56 166 Z"/><path d="M182 150 L200 146 L186 158 L202 160 L184 166 Z"/></g>`,
];

const CATS = { bg: BG, fur: FUR, markColor: MARK, eyeColor: GLOW, moon: MOON, mane: MANE, ears: EARS, brows: BROWS, eyes: EYES, snout: SNOUT, scar: SCAR, collar: COLLAR, extra: EXTRA };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const fur = p('fur');
  const mark = p('markColor');
  const glow = p('eyeColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('moon')(),
    p('mane')(fur),
    head(fur),
    p('ears')(fur, mark),
    p('eyes')(glow),
    p('brows')(),
    p('snout')(fur, mark),
    p('scar')(),
    p('collar')(),
    p('extra')(fur),
  ];
  return svgDoc(options.size, layers);
}
