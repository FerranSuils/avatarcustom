---
title: Use Suils in Next.js
description: >
  Render deterministic Suils avatars in Next.js with next/image or a plain img
  tag.
---

<script setup>
import BrowserPreview from '@theme/components/ui/UiBrowserPreview.vue';
</script>

# Use Suils in Next.js

## With `next/image`

Allow the Suils host in `next.config.js`:

```js
// next.config.js
module.exports = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'avatars.suils.es' }],
  },
};
```

```tsx
import Image from 'next/image';

export function Avatar({
  seed,
  styleName = 'suils',
  size = 96,
}: {
  seed: string;
  styleName?: string;
  size?: number;
}) {
  return (
    <Image
      src={`https://avatars.suils.es/${styleName}/svg?seed=${encodeURIComponent(seed)}`}
      width={size}
      height={size}
      alt={`${seed}'s avatar`}
      unoptimized
    />
  );
}
```

<BrowserPreview url="https://avatars.suils.es/suils/svg?seed=user-8f3a2c" />

::: tip
SVGs don't benefit from Next's image optimizer — pass `unoptimized` (or just use
a plain `<img>`). For Open Graph images, request the `png` format with a `size`.
:::
