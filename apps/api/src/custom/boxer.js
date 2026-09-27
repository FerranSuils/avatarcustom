/*!
 * "boxer" — seed-composed 2D avatar style. Boxing fighters with a flat,
 * bold-outline look: padded red/blue/black training headgear (one wide
 * silhouette that frames the face and tucks the head under it) or bare fight
 * hair (buzz, mohawk fade, cornrows, curls…), flattened and crooked boxing
 * noses, optional shiners / sweat / bandaids, satin robes, tank tops or a
 * corner towel, gloves up by the shoulder and a championship belt. Authored on
 * the shared template (viewBox 0 0 240 240, face at cx=120) so every
 * combination fits. Headgear hides the crown hair and the ears (its side pads
 * cover them). Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('boxer');
const S = '#111';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#f2c6a0', '#eab188', '#e8b98c', '#dca877', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21'];
const HAIRC = ['#151515', '#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#caa14a', '#b0b0b0', '#3a2a20'];
// Headgear + glove leathers: corner red, corner blue, pro black.
const GEARC = ['#c0392b', '#2e5bd7', '#23262b'];
// Ring blues, corner reds, gym greys, spotlight golds, navy, canvas.
const BG = ['#7fa8d9', '#2f4a6b', '#d95757', '#f0b9b0', '#c9ced4', '#aab2ba', '#f5d06e', '#ffe29a', '#31456e', '#e8dcc2', '#9fd0c9', '#eef1f6', '#caa9d9'];

const neck = (skin) =>
  `<path d="M102 190 h36 v26 h-36 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (col) =>
  `<path d="M26 240 C28 214 56 205 96 204 L112 220 Q120 224 128 220 L144 204 C184 205 212 214 214 240 Z" fill="${col}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

// Padded training headgear: ONE wide silhouette — the dome follows the head
// (wider than it at every meet line) and the side pads run down over the ears
// to the jaw, leaving an open face window; a thin strap cups the chin.
const headgear = (c) =>
  `<path d="M88 182 C80 160 78 132 82 104 Q120 94 158 104 C162 132 160 160 152 182 C158 189 170 187 177 177 C191 159 198 139 197 119 C195 73 172 26 120 26 C68 26 45 73 43 119 C42 139 49 159 63 177 C70 187 82 189 88 182 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M80 44 C92 74 94 88 92 100 M160 44 C148 74 146 88 148 100 M120 28 V92" stroke="#00000030" stroke-width="3" fill="none" stroke-linecap="round"/>` +
  `<circle cx="60" cy="134" r="15" fill="#00000022"/><circle cx="60" cy="134" r="6" fill="#00000033"/>` +
  `<circle cx="180" cy="134" r="15" fill="#00000022"/><circle cx="180" cy="134" r="6" fill="#00000033"/>` +
  `<path d="M88 182 C98 210 142 210 152 182" fill="none" stroke="${c}" stroke-width="5"/>` +
  `<path d="M88 182 C98 210 142 210 152 182" fill="none" stroke="${S}" stroke-width="1.5" opacity="0.4"/>`;

// HAT — none (hair shows) or the padded headgear with small trim variations.
const HAT = [
  () => '',
  () => '',
  () => '',
  () => '',
  (c) => headgear(c),
  // white center stripe over the dome
  (c) => headgear(c) + `<path d="M108 27 Q120 25 132 27 L134 92 Q120 87 106 92 Z" fill="#f4f4f4" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // white star on the brow pad
  (c) => headgear(c) + `<path d="M120 65 l2.8 5.8 6.4 .9 -4.6 4.5 1.1 6.3 -5.7 -3 -5.7 3 1.1 -6.3 -4.6 -4.5 6.4 -.9 Z" fill="#f4f4f4" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // white lace-up crossings down the front
  (c) => headgear(c) + `<g stroke="#f4f4f4" stroke-width="2.5" stroke-linecap="round"><path d="M112 38 l16 9 M128 38 l-16 9 M112 51 l16 9 M128 51 l-16 9 M112 64 l16 9 M128 64 l-16 9"/></g>`,
];

// HAIR — fight-night cuts, shown only when there is no headgear. Takes (c).
const HAIR = [
  () => '',
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // mohawk fade
  (c) => `<path d="M56 118 C56 74 84 48 120 48 C156 48 184 74 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" opacity="0.35"/><path d="M107 90 C102 56 108 32 120 26 C132 32 138 56 133 90 Q120 82 107 90 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // cornrows
  (c) => `<path d="M56 116 C56 72 84 46 120 46 C156 46 184 72 184 116 C184 100 170 88 150 90 C150 78 90 78 90 90 C70 88 56 100 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="none" stroke="${S}" stroke-width="2" opacity="0.55"><path d="M96 50 Q90 68 94 88"/><path d="M112 46 Q108 66 111 86"/><path d="M128 46 Q126 66 129 86"/><path d="M144 50 Q142 68 146 88"/><path d="M80 58 Q74 74 78 92"/><path d="M160 58 Q158 74 162 92"/></g>`,
  // short curls
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M56 114 C56 74 84 50 120 50 C156 50 184 74 184 114 C184 100 170 90 150 92 C150 80 90 80 90 92 C70 90 56 100 56 114 Z"/><circle cx="78" cy="82" r="12"/><circle cx="98" cy="66" r="13"/><circle cx="120" cy="60" r="13"/><circle cx="142" cy="66" r="13"/><circle cx="162" cy="82" r="12"/></g>`,
  // afro
  (c) => `<circle cx="120" cy="74" r="58" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M62 118 C62 118 62 96 76 90 C110 86 130 86 164 90 C178 96 178 118 178 118 Z" fill="${c}"/>`,
  // flat top
  (c) => `<path d="M70 92 L74 46 L166 46 L170 92 C150 82 90 82 70 92 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // short crop
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // fade with a shaved part
  (c) => `<path d="M58 114 C58 74 86 48 120 48 C154 48 182 74 182 114 C182 102 170 92 150 92 C150 82 90 82 90 92 C70 92 58 102 58 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M100 52 Q96 68 98 84" stroke="#00000045" stroke-width="3" fill="none"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // game-face scowl
  () => `<path d="M86 100 l24 8" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M154 100 l-24 8" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // worried
  () => `<path d="M86 108 l24 -7" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M154 108 l-24 -7" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // one raised
  () => `<path d="M84 98 q13 -8 26 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h26" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// EYES — cy≈126, left cx≈98, right cx≈142. Expressions front and center.
const EYES = [
  // open round
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  // hearts
  () => `<g fill="#e0426e" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M98 134 C90 126 85 119 89 113 C92 108 97 109 98 114 C99 109 104 108 107 113 C111 119 106 126 98 134 Z"/><path d="M142 134 C134 126 129 119 133 113 C136 108 141 109 142 114 C143 109 148 108 151 113 C155 119 150 126 142 134 Z"/></g>`,
  // dizzy X-X (just took a hook)
  () => `<g stroke="${S}" stroke-width="5" stroke-linecap="round"><path d="M90 118 L106 134 M106 118 L90 134"/><path d="M134 118 L150 134 M150 118 L134 134"/></g>`,
  // crying a tear
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="4.6" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="4.6" fill="${S}"/><path d="M86 140 C82 148 82 154 86 157 C90 154 90 148 86 140 Z" fill="#7ec8e3" stroke="${S}" stroke-width="2"/><path d="M154 144 C151 150 151 155 154 157 C157 155 157 150 154 144 Z" fill="#7ec8e3" stroke="${S}" stroke-width="2" opacity="0.85"/>`,
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  // squint-happy
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="4" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="4" fill="${S}"/>`,
  // closed content, little lashes
  () => `<path d="M88 127 q10 7 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 127 q10 7 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M92 132 l-3 4 M104 133 l3 4 M136 133 l-3 4 M148 132 l3 4" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // side glance
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="4.5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="4.5" fill="${S}"/>`,
  // determined half-lidded stare
  () => `<path d="M85 121 h26" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><circle cx="98" cy="128" r="4.5" fill="${S}"/><path d="M129 121 h26" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><circle cx="142" cy="128" r="4.5" fill="${S}"/>`,
];

// SHINER — a bruise around one eye. Mostly none.
const SHINER = [
  () => '',
  () => '',
  () => '',
  () => `<ellipse cx="98" cy="130" rx="18" ry="14" fill="#7d5ba6" opacity="0.4"/><ellipse cx="96" cy="133" rx="11" ry="8" fill="#4a3a7a" opacity="0.35"/>`,
  () => `<ellipse cx="142" cy="130" rx="18" ry="14" fill="#7d5ba6" opacity="0.4"/><ellipse cx="144" cy="133" rx="11" ry="8" fill="#4a3a7a" opacity="0.35"/>`,
];

// NOSE — boxing noses: hooks, flats, crooks and squashes around y128–148.
const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // flat and wide
  () => `<path d="M108 141 q12 8 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><circle cx="110" cy="139" r="1.8" fill="${S}"/><circle cx="130" cy="139" r="1.8" fill="${S}"/>`,
  // crooked left
  () => `<path d="M123 128 L114 136 L121 143 Q117 148 112 146" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  // crooked right
  () => `<path d="M117 128 L126 136 L119 143 Q123 148 128 146" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  // squashed button
  () => `<ellipse cx="120" cy="143" rx="9" ry="5.5" fill="#00000022" stroke="${S}" stroke-width="3"/>`,
  // bumped bridge
  () => `<path d="M120 128 q-7 4 -5 10 q-4 6 2 9 q4 2 7 -1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
];

// MARKS — tape, bandaids, sweat, scrapes. Mostly none.
const MARKS = [
  () => '',
  () => '',
  () => '',
  // white tape across the bridge of the nose
  () => `<rect x="105" y="131" width="30" height="11" rx="3" fill="#f4f4f4" stroke="${S}" stroke-width="2.5"/><path d="M111 131 v11 M120 131 v11 M129 131 v11" stroke="#c9ced4" stroke-width="1.5"/>`,
  // bandaid on the cheekbone
  () => `<g transform="translate(152 152) rotate(-24)"><rect x="-13" y="-6" width="26" height="12" rx="5" fill="#e8c39e" stroke="${S}" stroke-width="2.5"/><rect x="-5" y="-4" width="10" height="8" rx="2" fill="#d8a87c"/><circle cx="-9" cy="0" r="1" fill="#b98b60"/><circle cx="9" cy="0" r="1" fill="#b98b60"/></g>`,
  // sweat drops
  () => `<g fill="#9fd8f0" stroke="${S}" stroke-width="1.8"><path d="M84 142 C80 150 80 155 84 157 C88 155 88 150 84 142 Z"/><path d="M158 138 C154 146 154 151 158 153 C162 151 162 146 158 138 Z"/></g>`,
  // scraped chin
  () => `<path d="M97 188 l11 -3 M99 193 l11 -3" stroke="#c0392b" stroke-width="2.5" stroke-linecap="round" opacity="0.85"/>`,
];

// MOUTH — the full expression set, y≈156..210. Takes (skin) (chewing uses it).
const MOUTH = [
  // smile
  () => `<path d="M104 164 Q120 180 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh
  () => `<path d="M102 160 Q120 168 138 160 Q136 186 120 188 Q104 186 102 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M105 162 Q120 168 135 162 L135 168 Q120 172 105 168 Z" fill="#fff" stroke="${S}" stroke-width="1.5"/><ellipse cx="120" cy="181" rx="8" ry="5" fill="#e5738a"/>`,
  // serious line
  () => `<path d="M106 167 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 173 Q120 158 136 173" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grimace (teeth grid)
  () => `<g stroke="${S}"><rect x="99" y="158" width="42" height="19" rx="7" fill="#fff" stroke-width="3.5"/><path d="M99 167.5 h42" stroke-width="2"/><path d="M110 158 v19 M120 158 v19 M130 158 v19" stroke-width="2"/></g>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 170 C114 182 118 187 122 187 C127 187 130 181 128 169 Q121 174 114 170 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // scream open
  () => `<path d="M120 154 C132 154 138 165 136 179 C134 192 128 199 120 199 C112 199 106 192 104 179 C102 165 108 154 120 154 Z" fill="#5b1f2b" stroke="${S}" stroke-width="4"/><path d="M109 158 Q120 153 131 158 L130 164 Q120 160 110 164 Z" fill="#fff" stroke="${S}" stroke-width="1.5"/><path d="M112 193 Q120 197 128 193 Q126 187 120 187 Q114 187 112 193 Z" fill="#c95b70"/>`,
  // vomit — light-green stream over the chin with drips
  () => `<path d="M104 161 Q120 156 136 161 Q137 174 120 176 Q103 174 104 161 Z" fill="#5b1f2b" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M106 168 C101 182 100 193 105 202 C112 208 128 208 135 202 C140 193 139 182 134 168 C125 174 115 174 106 168 Z" fill="#a8d96c" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="113" cy="188" r="2.6" fill="#7fb84d"/><circle cx="125" cy="194" r="3" fill="#7fb84d"/><circle cx="119" cy="181" r="2" fill="#7fb84d"/><path d="M104 205 q-1 6 2 8" stroke="#a8d96c" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="136" cy="208" r="3.4" fill="#a8d96c" stroke="${S}" stroke-width="2"/><circle cx="98" cy="200" r="2.6" fill="#a8d96c" stroke="${S}" stroke-width="2"/>`,
  // eating / chewing (cheek bulge + crumbs)
  (skin) => `<circle cx="147" cy="163" r="11" fill="${skin}" stroke="${S}" stroke-width="3.5"/><path d="M103 169 q9 6 17 1 q9 5 17 -3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="99" cy="180" r="1.8" fill="#c9a24b"/><circle cx="143" cy="182" r="1.8" fill="#c9a24b"/>`,
  // disbelief wavy
  () => `<path d="M102 167 q5 -6 10 0 t10 0 t10 0 t8 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // mouthguard grin
  () => `<path d="M100 159 Q120 167 140 159 Q139 182 120 185 Q101 182 100 159 Z" fill="#4a1a24" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 163 Q120 170 136 163 Q136 172 120 177 Q104 172 104 163 Z" fill="#ff5252" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M111 165 v8 M120 167 v8 M129 165 v8" stroke="#d13a3a" stroke-width="2"/>`,
  // missing-tooth grin
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4"/><path d="M116 162 h9 v9 q-5 3 -9 -1 Z" fill="#4a1a24"/><path d="M110 162 v7 M132 162 v6" stroke="${S}" stroke-width="1.5"/>`,
];

// COLLAR — satin robes with trim, tank tops, bare shoulders + towel. Takes (skin).
const robe = (col, trim) =>
  shoulders(col) +
  `<path d="M96 204 L80 240 L106 240 L121 222 Z" fill="${trim}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M144 204 L160 240 L134 240 L119 222 Z" fill="${trim}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M90 224 l9 -13 M150 224 l-9 -13" stroke="${S}" stroke-width="1.5" opacity="0.35"/>`;
const tank = (skin, col) =>
  shoulders(skin) +
  `<path d="M88 216 L84 204" stroke="${col}" stroke-width="10"/><path d="M152 216 L156 204" stroke="${col}" stroke-width="10"/>` +
  `<path d="M60 240 C64 226 76 218 90 213 L120 230 L150 213 C164 218 176 226 180 240 Z" fill="${col}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const COLLAR = [
  (skin) => robe('#a93226', '#f5d76e'),
  (skin) => robe('#2e5bd7', '#f4f4f4'),
  (skin) => robe('#23262b', '#d4af37'),
  (skin) => tank(skin, '#c0392b'),
  (skin) => tank(skin, '#23262b'),
  // bare shoulders with the corner towel
  (skin) =>
    shoulders(skin) +
    `<g stroke="${S}" stroke-width="3.5" stroke-linejoin="round"><path d="M68 240 L68 212 C78 205 92 203 98 208 L98 240 Z" fill="#f4f4f4"/><path d="M142 240 L142 208 C148 203 162 205 172 212 L172 240 Z" fill="#f4f4f4"/></g>` +
    `<path d="M75 213 v27 M91 210 v30 M149 210 v30 M165 213 v27" stroke="#c0392b" stroke-width="2.5" opacity="0.8"/>`,
];

// ACCESSORY — gloves up by the shoulder, the championship belt. Mostly none.
const glove = (c, x, flip) =>
  `<g transform="translate(${x} 194)${flip ? ' scale(-1 1)' : ''}">` +
  `<path d="M-18 6 C-22 -12 -10 -24 4 -24 C18 -24 26 -12 24 4 C23 14 16 22 4 24 C-8 26 -16 18 -18 6 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<ellipse cx="17" cy="13" rx="10" ry="8" fill="${c}" stroke="${S}" stroke-width="3.5"/>` +
  `<path d="M-10 -4 q12 8 24 4" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.6"/>` +
  `<rect x="-14" y="22" width="34" height="16" rx="5" fill="#f4f4f4" stroke="${S}" stroke-width="3"/>` +
  `<path d="M-8 26 h22 M-8 32 h22" stroke="#c9ced4" stroke-width="2"/>` +
  `</g>`;
const belt =
  `<g stroke="${S}" stroke-linejoin="round">` +
  `<rect x="-4" y="222" width="248" height="18" fill="#5a3d24" stroke-width="3"/>` +
  `<rect x="46" y="225" width="20" height="12" rx="2" fill="#f5d06e" stroke-width="2.5"/>` +
  `<rect x="174" y="225" width="20" height="12" rx="2" fill="#f5d06e" stroke-width="2.5"/>` +
  `<circle cx="120" cy="231" r="21" fill="#f5d06e" stroke-width="3.5"/>` +
  `<circle cx="120" cy="231" r="14" fill="none" stroke="#c9a24b" stroke-width="2"/>` +
  `<path d="M120 222 l2.9 5.9 6.5 .9 -4.7 4.6 1.1 6.5 -5.8 -3.1 -5.8 3.1 1.1 -6.5 -4.7 -4.6 6.5 -.9 Z" fill="#c0392b" stroke-width="1.5"/>` +
  `</g>`;
const ACCESSORY = [
  () => '',
  () => '',
  () => glove('#c0392b', 34, false),
  () => glove('#2e5bd7', 206, true),
  () => glove('#23262b', 34, false),
  () => glove('#c0392b', 34, false) + glove('#c0392b', 206, true),
  () => belt,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, gearColor: GEARC, collar: COLLAR, hat: HAT, hair: HAIR, brows: BROWS, eyes: EYES, shiner: SHINER, nose: NOSE, marks: MARKS, mouth: MOUTH, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const gearc = p('gearColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // Headgear hides the crown hair and the ears (its side pads cover them).
  const hatFrag = p('hat')(gearc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    p('collar')(skin),
    hatFrag ? '' : ears(skin),
    head(skin),
    p('shiner')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('marks')(),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
