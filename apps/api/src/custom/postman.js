/*!
 * "postman" — seed-composed 2D avatar style. Cheery mail carriers in postal
 * peaked caps (blue or red, horn or envelope badge) or a pith-style summer hat,
 * uniform shirts with epaulettes, a cross-body mailbag strap, envelopes,
 * parcels, postcards, wax-sealed letters, a paper plane flying by and a little
 * dog nipping at the bag. Every part is authored on the shared template
 * (viewBox 0 0 240 240, face at cx=120) so any cap + uniform + expression
 * combination lines up. The cap is a single wide silhouette that covers the
 * head dome and hides the crown hair. Expression-rich (avataaars-grade mouths
 * and eyes) — the dog chase is real. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('postman');
const S = '#1c1a17';
const W = 4;
const NAVY = '#27408f';
const DARKNAVY = '#1b2d66';
const RED = '#d63b2f';
const GOLD = '#e8b02a';
const CREAM = '#f6efe0';
const KRAFT = '#c89b66';

const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#e6c878', '#8a8f98', '#b0b0b0', '#e8e8e8', '#5c3a21'];
// Postal blue, envelope cream, red, sky, kraft brown.
const BG = ['#27408f', '#31519e', '#3a63b8', '#f6ecd7', '#efe2c4', '#d63b2f', '#e05545', '#bfe0f2', '#a9d3ee', '#c89b66', '#b8895a', '#dbe7f0', '#e8f0e2'];

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

// Small expression building blocks (shared eye anchors: cy 126, cx 98 / 142).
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

// Postal building blocks.
const envelope = (x, y, hw, hh, rot, col) =>
  `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="${-hw}" y="${-hh}" width="${2 * hw}" height="${2 * hh}" rx="2" fill="${col}" stroke="${S}" stroke-width="2.5"/><path d="M${-hw} ${-hh} L0 ${(hh * 0.25).toFixed(1)} L${hw} ${-hh}" fill="none" stroke="${S}" stroke-width="2"/></g>`;
const envBadge = (x, y, s) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-9" y="-6" width="18" height="12" rx="1.5" fill="${CREAM}" stroke="${S}" stroke-width="1.8"/><path d="M-9 -6 L0 2 L9 -6" fill="none" stroke="${S}" stroke-width="1.6"/></g>`;
const hornBadge = (x, y, s) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><circle r="6" fill="none" stroke="${GOLD}" stroke-width="2.6"/><path d="M-6 -1 Q-10 -8 -2 -9" fill="none" stroke="${GOLD}" stroke-width="2.6" stroke-linecap="round"/><path d="M5 -3 L12 -6 L12 1 Z" fill="${GOLD}" stroke="${S}" stroke-width="1.3" stroke-linejoin="round"/></g>`;

// HAT — the signature postal peaked cap: ONE wide silhouette (peak + a crown
// whose base spans the full head width at the meet line) so no skin pokes out
// above the brim, plus a pith-style summer hat. None entries let hair show.
const peakedCap = (crown, peak, band, badge) =>
  `<path d="M42 98 Q120 86 198 98 Q190 112 120 110 Q50 112 42 98 Z" fill="${peak}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M58 86 C58 52 86 42 120 42 C154 42 182 52 182 86 C150 76 90 76 58 86 Z" fill="${crown}" stroke="${S}" stroke-width="${W}"/>` +
  `<rect x="62" y="80" width="116" height="11" rx="2" fill="${band}" stroke="${S}" stroke-width="2"/>` +
  badge;
const HAT = [
  () => '',
  () => '',
  // classic postal blue cap, red band, gold post-horn badge
  () => peakedCap(NAVY, DARKNAVY, RED, hornBadge(120, 63, 1)),
  // red cap, navy band, envelope badge
  () => peakedCap(RED, '#a82a20', DARKNAVY, envBadge(120, 63, 1)),
  // bright blue cap, gold band, post-horn badge
  () => peakedCap('#3a63b8', DARKNAVY, GOLD, hornBadge(120, 63, 1)),
  // pith-style summer hat with a navy band
  () => `<path d="M30 101 Q120 85 210 101 Q120 118 30 101 Z" fill="#efe7d3" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M58 98 C58 48 86 32 120 32 C154 32 182 48 182 98 C150 89 90 89 58 98 Z" fill="#efe7d3" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M60 91 C96 83 144 83 180 91 L180 98 C144 90 96 90 60 98 Z" fill="${NAVY}"/>` +
    `<circle cx="120" cy="33" r="4.5" fill="#d9cdb2" stroke="${S}" stroke-width="2"/>`,
];

// HAIR — shown only when there is no cap. Takes (c).
const HAIR = [
  () => '',
  // crown swoop
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // short side part
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // tight coils
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="76" cy="78" r="18"/><circle cx="104" cy="62" r="20"/><circle cx="138" cy="62" r="20"/><circle cx="166" cy="80" r="17"/><path d="M58 110 C58 78 84 54 120 54 C156 54 182 78 182 110 C182 96 168 88 150 90 C150 74 90 74 90 90 C72 88 58 96 58 110 Z"/></g>`,
  // low bun
  (c) => `<path d="M50 120 C50 70 84 44 120 44 C156 44 190 70 190 120 C190 96 172 84 150 88 C150 70 90 70 90 88 C68 84 50 96 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="34" r="12" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // scalloped fringe
  (c) => `<path d="M52 116 C52 66 84 42 120 42 C156 42 188 66 188 116 C188 116 180 118 172 112 C170 118 160 120 156 112 C154 118 144 120 140 112 C138 118 128 120 124 112 C122 118 112 120 108 112 C106 118 96 120 92 112 C90 118 80 120 76 112 C72 118 60 118 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // receding sides
  (c) => `<path d="M52 120 C50 98 58 84 70 82 C66 100 66 112 72 126 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M188 120 C190 98 182 84 170 82 C174 100 174 112 168 126 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // pigtails
  (c) => `<circle cx="52" cy="128" r="22" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="188" cy="128" r="22" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M56 116 C56 70 84 44 120 44 C156 44 184 70 184 116 C184 96 168 82 150 84 C150 68 90 68 90 84 C72 82 56 96 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// COLLAR — uniform shirts, all with epaulettes on the shoulders.
const shoulders = (c) => `<path d="M54 240 L56 206 C84 222 156 222 184 206 L186 240 Z" fill="${c}"/>`;
const epaulettes = (c) =>
  `<g fill="${c}" stroke="${S}" stroke-width="2.2" stroke-linejoin="round"><path d="M57 207 l27 5 l-2 10 l-26 -6 Z"/><path d="M183 207 l-27 5 l2 10 l26 -6 Z"/></g>` +
  `<g fill="${GOLD}" stroke="${S}" stroke-width="1.2"><circle cx="63" cy="211" r="2.6"/><circle cx="177" cy="211" r="2.6"/></g>`;
const COLLAR = [
  // navy shirt, collar and red tie
  () => gw(shoulders(NAVY) + `<path d="M98 204 L120 226 L142 204 L132 204 L120 218 L108 204 Z" fill="${DARKNAVY}"/>`) +
    `<path d="M120 224 L112 231 L120 252 L128 231 Z" fill="${RED}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    epaulettes(NAVY),
  // postal blue shirt, open collar over a cream tee
  () => gw(shoulders('#3a63b8')) +
    `<path d="M104 206 L120 240 L136 206 Q120 214 104 206 Z" fill="#f2f0e8" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    gw(`<path d="M104 205 L120 224 L100 217 Z" fill="#2c50a0"/><path d="M136 205 L120 224 L140 217 Z" fill="#2c50a0"/>`) +
    epaulettes('#3a63b8'),
  // red courier polo with a zip and navy epaulettes
  () => gw(shoulders(RED) + `<path d="M102 205 Q120 219 138 205 L133 214 Q120 225 107 214 Z" fill="#a82a20"/>`) +
    `<path d="M120 223 V240" stroke="${S}" stroke-width="2.5"/><rect x="116.5" y="223" width="7" height="8" rx="1.5" fill="${GOLD}" stroke="${S}" stroke-width="1.4"/>` +
    epaulettes(DARKNAVY),
  // light blue summer shirt with a chest pocket
  () => gw(shoulders('#8fb3d9') + `<path d="M98 204 L120 224 L142 204 L132 204 L120 216 L108 204 Z" fill="#6f93bf"/>`) +
    `<rect x="86" y="224" width="19" height="15" rx="2" fill="#7fa3c9" stroke="${S}" stroke-width="2"/><path d="M86 229 h19" stroke="${S}" stroke-width="1.5"/>` +
    epaulettes('#8fb3d9'),
  // double-breasted winter coat with brass buttons
  () => gw(shoulders(DARKNAVY)) +
    `<path d="M120 208 V240" stroke="${S}" stroke-width="2" opacity="0.5"/>` +
    `<g fill="${GOLD}" stroke="${S}" stroke-width="1.2"><circle cx="108" cy="222" r="2.8"/><circle cx="132" cy="222" r="2.8"/><circle cx="108" cy="234" r="2.8"/><circle cx="132" cy="234" r="2.8"/></g>` +
    epaulettes(DARKNAVY),
];

// MAILBAG — the signature cross-body strap, optionally with the satchel
// peeking in at the lower right.
const strap = (c) =>
  `<path d="M62 204 L146 240 L170 240 L86 204 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<g transform="rotate(23 116 223)"><rect x="110" y="218" width="12" height="10" rx="1.5" fill="${GOLD}" stroke="${S}" stroke-width="1.6"/></g>`;
const satchel = (body, flap) =>
  `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="150" y="210" width="60" height="30" rx="6" fill="${body}"/><path d="M152 210 h56 v11 q-28 7 -56 0 Z" fill="${flap}"/><rect x="175" y="217" width="10" height="11" rx="2" fill="${GOLD}" stroke-width="1.6"/></g>`;
const MAILBAG = [
  () => '',
  // plain leather strap
  () => strap('#a8763e'),
  // strap and brown leather satchel
  () => strap('#8a5a30') + satchel('#a8763e', '#8a5a30'),
  // navy strap and red satchel with a horn emblem
  () => strap(DARKNAVY) + satchel(RED, '#a82a20') + hornBadge(196, 230, 0.7),
  // kraft satchel stuffed with letters
  () => strap('#a8763e') +
    `<g fill="${CREAM}" stroke="${S}" stroke-width="2"><rect x="156" y="200" width="17" height="12" rx="1.5" transform="rotate(-9 164 206)"/><rect x="186" y="198" width="17" height="12" rx="1.5" transform="rotate(8 194 204)"/></g>` +
    satchel(KRAFT, '#a8763e'),
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // worried, uneven
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // angled cross
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised / surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade expression set plus a dog-spotted special.
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — a love letter in the pile
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — one flight of stairs too many
  () => xeye(98, 126) + xeye(142, 126),
  // crying — the parcel got returned
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy closed
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content arcs
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance — checking the house numbers
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // spotted-the-dog panic — tiny pupils, trembling, one sweat drop (theme)
  () => `<circle cx="98" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="129" r="3.4" fill="${S}"/><circle cx="142" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="129" r="3.4" fill="${S}"/>` +
    `<g fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round" opacity="0.5"><path d="M88 143 q5 3 10 0"/><path d="M132 143 q5 3 10 0"/></g>` +
    `<path d="M168 102 C164 110 164 115 168 117 C172 115 172 110 168 102 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — full avataaars-grade set. Takes (skin) for the puffed-cheek eating
// variant; the rest ignore it. Index 4 is vomit, 5 is the dog-chase scream.
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big open laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace — wide rectangle with a teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — cartoonish light-green stream over the chin (index 4)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // dog-chase scream — huge dark open mouth (index 5)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // eating lunch on the route — puffed cheeks, wavy closed mouth (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line — "return to sender?!"
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // whistling on the route, with a floating note (theme)
  () => `<ellipse cx="120" cy="168" rx="6.5" ry="8" fill="#4a1420" stroke="${S}" stroke-width="3.5"/>` +
    `<g fill="none" stroke="${S}" stroke-width="2.2" stroke-linecap="round"><path d="M146 158 v-10"/><path d="M146 148 q6 2 8 6"/></g><circle cx="143.5" cy="159" r="3" fill="${S}"/>` +
    `<g fill="none" stroke="${S}" stroke-width="1.6" opacity="0.5"><path d="M134 166 q4 -1 6 -4"/><path d="M134 172 q5 0 8 -2"/></g>`,
  // licking a stamp — tongue out with a tiny stamp stuck to it (theme)
  () => `<path d="M104 162 Q120 174 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M113 166 Q112 183 121 183 Q130 183 129 166 Q121 172 113 166 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<g transform="rotate(-8 121 175)"><rect x="116" y="171" width="10" height="8" fill="${CREAM}" stroke="${S}" stroke-width="1.6"/><path d="M117.5 172.5 h7 v5 h-7 Z" fill="none" stroke="#c0392b" stroke-width="1"/></g>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="82" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.6"/><ellipse cx="158" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.6"/>`,
];

const FRECKLES = [
  () => '',
  () => '',
  () => `<g fill="#8d5524" opacity="0.5">${[[100, 150], [108, 154], [92, 154], [140, 150], [132, 154], [148, 154]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`,
];

// MAIL — a piece of post held up by the left shoulder.
const MAIL = [
  () => '',
  () => '',
  // an envelope held up
  () => envelope(48, 194, 17, 12, -12, CREAM),
  // a small string-tied parcel
  () => `<g transform="translate(46 208) rotate(-6)"><rect x="-17" y="-14" width="34" height="28" rx="3" fill="${KRAFT}" stroke="${S}" stroke-width="2.5"/><path d="M0 -14 V14 M-17 0 H17" stroke="#7a5426" stroke-width="3"/><circle cx="0" cy="0" r="2.6" fill="#7a5426"/></g>`,
  // a postcard with a stamp
  () => `<g transform="translate(48 200) rotate(8)"><rect x="-19" y="-13" width="38" height="26" rx="2" fill="#fdf8ec" stroke="${S}" stroke-width="2.5"/><rect x="7" y="-9" width="8" height="8" fill="#e05545" stroke="${S}" stroke-width="1.4"/><path d="M2 -13 V13" stroke="#b8b0a0" stroke-width="1.5"/><path d="M-15 -5 h13 M-15 1 h11 M-15 7 h13" stroke="#9aa4ae" stroke-width="1.8"/></g>`,
  // a letter closed with a red wax seal
  () => envelope(50, 200, 17, 12, 6, '#fdf6e4') +
    `<circle cx="50" cy="202" r="5.5" fill="#c0392b" stroke="${S}" stroke-width="1.8"/><circle cx="50" cy="202" r="2.4" fill="none" stroke="#7a1f14" stroke-width="1.4"/>`,
];

// FLYBY — something happening around the carrier: a paper plane, the little
// dog nipping at the bag, or letters fluttering away.
const FLYBY = [
  () => '',
  () => '',
  // a paper plane sailing past the temple
  () => `<g transform="translate(38 52) rotate(-14)"><path d="M-16 7 L19 -8 L4 13 L-2 6 Z" fill="#ffffff" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M19 -8 L-2 6 L-3 15" fill="none" stroke="${S}" stroke-width="2"/></g>` +
    `<g fill="none" stroke="${S}" stroke-width="1.8" opacity="0.4"><path d="M12 66 q-8 5 -16 4"/><path d="M14 74 q-6 4 -12 4"/></g>`,
  // the little dog, jaws snapping at the mailbag
  () => `<path d="M238 208 q9 -10 3 -17" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>` +
    `<ellipse cx="222" cy="228" rx="20" ry="14" fill="#e8c79a" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="199" cy="215" r="12" fill="#e8c79a" stroke="${S}" stroke-width="3"/>` +
    `<path d="M203 204 C209 196 217 198 216 208 C212 214 206 214 203 204 Z" fill="#a8763e" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M189 212 L174 207 L187 218 Z" fill="#fff" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M189 221 L177 228 L191 225 Z" fill="#fff" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<circle cx="174" cy="207" r="2.4" fill="${S}"/><circle cx="201" cy="211" r="2.4" fill="${S}"/>` +
    `<g fill="none" stroke="${S}" stroke-width="2" opacity="0.45"><path d="M236 196 q5 -4 3 -9"/><path d="M244 204 q5 -3 4 -9"/></g>`,
  // two letters fluttering away on the wind
  () => envelope(196, 52, 12, 8, -15, CREAM) + envelope(216, 84, 10, 7, 12, CREAM) +
    `<path d="M180 70 q10 6 22 4" fill="none" stroke="${S}" stroke-width="1.6" opacity="0.4"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hat: HAT, hair: HAIR, collar: COLLAR, mailbag: MAILBAG, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, blush: BLUSH, freckles: FRECKLES, mail: MAIL, flyby: FLYBY };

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
  // The cap hides the crown hair so buns and pigtails don't poke through it.
  const hatFrag = p('hat')();
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(),
    p('mailbag')(),
    p('blush')(),
    p('freckles')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('mail')(),
    p('flyby')(),
  ];
  return svgDoc(options.size, layers);
}
