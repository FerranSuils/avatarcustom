/*!
 * "teacher" — seed-composed 2D avatar style. School teachers: a big GLASSES
 * wardrobe (round, cat-eye, rectangular, half-moon readers on a chain…), a
 * pointer / ruler / pencil-behind-the-ear, mature varied hairstyles (bun with
 * a pencil stuck in it, combover…), cardigans, bow blouses, sweater-vests and
 * blazers, apples and coffee — plus a full avataaars-grade expression set
 * (vomit included — grading week is rough). Authored on the shared template
 * (viewBox 0 0 240 240, face at cx=120) so every combination fits.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('teacher');
const S = '#2e2a24';
const W = 4;

// Diverse complexions.
const SKIN = ['#ffe0bd', '#ffd0a8', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21'];
// Mature natural hair tones, greys included.
const HAIRC = ['#2b2b2b', '#3a2a20', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#c9a24a', '#8a8f98', '#b0b0b0', '#e8e8e8'];
// Schoolroom backgrounds: chalkboard green, notebook cream, apple red, denim, mustard…
const BG = ['#3f6b5a', '#f6efd8', '#d96a5f', '#5b7ea8', '#d9a441', '#e8e3d3', '#cfd8c4', '#f0e4c8', '#b8c6d8', '#e8d8e0', '#f3ead9', '#88a89a', '#e6c9b8'];
// Cardigan / vest / blazer colors.
const OUTFIT = ['#8c3b4a', '#c78f2d', '#3e6b4f', '#35507c', '#b85c38', '#6d4a72'];
// Bow / tie / pocket-square accents.
const ACCENT = ['#a63d40', '#3e5c76', '#d9a441', '#54633f', '#7a4a7d', '#2f6f6a'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M105 192 h30 v24 h-30 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (col) =>
  `<path d="M26 240 C28 214 56 205 96 204 L112 220 Q120 224 128 220 L144 204 C184 205 212 214 214 240 Z" fill="${col}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

// A tiny heart at (cx, cy) — for heart-eyes.
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 8} C${cx - 13} ${cy - 1} ${cx - 7} ${cy - 13} ${cx} ${cy - 5} C${cx + 7} ${cy - 13} ${cx + 13} ${cy - 1} ${cx} ${cy + 8} Z" fill="#e35d6a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;
// Shared low crown used by several hairstyles.
const crown = (c) =>
  `<path d="M58 116 C58 74 86 46 120 46 C154 46 182 74 182 116 C182 98 168 86 150 88 C150 72 90 72 90 88 C72 86 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;

// Outfits. `o` = outfit color, `a` = accent color.
const COLLAR = [
  // cardigan over a shirt, buttons down the placket
  (o) =>
    shoulders(o) +
    `<path d="M108 204 L120 222 L132 204 Z" fill="#f6f8f9" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M96 205 L118 226 L112 240 L92 240 C90 226 92 212 96 205 Z" fill="${o}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M144 205 L122 226 L128 240 L148 240 C150 226 148 212 144 205 Z" fill="${o}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<circle cx="116" cy="232" r="2.2" fill="${S}"/><circle cx="124" cy="232" r="2.2" fill="${S}"/>`,
  // blouse with a big pussy-bow
  (o, a) =>
    shoulders(o) +
    `<path d="M120 208 C110 198 94 199 90 209 C95 218 110 216 120 210 C130 216 145 218 150 209 C146 199 130 198 120 208 Z" fill="${a}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M112 214 L106 234 L114 232 Z" fill="${a}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M128 214 L134 234 L126 232 Z" fill="${a}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<circle cx="120" cy="209" r="5" fill="${a}" stroke="${S}" stroke-width="2.5"/>`,
  // sweater-vest and tie over a shirt
  (o, a) =>
    shoulders('#f6f8f9') +
    `<path d="M40 240 C46 214 66 206 96 205 L120 234 L144 205 C174 206 194 214 200 240 Z" fill="${o}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M96 205 L120 234 L144 205" fill="none" stroke="#00000033" stroke-width="5"/>` +
    `<path d="M114 204 h12 l-3 8 h-6 Z" fill="${a}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M120 212 l-6 6 l6 22 l6 -22 Z" fill="${a}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // blazer with lapels and a pocket square
  (o, a) =>
    shoulders(o) +
    `<path d="M110 205 L120 220 L130 205 Z" fill="#f6f8f9" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M96 205 L120 230 L104 240 L90 240 C88 224 91 212 96 205 Z" fill="${o}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M144 205 L120 230 L136 240 L150 240 C152 224 149 212 144 205 Z" fill="${o}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<rect x="152" y="222" width="14" height="10" rx="1.5" fill="${a}" stroke="${S}" stroke-width="2"/>`,
  // cozy turtleneck
  (o) =>
    shoulders(o) +
    `<rect x="101" y="190" width="38" height="18" rx="8" fill="${o}" stroke="${S}" stroke-width="3"/>` +
    `<path d="M106 196 v8 M113 194 v12 M120 193 v13 M127 194 v12 M134 196 v8" stroke="#00000026" stroke-width="2.5"/>`,
];

// Mature hairstyles — the teacher wears no hat, so hair always shows.
const HAIR = [
  // bun with a pencil stuck in it (the signature move)
  (c) =>
    `<circle cx="120" cy="30" r="14" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<g transform="translate(120 30) rotate(-24)"><rect x="-30" y="-3.5" width="56" height="7" rx="3" fill="#f0b429" stroke="${S}" stroke-width="2.5"/><path d="M26 -3.5 L36 0 L26 3.5 Z" fill="#e8cfa0" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M33 -1 L36 0 L33 1 Z" fill="${S}"/><rect x="-35" y="-3.5" width="5" height="7" rx="1.5" fill="#e58f8f" stroke="${S}" stroke-width="1.8"/></g>` +
    crown(c),
  // sleek side part
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // classic short waves
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // chin-length bob
  (c) => `<path d="M50 120 C50 68 84 42 120 42 C156 42 190 68 190 120 C190 150 184 168 178 180 L166 176 C172 150 170 108 150 92 C120 84 100 86 90 92 C70 108 68 150 74 176 L62 180 C56 168 50 150 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // balding with a hopeful combover
  (c) =>
    `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M50 128 C50 110 58 99 70 96 L80 96 C86 108 86 124 82 138 C68 143 56 140 50 128 Z"/><path d="M190 128 C190 110 182 99 170 96 L160 96 C154 108 154 124 158 138 C172 143 184 140 190 128 Z"/></g>` +
    `<g fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"><path d="M78 76 C98 60 140 58 162 72"/><path d="M80 88 C102 72 140 70 160 82"/></g>`,
  // low side chignon
  (c) => crown(c) + `<circle cx="174" cy="82" r="12" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M168 78 q7 -5 12 1 M170 86 q6 3 10 -2" fill="none" stroke="${S}" stroke-width="1.5" opacity="0.35"/>`,
  // long straight with a center part
  (c) => `<path d="M50 200 C46 100 52 60 120 48 C188 60 194 100 190 200 L170 200 C180 120 178 100 160 94 C160 80 80 80 80 94 C62 100 60 120 70 200 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 50 V64" stroke="${S}" stroke-width="2" opacity="0.35"/>`,
  // soft cloud curls
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  // rounded afro
  (c) => `<circle cx="120" cy="70" r="60" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M60 120 C60 120 60 96 74 88 C110 84 130 84 166 88 C180 96 180 120 180 120 Z" fill="${c}"/>`,
  // low ponytail
  (c) => `<path d="M50 120 C50 70 84 44 120 44 C156 44 190 70 190 120 C190 96 172 84 150 88 C150 70 90 70 90 88 C68 84 50 96 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M186 112 C204 122 204 152 190 172 L176 152 C186 140 184 124 176 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

const BROWS = [
  // soft
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // flat
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // stern angled
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised, surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // skeptical (one raised, one flat)
  () => `<path d="M86 98 q12 -8 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// Full expression set. cy≈126, left cx≈98, right cx≈142.
const EYES = [
  // attentive round with highlight
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="4.6" fill="${S}"/><circle cx="96" cy="123" r="1.8" fill="#fff"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="127" r="4.6" fill="${S}"/><circle cx="140" cy="123" r="1.8" fill="#fff"/>`,
  // heart eyes (best class ever)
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
  // side-glance (watching the back row)
  () => `<ellipse cx="98" cy="126" rx="11" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="105" cy="127" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="149" cy="127" r="4.5" fill="${S}"/>`,
  // stern over-the-glasses stare
  () => `<path d="M86 120 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="127" r="4.5" fill="${S}"/><path d="M130 120 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="127" r="4.5" fill="${S}"/>`,
];

// The signature glasses wardrobe.
const GLASSES = [
  () => '',
  () => '',
  // round wire
  () => `<g fill="none" stroke="${S}" stroke-width="4"><circle cx="98" cy="126" r="16"/><circle cx="142" cy="126" r="16"/><path d="M114 126 h12"/><path d="M82 122 l-14 -4"/><path d="M158 122 l14 -4"/></g>`,
  // rectangular
  () => `<g fill="none" stroke="${S}" stroke-width="4"><rect x="80" y="113" width="34" height="26" rx="5"/><rect x="126" y="113" width="34" height="26" rx="5"/><path d="M114 126 h12"/><path d="M80 121 l-14 -3"/><path d="M160 121 l14 -3"/></g>`,
  // cat-eye with upswept corners
  () => `<g fill="none" stroke="#8c3b4a" stroke-width="4"><path d="M82 117 Q98 111 112 118 Q112 133 98 136 Q86 134 82 124 Z"/><path d="M158 117 Q142 111 128 118 Q128 133 142 136 Q154 134 158 124 Z"/><path d="M112 124 h16"/><path d="M84 119 l-15 -6"/><path d="M156 119 l15 -6"/></g><path d="M80 116 l-6 -7 M160 116 l6 -7" stroke="#8c3b4a" stroke-width="4" stroke-linecap="round"/>`,
  // half-moon readers low on the nose, on a chain
  () => `<g fill="none" stroke="${S}" stroke-width="3.5"><path d="M84 133 a14 11 0 0 0 28 0"/><path d="M128 133 a14 11 0 0 0 28 0"/><path d="M84 133 h28 M128 133 h28"/><path d="M112 133 h16"/><path d="M84 133 l-15 -5"/><path d="M156 133 l15 -5"/></g><g fill="none" stroke="#c9a24b" stroke-width="2"><path d="M69 128 C60 140 58 152 62 162"/><path d="M171 128 C180 140 182 152 178 162"/></g>`,
  // thick bold square frames
  () => `<g fill="none" stroke="${S}" stroke-width="5.5"><rect x="79" y="111" width="36" height="28" rx="6"/><rect x="125" y="111" width="36" height="28" rx="6"/></g><path d="M115 124 h10 M79 120 l-14 -4 M161 120 l14 -4" stroke="${S}" stroke-width="4"/>`,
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
  // vomit (grading week)
  () => `<path d="M104 158 Q120 152 136 158 Q138 172 120 176 Q102 172 104 158 Z" fill="#8c3a3a" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M106 166 C102 180 104 192 110 200 Q120 206 130 200 C136 192 138 180 134 166 Q120 174 106 166 Z" fill="#a8dd77" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="105" cy="203" r="3" fill="#a8dd77" stroke="${S}" stroke-width="2"/><circle cx="134" cy="204" r="2.5" fill="#a8dd77" stroke="${S}" stroke-width="2"/><path d="M113 178 q3 3 6 0 M121 188 q3 3 6 0" fill="none" stroke="#79b34f" stroke-width="2" stroke-linecap="round"/>`,
  // eating / chewing (lunch-break cheek)
  (sk) => `<circle cx="143" cy="163" r="12" fill="${sk}" stroke="${S}" stroke-width="3.5"/><path d="M98 168 q6 5 12 0 q6 5 12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="103" cy="181" r="1.6" fill="${S}"/><circle cx="111" cy="186" r="1.6" fill="${S}"/>`,
  // disbelief wavy
  () => `<path d="M101 168 q6 -7 13 0 q6 7 13 0 q6 -7 12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // whistle (gym class!)
  () => `<ellipse cx="114" cy="166" rx="6" ry="5" fill="#9c3f3f" stroke="${S}" stroke-width="3"/><g transform="translate(116 163) rotate(10)"><rect x="0" y="-4" width="20" height="8" rx="2.5" fill="#cdd6db" stroke="${S}" stroke-width="2.5"/><circle cx="25" cy="8" r="10" fill="#cdd6db" stroke="${S}" stroke-width="3"/><circle cx="25" cy="8" r="2.5" fill="${S}"/></g><path d="M104 158 q-4 -4 -3 -8 M104 174 q-4 4 -3 8" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round" opacity="0.5"/>`,
  // mid-lecture talking
  () => `<path d="M106 161 Q120 157 134 161 Q133 179 120 181 Q107 179 106 161 Z" fill="#a03a44" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M107 162 Q120 159 133 162 L132 167 Q120 164 108 167 Z" fill="#fff"/>`,
];

// Pointer, ruler, pencil-behind-the-ear, chalk.
const HANDHELD = [
  () => '',
  () => '',
  // wooden pointer leaning by the shoulder
  () => `<path d="M198 236 L222 124" stroke="#8a5a30" stroke-width="7" stroke-linecap="round"/><path d="M198 236 L222 124" stroke="#c89a5b" stroke-width="3.5" stroke-linecap="round"/><circle cx="222" cy="122" r="5" fill="#3a3f47" stroke="${S}" stroke-width="2"/>`,
  // wooden ruler
  () => `<g transform="translate(36 192) rotate(-8)"><rect x="-9" y="-50" width="18" height="100" rx="2" fill="#d9b06a" stroke="${S}" stroke-width="3"/><path d="M-9 -38 h7 M-9 -26 h5 M-9 -14 h7 M-9 -2 h5 M-9 10 h7 M-9 22 h5 M-9 34 h7" stroke="${S}" stroke-width="2"/></g>`,
  // pencil tucked behind the ear
  () => `<g transform="translate(180 100) rotate(-20)"><rect x="-3.5" y="0" width="7" height="34" rx="2" fill="#f0b429" stroke="${S}" stroke-width="2.5"/><path d="M-3.5 0 L0 -10 L3.5 0 Z" fill="#e8cfa0" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M-1.2 -6.6 L0 -10 L1.2 -6.6 Z" fill="${S}"/></g>`,
  // a piece of chalk, dust flying
  () => `<g transform="translate(192 206) rotate(-32)"><rect x="-15" y="-4.5" width="30" height="9" rx="3.5" fill="#f7f7f2" stroke="${S}" stroke-width="2.5"/></g><g fill="#ffffff" opacity="0.8"><circle cx="180" cy="222" r="2"/><circle cx="204" cy="196" r="1.8"/><circle cx="196" cy="214" r="1.5"/></g>`,
];

// Schoolroom extras: apple, coffee, chalk dust, open book, gold star.
const ACCESSORY = [
  () => '',
  () => '',
  () => '',
  // an apple for the teacher
  () => `<circle cx="202" cy="174" r="14" fill="#d9503f" stroke="${S}" stroke-width="3"/><path d="M202 162 q-1 -7 5 -11" fill="none" stroke="#6b4a34" stroke-width="3" stroke-linecap="round"/><path d="M207 151 q11 -3 12 6 q-9 4 -12 -6 Z" fill="#5fae63" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M195 168 q-2 5 1 9" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.5" stroke-linecap="round"/>`,
  // steaming coffee mug
  () => `<g transform="translate(42 216)"><rect x="-16" y="-12" width="32" height="28" rx="4" fill="#b0605a" stroke="${S}" stroke-width="3"/><path d="M16 -6 a9 9 0 0 1 0 15" fill="none" stroke="${S}" stroke-width="3"/><path d="M-16 -12 h32" stroke="${S}" stroke-width="3"/><g fill="none" stroke="#9aa4ac" stroke-width="2.5" stroke-linecap="round"><path d="M-6 -18 q3 -5 0 -10"/><path d="M4 -18 q3 -5 0 -10"/></g></g>`,
  // chalk dust on the cheek
  () => `<g fill="#ffffff" opacity="0.75"><ellipse cx="84" cy="150" rx="7" ry="4"/><ellipse cx="93" cy="157" rx="5" ry="3"/><circle cx="89" cy="143" r="2.5"/><circle cx="79" cy="158" r="2"/></g>`,
  // an open book
  () => `<g transform="translate(58 224) rotate(6)"><path d="M-24 -6 C-16 -13 -6 -13 0 -8 C6 -13 16 -13 24 -6 L24 12 C16 8 6 8 0 12 C-6 8 -16 8 -24 12 Z" fill="#f6f1e0" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M0 -8 V12" stroke="${S}" stroke-width="2"/><path d="M-18 -4 h12 M-18 1 h12 M6 -4 h12 M6 1 h12" stroke="#b0a890" stroke-width="1.6"/></g>`,
  // gold star sticker on the cheek
  () => `<g transform="translate(160 150)"><path d="M0 -9 L2.2 -3.1 L8.6 -2.8 L3.6 1.2 L5.3 7.3 L0 3.8 L-5.3 7.3 L-3.6 1.2 L-8.6 -2.8 L-2.2 -3.1 Z" fill="#f0c53a" stroke="${S}" stroke-width="2" stroke-linejoin="round"/></g>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="82" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.5"/><ellipse cx="158" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.5"/>`,
];

const CATS = {
  bg: BG,
  skin: SKIN,
  hairColor: HAIRC,
  outfitColor: OUTFIT,
  accentColor: ACCENT,
  collar: COLLAR,
  hair: HAIR,
  brows: BROWS,
  eyes: EYES,
  glasses: GLASSES,
  nose: NOSE,
  mouth: MOUTH,
  handheld: HANDHELD,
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
  const outfit = p('outfitColor');
  const accent = p('accentColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // Back to front: body, face, features, hair, glasses over the fringe, then
  // the pointer / pencil and desk props on top.
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    p('collar')(outfit, accent),
    ears(skin),
    head(skin),
    p('blush')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('hair')(hairc),
    p('glasses')(),
    p('handheld')(),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
