# Plan Maestro de Expansión de Estilos — Suils Avatars

> Objetivo: pasar de **176 estilos** (mayoritariamente sobre la misma plantilla SVG chibi-básica + `real`) a una **plataforma multi-familia** con estilos realmente distintos de **Anime moderno**, **Dibujo e Ilustración**, **3D / Craft / Gaming** y **Fotografía Real**, todos deterministas y con **infinitas combinaciones por `seed`**.

---

## 1. Cambios prioritarios: `anime` → `anime-basic` y `furry` → `furry-basic`

Tanto `anime` (`apps/api/src/custom/anime.js`, 195 líneas) como `furry` (`apps/api/src/custom/furry.js`, 234 líneas) utilizan el mismo contorno grueso (`4px`) y cabeza ovalada redonda que el resto de estilos cartoon (`suils`, `kawaii`, `baker`, etc.), por lo que no representan el nivel visual del anime ni del arte furry actual.

### Migración propuesta (Fase 0)
| Acción | Antes | Después |
| --- | --- | --- |
| Renombrar módulo anime actual | `apps/api/src/custom/anime.js` | `apps/api/src/custom/anime-basic.js` (`styles['anime-basic']`) |
| Renombrar módulo furry actual | `apps/api/src/custom/furry.js` | `apps/api/src/custom/furry-basic.js` (`styles['furry-basic']`) |
| Registrar en Editor (`styles.ts`) y Docs (`StyleCustomList.vue`) | `'anime'`, `'furry'` | `'anime-basic'`, `'furry-basic'` |
| Nuevos estilos insignia | *(no existen)* | `anime` (anime TV actual) y `furry` (anthro/furry ilustrado actual) |

> **Compatibilidad opcional:** en `server.js` puede mantenerse `?style=anime&legacy=1` / `?style=furry&legacy=1` o documentar el cambio en el catálogo para clientes que prefieran las versiones simples en `/anime-basic/svg?seed=...` y `/furry-basic/svg?seed=...`.

### Anatomía del nuevo estilo `anime` (vs. `anime-basic`)
| Rasgo | `anime-basic` (actual) | `anime` (nuevo moderno) |
| --- | --- | --- |
| Contorno | Negro grueso uniforme (`4px`) | Trazado fino/ahusado (`1.5–2.5px`) en marrón oscuro/índigo/carbón según paleta |
| Forma facial | Óvalo redondo simétrico | Barbilla estilizada/afilada, mandíbula suave según género/edad, cuello y hombros |
| Ojos | Elipses simples + brillo circular | Iris multicapa con gradiente vertical, pupila detallada, pestañas superiores gruesas, reflejos dobles/estrellas, sombra de párpado |
| Pelo | 1 polígono plano | 3 capas (trasera + mechones laterales que enmarcan + flequillo frontal) + banda de brillo especular (*angel ring*) + sombra sobre la frente |
| Sombreado | Color plano | *Cel shading* de 2 tonos + *rim light* sutil + rubor suave difuminado en mejillas |
| Vestuario | Sin cuello/ropa o básico | Cuellos escolares, sudaderas, chaquetas, capas fantasy, bufandas, corbatas |
| Fondo | Color pastel plano | Fondo sólido, degradado suave, bokeh o líneas de velocidad/energía |

---

## 2. Catálogo propuesto de nuevos estilos

### 2.1 Familia Anime & Manga (inspirada en tendencias actuales)

Referencia estética basada en géneros y tendencias visibles en portadas y estrenos actuales *(siempre personajes 100 % originales, sin copiar personajes ni marcas registradas)*:

| Slug | Estilo / Estética | Referencia visual de género | Técnica de render | Prioridad |
| --- | --- | --- | --- | --- |
| `anime-basic` | Anime chibi simple actual (renombrado) | Estilo SVG ligero actual | SVG v2 (Capa A) | P0 |
| `anime` | **Anime TV Moderno** (flagship) | Producción moderna brillante, limpia y expresiva | SVG v2 avanzado o Híbrido (Capa B) | P0 |
| `anime-shonen` | **Shonen Acción / Combate** | Estilo *ufotable* / *Solo Leveling* / *Kaiju No. 8* / *Beyblade X*: trazos marcados, ojos intensos, halo de energía, iluminación dramática | Capa B (base + pirámide laplaciana + *rim light*) | P0 |
| `anime-classic` | **Shonen Clásico Angular** | Vibe *Dragon Ball Super* / *One Piece*: pelo en puntas angulares marcadas, cejas definidas, colores cel cálidos y expresivos | Capa B / SVG v2 dedicado | P1 |
| `anime-isekai` | **Isekai / Fantasía LN** | Vibe *Tensei Slime* / *KonoSuba* / *Danmachi*: pelo con degradado pastel/vibrante, ojos joya, cuellos de mago/aventurero/elfo, *bloom* suave | Capa B | P0 |
| `anime-romcom` | **RomCom / Slice-of-Life actual** | Vibe *Sono Bisque Doll* / *Kaoru Hana* / *Ao no Hako*: línea ultrafina coloreada, cabello sedoso en capas, rubor delicado, luz diurna aireada | Capa B | P0 |
| `anime-idol` | **Magical Girl / Idol Sparkle** | Vibe *Precure* / *Onegai AiPri* / *BanG Dream!*: paletas pastel vivas, lazos/horquillas, pupilas estrelladas, reflejos bokeh | Capa B | P1 |
| `anime-seinen` | **Dark Fantasy / Seinen** | Vibe *Dark Summoner* / *Hotel Inhumans* / *Spirit Circle* / *Yami Shibai*: proporciones maduras, sombras profundas de alto contraste, paleta desaturada | Capa B | P1 |
| `anime-mystery` | **Detective / Misterio Nítido** | Vibe *Detective Conan* / *Psyren*: anatomía estilizada limpia, trajes/gafas/cuellos altos, mirada perspicaz | Capa B / SVG v2 | P2 |
| `anime-retro90s` | **Anime Retro Años 90 (Cel/VHS)** | Colores cálidos de acetato, brillos ovales blancos en pelo, leve aberración cromática y grano analógico | Capa C (filtro sobre `anime*`) | P1 |
| `manga-bw` | **Manga Blanco y Negro** | Tinta china negra pura, tramas *screentone* de semitono, líneas cinéticas opcionales | Capa C (filtro sobre `anime*` / `seinen`) | P0 |
| `donghua` | **Donghua 2D Estilizado** | Vibe *Guimi Zhi Zhu*: rasgos elegantes alargados, ropa ornamentada sutil, iluminación atmosférica | Capa B | P2 |
| `mascot-kawaii` | **Mascota Ultra-Tierna Minimal** | Vibe *Koupen-chan*: cuerpo redondeado ultra simple, mejillas sonrojadas, trazos orgánicos cálidos | SVG v2 (Capa A) | P1 |

---

### 2.2 Familia Dibujo e Ilustración

| Slug | Estilo | Descripción visual | Técnica | Prioridad |
| --- | --- | --- | --- | --- |
| `watercolor` | Acuarela húmeda | Pigmentos translúcidos sobre papel de algodón prensado en frío, bordes orgánicos | Capa B / Capa C | P1 |
| `sketch-pencil` | Boceto a grafito | Líneas de construcción sueltas, sombreado con tramas cruzadas (*cross-hatching*) sobre papel crema | Capa C sobre `real`/`anime` o Capa B | P0 |
| `ink-wash` | Tinta china (*Sumi-e*) | Pinceladas expresivas ahusadas, aguadas grises, alto valor artístico | Capa B | P2 |
| `comic-western` | Cómic occidental | Sombras negras en bloque, entintado variable, colores planos vibrantes | Capa B / Capa C | P1 |
| `editorial-flat` | Vector editorial moderno | Planos geométricos sin contorno duro, paleta limitada de 4 colores de diseño | SVG v2 (Capa A) | P1 |
| `chibi-modern` | Chibi pulido actual | Cabeza grande, contorno de color, ojos brillantes multicapa y *cel shading* limpio | SVG v2 (Capa A) | P1 |
| `pastel-chalk` | Pastel / Tiza / Crayón | Textura granular cálida sobre papel tonal | Capa B | P2 |
| `pop-art` | Pop Art / Ben-Day Dots | Puntos de semitono, alto contraste cian/magenta/amarillo | Capa C (filtro `sharp` sobre `real`/`anime`) | P0 |
| `charcoal` | Carboncillo artístico | Negros aterciopelados y difuminados dramáticos | Capa C sobre `real` | P1 |
| `risograph` | Risografía editorial | 2–3 tintas planas con ligero desregistro analógico y grano | Capa C sobre `real`/`anime` | P1 |
| `ligne-claire` | Línea clara europea | Contorno limpio uniforme fino, colores planos luminosos, cero degradado | SVG v2 / Capa B | P2 |

---

### 2.3 Familia 3D, Craft, Toy y Gaming

| Slug | Estilo | Descripción visual | Técnica | Prioridad |
| --- | --- | --- | --- | --- |
| `3d-stylized` | 3D Animación Moderna | Render estilo cine de animación: piel suave con *subsurface scattering*, ojos grandes brillantes, luz de contra | Capa B | P1 |
| `claymation` | Plastilina / Stop-Motion | Busto artesanal en arcilla polimérica mate con leves huellas de modelado | Capa B | P1 |
| `vinyl-toy` | Figura Vinilo Coleccionable | Acabado mate minimalista, cabeza redondeada grande, estética *designer toy* | Capa B / SVG 3D | P2 |
| `low-poly` | Low-Poly 3D Geométrico | Triángulos facetados con sombreado direccional nítido | Capa C (triangulación Delaunay) o Capa B | P1 |
| `pixel-hd` | Pixel Art HD 32-bit RPG | Retrato nítido estilo retrato de RPG moderno con *dithering* ordenado | Capa C (cuantización + *dithering* Bayer) | P0 |
| `papercraft` | Papel recortado / Origami | Capas de papel superpuestas con sombras suaves paralelas | Capa B | P2 |
| `cyberpunk-painterly` | Cyberpunk Digital Neon | Iluminación de borde cian/magenta, visores y detalles sci-fi pintados | Capa B | P2 |
| `synthwave-portrait` | Synthwave / Retrowave 80s | Violeta eléctrico, rosa neón, rejilla de atardecer, destellos cromados | Capa C (duotono neón + scanlines) | P1 |
| `card-portrait` | Retrato Carta RPG / TCG | Marco ornamental sutil, iluminación épica y paleta por rareza del `seed` | Capa C (composición sobre `anime-*`) | P2 |

---

### 2.4 Familia Real / Fotografía (expansión del motor actual `real`)

Nuestro motor actual en `apps/api/src/custom/realSynthesizer.js` ya demuestra que **alineación por landmarks + pirámide laplaciana + deformación 2D continua + gradación fotométrica** permite infinitas `seeds` sin costuras sobre fotos reales.

| Slug | Estilo | Diferencia respecto a `real` actual | Técnica | Prioridad |
| --- | --- | --- | --- | --- |
| `real` | **DNI Fondo Blanco** (actual) | 19 retratos base (10 M + 9 H) → expandir a **60+ bases** incluyendo seniors, diversidad étnica y gafas | Capa B (ya en prod) | P0 |
| `real-corp` | **Corporativo / LinkedIn** | Blazer/camisa ejecutiva, sonrisa sutil, fondo de oficina moderna con *bokeh* suave | Capa B | P1 |
| `real-outdoor` | **Exterior Natural / Golden Hour** | Luz solar cálida natural, vegetación/ciudad desenfocada | Capa B | P1 |
| `real-bw` | **Monocromo Editorial B&N** | Blanco y negro de alto contraste, curva S cinematográfica y grano fino | Capa C sobre `real` (coste ~10 ms) | P0 |
| `real-studio-color` | **Estudio Papel Color Mate** | Retratos `real` sobre fondos editoriales curados por `seed` (verde salvia, terracota, azul pizarra, crema) | Capa C sobre `real` | P0 |
| `real-neon` | **Creador / Gaming Neon** | Contraluces cian/ámbar/magenta simulados sobre retratos reales | Capa C sobre `real` | P1 |
| `real-duotone` | **Duotono Editorial (Spotify-style)** | Mapeo bicromático artístico sobre retratos reales | Capa C sobre `real` | P0 |
| `real-glasses` | **Accesorios Reales** | Variantes con gafas graduadas/sol, auriculares, gorras o piercings integrados de forma nativa | Banco base ampliado | P2 |

---

### 2.5 Familia Furry & Anthro (`furry-basic` + nuevo `furry` y sub-estilos)

Frente al `furry-basic` actual (un círculo plano con orejas), el nuevo ecosistema **Furry** se basa en la diversidad real de especies, pelajes, mechones de color, marcas faciales, cuernos y acabados (ilustración digital, badge *toony*, *kemono* japonés y foto de *fursuit* de convención):

| Slug | Estilo / Especie | Referencia visual (inspirada en tu captura) | Técnica | Prioridad |
| --- | --- | --- | --- | --- |
| `furry-basic` | Furry simple actual (renombrado) | Óvalo redondo con orejas planas y contorno `4px` | SVG v2 (Capa A) | P0 |
| `furry` | **Furry Anthro Moderno** (flagship) | Ilustración digital pulida de lobo/zorro/canino/felino antropomórfico: hocico con volumen, mechones en mejillas y cuello, flequillo de color, ojos expresivos multicapa y *cel shading* suave | Capa B / SVG v2 avanzado | P0 |
| `furry-wolf` | **Lobo / Husky Clásico** | Pelaje gris/negro/blanco, ojos verdes o ámbar intensos, marcas simétricas, collar o camisa de cuadros | Capa B | P0 |
| `furry-cat` | **Felino / Tuxedo Anthro** | Gato estilizado bicolor (p. ej. blanco y negro) con mechón eléctrico azul/rosa, trufa rosada, collar con cascabel | Capa B | P1 |
| `furry-sparkledog` | **Sparkledog / Neón Festival** | Canino o zorro cian/morado/neón con manchas vibrantes, ojos grandes intensos y sonrisa abierta | Capa B | P1 |
| `furry-dragon` | **Dragón / Híbrido Peludo** | Híbrido dragón-perro rojo/blanco/azul con pequeños cuernos, manchas faciales y orejas peludas | Capa B | P1 |
| `furry-hyena` | **Híbrido Colorido (Hiena/Ciervo)** | Pelaje verde lima/crema/marrón con rayas, cresta rosa vibrante, orejas redondeadas y cuernos cortos | Capa B | P2 |
| `furry-kemono` | **Kemono (Anime-Furry Japonés)** | Rasgos redondeados pastel (blanco/celeste), ojos anime enormes con brillo, hocico corto y colmillito | Capa B | P0 |
| `furry-toony` | **Toony Convention Badge** | Estilo clásico de *badge* de convención occidental: línea expresiva gruesa, colores vivos (plata/azul real) y trufa grande | SVG v2 / Capa B | P1 |
| `furry-fursuit` | **Fursuit Realista (Foto de Estudio)** | Fotografía realista de cabeza de *fursuit* de peluche de alta calidad (textura de pelo sintético real, ojos de malla brillantes) sobre fondo limpio | Capa B | P2 |

#### Anatomía del nuevo estilo `furry` (vs. `furry-basic`)
| Rasgo | `furry-basic` (actual) | `furry` (nuevo moderno) |
| --- | --- | --- |
| Silueta facial | Óvalo humano plano con orejas encima | Hocico/bozal con volumen, pómulos peludos (*cheek tufts*), cuello ancho peludo (*neck ruff*) y mandíbula según especie |
| Pelaje / marcas | 1 color sólido plano | Base + abdomen/hocico crema + máscara ocular + manchas/rayas + mechón frontal teñido |
| Orejas / cuernos | Triángulos/óvalos simples | Orejas peludas con mechón interno, muescas opcionales, piercings o cuernos (dragón/híbrido) |
| Ojos y trufa | Círculo negro plano | Ojos expresivos multicapa con degradado, pestañas/cejas marcadas y trufa tridimensional con brillo |
| Vestuario / extras | Sin ropa | Camisas de cuadros, sudaderas, pañuelos, collares con cascabel o *badge* de convención |

---

## 3. Ejemplos visuales de referencia

![Ejemplos de Anime Moderno y Manga](docs/plan-ejemplos/ejemplos-anime-moderno.jpg)
![Ejemplos de Furry y Anthro](docs/plan-ejemplos/ejemplos-furry.jpg)
![Ejemplos de Dibujo e Ilustración](docs/plan-ejemplos/ejemplos-dibujo-ilustracion.jpg)
![Ejemplos 3D, Craft y Gaming](docs/plan-ejemplos/ejemplos-3d-gaming.jpg)
![Ejemplos de Variantes Real](docs/plan-ejemplos/ejemplos-real-variantes.jpg)

---

## 4. Arquitectura técnica recomendada (3 capas)

Para escalar a **220+ estilos** sin sacrificar velocidad ni calidad:

```
seed ─► hash SHA-256 ─► selección de familia y rasgos deterministas
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
  Capa A: SVG v2     Capa B: Banco Base   Capa C: Filtros
  (vector puro)      + Landmarks +        (post-proceso
  <10 ms             Pirámide Laplaciana  rápido sobre
                     + Morphing 2D        A o B)
```

- **Capa A — SVG v2 (nuevo motor de plantillas):** `anime-basic`, `chibi-modern`, `editorial-flat`, `mascot-kawaii`. Usa capas ordenadas `bg → hairBack → shoulders → neck → head → ears → eyes → brows → nose → mouth → hairFront → gloss → rimLight → accessories`.
- **Capa B — Síntesis fotográfica/pictórica continua (`realSynthesizer.js` generalizado):** sirve tanto para `real*` como para `anime`, `anime-shonen`, `anime-isekai`, `anime-romcom`, `anime-seinen`, `3d-stylized`, `claymation` y `watercolor`.
  - **Ventaja clave:** basta con generar ~16–24 retratos base por familia (con Grok CLI vía `scripts/gen_catalog_grok.py` o `image-generator`), extraer landmarks (o usar anclajes canónicos para estilos anime/3D) y el motor sintetiza **infinitas combinaciones** mezclando rasgos, ojos, pelo, color de iris, geometría facial y fondo.
- **Capa C — Derivados gratuitos por filtro (`apps/api/src/custom/filters.js`):** a partir de `real` o `anime*` produce instantáneamente `real-bw`, `real-studio-color`, `real-duotone`, `manga-bw` (trama *screentone*), `sketch-pencil` (edges + papel), `pop-art` (Ben-Day dots), `pixel-hd` (Bayer dithering), `synthwave-portrait`, `risograph` y `anime-retro90s` (aberración cromática + grano).

---

## 5. Ejemplos concretos de API y código

### 5.1 URLs propuestas
```text
# Antiguo anime renombrado
https://avatars.suils.es/anime-basic/svg?seed=Suils

# Nuevo anime moderno (y sub-estilos)
https://avatars.suils.es/anime/svg?seed=Suils
https://avatars.suils.es/anime-shonen/png?seed=Ferran&size=512
https://avatars.suils.es/anime-isekai/webp?seed=Luna&size=512
https://avatars.suils.es/anime-romcom/svg?seed=Carmen
https://avatars.suils.es/manga-bw/png?seed=Pol&size=512

# Dibujo y Gaming
https://avatars.suils.es/watercolor/png?seed=Aneka&size=512
https://avatars.suils.es/pixel-hd/png?seed=Milo&size=256
https://avatars.suils.es/pop-art/png?seed=Carmen&size=512

# Variantes Furry
https://avatars.suils.es/furry-basic/svg?seed=Suils
https://avatars.suils.es/furry/png?seed=Suils&size=512
https://avatars.suils.es/furry-wolf/png?seed=Ferran&size=512
https://avatars.suils.es/furry-kemono/svg?seed=Luna
https://avatars.suils.es/furry-sparkledog/png?seed=Aneka&size=512
https://avatars.suils.es/furry-fursuit/png?seed=Pol&size=512

# Variantes Real
https://avatars.suils.es/real/svg?seed=Ferran
https://avatars.suils.es/real-bw/png?seed=Ferran&size=512
https://avatars.suils.es/real-studio-color/png?seed=Carmen&size=512
https://avatars.suils.es/real-corp/png?seed=Suils&aspect=3:4
```

### 5.2 Ejemplo JSON de traits para el nuevo `anime`
```json
{
  "style": "anime",
  "seed": "Suils",
  "options": {
    "source": "anime-synth-v1",
    "gender": "male",
    "substyle": "modern-tv",
    "hairColor": "#2b3b5c",
    "hairHighlight": "#6b8bd6",
    "irisTop": "#1b3f8c",
    "irisBottom": "#4ee4ff",
    "eyeShape": "sharp-determined",
    "outfit": "high-collar-jacket",
    "expression": "confident-neutral",
    "lighting": "cel-2tone-rim",
    "background": "soft-gradient-sky",
    "morph": {
      "jawTaper": 0.04,
      "eyeScale": 0.03,
      "browLift": -0.02
    }
  }
}
```

### 5.3 Ejemplo SVG de ojo anime moderno (para Capa A / `anime` SVG v2)
```xml
<!-- Frente a la elipse plana de anime-basic, un ojo anime actual usa gradiente,
     párpado superior grueso ahusado, reflejo secundario y profundidad en la pupila -->
<defs>
  <linearGradient id="irisGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#172554"/>
    <stop offset="55%" stop-color="#2563eb"/>
    <stop offset="100%" stop-color="#38bdf8"/>
  </linearGradient>
</defs>
<g transform="translate(88 124)">
  <!-- Esclerótica sombreada bajo párpado superior -->
  <path d="M-19 2 C-15 -14 14 -14 19 3 C14 14 -14 14 -19 2 Z" fill="#f8fafc"/>
  <path d="M-18 -1 C-13 -12 13 -12 18 0 L15 -7 C9 -13 -9 -13 -15 -7 Z" fill="#cbd5e1" opacity="0.65"/>
  <!-- Iris multicapa + anillo limbal + pupila -->
  <ellipse cx="0" cy="2" rx="11.5" ry="13" fill="url(#irisGrad)" stroke="#0f172a" stroke-width="1.2"/>
  <ellipse cx="0" cy="2.5" rx="5.2" ry="6.2" fill="#0f172a"/>
  <path d="M-7 8 C-3 12 3 12 7 8" stroke="#bae6fd" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.85"/>
  <!-- Pestaña superior ahusada y pliegue -->
  <path d="M-21 1 C-15 -15 15 -15 21 3 C14 -9 -13 -9 -21 1 Z" fill="#1e1b2e"/>
  <path d="M-11 -16 C-4 -19 5 -19 11 -15" stroke="#475569" stroke-width="1.2" fill="none" stroke-linecap="round"/>
  <!-- Brillos especulares dobles -->
  <ellipse cx="-4.8" cy="-4.2" rx="3.4" ry="2.8" fill="#ffffff" transform="rotate(-18 -4.8 -4.2)"/>
  <circle cx="5.2" cy="5.8" r="1.7" fill="#ffffff" opacity="0.9"/>
</g>
```

### 5.5 Ejemplo JSON de traits para el nuevo `furry`
```json
{
  "style": "furry",
  "seed": "Suils",
  "options": {
    "source": "furry-synth-v1",
    "species": "wolf",
    "substyle": "modern-anthro",
    "furPrimary": "#6b7280",
    "furSecondary": "#f3f4f6",
    "tuftColor": "#2563eb",
    "eyeColor": "#22c55e",
    "noseStyle": "canine-glossy",
    "markings": "husky-mask-and-cheeks",
    "horns": "none",
    "accessory": "red-plaid-shirt-or-bell-collar",
    "expression": "friendly-open-smile"
  }
}
```

### 5.6 Plantilla de prompt para `scripts/gen_catalog_grok.py` (nuevos bancos anime/furry/3D)
```text
Generate a single cohesive modern Japanese {substyle} anime head-and-shoulders avatar
portrait (864x1152 PNG, 3:4 aspect, clean {bg_desc} background, crisp frontal facing
pose centered horizontally with ~10% headroom above hair, shoulders/collar visible).
Sharp tapered linework, multi-layer gradient glossy eyes, layered hair with specular
halo sheen, crisp 2-tone cel shading, original character ({gender}, {age}, {hair_desc},
{eyes_desc}, {outfit_desc}). Zero text, zero watermark, no copyrighted characters.
```

---

## 6. Hoja de ruta de ejecución por fases

| Fase | Entregables | Esfuerzo estimado | Impacto visual |
| --- | --- | --- | --- |
| **Fase 0 — Renombrado** | Mover `anime.js` → `anime-basic.js` y `furry.js` → `furry-basic.js`; actualizar `index.js`, `styles.ts`, `StyleCustomList.vue` y docs | Bajo (30 min) | Orden inmediato |
| **Fase 1 — Filtros Capa C (ganancia rápida)** | Crear `apps/api/src/custom/filters.js` y publicar `real-bw`, `real-studio-color`, `real-duotone`, `pop-art`, `pixel-hd`, `synthwave-portrait`, `sketch-pencil`, `charcoal`, `risograph` | Bajo–Medio (1 sesión) | **+9 estilos distintos al instante** sobre el motor actual |
| **Fase 2 — Nuevo Anime & Furry actuales (P0)** | Generar bancos base originales (`anime`, `anime-shonen`, `anime-isekai`, `anime-romcom`, `furry`, `furry-wolf`, `furry-kemono`) + `manga-bw` + `anime-retro90s` + `mascot-kawaii` | Medio (2–3 sesiones) | Salto enorme frente a `anime-basic` y `furry-basic` |
| **Fase 3 — Expansión Anime, Furry & Dibujo** | Añadir `anime-classic`, `anime-idol`, `anime-seinen`, `anime-mystery`, `donghua`, `furry-cat`, `furry-sparkledog`, `furry-dragon`, `furry-hyena`, `furry-toony`, `furry-fursuit`, `watercolor`, `comic-western`, `editorial-flat`, `chibi-modern`, `low-poly` | Medio–Alto | Cobertura completa de dibujo/anime/furry |
| **Fase 4 — 3D / Real++ y Categorías en UI** | Añadir `3d-stylized`, `claymation`, `vinyl-toy`, `real-corp`, `real-outdoor`, `real-neon`, ampliar `real` a **60+ retratos** y añadir pestañas de filtro por categoría (`Todos`, `Real`, `Anime`, `Furry`, `Dibujo`, `3D/Gaming`, `Chibi`) en portada y `/editor/` | Medio | Experiencia profesional en `avatars.suils.es` |

---

## 7. Checklist de calidad para cada nuevo estilo
1. Determinista al 100 %: misma `seed` → mismos bytes.
2. Unicidad real: 20/20 `seed` aleatorias devuelven hashes distintos.
3. Coherencia de género cuando la `seed` es un nombre conocido (`ferran`, `carmen`, `pol`, `luna`, etc.).
4. Todos los formatos operativos: `svg`, `png`, `jpg`, `webp`, `avif`, `json`.
5. Soporte de `size`, `backgroundColor` y `aspect` (`1:1` para avatares, `3:4` para retrato completo).
6. Cero marcas de agua, cero texto incrustado y personajes 100 % originales.
7. Assets pesados excluidos de `.dockerignore` y montados read-only en `docker-compose.yml` para mantener builds de Docker rápidos (< 1 MB de contexto).
