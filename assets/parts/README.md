# Biblioteca de partes faciales (avatarcustom)

Catálogo de partes humanas faciales generadas individualmente vía `agy` CLI (Gemini Neon High),
con posiciones normalizadas en `face-template.json`, para componer avatares humanos infinitos
por combinación a partir de una seed de identidad.

## Estructura
- `face-template.json` — lienzo canónico (864×1152, 3:4) y coordenadas normalizadas de cada capa.
- `manifest.json` — inventario de cada PNG con metadatos (tipo, índice, etiquetas, posición, z).
- `<tipo>/<tipo>-NN.png` — 24 variantes por tipo: `face_shape`, `eyes`, `eyebrows`, `nose`,
  `mouth`, `ears`, `skin`, `hair`, `facial_hair`, `gender`.

## Protocolo de composición (con seed)
1. **Seed**: foto de identidad (p. ej. DNI) → el modelo extrae identidad global.
2. **Selección**: elegir una variante por capa desde `manifest.json` (aleatoria o dirigida).
3. **Composición**: prompt a `agy` que siembra la identidad de la seed y exige conservar
   EXACTAMENTE las partes seleccionadas (referenciando los PNG de la biblioteca):
   `AGY_CLI_FORCE_FILE_TOKEN_STORAGE=1 agy -p "Compose a photorealistic avatar using the identity seed <foto> and these EXACT part images: eyes=<png>, eyebrows=<png>, nose=<png>, mouth=<png>, ears=<png>, skin=<png>, hair=<png>, facial_hair=<png>, face_shape=<png>. Place them per face-template.json positions. Do not alter any listed feature." --dangerously-skip-permissions --model gemini-4-neon-high`
4. **Salida**: `assets/avatars/<nombre>-NNN.png`.

## Regla de fidelidad (aplica siempre)
Cada avatar reproduce TODOS los rasgos de SU seed: forma de cara, ojos, cejas, nariz, boca,
orejas, piel (tono/textura/pecas/lunares), pelo, vello facial, género.