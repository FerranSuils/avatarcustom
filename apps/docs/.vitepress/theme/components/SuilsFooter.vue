<script setup lang="ts">
import { withBase } from 'vitepress';

const columns = [
  {
    title: 'Docs',
    links: [
      { label: 'Introduction', href: '/introduction/' },
      { label: 'Quick start', href: '/getting-started/' },
      { label: 'HTTP API', href: '/how-to-use/http-api/' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Styles', href: '/styles/' },
      { label: 'Editor', href: 'https://avatars.suils.es/editor', external: true },
      { label: 'API', href: 'https://avatars.suils.es', external: true },
    ],
  },
  {
    title: 'More',
    links: [
      { label: 'Self-hosting', href: '/guides/host-the-http-api-yourself/' },
      { label: 'Licenses', href: '/licenses/' },
    ],
  },
];
</script>

<template>
  <footer class="suils-footer">
    <div class="suils-footer-inner">
      <div class="suils-footer-top">
        <div class="suils-footer-brand">
          <a :href="withBase('/')" class="suils-footer-logo">
            <img :src="withBase('/logo.png')" alt="Suils" />
          </a>
          <p class="suils-footer-tagline">
            Deterministic avatars, self-hosted. 175 in-house styles, one URL.
          </p>
        </div>
        <div class="suils-footer-cols">
          <div v-for="col in columns" :key="col.title" class="suils-footer-col">
            <h4>{{ col.title }}</h4>
            <a
              v-for="link in col.links"
              :key="link.label"
              :href="link.external ? link.href : withBase(link.href)"
              :target="link.external ? '_blank' : undefined"
              :rel="link.external ? 'noopener' : undefined"
              >{{ link.label }}</a
            >
          </div>
        </div>
      </div>
      <div class="suils-footer-bottom">
        <span>© 2026 Suils. All avatar styles &amp; UI © Suils.</span>
        <span>Deterministic avatars · MIT</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.suils-footer {
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-alt);
}

.suils-footer-inner {
  max-width: 1152px;
  margin: 0 auto;
  padding: 48px 24px 28px;
}

.suils-footer-top {
  display: flex;
  justify-content: space-between;
  gap: 48px;
  flex-wrap: wrap;
  padding-bottom: 32px;
}

.suils-footer-brand {
  max-width: 320px;
}

.suils-footer-logo img {
  height: 28px;
  width: auto;
}

.suils-footer-tagline {
  margin: 12px 0 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.suils-footer-cols {
  display: flex;
  gap: 56px;
  flex-wrap: wrap;
}

.suils-footer-col h4 {
  margin: 0 0 14px;
  font-family: var(--suils-arcade);
  font-size: 9px;
  font-weight: 400;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--vp-c-brand-1);
}

.suils-footer-col a {
  display: block;
  margin-bottom: 10px;
  font-size: 14px;
  color: var(--vp-c-text-2);
  text-decoration: none;
  transition: color 0.15s;
}

.suils-footer-col a:hover {
  color: var(--vp-c-brand-1);
}

.suils-footer-bottom {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  border-top: 1px solid var(--vp-c-divider);
  padding-top: 20px;
  font-size: 13px;
  color: var(--vp-c-text-3);
}

@media (max-width: 640px) {
  .suils-footer-top {
    flex-direction: column;
    gap: 32px;
  }
}
</style>
