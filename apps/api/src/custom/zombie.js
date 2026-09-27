/*!
 * "zombie" — seed-composed 2D avatar style. Cute cartoon undead.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('zombie');
const S = '#1c1c1c';
const W = 4;

// Undead greens & greys for skin. Messy-hair tones (some natural, some dye).
const SKIN = ['#8fce8a', '#a7d89b', '#79b884', '#9db89a', '#b3c7a6', '#8fb0a4', '#a7b5ab', '#6fa07d', '#7fae86', '#c1cdb0', '#93a7a0'];
const HAIRC = ['#2b2b2b', '#3a3a3a', '#4a3222', '#5b6cc4', '#3aa0a0', '#556b2f', '#7a4a24', '#6d6d6d', '#7a3b52', '#43566b'];
const BG = ['#e8f0e3', '#dce7d8', '#e6e9ef', '#f0e8f5', '#e2ecf0', '#eae4d8', '#dfe8e4', '#f2e6e6', '#d9e6dd', '#e9ecd9', '#dde2ea'];

const MOUTHD = '#3a2630'; // dark mouth cavity
const TOOTH = '#f0ead6';

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="14" ry="19" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="14" ry="19" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

const HAIR = [
  () => '',
  // spiky messy
  (c) => `<path d="M50 118 L60 74 L78 104 L92 66 L108 100 L120 62 L132 100 L148 66 L162 104 L180 74 L190 118 C190 82 160 48 120 48 C80 48 50 82 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // patchy tufts (undead balding)
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M62 100 C58 74 74 56 92 60 C86 78 90 96 98 104 C84 102 72 102 62 100 Z"/><path d="M110 96 C106 64 124 50 142 56 C134 76 140 94 148 102 C134 100 120 98 110 96 Z"/><path d="M154 104 C156 80 170 68 182 78 C174 92 178 104 180 112 C170 108 162 106 154 104 Z"/></g>`,
  // wild tall spikes
  (c) => `<path d="M48 120 L58 58 L74 98 L84 48 L102 92 L114 42 L126 92 L138 48 L156 98 L168 56 L184 100 L192 120 C192 80 158 46 120 46 C82 46 48 80 48 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // messy mop (jagged bangs)
  (c) => `<path d="M52 120 C48 74 82 44 120 44 C158 44 192 74 188 120 C182 106 174 110 166 100 C160 112 150 104 144 94 C138 108 128 102 122 92 C116 106 106 110 100 98 C94 110 84 106 78 100 C70 112 60 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // ragged mohawk
  (c) => `<path d="M104 118 C100 58 112 30 120 24 C128 30 140 58 136 118 C130 104 126 108 120 96 C114 108 110 104 104 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long stringy (crown + two hanging locks)
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M52 120 C52 72 84 46 120 46 C156 46 188 72 188 120 C182 106 172 110 162 100 C156 110 148 104 142 96 C136 108 126 102 120 94 C114 106 104 110 98 98 C92 108 82 106 76 100 C68 110 60 106 52 120 Z"/><path d="M56 112 C50 150 52 182 58 202 L72 150 Z"/><path d="M184 112 C190 150 188 182 182 202 L166 150 Z"/></g>`,
  // lone cowlick (mostly bald)
  (c) => `<path d="M112 58 C106 38 116 24 128 24 C120 34 124 44 132 46 C142 48 146 60 140 70 C132 60 120 58 112 58 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // center-parted greasy locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M118 50 C86 50 54 74 54 118 C60 106 70 108 78 100 C84 110 92 106 98 96 C104 106 112 104 118 92 Z"/><path d="M122 50 C154 50 186 74 186 118 C180 106 170 108 162 100 C156 110 148 106 142 96 C136 106 128 104 122 92 Z"/></g>`,
  // receding widow's peak
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M120 92 L112 62 C118 54 122 54 128 62 Z"/><path d="M58 116 C56 82 74 58 94 58 C88 78 92 96 100 104 C84 100 70 104 58 116 Z"/><path d="M182 116 C184 82 166 58 146 58 C152 78 148 96 140 104 C156 100 170 104 182 116 Z"/></g>`,
  // messy topknot
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="120" cy="40" r="18"/><path d="M56 118 C54 78 84 50 120 50 C156 50 186 78 184 118 C178 104 168 108 160 100 C150 96 140 100 132 96 C124 92 116 92 108 96 C100 100 90 96 80 100 C72 108 62 104 56 118 Z"/></g>`,
  // half-shaved (spikes left, cropped right)
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M50 118 L58 64 L74 100 L84 58 L100 98 L110 56 L120 96 L120 52 C92 52 56 74 50 118 Z"/><path d="M120 52 C150 52 184 76 184 116 C178 104 168 106 160 100 C150 96 140 100 132 96 C126 94 120 96 120 96 Z"/></g>`,
];

const BROWS = [
  // uneven straight (mismatched heights)
  () => `<path d="M84 107 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 103 h22" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // angry V
  () => `<path d="M84 100 l24 8" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 108 l24 -8" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // flat both
  () => `<path d="M84 106 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 106 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // worried (raised inner)
  () => `<path d="M86 104 q12 5 24 3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 q12 -2 24 -3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // quizzical (one raised)
  () => `<path d="M84 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 101 q12 -4 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // bushy thick
  () => `<path d="M82 106 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M132 106 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // lopsided (one high, one low)
  () => `<path d="M84 98 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 112 h22" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // furrowed sad
  () => `<path d="M86 103 q12 -3 24 4" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 q12 -7 24 -4" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

const EYES = [
  // mismatched sizes
  () => `<circle cx="98" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="100" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="127" r="3.5" fill="${S}"/>`,
  // X eyes (both dead)
  () => `<g stroke="${S}" stroke-width="4" stroke-linecap="round"><path d="M90 118 l16 16"/><path d="M106 118 l-16 16"/><path d="M134 118 l16 16"/><path d="M150 118 l-16 16"/></g>`,
  // bloodshot
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="4" fill="${S}"/><g stroke="#d6485b" stroke-width="1.5" fill="none" stroke-linecap="round"><path d="M91 120 l5 5"/><path d="M105 122 l-5 4"/><path d="M96 135 l2 -6"/></g><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="4" fill="${S}"/><g stroke="#d6485b" stroke-width="1.5" fill="none" stroke-linecap="round"><path d="M135 120 l5 5"/><path d="M149 122 l-5 4"/><path d="M140 135 l2 -6"/></g>`,
  // droopy half-lidded
  () => `<path d="M86 121 q12 -3 24 1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><circle cx="98" cy="130" r="6" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="131" r="3" fill="${S}"/><path d="M130 121 q12 -3 24 1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><circle cx="142" cy="130" r="6" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="131" r="3" fill="${S}"/>`,
  // one X, one round (mismatched)
  () => `<g stroke="${S}" stroke-width="4" stroke-linecap="round"><path d="M90 118 l16 16"/><path d="M106 118 l-16 16"/></g><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="144" cy="128" r="5" fill="${S}"/>`,
  // dizzy spirals
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M98 120 a6 6 0 1 1 -5 3" fill="none" stroke="${S}" stroke-width="2.5"/><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M142 120 a6 6 0 1 1 -5 3" fill="none" stroke="${S}" stroke-width="2.5"/>`,
  // bulging googly
  () => `<circle cx="96" cy="125" r="15" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="6" fill="${S}"/><circle cx="144" cy="128" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="146" cy="130" r="5" fill="${S}"/>`,
  // one eye dangling from the socket
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="4.5" fill="${S}"/><circle cx="142" cy="126" r="9" fill="#3a2630"/><path d="M142 130 q4 12 -1 20" fill="none" stroke="#d6485b" stroke-width="2.5"/><circle cx="141" cy="152" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="141" cy="154" r="5" fill="${S}"/>`,
  // crazed wide, pinprick pupils
  () => `<circle cx="98" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="2.5" fill="${S}"/><circle cx="142" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="2.5" fill="${S}"/>`,
  // sunken glowing sockets
  () => `<circle cx="98" cy="126" r="13" fill="#22331f"/><circle cx="98" cy="126" r="5" fill="#8fce4d"/><circle cx="98" cy="126" r="2" fill="#e6ffcc"/><circle cx="142" cy="126" r="13" fill="#22331f"/><circle cx="142" cy="126" r="5" fill="#8fce4d"/><circle cx="142" cy="126" r="2" fill="#e6ffcc"/>`,
  // heavy uneven lids
  () => `<circle cx="98" cy="128" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="130" r="4" fill="${S}"/><path d="M86 124 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="128" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="130" r="4" fill="${S}"/><path d="M130 120 q12 4 24 4" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

const NOSE = [
  () => '',
  () => `<circle cx="114" cy="146" r="2.5" fill="${S}"/><circle cx="126" cy="146" r="2.5" fill="${S}"/>`,
  () => `<path d="M120 134 q-5 10 -2 15 q3 3 5 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // rotted nostrils
  () => `<path d="M112 142 q-3 6 1 10" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M128 142 q3 6 -1 10" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // exposed nasal cavity
  () => `<path d="M120 138 L112 152 L128 152 Z" fill="#3a2630" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

const MOUTH = [
  // crooked toothy (gaping + jagged teeth)
  () => `<path d="M100 158 Q120 178 140 158 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><g fill="${TOOTH}" stroke="${S}" stroke-width="1.5"><path d="M104 158 l3 9 l4 -9 Z"/><path d="M116 158 l3 8 l4 -8 Z"/><path d="M128 158 l3 9 l4 -9 Z"/></g>`,
  // gaping moan (O)
  () => `<ellipse cx="120" cy="167" rx="10" ry="12" fill="${MOUTHD}" stroke="${S}" stroke-width="4"/><rect x="113" y="156" width="5" height="6" fill="${TOOTH}" stroke="${S}" stroke-width="1"/><rect x="122" y="156" width="5" height="6" fill="${TOOTH}" stroke="${S}" stroke-width="1"/>`,
  // stitched-shut zigzag
  () => `<path d="M102 166 L114 162 L126 168 L138 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  // lopsided grin with a snaggletooth
  () => `<path d="M104 164 q16 12 32 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><rect x="115" y="167" width="6" height="8" fill="${TOOTH}" stroke="${S}" stroke-width="1.5"/>`,
  // wide toothy grin
  () => `<path d="M98 160 Q120 174 142 160 Q120 182 98 160 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><g fill="${TOOTH}" stroke="${S}" stroke-width="1"><rect x="104" y="161" width="6" height="7"/><rect x="113" y="161" width="6" height="9"/><rect x="122" y="161" width="6" height="7"/><rect x="131" y="161" width="6" height="8"/></g>`,
  // drooling agape
  () => `<ellipse cx="120" cy="167" rx="13" ry="14" fill="${MOUTHD}" stroke="${S}" stroke-width="4"/><rect x="110" y="155" width="5" height="6" fill="${TOOTH}" stroke="${S}" stroke-width="1"/><rect x="125" y="155" width="5" height="6" fill="${TOOTH}" stroke="${S}" stroke-width="1"/><path d="M128 178 q2 12 -2 18" fill="none" stroke="#6fae4d" stroke-width="4" stroke-linecap="round"/>`,
  // cross-stitched shut
  () => `<path d="M100 166 h40" stroke="${S}" stroke-width="3" stroke-linecap="round"/><g stroke="${S}" stroke-width="2.5" stroke-linecap="round">${[104, 114, 124, 134].map((x) => `<path d="M${x} 160 l6 12"/><path d="M${x + 6} 160 l-6 12"/>`).join('')}</g>`,
  // unhinged jaw
  () => `<path d="M98 158 Q120 160 142 158 L138 186 Q120 196 102 186 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><g fill="${TOOTH}" stroke="${S}" stroke-width="1">${[103, 113, 123, 133].map((x) => `<rect x="${x}" y="158" width="6" height="7"/>`).join('')}</g>`,
  // crooked sneer with a fang
  () => `<path d="M102 162 q18 8 36 -4" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M126 166 l4 10 l4 -10 Z" fill="${TOOTH}" stroke="${S}" stroke-width="1.5"/>`,
];

const STITCH = [
  () => '',
  () => '',
  // right-cheek scar with stitches
  () => `<g stroke="${S}" stroke-width="2.5" stroke-linecap="round"><path d="M164 136 v26"/><path d="M158 142 h12"/><path d="M158 150 h12"/><path d="M158 158 h12"/></g>`,
  // left forehead diagonal scar
  () => `<g stroke="${S}" stroke-width="2.5" stroke-linecap="round"><path d="M90 88 l-6 22"/><path d="M82 96 l12 -2"/><path d="M80 104 l12 -2"/></g>`,
  // chin scar
  () => `<g stroke="${S}" stroke-width="2.5" stroke-linecap="round"><path d="M120 182 v18"/><path d="M114 188 h12"/><path d="M114 195 h12"/></g>`,
  // suture down the brow
  () => `<g stroke="${S}" stroke-width="2.5" stroke-linecap="round"><path d="M120 60 V96"/><path d="M114 66 h12"/><path d="M114 74 h12"/><path d="M114 82 h12"/><path d="M114 90 h12"/></g>`,
  // stitched gash on the left cheek
  () => `<g stroke="${S}" stroke-width="2.5" stroke-linecap="round"><path d="M70 140 l14 20"/><path d="M66 146 l12 -2"/><path d="M70 153 l12 -2"/><path d="M74 160 l12 -2"/></g>`,
  // seam across the jaw
  () => `<g stroke="${S}" stroke-width="2.5" stroke-linecap="round"><path d="M74 188 Q120 200 166 188" fill="none"/><path d="M88 189 v9"/><path d="M104 193 v9"/><path d="M120 195 v9"/><path d="M136 193 v9"/><path d="M152 189 v9"/></g>`,
  // seam across the forehead
  () => `<g stroke="${S}" stroke-width="2.5" stroke-linecap="round"><path d="M74 82 Q120 74 166 82" fill="none"/><path d="M88 76 v10"/><path d="M104 74 v10"/><path d="M120 73 v10"/><path d="M136 74 v10"/><path d="M152 76 v10"/></g>`,
];

const BOLT = [
  () => '',
  () => '',
  // neck bolts (Frankenstein-style, poking from the sides)
  () => `<g fill="#9aa6ad" stroke="${S}" stroke-width="3"><rect x="40" y="166" width="16" height="12" rx="2"/><rect x="184" y="166" width="16" height="12" rx="2"/></g><g stroke="${S}" stroke-width="2" stroke-linecap="round"><path d="M44 172 h8"/><path d="M188 172 h8"/></g>`,
];

const BANDAGE = [
  () => '',
  () => '',
  // forehead band-aid
  () => `<g transform="rotate(-15 100 96)"><rect x="82" y="86" width="36" height="16" rx="3" fill="#e8dfc8" stroke="${S}" stroke-width="2.5"/><g stroke="${S}" stroke-width="1"><path d="M92 86 v16"/><path d="M100 86 v16"/><path d="M108 86 v16"/></g></g>`,
  // crossed cheek plasters
  () => `<g stroke="${S}" stroke-width="2.5"><rect x="150" y="139" width="26" height="9" rx="2" fill="#e8dfc8" transform="rotate(22 163 143)"/><rect x="158" y="131" width="9" height="26" rx="2" fill="#e8dfc8" transform="rotate(22 163 143)"/></g>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="80" cy="150" rx="8" ry="4" fill="#4f9f57" opacity="0.45"/><ellipse cx="160" cy="150" rx="8" ry="4" fill="#4f9f57" opacity="0.45"/>`,
];

// Optional: a fly or two buzzing around the undead head.
const FLY = [
  () => '',
  () => '',
  () => '',
  // a fly buzzing near the temple
  () => `<g stroke="${S}" stroke-width="1.5"><ellipse cx="178" cy="72" rx="3.5" ry="2.5" fill="${S}"/><path d="M175 69 q-4 -3 -7 0" fill="none"/><path d="M181 69 q4 -3 7 0" fill="none"/><path d="M170 60 q-2 3 -1 6" fill="none" stroke-width="1"/></g>`,
  // two flies circling
  () => `<g stroke="${S}" stroke-width="1.5"><ellipse cx="66" cy="60" rx="3" ry="2" fill="${S}"/><path d="M63 58 q-3 -2 -6 0" fill="none"/><path d="M69 58 q3 -2 6 0" fill="none"/><ellipse cx="184" cy="100" rx="3" ry="2" fill="${S}"/><path d="M181 98 q-3 -2 -6 0" fill="none"/><path d="M187 98 q3 -2 6 0" fill="none"/></g>`,
];

// Optional: a trickle of green ooze.
const DRIP = [
  () => '',
  () => '',
  () => '',
  // ooze from the mouth corner
  () => `<path d="M138 172 q4 13 -1 21" fill="none" stroke="#6fae4d" stroke-width="3.5" stroke-linecap="round"/><circle cx="135" cy="195" r="3" fill="#6fae4d"/>`,
  // trickle under one eye
  () => `<path d="M99 140 q3 11 -1 19" fill="none" stroke="#7bbf59" stroke-width="3" stroke-linecap="round"/>`,
];

const HAT = [
  () => '',
  () => '',
  () => '',
  // torn beanie
  (c) => `<path d="M54 100 C54 62 88 46 120 46 C152 46 186 62 186 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="52" y="96" width="136" height="14" rx="7" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // cap
  (c) => `<path d="M54 96 C54 60 88 42 120 42 C152 42 186 60 186 96 C150 84 90 84 54 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M40 98 C64 88 96 86 120 86 L120 98 C96 98 66 100 46 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // bloody head wrap
  (c) => `<path d="M48 108 C48 66 84 42 120 42 C156 42 192 66 192 108 L192 92 C192 74 160 62 120 62 C80 62 48 74 48 92 Z" fill="#ece3cc" stroke="${S}" stroke-width="${W}"/><g stroke="${S}" stroke-width="2"><path d="M60 78 L96 96 M96 78 L60 96 M120 74 v22 M144 78 L180 96 M180 78 L144 96"/></g><path d="M150 70 l10 -6 -2 8 7 2 -9 4 Z" fill="#b3241c"/>`,
  // hard hat
  (c) => `<path d="M46 118 C60 112 180 112 194 118 L194 110 C194 108 190 106 186 106 C186 78 156 58 120 58 C84 58 54 78 54 106 C50 106 46 108 46 110 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 58 C104 58 92 82 92 106 L148 106 C148 82 136 58 120 58 Z" fill="#00000018"/>`,
  // tied bandana
  (c) => `<path d="M48 96 C48 66 82 48 120 48 C158 48 192 66 192 96 C160 82 80 82 48 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M184 78 l22 -6 -8 14 12 6 -20 4 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><g stroke="#ffffff55" stroke-width="2"><path d="M70 74 h6 M92 68 h6 M116 66 h6 M140 68 h6 M164 74 h6"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hat: HAT, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, drip: DRIP, stitch: STITCH, bolt: BOLT, bandage: BANDAGE, blush: BLUSH, fly: FLY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // A hat hides the hair so tall styles (mohawk, spikes…) don't poke through it.
  const hatFrag = p('hat')(hairc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('bolt')(),
    ears(skin),
    head(skin),
    p('blush')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('drip')(),
    p('stitch')(),
    p('bandage')(),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('fly')(),
  ];
  return svgDoc(options.size, layers);
}
