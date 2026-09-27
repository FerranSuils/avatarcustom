/*!
 * "ringmaster" — seed-composed 2D avatar style. Circus ringmasters: a grand
 * top hat (red and a few other rich colors, gold band) built on the shared
 * SINGLE-wide-silhouette top-hat geometry, grand curled mustaches, red
 * tailcoats with gold epaulettes and braiding, megaphones, whips, popcorn
 * and a lion friend. Expression-rich (avataaars-grade mouths and eyes) —
 * the show must go on. All parts are authored on one template (viewBox
 * 0 0 240 240, face at cx=120) so every combination fits. Add entries to
 * any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('ringmaster');
const S = '#111';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#eab188', '#d9a066', '#c68642', '#a86a3c', '#8d5524', '#7a4a2b', '#5c3a21', '#e8b98c', '#fcece2', '#b97a50'];
// Slicked showman hair: blacks, browns, auburn, a distinguished silver, a blond.
const HAIRC = ['#15151a', '#2b2b2b', '#4a3222', '#6f4e37', '#a85a2a', '#8a8a92', '#caa14a'];
// Circus reds, big-top golds, midnight blues, marquee purples, sawdust cream.
const BG = ['#a11d33', '#b3202f', '#7f1d1d', '#f5c542', '#e8b04a', '#1e2a5a', '#141c3a', '#5b2a86', '#3c1f5e', '#0f4c5c', '#c96a7e', '#f2e8d5', '#14532d'];

const RED = '#a11d33';
const GOLD = '#d4a017';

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
const gwrap = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

// Top-hat building blocks — the shared SINGLE wide silhouette: a tapered crown
// whose base is as wide as the head where they meet, plus a brim that tucks the
// head's dome fully underneath. No separate skull-cap layer.
const hatBody = (c, bandc) =>
  `<ellipse cx="120" cy="78" rx="82" ry="12" fill="${c}"/>` +
  `<path d="M68 80 L76 28 Q78 16 92 16 L148 16 Q162 16 164 28 L172 80 Z" fill="${c}"/>` +
  `<rect x="72" y="58" width="96" height="16" fill="${bandc}"/>`;
// A flamboyant feather rising from the band (drawn behind the hat body).
const plume =
  `<g stroke="${S}" stroke-width="3" stroke-linejoin="round">` +
  `<path d="M162 60 C158 34 166 10 182 2 C190 14 184 44 172 62 Z" fill="#e8534a"/></g>` +
  `<path d="M178 10 C172 26 166 42 163 56" fill="none" stroke="#f9b0a5" stroke-width="2.5" stroke-linecap="round"/>`;

// HAT — the signature red top hat (a couple of none show the slicked hair).
const HAT = [
  () => '',
  () => '',
  // classic circus red, gold band
  () => gwrap(hatBody(RED, GOLD)),
  // gold-trimmed: gilded brim lip and crown-top accent
  () => gwrap(hatBody('#b3202f', GOLD)) + `<path d="M38 78 Q120 100 202 78" fill="none" stroke="${GOLD}" stroke-width="3.5"/><path d="M86 22 h68" stroke="${GOLD}" stroke-width="3"/>`,
  // gold star badge on the band
  () => gwrap(hatBody(RED, GOLD)) + star(120, 66, 1, '#f5c542'),
  // feather plume tucked in the band
  () => plume + gwrap(hatBody(RED, GOLD)),
  // emerald show hat
  () => gwrap(hatBody('#0e6b4a', GOLD)),
  // marquee purple
  () => gwrap(hatBody('#5b2a86', GOLD)),
  // jauntily tilted red
  () => `<g transform="rotate(-6 120 78)">${gwrap(hatBody(RED, GOLD))}</g>`,
];

// HAIR — slicked showman hair, shown only when there's no hat. Takes (c).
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

// MUSTACHE — the grand curled signature (sits on the upper lip). Takes (c).
const MUSTACHE = [
  () => '',
  () => '',
  // handlebar with curled tips
  (c) => `<path d="M120 152 C110 144 96 146 90 155 Q101 161 111 156 Q117 153 120 154 Q123 153 129 156 Q139 161 150 155 C144 146 130 144 120 152 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M90 154 q-9 1 -8 -9 M150 154 q9 1 8 -9" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M90 154 q-9 1 -8 -9 M150 154 q9 1 8 -9" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  // waxed, sharply upturned
  (c) => `<path d="M96 153 Q120 145 144 153 M96 153 q-9 -1 -12 -10 M144 153 q9 -1 12 -10" fill="none" stroke="${S}" stroke-width="6.5" stroke-linecap="round"/><path d="M96 153 Q120 145 144 153 M96 153 q-9 -1 -12 -10 M144 153 q9 -1 12 -10" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  // grand curled (spiral ends)
  (c) => `<path d="M120 150 C106 141 88 144 82 156 Q98 164 112 156 Q118 152 120 153 Q122 152 128 156 Q142 164 158 156 C152 144 134 141 120 150 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="80" cy="150" r="6" fill="${c}" stroke="${S}" stroke-width="2.5"/><circle cx="160" cy="150" r="6" fill="${c}" stroke="${S}" stroke-width="2.5"/>`,
  // imperial walrus (extra wide, big curls)
  (c) => `<path d="M120 152 C102 140 80 144 74 160 Q94 170 112 159 Q118 155 120 156 Q122 155 128 159 Q146 170 166 160 C160 144 138 140 120 152 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="72" cy="152" r="6.5" fill="${c}" stroke="${S}" stroke-width="2.5"/><circle cx="168" cy="152" r="6.5" fill="${c}" stroke="${S}" stroke-width="2.5"/>`,
  // thin pencil
  (c) => `<path d="M103 156 Q112 149 119 153 M137 156 Q128 149 121 153" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M103 156 Q112 149 119 153 M137 156 Q128 149 121 153" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`,
];

// BROWS — expressive showman brows around y98–108. Takes (c).
const BROWS = [
  (c) => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  (c) => `<path d="M86 107 h24" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M130 107 h24" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  // dramatic announcer arch
  (c) => `<path d="M86 102 q12 -10 24 -2" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M130 100 q12 -8 24 2" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  // stern angled
  (c) => `<path d="M88 102 l22 6" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M152 102 l-22 6" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  // quizzical (one raised)
  (c) => `<path d="M86 100 q12 -8 24 -2" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M130 108 h24" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  // thick theatrical
  (c) => `<path d="M85 106 h26" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M129 106 h26" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
];

// Small expression building blocks (shared eye anchors: cy 126, cx 98 / 142).
const eyeO = (cx, r = 11) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="127" r="5" fill="${S}"/><circle cx="${cx - 3}" cy="123" r="2" fill="#fff"/>`;

// EYES — avataaars-grade expression set. cy≈126, left cx≈98, right cx≈142.
const EYES = [
  // classic round with a spotlight glint
  () => eyeO(98) + eyeO(142),
  // hearts (smitten with the show)
  () => heart(98, 126, 1.3, '#e0426a') + heart(142, 126, 1.3, '#e0426a'),
  // dizzy X-X (took a tumble off the ring)
  () => `<path d="M89 117 L107 135 M107 117 L89 135" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M133 117 L151 135 M151 117 L133 135" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // crying tear (the crowd went home)
  () => eyeO(98, 10) + eyeO(142, 10) + `<path d="M92 139 C87 149 88 156 92 156 C96 156 97 149 92 139 Z" fill="#4aa3df" stroke="${S}" stroke-width="2"/>`,
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised-wide
  () => `<circle cx="98" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="129" r="4" fill="${S}"/><circle cx="94" cy="121" r="2" fill="#fff" stroke="${S}" stroke-width="1"/><circle cx="142" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="129" r="4" fill="${S}"/><circle cx="138" cy="121" r="2" fill="#fff" stroke="${S}" stroke-width="1"/>`,
  // closed-content
  () => `<path d="M88 124 q10 8 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 124 q10 8 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side-glance (eyeing the lion)
  () => `<ellipse cx="98" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="126" r="4.5" fill="${S}"/>`,
  // star-struck (the greatest show, theme)
  () => star(98, 126, 1.2, '#f5c542') + star(142, 126, 1.2, '#f5c542'),
];

// NOSE — small noses around y132–146.
const NOSE = [
  () => '',
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

// MOUTH — full avataaars-grade set around y154–190 (vomit runs over the chin).
// Takes (skin) for the popcorn-chewing puffed cheeks; the rest ignore it.
const MOUTH = [
  // smile
  () => `<path d="M104 164 Q120 180 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big ta-da laugh
  () => `<path d="M104 160 Q120 166 136 160 Q134 184 120 186 Q106 184 104 160 Z" fill="#7d2231" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 161 h32" stroke="#fff" stroke-width="4"/>`,
  // toothy showman grin
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  // serious line
  () => `<path d="M106 168 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 173 Q120 159 136 173" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grimace (teeth grid)
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // showman scream — LAAADIES AND GENTLEMEN! (announcing, with shout lines)
  () => `<path d="M102 154 Q120 146 138 154 Q144 180 120 190 Q96 180 102 154 Z" fill="#5a1d24" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M105 156 Q120 151 135 156 L135 161 Q120 157 105 161 Z" fill="#fff" stroke="${S}" stroke-width="1.5"/><ellipse cx="120" cy="182" rx="7" ry="4" fill="#e5738a" stroke="${S}" stroke-width="2"/><g stroke="${S}" stroke-width="2.5" stroke-linecap="round"><path d="M88 152 l-9 -5 M90 166 l-10 1 M152 152 l9 -5 M150 166 l10 1"/></g>`,
  // tongue-out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="123" cy="173" rx="7" ry="8" fill="#e5738a" stroke="${S}" stroke-width="3"/>`,
  // vomit — cartoonish light-green stream with drips over the chin
  () => `<ellipse cx="120" cy="163" rx="12" ry="7.5" fill="#5a1d24" stroke="${S}" stroke-width="3.5"/><path d="M109 165 Q120 172 131 165 L129 200 Q120 207 111 200 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="116" cy="182" r="1.8" fill="#7cbf3f"/><circle cx="124" cy="191" r="1.8" fill="#7cbf3f"/><circle cx="112" cy="208" r="3.5" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="127" cy="206" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // eating popcorn — puffed cheeks, kernels flying (takes skin)
  (c) => `<circle cx="97" cy="162" r="12" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="143" cy="162" r="12" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M107 167 q6.5 6 13 0 q6.5 6 13 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="88" cy="180" r="3" fill="#fdf1d7" stroke="${S}" stroke-width="1.8"/><circle cx="152" cy="178" r="3" fill="#f5e3b8" stroke="${S}" stroke-width="1.8"/>`,
  // disbelief wavy
  () => `<path d="M103 168 q5.5 -6 11 0 q5.5 6 11 0 q5.5 -6 11 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // announcer "ooo" — step right up! (theme)
  () => `<ellipse cx="120" cy="169" rx="8" ry="10" fill="#5a1d24" stroke="${S}" stroke-width="3.5"/><path d="M136 158 q8 -3 10 -10 M136 168 q10 0 14 -4" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round" opacity="0.6"/>`,
];

// COLLAR — the red tailcoat wardrobe: epaulettes, braiding, bows, gloves.
const coat = (c) =>
  `<path d="M58 240 Q62 210 96 204 L144 204 Q178 210 182 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const shirtV =
  `<path d="M102 206 L120 234 L138 206 L144 240 L96 240 Z" fill="#f7f7f5" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const lapels = (c) =>
  `<path d="M102 206 L96 226 L110 218 Z M138 206 L144 226 L130 218 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;
const bow = (c) =>
  `<path d="M119 216 L104 209 Q100 216 104 223 Z M121 216 L136 209 Q140 216 136 223 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<rect x="115" y="211" width="10" height="10" rx="3" fill="${c}" stroke="${S}" stroke-width="2.5"/>`;
const epaulettes =
  `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><ellipse cx="77" cy="211" rx="17" ry="7.5" fill="${GOLD}"/><ellipse cx="163" cy="211" rx="17" ry="7.5" fill="${GOLD}"/></g>` +
  `<g fill="none" stroke="#b8860b" stroke-width="2.5" stroke-linecap="round"><path d="M63 214 l-3 12 M71 216 l-2 12 M79 218 v12 M87 217 v12"/><path d="M177 214 l3 12 M169 216 l2 12 M161 218 v12 M153 217 v12"/></g>`;
const braid =
  `<g fill="none" stroke="${GOLD}" stroke-width="3.5"><path d="M98 216 q22 10 44 0"/><path d="M96 226 q24 10 48 0"/><path d="M94 236 q26 10 52 0"/></g>` +
  `<g fill="${GOLD}" stroke="${S}" stroke-width="1.5"><circle cx="98" cy="216" r="3"/><circle cx="142" cy="216" r="3"/><circle cx="96" cy="226" r="3"/><circle cx="144" cy="226" r="3"/><circle cx="94" cy="236" r="3"/><circle cx="146" cy="236" r="3"/></g>`;
const gloves =
  `<g stroke="${S}" stroke-width="3.5"><circle cx="86" cy="240" r="12" fill="#fff"/><circle cx="154" cy="240" r="12" fill="#fff"/></g>` +
  `<path d="M80 234 q6 -4 12 0 M148 234 q6 -4 12 0" fill="none" stroke="${S}" stroke-width="2"/>`;
const COLLAR = [
  // classic red tailcoat: epaulettes, white shirt, black bow
  () => coat(RED) + shirtV + lapels('#7a1422') + epaulettes + bow('#1d1d24'),
  // closed red coat with gold braiding
  () => coat(RED) + epaulettes + braid,
  // midnight coat, red bow
  () => coat('#232a4d') + shirtV + lapels('#161c36') + epaulettes + bow(RED),
  // marquee purple closed coat with braiding
  () => coat('#5b2a86') + epaulettes + braid,
  // red coat, white bow, white gloves peeking at the bottom
  () => coat(RED) + shirtV + lapels('#7a1422') + bow('#f2f2f2') + gloves,
];

// ACCESSORY — circus props by the shoulders. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // megaphone raised by the shoulder
  () => `<g transform="translate(196 188) rotate(-32)"><g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-14 -6 L14 -22 L14 22 L-14 6 Z" fill="#d64545"/><path d="M14 -22 L21 -26 L21 26 L14 22 Z" fill="#f5c542"/><rect x="-27" y="-8" width="13" height="16" rx="5" fill="#8f1d2c"/><path d="M-6 6 L-6 20 L4 20 L4 11" fill="none" stroke-width="4"/></g></g><g fill="none" stroke="#f5c542" stroke-width="2.5" stroke-linecap="round"><path d="M222 148 q6 -8 4 -16"/><path d="M230 158 q8 -6 10 -14"/></g>`,
  // whip handle with a cartoonish curled lash
  () => `<g transform="translate(38 200) rotate(24)"><rect x="-5" y="-4" width="10" height="36" rx="4" fill="#6b4226" stroke="${S}" stroke-width="3"/><rect x="-5" y="-4" width="10" height="9" rx="3.5" fill="${GOLD}" stroke="${S}" stroke-width="2"/></g><path d="M36 192 C24 168 34 144 54 146 C72 148 74 168 60 172 C50 175 44 166 49 159" fill="none" stroke="#4a2e1c" stroke-width="4" stroke-linecap="round"/>`,
  // circus star burst
  () => star(204, 40, 1.7, '#f5c542') + star(176, 68, 0.8, '#e8b04a') + star(216, 78, 0.6, '#e8b04a') + `<g stroke="#f5c542" stroke-width="2.5" stroke-linecap="round"><path d="M204 12 v-8 M204 68 v8 M176 40 h-8 M232 40 h8"/></g>`,
  // the tiny lion friend peeking from the corner
  () => `<circle cx="36" cy="221" r="22" fill="#a4531a" stroke="${S}" stroke-width="3.5"/><g fill="#8f4511">${[-150, -105, -60, -15, 30, 75, 120, 165].map((a) => `<path d="M-4 -20 L4 -20 L0 -32 Z" transform="translate(36 221) rotate(${a})"/>`).join('')}</g><circle cx="24" cy="206" r="5.5" fill="#e8a23c" stroke="${S}" stroke-width="2.5"/><circle cx="48" cy="206" r="5.5" fill="#e8a23c" stroke="${S}" stroke-width="2.5"/><circle cx="36" cy="221" r="14" fill="#e8a23c" stroke="${S}" stroke-width="3"/><circle cx="31" cy="218" r="2" fill="${S}"/><circle cx="41" cy="218" r="2" fill="${S}"/><ellipse cx="36" cy="226" rx="6.5" ry="5" fill="#f7dcae"/><path d="M33.5 224 L38.5 224 L36 227.5 Z" fill="${S}"/><path d="M36 227.5 q0 3 -3.5 4 M36 227.5 q0 3 3.5 4" fill="none" stroke="${S}" stroke-width="1.6"/>`,
  // a striped popcorn box overflowing in the corner
  () => `<g transform="translate(200 216)"><g stroke="${S}" stroke-width="2.5"><circle cx="-10" cy="-14" r="5" fill="#fdf1d7"/><circle cx="0" cy="-18" r="5.5" fill="#f5e3b8"/><circle cx="10" cy="-14" r="5" fill="#fdf1d7"/><circle cx="-4" cy="-11" r="4.5" fill="#f5c542"/><circle cx="6" cy="-10" r="4.5" fill="#fdf1d7"/></g><path d="M-18 -10 L18 -10 L14 26 L-14 26 Z" fill="#fdfbf4" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><g fill="#d64545"><path d="M-13.1 -8.5 L-8.4 -8.5 L-6.5 24.5 L-10.3 24.5 Z"/><path d="M-2.4 -8.5 L2.4 -8.5 L2 24.5 L-2 24.5 Z"/><path d="M8.4 -8.5 L13.1 -8.5 L10.3 24.5 L6.5 24.5 Z"/></g></g>`,
];

// BACKDROP — big-top dressing over the flat background. Mostly none.
const BACKDROP = [
  () => '',
  () => '',
  // striped tent band with a scalloped hem across the top
  () => `<g fill="#ffffff" opacity="0.35">${[0, 40, 80, 120, 160, 200].map((x) => `<rect x="${x}" y="0" width="20" height="42"/>`).join('')}</g><path d="M0 42 ${'q10 14 20 0 '.repeat(12)}" fill="#ffffff" opacity="0.35"/>`,
  // spotlight beam
  () => `<path d="M92 0 L148 0 L206 240 L34 240 Z" fill="#ffffff" opacity="0.12"/>`,
  // starry sparkles
  () => spark(36, 38, 1, '#ffffff', 0.55) + spark(206, 30, 0.8, '#ffffff', 0.5) + spark(190, 72, 0.6, '#ffffff', 0.45) + spark(28, 86, 0.6, '#ffffff', 0.45) + `<g fill="#ffffff" opacity="0.4"><circle cx="60" cy="24" r="2"/><circle cx="176" cy="20" r="1.8"/><circle cx="18" cy="52" r="1.6"/><circle cx="226" cy="66" r="1.6"/></g>`,
  // bunting flags on a swooping line
  () => `<path d="M0 26 Q120 54 240 26" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.6"/><g stroke="${S}" stroke-width="2">${[[20, 32, '#d64545'], [56, 40, '#f5c542'], [92, 45, '#2e86de'], [128, 46, '#8e44ad'], [164, 43, '#2ecc71'], [200, 36, '#e67e22']].map(([x, y, f]) => `<path d="M${x} ${y} L${x + 16} ${y + 2} L${x + 9} ${y + 16} Z" fill="${f}"/>`).join('')}</g>`,
];

const CATS = { bg: BG, backdrop: BACKDROP, skin: SKIN, hairColor: HAIRC, hat: HAT, hair: HAIR, mustache: MUSTACHE, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, collar: COLLAR, accessory: ACCESSORY };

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
  // The top hat hides the hair so slicked styles never poke through the brim.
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
    p('mouth')(skin),
    p('mustache')(hairc),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
