/*!
 * "miner" — seed-composed 2D avatar style. Mine workers in hard mining helmets
 * with front headlamps (on or off), coal smudges on the cheeks, work jackets
 * with reflective stripes or henleys and suspenders, plus pit props: a pickaxe
 * behind the shoulder, a lantern, gem/nugget sparkles by the cheek and a canary
 * buddy. All parts are authored on the shared template (viewBox 0 0 240 240,
 * face at cx=120) so every combination lines up. The helmet is a single wide
 * silhouette that fully covers the head dome and hides the crown hair — bare
 * heads show hair matted by the helmet. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('miner');
const S = '#1c1a17';
const W = 4;

// Diverse complexions, light to deep.
const SKIN = ['#ffdbb4', '#f8d3b0', '#f2c6a0', '#eab188', '#e8b98c', '#dca877', '#c68642', '#a9744f', '#8d5524', '#7a4a2b', '#5c3a21'];
// Natural hair/beard tones with a couple of greys.
const HAIRC = ['#2b2b2b', '#3a2a1a', '#4a3222', '#5c3a21', '#6f4e37', '#7a4a24', '#a85a2a', '#caa14a', '#8a8f98', '#b0b0b0'];
// Helmet shell colors: yellow, red, white, blue, orange, black.
const HELMC = ['#f2c230', '#e2574c', '#eef1f4', '#3a6ea8', '#e07b39', '#2f3338'];
// Backdrops: cave grey, coal dark, amber lamplight, copper, deep blue.
const BG = ['#6b7280', '#4a5058', '#33383d', '#23262b', '#e0a84a', '#f0b95a', '#b4713d', '#9a5b32', '#2b3a55', '#1f2a44', '#8a9199', '#54626e', '#3d4855'];

// Every miner hair tone is natural, so facial hair just inherits it; the
// guard keeps things safe if an off-palette color is ever added.
const NATURAL = HAIRC;
const beardColor = (c) => (NATURAL.includes(c) ? c : '#3a2a20');

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// A heart, used by the heart-eyes expression.
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 13} ${cy} ${cx - 9} ${cy - 13} ${cx} ${cy - 5} C${cx + 9} ${cy - 13} ${cx + 13} ${cy} ${cx} ${cy + 9} Z" fill="#e0426f" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// Mining helmet — a SINGLE wide silhouette: the dome hugs the head (base as
// wide as the head at the meet line) and the wrap-around brim tucks the head
// under. A boxy headlamp is mounted front and center. No skull-cap layer.
const helmetShell = (c, o = {}) => {
  const on = !!o.on;
  return (
    `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">` +
    `<path d="M38 104 Q120 88 202 104 Q198 115 172 111 Q120 100 68 111 Q42 115 38 104 Z" fill="${c}"/>` +
    `<path d="M56 102 C54 50 84 34 120 34 C156 34 186 50 184 102 C150 90 90 90 56 102 Z" fill="${c}"/>` +
    `</g>` +
    (o.ribs ? `<path d="M96 40 C92 60 92 80 96 94 M144 40 C148 60 148 80 144 94" stroke="${S}" stroke-width="2" opacity="0.25" fill="none"/>` : '') +
    (o.stripe ? `<path d="M58 96 Q120 85 182 96" stroke="#c9ccd1" stroke-width="7" fill="none"/><path d="M58 96 Q120 85 182 96" stroke="#eef4f8" stroke-width="2.5" fill="none"/>` : '') +
    (o.scuff ? `<g fill="#00000033"><ellipse cx="88" cy="60" rx="10" ry="5" transform="rotate(-18 88 60)"/><ellipse cx="152" cy="52" rx="8" ry="4" transform="rotate(12 152 52)"/></g>` : '') +
    (on ? `<circle cx="120" cy="65" r="15" fill="#ffe98a" opacity="0.45"/>` : '') +
    `<rect x="106" y="54" width="28" height="22" rx="5" fill="#3a3f45" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="120" cy="65" r="7.5" fill="${on ? '#ffe98a' : '#8f979e'}" stroke="${S}" stroke-width="2.5"/>` +
    (on
      ? `<g stroke="#ffd45e" stroke-width="3" stroke-linecap="round"><path d="M98 58 l-9 -4 M98 72 l-9 4 M142 58 l9 -4 M142 72 l9 4"/></g><circle cx="117" cy="62" r="2" fill="#fffbe0"/>`
      : '')
  );
};

// HELMET — takes the shell color (c). A couple of none show matted hair.
const HELMET = [
  () => '',
  () => '',
  // lamp on
  (c) => helmetShell(c, { on: true }),
  // lamp off
  (c) => helmetShell(c, { on: false }),
  // reflective stripe, lamp on
  (c) => helmetShell(c, { on: true, stripe: true }),
  // ribbed shell, lamp on
  (c) => helmetShell(c, { on: true, ribs: true }),
  // scuffed from the pit, lamp off
  (c) => helmetShell(c, { on: false, scuff: true }),
  // jauntily tilted, lamp on
  (c) => `<g transform="rotate(-5 120 90)">${helmetShell(c, { on: true })}</g>`,
];

// HAIR — matted by the helmet, shown only when bare-headed. Takes (c).
const HAIR = [
  () => '',
  // flattened crop with a press line
  (c) => `<path d="M56 112 C56 76 86 52 120 52 C154 52 184 76 184 112 C184 100 170 92 150 94 C150 84 90 84 90 94 C70 92 56 100 56 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M64 100 Q120 88 176 100" stroke="${S}" stroke-width="2.5" opacity="0.3" fill="none"/>`,
  // sweaty side-swept with drops
  (c) => `<path d="M54 116 C54 74 84 50 120 50 C158 50 186 74 186 114 C186 96 170 84 150 88 C150 70 116 68 106 78 C102 72 80 76 74 94 C62 98 54 106 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="92" cy="104" r="2.5" fill="#8fd8ea"/><circle cx="150" cy="100" r="2.5" fill="#8fd8ea"/>`,
  // matted curls sitting low
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="76" cy="88" r="13"/><circle cx="100" cy="76" r="15"/><circle cx="128" cy="74" r="15"/><circle cx="154" cy="84" r="13"/><path d="M58 112 C58 82 88 60 120 60 C152 60 182 82 182 112 C182 100 168 92 150 94 C150 84 90 84 90 94 C70 92 58 100 58 112 Z"/></g>`,
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.92"/>`,
  // helmet-ring dent
  (c) => `<path d="M54 114 C54 72 84 48 120 48 C156 48 186 72 186 114 C186 98 170 88 150 90 C150 76 90 76 90 90 C70 88 54 98 54 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M60 98 Q120 84 180 98" stroke="${S}" stroke-width="3" opacity="0.28" fill="none"/>`,
  // messy zigzag tufts
  (c) => `<path d="M52 118 L66 72 L84 100 L98 58 L118 96 L128 54 L146 98 L162 66 L178 104 L188 118 C188 78 158 42 120 42 C82 42 52 78 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// COLLAR — work jackets with reflective stripes, henleys, denim + suspenders.
const yoke = (col) =>
  `<path d="M26 240 C28 212 60 204 120 204 C180 204 212 212 214 240 Z" fill="${col}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const stripeBand = (a, b) =>
  `<path d="M32 226 C92 218 148 218 208 226" stroke="${a}" stroke-width="8" fill="none"/><path d="M32 226 C92 218 148 218 208 226" stroke="${b}" stroke-width="3" fill="none"/>`;
const henley = (col, btn) =>
  yoke(col) +
  `<path d="M100 204 Q120 214 140 204 L140 212 Q120 222 100 212 Z" fill="${col}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M112 214 h16 v22 h-16" fill="none" stroke="${S}" stroke-width="2" opacity="0.45"/>` +
  `<circle cx="120" cy="221" r="2.4" fill="${btn}" stroke="${S}" stroke-width="1.4"/><circle cx="120" cy="231" r="2.4" fill="${btn}" stroke="${S}" stroke-width="1.4"/>`;

const COLLAR = [
  // hi-vis orange jacket, silver reflective stripe
  () => yoke('#e8792f') + stripeBand('#c9ccd1', '#eef4f8') + `<path d="M120 208 V240" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
  // hi-vis yellow jacket
  () => yoke('#e8c832') + stripeBand('#8a9199', '#d7dde3') + `<path d="M120 208 V240" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
  // grey pit jacket, yellow stripe
  () => yoke('#5a6068') + stripeBand('#f2c230', '#f8e8a0') + `<path d="M120 208 V240" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
  // brown henley
  () => henley('#8a6a4a', '#d9c9a8'),
  // blue henley
  () => henley('#4a6a8a', '#d0dae4'),
  // denim shirt with suspenders
  () => yoke('#3a5578') + `<g stroke="${S}" stroke-width="1.5"><path d="M96 206 L92 240" stroke="#4a3626" stroke-width="9"/><path d="M144 206 L148 240" stroke="#4a3626" stroke-width="9"/><rect x="87" y="230" width="11" height="8" rx="2" fill="#c9ccd1"/><rect x="142" y="230" width="11" height="8" rx="2" fill="#c9ccd1"/></g>`,
];

// SMUDGE — coal dust on the cheeks and brow. Mostly none.
const SMUDGE = [
  () => '',
  () => '',
  () => `<g fill="#23262b" opacity="0.35"><ellipse cx="84" cy="150" rx="12" ry="8" transform="rotate(-12 84 150)"/><ellipse cx="156" cy="150" rx="12" ry="8" transform="rotate(12 156 150)"/></g>`,
  () => `<g fill="#23262b" opacity="0.32"><ellipse cx="132" cy="112" rx="16" ry="7" transform="rotate(-8 132 112)"/><ellipse cx="150" cy="152" rx="11" ry="7" transform="rotate(14 150 152)"/></g>`,
  () => `<g fill="#23262b" opacity="0.3"><ellipse cx="120" cy="144" rx="10" ry="6"/><ellipse cx="96" cy="152" rx="8" ry="4"/><ellipse cx="144" cy="152" rx="8" ry="4"/></g>`,
  () => `<path d="M70 138 Q92 146 96 168 Q78 164 70 150 Z" fill="#23262b" opacity="0.32"/>`,
];

// FACIAL — pit stubble and beards; the mouth zone stays clear. Takes (c).
const FACIAL = [
  () => '',
  () => '',
  () => '',
  // coal-dust stubble
  () => `<path d="M70 150 C78 196 96 208 120 208 C144 208 162 196 170 150 C170 176 150 192 120 192 C90 192 70 176 70 150 Z" fill="#00000026"/>`,
  // trimmed mustache (mouth renders over it)
  (c) => `<path d="M120 156 C108 148 96 150 92 161 C101 165 111 161 120 158 C129 161 139 165 148 161 C144 150 132 148 120 156 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // boxed short beard
  (c) => `<path d="M70 150 C74 188 92 202 120 202 C148 202 166 188 170 150 C170 168 160 176 148 178 C148 166 92 166 92 178 C80 176 70 168 70 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // chin patch
  (c) => `<path d="M108 178 q12 5 24 0 q3 15 -12 26 q-15 -11 -12 -26 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// BROWS — sturdy pit brows around y100–110. Takes the hair color (c).
const BROWS = [
  (c) => `<path d="M84 106 h28" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M128 106 h28" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
  // determined angled (inner low)
  (c) => `<path d="M86 101 l24 7" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M154 101 l-24 7" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  // raised arches
  (c) => `<path d="M86 106 q12 -9 24 -2" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M130 104 q12 -7 24 2" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  // worried (inner ends lifted)
  (c) => `<path d="M86 108 Q100 108 110 102" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M154 108 Q140 108 130 102" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  // bushy tufts
  (c) => `<g stroke="${c}" stroke-width="3.5" stroke-linecap="round"><path d="M84 108 l8 -5 M92 104 l8 4 M100 106 l10 -3 M128 105 l8 3 M136 108 l8 -4 M144 104 l10 4"/></g>`,
  // one raised, skeptical
  (c) => `<path d="M86 106 h24" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M130 100 q12 -5 24 0" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — full expression set. cy≈126, left cx≈98, right cx≈142.
const EYES = [
  // steady round
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  // hearts
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X
  () => `<g stroke="${S}" stroke-width="5" stroke-linecap="round"><path d="M90 118 L106 134 M106 118 L90 134 M134 118 L150 134 M150 118 L134 134"/></g>`,
  // crying — sad closed lids with a tear
  () => `<path d="M87 124 q11 7 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 124 q11 7 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M96 133 C91 143 89 150 96 155 C103 150 101 143 96 133 Z" fill="#8fd8ea" stroke="${S}" stroke-width="2"/>`,
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  // squint-happy
  () => `<path d="M86 128 q12 -12 24 0" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M90 132 q8 4 16 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M130 128 q12 -12 24 0" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M134 132 q8 4 16 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // surprised-wide
  () => `<circle cx="98" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="4" fill="${S}"/><circle cx="142" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="4" fill="${S}"/>`,
  // closed-content with lashes
  () => `<path d="M87 128 Q98 118 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 118 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M88 129 l-4 3 M108 129 l4 3 M132 129 l-4 3 M152 129 l4 3" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`,
  // side-glance
  () => `<ellipse cx="98" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="104" cy="127" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="148" cy="127" r="4.5" fill="${S}"/>`,
  // dark-adapted — big pit pupils with a glint
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="7.5" fill="${S}"/><circle cx="95" cy="123" r="2" fill="#fff"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="7.5" fill="${S}"/><circle cx="139" cy="123" r="2" fill="#fff"/>`,
];

// NOSE — around y132–146.
const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<ellipse cx="120" cy="144" rx="6" ry="5" fill="#00000018" stroke="${S}" stroke-width="2.5"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M112 144 q8 6 16 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="112" cy="143" r="1.6" fill="${S}"/><circle cx="128" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — full avataaars-grade expression set around y150–205. Renders after
// the facial hair so expressions are always visible. Takes the skin tone (sk)
// for the puffed-cheek variant.
const MOUTH = [
  // smile
  () => `<path d="M104 164 Q120 180 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big toothy laugh
  () => `<path d="M100 160 Q120 164 140 160 Q138 188 120 192 Q102 188 100 160 Z" fill="#7a2233" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M103 162 Q120 166 137 162 L135 170 Q120 173 105 170 Z" fill="#fff"/>`,
  // serious line
  () => `<path d="M106 168 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grimace — teeth grid
  () => `<path d="M100 158 Q120 154 140 158 L140 174 Q120 178 100 174 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 166 Q120 170 140 166 M108 157 v16 M120 156 v18 M132 157 v16" stroke="${S}" stroke-width="2" fill="none"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="124" cy="176" rx="8" ry="9" fill="#e5738a" stroke="${S}" stroke-width="3"/><path d="M124 172 v8" stroke="${S}" stroke-width="1.5" opacity="0.4"/>`,
  // scream-open
  () => `<path d="M104 156 Q120 150 136 156 Q144 176 120 192 Q96 176 104 156 Z" fill="#5e1626" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M107 157 Q120 152 133 157 L131 163 Q120 160 109 163 Z" fill="#fff"/><ellipse cx="120" cy="184" rx="7" ry="4" fill="#c9556e"/>`,
  // vomit — open mouth with a light-green stream and drips over the chin
  () => `<path d="M102 158 Q120 150 138 158 Q136 170 120 172 Q104 170 102 158 Z" fill="#5e1626" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M106 165 C101 180 105 193 120 199 C135 193 139 180 134 165 C129 171 111 171 106 165 Z" fill="#a8d868" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M113 194 q7 4 14 0" stroke="#7fb352" stroke-width="2.5" fill="none"/><circle cx="99" cy="194" r="4" fill="#a8d868" stroke="${S}" stroke-width="2"/><circle cx="141" cy="189" r="3.2" fill="#a8d868" stroke="${S}" stroke-width="2"/><circle cx="120" cy="203" r="3" fill="#a8d868" stroke="${S}" stroke-width="2"/>`,
  // eating/chewing — puffed cheeks with crumbs
  (sk) => `<circle cx="94" cy="163" r="12" fill="${sk}" stroke="${S}" stroke-width="3"/><circle cx="146" cy="163" r="12" fill="${sk}" stroke="${S}" stroke-width="3"/><path d="M112 170 q8 6 16 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="118" cy="184" r="1.6" fill="${S}"/><circle cx="128" cy="181" r="1.4" fill="${S}"/>`,
  // disbelief wavy
  () => `<path d="M102 168 q6 -7 12 0 q6 7 12 0 q6 -7 12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // whistling while working
  () => `<ellipse cx="117" cy="169" rx="6.5" ry="8.5" fill="#5e1626" stroke="${S}" stroke-width="3.5"/><path d="M148 158 v-12 l8 -3 v12" fill="none" stroke="${S}" stroke-width="2.2"/><circle cx="145.5" cy="158" r="3.4" fill="${S}"/><circle cx="153.5" cy="155" r="3.4" fill="${S}"/>`,
  // gold-tooth grin
  () => `<path d="M100 162 Q120 182 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4"/><path d="M112 162 v8 M120 162 v10 M128 162 v9" stroke="${S}" stroke-width="1.5"/><rect x="121" y="163" width="7" height="9" rx="2" fill="#f2c230" stroke="${S}" stroke-width="1.4"/>`,
];

// GEAR — pit equipment behind the head/over the jacket. Mostly none.
const GEAR = [
  () => '',
  () => '',
  // pickaxe propped behind the left shoulder
  () => `<g transform="translate(52 176) rotate(-14)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-5" y="-34" width="10" height="96" rx="4" fill="#a97c50"/><path d="M0 -32 C-20 -36 -38 -28 -48 -12 C-34 -24 -18 -28 0 -26 C18 -28 34 -24 48 -12 C38 -28 20 -36 0 -32 Z" fill="#9aa4ac"/></g>`,
  // an oil lantern by the right shoulder
  () => `<g transform="translate(206 208)"><circle cx="0" cy="-9" r="16" fill="#ffd45e" opacity="0.3"/><g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M0 -26 v-8" fill="none"/><path d="M-8 -26 h16" fill="none" stroke-width="4"/><rect x="-10" y="-24" width="20" height="30" rx="5" fill="#3a3f45"/><rect x="-6" y="-18" width="12" height="18" rx="3" fill="#ffd45e" stroke-width="2"/></g><circle cx="0" cy="-9" r="3" fill="#fff2b0"/></g>`,
  // a coiled rope, top-left
  () => `<g transform="translate(34 52)" opacity="0.45"><g fill="none" stroke="#c9a66b" stroke-width="5"><circle cx="0" cy="0" r="9"/><circle cx="0" cy="0" r="16"/></g><path d="M14 8 q8 6 6 16" fill="none" stroke="#c9a66b" stroke-width="4" stroke-linecap="round"/></g>`,
];

// SPARK — finds and friends drawn in front: gems, nuggets, coal, a canary.
const SPARK = [
  () => '',
  () => '',
  // a blue diamond by the right cheek
  () => `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M178 142 l10 8 -10 14 -10 -14 Z" fill="#8fd8ea"/><path d="M168 150 h20 M178 142 l-4 8 M178 142 l4 8" stroke-width="1.5" fill="none"/></g><g stroke="#ffffff" stroke-width="2" stroke-linecap="round"><path d="M192 136 v6 M189 139 h6"/><path d="M164 166 v5 M161.5 168.5 h5"/></g>`,
  // a gold nugget by the left cheek
  () => `<path d="M52 148 q4 -8 12 -6 q8 -2 10 6 q4 6 -4 10 q-8 4 -14 0 q-6 -4 -4 -10 Z" fill="#f2c230" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M58 150 l6 4 M66 146 l4 6" stroke="#b8860b" stroke-width="1.6"/><g stroke="#ffffff" stroke-width="2" stroke-linecap="round"><path d="M48 138 v6 M45 141 h6"/></g>`,
  // a lump of coal with a glint
  () => `<path d="M56 150 l10 -6 10 3 4 9 -6 8 -12 1 -8 -7 Z" fill="#2b2f33" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M62 148 l6 4 M70 152 l-4 6" stroke="#54626e" stroke-width="1.6"/><g stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.8"><path d="M78 140 v5 M75.5 142.5 h5"/></g>`,
  // a canary buddy perched on the shoulder
  () => `<g transform="translate(188 194)"><path d="M-2 9 v6 M4 9 v6" stroke="${S}" stroke-width="2"/><ellipse cx="0" cy="0" rx="12" ry="9" fill="#f7d94c" stroke="${S}" stroke-width="2.5"/><path d="M-12 2 q-6 4 -8 -2 q4 -4 8 -2 Z" fill="#e8b93a" stroke="${S}" stroke-width="2"/><path d="M-3 -2 q-8 2 -6 8 q6 2 10 -3 Z" fill="#e8b93a" stroke="${S}" stroke-width="2"/><circle cx="9" cy="-8" r="6.5" fill="#f7d94c" stroke="${S}" stroke-width="2.5"/><path d="M15 -9 l6 2 -6 3 Z" fill="#e8912f" stroke="${S}" stroke-width="1.5"/><circle cx="10.5" cy="-9.5" r="1.4" fill="${S}"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, helmetColor: HELMC, helmet: HELMET, hair: HAIR, collar: COLLAR, smudge: SMUDGE, facial: FACIAL, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, gear: GEAR, spark: SPARK };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const shell = p('helmetColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The helmet hides the crown hair; bare heads show hair matted by it.
  const helmetFrag = p('helmet')(shell);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    p('collar')(),
    p('gear')(),
    ears(skin),
    head(skin),
    p('smudge')(),
    p('facial')(beardColor(hairc)),
    p('brows')(hairc),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    helmetFrag ? '' : p('hair')(hairc),
    helmetFrag,
    p('spark')(),
  ];
  return svgDoc(options.size, layers);
}
