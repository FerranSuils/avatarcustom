/*!
 * "anime" — seed-composed 2D avatar style. Anime look: large expressive
 * eyes with white shine highlights and colored irises, medium black
 * outlines, vibrant hair, small optional noses and expressive mouths.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('anime');
const S = '#1a1a1a'; // medium black outline
const W = 4;

const SKIN = ['#ffe3d0', '#ffd3b6', '#f4bd97', '#e0a074', '#c07f4f', '#8a5a34'];
// vibrant anime hair: black, blue, pink, silver, blonde, purple, teal, red, green, brown
const HAIRC = ['#1a1a1a', '#3f6fd1', '#f28fb8', '#d7dbe2', '#f2cf63', '#9a5cc6', '#33bfbf', '#d94a4d', '#4fb75e', '#7a4a2b', '#ff8c42', '#c94f8a'];
const BG = ['#eef3fb', '#dbeafe', '#fde4ef', '#e7f9ee', '#fef7d8', '#f0e6ff', '#d9f5f7', '#ffe9d6', '#e4e9ff', '#ffe3f1', '#e2f7e1'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="12" ry="16" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="12" ry="16" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 46 C168 46 186 90 186 126 C186 166 152 206 120 206 C88 206 54 166 54 126 C54 90 72 46 120 46 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

const HAIR = [
  // spiky bangs (spiky crown + spiky fringe)
  (c) => `<path d="M46 120 L58 76 L72 98 L86 60 L100 92 L112 56 L120 86 L128 56 L140 92 L154 60 L168 98 L182 76 L194 120 L180 100 L172 108 L158 96 L148 106 L134 94 L122 104 L110 94 L96 106 L84 96 L70 108 L62 100 L46 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // twin-tails
  (c) => `<path d="M60 100 C30 112 24 158 36 196 C54 188 64 148 72 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M180 100 C210 112 216 158 204 196 C186 188 176 148 168 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M50 120 C50 66 84 42 120 42 C156 42 190 66 190 120 C186 104 172 98 158 102 C150 90 138 88 130 96 C126 92 120 90 120 90 C120 90 114 92 110 96 C102 88 90 90 82 102 C68 98 54 104 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><circle cx="62" cy="112" r="6" fill="${c}" stroke="${S}" stroke-width="2.5"/><circle cx="178" cy="112" r="6" fill="${c}" stroke="${S}" stroke-width="2.5"/>`,
  // long straight (framing hair + blunt bangs)
  (c) => `<path d="M46 126 C42 72 78 40 120 40 C162 40 198 72 194 126 C196 160 194 190 190 206 L168 206 C174 168 174 130 170 106 C150 94 90 94 70 106 C66 130 66 168 72 206 L50 206 C46 190 44 160 46 126 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M70 92 C86 82 154 82 170 92 L168 105 L156 99 L154 106 L138 100 L136 106 L120 101 L104 106 L102 100 L86 106 L84 99 L72 105 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // side-swept fringe
  (c) => `<path d="M50 118 C50 66 84 40 120 40 C156 40 190 66 190 118 C190 98 174 88 152 92 C152 76 88 76 88 92 C66 88 50 98 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M62 78 C56 90 66 102 86 104 C114 107 146 102 162 92 C169 87 168 78 159 78 C150 94 96 98 82 86 C78 82 70 78 62 78 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // ahoge / cowlick (neat dome + one strand sticking up)
  (c) => `<path d="M50 120 C50 66 84 40 120 40 C156 40 190 66 190 120 C190 98 176 90 160 96 C158 104 150 106 142 104 C138 96 130 94 124 100 C120 92 116 92 112 100 C106 94 98 96 94 104 C86 106 78 104 76 96 C60 90 50 98 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M116 44 C108 30 116 18 130 14 C123 23 130 29 137 28 C128 35 125 41 124 47 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // high ponytail
  (c) => `<path d="M150 64 C192 42 214 60 214 96 C208 80 194 76 182 84 C176 74 162 72 150 80 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M50 120 C50 66 84 40 120 40 C156 40 190 66 190 118 C188 100 174 92 158 96 C154 86 146 84 140 90 C136 84 92 84 86 92 C68 92 52 100 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><circle cx="158" cy="72" r="6.5" fill="${c}" stroke="${S}" stroke-width="2.5"/>`,
  // short bob (blunt bangs)
  (c) => `<path d="M48 150 C44 88 80 40 120 40 C160 40 196 88 192 150 C190 130 182 118 170 118 C174 104 172 96 166 96 C150 88 90 88 74 96 C68 96 66 104 70 118 C58 118 50 130 48 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M72 92 C90 82 150 82 168 92 L166 104 L120 106 L74 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // messy short (rounded crown + jagged fringe)
  (c) => `<path d="M48 118 C46 74 78 40 120 40 C162 40 194 74 192 118 L182 102 L176 108 L164 96 L154 106 L142 96 L132 104 L120 96 L108 104 L98 96 L86 106 L76 96 L64 108 L58 102 L48 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // hime-cut (long back + straight side locks + blunt bangs)
  (c) => `<path d="M46 130 C42 74 78 40 120 40 C162 40 198 74 194 130 C196 168 194 196 190 206 L170 206 C176 168 176 128 172 106 C150 94 90 94 68 106 C64 128 64 168 70 206 L50 206 C46 196 44 168 46 130 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M58 100 C54 122 54 142 60 154 L78 151 C74 134 74 116 76 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M182 100 C186 122 186 142 180 154 L162 151 C166 134 166 116 164 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M72 92 C90 82 150 82 168 92 L166 104 L120 106 L74 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // long braids (center-part dome + two plaits)
  (c) => `<path d="M50 120 C50 66 84 40 120 40 C156 40 190 66 190 120 C186 102 172 94 158 98 C150 88 132 90 124 100 C122 92 118 92 116 100 C108 90 90 88 82 98 C68 94 54 102 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M58 104 C48 128 50 162 64 198 C82 162 80 128 74 106 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M182 104 C192 128 190 162 176 198 C158 162 160 128 166 106 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" opacity="0.55"><path d="M55 132 Q64 138 74 130"/><path d="M55 154 Q64 160 73 152"/><path d="M57 174 Q64 180 71 172"/><path d="M185 132 Q176 138 166 130"/><path d="M185 154 Q176 160 167 152"/><path d="M183 174 Q176 180 169 172"/></g>`,
  // undercut (high swept top, short sides)
  (c) => `<path d="M60 104 C60 58 96 40 122 40 C156 40 186 62 182 100 C176 86 158 82 142 88 C150 72 104 70 88 90 C78 94 68 98 60 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M88 90 C108 76 150 78 176 96 C158 100 120 100 100 104 C90 106 86 98 88 90 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // wavy long (face-framing waves + soft bangs)
  (c) => `<path d="M46 128 C42 72 78 40 120 40 C162 40 198 72 194 128 C196 152 194 174 196 190 C188 188 184 196 178 190 C176 172 174 140 170 108 C150 96 90 96 70 108 C66 140 64 172 62 190 C56 196 52 188 44 190 C46 174 44 152 46 128 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M70 94 C88 84 152 84 170 94 L167 107 L152 101 L148 108 L130 102 L126 108 L110 102 L106 108 L90 102 L86 107 L73 101 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // space buns (two odango + dome)
  (c) => `<circle cx="80" cy="40" r="18" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="160" cy="40" r="18" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M52 118 C52 66 84 42 120 42 C156 42 188 66 188 118 C184 100 170 92 154 96 C150 86 142 84 136 90 C132 84 108 84 104 90 C98 84 90 86 86 96 C70 92 54 100 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><circle cx="80" cy="40" r="6" fill="${c}" stroke="${S}" stroke-width="2.5"/><circle cx="160" cy="40" r="6" fill="${c}" stroke="${S}" stroke-width="2.5"/>`,
];

const EYES = [
  // big round sparkly (2 shines)
  (c) => `<g>${[98, 142].map((x) => `<ellipse cx="${x}" cy="126" rx="12.5" ry="15.5" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="${x}" cy="128" r="10" fill="${c}"/><circle cx="${x}" cy="129" r="5" fill="#1a1a1a"/><circle cx="${x - 4}" cy="122" r="3.6" fill="#fff"/><circle cx="${x + 4}" cy="133" r="2.1" fill="#fff"/><path d="M${x - 13} 116 Q${x} 108 ${x + 13} 116" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`).join('')}</g>`,
  // tall determined (flat bold lash)
  (c) => `<g>${[98, 142].map((x) => `<ellipse cx="${x}" cy="126" rx="10.5" ry="15.5" fill="#fff" stroke="${S}" stroke-width="3"/><ellipse cx="${x}" cy="128" rx="8.5" ry="11.5" fill="${c}"/><ellipse cx="${x}" cy="129" rx="4.2" ry="6" fill="#1a1a1a"/><circle cx="${x - 3.5}" cy="122" r="3.2" fill="#fff"/><path d="M${x - 12} 115 Q${x} 111 ${x + 12} 115" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>`,
  // gentle half-lidded (droopy calm)
  (c) => `<g>${[98, 142].map((x) => `<ellipse cx="${x}" cy="128" rx="12" ry="11.5" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="${x}" cy="130" r="8.5" fill="${c}"/><circle cx="${x}" cy="131" r="4.3" fill="#1a1a1a"/><circle cx="${x - 3.5}" cy="126" r="3" fill="#fff"/><path d="M${x - 12} 121 Q${x} 128 ${x + 12} 121" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`).join('')}</g>`,
  // wide surprised (big white, small pupil)
  (c) => `<g>${[98, 142].map((x) => `<circle cx="${x}" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="${x}" cy="127" r="8" fill="${c}"/><circle cx="${x}" cy="127" r="3.6" fill="#1a1a1a"/><circle cx="${x - 4}" cy="122" r="3.4" fill="#fff"/><circle cx="${x + 4}" cy="131" r="2" fill="#fff"/><path d="M${x - 13} 113 Q${x} 107 ${x + 13} 113" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`).join('')}</g>`,
  // sharp angled (tsundere)
  (c) => `<path d="M85 129 Q92 116 111 121 Q106 130 96 131 Q88 132 85 129 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M155 129 Q148 116 129 121 Q134 130 144 131 Q152 132 155 129 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="100" cy="126" rx="7.5" ry="9" fill="${c}"/><ellipse cx="140" cy="126" rx="7.5" ry="9" fill="${c}"/><ellipse cx="100" cy="127" rx="3.6" ry="5" fill="#1a1a1a"/><ellipse cx="140" cy="127" rx="3.6" ry="5" fill="#1a1a1a"/><circle cx="97" cy="122" r="2.6" fill="#fff"/><circle cx="143" cy="122" r="2.6" fill="#fff"/><path d="M84 124 Q96 113 112 120" fill="none" stroke="${S}" stroke-width="4.8" stroke-linecap="round"/><path d="M156 124 Q144 113 128 120" fill="none" stroke="${S}" stroke-width="4.8" stroke-linecap="round"/>`,
  // extra sparkly (star highlight)
  (c) => `<g>${[98, 142].map((x) => `<ellipse cx="${x}" cy="126" rx="12.5" ry="15.5" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="${x}" cy="127" r="10.5" fill="${c}"/><circle cx="${x}" cy="128" r="4.5" fill="#1a1a1a"/><path d="M${x} 116 l1.6 4.2 l4.4 0.4 l-3.4 2.9 l1.1 4.3 l-3.7 -2.4 l-3.7 2.4 l1.1 -4.3 l-3.4 -2.9 l4.4 0.4 Z" fill="#fff"/><circle cx="${x + 4}" cy="133" r="1.9" fill="#fff"/><path d="M${x - 13} 116 Q${x} 108 ${x + 13} 116" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`).join('')}</g>`,
  // happy closed (content upward arcs)
  () => `<path d="M85 128 Q98 116 111 128" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M129 128 Q142 116 155 128" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M88 132 Q98 137 108 132" fill="none" stroke="${S}" stroke-width="2.6" stroke-linecap="round" opacity="0.5"/><path d="M132 132 Q142 137 152 132" fill="none" stroke="${S}" stroke-width="2.6" stroke-linecap="round" opacity="0.5"/>`,
  // wink (one sparkly eye, one happy arc)
  (c) => `<ellipse cx="98" cy="126" rx="12.5" ry="15.5" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="10" fill="${c}"/><circle cx="98" cy="129" r="5" fill="#1a1a1a"/><circle cx="94" cy="122" r="3.6" fill="#fff"/><circle cx="102" cy="133" r="2.1" fill="#fff"/><path d="M85 116 Q98 108 111 116" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M129 127 Q142 117 155 127" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M132 132 Q142 137 152 132" fill="none" stroke="${S}" stroke-width="2.6" stroke-linecap="round" opacity="0.5"/>`,
];

const BROWS = [
  // soft arch
  () => `<path d="M86 106 Q98 100 110 104" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 104 Q142 100 154 106" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // straight
  () => `<path d="M87 105 h22" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M131 105 h22" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // worried (inner raised)
  () => `<path d="M86 108 L110 102" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M154 108 L130 102" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // angry (inner lowered)
  () => `<path d="M86 102 L110 108" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M154 102 L130 108" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // raised (surprised, both high)
  () => `<path d="M86 101 Q98 94 110 100" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 100 Q142 94 154 101" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // skeptical (one raised)
  () => `<path d="M86 104 Q98 100 110 104" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 99 Q142 95 154 100" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
];

const NOSE = [
  () => '',
  // tiny hook
  () => `<path d="M120 136 q3 4 -1 6" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>`,
  // tiny soft v
  () => `<path d="M117 138 L120 142 L123 138" fill="none" stroke="${S}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"/>`,
];

const MOUTH = [
  // small smile
  () => `<path d="M112 164 Q120 170 128 164" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // open :D
  () => `<path d="M108 161 H132 Q129 179 120 180 Q111 179 108 161 Z" fill="#c0566a" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M112 162 H128 L125 166 H115 Z" fill="#fff"/>`,
  // cat mouth :3
  () => `<path d="M107 163 Q116 171 120 163 Q124 171 133 163" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  // small pout
  () => `<path d="M114 165 Q120 160 126 165 Q120 170 114 165 Z" fill="#cf6f7e" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // wide grin
  () => `<path d="M104 162 Q120 175 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // tiny o
  () => `<circle cx="120" cy="166" r="4.5" fill="#c0566a" stroke="${S}" stroke-width="3"/>`,
  // tongue out :P
  () => `<path d="M110 163 Q120 170 130 163" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M119 167 q9 1 8 10 q-1 5 -6 5 q-6 0 -7 -6 Z" fill="#e0738a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // gritted grin (teeth)
  () => `<path d="M106 163 H134 Q131 172 120 172 Q109 172 106 163 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M106 163 H134" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M114 164 V171 M120 164 V172 M126 164 V171" stroke="${S}" stroke-width="1.8"/>`,
  // big laugh (open, upper teeth + tongue)
  () => `<path d="M104 160 Q120 166 136 160 Q133 184 120 186 Q107 184 104 160 Z" fill="#c0566a" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M110 162 Q120 166 130 162 L127 167 Q120 170 113 167 Z" fill="#fff"/><ellipse cx="120" cy="181" rx="6" ry="4" fill="#e0738a"/>`,
  // wavy unsure
  () => `<path d="M108 166 q6 -6 12 0 q6 6 12 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
];

const BLUSH = [
  () => '',
  // soft pink ovals
  () => `<ellipse cx="80" cy="150" rx="12" ry="7" fill="#ff9db0" opacity="0.5"/><ellipse cx="160" cy="150" rx="12" ry="7" fill="#ff9db0" opacity="0.5"/>`,
  // anime stripe blush
  () => `<g stroke="#ff8fa6" stroke-width="3" stroke-linecap="round" opacity="0.7"><path d="M74 147 l10 5"/><path d="M79 143 l10 5"/><path d="M84 139 l10 5"/><path d="M166 147 l-10 5"/><path d="M161 143 l-10 5"/><path d="M156 139 l-10 5"/></g>`,
  // round pink cheeks
  () => `<circle cx="80" cy="150" r="8.5" fill="#ff9db0" opacity="0.45"/><circle cx="160" cy="150" r="8.5" fill="#ff9db0" opacity="0.45"/>`,
];

const GLASSES = [
  () => '',
  () => '',
  () => '',
  () => '',
  () => '',
  // round
  () => `<g fill="none" stroke="${S}" stroke-width="3.5"><circle cx="98" cy="126" r="15"/><circle cx="142" cy="126" r="15"/><path d="M113 126 h14"/><path d="M83 121 l-12 -3"/><path d="M157 121 l12 -3"/></g>`,
  // rectangular
  () => `<g fill="none" stroke="${S}" stroke-width="3.5"><rect x="82" y="113" width="32" height="26" rx="6"/><rect x="126" y="113" width="32" height="26" rx="6"/><path d="M114 124 h12"/><path d="M82 119 l-12 -3"/><path d="M158 119 l12 -3"/></g>`,
];

const HAT = [
  () => '',
  () => '',
  () => '',
  // bandana (covers the crown so hidden hair reads cleanly)
  (c) => `<path d="M54 104 C54 58 88 40 120 40 C152 40 186 58 186 104 Q120 88 54 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M180 98 l22 -5 l-5 19 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M64 92 Q120 80 176 92" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" opacity="0.35"/>`,
  // beret
  (c) => `<ellipse cx="120" cy="58" rx="54" ry="26" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="152" cy="42" r="6" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

const ACCESSORY = [
  () => '',
  () => '',
  () => '',
  // hair clips (bobby pins on the fringe)
  () => `<g fill="#ff6f91" stroke="${S}" stroke-width="2"><rect x="138" y="86" width="18" height="6" rx="3"/><rect x="140" y="95" width="18" height="6" rx="3"/></g>`,
  // small cat ears
  () => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M74 58 L84 24 L110 50 Z" fill="#3a3340"/><path d="M166 58 L156 24 L130 50 Z" fill="#3a3340"/><path d="M82 52 L88 34 L102 50 Z" fill="#ff9db0"/><path d="M158 52 L152 34 L138 50 Z" fill="#ff9db0"/></g>`,
  // hair ribbon (bow)
  () => `<g transform="translate(150 72)" fill="#ff5d8f" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 0 L-17 -9 L-17 9 Z"/><path d="M0 0 L17 -9 L17 9 Z"/><circle cx="0" cy="0" r="4.5"/></g>`,
  // headphones (band + earcups over the ears)
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M50 132 C46 76 82 50 120 50 C158 50 194 76 190 132" fill="none" stroke-width="7"/><rect x="41" y="116" width="24" height="32" rx="9" fill="#3a3a44"/><rect x="175" y="116" width="24" height="32" rx="9" fill="#3a3a44"/><rect x="47" y="123" width="12" height="18" rx="6" fill="#ff6f91"/><rect x="181" y="123" width="12" height="18" rx="6" fill="#ff6f91"/></g>`,
  // sporty headband (worn over the hair)
  () => `<path d="M52 96 Q120 78 188 96 L186 108 Q120 92 54 108 Z" fill="#e34a6f" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M96 90 Q120 84 144 90" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>`,
];

const MARKS = [
  () => '',
  () => '',
  () => '',
  // sparkles (near the cheek)
  () => `<g fill="#fff8c8" stroke="#f2cf63" stroke-width="1" stroke-linejoin="round"><path d="M152 104 L153.8 108.6 L158.4 110.4 L153.8 112.2 L152 116.8 L150.2 112.2 L145.6 110.4 L150.2 108.6 Z"/><path d="M165 120 L166 122.6 L168.6 123.6 L166 124.6 L165 127.2 L164 124.6 L161.4 123.6 L164 122.6 Z"/></g>`,
  // freckles (across the nose)
  () => `<g fill="#c07f4f" opacity="0.55">${[[102, 146], [110, 150], [94, 150], [138, 146], [130, 150], [146, 150], [120, 151]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hat: HAT, hair: HAIR, eyes: EYES, brows: BROWS, nose: NOSE, mouth: MOUTH, glasses: GLASSES, blush: BLUSH, accessory: ACCESSORY, marks: MARKS };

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
  // colored irises follow the hair; light hair falls back to blue for contrast
  const iris = hairc === '#d7dbe2' || hairc === '#f2cf63' ? '#3f6fd1' : hairc;
  const hatc = hairc === '#1a1a1a' ? '#d94a4d' : hairc;
  // A hat covers the crown, so hide the hair to stop tall styles poking through.
  const hatFrag = p('hat')(hatc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    ears(skin),
    head(skin),
    p('blush')(),
    p('brows')(),
    p('eyes')(iris),
    p('nose')(),
    p('marks')(),
    p('mouth')(),
    p('glasses')(),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
