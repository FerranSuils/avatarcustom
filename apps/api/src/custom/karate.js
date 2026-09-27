/*!
 * "karate" — seed-composed 2D avatar style. Dojo karateka: a crisp white gi
 * with crossed lapels and a rank-colored belt knot (white through black), a
 * hachimaki cloth headband with flying tails, practical training hair,
 * breaking boards, kick swooshes, bonsai and drifting cherry-blossom petals.
 * Expression-rich (avataaars-grade mouths and eyes — kiai scream, zen focus…).
 * Authored on the shared template (viewBox 0 0 240 240, face at cx=120) so
 * every combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('karate');
const S = '#1c1712';
const W = 4;

// Diverse, respectful skin tones.
const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
const HAIRC = ['#141414', '#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#e6c878', '#e8e8e8', '#8a8a8a', '#d76fb0'];
// Rank belt silks — white, yellow, orange, green, blue, brown, black.
const BELTC = ['#f4f1e6', '#f0c93c', '#e8873a', '#3e8e4e', '#2e6bb0', '#7a4a26', '#23211e'];
// Dojo wood, tatami green, plain white, sunrise red, slate, sand, sky, plum…
const BG = ['#b98a5a', '#caa06e', '#8faf7a', '#6f8f5f', '#f4f1e8', '#d95a3a', '#b23b2e', '#4e5a66', '#7d8a96', '#e8d5ae', '#bfdce8', '#7a4a66', '#2e3f5c'];

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

// GI building blocks — white jacket, crossed lapels (left over right) and the
// rank belt band + square knot hint at the bottom edge.
const giBody = `<path d="M50 240 L52 204 C82 224 158 224 188 204 L190 240 Z" fill="#f6f3ec"/>`;
const chestV = (skin) => `<path d="M101 203 L120 224 L139 203 C128 212 112 212 101 203 Z" fill="${skin}"/>`;
const lapels =
  `<path d="M141 201 L157 212 L126 240 L109 240 Z" fill="#fdfbf6"/>` +
  `<path d="M99 201 L83 212 L114 240 L131 240 Z" fill="#fdfbf6"/>`;
const belt = (b) =>
  `<rect x="54" y="228" width="132" height="12" fill="${b}"/>` +
  `<path d="M102 233 L86 240 L106 240 Z" fill="${b}"/><path d="M138 233 L154 240 L134 240 Z" fill="${b}"/>` +
  `<rect x="105" y="221" width="30" height="19" rx="4" fill="${b}"/>`;

// GI — the signature category. Takes (belt, skin).
const GI = [
  // classic crossed lapels + belt knot
  (b, skin) => gw(giBody + chestV(skin) + lapels + belt(b)),
  // navy-trimmed lapel edges
  (b, skin) => gw(giBody + chestV(skin) + lapels + belt(b)) +
    `<path d="M99 202 L130 236 M141 202 L110 236" fill="none" stroke="#2e3f5c" stroke-width="2.5" opacity="0.85"/>`,
  // club emblem disc on the chest
  (b, skin) => gw(giBody + chestV(skin) + lapels + belt(b)) +
    `<circle cx="84" cy="221" r="6" fill="#c0392b" stroke="${S}" stroke-width="2"/>`,
  // dark undershirt beneath the lapels
  (b) => gw(giBody + `<path d="M101 203 L120 224 L139 203 C128 214 112 214 101 203 Z" fill="#2b3440"/>` + lapels + belt(b)),
  // proud oversized knot with long hanging tails
  (b, skin) => gw(giBody + chestV(skin) + lapels + belt(b) +
    `<path d="M100 234 L78 240 L100 240 Z" fill="${b}"/><path d="M140 234 L162 240 L140 240 Z" fill="${b}"/>` +
    `<rect x="102" y="218" width="36" height="22" rx="5" fill="${b}"/>`),
  // seamed sleeves (quilted shoulder stitching)
  (b, skin) => gw(giBody + chestV(skin) + lapels + belt(b)) +
    `<path d="M68 214 q10 12 8 24 M172 214 q-10 12 -8 24" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/>`,
];

// HAIR — practical training styles (headband is drawn on top).
const HAIR = [
  // shaved
  () => '',
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // short crop with a side part
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // scalloped fringe
  (c) => `<path d="M52 116 C52 66 84 42 120 42 C156 42 188 66 188 116 C188 116 180 118 172 112 C170 118 160 120 156 112 C154 118 144 120 140 112 C138 118 128 120 124 112 C122 118 112 120 108 112 C106 118 96 120 92 112 C90 118 80 120 76 112 C72 118 60 118 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // top knot
  (c) => `<circle cx="120" cy="30" r="15" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 L120 60" stroke="${S}" stroke-width="${W}"/><path d="M58 116 C58 74 86 46 120 46 C154 46 182 74 182 116 C182 98 168 86 150 88 C150 72 90 72 90 88 C72 86 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // low side ponytail
  (c) => `<path d="M56 116 C56 70 84 44 120 44 C156 44 184 70 184 116 C184 96 168 82 150 84 C150 68 90 68 90 84 C72 82 56 96 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M180 106 C194 130 197 160 187 180 C183 162 177 144 168 130 C174 122 178 114 180 106 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  // rounded bob
  (c) => `<circle cx="120" cy="70" r="60" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M60 120 C60 120 60 96 74 88 C110 84 130 84 166 88 C180 96 180 120 180 120 Z" fill="${c}"/>`,
  // undercut (volume on top, tapered sides)
  (c) => `<path d="M60 112 C58 66 88 44 120 44 C152 44 184 66 182 112 C176 100 166 96 158 98 C154 84 132 78 118 80 C104 82 96 90 92 100 C84 96 70 100 60 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // cornrows (braided ridge lines over the crown)
  (c) => `<path d="M54 118 C54 70 84 44 120 44 C156 44 186 70 186 118 C186 98 170 84 150 86 C150 70 90 70 90 86 C72 84 54 98 54 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M82 62 C92 52 102 47 112 45 M96 76 C104 62 116 53 128 49 M118 80 C126 66 136 58 148 54 M138 82 C146 72 156 66 166 64" fill="none" stroke="${S}" stroke-width="2.2" opacity="0.55"/>`,
];

// HEADBAND — a thin hachimaki cloth band arcing on the forehead (over the
// hair), knotted at the side with flying tails. White / red / black + none.
const bandArc = (c) =>
  `<path d="M54 94 C82 78 158 78 186 94 L186 108 C158 92 82 92 54 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const bandKnot = (c) =>
  `<path d="M186 90 L212 66 L220 73 L198 100 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M188 99 L222 102 L217 113 L190 108 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<circle cx="188" cy="98" r="6" fill="${c}" stroke="${S}" stroke-width="3"/>`;
const HEADBAND = [
  () => '',
  () => '',
  // white, tied at the side
  () => bandArc('#f4f1e6') + bandKnot('#f4f1e6'),
  // red
  () => bandArc('#c0392b') + bandKnot('#c0392b'),
  // black
  () => bandArc('#2a2a2a') + bandKnot('#2a2a2a'),
  // white with a red hinomaru disc
  () => bandArc('#f4f1e6') + bandKnot('#f4f1e6') + `<circle cx="120" cy="89" r="6" fill="#c0392b"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // determined V (inner ends low)
  () => `<path d="M88 102 l22 6" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M152 102 l-22 6" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // worried, uneven
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised / surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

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

// EYES — avataaars-grade expression set + the zen closed focus.
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — loves this dojo
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — caught a spinning kick
  () => xeye(98, 126) + xeye(142, 126),
  // crying tears
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // zen closed focus — calm lids with soft lashes (mokuso)
  () => `<path d="M86 125 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 125 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M91 132 l-2 4 M99 133 l0 4 M141 133 l0 4 M149 132 l2 4" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — the full avataaars-grade set. Takes (skin) for the puffed-cheek
// chewing variant; the rest ignore it. Index 6 is vomit, 7 is the kiai scream.
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh
  () => `<path d="M100 160 Q120 168 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/><ellipse cx="120" cy="181" rx="8" ry="4.5" fill="#e5738a"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grimace — teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — that post-practice protein shake (index 6)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="106" cy="204" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="134" cy="202" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // kiai scream — huge open shout (index 7)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M105 157 Q120 152 135 157 L134 163 Q120 159 106 163 Z" fill="#fff"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // eating / chewing — puffed cheeks and a wavy closed mouth (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  // disbelief wavy
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sharp kiai "HA!" — small O with effort marks (theme)
  () => `<ellipse cx="120" cy="168" rx="10" ry="12" fill="#7b241c" stroke="${S}" stroke-width="4"/><path d="M95 156 l-9 -5 M95 180 l-9 5 M145 156 l9 -5 M145 180 l9 5" stroke="${S}" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>`,
  // confident smirk
  () => `<path d="M106 167 q14 7 28 -3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M136 158 q5 3 3 8" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>`,
];

// MARKS — training wear and tear. Mostly none.
const MARKS = [
  () => '',
  () => '',
  () => '',
  // sparring bruise on the cheekbone
  () => `<ellipse cx="156" cy="147" rx="9" ry="6.5" fill="#7a5bb5" opacity="0.4"/><ellipse cx="153" cy="145" rx="4.5" ry="3.5" fill="#4a6bb5" opacity="0.45"/>`,
  // bandaid on the cheek
  () => `<g transform="rotate(-16 84 152)"><rect x="70" y="146" width="28" height="11" rx="5" fill="#e8c9a0" stroke="${S}" stroke-width="2.2"/><rect x="79" y="146" width="10" height="11" fill="#d9b384"/><circle cx="82" cy="150" r="0.9" fill="#a8865c"/><circle cx="86" cy="152" r="0.9" fill="#a8865c"/></g>`,
  // focus sweat beads
  () => `<g fill="#9fd8f0" stroke="${S}" stroke-width="1.8"><path d="M162 100 C158 108 158 113 162 116 C166 113 166 108 162 100 Z"/><path d="M84 142 C81 148 81 152 84 154 C87 152 87 148 84 142 Z"/></g>`,
  // blush
  () => `<ellipse cx="82" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.55"/><ellipse cx="158" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.55"/>`,
];

// ACCESSORY — dojo props. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // breaking board — snapped in a V with splinters flying
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><g transform="translate(46 212)"><rect x="-36" y="-8" width="34" height="15" rx="2" fill="#d3a463" transform="rotate(-14)"/><rect x="2" y="-8" width="34" height="15" rx="2" fill="#c8964f" transform="rotate(14)"/></g></g><path d="M42 196 l-4 -9 M47 195 l1 -10 M53 197 l5 -8" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // kick swoosh arcs
  () => `<g fill="none" stroke-linecap="round"><path d="M192 82 C222 112 224 158 194 188" stroke="#8fa3b8" stroke-width="8" opacity="0.75"/><path d="M192 82 C222 112 224 158 194 188" stroke="#e6edf3" stroke-width="3.5" opacity="0.9"/><path d="M180 98 C202 122 203 152 183 174" stroke="#8fa3b8" stroke-width="4" opacity="0.6"/></g>`,
  // bonsai in a pot
  () => `<g stroke="${S}" stroke-linejoin="round"><path d="M176 226 h44 l-6 14 h-32 Z" fill="#8a5a3a" stroke-width="3"/><path d="M198 226 C198 214 192 210 186 204 M198 220 C202 212 208 210 212 206" fill="none" stroke-width="3.5"/><g fill="#4e8a4e" stroke-width="3"><ellipse cx="184" cy="200" rx="13" ry="9"/><ellipse cx="212" cy="202" rx="11" ry="8"/><ellipse cx="198" cy="189" rx="12" ry="9"/></g></g>`,
  // tournament trophy
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M182 190 h32 C214 208 208 218 198 218 C188 218 182 208 182 190 Z" fill="#e8b23a"/><path d="M182 194 C172 194 170 206 180 208 M214 194 C224 194 226 206 216 208" fill="none"/><rect x="193" y="218" width="10" height="8" fill="#e8b23a"/><rect x="186" y="226" width="24" height="8" rx="2" fill="#8a5a3a"/><path d="M198 196 l2.4 5 5.6 0.6 -4.2 3.7 1.2 5.7 -5 -3 -5 3 1.2 -5.7 -4.2 -3.7 5.6 -0.6 Z" fill="#fdf6e0" stroke="none"/></g>`,
  // cherry-blossom petals drifting
  () => `<g fill="#f7b6c8" stroke="#d98aa5" stroke-width="1.6">${[[34, 38, 20], [64, 20, -30], [206, 30, 40], [224, 112, 10], [30, 142, -20], [206, 196, 25], [120, 16, 55]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="4.2" ry="7.5" transform="rotate(${a} ${x} ${y})"/>`).join('')}</g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, beltColor: BELTC, gi: GI, hair: HAIR, headband: HEADBAND, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, marks: MARKS, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const beltc = p('beltColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    ears(skin),
    head(skin),
    p('gi')(beltc, skin),
    p('marks')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('hair')(hairc),
    p('headband')(),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
