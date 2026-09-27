/*!
 * "magician" — seed-composed 2D avatar style. Tuxedo stage magicians (top hat,
 * curled mustache, bow tie, white gloves — not fantasy robes): a black top hat
 * in the shared single-wide-silhouette geometry, slicked hair beneath the "no
 * hat" variants, monocles, wands, doves and a rabbit. All parts authored on one
 * template (viewBox 0 0 240 240, face at cx=120) so every combination fits.
 * Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('magician');
const S = '#111';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#eab188', '#d9a066', '#c68642', '#a86a3c', '#8d5524', '#7a4a2b', '#5c3a21', '#e8b98c', '#fcece2', '#b97a50'];
// Slicked showman hair: blacks, browns, a distinguished silver, a blond.
const HAIRC = ['#15151a', '#2b2b2b', '#4a3222', '#6f4e37', '#8a8a92', '#caa14a'];
// Stage-curtain reds, midnight blues, spotlight golds, velvet purples, starry blacks.
const BG = ['#a11d33', '#7f1d1d', '#1e2a5a', '#141c3a', '#f5c542', '#e8b04a', '#5b2a86', '#3c1f5e', '#15151d', '#23232e', '#0f4c5c', '#f2e8d5', '#c96a7e'];

const BLACKHAT = '#1d1d24';
const MIDNIGHT = '#232a4d';

const STARP = 'M0 -10 L2.9 -3.4 L10 -3.4 L4.4 1.2 L6.2 8.1 L0 4.2 L-6.2 8.1 L-4.4 1.2 L-10 -3.4 L-2.9 -3.4 Z';
const star = (x, y, s, f) =>
  `<path d="${STARP}" transform="translate(${x} ${y}) scale(${s})" fill="${f}" stroke="${S}" stroke-width="${(2.5 / s).toFixed(2)}" stroke-linejoin="round"/>`;
const HEARTP = 'M0 6.5 C-7.5 0.5 -9 -6 -4.5 -8 C-1.8 -9.2 -0.3 -7 0 -5.5 C0.3 -7 1.8 -9.2 4.5 -8 C9 -6 7.5 0.5 0 6.5 Z';
const heart = (x, y, s, f) =>
  `<path d="${HEARTP}" transform="translate(${x} ${y}) scale(${s})" fill="${f}" stroke="${S}" stroke-width="${(2.5 / s).toFixed(2)}" stroke-linejoin="round"/>`;
const SPARK = 'M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z';
const spark = (x, y, s, f, o) =>
  `<path d="${SPARK}" transform="translate(${x} ${y}) scale(${s})" fill="${f}" opacity="${o}"/>`;

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Top-hat building blocks — the shared SINGLE wide silhouette: a tapered crown
// whose base is as wide as the head where they meet, plus a brim that tucks the
// head's dome fully underneath. No separate skull-cap layer.
const hatBody = (c, bandc) =>
  `<ellipse cx="120" cy="78" rx="82" ry="12" fill="${c}"/>` +
  `<path d="M68 80 L76 28 Q78 16 92 16 L148 16 Q162 16 164 28 L172 80 Z" fill="${c}"/>` +
  `<rect x="72" y="58" width="96" height="16" fill="${bandc}"/>`;
const gwrap = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;
// Rabbit ears poking out of the crown top (drawn behind the hat body).
const rabbitEars =
  `<g fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round">` +
  `<path d="M104 21 C100 10 103 2 109 3 C114 4 114 13 111 21 Z"/>` +
  `<path d="M129 21 C126 13 126 4 131 3 C137 2 140 10 136 21 Z"/></g>` +
  `<path d="M107 15 C106 9 107 7 109 8 M132 15 C132 9 133 7 135 8" fill="none" stroke="#f3b6c8" stroke-width="2.5" stroke-linecap="round"/>`;

// HAT — the signature black top hat (a couple of none show the slicked hair).
const HAT = [
  () => '',
  () => '',
  // classic black, red satin band
  () => gwrap(hatBody(BLACKHAT, '#c0392b')),
  // classic black, white band
  () => gwrap(hatBody(BLACKHAT, '#f2f2f2')),
  // midnight blue, gold band
  () => gwrap(hatBody(MIDNIGHT, '#d4a017')),
  // the rabbit's ears poking from the top
  () => rabbitEars + gwrap(hatBody(BLACKHAT, '#c0392b')),
  // jauntily tilted
  () => `<g transform="rotate(-6 120 78)">${gwrap(hatBody(BLACKHAT, '#c0392b'))}</g>`,
  // an ace tucked in the band
  () => gwrap(hatBody(BLACKHAT, '#c0392b')) + `<g transform="rotate(8 150 62)"><rect x="143" y="46" width="16" height="22" rx="2" fill="#fff" stroke="${S}" stroke-width="2.5"/><path d="M151 54 C148 50 144 53 147 57 L151 61 L155 57 C158 53 154 50 151 54 Z" fill="#c0392b"/></g>`,
];

// HAIR — slicked stage hair, shown only when there's no hat. Takes (c).
const HAIR = [
  // slicked straight back with a shine
  (c) => `<path d="M56 112 C56 64 86 42 120 42 C154 42 184 64 184 112 C184 92 170 80 152 84 C152 68 96 66 92 84 C74 82 56 94 56 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M74 66 Q96 52 120 50" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.25"/>`,
  // side-parted slick
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // widow's peak
  (c) => `<path d="M54 114 C54 66 84 42 120 42 C156 42 186 66 186 114 C186 94 172 82 152 86 C146 74 132 84 120 98 C108 84 94 74 88 86 C68 82 54 96 54 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // neat center part
  (c) => `<path d="M56 114 C56 68 86 44 120 44 C154 44 184 68 184 114 C184 96 170 84 152 86 C150 72 126 70 121 80 L119 80 C114 70 90 72 88 86 C70 84 56 96 56 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 46 L120 78" stroke="${S}" stroke-width="2" opacity="0.5"/>`,
];

// MUSTACHE — the curled signature (drawn over the mouth's upper lip). Takes (c).
const MUSTACHE = [
  () => '',
  () => '',
  // handlebar with curled tips
  (c) => `<path d="M120 152 C110 144 96 146 90 155 Q101 161 111 156 Q117 153 120 154 Q123 153 129 156 Q139 161 150 155 C144 146 130 144 120 152 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M90 154 q-9 1 -8 -9 M150 154 q9 1 8 -9" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M90 154 q-9 1 -8 -9 M150 154 q9 1 8 -9" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  // thin pencil
  (c) => `<path d="M103 156 Q112 149 119 153 M137 156 Q128 149 121 153" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M103 156 Q112 149 119 153 M137 156 Q128 149 121 153" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`,
  // waxed, sharply upturned
  (c) => `<path d="M96 153 Q120 145 144 153 M96 153 q-9 -1 -12 -10 M144 153 q9 -1 12 -10" fill="none" stroke="${S}" stroke-width="6.5" stroke-linecap="round"/><path d="M96 153 Q120 145 144 153 M96 153 q-9 -1 -12 -10 M144 153 q9 -1 12 -10" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  // grand curled (spiral ends)
  (c) => `<path d="M120 150 C106 141 88 144 82 156 Q98 164 112 156 Q118 152 120 153 Q122 152 128 156 Q142 164 158 156 C152 144 134 141 120 150 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="80" cy="150" r="6" fill="${c}" stroke="${S}" stroke-width="2.5"/><circle cx="160" cy="150" r="6" fill="${c}" stroke="${S}" stroke-width="2.5"/>`,
];

// BROWS — expressive stage brows around y100–108. Takes (c).
const BROWS = [
  (c) => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  (c) => `<path d="M86 107 h24" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M130 107 h24" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  // dramatic showman arch
  (c) => `<path d="M86 102 q12 -10 24 -2" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M130 100 q12 -8 24 2" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  // stern angled
  (c) => `<path d="M88 102 l22 6" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M152 102 l-22 6" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  // quizzical (one raised)
  (c) => `<path d="M86 100 q12 -8 24 -2" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M130 108 h24" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  // thick theatrical
  (c) => `<path d="M85 106 h26" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M129 106 h26" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
];

// EYES — full expression set. cy≈126, left cx≈98, right cx≈142.
const EYES = [
  // classic round with a showman's glint
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="5" fill="${S}"/><circle cx="95" cy="123" r="2" fill="#fff"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/><circle cx="139" cy="123" r="2" fill="#fff"/>`,
  // hearts (the charmer)
  () => heart(98, 126, 1.3, '#e0426a') + heart(142, 126, 1.3, '#e0426a'),
  // dizzy X-X (a trick gone wrong)
  () => `<path d="M89 117 L107 135 M107 117 L89 135" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M133 117 L151 135 M151 117 L133 135" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // crying tear
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4.5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.5" fill="${S}"/><path d="M92 139 C87 149 88 156 92 156 C96 156 97 149 92 139 Z" fill="#4aa3df" stroke="${S}" stroke-width="2"/>`,
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/><circle cx="139" cy="123" r="2" fill="#fff"/>`,
  // squint-happy
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised-wide
  () => `<circle cx="98" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="129" r="4" fill="${S}"/><circle cx="94" cy="121" r="2" fill="#fff" stroke="${S}" stroke-width="1"/><circle cx="142" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="129" r="4" fill="${S}"/><circle cx="138" cy="121" r="2" fill="#fff" stroke="${S}" stroke-width="1"/>`,
  // closed-content
  () => `<path d="M88 124 q10 8 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 124 q10 8 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side-glance (watching the trick)
  () => `<ellipse cx="98" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="126" r="4.5" fill="${S}"/>`,
  // hypnotic rings (theme)
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="6" fill="none" stroke="${S}" stroke-width="2.2"/><circle cx="98" cy="126" r="1.8" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="6" fill="none" stroke="${S}" stroke-width="2.2"/><circle cx="142" cy="126" r="1.8" fill="${S}"/>`,
];

// NOSE — small noses around y132–146.
const NOSE = [
  () => '',
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

// MOUTH — full expression set around y156–186 (vomit runs over the chin).
const MOUTH = [
  // smile
  () => `<path d="M104 164 Q120 180 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big ta-da laugh
  () => `<path d="M104 160 Q120 166 136 160 Q134 184 120 186 Q106 184 104 160 Z" fill="#7d2231" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 161 h32" stroke="#fff" stroke-width="4"/>`,
  // serious line
  () => `<path d="M106 168 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 173 Q120 159 136 173" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grimace (teeth grid)
  () => `<rect x="102" y="160" width="36" height="15" rx="5" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M111 160 v15 M120 160 v15 M129 160 v15" stroke="${S}" stroke-width="2"/><path d="M102 167.5 h36" stroke="${S}" stroke-width="2"/>`,
  // scream-open (the trick backfired)
  () => `<path d="M104 156 Q120 150 136 156 Q138 183 120 187 Q102 183 104 156 Z" fill="#5a1d24" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M106 157 Q120 153 134 157 L134 162 Q120 158 106 162 Z" fill="#fff" stroke="${S}" stroke-width="1.5"/><ellipse cx="120" cy="180" rx="7" ry="4" fill="#e5738a" stroke="${S}" stroke-width="2"/>`,
  // tongue-out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="123" cy="173" rx="7" ry="8" fill="#e5738a" stroke="${S}" stroke-width="3"/>`,
  // vomit — cartoonish green stream over the chin
  () => `<ellipse cx="120" cy="163" rx="12" ry="7.5" fill="#5a1d24" stroke="${S}" stroke-width="3.5"/><path d="M109 165 Q120 172 131 165 L129 200 Q120 207 111 200 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="116" cy="182" r="1.8" fill="#7cbf3f"/><circle cx="124" cy="191" r="1.8" fill="#7cbf3f"/><circle cx="112" cy="208" r="3.5" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="127" cy="206" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // eating / chewing (mid-trick snack)
  () => `<path d="M105 166 q8 7 15 1 q7 -6 15 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="138" cy="168" r="8" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.45"/><circle cx="102" cy="177" r="1.7" fill="#b5651d"/><circle cx="98" cy="171" r="1.4" fill="#b5651d"/>`,
  // disbelief wavy
  () => `<path d="M103 168 q5.5 -6 11 0 q5.5 6 11 0 q5.5 -6 11 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // showman "ooo" (presto!)
  () => `<ellipse cx="120" cy="168" rx="7" ry="9" fill="#5a1d24" stroke="${S}" stroke-width="3.5"/>`,
  // suave smirk (theme)
  () => `<path d="M106 166 q16 9 30 -4" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M134 159 l5 -3" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

// COLLAR — tuxedo torso with bow-tie variants (always dressed for the stage).
const tux =
  `<path d="M58 240 Q62 210 96 204 L144 204 Q178 210 182 240 Z" fill="#1d1d24" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const shirt =
  `<path d="M102 206 L120 234 L138 206 L144 240 L96 240 Z" fill="#f7f7f5" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const lapels =
  `<path d="M102 206 L96 226 L110 218 Z M138 206 L144 226 L130 218 Z" fill="#0f0f15" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;
const bow = (c) =>
  `<path d="M119 216 L104 209 Q100 216 104 223 Z M121 216 L136 209 Q140 216 136 223 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<rect x="115" y="211" width="10" height="10" rx="3" fill="${c}" stroke="${S}" stroke-width="2.5"/>`;
const COLLAR = [
  // classic tux, red bow
  () => tux + shirt + lapels + bow('#c0392b'),
  // white tie with shirt studs
  () => tux + shirt + lapels + bow('#f2f2f2') + `<circle cx="120" cy="228" r="1.8" fill="${S}"/><circle cx="120" cy="235" r="1.8" fill="${S}"/>`,
  // black bow over a gold-buttoned vest
  () => tux + shirt + bow('#1d1d24') + `<circle cx="120" cy="229" r="2.5" fill="#d4a017" stroke="${S}" stroke-width="1"/><circle cx="120" cy="237" r="2.5" fill="#d4a017" stroke="${S}" stroke-width="1"/>`,
  // cape with a red-lining hint at the shoulders
  () => tux +
    `<path d="M60 240 L58 190 Q72 200 88 202 L84 240 Z" fill="#1d1d24" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M62 196 Q72 202 86 204 L84 214 Q70 210 61 202 Z" fill="#a11d33"/>` +
    `<path d="M180 240 L182 190 Q168 200 152 202 L156 240 Z" fill="#1d1d24" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M178 196 Q168 202 154 204 L156 214 Q170 210 179 202 Z" fill="#a11d33"/>` +
    shirt + bow('#c0392b'),
  // velvet purple bow, winged collar
  () => tux + shirt + `<path d="M104 206 L112 214 L104 218 Z M136 206 L128 214 L136 218 Z" fill="#f7f7f5" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` + bow('#6d28d9'),
];

// MONOCLE — optional. Mostly none.
const MONOCLE = [
  () => '',
  () => '',
  () => '',
  // gold-rimmed with a chain
  () => `<circle cx="142" cy="126" r="17" fill="#ffffff" opacity="0.12"/><circle cx="142" cy="126" r="17" fill="none" stroke="#d4a017" stroke-width="4"/><path d="M133 118 l6 -4" stroke="#fff" stroke-width="2" opacity="0.6" stroke-linecap="round"/><path d="M156 138 Q166 158 160 176" fill="none" stroke="#d4a017" stroke-width="2.5"/>`,
  // silver-rimmed
  () => `<circle cx="142" cy="126" r="17" fill="#ffffff" opacity="0.12"/><circle cx="142" cy="126" r="17" fill="none" stroke="#b9bec7" stroke-width="4"/><path d="M133 118 l6 -4" stroke="#fff" stroke-width="2" opacity="0.6" stroke-linecap="round"/><path d="M156 138 Q164 154 158 168" fill="none" stroke="#b9bec7" stroke-width="2.5"/>`,
];

// ACCESSORY — a white-gloved hand at the shoulder: wand, cards, dove, rabbit.
const glove = (x, y) =>
  `<circle cx="${x}" cy="${y}" r="12" fill="#fff" stroke="${S}" stroke-width="3.5"/>` +
  `<path d="M${x - 6} ${y - 5} q6 -3 10 2" fill="none" stroke="${S}" stroke-width="2"/>` +
  `<path d="M${x - 8} ${y + 9} L${x + 12} ${y + 9} L${x + 10} ${y + 19} L${x - 6} ${y + 19} Z" fill="#1d1d24" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const ACCESSORY = [
  () => '',
  () => '',
  // wand with a sparkle
  () => `<path d="M176 146 L204 194" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M176 146 L183 158" stroke="#f2f2f2" stroke-width="4.5" stroke-linecap="round"/>` + glove(194, 177) + star(171, 136, 0.7, '#f5d76e') + `<circle cx="181" cy="128" r="2" fill="#f5d76e"/><circle cx="164" cy="146" r="1.8" fill="#f5d76e"/>`,
  // fanned playing cards
  () => `<g transform="translate(196 186)">${[-24, -8, 8, 24].map((r) => `<g transform="rotate(${r})"><rect x="-8" y="-32" width="16" height="24" rx="2" fill="#fff" stroke="${S}" stroke-width="2.5"/><path d="M0 -23 l3.5 4.5 L0 -14 l-3.5 -4.5 Z" fill="${r % 16 === 8 ? '#c0392b' : '#111'}"/></g>`).join('')}</g>` + glove(196, 188),
  // a dove by the shoulder
  () => `<path d="M42 200 l-14 -7 l5 11 l-7 4 l14 2 Z" fill="#e8e8ef" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="44" cy="199" rx="15" ry="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="57" cy="189" r="7.5" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M64 188 l7 3 l-7 3 Z" fill="#e8a020" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="58" cy="188" r="1.6" fill="${S}"/><path d="M36 197 Q44 187 54 193 Q46 201 36 197 Z" fill="#e8e8ef" stroke="${S}" stroke-width="2"/>`,
  // the rabbit peeking from the corner
  () => `<path d="M26 210 C22 192 26 184 32 188 C36 192 34 202 32 210 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M38 208 C38 190 44 182 48 187 C51 191 47 201 44 208 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M29 203 C27 196 29 191 31 193 M42 202 C43 194 45 190 46 192" fill="none" stroke="#f3b6c8" stroke-width="2.5" stroke-linecap="round"/><circle cx="34" cy="222" r="16" fill="#fff" stroke="${S}" stroke-width="3.5"/><circle cx="28" cy="219" r="2" fill="${S}"/><circle cx="41" cy="219" r="2" fill="${S}"/><path d="M32 226 l3 -3 l3 3 Z" fill="#f3b6c8" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><path d="M22 224 l-8 -2 M22 228 l-8 2 M47 224 l8 -2 M47 228 l8 2" stroke="${S}" stroke-width="1.5" stroke-linecap="round"/>`,
];

// BACKDROP — stage dressing over the flat background. Mostly none.
const BACKDROP = [
  () => '',
  () => '',
  // starry sparkles
  () => spark(36, 38, 1, '#ffffff', 0.55) + spark(206, 30, 0.8, '#ffffff', 0.5) + spark(190, 72, 0.6, '#ffffff', 0.45) + spark(28, 86, 0.6, '#ffffff', 0.45) + spark(214, 112, 0.5, '#ffffff', 0.4) + `<g fill="#ffffff" opacity="0.4"><circle cx="60" cy="24" r="2"/><circle cx="176" cy="20" r="1.8"/><circle cx="18" cy="52" r="1.6"/><circle cx="226" cy="66" r="1.6"/></g>`,
  // spotlight beam
  () => `<path d="M92 0 L148 0 L206 240 L34 240 Z" fill="#ffffff" opacity="0.12"/>`,
  // curtain swag and side folds
  () => `<path d="M0 0 H240 V22 Q216 42 192 24 Q168 46 144 26 Q120 48 96 26 Q72 46 48 24 Q24 42 0 22 Z" fill="#000000" opacity="0.18"/><path d="M0 0 H26 Q20 120 30 240 H0 Z" fill="#000000" opacity="0.15"/><path d="M240 0 H214 Q220 120 210 240 H240 Z" fill="#000000" opacity="0.15"/>`,
];

const CATS = { bg: BG, backdrop: BACKDROP, skin: SKIN, hairColor: HAIRC, hat: HAT, hair: HAIR, mustache: MUSTACHE, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, collar: COLLAR, monocle: MONOCLE, accessory: ACCESSORY };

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
  // The hat hides the hair so the slicked styles never poke through the brim.
  const hatFrag = p('hat')();
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('backdrop')(),
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(),
    p('brows')(hairc),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('mustache')(hairc),
    p('monocle')(),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
