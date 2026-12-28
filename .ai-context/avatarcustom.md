# avatarcustom — Estado vivo

## Objetivo actual
Generar avatares con IA de personas humanas realistas basados en fotos de DNI como seed de identidad. Serie en curso; primer ejemplo completado ("Carmen Española").

## Rutas / repo / entorno
- Repo: `/home/ferran/avatarcustom` (git repo)
- Referencias usadas:
  - Foto DNI (crop): `/home/ferran/Downloads/dni-images/pasted-image-1.png`
  - DNI completo: `/home/ferran/Downloads/id-cards/especimenes-oficiales/imagenes/ES_Espana/dni/user_dni.jpg`
- Avatares generados: `assets/avatars/carmen-espanola-01.png` (864×1152, 3:4, ~1.7 MB, PNG)
- Librería de partes: `assets/parts/<10 categorías>/` + `face-template.json` (plantilla canónica 864×1152, posiciones normalizadas 0..1) + `README.md` (protocolo de composición)
- Categorías (24 variantes c/u ≈ 240 PNG): `face_shape`, `eyes`, `eyebrows`, `nose`, `mouth`, `ears`, `skin`, `hair`, `facial_hair`, `gender`

## Decisiones técnicas clave
- **Generación vía `agy` CLI (Antigravity CLI 1.6.3)** con la cuenta Google del usuario (`dashanyarko@gmail.com`), modelo `gemini-4-neon-high` ("Gemini Neon (High)", Google AI Ultra). 0 VRAM local.
- **Auth resuelto**: el keyring `org.freedesktop.secrets` no existe en el sistema; sin la env var, `agy` reporta "not signed in" pese a existir token válido. Solución: `export AGY_CLI_FORCE_FILE_TOKEN_STORAGE=1` → lee el token de `~/.gemini/antigravity-cli/antigravity-oauth-token-unified`.
- Uso: `AGY_CLI_FORCE_FILE_TOKEN_STORAGE=1 agy -p "<prompt>" --dangerously-skip-permissions --model gemini-4-neon-high`
- **`agy` soporta multi-imagen en paralelo dentro de una llamada** (batch): 8 imágenes ≈ 2–5 min (≈16–35 s/img). Usar lotes, no llamadas secuenciales.
- Backend devolvió intermitente `503 UNAVAILABLE: No capacity available` para `gemini-nano-banana-3`; se resuelve reintentando. Estado actual: operativo.
- `agy` genera PNG 1024×1024; plantilla canónica es 864×1152 → los scripts de composición deben redimensionar/recortar respetando los anchors de `face-template.json`.
- Token válido hasta ~14:58 UTC 28-12-2026 (con refresh_token; el CLI refresca solo).
- Identidad facial sembrada desde la foto del DNI; estilo: retrato profesional, fondo blanco, iluminación de estudio, encuadre 3:4, sin texto/marca de agua.
- **Regla de fidelidad (2026-12-28, usuario)**: cada avatar sigue la seed de SU foto y debe reproducir TODOS los rasgos: cara/forma de cara, ojos, cejas, nariz, boca/labios, orejas, pelo (color/largo/línea), pecas, vello facial (bigote/barba) si aplica, género, tipo de piel (tono, textura, lunares, arrugas).
- **Librería de partes (2026-12-28)**: 10 categorías × 24 variantes → 24^9 ≈ 2,6 billones de combinaciones (+género). Cada parte aislada, centrada, fondo gris neutro #808080, PNG. `manifest.json` por categoría con posiciones normalizadas desde `face-template.json` (pendiente de poblar).

## Cambios hechos y archivos tocados
- 2026-12-28: generado y verificado `assets/avatars/carmen-espanola-01.png` (864×1152, RGB, 1.7 MB). Confirmado por el CLI: parecido con la foto del DNI (~45 años, piel mediterránea, ojos marrones-avellana, pelo castaño con mechas caramelo, blusa azul marino).
- 2026-12-28: **regenerado con checklist completo de fidelidad** (forma de cara, ojos almendrados marrones-avellana, cejas, nariz recta, labios con arco de Cupido, orejas cubiertas por el pelo como en la foto, piel sin pecas/lunares, pelo largo con raya al lado y mechas caramelo, sin vello facial). Sobreescrito en la misma ruta, 864×1152.
- 2026-12-28: creado `.ai-context/` (INDEX.md + avatarcustom.md).
- 2026-12-28: creada estructura `assets/parts/` (10 categorías), `face-template.json` y `README.md`.
- 2026-12-28: **prueba de calidad de la categoría `eyes` lanzada**: variantes 01–08 (ojos: brown/blue/green/hazel almond, gray round, dark brown deep-set, light brown hooded, amber upturned) generadas en `assets/parts/eyes/variant-01..08.png` (~1.1 MB c/u).
- 2026-12-28: descarte de `tools.generate_image` (provider `opencode` sin API key → "Invalid credential"); todo vía `agy`.
- 2026-12-28: pyenv local 3.13.18 (`.python-version`), `.venv` con Pillow (en `.gitignore`). Usar siempre `.venv/bin/python`.
- 2026-12-28: scripts escritos y probados: `scripts/gen_parts.py` (lotes multi-imagen + reintentos), `scripts/make_manifests.py`, `scripts/compose_avatar.py`, `scripts/retry_generation.sh` (40 rondas, 5 min entre rondas). Bugs `relative_to` corregidos; compose verificado (preview 864×1152 RGB OK) y manifests generados.
- 2026-12-28: **bloqueado por cuota `agy`** (429 ResourceExhausted, reset ~19:45 hora local). Estado: eyes 24/24, eyebrows 5/24, nose 8/24, mouth 5/24, resto 0/24. Bucle de reintento lanzado con `setsid nohup` (log `/tmp/gen_retry.log`).

## Pendientes / bloqueos
- **Bloqueo**: cuota `agy` agotada (~1h15m de espera). `retry_generation.sh` completará las variantes cuando resetee — vigilar `/tmp/gen_retry.log`.
- Completar hasta 24/24: eyebrows (19), nose (16), mouth (19), ears/hair/skin/face_shape/facial_hair/gender (24 c/u).
- QA visual de las variantes generadas (eyes completo; eyebrows/nose/mouth parciales).
- Commit del repo pendiente de confirmar (sin `Co-Authored-By`).
- Pendiente del usuario: validar el parecido del avatar 01 con su foto del DNI.

## Resumen compacto de contexto
- Avatar 01 completado. Infra lista: gen_parts/make_manifests/compose_avatar/retry_generation probados; venv pyenv 3.13.18+Pillow. Cuota `agy` agotada; retry loop activo en background (`/tmp/gen_retry.log`). Siguiente paso: verificar progreso del retry, QA visual y commit.