<script setup lang="ts">
defineProps<{
  url: string;
}>();
</script>

<template>
  <div class="browser-preview">
    <div class="browser-preview-bar">
      <span class="browser-preview-dots">
        <i /><i /><i />
      </span>
      <a :href="url" target="_blank" rel="noopener" class="browser-preview-url">
        {{ url }}
      </a>
    </div>
    <a :href="url" target="_blank" rel="noopener" class="browser-preview-body">
      <img :src="url" width="94" height="94" alt="Avatar preview" loading="lazy" />
    </a>
  </div>
</template>

<style scoped>
.browser-preview {
  margin: 16px 0;
  border: 1.5px solid rgba(61, 214, 140, 0.3);
  border-radius: 12px;
  overflow: hidden;
  background: var(--vp-c-bg);
  box-shadow: 0 0 24px var(--suils-glow-soft);
}

.browser-preview-bar {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 16px;
  background: var(--vp-c-bg-soft);
  border-bottom: 1px solid var(--vp-c-divider);
}

.browser-preview-dots {
  display: inline-flex;
  gap: 6px;
  flex-shrink: 0;
}

.browser-preview-dots i {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--vp-c-text-3);
  opacity: 0.55;
}

.browser-preview-dots i:nth-child(1) {
  background: #ff5c7a;
}
.browser-preview-dots i:nth-child(2) {
  background: #f5c451;
}
.browser-preview-dots i:nth-child(3) {
  background: #3dd68c;
}

.browser-preview-url {
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
  color: var(--vp-c-text-2);
  text-decoration: none;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.browser-preview-url:hover {
  color: var(--vp-c-brand-1);
}

.browser-preview-body {
  display: block;
  padding: 20px;
  line-height: 0;
}

.browser-preview-body img {
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
}
</style>
