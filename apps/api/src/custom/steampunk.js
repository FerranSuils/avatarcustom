/*!
 * "steampunk" — seed-composed 2D avatar style. Victorian inventors:
 * brass goggles (over the eyes or pushed up on the forehead), cog-trimmed
 * top hats, curled mustaches, monocles and rivet accents. All parts
 * authored on one template (viewBox 0 0 240 240, face at cx=120) so every
 * combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('steampunk');
const S = '#2b211a';
const W = 4;
const BRASS = '#c69a4c';
const BRASSD = '#8a6a2f';
const COPPER = '#b06a3a';

const SKIN = ['#ffdbb4', '#f8d3b0', '#eab188', '#c68642', '#8d5524', '#5c3a21', '#e8b98c', '#7a4a2b'];
const HAIRC = ['#2b2b2b', '#1c1c1c', '#4a3222', '#6f4e37', '#7a4a24', '#8a3a2a', '#b0752f', '#9a9a9a', '#d8d8d8'];
const BG = ['#7b3f3f', '#5c4033', '#3e5641', '#4a3b52', '#6b4226', '#2f4858', '#8a6d3b', '#553d2e', '#704248', '#41545c', '#6d5a3f', '#3a3a44'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Reusable brass cog / gear centred at (cx,cy).
const cog = (cx, cy, r, fill) => {
  let teeth = '';
  for (let i = 0; i < 8; i++) teeth += `<rect x="-2.4" y="${-(r + 4)}" width="4.8" height="6" rx="1" transform="rotate(${i * 45})"/>`;
  return `<g transform="translate(${cx} ${cy})" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"><g fill="${fill}">${teeth}</g><circle r="${r}" fill="${fill}"/><circle r="${(r / 2.6).toFixed(1)}" fill="${S}"/></g>`;
};

// Brass-ringed goggle lens with a tinted glass + rivets.
const lens = (cx, cy, r, tint) => {
  let rivets = '';
  for (let i = 0; i < 5; i++) {
    const a = (i * 72) * Math.PI / 180;
    rivets += `<circle cx="${(cx + (r - 4) * Math.cos(a)).toFixed(1)}" cy="${(cy + (r - 4) * Math.sin(a)).toFixed(1)}" r="1.6"/>`;
  }
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${BRASS}" stroke="${S}" stroke-width="${W}"/>` +
    `<circle cx="${cx}" cy="${cy}" r="${(r * 0.62).toFixed(1)}" fill="${tint}" stroke="${S}" stroke-width="2"/>` +
    `<g fill="${BRASSD}">${rivets}</g>`;
};

// Top hat with a banded crown. Cog variants mount gears on the band.
const topHat = (band) =>
  `<path d="M44 100 C44 92 78 88 120 88 C162 88 196 92 196 100 C196 108 162 112 120 112 C78 112 44 108 44 100 Z" fill="#1c1c1c" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M70 96 L74 34 C74 28 166 28 166 34 L170 96 C150 100 90 100 70 96 Z" fill="#242424" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<rect x="72" y="74" width="96" height="15" fill="${band}"/>` +
  `<path d="M72 74 h96 M72 89 h96" stroke="${S}" stroke-width="2"/>`;

// Victorian hairstyles — only shown when no hat.
const HAIR = [
  () => '',
  // neat side part
  (c) => `<path d="M54 116 C54 70 84 44 120 44 C156 44 186 70 186 116 C186 96 170 84 150 86 C150 66 96 64 88 82 C78 74 60 92 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // updo bun
  (c) => `<circle cx="120" cy="40" r="20" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M56 116 C56 72 84 48 120 48 C156 48 184 72 184 116 C184 98 168 86 150 88 C150 72 90 72 90 88 C72 86 56 98 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // pompadour swept up
  (c) => `<path d="M56 116 C52 60 84 34 120 34 C150 34 176 52 182 96 C176 76 152 72 150 72 C150 60 96 60 90 84 C78 80 60 96 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M88 40 C110 26 140 28 162 44 C140 36 110 36 88 40 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // ringlets
  (c) => `<path d="M50 120 C46 68 82 42 120 42 C158 42 194 68 190 120 C190 98 172 84 150 86 C150 66 90 66 90 86 C68 84 50 98 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="52" cy="140" r="12"/><circle cx="58" cy="164" r="12"/><circle cx="188" cy="140" r="12"/><circle cx="182" cy="164" r="12"/></g>`,
  // balding professor (side tufts)
  (c) => `<path d="M52 118 C52 100 60 92 74 90 C68 108 70 122 78 132 L64 132 C56 130 52 124 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M188 118 C188 100 180 92 166 90 C172 108 170 122 162 132 L176 132 C184 130 188 124 188 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M62 94 C86 86 154 86 178 94 C154 90 86 90 62 94 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // mad-scientist frizz
  (c) => `<path d="M50 110 C40 80 44 54 60 44 C54 62 58 72 66 78 C60 60 70 40 88 36 C82 52 84 62 92 68 C92 48 108 34 120 34 C132 34 148 48 148 68 C156 62 158 52 152 36 C170 40 180 60 174 78 C182 72 186 62 180 44 C196 54 200 80 190 110 C180 92 60 92 50 110 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

const HAT = [
  () => '',
  () => '',
  // classic top hat + brass band + copper cog
  () => topHat(BRASS) + cog(150, 82, 8, COPPER),
  // tall hat, strap band + twin gears
  () => topHat('#3a3a3a') + `<rect x="72" y="68" width="96" height="6" fill="${BRASS}"/>` + cog(96, 81, 7, BRASS) + cog(112, 83, 5, COPPER),
  // bowler / derby + cog
  () => `<path d="M52 100 C52 94 80 92 120 92 C160 92 188 94 188 100 C188 106 160 110 120 110 C80 110 52 106 52 100 Z" fill="#2b2b2b" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M74 96 C74 60 96 46 120 46 C144 46 166 60 166 96 C150 100 90 100 74 96 Z" fill="#333" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><rect x="76" y="82" width="88" height="12" fill="${BRASS}"/>` + cog(150, 88, 7, COPPER),
  // top hat with a pipe + gear cluster
  () => topHat(COPPER) + cog(148, 58, 9, BRASS) + cog(160, 72, 6, COPPER) + `<rect x="150" y="38" width="6" height="20" rx="3" fill="${BRASS}" stroke="${S}" stroke-width="1.5"/>`,
];

// Brass goggles — over the eyes or pushed up on the forehead.
const GOGGLES = [
  () => '',
  // over the eyes, clear lenses
  () => lens(98, 126, 20, '#cfe8ec') + lens(142, 126, 20, '#cfe8ec') + `<rect x="116" y="122" width="8" height="8" rx="2" fill="${BRASSD}"/><path d="M78 122 C70 120 64 122 58 128 M162 122 C170 120 176 122 182 128" fill="none" stroke="${BRASSD}" stroke-width="6" stroke-linecap="round"/>`,
  // over the eyes, tinted amber lenses
  () => lens(98, 126, 20, '#c9902f') + lens(142, 126, 20, '#c9902f') + `<rect x="116" y="122" width="8" height="8" rx="2" fill="${BRASSD}"/><path d="M78 122 C70 120 64 122 58 128 M162 122 C170 120 176 122 182 128" fill="none" stroke="${BRASSD}" stroke-width="6" stroke-linecap="round"/>`,
  // pushed up on the forehead, clear lenses
  () => `<rect x="54" y="96" width="132" height="11" rx="5" fill="${COPPER}" stroke="${S}" stroke-width="3"/>` + lens(97, 101, 15, '#cfe8ec') + lens(143, 101, 15, '#cfe8ec') + `<rect x="112" y="98" width="16" height="7" rx="2" fill="${BRASSD}"/>`,
  // pushed up on the forehead, tinted lenses
  () => `<rect x="54" y="96" width="132" height="11" rx="5" fill="${COPPER}" stroke="${S}" stroke-width="3"/>` + lens(97, 101, 15, '#8a9a3a') + lens(143, 101, 15, '#8a9a3a') + `<rect x="112" y="98" width="16" height="7" rx="2" fill="${BRASSD}"/>`,
  // leather aviator goggles over the eyes
  () => `<path d="M70 126 C70 112 88 108 98 108 C108 108 114 116 120 116 C126 116 132 108 142 108 C152 108 170 112 170 126 C170 140 152 146 142 146 C132 146 126 138 120 138 C114 138 108 146 98 146 C88 146 70 140 70 126 Z" fill="#5a3d2b" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + lens(98, 126, 15, '#bfe0e4') + lens(142, 126, 15, '#bfe0e4'),
];

const BROWS = [
  () => `<path d="M84 106 q14 -6 26 -1 M130 105 q12 -5 26 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M84 106 h26 M130 106 h26" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // quizzical (right brow raised)
  () => `<path d="M84 108 q14 -3 26 1 M130 100 q12 -6 26 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // bushy
  () => `<path d="M83 106 q14 -5 28 0 M129 106 q14 -5 28 0" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // serious angled
  () => `<path d="M85 105 l26 3 M129 108 l26 -3" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

const EYES = [
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  () => `<ellipse cx="98" cy="126" rx="12" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="12" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="4.5" fill="${S}"/>`,
  // focused to the side
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="102" cy="126" r="5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="146" cy="126" r="5" fill="${S}"/>`,
  // wide curious
  () => `<circle cx="98" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="5.5" fill="${S}"/><circle cx="142" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5.5" fill="${S}"/>`,
  // half-lidded refined
  () => `<path d="M87 124 q11 5 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="128" r="3.5" fill="${S}"/><path d="M131 124 q11 5 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="128" r="3.5" fill="${S}"/>`,
  // content (closed)
  () => `<path d="M87 126 q11 6 22 0 M131 126 q11 6 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 130 q-5 12 -2 16 q3 3 6 1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M116 148 q4 4 8 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
];

const MOUTH = [
  () => `<path d="M106 164 Q120 176 134 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M108 166 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // smirk
  () => `<path d="M106 166 q16 6 28 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // pursed
  () => `<path d="M112 166 q8 3 16 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M116 160 q4 3 8 0" fill="none" stroke="${S}" stroke-width="2.5"/>`,
  // open pleasant
  () => `<ellipse cx="120" cy="168" rx="9" ry="7" fill="#8a3b3b" stroke="${S}" stroke-width="3"/>`,
  // frown
  () => `<path d="M106 172 Q120 160 134 172" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// Curled Victorian mustaches (optional). Color follows the hair tone.
const MUST = [
  () => '',
  () => '',
  // handlebar (ends curled up)
  (c) => `<path d="M120 158 C112 152 104 154 100 160 C94 158 86 160 84 168 C82 176 88 180 94 176 C90 172 92 166 98 166 C104 166 108 162 114 162 C116 162 118 163 120 165 C122 163 124 162 126 162 C132 162 136 166 142 166 C148 166 150 172 146 176 C152 180 158 176 156 168 C154 160 146 158 140 160 C136 154 128 152 120 158 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // big imperial curl
  (c) => `<path d="M120 156 C108 150 92 150 82 158 C74 164 72 176 80 182 C82 174 88 170 96 170 C104 170 112 166 120 164 C128 166 136 170 144 170 C152 170 158 174 160 182 C168 176 166 164 158 158 C148 150 132 150 120 156 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // pencil curled
  (c) => `<path d="M120 160 C112 156 100 157 94 162 C90 165 92 170 96 168 C100 165 106 164 112 164 C116 163 118 164 120 165 C122 164 124 163 128 164 C134 164 140 165 144 168 C148 170 150 165 146 162 C140 157 128 156 120 160 Z" fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // mustache + full beard (gentleman)
  (c) => `<path d="M120 158 C110 152 98 154 92 160 C86 158 80 162 82 170 C86 168 90 168 96 168 C102 168 110 165 120 164 C130 165 138 168 144 168 C150 168 154 168 158 170 C160 162 154 158 148 160 C142 154 130 152 120 158 Z M86 168 C86 190 100 204 120 204 C140 204 154 190 154 168 C150 184 138 192 120 192 C102 192 90 184 86 168 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

// Monocle over the right eye (optional).
const MONOCLE = [
  () => '',
  () => '',
  () => `<circle cx="142" cy="126" r="15" fill="#eef6f7" fill-opacity="0.3" stroke="${BRASS}" stroke-width="3.5"/><circle cx="142" cy="126" r="15" fill="none" stroke="${S}" stroke-width="1.5"/><path d="M150 138 C154 150 152 164 144 176" fill="none" stroke="${BRASSD}" stroke-width="2.5"/><circle cx="144" cy="178" r="3" fill="${BRASS}" stroke="${S}" stroke-width="1"/>`,
];

// Cog / rivet accents (optional).
const COG = [
  () => '',
  () => '',
  // temple gears
  () => cog(168, 116, 8, BRASS) + cog(177, 128, 5, COPPER),
  // rivet studs on the cheeks
  () => `<circle cx="72" cy="150" r="3" fill="${BRASS}" stroke="${S}" stroke-width="1"/><circle cx="168" cy="150" r="3" fill="${BRASS}" stroke="${S}" stroke-width="1"/><circle cx="80" cy="164" r="2.5" fill="${COPPER}"/><circle cx="160" cy="164" r="2.5" fill="${COPPER}"/>`,
  // cheek gear + neck bolt
  () => cog(70, 150, 9, COPPER) + `<rect x="60" y="176" width="8" height="10" rx="2" fill="${BRASS}" stroke="${S}" stroke-width="1.5"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hat: HAT, hair: HAIR, goggles: GOGGLES, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, mustache: MUST, monocle: MONOCLE, cog: COG };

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
  // A hat hides the hair so tall styles don't poke through it.
  const hatFrag = p('hat')();
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    ears(skin),
    head(skin),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('cog')(),
    p('mouth')(),
    p('mustache')(hairc),
    p('monocle')(),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('goggles')(),
  ];
  return svgDoc(options.size, layers);
}
