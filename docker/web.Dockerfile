# syntax=docker/dockerfile:1
#
# Gateway image: builds the editor (Vue) and docs (VitePress) as static sites,
# then serves them with nginx and reverse-proxies everything else to the API.
# Build context is the repo root (see docker-compose.yml).

# ---------- build the static apps ----------
FROM node:22-bookworm-slim AS build
WORKDIR /app

# Sub-path bases so the bundles work when served under /editor and /docs.
ARG VITE_BASE=/editor/
ARG DOCS_BASE=/docs/
ARG GIT_REV=docker
# Note: NODE_ENV is intentionally left unset here. Setting it to "production"
# would make `npm install` skip devDependencies (vite, ...), which the
# editor/docs builds need. Vite/VitePress produce production bundles regardless.
ENV VITE_BASE=$VITE_BASE \
    DOCS_BASE=$DOCS_BASE \
    GIT_REV=$GIT_REV \
    NODE_OPTIONS=--max-old-space-size=2048

COPY . .
RUN npm install --no-audit --no-fund --loglevel=error

RUN npm run build -w @suils/editor
RUN npm run build -w @suils/docs

# ---------- serve ----------
FROM nginx:1.27-alpine AS runtime
COPY --from=build /app/apps/editor/dist            /usr/share/nginx/html/editor
COPY --from=build /app/apps/docs/.vitepress/dist   /usr/share/nginx/html/docs
COPY docker/nginx/gateway.conf                     /etc/nginx/conf.d/default.conf
# Brand assets at the site root (nginx serves *.png statically, so the API
# landing's /logo.png and /favicon.png must exist here too).
COPY apps/api/src/logo.png    /usr/share/nginx/html/logo.png
COPY apps/api/src/favicon.png /usr/share/nginx/html/favicon.png
# Gaming brand fonts for the API landing page (served at /fonts/*.woff2). The
# editor and docs bundle their own copies via @fontsource.
COPY --from=build /app/node_modules/@fontsource-variable/orbitron/files/orbitron-latin-wght-normal.woff2       /usr/share/nginx/html/fonts/orbitron.woff2
COPY --from=build /app/node_modules/@fontsource/rajdhani/files/rajdhani-latin-500-normal.woff2                 /usr/share/nginx/html/fonts/rajdhani-500.woff2
COPY --from=build /app/node_modules/@fontsource/rajdhani/files/rajdhani-latin-600-normal.woff2                 /usr/share/nginx/html/fonts/rajdhani-600.woff2
COPY --from=build /app/node_modules/@fontsource/rajdhani/files/rajdhani-latin-700-normal.woff2                 /usr/share/nginx/html/fonts/rajdhani-700.woff2
COPY --from=build /app/node_modules/@fontsource/press-start-2p/files/press-start-2p-latin-400-normal.woff2     /usr/share/nginx/html/fonts/press-start-2p.woff2
COPY --from=build /app/node_modules/@fontsource/chakra-petch/files/chakra-petch-latin-500-normal.woff2         /usr/share/nginx/html/fonts/chakra-petch.woff2
EXPOSE 80
