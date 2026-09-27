---
title: Quick Start — Suils Avatar API
description: >
  Get your first Suils avatar in under a minute: pick a style, build a URL, drop
  it into an <img> tag.
---

<script setup>
import BrowserPreview from '@theme/components/ui/UiBrowserPreview.vue';
</script>

# Quick start

You can generate your first avatar in under a minute — no account, no SDK.

## 1. Pick a style

Browse the [175 styles](/styles/) and note the slug (the lowercase name), e.g.
`suils`, `kawaii`, `unicorn`, `cat`, or `robot`.

## 2. Build a URL

```
https://avatars.suils.es/<style>/<format>?seed=<your-seed>
```

- **`<style>`** — a style slug from the catalog.
- **`<format>`** — `svg` (default), `png`, `jpg`, `webp`, `avif`, or `json`.
- **`seed`** — any string. The same seed always returns the same avatar.

```
https://avatars.suils.es/kawaii/svg?seed=Anna
```

<BrowserPreview url="https://avatars.suils.es/kawaii/svg?seed=Anna" />

## 3. Drop it into your app

```html
<img
  src="https://avatars.suils.es/kawaii/svg?seed=Anna"
  width="96"
  height="96"
  alt="Anna"
/>
```

That's it. Use a stable identifier (user ID, email, username) as the seed and
every user gets a consistent avatar automatically.

## Next steps

- [HTTP API reference](/how-to-use/http-api/) — every format and option.
- Use it in [React](/guides/use-the-library-with-react/),
  [Vue](/guides/use-the-library-with-vue/) or
  [Next.js](/guides/use-the-library-with-next-js/).
- [Self‑host Suils](/guides/host-the-http-api-yourself/).
