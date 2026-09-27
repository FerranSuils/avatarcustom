<script setup lang="ts">
import { withBase } from 'vitepress';
import type { Component } from 'vue';

defineProps<{
  highlights: {
    icon: Component;
    title: string;
    description: string;
    color: string;
    link: string;
  }[];
}>();

function isExternal(link: string): boolean {
  return /^https?:\/\//.test(link);
}

function resolveHref(link: string): string {
  return isExternal(link) ? link : withBase(link);
}
</script>

<template>
  <div class="docs-highlights">
    <a
      v-for="item in highlights"
      :key="item.title"
      :href="resolveHref(item.link)"
      :target="isExternal(item.link) ? '_blank' : undefined"
      :rel="isExternal(item.link) ? 'noopener' : undefined"
      class="docs-highlights-card"
    >
      <span
        class="docs-highlights-icon"
        :style="{ color: item.color, background: `color-mix(in srgb, ${item.color} 14%, transparent)` }"
      >
        <component :is="item.icon" :size="22" />
      </span>
      <h3>{{ item.title }}</h3>
      <p>{{ item.description }}</p>
    </a>
  </div>
</template>

<style scoped>
.docs-highlights {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
  margin: 24px 0;
}

.docs-highlights-card {
  display: block;
  border: 1.5px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  padding: 22px;
  text-decoration: none;
  transition: border-color 0.15s, transform 0.15s, box-shadow 0.15s;
}

.docs-highlights-card:hover {
  border-color: var(--vp-c-brand-2);
  transform: translateY(-2px);
  box-shadow: 0 0 14px var(--suils-glow-soft);
}

.docs-highlights-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 10px;
}

.docs-highlights-card h3 {
  margin: 12px 0 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  border: none;
  padding: 0;
}

.docs-highlights-card p {
  margin: 6px 0 0;
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}
</style>
