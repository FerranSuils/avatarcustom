<script setup lang="ts">
import useMainStore from '@/stores/main';
import { useTheme } from '@/composables/useTheme';

const store = useMainStore();
const { theme, toggle } = useTheme();

// Served by the gateway at the site root (see docker/web.Dockerfile). Bound
// dynamically so Vite doesn't try to resolve it as a build-time asset.
const logoUrl = '/logo.png';
</script>

<template>
  <header class="header">
    <a class="brand" href="/" aria-label="Suils">
      <img class="brand-img" :src="logoUrl" alt="Suils" />
      <span class="brand-sub">CHARACTER CREATOR</span>
    </a>

    <div class="header-actions">
      <button
        class="btn btn-icon"
        :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
        @click="toggle"
      >
        {{ theme === 'dark' ? '🌙' : '☀️' }}
      </button>
      <button class="btn btn-secondary" @click="store.shuffleSeed()">
        <span aria-hidden="true">⟳</span> Random
      </button>
      <button class="btn btn-primary" @click="store.downloadPng()">↓ Save .png</button>
    </div>
  </header>
</template>

<style scoped lang="scss">
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  padding: 0 24px;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;

  &-img {
    height: 28px;
    width: auto;
    display: block;
    filter: drop-shadow(0 0 10px var(--glow-soft));
  }
  &-sub {
    font-family: var(--arcade);
    font-size: 9px;
    color: var(--muted);
    letter-spacing: 0.06em;
  }
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-family: var(--body);
  font-weight: 700;
  font-size: 14px;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  border-radius: 8px 2px 8px 2px;
  padding: 10px 18px;
  cursor: pointer;
  border: 1.5px solid transparent;
  color: var(--hi);
  transition: 0.15s;
}
.btn-icon {
  padding: 0;
  width: 38px;
  height: 38px;
  justify-content: center;
  font-size: 15px;
  background: var(--elev);
  border-color: var(--border);
  border-radius: 8px;
  &:hover {
    border-color: var(--acc);
  }
}
.btn-secondary {
  background: var(--elev);
  border-color: var(--border);
  &:hover {
    border-color: var(--green);
    box-shadow: 0 0 14px var(--glow-soft);
  }
}
.btn-primary {
  background: var(--grad);
  color: var(--ink);
  box-shadow: 0 0 18px var(--glow);
  &:hover {
    filter: brightness(1.07);
    transform: translateY(-1px);
  }
}
</style>
