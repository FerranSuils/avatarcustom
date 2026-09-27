# syntax=docker/dockerfile:1
#
# Suils avatar API service. Installs the workspaces and runs the HTTP server in
# apps/api. Build context is the repo root (see docker-compose.yml).

FROM node:22-bookworm-slim

# resvg renders text-based styles with system fonts, so ship a basic font set.
RUN apt-get update \
 && apt-get install -y --no-install-recommends fontconfig fonts-dejavu-core \
 && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY . .
RUN npm install --no-audit --no-fund --loglevel=error \
 && npm cache clean --force

ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000

EXPOSE 3000
WORKDIR /app/apps/api
CMD ["node", "src/server.js"]
