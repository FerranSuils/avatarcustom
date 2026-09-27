---
title: Suils — Self-Hosted Avatar API
description: >
  Suils is a self-hosted, deterministic avatar API with 175 in-house styles.
  Turn any seed into the same SVG or raster avatar, from a single URL.
---

<script setup>
import { Globe, Palette, Server, Boxes } from '@lucide/vue';
import DocsHighlights from '@theme/components/docs/DocsHighlights.vue';

const highlights = [
  {
    icon: Globe,
    title: 'HTTP API',
    description:
      'Embed avatars anywhere with a plain URL — no SDK, no install. Works in every language and platform.',
    color: '#3dd68c',
    link: '/how-to-use/http-api/',
  },
  {
    icon: Palette,
    title: 'Editor',
    description:
      'Browse all 175 styles, pick a seed and background, and download — no code required.',
    color: '#2aa36b',
    link: 'https://avatars.suils.es/editor',
  },
  {
    icon: Server,
    title: 'Self-hostable',
    description:
      'Run the whole stack with one docker compose command. Your infrastructure, your data.',
    color: '#3dd68c',
    link: '/guides/host-the-http-api-yourself/',
  },
  {
    icon: Boxes,
    title: '175 styles',
    description:
      'Characters, professions, mythology, animals, sci-fi and abstract patterns — all authored in-house.',
    color: '#f5c451',
    link: '/styles/',
  },
];
</script>

# What is Suils?

Suils turns any string — a username, an email, a user ID — into a unique,
good‑looking avatar. The **same seed always produces the same avatar**, on every
device and every request, so it's a perfect default profile picture for users
who haven't uploaded a photo.

Everything is served from a single HTTP endpoint. There's nothing to install —
you build a URL and drop it into an `<img>` tag.

```
https://avatars.suils.es/suils/svg?seed=Anna
```

## Ways to use Suils

<DocsHighlights :highlights="highlights" />

## How it works

Each of the 175 styles is a library of hand‑authored SVG parts — heads, eyes,
mouths, hats, and so on. When you request an avatar, Suils hashes the seed
deterministically and uses it to pick one part from each category, then composes
them into a single SVG. Because the choice comes only from the seed, the result
is completely reproducible: same style + same seed → byte‑for‑byte the same
avatar.

Avatars are generated as
[SVG](https://en.wikipedia.org/wiki/Scalable_Vector_Graphics), so they're tiny
and scale to any size. Raster formats (PNG, JPG, WebP, AVIF) are rendered on
demand from the same SVG.

## Privacy & ownership

Suils is privacy‑friendly by design: no accounts, no tracking, no cookies — just
image requests. Only the seed you put in the URL is ever sent. If you need full
control over data and availability, you can
[self‑host the entire stack](/guides/host-the-http-api-yourself/).

All 175 styles are original works, © Suils, MIT licensed — free for personal and
commercial use with no attribution required. See the [licenses](/licenses/).

Ready? Head to the [quick start](/getting-started/).
