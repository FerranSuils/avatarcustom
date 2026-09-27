/*!
 * "biker" — seed-composed 2D avatar style. Rugged motorcyclists with a flat,
 * bold-outline look. All parts authored on one template (viewBox 0 0 240 240,
 * face at cx=120) so every combination fits. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('biker');
const S = '#111';
const W = 4;

// Rugged, diverse skin tones.
const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#e0ac69', '#c68642', '#a5673f', '#8d5524', '#6b4423', '#5c3a21'];
// Hair / beard tones — plenty of black, grey and salt-and-pepper for a road-worn cast.
const HAIRC = ['#1a1a1a', '#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#8a8a8a', '#b0b0b0', '#d9d0c0', '#caa14a', '#b34a3a'];
// Asphalt grey, chrome, sunset highway, black, flame orange, leather.
const BG = ['#3a3d42', '#4a4e54', '#c8ced4', '#b0b8c0', '#ff8c42', '#ff6b35', '#1a1a1a', '#111111', '#ff5a1f', '#2c3e50', '#5d4037', '#6b4f36', '#e0712f'];
// Helmet paint / bandana cloth colors (work for both helmets and do-rags).
const HEADC = ['#1a1a1a', '#8b2e2e', '#20222b', '#2c3e50', '#b7c0c8', '#e0712f', '#26402f', '#3a2c4a'];

// Biker hair colors are all natural, so a beard just inherits the hair tone;
// the guard keeps things safe if an off-palette color ever passes through.
const NATURAL = HAIRC;
const beardColor = (c) => NATURAL.includes(c) ? c : '#3a2a20';

// A woven braid running from (x,y) downward for `len`, used by braided beards.
const braid = (x, y, len, c) => {
  let s = `<rect x="${x - 8}" y="${y}" width="16" height="${len}" rx="8" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
  const n = Math.max(2, Math.floor(len / 16));
  for (let i = 0; i < n; i++) {
    const yy = y + 9 + (i * (len - 14)) / n;
    s += `<path d="M${x - 8} ${yy} Q${x} ${yy + 7} ${x + 8} ${yy}" fill="none" stroke="${S}" stroke-width="2.5"/>`;
  }
  return s;
};

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Shoulders / neckline base shared by the collar variants.
const shoulders = (fill) =>
  `<path d="M26 240 L26 228 C26 214 52 208 86 206 C98 214 108 218 120 218 C132 218 142 214 154 206 C188 208 214 214 214 228 L214 240 Z" fill="${fill}" stroke="${S}" stroke-width="${W}"/>`;

// Goggles pushed up on the helmet dome (amber lenses + strap).
const goggles =
  `<g stroke="${S}" stroke-width="3"><path d="M62 60 Q120 44 178 60" fill="none"/>` +
  `<ellipse cx="94" cy="60" rx="16" ry="12" fill="#6b4a1f"/><ellipse cx="146" cy="60" rx="16" ry="12" fill="#6b4a1f"/>` +
  `<path d="M110 60 h20" stroke-width="4"/>` +
  `<ellipse cx="90" cy="57" rx="5" ry="2.5" fill="#fff" opacity="0.4" stroke="none"/>` +
  `<ellipse cx="142" cy="57" rx="5" ry="2.5" fill="#fff" opacity="0.4" stroke="none"/></g>`;

const HAIR = [
  () => '',
  // slicked back
  (c) => `<path d="M54 118 C54 72 84 46 120 46 C156 46 186 72 186 118 C186 102 172 92 150 94 C150 80 90 80 90 94 C68 92 54 102 54 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g stroke="${S}" stroke-width="2" opacity="0.4" fill="none"><path d="M96 60 q20 -8 48 0"/><path d="M88 74 q30 -8 64 0"/></g>`,
  // short crop
  (c) => `<path d="M56 116 C56 74 84 48 120 48 C156 48 184 74 184 116 C184 104 172 94 150 94 C150 84 90 84 90 94 C68 94 56 104 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long mane with two hanging side locks
  (c) => `<path d="M48 122 C48 70 82 42 120 42 C158 42 192 70 192 122 C192 98 174 84 152 88 C152 66 88 66 88 88 C66 84 48 98 48 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M50 112 C42 152 44 186 52 206 C60 196 62 180 68 160 C60 142 54 126 58 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M190 112 C198 152 196 186 188 206 C180 196 178 180 172 160 C180 142 186 126 182 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // greaser pompadour
  (c) => `<path d="M54 116 C54 68 80 38 120 38 C152 38 178 58 184 92 C176 68 150 60 130 68 C122 54 96 56 82 74 C70 78 56 92 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // mohawk
  (c) => `<path d="M100 98 L106 34 L118 62 L120 30 L122 62 L134 34 L140 98 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

const HEADWEAR = [
  () => '',
  () => '',
  // open-face helmet with pushed-up goggles
  (c) => `<path d="M50 100 C50 56 84 36 120 36 C156 36 190 56 190 100 C150 86 90 86 50 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M50 98 C46 120 48 146 60 154 L72 148 C62 138 60 116 64 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M190 98 C194 120 192 146 180 154 L168 148 C178 138 180 116 176 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="48" y="94" width="144" height="12" rx="6" fill="${c}" stroke="${S}" stroke-width="${W}"/>${goggles}`,
  // open-face helmet with a racing stripe + goggles
  (c) => `<path d="M50 100 C50 56 84 36 120 36 C156 36 190 56 190 100 C150 86 90 86 50 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M50 98 C46 120 48 146 60 154 L72 148 C62 138 60 116 64 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M190 98 C194 120 192 146 180 154 L168 148 C178 138 180 116 176 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M112 40 C110 60 110 78 112 96 L128 96 C130 78 130 60 128 40 Z" fill="#f2f2f2" opacity="0.85"/><rect x="48" y="94" width="144" height="12" rx="6" fill="${c}" stroke="${S}" stroke-width="${W}"/>${goggles}`,
  // half / German helmet with rivets
  (c) => `<path d="M54 94 C54 58 86 42 120 42 C154 42 186 58 186 94 C150 82 90 82 54 94 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M48 92 L192 92 L186 104 L54 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g fill="#c8ced4" stroke="${S}" stroke-width="1.5">${[70, 120, 170].map((x) => `<circle cx="${x}" cy="70" r="3.5"/>`).join('')}</g>`,
  // do-rag with tied tails
  (c) => `<path d="M48 104 C48 62 84 42 120 42 C156 42 192 62 192 104 C150 86 90 86 48 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M186 92 l24 -8 l-10 16 l16 8 l-24 6 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // do-rag with a skull emblem
  (c) => `<path d="M48 104 C48 62 84 42 120 42 C156 42 192 62 192 104 C150 86 90 86 48 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M186 92 l24 -8 l-10 16 l16 8 l-24 6 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g fill="#eee" opacity="0.92"><circle cx="120" cy="70" r="12"/><rect x="112" y="78" width="16" height="8" rx="2"/></g><circle cx="115" cy="69" r="3" fill="${c}"/><circle cx="125" cy="69" r="3" fill="${c}"/>`,
  // tied bandana with fold line + paisley dots
  (c) => `<path d="M48 106 C48 64 84 44 120 44 C156 44 192 64 192 106 C150 88 90 88 48 106 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M52 96 C90 84 150 84 188 96" fill="none" stroke="${S}" stroke-width="2" opacity="0.5"/><path d="M184 96 l24 -6 l-10 15 l15 7 l-23 6 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g fill="#fff" opacity="0.5">${[[80, 74], [120, 68], [160, 74]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5"/>`).join('')}</g>`,
];

const BROWS = [
  // angry V
  () => `<path d="M86 104 L110 111" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M154 104 L130 111" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // heavy flat bushy
  () => `<path d="M84 106 h28" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M128 106 h28" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // furrowed scowl
  () => `<path d="M86 103 Q98 104 110 109" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M154 103 Q142 104 130 109" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // thick straight, set low
  () => `<path d="M85 108 h27" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M128 108 h27" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // one raised, skeptical
  () => `<path d="M86 104 h24" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 98 q12 -4 24 0" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // hard downturned frown
  () => `<path d="M86 100 q12 8 24 4" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 104 q12 -4 24 -4" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

const EYES = [
  // intense, heavy upper lid
  () => `<path d="M84 122 q14 -6 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="127" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4.5" fill="${S}"/><path d="M128 122 q14 -6 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="127" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.5" fill="${S}"/>`,
  // narrowed glare
  () => `<path d="M86 124 Q98 118 110 124 Q98 132 86 124 Z" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="125" r="4" fill="${S}"/><path d="M130 124 Q142 118 154 124 Q142 132 130 124 Z" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="141" cy="125" r="4" fill="${S}"/>`,
  // angry slits
  () => `<path d="M86 126 L110 122" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="127" r="3.5" fill="${S}"/><path d="M154 126 L130 122" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="140" cy="127" r="3.5" fill="${S}"/>`,
  // wide stare
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="123" r="5" fill="${S}"/><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="123" r="5" fill="${S}"/>`,
  // deep-set, shadowed
  () => `<path d="M85 121 q13 -3 26 2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><circle cx="98" cy="128" r="4" fill="${S}"/><path d="M129 121 q13 -3 26 2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><circle cx="142" cy="128" r="4" fill="${S}"/>`,
  // one-eyed squint
  () => `<path d="M86 126 q12 -3 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="127" r="3.5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="5" fill="${S}"/>`,
];

const NOSE = [
  () => '',
  // broad bridge
  () => `<path d="M120 132 q-7 12 -4 17 q4 4 8 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // crooked, once-broken
  () => `<path d="M118 130 l-6 10 l5 4 l-4 6 q6 4 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  // wide with flared nostrils
  () => `<path d="M112 146 q8 6 16 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="113" cy="145" r="1.6" fill="${S}"/><circle cx="127" cy="145" r="1.6" fill="${S}"/>`,
];

const MOUTH = [
  // grim, set line
  () => `<path d="M104 168 q16 4 32 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // smirk
  () => `<path d="M106 166 q14 6 28 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // scowl
  () => `<path d="M104 172 Q120 160 136 172" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // snarl with bared teeth
  () => `<path d="M106 166 Q120 170 134 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 165 v5 M122 166 v5" stroke="${S}" stroke-width="2"/>`,
  // shout, teeth bared
  () => `<path d="M104 160 Q120 156 136 160 Q132 182 120 184 Q108 182 104 160 Z" fill="#7a2233" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M106 162 h28" stroke="#fff" stroke-width="4"/>`,
  // flat neutral
  () => `<path d="M106 166 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // faint grin
  () => `<path d="M106 166 Q120 176 134 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

const BEARD = [
  () => '',
  // heavy stubble
  () => `<path d="M70 150 C78 196 96 208 120 208 C144 208 162 196 170 150 C170 176 150 192 120 192 C90 192 70 176 70 150 Z" fill="#00000026"/>`,
  // full beard
  (c) => `<path d="M64 146 C70 200 96 214 120 214 C144 214 170 200 176 146 C176 178 168 188 150 192 C150 178 90 178 90 192 C72 188 64 178 64 146 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // full beard finished with two woven braids
  (c) => `<path d="M66 146 C72 196 96 208 120 208 C144 208 168 196 174 146 C174 176 166 186 150 190 C150 176 90 176 90 190 C74 186 66 176 66 146 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` + braid(108, 196, 36, c) + braid(132, 196, 36, c),
  // goatee + mustache
  (c) => `<path d="M120 158 C108 150 96 152 92 164 C101 168 111 164 120 161 C129 164 139 168 148 164 C144 152 132 150 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3"/><path d="M108 176 q12 6 24 0 q-2 22 -12 32 q-10 -10 -12 -32 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // mutton chops + mustache
  (c) => `<path d="M62 118 C58 158 70 190 96 198 L102 150 C88 150 78 140 76 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M178 118 C182 158 170 190 144 198 L138 150 C152 150 162 140 164 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 158 C108 150 96 152 92 164 C101 168 111 164 120 161 C129 164 139 168 148 164 C144 152 132 150 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // handlebar mustache
  (c) => `<path d="M120 160 C110 150 96 150 86 156 C80 160 74 170 68 168 C74 176 86 172 94 166 C104 160 112 162 120 165 C128 162 136 160 146 166 C154 172 166 176 172 168 C166 170 160 160 154 156 C144 150 130 150 120 160 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // full beard + mustache
  (c) => `<path d="M64 146 C70 200 96 214 120 214 C144 214 170 200 176 146 C176 178 168 188 150 192 C150 178 90 178 90 192 C72 188 64 178 64 146 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 158 C108 150 94 152 90 164 C100 168 111 164 120 161 C129 164 140 168 150 164 C146 152 132 150 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
];

const GLASSES = [
  () => '',
  () => '',
  // dark aviators
  () => `<g stroke="${S}" stroke-width="4"><path d="M76 116 L114 116 Q116 130 106 138 Q92 143 82 135 Q76 126 76 116 Z" fill="#15151a"/><path d="M126 116 L164 116 Q164 126 158 135 Q148 143 134 138 Q124 130 126 116 Z" fill="#15151a"/><path d="M114 120 q6 -3 12 0" fill="none"/><path d="M76 118 l-12 -3" fill="none"/><path d="M164 118 l12 -3" fill="none"/></g>`,
  // dark wraparound visor
  () => `<path d="M72 116 Q120 108 168 116 L166 132 Q120 143 74 132 Z" fill="#15151a" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M120 111 v29" stroke="${S}" stroke-width="1.5" opacity="0.4"/><path d="M72 118 l-8 -3" stroke="${S}" stroke-width="4"/><path d="M168 118 l8 -3" stroke="${S}" stroke-width="4"/>`,
  // round dark shades
  () => `<g stroke="${S}" stroke-width="4"><circle cx="98" cy="126" r="16" fill="#15151a"/><circle cx="142" cy="126" r="16" fill="#15151a"/><path d="M114 126 h12" fill="none"/><path d="M82 122 l-14 -4" fill="none"/><path d="M158 122 l14 -4" fill="none"/></g>`,
  // rectangular dark shades
  () => `<g stroke="${S}" stroke-width="4"><rect x="78" y="114" width="36" height="24" rx="4" fill="#15151a"/><rect x="126" y="114" width="36" height="24" rx="4" fill="#15151a"/><path d="M114 122 h12" fill="none"/><path d="M78 120 l-12 -3" fill="none"/><path d="M162 120 l12 -3" fill="none"/></g>`,
  // dark wayfarer shades
  () => `<g stroke="${S}" stroke-width="4"><path d="M78 114 L116 114 L112 138 Q98 142 84 138 Z" fill="#15151a"/><path d="M124 114 L162 114 L156 138 Q142 142 128 138 Z" fill="#15151a"/><path d="M116 118 h8" fill="none"/><path d="M78 118 l-12 -3" fill="none"/><path d="M162 118 l12 -3" fill="none"/></g>`,
];

const COLLAR = [
  () => '',
  // leather jacket with a zipper + collar
  () => shoulders('#1c1c1c') + `<path d="M86 206 L120 218 L104 236 Z" fill="#111" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M154 206 L120 218 L136 236 Z" fill="#111" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M120 218 V240" stroke="#555" stroke-width="4"/><g stroke="#777" stroke-width="1.5">${[224, 230, 236].map((y) => `<path d="M116 ${y} h8"/>`).join('')}</g>`,
  // studded leather
  () => shoulders('#1c1c1c') + `<path d="M86 206 L120 218 L104 236 Z" fill="#111" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M154 206 L120 218 L136 236 Z" fill="#111" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><g fill="#c8ced4" stroke="${S}" stroke-width="1">${[[60, 224], [74, 220], [166, 220], [180, 224]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>`,
  // denim vest with a patch
  () => shoulders('#3b5a7a') + `<path d="M120 216 V240" stroke="#22364a" stroke-width="3"/><rect x="60" y="216" width="26" height="22" rx="2" fill="#e8dcc0" stroke="${S}" stroke-width="2"/><path d="M64 222 h18 M64 228 h18 M64 234 h12" stroke="#7a2233" stroke-width="2"/>`,
  // bandana knotted around the neck
  () => shoulders('#33373d') + `<path d="M92 210 Q120 226 148 210 L156 222 Q120 240 84 222 Z" fill="#8b2e2e" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><g fill="#fff" opacity="0.4">${[[104, 220], [120, 224], [136, 220]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`,
  // plain crew tee
  () => shoulders('#5b6169') + `<path d="M96 208 Q120 224 144 208" fill="none" stroke="${S}" stroke-width="3"/>`,
  // leather with a chain
  () => shoulders('#1c1c1c') + `<path d="M86 206 L120 218 L104 236 Z" fill="#111" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M154 206 L120 218 L136 236 Z" fill="#111" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M96 220 Q120 240 144 220" fill="none" stroke="#d0d0d0" stroke-width="4"/><g fill="#d0d0d0">${[[108, 231], [120, 234], [132, 231]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5"/>`).join('')}</g>`,
];

const PIERCING = [
  () => '',
  () => '',
  // septum ring
  () => `<path d="M112 148 a10 10 0 0 0 16 0" fill="none" stroke="#c8ced4" stroke-width="3"/>`,
  // nostril stud
  () => `<circle cx="132" cy="146" r="2.6" fill="#f5d76e" stroke="${S}" stroke-width="1"/>`,
  // ear studs, both sides
  () => `<circle cx="55" cy="150" r="3.4" fill="#c8ced4" stroke="${S}" stroke-width="1"/><circle cx="185" cy="150" r="3.4" fill="#c8ced4" stroke="${S}" stroke-width="1"/>`,
  // eyebrow ring
  () => `<circle cx="112" cy="107" r="4" fill="none" stroke="#c8ced4" stroke-width="2.5"/>`,
  // lip ring
  () => `<circle cx="120" cy="181" r="4.5" fill="none" stroke="#c8ced4" stroke-width="2.5"/>`,
];

const MOUTHITEM = [
  () => '',
  () => '',
  () => '',
  // toothpick in the corner
  () => `<path d="M136 168 l20 5" stroke="#caa14a" stroke-width="3" stroke-linecap="round"/>`,
  // cigarette with a curl of smoke
  () => `<rect x="134" y="165" width="24" height="5" rx="1" fill="#f5f0e1" stroke="${S}" stroke-width="1.5"/><rect x="153" y="165" width="6" height="5" fill="#e07a3c"/><path d="M160 164 q6 -8 0 -16 q-6 -6 0 -14" fill="none" stroke="#bbb" stroke-width="2" opacity="0.5"/>`,
];

const TATTOO = [
  () => '',
  () => '',
  // teardrop under the left eye
  () => `<path d="M98 138 q-4 5 0 11 q4 -6 0 -11 Z" fill="#2c3e50"/>`,
  // tribal flame on the right temple
  () => `<path d="M168 112 q10 6 6 18 q6 -6 2 -16 q6 8 2 16 q10 -8 4 -22 Z" fill="#2c3e50"/>`,
  // small skull on the left jaw
  () => `<g transform="translate(72 176)" fill="#2c3e50"><circle cx="0" cy="0" r="6"/><rect x="-4" y="4" width="8" height="4" rx="1"/><circle cx="-2" cy="-1" r="1.6" fill="#fff"/><circle cx="2" cy="-1" r="1.6" fill="#fff"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, helmetColor: HEADC, collar: COLLAR, hair: HAIR, headwear: HEADWEAR, beard: BEARD, tattoo: TATTOO, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, mouthitem: MOUTHITEM, piercing: PIERCING, glasses: GLASSES };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const headc = p('helmetColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // A helmet, do-rag or bandana hides the crown hair.
  const headFrag = p('headwear')(headc);
  // Dark sunglasses over the eyes suppress the eye render.
  const glassesFrag = p('glasses')();
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('collar')(),
    ears(skin),
    head(skin),
    p('beard')(beardColor(hairc)),
    p('tattoo')(),
    p('brows')(),
    glassesFrag ? '' : p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('mouthitem')(),
    p('piercing')(),
    glassesFrag,
    headFrag ? '' : p('hair')(hairc),
    headFrag,
  ];
  return svgDoc(options.size, layers);
}
