# avatarcustom — Estado vivo

## Objetivo actual
Generar avatares con IA de personas humanas realistas basados en fotos de DNI como seed de identidad. Avatar 01 ("Carmen Española") **completado y firmado** (2026-12-29).

## Rutas / repo / entorno
- Repo: `/home/ferran/avatarcustom` (git repo)
- Referencias usadas:
  - Foto DNI (crop): `/home/ferran/Downloads/dni-images/pasted-image-1.png`
  - DNI completo: `/home/ferran/Downloads/id-cards/especimenes-oficiales/imagenes/ES_Espana/dni/user_dni.jpg`
- Avatar seed: `assets/avatars/carmen-espanola-01.png` (864×1152, ~1.7 MB)
- Avatar recompuesto (canónico): `assets/avatars/carmen-espanola-01-recomposed.png` (864×1152 RGB, ~1.0 MB, vía Grok con seed como referencia de identidad; parecido verificado)
- Librería de partes: `assets/parts/<10 categorías>/variant-01..24.png` (240/240) + `face-template.json` + `manifest.json` por categoría + `README.md`
- QA: `assets/qa/` (contact sheets por categoría)

## Decisiones técnicas clave
- **Generación vía Grok CLI** (`~/.local/bin/grok`, v2.0.31): `grok agent --always-approve -p "<prompt>"`. Secuencial con 3 intentos por lote y sleep 15s (protección de cuota Ultra). `scripts/gen_parts_grok.py` es el patrón reutilizable.
- `tools.generate_image` descartado ("Invalid credential"); `tools.classify` requiere `input` + `questions`.
- **El compositor PIL por sí solo no puede igualar la seed** (patches a posiciones canónicas no coinciden con la geometría de la seed) → la recomposición de identidad se hace **generativamente vía Grok**; `compose_avatar.py` queda como esquema/QA.
- pyenv local 3.13.18 (`.python-version`); usar siempre `.venv/bin/python` (Pillow). `.venv` y `node_modules/` en `.gitignore`.
- Picks del avatar 01: face_shape=01, eyes=19, eyebrows=22, nose=01, mouth=05, hair=20, skin=01, ears=01, facial_hair=01, gender=01.
- Combinatoria: 24^9 ≈ 2,6 billones de avatares (+género).
- Git commits **sin `Co-Authored-By`**.

## Cambios hechos y archivos tocados
- 2026-12-28: seed `carmen-espanola-01.png` verificada contra la foto del DNI; creados `face-template.json`, scripts (`gen_parts.py`, `compose_avatar.py`, `make_manifests.py`, `qa_contact_sheet.py`, `retry_generation.sh`); commit checkpoint `0857c6f`.
- 2026-12-28/29: 240/240 variantes completadas (transición `agy`→Grok por cuota); 10 `manifest.json` regenerados; QA sheets generados y revisados en `assets/qa/`.
- 2026-12-29: **recomposición generativa de identidad vía Grok completada** → `carmen-espanola-01-recomposed.png` (antes era la versión rota con patches translúcidos; se sustituyó). Identidad verificada como idéntica a la seed (única diferencia: fondo gris algo más oscuro, aceptado por el usuario).
- 2026-12-29: limpieza de previews de prueba (02–04, eyes-test); automatización `avatar01-recompose-watch` (`aut_2c08254ea001q9aXyuJoRrtwC4`) desactivada; commit final `b3c2fcf` (241 archivos, sin coautor).
- 2026-12-29: **push a `origin/master`** (`f8b9798..b3c2fcf`) completado; repo sincronizado con GitHub (`FerranSuils/avatarcustom`).
- 2026-12-29: `.dockerignore` ampliado → excluye `assets/`, `scripts/`, `.venv/`, `.python-version`, `.ai-context/` (no se usan en el build Docker; evita ~255 MB en el contexto/imagen). Verificado: ningún Dockerfile/compose copia esas rutas. Commit `da904dc`, pusheado a `origin/master`.

## Pendientes / bloqueos
- Ninguno activo. Avatar 01 cerrado.
- Siguientes avatares (02+) reutilizarán el patrón Grok secuencial + recomposición generativa.

## Resumen compacto de contexto
- Avatar 01 **cerrado**: seed verificada, recomposición v2 firmada como canónica, librería 240/240 con manifests, QA sheets, compositor degradado a esquema/QA. Automatización de watch desactivada. Infra reutilizable lista para avatar 02.