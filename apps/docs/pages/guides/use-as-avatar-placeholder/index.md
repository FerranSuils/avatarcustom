---
title: Suils as an Avatar Placeholder
description: >
  Use deterministic Suils avatars as default profile pictures for users who
  haven't uploaded a photo.
---

<script setup>
import BrowserPreview from '@theme/components/ui/UiBrowserPreview.vue';
</script>

# Avatar placeholders

The most common use for Suils is a **default profile picture**: when a user
hasn't uploaded a photo, show a Suils avatar generated from their ID. Because
it's deterministic, the same user always sees the same placeholder.

## The pattern

Keep the user's real photo URL if they have one; otherwise fall back to a Suils
URL keyed on a stable identifier:

```ts
function avatarUrl(user: { id: string; photoUrl?: string }): string {
  return (
    user.photoUrl ??
    `https://avatars.suils.es/suils/svg?seed=${encodeURIComponent(user.id)}`
  );
}
```

```html
<img :src="avatarUrl(user)" width="96" height="96" alt="" />
```

## Pick a style that fits your product

Any of the [175 styles](/styles/) works — pick one that matches your brand and
use it consistently:

<BrowserPreview url="https://avatars.suils.es/minimal/svg?seed=Ada" />
<BrowserPreview url="https://avatars.suils.es/kawaii/svg?seed=Ada" />
<BrowserPreview url="https://avatars.suils.es/pixel/svg?seed=Ada" />
<BrowserPreview url="https://avatars.suils.es/bear/svg?seed=Ada" />

::: tip
Use the same `seed` (e.g. the user ID) everywhere so the placeholder stays
stable across pages, emails, and sessions.
:::
