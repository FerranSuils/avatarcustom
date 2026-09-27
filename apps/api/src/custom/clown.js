/*!
 * "clown" — seed-composed circus-clown avatar style. White/skin faces,
 * big red noses, painted grins and colorful frizzy hair. All parts authored
 * on one template (viewBox 0 0 240 240, face at cx=120) so every combination
 * fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('clown');
const S = '#20202e';
const W = 4;

// White / cream / pale skin clown faces.
const FACE = ['#fdfdfb', '#fff6ef', '#ffe9d6', '#ffdfc4', '#f6d5b8', '#ffffff', '#fbeee6', '#f2d2bd', '#ffeede', '#f0cdb0'];
const BG = ['#ffe4ec', '#e3f2ff', '#fff3c4', '#e8ffd6', '#f3e0ff', '#ffe0b3', '#d6fff6', '#ffd6e0', '#e0e7ff', '#fef0f0', '#fff0f6', '#eafff0', '#fff9db'];
// Bright circus hair colors.
const HAIRC = ['#e63329', '#2e7bd6', '#f5b400', '#3fbf6f', '#9b2fae', '#ff7bac', '#ff6a00', '#00b3b3', '#7a3ff2', '#1fd1ff', '#c0f000'];
// Bright accent for hats and ruffle collars.
const TRIM = ['#e63329', '#2e7bd6', '#f5b400', '#3fbf6f', '#9b2fae', '#ff7bac', '#ff6a00', '#00b3b3', '#ffd23f', '#8e2de2'];

const ears = (c) =>
  `<circle cx="52" cy="128" r="13" fill="${c}" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="188" cy="128" r="13" fill="${c}" stroke="${S}" stroke-width="3"/>`;
const head = (c) =>
  `<circle cx="120" cy="124" r="78" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;

const HAIR = [
  // classic side puffs (bald middle)
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3"><circle cx="46" cy="104" r="26"/><circle cx="40" cy="132" r="24"/><circle cx="54" cy="158" r="22"/><circle cx="194" cy="104" r="26"/><circle cx="200" cy="132" r="24"/><circle cx="186" cy="158" r="22"/></g>`,
  // full frizzy cloud
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3"><circle cx="60" cy="86" r="26"/><circle cx="92" cy="64" r="26"/><circle cx="128" cy="60" r="27"/><circle cx="164" cy="72" r="25"/><circle cx="188" cy="98" r="24"/><circle cx="40" cy="120" r="24"/><circle cx="200" cy="126" r="22"/></g>`,
  // rainbow arches (fixed circus colors)
  () => `<g fill="none" stroke-width="12"><path d="M46 130 A74 74 0 0 1 194 130" stroke="#e63329"/><path d="M58 130 A62 62 0 0 1 182 130" stroke="#ff8f1f"/><path d="M70 130 A50 50 0 0 1 170 130" stroke="#f5b400"/><path d="M82 130 A38 38 0 0 1 158 130" stroke="#3fbf6f"/><path d="M94 130 A26 26 0 0 1 146 130" stroke="#2e7bd6"/></g>`,
  // afro puff behind
  (c) => `<circle cx="120" cy="92" r="76" fill="${c}" stroke="${S}" stroke-width="3"/><g fill="${c}" stroke="${S}" stroke-width="3"><circle cx="40" cy="126" r="22"/><circle cx="200" cy="126" r="22"/><circle cx="70" cy="54" r="18"/><circle cx="170" cy="54" r="18"/></g>`,
  // tall spikes
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M56 120 L44 60 L78 100 L96 44 L118 96 L128 40 L150 98 L166 48 L184 104 L196 120 Z"/></g>`,
  // two side pom-poms
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3"><circle cx="46" cy="126" r="30"/><circle cx="194" cy="126" r="30"/></g>`,
  // center mohawk puffs (bald sides)
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3"><circle cx="120" cy="44" r="22"/><circle cx="96" cy="52" r="18"/><circle cx="144" cy="52" r="18"/><circle cx="120" cy="66" r="16"/></g>`,
  // high pigtail puffs
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3"><circle cx="54" cy="72" r="27"/><circle cx="186" cy="72" r="27"/><circle cx="72" cy="100" r="16"/><circle cx="168" cy="100" r="16"/></g>`,
  // curly fringe row
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3"><circle cx="58" cy="96" r="18"/><circle cx="88" cy="78" r="20"/><circle cx="120" cy="72" r="21"/><circle cx="152" cy="78" r="20"/><circle cx="182" cy="96" r="18"/></g><g fill="none" stroke="${S}" stroke-width="2"><path d="M74 92 a5 5 0 1 1 -2 -4"/><path d="M120 84 a5 5 0 1 1 -2 -4"/><path d="M164 92 a5 5 0 1 1 -2 -4"/></g>`,
  // giant frizz explosion
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3"><circle cx="48" cy="80" r="28"/><circle cx="82" cy="52" r="28"/><circle cx="120" cy="46" r="30"/><circle cx="158" cy="52" r="28"/><circle cx="192" cy="80" r="28"/><circle cx="34" cy="118" r="24"/><circle cx="206" cy="118" r="24"/><circle cx="40" cy="150" r="22"/><circle cx="200" cy="150" r="22"/></g>`,
];

const BROWS = [
  () => '',
  () => '',
  // thin arched
  () => `<path d="M86 106 Q98 98 110 105" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 Q142 98 154 106" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // high surprised
  () => `<path d="M84 100 Q98 90 112 99" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M128 99 Q142 90 156 100" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // straight painted
  () => `<path d="M86 106 h24" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 106 h24" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // angry painted V
  () => `<path d="M86 100 L110 110" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M154 100 L130 110" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // painted dots
  () => `<circle cx="98" cy="104" r="4" fill="${S}"/><circle cx="142" cy="104" r="4" fill="${S}"/>`,
  // quizzical (one raised)
  () => `<path d="M86 106 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 99 Q142 92 154 100" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

const EYES = [
  // simple dots
  () => `<circle cx="98" cy="126" r="6" fill="${S}"/><circle cx="142" cy="126" r="6" fill="${S}"/>`,
  // big cartoon eyes with lashes
  () => `<circle cx="98" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="100" cy="127" r="6" fill="${S}"/><path d="M85 116 l-6 -5 M98 112 v-6 M111 116 l6 -5" stroke="${S}" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="142" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="144" cy="127" r="6" fill="${S}"/><path d="M129 116 l-6 -5 M142 112 v-6 M155 116 l6 -5" stroke="${S}" stroke-width="3" stroke-linecap="round" fill="none"/>`,
  // blue diamond makeup
  () => `<path d="M98 104 L112 126 L98 148 L84 126 Z" fill="#2e7bd6"/><circle cx="98" cy="126" r="5" fill="${S}"/><path d="M142 104 L156 126 L142 148 L128 126 Z" fill="#2e7bd6"/><circle cx="142" cy="126" r="5" fill="${S}"/>`,
  // painted teardrop
  () => `<circle cx="98" cy="124" r="6" fill="${S}"/><circle cx="142" cy="124" r="6" fill="${S}"/><path d="M92 132 c-4 8 -4 13 0 15 c4 -2 4 -7 0 -15 Z" fill="#2e7bd6"/><path d="M148 132 c-4 8 -4 13 0 15 c4 -2 4 -7 0 -15 Z" fill="#2e7bd6"/>`,
  // star makeup
  () => `<g fill="#f5b400"><polygon points="0,-14 3.3,-4.5 13.3,-4.3 5.3,1.7 8.2,11.3 0,5.6 -8.2,11.3 -5.3,1.7 -13.3,-4.3 -3.3,-4.5" transform="translate(98 124)"/><polygon points="0,-14 3.3,-4.5 13.3,-4.3 5.3,1.7 8.2,11.3 0,5.6 -8.2,11.3 -5.3,1.7 -13.3,-4.3 -3.3,-4.5" transform="translate(142 124)"/></g><circle cx="98" cy="124" r="4" fill="${S}"/><circle cx="142" cy="124" r="4" fill="${S}"/>`,
  // pierrot triangles above & below
  () => `<circle cx="98" cy="126" r="5" fill="${S}"/><circle cx="142" cy="126" r="5" fill="${S}"/><path d="M98 108 L104 120 L92 120 Z" fill="${S}"/><path d="M98 144 L104 132 L92 132 Z" fill="${S}"/><path d="M142 108 L148 120 L136 120 Z" fill="${S}"/><path d="M142 144 L148 132 L136 132 Z" fill="${S}"/>`,
  // closed happy arcs
  () => `<path d="M87 128 Q98 118 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 118 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // wink with heart
  () => `<path d="M87 126 Q98 134 109 126" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="6" fill="${S}"/><path d="M0 -3 C-1.5 -6 -6 -7 -8 -4 C-10 -1 -9 4 0 10 C9 4 10 -1 8 -4 C6 -7 1.5 -6 0 -3 Z" transform="translate(98 106)" fill="#e0245e"/>`,
  // comedic X eyes
  () => `<g stroke="${S}" stroke-width="4" stroke-linecap="round"><path d="M91 119 l14 14 M105 119 l-14 14 M135 119 l14 14 M149 119 l-14 14"/></g>`,
  // spiral crazy eyes
  () => `<circle cx="98" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M98 126 m-9 0 a9 9 0 1 1 4 7" fill="none" stroke="${S}" stroke-width="2.5"/><circle cx="142" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M142 126 m-9 0 a9 9 0 1 1 4 7" fill="none" stroke="${S}" stroke-width="2.5"/>`,
  // heart eyes
  () => `<g fill="#e0245e"><path d="M0 -4 C-2 -8 -8 -9 -11 -5 C-14 -1 -12 5 0 14 C12 5 14 -1 11 -5 C8 -9 2 -8 0 -4 Z" transform="translate(98 122)"/><path d="M0 -4 C-2 -8 -8 -9 -11 -5 C-14 -1 -12 5 0 14 C12 5 14 -1 11 -5 C8 -9 2 -8 0 -4 Z" transform="translate(142 122)"/></g>`,
  // big teary puppy eyes
  () => `<circle cx="98" cy="126" r="15" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="8" fill="${S}"/><circle cx="94" cy="123" r="3" fill="#fff"/><circle cx="102" cy="131" r="2" fill="#fff"/><circle cx="142" cy="126" r="15" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="8" fill="${S}"/><circle cx="138" cy="123" r="3" fill="#fff"/><circle cx="146" cy="131" r="2" fill="#fff"/>`,
];

const CHEEKS = [
  () => '',
  // red circles
  () => `<circle cx="78" cy="150" r="12" fill="#f2555a" opacity="0.85"/><circle cx="162" cy="150" r="12" fill="#f2555a" opacity="0.85"/>`,
  // pink hearts
  () => `<g fill="#f06fa0"><path d="M0 -3 C-1.5 -6 -6 -7 -8 -4 C-10 -1 -9 4 0 10 C9 4 10 -1 8 -4 C6 -7 1.5 -6 0 -3 Z" transform="translate(78 150)"/><path d="M0 -3 C-1.5 -6 -6 -7 -8 -4 C-10 -1 -9 4 0 10 C9 4 10 -1 8 -4 C6 -7 1.5 -6 0 -3 Z" transform="translate(162 150)"/></g>`,
  // outlined red circles
  () => `<circle cx="78" cy="150" r="11" fill="none" stroke="#e63329" stroke-width="4"/><circle cx="162" cy="150" r="11" fill="none" stroke="#e63329" stroke-width="4"/>`,
  // painted stars
  () => `<g fill="#f5b400">${[78, 162].map((x) => `<polygon points="${x},138 ${x + 3},146 ${x + 11},146 ${x + 5},151 ${x + 7},159 ${x},154 ${x - 7},159 ${x - 5},151 ${x - 11},146 ${x - 3},146"/>`).join('')}</g>`,
  // spiral swirls
  () => `<g fill="none" stroke="#f2555a" stroke-width="3"><path d="M78 150 m-8 0 a8 8 0 1 1 3 6"/><path d="M162 150 m-8 0 a8 8 0 1 1 3 6"/></g>`,
];

const NOSE = [
  // classic red ball
  () => `<circle cx="120" cy="144" r="16" fill="#e63329" stroke="#a01c17" stroke-width="3"/><circle cx="114" cy="138" r="5" fill="#ff9a92" opacity="0.9"/>`,
  // shiny red ball
  () => `<circle cx="120" cy="144" r="17" fill="#ff3b30" stroke="#b3241c" stroke-width="3"/><ellipse cx="113" cy="137" rx="6" ry="4" fill="#ffd0cc" opacity="0.9"/>`,
  // deep red with reflections
  () => `<circle cx="120" cy="144" r="15" fill="#e11d48" stroke="#8f1330" stroke-width="3"/><circle cx="115" cy="139" r="4" fill="#ffb3c1"/><circle cx="126" cy="149" r="2.5" fill="#8f1330"/>`,
  // pink-red ball
  () => `<circle cx="120" cy="144" r="16" fill="#f0506b" stroke="#b3243c" stroke-width="3"/><circle cx="114" cy="138" r="5" fill="#ffe0e6" opacity="0.9"/>`,
  // small button nose
  () => `<circle cx="120" cy="145" r="10" fill="#e63329" stroke="#a01c17" stroke-width="3"/><circle cx="116" cy="141" r="3" fill="#ff9a92"/>`,
  // heart nose
  () => `<path d="M120 134 C114 126 102 128 102 140 C102 150 112 156 120 162 C128 156 138 150 138 140 C138 128 126 126 120 134 Z" fill="#e63329" stroke="#a01c17" stroke-width="3" stroke-linejoin="round"/><circle cx="112" cy="139" r="3" fill="#ff9a92"/>`,
  // glossy ball with star glint
  () => `<circle cx="120" cy="144" r="17" fill="#ff3b30" stroke="#b3241c" stroke-width="3"/><path d="M112 138 l2 4 l4 1 l-4 2 l-1 4 l-2 -4 l-4 -1 l4 -2 Z" fill="#fff"/>`,
  // spotted ball
  () => `<circle cx="120" cy="144" r="16" fill="#e63329" stroke="#a01c17" stroke-width="3"/><g fill="#ffd0cc"><circle cx="114" cy="139" r="3"/><circle cx="126" cy="146" r="2.5"/><circle cx="118" cy="150" r="2"/></g>`,
];

const MOUTH = [
  // big painted smile
  () => `<path d="M86 160 Q120 176 154 160 Q140 200 120 200 Q100 200 86 160 Z" fill="#e63329" stroke="#8f1a15" stroke-width="3" stroke-linejoin="round"/>`,
  // big smile with white teeth
  () => `<path d="M86 160 Q120 176 154 160 Q140 200 120 200 Q100 200 86 160 Z" fill="#e63329" stroke="#8f1a15" stroke-width="3" stroke-linejoin="round"/><path d="M92 164 Q120 176 148 164 L145 173 Q120 183 95 173 Z" fill="#fff"/>`,
  // open painted lips
  () => `<path d="M82 158 Q120 172 158 158 Q120 206 82 158 Z" fill="#e63329" stroke="#8f1a15" stroke-width="3" stroke-linejoin="round"/><path d="M98 166 Q120 174 142 166 Q120 194 98 166 Z" fill="#7a1020"/>`,
  // thick upcurve grin
  () => `<path d="M86 162 Q120 202 154 162" fill="none" stroke="#e63329" stroke-width="11" stroke-linecap="round"/>`,
  // grin with tongue
  () => `<path d="M86 160 Q120 176 154 160 Q120 200 86 160 Z" fill="#e63329" stroke="#8f1a15" stroke-width="3" stroke-linejoin="round"/><ellipse cx="120" cy="190" rx="16" ry="10" fill="#ff6f7d"/>`,
  // surprised painted O
  () => `<ellipse cx="120" cy="174" rx="18" ry="21" fill="#e63329" stroke="#8f1a15" stroke-width="3"/><ellipse cx="120" cy="176" rx="10" ry="12" fill="#7a1020"/>`,
  // ear-to-ear white outline
  () => `<path d="M78 156 Q120 176 162 156 Q150 198 120 200 Q90 198 78 156 Z" fill="#d81b3b" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`,
  // painted sad frown
  () => `<path d="M86 194 Q120 164 154 194" fill="none" stroke="#e63329" stroke-width="11" stroke-linecap="round"/>`,
  // unsure wavy
  () => `<path d="M92 176 q14 -12 28 0 q14 12 28 0" fill="none" stroke="#e63329" stroke-width="8" stroke-linecap="round"/>`,
  // puckered kiss
  () => `<path d="M104 168 q16 -12 32 0 q-8 14 -16 14 q-8 0 -16 -14 Z" fill="#e63329" stroke="#8f1a15" stroke-width="3" stroke-linejoin="round"/><path d="M120 170 v10" stroke="#8f1a15" stroke-width="2"/>`,
  // buck-tooth grin
  () => `<path d="M90 162 Q120 180 150 162 Q120 196 90 162 Z" fill="#e63329" stroke="#8f1a15" stroke-width="3" stroke-linejoin="round"/><rect x="112" y="168" width="16" height="14" rx="2" fill="#fff" stroke="#8f1a15" stroke-width="2"/><path d="M120 168 v14" stroke="#8f1a15" stroke-width="1.5"/>`,
];

const HAT = [
  () => '',
  () => '',
  // mini top hat (jaunty)
  (c) => `<g transform="rotate(-14 120 40)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="108" y="38" width="58" height="7" rx="3" fill="#20202e"/><rect x="120" y="14" width="34" height="26" rx="2" fill="#20202e"/><rect x="120" y="30" width="34" height="7" fill="${c}"/></g>`,
  // cone party hat
  (c) => `<path d="M120 8 L100 52 H140 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="120" cy="8" r="6" fill="#fff" stroke="${S}" stroke-width="2"/><path d="M107 40 h26 M112 28 h16" stroke="#ffffffcc" stroke-width="3"/>`,
  // jester hat with bells
  (c) => `<path d="M64 66 C64 40 90 26 120 26 C150 26 176 40 176 66 C176 66 150 54 120 54 C90 54 64 66 64 66 Z" fill="${c}" stroke="${S}" stroke-width="3"/><path d="M64 66 C48 52 40 36 44 22 L70 40 Z" fill="${c}" stroke="${S}" stroke-width="3"/><path d="M176 66 C192 52 200 36 196 22 L170 40 Z" fill="${c}" stroke="${S}" stroke-width="3"/><circle cx="44" cy="20" r="6" fill="#f5b400" stroke="${S}" stroke-width="2"/><circle cx="196" cy="20" r="6" fill="#f5b400" stroke="${S}" stroke-width="2"/>`,
  // propeller beanie
  (c) => `<path d="M78 60 Q120 20 162 60 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M78 60 Q120 48 162 60" fill="none" stroke="${S}" stroke-width="2"/><rect x="116" y="18" width="8" height="10" fill="${S}"/><path d="M120 20 L92 12 L120 22 L148 12 Z" fill="#f5b400" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><circle cx="120" cy="20" r="4" fill="${S}"/>`,
  // bowler hat
  (c) => `<path d="M78 66 Q120 74 162 66 L166 74 Q120 84 74 74 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M92 68 Q92 38 120 38 Q148 38 148 68 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // tiny umbrella hat
  (c) => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M72 56 Q120 20 168 56 Z" fill="${c}"/><path d="M72 56 Q84 48 96 56 Q108 48 120 56 Q132 48 144 56 Q156 48 168 56" fill="none"/><path d="M120 38 v-12" stroke-width="2"/></g><circle cx="120" cy="24" r="3" fill="${S}"/>`,
];

const COLLAR = [
  () => '',
  () => '',
  // scalloped ruffle
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3">${[60, 84, 108, 132, 156, 180].map((x) => `<circle cx="${x}" cy="214" r="17"/>`).join('')}</g><rect x="108" y="206" width="24" height="10" rx="4" fill="#f5b400" stroke="${S}" stroke-width="2"/>`,
  // two-tone ruffle
  (c) => `<g stroke="${S}" stroke-width="3">${[54, 78, 102, 126, 150, 174, 198].map((x, i) => `<circle cx="${x}" cy="216" r="16" fill="${i % 2 ? '#fff' : c}"/>`).join('')}</g>`,
  // polka ruffle
  (c) => `<path d="M50 210 Q120 190 190 210 L190 224 Q120 210 50 224 Z" fill="${c}" stroke="${S}" stroke-width="3"/><g fill="#fff">${[70, 100, 130, 160].map((x) => `<circle cx="${x}" cy="214" r="4"/>`).join('')}</g>`,
  // giant polka bow tie
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M120 210 L78 192 L78 228 Z"/><path d="M120 210 L162 192 L162 228 Z"/></g><rect x="112" y="202" width="16" height="16" rx="3" fill="${c}" stroke="${S}" stroke-width="3"/><g fill="#fff">${[88, 98, 152, 162].map((x) => `<circle cx="${x}" cy="210" r="3"/>`).join('')}</g>`,
  // striped ruffle
  (c) => `<path d="M48 208 Q120 188 192 208 L192 224 Q120 208 48 224 Z" fill="${c}" stroke="${S}" stroke-width="3"/><g stroke="#ffffff88" stroke-width="3">${[64, 88, 112, 136, 160, 184].map((x) => `<path d="M${x} 196 L${x - 6} 220"/>`).join('')}</g>`,
];

// Optional: a painted decal on the forehead.
const DECAL = [
  () => '',
  () => '',
  () => '',
  // star on the forehead
  (c) => `<g transform="translate(120 82)" fill="${c}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"><polygon points="0,-13 3,-4 12,-4 5,2 7,11 0,5 -7,11 -5,2 -12,-4 -3,-4"/></g>`,
  // diamond above one brow
  (c) => `<path d="M98 78 L106 90 L98 102 L90 90 Z" fill="${c}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
];

// Optional: confetti and streamers in the air.
const CONFETTI = [
  () => '',
  () => '',
  () => '',
  // scattered confetti
  () => `<g>${[[40, 50, '#e63329'], [196, 64, '#2e7bd6'], [54, 190, '#f5b400'], [188, 182, '#3fbf6f'], [210, 120, '#9b2fae']].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="7" height="7" rx="1.5" fill="${c}" transform="rotate(25 ${x} ${y})"/>`).join('')}</g>`,
  // streamers + dots
  () => `<g fill="none" stroke-width="3" stroke-linecap="round"><path d="M36 40 q8 10 4 22" stroke="#e63329"/><path d="M204 44 q-8 10 -4 22" stroke="#2e7bd6"/></g><g>${[[30, 150, '#f5b400'], [210, 150, '#3fbf6f'], [48, 70, '#ff7bac']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4" fill="${c}"/>`).join('')}</g>`,
];

const CATS = { bg: BG, face: FACE, hairColor: HAIRC, trimColor: TRIM, collar: COLLAR, hair: HAIR, brows: BROWS, eyes: EYES, decal: DECAL, cheeks: CHEEKS, nose: NOSE, mouth: MOUTH, hat: HAT, confetti: CONFETTI };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const face = p('face');
  const hairc = p('hairColor');
  const trim = p('trimColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('collar')(trim),
    p('hair')(hairc),
    ears(face),
    head(face),
    p('decal')(trim),
    p('cheeks')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('hat')(trim),
    p('confetti')(),
  ];
  return svgDoc(options.size, layers);
}
