/*!
 * "caveman" — seed-composed 2D avatar style. Rugged prehistoric folk with wild
 * unkempt hair, heavy brow ridges, bushy beards, bone/tusk hair-charms and a
 * fur pelt over the shoulders. Authored on the shared template
 * (viewBox 0 0 240 240, face at cx=120) so every combination fits.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('caveman');
const S = '#111';
const W = 4;

// Weathered complexions, tan through deep brown.
const SKIN = ['#e6b98a', '#d99a63', '#cd853f', '#c68642', '#b5793f', '#a56a3a', '#8d5524', '#7a4a2b', '#6b4226', '#5c3a21'];
// Wild hair: black, dark brown, brown, auburn, dark grey.
const HAIRC = ['#2b2b2b', '#3a2a20', '#4a3222', '#5c3a21', '#7a4a24', '#8a4b2a', '#5a5550', '#6e6a63'];
// Earthy backgrounds: ochre, cave brown, stone grey, moss green, sunset clay.
const BG = ['#c9a24a', '#d9b25a', '#7a5a3e', '#6b503a', '#5a4632', '#8a8577', '#9c968a', '#7d7a72', '#6f7a45', '#818a52', '#c47a52', '#b5623e', '#9c5a3a'];
// Fur / pelt colors for the shoulder collar.
const FURC = ['#6b4a2f', '#8a5a34', '#b98f5e', '#4a3423', '#8a8175', '#c9ad82'];

// Beards read as natural hair; vibrant tones would fall back, but all hair here
// is already natural, so this is mostly a safety net matching sibling styles.
const NATURAL = ['#2b2b2b', '#3a2a20', '#4a3222', '#5c3a21', '#7a4a24', '#8a4b2a', '#5a5550', '#6e6a63'];
const beardColor = (c) => NATURAL.includes(c) ? c : '#3a2a20';

const BONE = '#efe6d0';
const TUSK = '#f0e8d2';

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M104 188 L102 218 Q120 228 138 218 L136 188 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (skin) =>
  `<path d="M28 240 C32 214 58 206 120 206 C182 206 208 214 212 240 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Wild, unkempt hair. Crown at y26..120, sides frame the face.
const HAIR = [
  // messy spikes
  (c) => `<path d="M50 120 L58 78 L74 104 L86 66 L102 100 L114 60 L128 100 L140 62 L156 102 L170 72 L184 106 L190 120 C190 84 160 44 120 44 C80 44 50 84 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // matted lumpy mop
  (c) => `<path d="M46 122 C42 74 80 40 120 40 C160 40 198 74 194 122 C190 104 178 96 168 100 C170 84 150 78 140 86 C138 72 118 70 108 82 C100 72 82 78 80 92 C66 90 52 102 46 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // wild mane with two side locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M40 140 C30 88 74 38 120 38 C166 38 210 88 200 140 C196 110 180 96 166 100 C168 74 72 74 74 100 C60 96 44 110 40 140 Z"/><path d="M42 120 C34 150 36 178 46 196 L64 150 Z"/><path d="M198 120 C206 150 204 178 194 196 L176 150 Z"/></g>`,
  // messy topknot with a spiky tuft
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M96 40 L108 20 L116 40 L124 18 L132 40 L140 24 Z"/><circle cx="120" cy="40" r="14"/><path d="M54 118 C54 76 84 48 120 48 C156 48 186 76 186 118 C186 100 172 90 150 92 C150 76 90 76 90 92 C68 90 54 100 54 118 Z"/></g>`,
  // mohawk of mess (spiky centre, small side bits)
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M104 118 L100 40 L112 66 L120 26 L128 66 L140 40 L136 118 Z"/><path d="M60 116 C60 104 68 96 78 96 L80 112 Z"/><path d="M180 116 C180 104 172 96 162 96 L160 112 Z"/></g>`,
  // long shaggy side curtains
  (c) => `<path d="M48 118 C48 68 82 42 120 42 C158 42 192 68 192 118 C192 96 174 84 152 88 C152 68 88 68 88 88 C66 84 48 96 48 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M50 108 C40 156 44 186 54 206 L74 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M190 108 C200 156 196 186 186 206 L166 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // tangled frizz cloud
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="66" cy="86" r="26"/><circle cx="100" cy="64" r="28"/><circle cx="140" cy="64" r="28"/><circle cx="174" cy="86" r="26"/><circle cx="58" cy="116" r="20"/><circle cx="182" cy="116" r="20"/><path d="M54 116 C54 80 84 54 120 54 C156 54 186 80 186 116 Z"/></g>`,
  // rough short crop with jagged fringe
  (c) => `<path d="M56 116 C56 74 86 48 120 48 C154 48 184 74 184 116 C182 106 176 98 168 98 L164 90 L156 98 L150 90 L142 98 L134 90 L126 98 L120 90 L114 98 L106 90 L98 98 L90 90 L84 98 L76 98 C68 98 58 106 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // parted matted (centre widow's peak)
  (c) => `<path d="M50 120 C50 70 82 42 120 42 C158 42 190 70 190 120 C186 98 172 88 152 90 C150 74 132 68 120 84 C108 68 90 74 88 90 C68 88 54 98 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // low messy back bun
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="120" cy="34" r="16"/><path d="M54 116 C54 74 84 48 120 48 C156 48 186 74 186 116 C186 98 172 90 150 92 C150 76 90 76 90 92 C68 90 54 100 54 116 Z"/></g>`,
];

// Heavy shaggy brow ridge, coloured to match the hair.
const BROWS = [
  // heavy straight bar
  (b) => `<path d="M82 106 h28" stroke="${b}" stroke-width="8" stroke-linecap="round"/><path d="M130 106 h28" stroke="${b}" stroke-width="8" stroke-linecap="round"/>`,
  // heavy angled / angry
  (b) => `<path d="M82 102 l28 8" stroke="${b}" stroke-width="8" stroke-linecap="round"/><path d="M158 102 l-28 8" stroke="${b}" stroke-width="8" stroke-linecap="round"/>`,
  // bushy arched
  (b) => `<path d="M82 108 q14 -10 28 -2" fill="none" stroke="${b}" stroke-width="8" stroke-linecap="round"/><path d="M130 106 q14 -8 28 2" fill="none" stroke="${b}" stroke-width="8" stroke-linecap="round"/>`,
  // connected unibrow (the classic)
  (b) => `<path d="M80 104 Q120 96 160 104 Q150 114 120 112 Q90 114 80 104 Z" fill="${b}" stroke="${S}" stroke-width="2"/>`,
  // one raised
  (b) => `<path d="M82 108 h28" stroke="${b}" stroke-width="8" stroke-linecap="round"/><path d="M130 100 q14 -6 28 0" fill="none" stroke="${b}" stroke-width="8" stroke-linecap="round"/>`,
  // thick shaggy filled tufts
  (b) => `<path d="M80 110 L92 100 L102 108 L112 102 L112 112 Z" fill="${b}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M160 110 L148 100 L138 108 L128 102 L128 112 Z" fill="${b}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // low heavy set
  (b) => `<path d="M82 110 q14 -4 28 0" fill="none" stroke="${b}" stroke-width="9" stroke-linecap="round"/><path d="M130 110 q14 -4 28 0" fill="none" stroke="${b}" stroke-width="9" stroke-linecap="round"/>`,
];

const EYES = [
  // wide round
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  // squinting
  () => `<path d="M88 128 q10 -5 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="126" r="3.5" fill="${S}"/><path d="M132 128 q10 -5 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="3.5" fill="${S}"/>`,
  // deep-set with heavy lids
  () => `<path d="M86 120 q12 -3 24 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="98" cy="128" r="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="129" r="4" fill="${S}"/><path d="M130 120 q12 -3 24 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="142" cy="128" r="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="129" r="4" fill="${S}"/>`,
  // small beady
  () => `<circle cx="98" cy="126" r="4" fill="${S}"/><circle cx="142" cy="126" r="4" fill="${S}"/>`,
  // side glance
  () => `<ellipse cx="98" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="126" r="4.5" fill="${S}"/>`,
  // angry glare
  () => `<path d="M86 120 L110 128 Q99 131 88 130 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="127" r="4" fill="${S}"/><path d="M154 120 L130 128 Q141 131 152 130 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="140" cy="127" r="4" fill="${S}"/>`,
  // wide oval, surprised
  () => `<ellipse cx="98" cy="126" rx="10" ry="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="5" fill="${S}"/><ellipse cx="142" cy="126" rx="10" ry="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="5" fill="${S}"/>`,
  // tired half-lids
  () => `<path d="M88 124 q10 6 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="128" r="3.5" fill="${S}"/><path d="M132 124 q10 6 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="128" r="3.5" fill="${S}"/>`,
];

// Broad, flat noses.
const NOSE = [
  // broad nostrils with a bridge
  () => `<path d="M110 142 q10 8 20 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><ellipse cx="112" cy="140" rx="2.5" ry="2" fill="${S}"/><ellipse cx="128" cy="140" rx="2.5" ry="2" fill="${S}"/>`,
  // wide flared
  () => `<path d="M108 132 q-4 12 4 16 q8 4 16 0 q8 -4 4 -16" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // big bulbous
  () => `<ellipse cx="120" cy="142" rx="12" ry="9" fill="#00000018"/><circle cx="114" cy="143" r="2.2" fill="${S}"/><circle cx="126" cy="143" r="2.2" fill="${S}"/>`,
  // flat wide with a shadow crease
  () => `<path d="M106 144 q14 6 28 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M112 138 q8 4 16 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // simple wide hook
  () => `<path d="M114 132 q-6 12 -2 16 q6 3 16 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // heavy hooked
  () => `<path d="M118 130 q10 10 6 18 q-3 5 -10 3" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // two nostril arcs
  () => `<path d="M110 140 q3 5 8 4" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M130 140 q-3 5 -8 4" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

const MOUTH = [
  // grunt, open
  () => `<ellipse cx="120" cy="168" rx="12" ry="9" fill="#5a2a28" stroke="${S}" stroke-width="4"/>`,
  // snaggle-tooth grin
  () => `<path d="M102 164 Q120 160 138 164 Q132 178 120 178 Q108 178 102 164 Z" fill="#5a2a28" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M110 164 l3 8 l4 -8 Z" fill="#fff"/>`,
  // big toothy grin
  () => `<path d="M100 162 Q120 158 140 162 Q134 182 120 182 Q106 182 100 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M112 160 v20 M126 160 v20" stroke="${S}" stroke-width="2"/>`,
  // flat line
  () => `<path d="M104 168 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="122" cy="174" rx="7" ry="8" fill="#e5738a" stroke="${S}" stroke-width="3"/>`,
  // open shout
  () => `<path d="M102 160 Q120 156 138 160 Q140 184 120 188 Q100 184 102 160 Z" fill="#5a2a28" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 Q120 160 136 162 L134 168 Q120 166 106 168 Z" fill="#fff"/>`,
  // grimace / frown
  () => `<path d="M104 174 q16 -12 32 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // gap-tooth grin
  () => `<path d="M102 162 Q120 158 138 162 Q132 180 120 180 Q108 180 102 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><rect x="116" y="162" width="8" height="18" fill="${S}"/>`,
];

const BEARD = [
  () => '',
  () => '',
  // stubble
  () => `<path d="M70 150 C78 196 96 208 120 208 C144 208 162 196 170 150 C170 176 150 192 120 192 C90 192 70 176 70 150 Z" fill="#00000022"/>`,
  // full bushy
  (c) => `<path d="M64 146 C72 200 96 214 120 214 C144 214 168 200 176 146 C176 178 168 188 150 192 C150 176 90 176 90 192 C72 188 64 178 64 146 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // wild unkempt, jagged
  (c) => `<path d="M62 144 C66 190 78 206 88 214 L96 198 L104 216 L112 200 L120 218 L128 200 L136 216 L144 198 L152 214 C162 206 174 190 178 144 C178 176 168 186 150 190 C150 174 90 174 90 190 C72 186 62 176 62 144 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // thick moustache
  (c) => `<path d="M120 158 C106 148 92 150 86 162 C96 168 108 164 120 160 C132 164 144 168 154 162 C148 150 134 148 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // long shaggy
  (c) => `<path d="M66 146 C70 202 88 220 120 224 C152 220 170 202 174 146 C174 178 164 188 150 192 C150 176 90 176 90 192 C76 188 66 178 66 146 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M104 210 q16 8 32 0" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
  // mutton chops / cheek fur
  (c) => `<path d="M64 148 C66 186 82 200 96 196 C92 176 92 162 98 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M176 148 C174 186 158 200 144 196 C148 176 148 162 142 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // short scruff
  (c) => `<path d="M72 152 C80 190 98 202 120 202 C142 202 160 190 168 152 C166 172 150 184 120 184 C90 184 74 172 72 152 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// In-hair charms and headbands (drawn over the hair).
const HAIRITEM = [
  () => '',
  () => '',
  // bone stuck in the hair
  () => `<g transform="rotate(-24 74 70)"><rect x="66" y="59" width="26" height="8" rx="4" fill="${BONE}" stroke="${S}" stroke-width="2"/><circle cx="66" cy="60" r="4" fill="${BONE}" stroke="${S}" stroke-width="2"/><circle cx="66" cy="66" r="4" fill="${BONE}" stroke="${S}" stroke-width="2"/><circle cx="92" cy="60" r="4" fill="${BONE}" stroke="${S}" stroke-width="2"/><circle cx="92" cy="66" r="4" fill="${BONE}" stroke="${S}" stroke-width="2"/></g>`,
  // curved tusk
  () => `<path d="M160 66 q18 4 22 26 q-14 -6 -22 -26 Z" fill="${TUSK}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // leaf
  () => `<g transform="rotate(20 78 66)"><path d="M78 50 Q92 60 78 82 Q64 60 78 50 Z" fill="#5f8a3a" stroke="${S}" stroke-width="2.5"/><path d="M78 54 v24" stroke="${S}" stroke-width="1.5"/></g>`,
  // little stick / twig
  () => `<path d="M64 58 L96 84 M74 62 L80 54 M84 70 L92 66" stroke="#6b4a2f" stroke-width="4" stroke-linecap="round"/>`,
  // leather headband
  () => `<path d="M52 96 Q120 82 188 96 L188 106 Q120 92 52 106 Z" fill="#6b4a2f" stroke="${S}" stroke-width="3"/><path d="M52 101 Q120 88 188 101" fill="none" stroke="#3a2a20" stroke-width="1.5"/>`,
  // fur headband
  () => `<path d="M50 98 Q120 84 190 98 L190 108 Q120 96 50 108 Z" fill="#8a8175" stroke="${S}" stroke-width="3"/><g stroke="#5a5550" stroke-width="1.5"><path d="M70 99 v5 M90 97 v5 M120 96 v5 M150 97 v5 M170 99 v5"/></g>`,
  // small skull charm hanging by the ear
  () => `<g transform="translate(58 152)"><circle cx="0" cy="0" r="8" fill="#e8e2d0" stroke="${S}" stroke-width="2"/><circle cx="-3" cy="-1" r="1.6" fill="${S}"/><circle cx="3" cy="-1" r="1.6" fill="${S}"/><path d="M-3 5 h6" stroke="${S}" stroke-width="1.5"/></g>`,
];

// Face paint, dirt, scars.
const MARKS = [
  () => '',
  () => '',
  // ochre war-paint stripes
  () => `<g stroke="#c47a2f" stroke-width="5" stroke-linecap="round" opacity="0.85"><path d="M80 136 l-5 18 M90 138 l-5 18 M160 136 l5 18 M150 138 l5 18"/></g>`,
  // white war-paint bars
  () => `<g stroke="#f0efe6" stroke-width="4" stroke-linecap="round"><path d="M76 140 l16 -3 M76 148 l16 -3 M148 137 l16 3 M148 145 l16 3"/></g>`,
  // red slash across the nose
  () => `<path d="M96 138 q24 -6 48 0" fill="none" stroke="#b5342a" stroke-width="6" stroke-linecap="round" opacity="0.8"/>`,
  // dirt smudges
  () => `<g fill="#4a3a2a" opacity="0.28"><ellipse cx="86" cy="150" rx="12" ry="7"/><ellipse cx="150" cy="152" rx="10" ry="6"/><ellipse cx="120" cy="112" rx="8" ry="5"/></g>`,
  // small scar on the cheek
  () => `<path d="M150 112 L154 138" stroke="#a2673f" stroke-width="3" stroke-linecap="round"/><path d="M148 120 l8 2 M148 130 l8 2" stroke="#a2673f" stroke-width="2"/>`,
];

// Tooth / bone necklace across the upper chest (hidden behind a big beard).
const NECKLACE = [
  () => '',
  () => '',
  // tooth necklace
  () => `<path d="M92 210 Q120 224 148 210" fill="none" stroke="#d8c9a8" stroke-width="2.5"/><g fill="${BONE}" stroke="${S}" stroke-width="1.5"><path d="M100 214 l3 9 l3 -9 Z"/><path d="M110 217 l3 10 l3 -10 Z"/><path d="M120 218 l3 11 l3 -11 Z"/><path d="M130 217 l3 10 l3 -10 Z"/><path d="M140 214 l3 9 l3 -9 Z"/></g>`,
  // bone & bead necklace
  () => `<path d="M92 210 Q120 224 148 210" fill="none" stroke="#6b4a2f" stroke-width="3"/><g fill="${BONE}" stroke="${S}" stroke-width="1.5"><circle cx="104" cy="216" r="3"/><circle cx="116" cy="220" r="3"/><rect x="118" y="219" width="14" height="6" rx="3"/><circle cx="140" cy="216" r="3"/></g>`,
];

// Fur pelt over the shoulders (bumpy top edge reads as fur).
const furShape = (c) =>
  `<path d="M22 240 C20 216 34 206 50 210 C58 198 76 202 84 212 C96 200 112 206 120 212 C128 206 144 200 156 212 C164 202 182 198 190 210 C206 206 220 216 218 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

const COLLAR = [
  () => '',
  // simple fur with faint tufts
  (c) => furShape(c) + `<g stroke="${S}" stroke-width="1.5" opacity="0.3" fill="none"><path d="M60 216 q4 -6 8 0 M96 218 q4 -6 8 0 M140 218 q4 -6 8 0 M176 216 q4 -6 8 0"/></g>`,
  // thick heavy fur
  (c) => `<path d="M18 240 C16 212 32 200 50 206 C56 190 78 196 86 210 C98 198 142 198 154 210 C162 196 184 190 190 206 C208 200 224 212 222 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // spotted pelt
  (c) => furShape(c) + `<g fill="#3a2a20" opacity="0.5"><circle cx="60" cy="224" r="5"/><circle cx="88" cy="230" r="4"/><circle cx="120" cy="230" r="4"/><circle cx="150" cy="228" r="5"/><circle cx="180" cy="224" r="4"/></g>`,
  // ragged jagged pelt
  (c) => `<path d="M22 240 L26 214 L38 224 L48 208 L60 222 L74 210 L86 224 L100 210 L120 222 L140 210 L154 224 L166 210 L180 222 L192 208 L202 224 L214 214 L218 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // fur with a leather strap
  (c) => furShape(c) + `<path d="M60 208 L176 236" stroke="#4a3423" stroke-width="8" stroke-linecap="round"/>`,
];

const CATS = {
  bg: BG, skin: SKIN, hairColor: HAIRC, collarColor: FURC,
  marks: MARKS, collar: COLLAR, necklace: NECKLACE, beard: BEARD,
  brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH,
  hair: HAIR, hairItem: HAIRITEM,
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
  const furc = p('collarColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const browc = beardColor(hairc);
  // back-to-front: body, head, face-marks, pelt, then features, hair and charms.
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    shoulders(skin),
    neck(skin),
    head(skin),
    ears(skin),
    p('marks')(),
    p('collar')(furc),
    p('necklace')(),
    p('beard')(beardColor(hairc)),
    p('brows')(browc),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('hair')(hairc),
    p('hairItem')(),
  ];
  return svgDoc(options.size, layers);
}
