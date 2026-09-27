/*!
 * "witch" — seed-composed 2D avatar style. Classic storybook witches.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits: a wide-brim pointed hat up top, wild hair
 * flowing from under it, a hooked nose and a cackling grin below.
 * The hat hides the CROWN hair; the long side/back hair still shows.
 * Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('witch');
const S = '#111';
const W = 4;
const DARK = '#00000022';
const GOLD = '#e0b53a';

// Human skin tones plus a few witchy green/olive tints.
const SKIN = ['#ffdbb4', '#f8d3b0', '#eab188', '#c68642', '#8d5524', '#e8b98c', '#7a4a2b', '#a7c68a', '#8fae6b', '#7f9b6a', '#b9c99a'];
// Wild-hair colours: greys, black, purple, silver, white, orange.
const HAIRC = ['#9a9a9a', '#2b2b2b', '#6f3f8f', '#cfcfcf', '#e8e8e8', '#c8622a', '#5a5a5a', '#7d5a86'];
// Pointed-hat colours: black, deep purple, dark green, midnight blue, maroon, charcoal.
const HATC = ['#1c1c22', '#3b1d5e', '#1f3d2b', '#182a52', '#4a1420', '#26262e'];
// Dusk purples, murky greens, midnight blue and a couple of moonlit tones.
const BG = ['#3b2c58', '#4a2f6b', '#432a5e', '#2e2348', '#39304f', '#2f4a3a', '#284a44', '#26406b', '#4a3a66', '#3a2f52', '#2c4450', '#4b3a5e', '#7c6a9c', '#8aa0b8'];

const starPath = 'M0 -1 L0.3 -0.3 L1 0 L0.3 0.3 L0 1 L-0.3 0.3 L-1 0 L-0.3 -0.3 Z';
const twinkle = (x, y, r, fill = '#f2ecd0') => `<path transform="translate(${x} ${y}) scale(${r})" d="${starPath}" fill="${fill}"/>`;

// Shared face geometry (same anchors as the reference style).
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M100 184 h40 v20 q-20 10 -40 0 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
// Crown cap of wild hair — only drawn when the witch is hatless.
const crownHair = (c) =>
  `<path d="M52 108 C48 62 82 40 120 40 C158 40 192 62 188 108 C182 92 168 84 150 88 C150 70 90 70 90 88 C72 84 58 92 52 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;

// Hat building blocks.
const brimWide = (c) => `<path d="M22 96 C22 84 66 78 120 78 C174 78 218 84 218 96 C218 110 174 116 120 116 C66 116 22 110 22 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const brimFloppy = (c) => `<path d="M20 92 C34 78 74 74 120 74 C166 74 206 78 220 92 C224 104 206 114 182 110 C178 104 170 102 162 102 C120 100 120 100 78 102 C70 102 62 104 58 110 C34 114 16 104 20 92 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const coneStraight = (c) => `<path d="M120 18 C122 18 125 22 127 30 L162 96 L78 96 L113 30 C115 22 118 18 120 18 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const coneCrook = (c) => `<path d="M78 96 L106 46 C104 32 118 16 138 20 C154 24 150 40 128 46 L162 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const hatBand = `<path d="M88 66 L152 66 L158 80 L82 80 Z" fill="${DARK}"/>`;
const hatBuckle = `<rect x="110" y="64" width="20" height="17" rx="2" fill="${GOLD}" stroke="${S}" stroke-width="2"/><rect x="116" y="67" width="8" height="11" fill="${DARK}"/>`;
const hatMoon = `<path d="M120 50 A11 11 0 1 0 120 72 A8 8 0 1 1 120 50 Z" fill="${GOLD}"/>`;
const hatPatch = `<g stroke="${S}" stroke-width="1.5"><rect x="120" y="52" width="16" height="14" rx="2" fill="${DARK}"/><path d="M120 59 h16 M128 52 v14"/></g>`;

const HAT = [
  () => '',
  // plain pointed hat
  (c) => coneStraight(c) + brimWide(c),
  // banded with a buckle
  (c) => coneStraight(c) + hatBand + hatBuckle + brimWide(c),
  // star and moon patch
  (c) => coneStraight(c) + hatMoon + twinkle(106, 44, 2.4, GOLD) + twinkle(132, 40, 2, GOLD) + brimWide(c),
  // crooked / bent tip
  (c) => coneCrook(c) + brimWide(c),
  // patched, on a floppy brim
  (c) => coneStraight(c) + hatPatch + hatBand + brimFloppy(c),
  // plain floppy-brim hat
  (c) => coneStraight(c) + brimFloppy(c),
  // crooked tip with a buckled band
  (c) => coneCrook(c) + hatBand + hatBuckle + brimWide(c),
  // stars scattered on a floppy brim
  (c) => coneStraight(c) + twinkle(112, 48, 2.6, GOLD) + twinkle(128, 62, 2.2, GOLD) + twinkle(120, 32, 2, GOLD) + brimFloppy(c),
];

// Long wild hair behind the head — only the side/back locks show; the crown
// tucks under the hat. Carries the hair colour.
const HAIR = [
  // straight long curtains
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M52 112 C52 68 84 46 120 46 C156 46 188 68 188 112 C170 96 150 90 120 90 C90 90 70 96 52 112 Z"/><path d="M52 108 C46 150 48 198 56 228 L76 224 C68 190 66 150 70 116 Z"/><path d="M188 108 C194 150 192 198 184 228 L164 224 C172 190 174 150 170 116 Z"/></g>`,
  // wild wavy
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M50 114 C50 66 84 44 120 44 C156 44 190 66 190 114 C172 98 150 92 120 92 C90 92 68 98 50 114 Z"/><path d="M50 108 C40 140 48 170 40 196 C54 190 58 176 60 164 C54 184 58 208 70 224 C74 200 70 168 72 118 Z"/><path d="M190 108 C200 140 192 170 200 196 C186 190 182 176 180 164 C186 184 182 208 170 224 C166 200 170 168 168 118 Z"/></g>`,
  // frizzy voluminous mane
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M42 120 C36 92 44 58 62 66 C58 46 76 40 88 52 C96 38 116 40 120 52 C124 40 144 38 152 52 C164 40 182 46 178 66 C196 58 204 92 198 120 C186 100 160 92 120 92 C80 92 54 100 42 120 Z"/><path d="M44 116 C34 156 44 196 58 224 C62 196 58 160 66 122 Z"/><path d="M196 116 C206 156 196 196 182 224 C178 196 182 160 174 122 Z"/></g>`,
  // swept to one side
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 116 C46 74 70 44 118 46 C158 48 192 72 190 116 C172 98 150 92 120 92 C92 92 66 98 48 116 Z"/><path d="M190 110 C202 150 200 196 188 228 L166 224 C176 188 176 150 170 118 Z"/><path d="M52 112 C44 146 48 182 60 206 L74 200 C66 176 66 150 72 118 Z"/></g>`,
  // very long, straight to the shoulders
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M52 114 C52 68 84 46 120 46 C156 46 188 68 188 114 C170 98 150 92 120 92 C90 92 70 98 52 114 Z"/><path d="M52 108 C44 156 46 210 54 240 L78 240 C70 204 66 156 70 116 Z"/><path d="M188 108 C196 156 194 210 186 240 L162 240 C170 204 174 156 170 116 Z"/></g>`,
  // stringy thin wisps
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M54 110 C54 68 84 46 120 46 C156 46 186 68 186 110 C170 96 150 90 120 90 C90 90 70 96 54 110 Z"/><path d="M56 106 C50 150 52 194 58 224 L66 222 C62 190 62 150 64 114 Z"/><path d="M72 116 C70 156 72 196 78 222 L86 220 C82 192 82 156 82 120 Z"/><path d="M184 106 C190 150 188 194 182 224 L174 222 C178 190 178 150 176 114 Z"/><path d="M168 116 C170 156 168 196 162 222 L154 220 C158 192 158 156 158 120 Z"/></g>`,
  // dark with a bold white streak
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M52 112 C52 68 84 46 120 46 C156 46 188 68 188 112 C170 96 150 90 120 90 C90 90 70 96 52 112 Z"/><path d="M52 108 C46 150 48 198 56 228 L76 224 C68 190 66 150 70 116 Z"/><path d="M188 108 C194 150 192 198 184 228 L164 224 C172 190 174 150 170 116 Z"/></g><path d="M60 112 C54 152 56 196 62 224 L72 222 C66 192 66 152 70 116 Z" fill="#e8e8e8" opacity="0.9"/>`,
  // big witchy bouffant with locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M46 110 C40 60 82 34 120 34 C158 34 200 60 194 110 C176 90 152 82 120 82 C88 82 64 90 46 110 Z"/><path d="M48 104 C40 148 46 194 58 224 C62 196 58 156 66 118 Z"/><path d="M192 104 C200 148 194 194 182 224 C178 196 182 156 174 118 Z"/></g>`,
  // short, tucked at the nape
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M54 116 C54 72 84 48 120 48 C156 48 186 72 186 116 C170 100 150 94 120 94 C90 94 70 100 54 116 Z"/><path d="M56 118 C52 146 56 172 68 190 C64 168 64 142 66 122 Z"/><path d="M184 118 C188 146 184 172 172 190 C176 168 176 142 174 122 Z"/></g>`,
];

// Cloak collar around the neck — carries the hat colour.
const COLLAR = [
  () => '',
  // round cloak
  (c) => `<path d="M58 240 C58 208 88 194 120 194 C152 194 182 208 182 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M86 202 Q120 214 154 202" fill="none" stroke="${DARK}" stroke-width="5"/>`,
  // high pointed collar
  (c) => `<path d="M58 240 C58 208 88 194 120 194 C152 194 182 208 182 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M92 198 L70 168 L102 194 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M148 198 L170 168 L138 194 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // cloak with a clasp gem
  (c) => `<path d="M58 240 C58 208 88 194 120 194 C152 194 182 208 182 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M108 200 L120 196 L132 200 L120 214 Z" fill="#6f3f8f" stroke="${S}" stroke-width="2"/><circle cx="120" cy="204" r="2" fill="#fff" opacity="0.6"/>`,
  // ruffled collar
  (c) => `<path d="M56 240 C56 208 88 192 120 192 C152 192 184 208 184 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M70 202 q10 10 18 0 q10 10 18 0 q10 10 18 0 q10 10 18 0 q10 10 18 0" fill="none" stroke="${DARK}" stroke-width="4"/>`,
];

// Mischievous / half-lidded / glowing / crooked eyes.
const EYES = [
  // sly slanted almond
  () => `<path d="M86 130 Q98 118 110 126 Q100 132 86 130 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="126" r="4" fill="${S}"/><path d="M130 126 Q142 118 154 130 Q140 132 130 126 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="140" cy="126" r="4" fill="${S}"/>`,
  // heavy half-lidded
  () => `<path d="M86 123 q12 5 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="98" cy="129" rx="9" ry="5" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="98" cy="129" r="3.5" fill="${S}"/><path d="M130 123 q12 5 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="142" cy="129" rx="9" ry="5" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="142" cy="129" r="3.5" fill="${S}"/>`,
  // glowing green
  () => `<ellipse cx="98" cy="126" rx="11" ry="8" fill="#8fe388" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="4" fill="#1f7a2e"/><circle cx="95" cy="123" r="1.6" fill="#eafff0"/><ellipse cx="142" cy="126" rx="11" ry="8" fill="#8fe388" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="4" fill="#1f7a2e"/><circle cx="139" cy="123" r="1.6" fill="#eafff0"/>`,
  // crooked (asymmetric)
  () => `<ellipse cx="98" cy="127" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4.5" fill="${S}"/><ellipse cx="142" cy="121" rx="8" ry="6" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="121" r="3.5" fill="${S}"/>`,
  // narrowed slits
  () => `<path d="M86 127 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="127" r="2.6" fill="${S}"/><path d="M130 127 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="127" r="2.6" fill="${S}"/>`,
  // wide and crazed
  () => `<circle cx="98" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="126" r="4" fill="${S}"/><circle cx="142" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="126" r="4" fill="${S}"/>`,
  // hooded and sleepy
  () => `<path d="M86 124 q12 4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M88 130 q10 4 20 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M130 124 q12 4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 130 q10 4 20 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// Arched / angular brows.
const BROWS = [
  () => `<path d="M86 102 q12 -8 24 -2" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 100 q12 -6 24 2" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M86 106 L100 99 L110 104" fill="none" stroke="${S}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M130 104 L140 99 L154 106" fill="none" stroke="${S}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`,
  () => `<path d="M86 106 h22" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 100 q12 -4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M88 100 l22 9" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 109 l22 -9" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  () => `<path d="M92 105 h15" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M133 105 h15" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M86 103 q12 5 24 4" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 107 q12 -1 24 -4" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
];

// Hooked / pointed noses.
const NOSE = [
  () => `<path d="M120 128 q-7 16 -9 22 q3 6 11 4" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M120 130 q-9 16 -11 22 q7 3 13 1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M120 128 q-6 16 -8 21 q3 5 10 3" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M115 150 q4 2 8 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  () => `<path d="M120 128 q-7 15 -8 21 q3 5 10 3" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><circle cx="111" cy="146" r="3" fill="none" stroke="${S}" stroke-width="2.5"/>`,
  () => `<path d="M119 128 q-8 10 -6 16 q3 6 11 4 M116 132 q-3 5 -1 9" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M120 128 q-6 20 -11 27 q7 3 14 -1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M120 134 q-7 9 -8 13 q5 4 11 1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
];

// Cackle / crooked grin / gap-tooth / smirk / toothy.
const MOUTH = [
  // crooked grin
  () => `<path d="M104 168 q14 10 30 -6" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // open cackle
  () => `<path d="M104 160 Q120 154 136 160 Q132 182 120 184 Q108 182 104 160 Z" fill="#7a1f2b" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M107 162 h26" stroke="#fff" stroke-width="4"/>`,
  // gap-tooth grin
  () => `<path d="M106 164 Q120 178 134 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><rect x="111" y="164" width="6" height="7" fill="#fff" stroke="${S}" stroke-width="1.5"/><rect x="123" y="164" width="6" height="7" fill="#fff" stroke="${S}" stroke-width="1.5"/>`,
  // thin smirk
  () => `<path d="M108 168 q12 3 24 -3" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // toothy grin
  () => `<path d="M102 162 Q120 182 138 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M102 162 h36" stroke="${S}" stroke-width="3"/><path d="M114 162 v9 M126 162 v9" stroke="${S}" stroke-width="2"/>`,
  // snaggletooth
  () => `<path d="M106 166 q14 8 28 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><rect x="117" y="166" width="6" height="8" fill="#fff" stroke="${S}" stroke-width="1.5"/>`,
  // pursed
  () => `<ellipse cx="120" cy="168" rx="7" ry="5" fill="#7a1f2b" stroke="${S}" stroke-width="3"/>`,
];

// Warts — a mole with a whisker hair.
const WART = [
  () => '',
  () => '',
  () => `<circle cx="120" cy="190" r="3.5" fill="#5a3a2a" stroke="${S}" stroke-width="1.5"/><path d="M120 190 q2 -6 -1 -9" fill="none" stroke="${S}" stroke-width="1.5" stroke-linecap="round"/>`,
  () => `<circle cx="106" cy="150" r="3" fill="#5a3a2a" stroke="${S}" stroke-width="1.5"/><path d="M106 150 q-1 -5 -4 -7" fill="none" stroke="${S}" stroke-width="1.5" stroke-linecap="round"/>`,
  () => `<circle cx="150" cy="158" r="3.2" fill="#6a4a34" stroke="${S}" stroke-width="1.5"/><path d="M150 158 q3 -5 0 -8" fill="none" stroke="${S}" stroke-width="1.5" stroke-linecap="round"/>`,
  () => '',
];

// A streak of face paint or under-eye smudge.
const FACEPAINT = [
  () => '',
  () => '',
  () => '',
  () => `<path d="M88 138 h20 M132 138 h20" stroke="#3a2a4a" stroke-width="5" opacity="0.5" stroke-linecap="round"/>`,
  () => `<path d="M84 150 q-4 8 0 16" fill="none" stroke="#2e8b57" stroke-width="4" opacity="0.6" stroke-linecap="round"/><path d="M156 150 q4 8 0 16" fill="none" stroke="#2e8b57" stroke-width="4" opacity="0.6" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="114" r="3" fill="#6f3f8f" opacity="0.7"/>`,
];

// Ear hoops and studs.
const EARRING = [
  () => '',
  () => '',
  () => `<circle cx="55" cy="152" r="7" fill="none" stroke="${GOLD}" stroke-width="3"/><circle cx="185" cy="152" r="7" fill="none" stroke="${GOLD}" stroke-width="3"/>`,
  () => twinkle(55, 150, 3.4, GOLD) + twinkle(185, 150, 3.4, GOLD),
  () => `<circle cx="55" cy="150" r="3" fill="${GOLD}"/><path d="M55 153 v9" stroke="${GOLD}" stroke-width="2"/><circle cx="55" cy="166" r="3.5" fill="#6f3f8f" stroke="${S}" stroke-width="1.5"/>`,
];

// A small spider or bat charm dangling beside the head.
const CHARM = [
  () => '',
  () => '',
  () => '',
  // spider on a thread, upper left
  () => `<path d="M60 0 L60 52" stroke="${S}" stroke-width="1.5"/><g transform="translate(60 60)"><g stroke="${S}" stroke-width="1.5"><path d="M-6 -2 L-15 -7 M-6 1 L-16 1 M-6 4 L-15 9 M6 -2 L15 -7 M6 1 L16 1 M6 4 L15 9"/></g><ellipse cx="0" cy="1" rx="6" ry="7" fill="#1a1a1a" stroke="${S}" stroke-width="1.5"/><circle cx="0" cy="-7" r="3.5" fill="#1a1a1a" stroke="${S}" stroke-width="1.5"/></g>`,
  // bat, upper right
  () => `<g transform="translate(186 46)" fill="#1a1a1a" stroke="${S}" stroke-width="1.5"><path d="M0 0 C-8 -6 -14 -4 -18 0 C-14 -1 -13 3 -9 5 C-5 4 -3 2 0 3 C3 2 5 4 9 5 C13 3 14 -1 18 0 C14 -4 8 -6 0 0 Z"/><circle cx="0" cy="1" r="4"/></g>`,
  // small spider on the brim, right
  () => `<g transform="translate(182 106)"><g stroke="${S}" stroke-width="1.4"><path d="M-4 -1 L-11 -5 M-4 1 L-12 1 M-4 3 L-11 7 M4 -1 L11 -5 M4 1 L12 1 M4 3 L11 7"/></g><ellipse cx="0" cy="1" rx="4.5" ry="5.5" fill="#1a1a1a" stroke="${S}" stroke-width="1.4"/><circle cx="0" cy="-5" r="2.6" fill="#1a1a1a" stroke="${S}" stroke-width="1.4"/></g>`,
];

// Moonlit backdrop behind everything.
const BACKDROP = [
  () => '',
  () => `<circle cx="54" cy="52" r="20" fill="#f2ecd0" opacity="0.85"/><circle cx="47" cy="46" r="4" fill="#00000012"/><circle cx="60" cy="58" r="3" fill="#00000012"/>` + twinkle(196, 44, 3) + twinkle(210, 70, 2.2) + twinkle(30, 96, 2),
  () => `<path d="M60 40 A20 20 0 1 0 60 80 A15 15 0 1 1 60 40 Z" fill="#f2ecd0" opacity="0.85"/>` + twinkle(190, 40, 3) + twinkle(206, 62, 2.2) + twinkle(176, 30, 2) + twinkle(36, 100, 2),
  () => twinkle(40, 44, 3.4) + twinkle(60, 30, 2) + twinkle(28, 74, 2.2) + twinkle(200, 42, 3.4) + twinkle(182, 30, 2) + twinkle(212, 66, 2.4) + twinkle(120, 22, 2.4),
  () => `<circle cx="120" cy="54" r="46" fill="#ffffff10"/><circle cx="196" cy="52" r="16" fill="#f2ecd0" opacity="0.8"/>` + twinkle(40, 50, 2.6) + twinkle(58, 74, 2),
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hatColor: HATC, backdrop: BACKDROP, hair: HAIR, hat: HAT, collar: COLLAR, eyes: EYES, brows: BROWS, nose: NOSE, mouth: MOUTH, wart: WART, facepaint: FACEPAINT, earring: EARRING, charm: CHARM };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const hatc = p('hatColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The hat hides the crown hair so the pointed tip doesn't sprout hair.
  const hatFrag = p('hat')(hatc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('backdrop')(),
    p('hair')(hairc),
    p('collar')(hatc),
    neck(skin),
    head(skin),
    ears(skin),
    hatFrag ? '' : crownHair(hairc),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('wart')(),
    p('facepaint')(),
    p('earring')(),
    hatFrag,
    p('charm')(),
  ];
  return svgDoc(options.size, layers);
}
