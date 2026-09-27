# syntax=docker/dockerfile:1
#
# Seed-based 3D avatar service (Tripo-backed). No dependencies beyond Node
# built-ins (http, fetch, crypto, fs), so the image is tiny — just copy the
# app. Build context is the repo root (see docker-compose.yml).

FROM node:22-alpine

WORKDIR /app
COPY apps/avatar3d/package.json ./package.json
COPY apps/avatar3d/src ./src

ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000 \
    PUBLIC_PREFIX=/3d \
    CACHE_DIR=/data/cache

EXPOSE 3000
CMD ["node", "src/server.js"]
