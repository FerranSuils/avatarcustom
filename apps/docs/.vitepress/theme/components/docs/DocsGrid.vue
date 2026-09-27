<script setup lang="ts">
defineProps<{
  items: { title: string; description: string; badge?: string }[];
}>();
</script>

<template>
  <div class="docs-grid">
    <div v-for="item in items" :key="item.title" class="docs-grid-card">
      <div class="docs-grid-head">
        <h3>{{ item.title }}</h3>
        <span v-if="item.badge" class="docs-grid-badge">{{ item.badge }}</span>
      </div>
      <p>{{ item.description }}</p>
    </div>
  </div>
</template>

<style scoped>
.docs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 14px;
  margin: 20px 0;
}

.docs-grid-card {
  border: 1.5px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  padding: 18px 20px;
  transition: border-color 0.15s, transform 0.15s, box-shadow 0.15s;
}

.docs-grid-card:hover {
  border-color: var(--vp-c-brand-2);
  transform: translateY(-2px);
  box-shadow: 0 0 14px var(--suils-glow-soft);
}

.docs-grid-head {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.docs-grid-card h3 {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  border: none;
  padding: 0;
}

.docs-grid-badge {
  font-size: 11px;
  font-weight: 600;
  color: var(--vp-c-brand-3);
  background: rgba(61, 214, 140, 0.12);
  border: 1px solid rgba(61, 214, 140, 0.35);
  border-radius: 999px;
  padding: 2px 8px;
}

.docs-grid-card p {
  margin: 8px 0 0;
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}
</style>
