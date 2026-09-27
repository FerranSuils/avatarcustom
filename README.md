# Suils

Self-hosted, deterministic avatar API with **175 in-house styles**. Every seed
maps to the same avatar, every time — SVG & raster (PNG / JPG / WebP / AVIF /
JSON) from a single URL.

- **API** — `apps/api` — `GET https://avatars.suils.es/<style>/<format>?seed=<seed>`
- **Editor** — `apps/editor` — visual seed / background picker, served at `/editor`
- **Docs** — `apps/docs` — VitePress site, served at `/docs`
- **Styles** — `apps/api/src/custom` — 175 hand-authored, seed-composed SVG styles

## Usage

```
# SVG (default)
https://avatars.suils.es/suils/svg?seed=Felix

# PNG 256px with a background
https://avatars.suils.es/kawaii/png?seed=Jane&size=256&backgroundColor=b6e3f4

# JSON (svg + resolved options)
https://avatars.suils.es/unicorn/json?seed=Robot
```

Formats: `svg` · `png` · `jpg` · `webp` · `avif` · `json`. Options: `seed`,
`size`, `backgroundColor`.

## Self-hosting

```
docker compose up -d --build
```

Serves the gateway on `:8181` (API + `/editor` + `/docs`). Put a TLS-terminating
reverse proxy in front of it for production. Raster output is rendered from the
SVG with resvg + sharp.

## License

© 2026 Suils. All avatar styles, the UI, and the brand are original works by
Suils, released under the MIT license (see `LICENSE`).
