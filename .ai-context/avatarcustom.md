# avatarcustom — Estado vivo

## Objetivo actual
Avatar 01 cerrado. **Tarea activa: integrar las 240 piezas PNG de `assets/parts/` como estilo "real"** en la API (`/real/{format}?seed=...`), determinista por seed junto a los 175 estilos SVG existentes.

## Rutas / repo / entorno
- Repo: `/home/ferran/avatarcustom` — `master` == `origin/master` en `ae714bf` (estilo `real` integrado y pusheado), árbol limpio; contenedores `suils-api-1`/`suils-web-1` aún en HEAD anterior (7cf94d5).
- Foto DNI (seed identidad): `/home/ferran/Downloads/dni-images/pasted-image-1.png`.
- Librería: `assets/parts/<10 categorías>/variant-01..24.png` (240/240, 1024×1024 RGB sin alpha, fondo plano) + `face-template.json` (canvas 864×1152) + manifests + `README.md`.
- QA: `assets/qa/`. Recompuesta canónica: `assets/avatars/carmen-espanola-01-recomposed.png`.
- pyenv local 3.13.18 (`.python-version`); usar `.venv/bin/python`. `.venv/` y `node_modules/` en `.gitignore`. `apps/api/node_modules` vacío → hace falta `npm install` para probar en local.

## Decisiones técnicas clave
- Grok CLI (`grok agent --always-approve -p`) como generador; secuencial (protección cuota Ultra). `tools.generate_image` descartado ("Invalid credential").
- **Estilo "real" (decidido, sin implementar)**: hash determinista seed → índices por categoría (`idx(seed, cat, 24)` vía sha256, patrón `yeti.js`); compositor sharp que replica `scripts/compose_avatar.py` (trim fondo por diff de esquina umbral >30, feather con blur de máscara, escalado `SIZE_FRAC` × ancho canvas, z-sort); parejas (eyes/eyebrows) se pegan **una vez en anclaje `left`** (bbox par completo); ears por anclaje izq/der; canvas 864×1152; `render(seed, options)` honra `options.size`/`backgroundColor`; svg → placeholder simple, json → traits del seed (URL uniforme). Caché LRU memoria+disco (`REAL_CACHE_DIR` opcional).
- Piezas como **volumen read-only** en docker-compose (imagen ligera; requiere ficheros en el host de despliegue). `assets/` sigue excluido en `.dockerignore`.
- Picks avatar 01: face_shape=01, eyes=19, eyebrows=22, nose=01, mouth=05, hair=20, skin=01, ears=01, facial_hair=01, gender=01.
- Geometría medida (PIL): eyes bbox aspect ~2.2, eyebrows ~4.3, ears 0.93–1.95 (varía), face_shape 0.66–0.83, nose ~0.77, mouth 1.50–1.75.
- Commits **sin `Co-Authored-By`**.

## Cambios hechos y archivos tocados
- 2026-12-28/29: avatar 01 completado (seed verificada, 240/240 piezas, manifests, QA, recomposición canónica v2 firmada). Commits `0857c6f`, `b3c2fcf`, `da904dc`, `0dc76f5`, `7cf94d5` (todos pusheados a `origin/master`).
- `.dockerignore` ampliado (`assets/`, `scripts/`, `.venv/`, `.python-version`, `.ai-context/`); verificado seguro.
- Patrón de código confirmado leyendo: `server.js` (`handleAvatar` L98–133, `rasterize()` L52–68), `hash.js` (`pickers/svgDoc/normColor/rng`), `yeti.js` (patrón de módulo estilo), `index.js` (~188 estilos alfabético), `apps/editor/src/config/styles.ts` (`CUSTOM_STYLES`), `docker-compose.yml` (api sin volúmenes, gateway 0.0.0.0:8181), `apps/api/package.json` (sharp ^0.34.5, resvg-js ^2.6.2, node >=22, type module), `scripts/compose_avatar.py` (fuente de verdad de geometría, `SIZE_FRAC` confirmado).

## Pendientes / bloqueos
1. **Implementar estilo "real"** (siguiente paso concreto):
   - Compositor sharp (`apps/api/src/custom/composeReal.js` o similar) replicando `compose_avatar.py`.
   - `apps/api/src/custom/real.js` (`traits(seed)`, `render(seed, options)`).
   - Rama raster-first en `handleAvatar` de `server.js` + caché LRU+disco.
   - Volumen read-only `assets/parts` en docker-compose (servicio api).
   - Registro en `apps/api/src/custom/index.js` y `apps/editor/src/config/styles.ts` + docs.
   - Probar: `npm install` en apps/api (o docker compose) y verificar `/real/png?seed=X` (864×1152 o escala) y `/real/json?seed=X`.
2. Avatar 02+ reutilizará el patrón Grok secuencial + recomposición generativa.

## Resumen compacto de contexto
Avatar 01 cerrado y pusheado (`7cf94d5`, árbol limpio, contenedores == HEAD). Tarea en curso: integración del estilo "real" — diseño de geometría y decisiones cerrados, **código aún no escrito**. Siguiente acción: compositor sharp + `real.js` + rama raster-first.