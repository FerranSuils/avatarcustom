/*!
 * "firefighter" — seed-composed 2D avatar style. Brave firefighters in fire
 * helmets with front shields and brims, turnout coats with reflective stripes,
 * optional soot smudges and SCBA masks, and determined faces. All parts are
 * authored on the shared template (viewBox 0 0 240 240, face at cx=120) so
 * every helmet + coat + facial-hair combination lines up. A helmet hides the
 * crown hair and a drooping mustache clears the mouth. Add entries to any
 * array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('firefighter');
const S = '#1a1a1a';
const W = 4;
const REFLECT = '#ecdb6b'; // reflective yellow trim
const SILVER = '#d7dde3'; // reflective silver trim
const SOOTC = '#2b2b2b';

// Diverse complexions, light to deep.
const SKIN = ['#ffdbb4', '#f8d3b0', '#eab188', '#e8b98c', '#dca877', '#c68642', '#a9744f', '#8d5524', '#7a4a2b', '#5c3a21'];
// Natural hair / beard tones with plenty of grey.
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#caa14a', '#5c3a21', '#8a8f98', '#b0b0b0', '#e8e8e8'];
// Backgrounds: fire red, ember orange, safety yellow, smoke grey, navy, soot.
const BG = ['#b3261e', '#c0392b', '#e0532b', '#f0a12e', '#f4c430', '#6b7280', '#8a9199', '#455a64', '#1f2a44', '#2b2f33', '#7a1f1a', '#e6873c', '#9aa3ab'];

// Every firefighter hair tone is natural, so a beard just inherits it; the
// guard keeps things safe if an off-palette color is ever added.
const NATURAL = HAIRC;
const beardColor = (c) => (NATURAL.includes(c) ? c : '#3a2a20');
// A drooping walrus mustache (this FACIAL index) covers and clears the mouth.
const MUSTACHE_IDX = 5;

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M105 192 h30 v24 h-30 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (col) =>
  `<path d="M26 240 C28 214 56 205 96 204 L112 220 Q120 224 128 220 L144 204 C184 205 212 214 214 240 Z" fill="${col}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

// Distant fire glow / drifting embers behind the character (mostly at the edges).
const EMBER = [
  () => '',
  () => '',
  // warm sparks drifting up both sides
  () => `<g fill="#f4c430" opacity="0.65"><circle cx="20" cy="70" r="2.4"/><circle cx="28" cy="104" r="1.7"/><circle cx="15" cy="134" r="2"/><circle cx="24" cy="168" r="1.5"/><circle cx="220" cy="70" r="2.4"/><circle cx="212" cy="104" r="1.7"/><circle cx="225" cy="134" r="2"/><circle cx="216" cy="168" r="1.5"/></g>`,
  // small flames rising in the lower corners
  () => `<g opacity="0.6"><path d="M12 240 Q6 220 16 208 Q14 224 24 224 Q20 212 28 204 Q34 228 24 240 Z" fill="#e0532b"/><path d="M228 240 Q234 220 224 208 Q226 224 216 224 Q220 212 212 204 Q206 228 216 240 Z" fill="#e0532b"/><circle cx="20" cy="198" r="2" fill="#f4c430"/><circle cx="220" cy="198" r="2" fill="#f4c430"/></g>`,
  // ember glow dots around the frame
  () => `<g fill="#f0a12e" opacity="0.5"><circle cx="18" cy="90" r="3"/><circle cx="222" cy="90" r="3"/><circle cx="30" cy="150" r="2.4"/><circle cx="210" cy="150" r="2.4"/></g>`,
];

// Themed tools in the corners (ladder, hose, crossed axe + halligan). Subtle.
const TOOL = [
  () => '',
  () => '',
  // ladder along the left edge
  () => `<g opacity="0.4" stroke="#c9a66b" stroke-width="3" stroke-linecap="round"><path d="M12 36 V152 M26 36 V152"/><path d="M12 52 H26 M12 72 H26 M12 92 H26 M12 112 H26 M12 132 H26"/></g>`,
  // coiled hose in the top-right corner
  () => `<g transform="translate(206 44)" opacity="0.4"><g fill="none" stroke="#d0562e" stroke-width="5"><circle cx="0" cy="0" r="9"/><circle cx="0" cy="0" r="16"/></g><circle cx="0" cy="0" r="3" fill="#c9ccd1"/></g>`,
  // crossed fire axe + halligan bar, top-left
  () => `<g transform="translate(40 60)" opacity="0.42" stroke="${S}" stroke-width="1.6" stroke-linejoin="round"><g transform="rotate(18)"><rect x="-2" y="-30" width="4" height="54" rx="1" fill="#7a4a24"/><path d="M-2 -30 Q-15 -25 -12 -12 Q-5 -16 -2 -16 Z" fill="#c9ccd1"/></g><g transform="rotate(-18)"><rect x="-2" y="-30" width="4" height="54" rx="1" fill="#4a4f55"/><path d="M2 -30 l8 3 -2 6 -6 -3 Z" fill="#9aa3ab"/></g></g>`,
];

// Turnout coat over the shoulders with a reflective triple stripe and stand
// collar. Optional SCBA mask hung at the neck, radio strap, or storm collar.
const turnoutCoat = (coat, opts = {}) => {
  const scba = opts.scba || false;
  const radio = opts.radio || false;
  const storm = opts.storm || false;
  return (
    shoulders(coat) +
    (storm
      ? `<path d="M88 206 Q120 214 152 206 L156 226 Q120 236 84 226 Z" fill="${coat}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`
      : `<path d="M92 206 Q120 214 148 206 L150 220 Q120 228 90 220 Z" fill="${coat}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`) +
    `<path d="M36 232 Q120 240 204 232" stroke="${REFLECT}" stroke-width="8" fill="none"/>` +
    `<path d="M36 232 Q120 240 204 232" stroke="${SILVER}" stroke-width="3" fill="none"/>` +
    `<path d="M120 214 V240" stroke="${S}" stroke-width="2" opacity="0.4"/>` +
    (scba
      ? `<path d="M96 205 L104 240 M144 205 L136 240" stroke="#22262a" stroke-width="6"/>` +
        `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M104 208 Q120 212 136 208 L140 224 Q120 236 100 224 Z" fill="#33383d"/><ellipse cx="120" cy="217" rx="12" ry="8" fill="#8fd8ea" opacity="0.7"/><circle cx="120" cy="228" r="4.5" fill="#22262a"/></g>`
      : '') +
    (radio
      ? `<path d="M150 205 L124 240" stroke="#22262a" stroke-width="7"/><rect x="150" y="214" width="15" height="24" rx="3" fill="#15181c" stroke="${S}" stroke-width="2"/><rect x="154" y="218" width="7" height="5" fill="#8fd8ea"/><path d="M157 214 v-7" stroke="${S}" stroke-width="2"/>`
      : '')
  );
};

const COLLAR = [
  () => turnoutCoat('#c9a66b'),
  () => turnoutCoat('#2b2f33'),
  () => turnoutCoat('#c9a66b', { scba: true }),
  () => turnoutCoat('#2b2f33', { scba: true }),
  () => turnoutCoat('#b98f4e', { radio: true }),
  () => turnoutCoat('#3a4046', { storm: true }),
];

// Chest insignia on the coat: badge, whistle, or name bar.
const INSIGNIA = [
  () => '',
  () => '',
  () => `<g transform="translate(98 224)" stroke="${S}" stroke-width="1.4" stroke-linejoin="round"><path d="M-8 -8 H8 V0 Q8 8 0 11 Q-8 8 -8 0 Z" fill="#f4c430"/><path d="M-8 -4 H8" stroke="${S}" stroke-width="1" opacity="0.5"/></g>`,
  () => `<g transform="translate(98 224)" stroke="${S}" stroke-width="1.2"><circle cx="0" cy="0" r="8" fill="${SILVER}"/><path d="M0 -8 L2 -2 8 0 2 2 0 8 -2 2 -8 0 -2 -2 Z" fill="#c0392b"/></g>`,
  () => `<path d="M100 206 Q120 218 140 206" fill="none" stroke="#22262a" stroke-width="2.5"/><rect x="128" y="214" width="16" height="8" rx="4" fill="${SILVER}" stroke="${S}" stroke-width="1.5"/><circle cx="131" cy="218" r="2" fill="${S}"/>`,
  () => `<rect x="132" y="216" width="30" height="7" rx="1.5" fill="${SILVER}" stroke="${S}" stroke-width="1.2"/><path d="M136 219.5 h22" stroke="${S}" stroke-width="1" opacity="0.5"/>`,
];

// Soot smudges painted on the skin (after the head, before facial hair).
const SOOT = [
  () => '',
  () => '',
  () => `<g fill="${SOOTC}" opacity="0.32"><ellipse cx="84" cy="150" rx="12" ry="8" transform="rotate(-12 84 150)"/><ellipse cx="156" cy="150" rx="12" ry="8" transform="rotate(12 156 150)"/></g>`,
  () => `<g fill="${SOOTC}" opacity="0.3"><ellipse cx="132" cy="112" rx="16" ry="7" transform="rotate(-8 132 112)"/><ellipse cx="150" cy="150" rx="11" ry="7" transform="rotate(14 150 150)"/></g>`,
  () => `<g fill="${SOOTC}" opacity="0.28"><ellipse cx="120" cy="142" rx="10" ry="6"/><ellipse cx="98" cy="140" rx="8" ry="4"/><ellipse cx="142" cy="140" rx="8" ry="4"/></g>`,
  () => `<path d="M70 138 Q92 146 96 168 Q78 164 70 150 Z" fill="${SOOTC}" opacity="0.3"/>`,
];

const FACIAL = [
  () => '',
  () => '',
  // stubble
  () => `<path d="M70 150 C78 196 96 208 120 208 C144 208 162 196 170 150 C170 176 150 192 120 192 C90 192 70 176 70 150 Z" fill="#00000026"/>`,
  // full beard
  (c) => `<path d="M64 146 C70 200 96 214 120 214 C144 214 170 200 176 146 C176 178 168 188 150 192 C150 178 90 178 90 192 C72 188 64 178 64 146 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // boxed short beard
  (c) => `<path d="M70 150 C74 188 92 202 120 202 C148 202 166 188 170 150 C170 168 160 176 148 178 C148 166 92 166 92 178 C80 176 70 168 70 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // walrus mustache — index 5, droops over and clears the mouth
  (c) => `<path d="M120 156 C104 147 84 151 80 167 C89 176 104 172 118 165 C119 170 121 170 122 165 C136 172 151 176 160 167 C156 151 136 147 120 156 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // goatee + mustache (mouth still shows between)
  (c) => `<path d="M120 158 C110 152 100 154 96 162 C104 165 112 162 120 160 C128 162 136 165 144 162 C140 154 130 152 120 158 Z" fill="${c}" stroke="${S}" stroke-width="2.5"/><path d="M108 176 q12 5 24 0 q3 15 -12 28 q-15 -13 -12 -28 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

const BROWS = [
  () => `<path d="M84 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // determined angled (inner low)
  () => `<path d="M84 102 l26 7" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M156 102 l-26 7" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // thick straight
  () => `<path d="M84 105 h28" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M128 105 h28" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // furrowed toward the center
  () => `<path d="M86 104 q13 4 24 3" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M154 104 q-13 4 -24 3" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // raised
  () => `<path d="M84 107 q13 -7 26 -1" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 106 q13 -6 26 1" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // bold arched
  () => `<path d="M84 108 q13 -8 26 0" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 108 q13 -8 26 0" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

const EYES = [
  // steady round
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4.6" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.6" fill="${S}"/>`,
  // determined focus
  () => `<path d="M86 121 q12 -3 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="128" r="4.4" fill="${S}"/><path d="M130 121 q12 -3 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="128" r="4.4" fill="${S}"/>`,
  // stern deep-set
  () => `<path d="M85 122 q13 -3 26 2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><circle cx="98" cy="128" r="4" fill="${S}"/><path d="M129 122 q13 -3 26 2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><circle cx="142" cy="128" r="4" fill="${S}"/>`,
  // wide alert
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="126" r="5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="126" r="5" fill="${S}"/>`,
  // narrowed grit
  () => `<path d="M86 124 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="129" r="3.4" fill="${S}"/><path d="M130 124 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="129" r="3.4" fill="${S}"/>`,
  // sharp almond
  () => `<path d="M86 126 q12 -9 24 0 q-12 7 -24 0 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="98" cy="126" r="4" fill="${S}"/><path d="M130 126 q12 -9 24 0 q-12 7 -24 0 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="142" cy="126" r="4" fill="${S}"/>`,
  // side glance
  () => `<ellipse cx="98" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="126" r="4.4" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="126" r="4.4" fill="${S}"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M112 142 q8 6 16 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="112" cy="141" r="1.6" fill="${S}"/><circle cx="128" cy="141" r="1.6" fill="${S}"/>`,
  () => `<path d="M120 130 L120 144 q-5 3 -9 1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

const MOUTH = [
  // set line
  () => `<path d="M104 168 q16 3 32 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // confident slight smile
  () => `<path d="M104 166 Q120 176 136 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // neutral
  () => `<path d="M106 168 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // shouting command (open)
  () => `<path d="M106 160 Q120 156 134 160 Q136 178 120 182 Q104 178 106 160 Z" fill="#7a2233" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 162 Q120 160 132 162 L130 167 Q120 165 110 167 Z" fill="#fff"/>`,
  // gritted teeth
  () => `<path d="M104 162 Q120 158 136 162 Q132 176 120 176 Q108 176 104 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M112 160 v15 M120 159 v17 M128 160 v15" stroke="${S}" stroke-width="1.6"/>`,
  // pressed serious
  () => `<path d="M106 167 q14 -2 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // slight smirk
  () => `<path d="M106 166 q14 6 28 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

const HAIR = [
  () => '',
  // short crop
  (c) => `<path d="M52 116 C52 72 84 46 120 46 C156 46 188 72 188 116 C188 100 172 90 150 92 C150 78 90 78 90 92 C68 90 52 100 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // side part
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.92"/>`,
  // receding sides
  (c) => `<path d="M52 120 C50 98 58 84 70 82 C66 100 66 112 72 126 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M188 120 C190 98 182 84 170 82 C174 100 174 112 168 126 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // short waves
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly short mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="74" cy="76" r="20"/><circle cx="104" cy="60" r="22"/><circle cx="140" cy="60" r="22"/><circle cx="168" cy="78" r="19"/><path d="M56 108 C56 76 84 52 120 52 C156 52 184 76 184 108 C184 94 168 86 150 88 C150 72 90 72 90 88 C72 86 56 94 56 108 Z"/></g>`,
  // low bun
  (c) => `<path d="M50 120 C50 70 84 44 120 44 C156 44 190 70 190 120 C190 96 172 84 150 88 C150 70 90 70 90 88 C68 84 50 96 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="34" r="12" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// Signature fire helmet: wide protective brim, domed crown with ribs, a base
// band, and a heraldic front shield. Options add a flipped-up visor or a
// traditional-leather eagle holder.
const fireHelmet = (shell, opts = {}) => {
  const band = opts.band || '#111111';
  const shieldCol = opts.shield || '#f4c430';
  const emblem = opts.emblem || '#7a1f1a';
  const visorUp = opts.visorUp || false;
  const eagle = opts.eagle || false;
  return (
    `<path d="M34 104 Q120 88 206 104 Q202 116 176 112 Q120 100 64 112 Q38 116 34 104 Z" fill="${shell}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M56 102 C54 52 84 34 120 34 C156 34 186 52 184 102 C150 90 90 90 56 102 Z" fill="${shell}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M120 36 C118 60 118 82 120 98 M96 40 C92 62 92 84 96 98 M144 40 C148 62 148 84 144 98" stroke="${S}" stroke-width="2" opacity="0.22" fill="none"/>` +
    `<path d="M56 96 Q120 86 184 96" stroke="${band}" stroke-width="6" fill="none"/>` +
    (visorUp ? `<path d="M62 92 Q120 78 178 92 Q176 104 120 100 Q64 104 62 92 Z" fill="#8fd8ea" opacity="0.45" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>` : '') +
    (eagle ? `<path d="M110 46 Q120 34 130 46 Q124 41 120 48 Q116 41 110 46 Z" fill="#caa14a" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>` : '') +
    `<g transform="translate(120 66)" stroke="${S}" stroke-width="2" stroke-linejoin="round">` +
    `<path d="M-13 -14 H13 V-1 Q13 12 0 17 Q-13 12 -13 -1 Z" fill="${shieldCol}"/>` +
    `<path d="M-13 -7 H13" stroke="${S}" stroke-width="1.4" opacity="0.5"/>` +
    `<path d="M0 -4 l3 6 -3 5 -3 -5 Z" fill="${emblem}"/>` +
    `</g>`
  );
};

const HELMET = [
  () => '',
  () => '',
  // classic red
  () => fireHelmet('#c0392b', { band: '#7a1f1a', shield: '#f4c430', emblem: '#7a1f1a' }),
  // yellow
  () => fireHelmet('#f4c430', { band: '#b8860b', shield: '#c0392b', emblem: '#ffffff' }),
  // white chief
  () => fireHelmet('#eef1f4', { band: '#c3c7cc', shield: '#c0392b', emblem: '#f4c430' }),
  // red with the visor flipped up
  () => fireHelmet('#c0392b', { band: '#7a1f1a', shield: '#f4c430', emblem: '#7a1f1a', visorUp: true }),
  // traditional leather with an eagle front holder
  () => fireHelmet('#6b4a2b', { band: '#3a2a20', shield: '#e6d08a', emblem: '#3a2a20', eagle: true }),
  // black
  () => fireHelmet('#2b2f33', { band: '#111111', shield: '#f4c430', emblem: '#2b2f33' }),
];

const CATS = {
  bg: BG,
  skin: SKIN,
  hairColor: HAIRC,
  ember: EMBER,
  tool: TOOL,
  collar: COLLAR,
  insignia: INSIGNIA,
  soot: SOOT,
  facial: FACIAL,
  brows: BROWS,
  eyes: EYES,
  nose: NOSE,
  mouth: MOUTH,
  hair: HAIR,
  helmet: HELMET,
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
  const bg = normColor(options.backgroundColor) || p('bg');
  const facialIdx = idx(seed, 'facial', FACIAL.length);
  // A helmet hides the crown hair; a drooping mustache clears the mouth.
  const helmetFrag = p('helmet')();
  const mouthFrag = facialIdx === MUSTACHE_IDX ? '' : p('mouth')();
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('ember')(),
    p('tool')(),
    neck(skin),
    p('collar')(),
    p('insignia')(),
    ears(skin),
    head(skin),
    p('soot')(),
    FACIAL[facialIdx](beardColor(hairc)),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    mouthFrag,
    helmetFrag ? '' : p('hair')(hairc),
    helmetFrag,
  ];
  return svgDoc(options.size, layers);
}
