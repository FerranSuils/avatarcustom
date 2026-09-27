/*!
 * "vampire" — seed-composed 2D avatar style. Pale gothic bloodsuckers.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits: a caped collar stands behind the head, slicked
 * hair peaks over the brow, fangs show below. Add entries to any array to vary.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('vampire');
const S = '#111';
const W = 4;
const RED = '#e11020';
const LINING = '#7a1020';

// Pale, faintly cold complexions — porcelain to grey and blue-grey.
const SKIN = ['#eae3e6', '#e6dfe4', '#ded5da', '#d9dde2', '#d0d7de', '#e4dad5', '#d7cac3', '#ccbfc8', '#c3cbd2', '#efe8ec', '#b9b0bd'];
// Slicked hair is always dark: black, blue-black, dark brown, near-black plum.
const HAIRC = ['#0a0a0a', '#141414', '#1c1c22', '#241a1a', '#2a2030', '#12121a', '#1a0f14', '#0d0d12', '#332222', '#20202a', '#1a1420', '#26161c'];
// Cape collar hues — black through dried-blood red and deep purple.
const COLLARC = ['#0d0d0d', '#1a0d0d', '#2a0a10', '#3a0a12', '#1a0a20', '#241028', '#14141c', '#0a0a12', '#301018', '#20122a'];
// Gothic backdrops: blood reds, purples and near-black.
const BG = ['#1a0d14', '#12060c', '#0d0d14', '#1e1020', '#2a0a12', '#180a1e', '#0a0a0f', '#241018', '#101018', '#2a1020', '#160a1c', '#22060e', '#0e0a16'];

// Pointed vampire ears.
const ears = (skin) =>
  `<path d="M64 122 L50 102 C42 118 46 140 60 148 C66 150 72 144 72 134 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<path d="M176 122 L190 102 C198 118 194 140 180 148 C174 150 168 144 168 134 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
// A slightly gaunt head with a pointed chin.
const head = (skin) =>
  `<path d="M120 44 C173 44 187 90 187 126 C187 172 156 208 120 210 C84 208 53 172 53 126 C53 90 67 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// The cape base that fills behind the neck, shared by most collars.
const collarBack = (c) =>
  `<path d="M64 214 C64 178 90 166 120 166 C150 166 176 178 176 214 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;

const COLLAR = [
  () => '',
  // classic tall pointed cape collar with a red lining
  (c) => collarBack(c) +
    `<path d="M98 150 L84 108 L48 50 L42 120 L70 168 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M142 150 L156 108 L192 50 L198 120 L170 168 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M96 150 L86 112 L64 66 L70 116 Z" fill="${LINING}"/>` +
    `<path d="M144 150 L154 112 L176 66 L170 116 Z" fill="${LINING}"/>`,
  // extra tall, sharp, undramatic lining
  (c) => collarBack(c) +
    `<path d="M100 152 L82 104 L44 38 L40 118 L74 170 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M140 152 L158 104 L196 38 L200 118 L166 170 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // rounded high collar
  (c) => collarBack(c) +
    `<path d="M98 152 C84 132 78 116 76 98 C74 76 66 62 56 66 C50 92 54 138 74 168 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M142 152 C156 132 162 116 164 98 C166 76 174 62 184 66 C190 92 186 138 166 168 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // wide popped-jacket collar
  (c) => collarBack(c) +
    `<path d="M104 158 L92 110 L36 150 L60 176 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M136 158 L148 110 L204 150 L180 176 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // spiked collar
  (c) => collarBack(c) +
    `<path d="M98 150 L84 108 L48 50 L42 120 L70 168 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M142 150 L156 108 L192 50 L198 120 L170 168 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M48 50 l4 -18 l8 20 Z M64 84 l3 -15 l7 15 Z M192 50 l-4 -18 l-8 20 Z M176 84 l-3 -15 l-7 15 Z" fill="${c}" stroke="${S}" stroke-width="2.5"/>`,
  // feathered high collar
  (c) => collarBack(c) +
    `<path d="M100 152 L88 100 L58 54 L48 72 L62 110 L52 120 L74 168 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M140 152 L152 100 L182 54 L192 72 L178 110 L188 120 L166 168 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // ruffled lace collar
  (c) => collarBack(c) +
    `<path d="M78 160 Q92 150 98 160 Q108 150 116 160 Q120 152 124 160 Q132 150 142 160 Q148 150 162 160 L156 176 Q120 168 84 176 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // bat-wing collar
  (c) => collarBack(c) +
    `<path d="M100 150 C86 128 74 118 52 108 C62 96 60 78 54 66 C74 74 88 92 98 108 L104 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M140 150 C154 128 166 118 188 108 C178 96 180 78 186 66 C166 74 152 92 142 108 L136 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // studded low collar
  (c) => collarBack(c) +
    `<path d="M96 152 L88 116 L60 82 L58 120 L72 166 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M144 152 L152 116 L180 82 L182 120 L168 166 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<g fill="#9aa0a6"><circle cx="74" cy="120" r="2.5"/><circle cx="80" cy="140" r="2.5"/><circle cx="166" cy="120" r="2.5"/><circle cx="160" cy="140" r="2.5"/></g>`,
];

// Slicked-back hair with a widow's peak dipping to a point on the brow.
const HAIR = [
  () => '',
  // classic slicked widow's peak with sheen
  (c) => `<path d="M50 118 C50 62 84 40 120 40 C156 40 190 62 190 118 C190 100 182 88 168 86 L128 88 L120 100 L112 88 L72 86 C58 88 50 100 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 46 C112 62 110 82 114 100 M98 48 C88 66 86 88 92 104 M142 48 C152 66 154 88 148 104" fill="none" stroke="#ffffff1c" stroke-width="3"/>`,
  // deep sharp peak
  (c) => `<path d="M50 116 C50 60 84 40 120 40 C156 40 190 60 190 116 C190 98 182 86 168 84 L132 86 L120 112 L108 86 L72 84 C58 86 50 98 50 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // side-parted slick
  (c) => `<path d="M50 118 C50 62 84 40 120 40 C156 40 190 62 190 118 C190 98 176 86 160 88 L112 90 L104 100 L98 90 L74 88 C60 90 50 100 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M108 44 C104 64 106 84 112 98" fill="none" stroke="#00000030" stroke-width="3"/>`,
  // long slicked, hair falling down the sides
  (c) => `<path d="M50 118 C50 62 84 40 120 40 C156 40 190 62 190 118 C190 100 182 88 168 86 L128 88 L120 100 L112 88 L72 86 C58 88 50 100 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M50 116 C48 146 52 172 60 188 L74 184 C68 158 66 136 70 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M190 116 C192 146 188 172 180 188 L166 184 C172 158 174 136 170 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // dramatic double-point hairline
  (c) => `<path d="M50 118 C50 62 84 40 120 40 C156 40 190 62 190 118 C190 100 182 88 168 86 L146 88 L138 100 L130 88 L110 88 L102 100 L94 88 L72 86 C58 88 50 100 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // high-sided slick, narrow crown
  (c) => `<path d="M60 112 C58 66 88 42 120 42 C152 42 182 66 180 112 C180 96 168 88 156 90 L128 90 L120 102 L112 90 L84 90 C72 88 60 96 60 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // center-parted long
  (c) => `<path d="M50 118 C50 62 84 40 120 40 C156 40 190 62 190 118 C190 100 182 88 168 86 L124 88 L120 96 L116 88 L72 86 C58 88 50 100 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 42 v52" stroke="#00000030" stroke-width="3"/>`,
  // undercut with a flat top
  (c) => `<path d="M64 100 C64 62 90 42 120 42 C150 42 176 62 176 100 C176 88 166 82 154 84 L128 86 L120 96 L112 86 L86 84 C74 82 64 88 64 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // wild, messy mane
  (c) => `<path d="M48 118 C42 92 46 58 66 64 C60 46 78 42 88 52 C94 38 110 40 114 52 C126 40 146 46 152 62 C172 56 182 90 176 118 C176 100 168 88 156 88 L128 90 L120 100 L112 90 L84 88 C68 90 50 100 48 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // slick with a forehead curl
  (c) => `<path d="M50 118 C50 62 84 40 120 40 C156 40 190 62 190 118 C190 100 182 88 168 86 L128 88 L120 100 L112 88 L72 86 C58 88 50 100 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 96 q-10 6 -6 16 q6 6 12 0" fill="${c}" stroke="${S}" stroke-width="3"/>`,
];

// Optional gaunt shading under the eyes.
const UNDEREYE = [
  () => '',
  () => '',
  () => `<ellipse cx="98" cy="137" rx="11" ry="4.5" fill="#3a1020" opacity="0.35"/><ellipse cx="142" cy="137" rx="11" ry="4.5" fill="#3a1020" opacity="0.35"/>`,
  () => `<path d="M88 136 q10 5 20 0" fill="none" stroke="#3a1020" opacity="0.4" stroke-width="4" stroke-linecap="round"/><path d="M132 136 q10 5 20 0" fill="none" stroke="#3a1020" opacity="0.4" stroke-width="4" stroke-linecap="round"/>`,
  // heavy dark hollows
  () => `<path d="M86 135 q12 8 24 0" fill="none" stroke="#2a0812" opacity="0.45" stroke-width="5" stroke-linecap="round"/><path d="M130 135 q12 8 24 0" fill="none" stroke="#2a0812" opacity="0.45" stroke-width="5" stroke-linecap="round"/>`,
  // veined temples
  () => `<path d="M78 118 q-4 10 -2 20 M80 120 q-6 8 -6 16" fill="none" stroke="#3a2050" opacity="0.3" stroke-width="1.5" stroke-linecap="round"/><path d="M162 118 q4 10 2 20 M160 120 q6 8 6 16" fill="none" stroke="#3a2050" opacity="0.3" stroke-width="1.5" stroke-linecap="round"/>`,
];

// Sharp, sinister brows carrying the hair colour.
const BROWS = [
  (c) => `<path d="M84 102 L110 111" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M156 102 L130 111" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  (c) => `<path d="M84 108 q13 -10 27 -4" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M129 104 q14 -6 27 4" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  (c) => `<path d="M86 102 q12 -4 24 -1" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/><path d="M130 101 q12 -3 24 1" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`,
  (c) => `<path d="M84 104 L111 110" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M156 104 L129 110" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  (c) => `<path d="M84 110 L110 103" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M156 110 L130 103" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and furrowed
  (c) => `<path d="M84 100 q13 6 27 4" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M129 104 q14 -2 27 -4" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  // high thin arch
  (c) => `<path d="M85 100 q13 -6 26 -2" fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/><path d="M129 98 q13 -4 26 2" fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>`,
  // one sinister raised
  (c) => `<path d="M84 106 L110 110" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M129 100 q14 -6 27 2" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
];

// Red, glowing eyes.
const EYES = [
  // glowing round with a halo
  () => `<circle cx="98" cy="126" r="12" fill="#7a0000" opacity="0.4"/><circle cx="98" cy="126" r="7" fill="${RED}"/><circle cx="98" cy="126" r="2.5" fill="#ffb0b0"/><circle cx="142" cy="126" r="12" fill="#7a0000" opacity="0.4"/><circle cx="142" cy="126" r="7" fill="${RED}"/><circle cx="142" cy="126" r="2.5" fill="#ffb0b0"/>`,
  // narrow menacing
  () => `<path d="M85 127 q13 -7 26 0 q-13 6 -26 0 Z" fill="#160608" stroke="${S}" stroke-width="2"/><circle cx="99" cy="125" r="4" fill="${RED}"/><path d="M129 127 q13 -7 26 0 q-13 6 -26 0 Z" fill="#160608" stroke="${S}" stroke-width="2"/><circle cx="141" cy="125" r="4" fill="${RED}"/>`,
  // sharp angled
  () => `<path d="M85 130 L110 122 L108 128 L88 134 Z" fill="#160608" stroke="${S}" stroke-width="2"/><circle cx="99" cy="127" r="3.5" fill="${RED}"/><path d="M155 130 L130 122 L132 128 L152 134 Z" fill="#160608" stroke="${S}" stroke-width="2"/><circle cx="141" cy="127" r="3.5" fill="${RED}"/>`,
  // piercing dots
  () => `<circle cx="98" cy="126" r="9" fill="#2a0a0a" stroke="${S}" stroke-width="2.5"/><circle cx="98" cy="126" r="4" fill="#ff2a2a"/><circle cx="96" cy="124" r="1.2" fill="#fff"/><circle cx="142" cy="126" r="9" fill="#2a0a0a" stroke="${S}" stroke-width="2.5"/><circle cx="142" cy="126" r="4" fill="#ff2a2a"/><circle cx="140" cy="124" r="1.2" fill="#fff"/>`,
  // hypnotic rings
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="98" cy="126" r="7" fill="none" stroke="#c01020" stroke-width="2.5"/><circle cx="98" cy="126" r="3" fill="${RED}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="142" cy="126" r="7" fill="none" stroke="#c01020" stroke-width="2.5"/><circle cx="142" cy="126" r="3" fill="${RED}"/>`,
  // half-lidded, seductive
  () => `<path d="M86 124 q12 4 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><circle cx="98" cy="128" r="4" fill="${RED}"/><path d="M130 124 q12 4 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><circle cx="142" cy="128" r="4" fill="${RED}"/>`,
  // amber cat-eyes
  () => `<ellipse cx="98" cy="126" rx="10" ry="7" fill="#ffd24a" stroke="${S}" stroke-width="2.5"/><path d="M98 119 v14" stroke="#160608" stroke-width="3"/><ellipse cx="142" cy="126" rx="10" ry="7" fill="#ffd24a" stroke="${S}" stroke-width="2.5"/><path d="M142 119 v14" stroke="#160608" stroke-width="3"/>`,
  // blazing, with flare
  () => `<circle cx="98" cy="126" r="13" fill="#7a0000" opacity="0.35"/><circle cx="98" cy="126" r="7.5" fill="${RED}"/><circle cx="98" cy="126" r="3" fill="#ffd0d0"/><path d="M98 111 v-5 M83 126 h-5 M113 126 h5 M98 141 v5" stroke="${RED}" stroke-width="1.5" opacity="0.5"/><circle cx="142" cy="126" r="13" fill="#7a0000" opacity="0.35"/><circle cx="142" cy="126" r="7.5" fill="${RED}"/><circle cx="142" cy="126" r="3" fill="#ffd0d0"/><path d="M142 111 v-5 M127 126 h-5 M157 126 h5 M142 141 v5" stroke="${RED}" stroke-width="1.5" opacity="0.5"/>`,
  // one eye scarred shut
  () => `<path d="M86 124 q12 4 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M90 118 L106 134" stroke="#5a1520" stroke-width="2.5" stroke-linecap="round"/><circle cx="142" cy="126" r="9" fill="#2a0a0a" stroke="${S}" stroke-width="2.5"/><circle cx="142" cy="126" r="4" fill="#ff2a2a"/><circle cx="140" cy="124" r="1.2" fill="#fff"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 130 v14 M120 144 q-4 2 -7 0 M120 144 q4 2 7 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  () => `<path d="M119 128 q-7 12 -5 18 q3 4 9 2" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  () => `<path d="M114 145 q-3 -3 0 -5 M126 145 q3 -3 0 -5" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // sharp aquiline
  () => `<path d="M120 128 q-6 14 -8 20 q4 3 9 1" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // thin straight
  () => `<path d="M120 128 v16" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// Fangs on show — every mouth bares at least one.
const MOUTH = [
  // smirk with two fangs
  () => `<path d="M104 164 q17 7 34 -4" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 165 l3 9 l3 -9 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><path d="M127 164 l3 8 l3 -8 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // closed grin, fang tips below the lip
  () => `<path d="M102 165 h36" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M110 166 l3 8 l3 -8 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><path d="M124 166 l3 8 l3 -8 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // open menacing grin
  () => `<path d="M100 160 Q120 172 140 160 Q120 184 100 160 Z" fill="#3a0a12" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 160 Q120 168 140 160" fill="none" stroke="${S}" stroke-width="2.5"/><path d="M108 161 l4 12 l4 -12 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><path d="M124 161 l4 12 l4 -12 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // wide grin, two prominent fangs
  () => `<path d="M98 160 Q120 172 142 160 Q120 184 98 160 Z" fill="#320810" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M98 160 Q120 168 142 160" fill="none" stroke="${S}" stroke-width="2.5"/><path d="M106 161 l5 13 l3 -11 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><path d="M126 161 l3 11 l5 -13 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // subtle, a single fang
  () => `<path d="M106 166 q14 5 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M116 167 l2.5 7 l2.5 -7 Z" fill="#fff" stroke="${S}" stroke-width="1.2" stroke-linejoin="round"/>`,
  // fangs with a drop of blood
  () => `<path d="M104 164 q16 6 32 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M113 165 l3 9 l3 -9 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><path d="M126 165 l3 8 l3 -8 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><path d="M119 175 q-3 5 0 8 q3 -3 0 -8 Z" fill="#8b0000"/>`,
  // one-sided snarl with fangs
  () => `<path d="M102 166 q18 6 36 -6" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 166 l3 9 l3 -9 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><path d="M128 164 l3 8 l3 -8 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // blood-smeared grin
  () => `<path d="M100 162 Q120 172 140 162 Q120 182 100 162 Z" fill="#3a0a12" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 163 l4 11 l4 -11 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><path d="M124 163 l4 11 l4 -11 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><path d="M104 168 q16 6 32 0" fill="none" stroke="#8b0000" stroke-width="2.5"/><path d="M100 162 q-3 8 0 12" stroke="#8b0000" stroke-width="2" fill="none"/>`,
  // wide hiss, all teeth
  () => `<path d="M98 160 Q120 168 142 160 Q138 184 120 186 Q102 184 98 160 Z" fill="#2a0810" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><g fill="#fff" stroke="${S}" stroke-width="1.2" stroke-linejoin="round"><path d="M104 161 l4 12 l3 -10 Z"/><path d="M116 163 l2 8 l2 -8 Z"/><path d="M124 163 l2 8 l2 -8 Z"/><path d="M132 161 l-4 12 l-3 -10 Z"/></g>`,
];

// Optional pendant worn over the collar.
const ACCESSORY = [
  () => '',
  () => '',
  // red gem medallion on a chain
  () => `<path d="M96 168 Q120 182 144 168" fill="none" stroke="#7a1020" stroke-width="2.5"/><circle cx="120" cy="192" r="9" fill="#7a1020" stroke="${S}" stroke-width="2"/><circle cx="120" cy="192" r="3.5" fill="${RED}"/>`,
  // bat brooch
  () => `<path d="M108 190 q6 -6 12 0 q6 -6 12 0 q-4 6 -12 6 q-8 0 -12 -6 Z" fill="#1a1a1a" stroke="${S}" stroke-width="1.5"/><circle cx="120" cy="192" r="2" fill="${RED}"/>`,
  // choker with a silver cross
  () => `<path d="M92 170 Q120 182 148 170" fill="none" stroke="#1a1a1a" stroke-width="5"/><path d="M120 176 v14 M114 182 h12" stroke="#9aa0a6" stroke-width="3"/>`,
  // black-rose brooch
  () => `<circle cx="120" cy="190" r="7" fill="#8b0000" stroke="${S}" stroke-width="1.5"/><circle cx="120" cy="190" r="3.5" fill="${RED}"/><path d="M120 197 l-4 8 M120 197 l4 8" stroke="#1f6f4a" stroke-width="2"/>`,
  // ruffled cravat
  () => `<path d="M110 168 Q120 176 130 168 L128 188 Q120 196 112 188 Z" fill="#d7cdd6" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M116 174 v12 M120 176 v12 M124 174 v12" stroke="${S}" stroke-width="1" opacity="0.4"/>`,
];

// Gothic scenery behind the character (drawn first, largely hidden by head/hair).
const BACKDROP = [
  () => '',
  () => '',
  () => '',
  // pale full moon
  () => `<circle cx="120" cy="40" r="34" fill="#e8e0d0" opacity="0.16"/>`,
  // bats in the corners
  () => `<g fill="#000" opacity="0.3"><path d="M28 44 q6 -6 12 0 q6 -6 12 0 q-4 6 -12 6 q-8 0 -12 -6 Z"/><path d="M196 60 q5 -5 10 0 q5 -5 10 0 q-3 5 -10 5 q-7 0 -10 -5 Z"/></g>`,
  // corner cobweb
  () => `<g stroke="#fff" stroke-width="1.2" fill="none" opacity="0.14"><path d="M0 0 L46 8 M0 0 L34 34 M0 0 L8 46"/><path d="M12 3 Q9 12 3 12 M24 6 Q18 24 6 24 M36 9 Q27 36 9 36"/></g>`,
];

// Optional facial marks — kept off-center so slicked hair never hides them.
const MARK = [
  () => '',
  () => '',
  () => '',
  // a trickle of blood at the cheek
  () => `<path d="M138 150 q1 8 -1 16" fill="none" stroke="#8b0000" stroke-width="2.5" stroke-linecap="round"/><circle cx="137" cy="168" r="2.5" fill="#8b0000"/>`,
  // a dark beauty mark
  () => `<circle cx="150" cy="150" r="2.5" fill="#1a0a10"/>`,
  // an arcane temple sigil
  () => `<path d="M154 118 v10 M149 123 h10" stroke="#7a1020" stroke-width="2" opacity="0.7" stroke-linecap="round"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, collarColor: COLLARC, backdrop: BACKDROP, collar: COLLAR, hair: HAIR, undereye: UNDEREYE, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, mark: MARK, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const collarc = p('collarColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('backdrop')(),
    p('collar')(collarc),
    ears(skin),
    head(skin),
    p('undereye')(),
    p('brows')(hairc),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('mark')(),
    p('hair')(hairc),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
