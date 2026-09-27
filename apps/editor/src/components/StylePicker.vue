<script setup lang="ts">
import { computed, ref } from 'vue';
import useMainStore from '@/stores/main';

const store = useMainStore();
const query = ref('');

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return store.styleList;
  return store.styleList.filter((s) => s.name.includes(q));
});
</script>

<template>
  <div class="picker">
    <div class="picker-header">
      <div class="picker-title">
        <h1>Roster</h1>
        <span class="count">{{ filtered.length }}</span>
      </div>
      <label class="search">
        <span class="search-icon" aria-hidden="true">⌕</span>
        <input v-model="query" type="text" placeholder="Search class…" spellcheck="false" />
      </label>
    </div>

    <div class="grid">
      <button
        v-for="style in filtered"
        :key="style.name"
        class="tile"
        :class="{ 'tile-active': style.active }"
        :title="style.name"
        @click="store.selectStyle(style.name)"
      >
        <img :src="style.previewUrl" :alt="style.name" loading="lazy" width="112" height="112" />
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.picker {
  height: 100%;
  overflow-y: auto;
  padding: 28px 32px 48px;
}

.picker-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 22px;
  flex-wrap: wrap;
}

.picker-title {
  display: flex;
  align-items: center;
  gap: 10px;

  h1 {
    font-family: var(--disp);
    font-size: 19px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--hi);
  }
  .count {
    font-size: 12px;
    font-weight: 600;
    color: var(--acc);
    background: var(--glow-soft);
    border: 1px solid var(--glow);
    border-radius: 6px;
    padding: 3px 9px;
  }
}

.search {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--surface);
  border: 1.5px solid var(--border);
  border-radius: 8px;
  padding: 10px 16px;
  min-width: 220px;

  &:focus-within { border-color: var(--violet); box-shadow: 0 0 14px var(--glow-soft); }

  &-icon { color: var(--subtle); font-size: 15px; }

  input {
    flex: 1;
    background: transparent;
    border: 0;
    outline: none;
    color: var(--hi);
    font-size: 14px;
  }
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(108px, 1fr));
  gap: 18px;
}

.tile {
  aspect-ratio: 1;
  border-radius: 10px;
  overflow: hidden;
  background: var(--elev);
  border: 1.5px solid var(--border);
  cursor: pointer;
  transition: transform 0.14s, border-color 0.14s;
  padding: 0;

  &:hover { transform: translateY(-3px); border-color: var(--green); }

  &-active {
    border-color: var(--green);
    border-width: 2px;
    box-shadow: 0 0 18px var(--glow);
  }

  img {
    width: 100%;
    height: 100%;
    display: block;
    border-radius: 8px;
  }
}
</style>
