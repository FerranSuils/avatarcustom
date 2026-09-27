/*!
 * "nurse" — seed-composed 2D avatar style. Friendly nurses: a small white
 * cross cap pinned ATOP the hair (the hair always shows — the cap is a
 * clip-on accessory, not a head cover), tidy varied hairstyles, scrubs and
 * classic uniform collars, stethoscopes and lanyard badges, plus a full
 * avataaars-grade expression set (vomit included — night shifts are rough).
 * Authored on the shared template (viewBox 0 0 240 240, face at cx=120) so
 * every combination fits. Add entries to any array for more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('nurse');
const S = '#243038';
const W = 4;

// Diverse complexions.
const SKIN = ['#ffe0bd', '#ffd0a8', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21'];
// Tidy hair in natural tones, plus a couple of fun dyes.
const HAIRC = ['#2b2b2b', '#3a2a20', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#caa14a', '#e6c878', '#b34a3a', '#8a8f98', '#d76fb0', '#e8e8e8'];
// Soft caring backgrounds: mint, powder blue, blush pink, lavender, white-grey…
const BG = ['#dff2ea', '#d8e9f7', '#f9e0e6', '#e9e2f6', '#eef1f4', '#d5ede4', '#fbe9dd', '#dcedf9', '#e3f0dc', '#f6dfe8', '#e0e5f5', '#f7f3ec', '#d9f0ef'];
// Scrub / cardigan / lanyard accents (pinks, teals, lilac — not doctor blues).
const SCRUB = ['#e07a9a', '#3aa08f', '#9a7fd1', '#e8896b', '#6aaed9', '#58b892'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M105 192 h30 v24 h-30 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (col) =>
  `<path d="M26 240 C28 214 56 205 96 204 L112 220 Q120 224 128 220 L144 204 C184 205 212 214 214 240 Z" fill="${col}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

// A little plus/cross, centered on (cx, cy); arm half-width u.
const cross = (cx, cy, u, col) =>
  `<path d="M${cx - u} ${cy - 3 * u} h${2 * u} v${2 * u} h${2 * u} v${2 * u} h${-2 * u} v${2 * u} h${-2 * u} v${-2 * u} h${-2 * u} v${-2 * u} h${2 * u} Z" fill="${col}" stroke="${S}" stroke-width="1.6" stroke-linejoin="round"/>`;
// A tiny heart at (cx, cy) — for heart-eyes and the heart pin.
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 8} C${cx - 13} ${cy - 1} ${cx - 7} ${cy - 13} ${cx} ${cy - 5} C${cx + 7} ${cy - 13} ${cx + 13} ${cy - 1} ${cx} ${cy + 8} Z" fill="#e35d6a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;
// Shared low crown used by several hairstyles.
const crown = (c) =>
  `<path d="M58 116 C58 74 86 46 120 46 C154 46 182 74 182 116 C182 98 168 86 150 88 C150 72 90 72 90 88 C72 86 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;

// Uniform collars. `c` is the scrub/cardigan accent color.
const COLLAR = [
  // classic whites with a pointed collar and a red-cross pin
  () =>
    shoulders('#f6f8f9') +
    `<path d="M103 204 L120 220 L103 216 Z" fill="#ffffff" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M137 204 L120 220 L137 216 Z" fill="#ffffff" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M120 222 V240" stroke="${S}" stroke-width="2" opacity="0.3"/>` +
    cross(96, 218, 2.6, '#e0533a'),
  // white pinafore apron with a cross bib over a colored dress
  (c) =>
    shoulders(c) +
    `<path d="M96 240 L96 214 Q120 206 144 214 L144 240 Z" fill="#ffffff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M98 216 L86 206 M142 216 L154 206" stroke="${S}" stroke-width="2.5"/>` +
    cross(120, 226, 3.4, '#e0533a'),
  // modern scrubs V-neck
  (c) =>
    shoulders(c) +
    `<path d="M114 204 L120 216 L126 204" fill="none" stroke="#00000033" stroke-width="6" stroke-linejoin="round"/>` +
    `<path d="M108 204 L120 224 L132 204" fill="none" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`,
  // scrubs V-neck with a chest pocket
  (c) =>
    shoulders(c) +
    `<path d="M108 204 L120 224 L132 204" fill="none" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<rect x="150" y="216" width="26" height="20" rx="2" fill="#00000018" stroke="${S}" stroke-width="2"/>`,
  // cozy cardigan over a white top
  (c) =>
    shoulders('#f6f8f9') +
    `<path d="M26 240 C28 214 56 205 96 204 L106 214 L100 240 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M214 240 C212 214 184 205 144 204 L134 214 L140 240 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<circle cx="112" cy="224" r="2.2" fill="${S}"/><circle cx="112" cy="234" r="2.2" fill="${S}"/><circle cx="128" cy="224" r="2.2" fill="${S}"/><circle cx="128" cy="234" r="2.2" fill="${S}"/>`,
  // round-neck tunic with a zip
  (c) =>
    shoulders(c) +
    `<path d="M104 205 C104 216 111 222 120 222 C129 222 136 216 136 205" fill="none" stroke="${S}" stroke-width="3.5"/>` +
    `<path d="M120 222 V240" stroke="${S}" stroke-width="2.5"/>` +
    `<rect x="117" y="224" width="6" height="8" rx="2" fill="#cdd6db" stroke="${S}" stroke-width="1.8"/>`,
];

// Stethoscope or lanyard + ID badge on the chest. `c` is the accent color.
const NECKWEAR = [
  () => '',
  () => '',
  // stethoscope, chestpiece centered
  (c) =>
    `<g fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"><path d="M110 196 C104 214 112 224 120 226"/><path d="M130 196 C136 214 128 224 120 226"/><path d="M120 226 V232"/></g>` +
    `<circle cx="120" cy="234" r="8" fill="#cdd6db" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="120" cy="234" r="3.5" fill="#a9b3b9"/>`,
  // stethoscope, chestpiece swung to the side
  (c) =>
    `<g fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"><path d="M110 196 C102 212 100 226 104 236"/><path d="M130 196 C140 212 148 224 150 232"/></g>` +
    `<circle cx="110" cy="196" r="3.5" fill="${c}"/>` +
    `<circle cx="150" cy="234" r="9" fill="#cdd6db" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="150" cy="234" r="4" fill="#a9b3b9"/>`,
  // lanyard with an ID badge
  (c) =>
    `<path d="M106 205 L118 230 M134 205 L122 230" stroke="${c}" stroke-width="4" stroke-linecap="round"/>` +
    `<rect x="109" y="228" width="22" height="15" rx="2" fill="#ffffff" stroke="${S}" stroke-width="2.5"/>` +
    `<rect x="112" y="231" width="7" height="9" rx="1.5" fill="#e8b98c"/>` +
    `<path d="M121 233 h7 M121 237 h7" stroke="#9aa4ac" stroke-width="1.5"/>`,
  // retractable badge reel clipped at the hip
  (c) =>
    `<circle cx="88" cy="214" r="7" fill="${c}" stroke="${S}" stroke-width="2.5"/>` +
    `<path d="M90 220 q4 6 8 9" fill="none" stroke="#9aa4ac" stroke-width="2"/>` +
    `<g transform="translate(102 236) rotate(10)"><rect x="-10" y="-7" width="20" height="14" rx="2" fill="#ffffff" stroke="${S}" stroke-width="2.5"/><path d="M-6 -2 h12 M-6 2 h9" stroke="#9aa4ac" stroke-width="1.5"/></g>`,
];

// The signature nurse cap: a SMALL white cap with a cross, pinned atop the
// hair — the hair always shows beneath it (it never covers the head dome).
const capBase =
  `<path d="M84 64 L94 34 Q120 26 146 34 L156 64 Q120 54 84 64 Z" fill="#ffffff" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
  `<path d="M96 38 L102 60 M144 38 L138 60" stroke="${S}" stroke-width="1.5" opacity="0.22"/>`;
const CAP = [
  () => '',
  () => '',
  () => '',
  // classic winged cap, red cross
  () => capBase + cross(120, 46, 3.2, '#e0533a'),
  // rounded pillbox cap, red cross
  () =>
    `<path d="M88 62 C88 40 100 30 120 30 C140 30 152 40 152 62 Q120 54 88 62 Z" fill="#ffffff" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    cross(120, 46, 3, '#e0533a'),
  // winged cap with a colored cross and trim
  (c) =>
    capBase +
    `<path d="M86 63 Q120 53 154 63" fill="none" stroke="${c}" stroke-width="3.5"/>` +
    cross(120, 45, 3.2, c),
  // winged cap with a colored band stripe
  (c) =>
    capBase +
    `<path d="M90 58 Q120 48 150 58" fill="none" stroke="${c}" stroke-width="5"/>` +
    cross(120, 41, 2.4, '#e0533a'),
];

// Tidy hair — always shown (the cap pins ON it). `c` is hair color.
const HAIR = [
  // classic top bun
  (c) => `<circle cx="120" cy="32" r="15" fill="${c}" stroke="${S}" stroke-width="${W}"/>` + crown(c),
  // side bun
  (c) => crown(c) + `<circle cx="174" cy="70" r="12" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M168 66 q6 -4 10 2" fill="none" stroke="${S}" stroke-width="1.5" opacity="0.35"/>`,
  // high ponytail sweeping right
  (c) => crown(c) + `<path d="M152 50 C186 38 202 60 196 92 C192 116 184 134 174 146 L164 134 C176 116 182 94 174 72 C170 60 160 56 152 58 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // low ponytail
  (c) => `<path d="M50 120 C50 70 84 44 120 44 C156 44 190 70 190 120 C190 96 172 84 150 88 C150 70 90 70 90 88 C68 84 50 96 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M186 112 C204 122 204 152 190 172 L176 152 C186 140 184 124 176 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // chin-length bob
  (c) => `<path d="M50 120 C50 68 84 42 120 42 C156 42 190 68 190 120 C190 150 184 168 178 180 L166 176 C172 150 170 108 150 92 C120 84 100 86 90 92 C70 108 68 150 74 176 L62 180 C56 168 50 150 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // short crop
  (c) => `<path d="M52 116 C52 72 84 46 120 46 C156 46 188 72 188 116 C188 100 172 90 150 92 C150 78 90 78 90 92 C68 90 52 100 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // soft cloud curls
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  // pigtails
  (c) => `<circle cx="52" cy="128" r="22" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="188" cy="128" r="22" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M56 116 C56 70 84 44 120 44 C156 44 184 70 184 116 C184 96 168 82 150 84 C150 68 90 68 90 84 C72 82 56 96 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // side braid hanging by the shoulder
  (c) => crown(c) + `<g fill="${c}" stroke="${S}" stroke-width="3"><circle cx="50" cy="150" r="10"/><circle cx="46" cy="170" r="9"/><circle cx="44" cy="188" r="8"/><circle cx="43" cy="202" r="4"/></g>`,
  // waves with a scalloped fringe
  (c) => `<path d="M52 116 C52 66 84 42 120 42 C156 42 188 66 188 116 C188 116 180 118 172 112 C170 118 160 120 156 112 C154 118 144 120 140 112 C138 118 128 120 124 112 C122 118 112 120 108 112 C106 118 96 120 92 112 C90 118 80 120 76 112 C72 118 60 118 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

const BROWS = [
  // soft
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // flat
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // worried (inner ends up)
  () => `<path d="M88 108 L110 100" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 100 L152 108" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised, surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // determined angled
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// Full expression set. cy≈126, left cx≈98, right cx≈142.
const EYES = [
  // kind round with highlight
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="4.6" fill="${S}"/><circle cx="96" cy="123" r="1.8" fill="#fff"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="127" r="4.6" fill="${S}"/><circle cx="140" cy="123" r="1.8" fill="#fff"/>`,
  // hearts
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X
  () => `<g stroke="${S}" stroke-width="5" stroke-linecap="round"><path d="M90 118 L106 134 M106 118 L90 134"/><path d="M134 118 L150 134 M150 118 L134 134"/></g>`,
  // crying, one tear
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="4.5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="4.5" fill="${S}"/><path d="M90 137 C86 145 86 151 90 154 C94 157 99 154 99 149 C99 145 95 141 90 137 Z" fill="#7cc4ee" stroke="${S}" stroke-width="2.5"/>`,
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.6" fill="${S}"/>`,
  // squint-happy
  () => `<path d="M87 129 Q98 118 109 129" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 129 Q142 118 153 129" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised-wide
  () => `<circle cx="98" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4" fill="${S}"/><circle cx="142" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4" fill="${S}"/>`,
  // closed-content with lashes
  () => `<path d="M88 125 q10 7 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 125 q10 7 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M87 127 l-4 4 M153 127 l4 4" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // side-glance
  () => `<ellipse cx="98" cy="126" rx="11" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="105" cy="127" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="149" cy="127" r="4.5" fill="${S}"/>`,
  // long-shift tired (half lids + under-eye bags)
  () => `<path d="M86 122 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="128" r="4" fill="${S}"/><path d="M90 137 q8 5 16 0" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.45"/><path d="M130 122 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="128" r="4" fill="${S}"/><path d="M134 137 q8 5 16 0" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.45"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

// Full avataaars-grade mouth set (~y165). Takes the skin color for the
// chewing-cheek variant; the rest ignore it.
const MOUTH = [
  // smile
  () => `<path d="M104 164 Q120 180 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh
  () => `<path d="M98 158 Q120 154 142 158 Q140 186 120 190 Q100 186 98 158 Z" fill="#a03a44" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 160 Q120 157 140 160 L138 167 Q120 164 102 167 Z" fill="#fff"/>`,
  // serious line
  () => `<path d="M106 167 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 173 Q120 159 136 173" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grimace (teeth grid)
  () => `<rect x="99" y="156" width="42" height="19" rx="7" fill="#ffffff" stroke="${S}" stroke-width="3.5"/><path d="M99 165.5 h42 M110 156 v19 M120 156 v19 M130 156 v19" stroke="${S}" stroke-width="2"/>`,
  // scream-open
  () => `<path d="M103 154 Q120 148 137 154 Q143 182 120 192 Q97 182 103 154 Z" fill="#7c2f3a" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M106 156 Q120 152 134 156 L133 162 Q120 158 107 162 Z" fill="#ffffff"/><path d="M109 184 Q120 176 131 184 Q120 190 109 184 Z" fill="#e5738a"/>`,
  // tongue-out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="122" cy="174" rx="7" ry="8" fill="#e5738a" stroke="${S}" stroke-width="3"/><path d="M122 170 v7" stroke="${S}" stroke-width="1.5" opacity="0.4"/>`,
  // vomit (even nurses get queasy)
  () => `<path d="M104 158 Q120 152 136 158 Q138 172 120 176 Q102 172 104 158 Z" fill="#8c3a3a" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M106 166 C102 180 104 192 110 200 Q120 206 130 200 C136 192 138 180 134 166 Q120 174 106 166 Z" fill="#a8dd77" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="105" cy="203" r="3" fill="#a8dd77" stroke="${S}" stroke-width="2"/><circle cx="134" cy="204" r="2.5" fill="#a8dd77" stroke="${S}" stroke-width="2"/><path d="M113 178 q3 3 6 0 M121 188 q3 3 6 0" fill="none" stroke="#79b34f" stroke-width="2" stroke-linecap="round"/>`,
  // eating / chewing (cheek full of snack)
  (sk) => `<circle cx="143" cy="163" r="12" fill="${sk}" stroke="${S}" stroke-width="3.5"/><path d="M98 168 q6 5 12 0 q6 5 12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="103" cy="181" r="1.6" fill="${S}"/><circle cx="111" cy="186" r="1.6" fill="${S}"/>`,
  // disbelief wavy
  () => `<path d="M101 168 q6 -7 13 0 q6 7 13 0 q6 -7 12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thermometer in the mouth
  () => `<ellipse cx="114" cy="167" rx="7" ry="5" fill="#9c3f3f" stroke="${S}" stroke-width="3"/><g transform="translate(114 167) rotate(-12)"><rect x="0" y="-3.5" width="48" height="7" rx="3.5" fill="#f4f8f9" stroke="${S}" stroke-width="2.5"/><path d="M10 -3.5 v7 M18 -3.5 v7 M26 -3.5 v7 M34 -3.5 v7" stroke="#9aa4ac" stroke-width="1.5"/><circle cx="44" cy="0" r="4" fill="#e0533a" stroke="${S}" stroke-width="2"/></g>`,
  // gentle caring smile with dimples
  () => `<path d="M106 165 Q120 176 134 165" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="102" cy="165" r="2" fill="${S}"/><circle cx="138" cy="165" r="2" fill="${S}"/>`,
];

// Themed extras: syringe, clipboard, bandaid, heart pin, fob watch.
const ACCESSORY = [
  () => '',
  () => '',
  () => '',
  // cartoonish syringe by the shoulder
  () => `<g transform="translate(196 178) rotate(40)"><path d="M0 -22 V-36" stroke="#9aa4ac" stroke-width="2.5"/><rect x="-4" y="-24" width="8" height="5" rx="1.5" fill="#cfd8dd" stroke="${S}" stroke-width="1.8"/><rect x="-8" y="-19" width="16" height="32" rx="3" fill="#eef4f7" stroke="${S}" stroke-width="2.8"/><path d="M-8 -8 h16 M-8 0 h16 M-8 8 h16" stroke="${S}" stroke-width="1.3" opacity="0.3"/><rect x="-12" y="13" width="24" height="5" rx="2.5" fill="#cfd8dd" stroke="${S}" stroke-width="2"/><rect x="-3" y="18" width="6" height="10" rx="2" fill="#cfd8dd" stroke="${S}" stroke-width="2"/><circle cx="0" cy="-38" r="2.2" fill="#bfe3f2"/></g>`,
  // clipboard with a checked chart
  () => `<g transform="translate(46 208) rotate(8)"><rect x="-21" y="-28" width="42" height="56" rx="4" fill="#d9b06a" stroke="${S}" stroke-width="3"/><rect x="-16" y="-22" width="32" height="46" rx="2" fill="#ffffff" stroke="${S}" stroke-width="2"/><rect x="-9" y="-33" width="18" height="9" rx="3" fill="#9aa4ac" stroke="${S}" stroke-width="2.5"/><path d="M-10 -12 h20 M-10 -4 h20 M-10 4 h13" stroke="#9aa4ac" stroke-width="1.8"/><path d="M-10 14 l4 4 l8 -8" fill="none" stroke="#3aa08f" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  // bandaid on the cheek
  () => `<g transform="translate(158 149) rotate(-18)"><rect x="-14" y="-6.5" width="28" height="13" rx="6.5" fill="#f2c894" stroke="${S}" stroke-width="2.5"/><rect x="-5" y="-6.5" width="10" height="13" fill="#e8b478"/><g fill="#00000033"><circle cx="-2" cy="-2.5" r="1"/><circle cx="2" cy="0" r="1"/><circle cx="-2" cy="2.5" r="1"/><circle cx="2" cy="-4" r="1"/></g></g>`,
  // little heart pin on the chest
  () => `<g transform="translate(98 216) scale(0.62)">${heart(0, 0)}</g><circle cx="95" cy="212" r="1.4" fill="#ffffff" opacity="0.8"/>`,
  // classic fob watch on a ribbon
  () => `<path d="M138 206 l10 4 l-2 8 l-10 -4 Z" fill="#e0533a" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M142 212 q4 6 2 9" fill="none" stroke="${S}" stroke-width="1.5"/><circle cx="144" cy="226" r="8" fill="#f4f8f9" stroke="${S}" stroke-width="2.5"/><circle cx="144" cy="226" r="6" fill="none" stroke="#cdd6db" stroke-width="1"/><path d="M144 226 L144 221 M144 226 L147 228" stroke="${S}" stroke-width="1.5" stroke-linecap="round"/>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="82" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.55"/><ellipse cx="158" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.55"/>`,
];

const CATS = {
  bg: BG,
  skin: SKIN,
  hairColor: HAIRC,
  scrubColor: SCRUB,
  collar: COLLAR,
  neckwear: NECKWEAR,
  cap: CAP,
  hair: HAIR,
  brows: BROWS,
  eyes: EYES,
  nose: NOSE,
  mouth: MOUTH,
  accessory: ACCESSORY,
  blush: BLUSH,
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
  const scrub = p('scrubColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // Back to front: body, chest gear, face, features, hair, then the little
  // cap pinned ON the hair, and hand-held extras on top.
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    p('collar')(scrub),
    p('neckwear')(scrub),
    ears(skin),
    head(skin),
    p('blush')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('hair')(hairc),
    p('cap')(scrub),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
