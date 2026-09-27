/*!
 * "racer" — seed-composed 2D avatar style. Formula/kart drivers with a flat,
 * bold-outline look: a racing helmet that hugs the head dome (one wide
 * silhouette following the head, tucking it under) in bold liveries — solid
 * red, blue/white, green, black/gold, twin stripes, flames — with the visor up
 * (face visible) on most variants and mirrored/tinted visor down (eyes hidden)
 * on a couple; a couple of bare-headed variants show messy helmet hair with a
 * balaclava scrunched around the neck. Racing-suit collars carry generic
 * sponsor-like patches and a zipper. Checkered flags, trophies, a steering
 * wheel and champagne spray round it out. Authored on the shared template
 * (viewBox 0 0 240 240, face at cx=120) so every combination fits. Add
 * entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('racer');
const S = '#20242b';
const W = 4;
const GOLD = '#d4af37';

const SKIN = ['#ffdbb4', '#f8d3b0', '#f2c6a0', '#eab188', '#e8b98c', '#dca877', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21'];
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#caa14a', '#b0b0b0', '#3a2a20'];
// Asphalt greys, racing red, pit-lane blues, sunset track, navy, gold.
const BG = ['#b6bcc4', '#8f979f', '#5a6068', '#d94141', '#f0b9b0', '#7fa8d9', '#3c6ba8', '#cfd6dd', '#f4a86a', '#f6c98a', '#2f4a6b', '#f5d06e', '#dfe3e8'];

const neck = (skin) =>
  `<path d="M102 190 h36 v26 h-36 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (col) =>
  `<path d="M26 240 C28 214 56 205 96 204 L112 220 Q120 224 128 220 L144 204 C184 205 212 214 214 240 Z" fill="${col}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

// Helmet shell: ONE wide silhouette that hugs the head dome (wider than the
// head at every meet line), runs down over the ears and leaves an open face
// window; a thin strap cups the chin. Liveries decorate the same shell.
const shell = (c) =>
  `<path d="M90 184 C80 158 78 130 82 100 Q120 91 158 100 C162 130 160 158 150 184 C156 191 169 189 177 178 C192 159 198 138 197 117 C195 70 172 22 120 22 C68 22 45 70 43 117 C42 138 48 159 63 178 C71 189 84 191 90 184 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M92 182 C100 206 140 206 148 182" fill="none" stroke="#2b2f36" stroke-width="6"/>` +
  `<rect x="113" y="194" width="14" height="8" rx="2" fill="#c9ced4" stroke="${S}" stroke-width="2"/>`;
const stripeC = (c) =>
  `<path d="M107 24 Q120 21 133 24 L134 93 Q120 88 106 93 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;
const domeCap = (c) =>
  `<path d="M44 100 C50 58 78 22 120 22 C162 22 190 58 196 100 C168 88 72 88 44 100 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const doubleStripe = (c) =>
  `<path d="M98 26 Q104 23 110 25 L112 94 Q106 91 100 93 Z" fill="${c}" stroke="${S}" stroke-width="2"/><path d="M130 25 Q136 23 142 26 L140 93 Q134 91 128 94 Z" fill="${c}" stroke="${S}" stroke-width="2"/>`;
const flames = () =>
  `<g fill="#ffcf4d" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M46 152 C44 138 46 128 44 118 C52 126 56 118 54 108 C62 120 68 112 66 102 C72 116 78 110 76 100 L79 130 C76 152 66 166 56 170 C50 165 47 159 46 152 Z"/><path d="M194 152 C196 138 194 128 196 118 C188 126 184 118 186 108 C178 120 172 112 174 102 C168 116 162 110 164 100 L161 130 C164 152 174 166 184 170 C190 165 193 159 194 152 Z"/></g>`;
const visorUp = () =>
  `<path d="M76 92 C76 66 96 54 120 54 C144 54 164 66 164 92 L161 98 Q120 88 79 98 Z" fill="#a9d4e6" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M86 76 q14 -12 34 -14" stroke="#ffffff" stroke-width="3" fill="none" opacity="0.55" stroke-linecap="round"/>` +
  `<circle cx="78" cy="97" r="5" fill="#3a3f45" stroke="${S}" stroke-width="2"/><circle cx="162" cy="97" r="5" fill="#3a3f45" stroke="${S}" stroke-width="2"/>`;
const visorDown = (tint, glare, hinge) =>
  `<path d="M75 98 C73 120 77 141 87 154 Q120 161 153 154 C163 141 167 120 165 98 Q120 89 75 98 Z" fill="${tint}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M86 106 L124 148 M100 102 L130 135" stroke="#ffffff" stroke-width="7" opacity="${glare}" stroke-linecap="round"/>` +
  `<circle cx="75" cy="102" r="5" fill="${hinge}" stroke="${S}" stroke-width="2"/><circle cx="165" cy="102" r="5" fill="${hinge}" stroke="${S}" stroke-width="2"/>`;

// HELMET — liveried shells; a couple of none (helmet hair + balaclava show).
const HELMET = [
  () => '',
  () => '',
  () => shell('#c0392b') + stripeC('#f4f4f4') + visorUp(),
  () => shell('#2e5bd7') + domeCap('#f4f4f4') + visorUp(),
  () => shell('#1e8a4c') + stripeC('#f5d06e') + visorUp(),
  () => shell('#23262b') + stripeC(GOLD) + visorUp(),
  () => shell('#f4f4f4') + doubleStripe('#c0392b') + visorUp(),
  () => shell('#d35400') + flames() + visorUp(),
  // visor down — mirrored (eyes hidden)
  () => shell('#c0392b') + stripeC('#f4f4f4') + visorDown('#cfe8f2', '0.5', '#3a3f45'),
  // visor down — smoke tinted (eyes hidden)
  () => shell('#23262b') + stripeC(GOLD) + visorDown('#39424d', '0.25', GOLD),
];
const HELMET_MODE = ['none', 'none', 'up', 'up', 'up', 'up', 'up', 'up', 'down', 'down'];

// Balaclava scrunched around the neck (shown when there's no helmet).
const balaclava =
  `<path d="M92 200 C84 208 85 220 96 226 C110 232 130 232 144 226 C155 220 156 208 148 200 C138 210 102 210 92 200 Z" fill="#2b2f36" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M96 216 q24 9 48 0" stroke="#00000055" stroke-width="2.5" fill="none"/>` +
  `<path d="M94 208 q26 10 52 0" stroke="#00000055" stroke-width="2.5" fill="none"/>`;

// HAIR — messy "helmet hair", shown only when there is no helmet. Takes (c).
const HAIR = [
  () => '',
  // messy flicks
  (c) => `<path d="M50 118 C50 68 82 40 120 40 C158 40 190 68 190 118 C184 100 176 88 162 92 L170 78 L152 86 C146 72 134 68 120 70 C106 68 94 72 88 86 L70 78 L78 92 C64 88 56 100 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // sweaty spikes
  (c) => `<path d="M50 120 L64 70 L82 100 L96 56 L116 96 L126 52 L146 98 L162 64 L178 104 L190 120 C190 78 160 40 120 40 C80 40 50 78 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // tousled curls
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M56 114 C56 74 84 50 120 50 C156 50 184 74 184 114 C184 100 170 90 150 92 C150 80 90 80 90 92 C70 90 56 100 56 114 Z"/><circle cx="78" cy="82" r="12"/><circle cx="100" cy="66" r="13"/><circle cx="122" cy="60" r="13"/><circle cx="144" cy="66" r="13"/><circle cx="163" cy="82" r="12"/></g>`,
  // pressed flat by the helmet, with a band dent
  (c) => `<path d="M58 116 C58 78 86 54 120 54 C154 54 182 78 182 116 C182 102 168 94 150 96 C150 84 90 84 90 96 C72 94 58 102 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M64 106 Q120 92 176 106" stroke="#00000045" stroke-width="3" fill="none"/>`,
  // short crop
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // race-focus scowl
  () => `<path d="M86 100 l24 8" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M154 100 l-24 8" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // worried
  () => `<path d="M86 108 l24 -7" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M154 108 l-24 -7" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // one raised
  () => `<path d="M84 98 q13 -8 26 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h26" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// EYES — cy≈126, left cx≈98, right cx≈142. Hidden when the visor is down.
const EYES = [
  // open round
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  // hearts
  () => `<g fill="#e0426e" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M98 134 C90 126 85 119 89 113 C92 108 97 109 98 114 C99 109 104 108 107 113 C111 119 106 126 98 134 Z"/><path d="M142 134 C134 126 129 119 133 113 C136 108 141 109 142 114 C143 109 148 108 151 113 C155 119 150 126 142 134 Z"/></g>`,
  // dizzy X-X (spun out)
  () => `<g stroke="${S}" stroke-width="5" stroke-linecap="round"><path d="M90 118 L106 134 M106 118 L90 134"/><path d="M134 118 L150 134 M150 118 L134 134"/></g>`,
  // crying a tear
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="4.6" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="4.6" fill="${S}"/><path d="M86 140 C82 148 82 154 86 157 C90 154 90 148 86 140 Z" fill="#7ec8e3" stroke="${S}" stroke-width="2"/><path d="M154 144 C151 150 151 155 154 157 C157 155 157 150 154 144 Z" fill="#7ec8e3" stroke="${S}" stroke-width="2" opacity="0.85"/>`,
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  // squint-happy
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="4" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="4" fill="${S}"/>`,
  // closed content
  () => `<path d="M88 127 q10 7 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 127 q10 7 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M92 132 l-3 4 M104 133 l3 4 M136 133 l-3 4 M148 132 l3 4" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // side glance (checking the mirrors)
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="4.5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="4.5" fill="${S}"/>`,
  // determined stare with a glint
  () => `<path d="M85 121 h26" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><circle cx="98" cy="128" r="4.5" fill="${S}"/><circle cx="96" cy="126" r="1.4" fill="#fff"/><path d="M129 121 h26" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><circle cx="142" cy="128" r="4.5" fill="${S}"/><circle cx="140" cy="126" r="1.4" fill="#fff"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M112 143 q8 6 16 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="120" cy="146" r="1.5" fill="${S}"/>`,
];

// MARKS — grease smudges and sweat from the cockpit. Mostly none.
const MARKS = [
  () => '',
  () => '',
  () => '',
  // grease smudge on the left cheek
  () => `<path d="M80 148 q10 -6 22 -2 q-8 8 -20 8 q-6 -2 -2 -6 Z" fill="#3a3f45" opacity="0.35"/><circle cx="92" cy="158" r="2.2" fill="#3a3f45" opacity="0.35"/>`,
  // grease smudge on the right cheek + brow streak
  () => `<path d="M160 146 q-10 -6 -22 -2 q8 8 20 8 q6 -2 2 -6 Z" fill="#3a3f45" opacity="0.35"/><path d="M138 98 q10 -4 18 0" stroke="#3a3f45" stroke-width="5" opacity="0.3" fill="none" stroke-linecap="round"/>`,
  // sweat drops
  () => `<g fill="#9fd8f0" stroke="${S}" stroke-width="1.8"><path d="M84 146 C80 154 80 159 84 161 C88 159 88 154 84 146 Z"/><path d="M158 142 C154 150 154 155 158 157 C162 155 162 150 158 142 Z"/></g>`,
];

// MOUTH — the full expression set, y≈154..210. Takes (skin) (chewing uses it).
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
  // gritted determination
  () => `<path d="M101 163 L139 160 L137 177 L103 179 Z" fill="#fff" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M102 171 L138 168" stroke="${S}" stroke-width="2"/><path d="M110 162 v16 M120 161 v17 M130 161 v16" stroke="${S}" stroke-width="2"/><path d="M97 166 q-3 2 -2 6 M143 163 q3 2 2 6" stroke="${S}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  // victory shout
  () => `<path d="M100 158 Q120 164 140 158 Q140 190 120 192 Q100 190 100 158 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 161 Q120 166 136 161 L136 167 Q120 171 104 167 Z" fill="#fff" stroke="${S}" stroke-width="1.5"/><ellipse cx="120" cy="184" rx="9" ry="5" fill="#e5738a"/>`,
];

// COLLAR — racing suits with a zipper and generic sponsor-like patches.
const patchStar = (x, y, c) =>
  `<path d="M${x} ${y - 7} l2.2 4.6 5 .7 -3.6 3.5 .9 5 -4.5 -2.4 -4.5 2.4 .9 -5 -3.6 -3.5 5 -.7 Z" fill="${c}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`;
const patchDot = (x, y, c1, c2) =>
  `<circle cx="${x}" cy="${y}" r="8" fill="${c1}" stroke="${S}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="3.5" fill="${c2}"/>`;
const patchBolt = (x, y, c) =>
  `<path d="M${x + 2} ${y - 9} l-7 10 h5 l-4 9 l10 -12 h-5 l5 -7 Z" fill="${c}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`;
const patchBar = (x, y, c) =>
  `<rect x="${x - 9}" y="${y - 5}" width="18" height="10" rx="2" fill="${c}" stroke="${S}" stroke-width="2"/><path d="M${x - 9} ${y} h18" stroke="#f4f4f4" stroke-width="2"/>`;
const zipper =
  `<path d="M120 226 V240" stroke="#c9ced4" stroke-width="4"/>` +
  `<path d="M120 226 V240" stroke="${S}" stroke-width="1.2" stroke-dasharray="2 2"/>` +
  `<rect x="116.5" y="228" width="7" height="9" rx="2" fill="#9aa4ac" stroke="${S}" stroke-width="1.5"/>`;
const suit = (col, extras) =>
  shoulders(col) +
  `<path d="M96 204 L104 214 M144 204 L136 214" stroke="${S}" stroke-width="2.5"/>` +
  zipper +
  extras;
const COLLAR = [
  () => suit('#c0392b', patchDot(76, 222, '#f4f4f4', '#c0392b') + patchBar(168, 221, '#2e5bd7')),
  () => suit('#2e5bd7', patchStar(78, 223, '#f5d06e') + patchDot(166, 222, '#f4f4f4', '#2e5bd7')),
  () => suit('#1e8a4c', patchBolt(78, 223, '#f5d06e') + patchBar(166, 221, '#f4f4f4')),
  () => suit('#23262b', patchStar(78, 223, GOLD) + patchDot(166, 222, GOLD, '#23262b')),
  () => suit('#e8e8e8', patchDot(76, 222, '#c0392b', '#f4f4f4') + patchBolt(166, 223, '#c0392b')),
  () => suit('#d35400', patchStar(166, 223, '#f4f4f4') + patchBar(74, 221, '#23262b')),
];

// BACK — distant track motifs behind the driver. Mostly none.
const BACK = [
  () => '',
  () => '',
  () => '',
  // checkered banner across the top
  () => `<g><rect x="0" y="14" width="240" height="26" fill="#f4f4f4" opacity="0.9"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 20}" y="${i % 2 === 0 ? 14 : 27}" width="20" height="13" fill="#23262b" opacity="0.85"/>`).join('')}</g>`,
  // speed lines
  () => `<g stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.5"><path d="M6 60 h56 M12 84 h40 M178 52 h52 M188 76 h44"/></g>`,
  // low sun over the horizon
  () => `<circle cx="120" cy="46" r="34" fill="#ffd98a" opacity="0.55"/><path d="M0 52 h74 M166 52 h74" stroke="#ffffff" stroke-width="4" opacity="0.4"/>`,
];

// ACCESSORY — checkered flag, trophy, steering wheel, champagne. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // checkered flag by the shoulder
  () => `<g transform="translate(178 188) rotate(-15)"><rect x="-3" y="-10" width="5" height="60" rx="2" fill="#8a6d4a" stroke="${S}" stroke-width="2"/><rect x="2" y="-10" width="44" height="30" fill="#f4f4f4" stroke="${S}" stroke-width="3"/>${[0, 1, 2].map((r) => [0, 1, 2, 3].filter((c) => (r + c) % 2 === 0).map((c) => `<rect x="${2 + c * 11}" y="${-10 + r * 10}" width="11" height="10" fill="#23262b"/>`).join('')).join('')}</g>`,
  // winner's trophy
  () => `<g transform="translate(206 208)"><path d="M-14 -18 h28 c0 14 -6 22 -14 22 c-8 0 -14 -8 -14 -22 Z" fill="#f5d06e" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M-14 -14 q-10 2 -6 12 q3 6 8 6 M14 -14 q10 2 6 12 q-3 6 -8 6" fill="none" stroke="#f5d06e" stroke-width="4"/><rect x="-4" y="4" width="8" height="8" fill="#e0b84f" stroke="${S}" stroke-width="2"/><rect x="-12" y="12" width="24" height="7" rx="2" fill="#8a6d4a" stroke="${S}" stroke-width="2.5"/></g>`,
  // steering wheel hint at the bottom
  () => `<path d="M74 240 A46 46 0 0 1 166 240" fill="none" stroke="${S}" stroke-width="15"/><path d="M74 240 A46 46 0 0 1 166 240" fill="none" stroke="#2b2f36" stroke-width="11"/><circle cx="120" cy="240" r="14" fill="#3a3f45" stroke="${S}" stroke-width="3"/><path d="M90 228 L107 236 M150 228 L133 236" stroke="#2b2f36" stroke-width="6"/>`,
  // champagne spray
  () => `<g transform="translate(34 206) rotate(24)"><rect x="-7" y="-6" width="14" height="34" rx="5" fill="#1e5c3a" stroke="${S}" stroke-width="3"/><rect x="-3.5" y="-22" width="7" height="16" fill="#1e5c3a" stroke="${S}" stroke-width="3"/><rect x="-4.5" y="-24" width="9" height="6" rx="2" fill="#f5d06e" stroke="${S}" stroke-width="2"/><rect x="-5" y="4" width="10" height="12" rx="2" fill="#f4f4f4" stroke="${S}" stroke-width="1.5"/><ellipse cx="0" cy="-27" rx="7" ry="4" fill="#fdf6d8" stroke="${S}" stroke-width="1.5"/><g fill="#fdf6d8" stroke="${S}" stroke-width="1.5"><circle cx="12" cy="-36" r="4"/><circle cx="22" cy="-46" r="3"/><circle cx="32" cy="-54" r="2.5"/><circle cx="18" cy="-30" r="2.5"/><circle cx="28" cy="-40" r="2"/></g></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, back: BACK, collar: COLLAR, helmet: HELMET, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, marks: MARKS, mouth: MOUTH, accessory: ACCESSORY };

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
  // The helmet hides the crown hair and the ears; a lowered visor hides the
  // eyes; bare heads get helmet hair and a balaclava around the neck.
  const hi = idx(seed, 'helmet', HELMET.length);
  const mode = HELMET_MODE[hi];
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('back')(),
    neck(skin),
    p('collar')(),
    mode === 'none' ? ears(skin) : '',
    head(skin),
    mode === 'none' ? balaclava : '',
    p('marks')(),
    p('brows')(),
    mode === 'down' ? '' : p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    mode === 'none' ? p('hair')(hairc) : '',
    HELMET[hi](),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
