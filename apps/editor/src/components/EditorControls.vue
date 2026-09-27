<script setup lang="ts">
import { computed } from 'vue';
import useMainStore from '@/stores/main';

const store = useMainStore();

const seedInput = computed({
  get: () => store.customSeed,
  set: (value: string) => (store.customSeed = value),
});

// Preset background swatches. '' means a transparent background.
const swatches = [
  '',
  '3DD68C',
  '2AA36B',
  'A7F3D0',
  'FF5C7A',
  'F5C451',
  'd1fae5',
  'ffd5dc',
  'bbf7d0',
];

const activeBg = computed(() => store.customBackgroundColor);

function pickBg(hex: string) {
  store.customBackgroundColor = hex;
}

const colorInput = computed({
  get: () => (store.customBackgroundColor ? `#${store.customBackgroundColor}` : '#3DD68C'),
  set: (value: string) => (store.customBackgroundColor = value),
});
</script>

<template>
  <div class="controls">
    <div class="preview">
      <img :src="store.previewUrl" alt="Avatar preview" class="preview-img" />
    </div>

    <div class="field">
      <span class="field-label">Player name / Seed</span>
      <div class="seed">
        <input
          v-model="seedInput"
          type="text"
          class="seed-input"
          placeholder="Type a seed…"
          spellcheck="false"
          autocomplete="off"
        />
        <button class="seed-shuffle" aria-label="Shuffle seed" @click="store.shuffleSeed()">⟳</button>
      </div>
    </div>

    <div class="field">
      <span class="field-label">Arena / Background</span>
      <div class="swatches">
        <button
          v-for="hex in swatches"
          :key="hex || 'transparent'"
          class="swatch"
          :class="{ 'swatch-active': activeBg === hex, 'swatch-transparent': hex === '' }"
          :style="hex ? { background: `#${hex}` } : {}"
          :aria-label="hex ? `#${hex}` : 'Transparent'"
          @click="pickBg(hex)"
        />
        <label class="swatch swatch-custom" aria-label="Custom color">
          <input v-model="colorInput" type="color" />
          <span>+</span>
        </label>
      </div>
    </div>

    <div class="spacer" />

    <button class="download" @click="store.downloadPng()">↓ Save character</button>
  </div>
</template>

<style scoped lang="scss">
.controls {
  display: flex;
  flex-direction: column;
  gap: 24px;
  height: 100%;
  padding: 32px;
}

.preview {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface);
  border: 1.5px solid var(--glow);
  border-radius: 12px;
  box-shadow: 0 0 30px var(--glow-soft);
  aspect-ratio: 4 / 3;

  &-img {
    width: 66%;
    max-width: 220px;
    border-radius: 14px;
    border: 2px solid var(--green);
  }
}

.field {
  display: flex;
  flex-direction: column;
  gap: 10px;

  &-label {
    font-family: var(--arcade);
    font-size: 9px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--subtle);
  }
}

.seed {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--surface);
  border: 1.5px solid var(--border);
  border-radius: 8px;
  padding: 0 6px 0 16px;

  &:focus-within {
    border-color: var(--violet);
    box-shadow: 0 0 14px var(--glow-soft);
  }

  &-input {
    flex: 1;
    background: transparent;
    border: 0;
    outline: none;
    color: var(--hi);
    font-family: var(--code);
    font-size: 15px;
    padding: 12px 0;
  }

  &-shuffle {
    color: var(--muted);
    font-size: 16px;
    padding: 6px 8px;
    border-radius: 7px;
    &:hover { color: var(--hi); background: var(--elev); }
  }
}

.swatches {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.swatch {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  border: 1.5px solid var(--border);
  cursor: pointer;
  position: relative;

  &-active {
    border-color: var(--violet);
    box-shadow: 0 0 12px var(--glow);
  }
  &-transparent {
    background:
      linear-gradient(45deg, var(--elev) 25%, transparent 25%) 0 0 / 12px 12px,
      linear-gradient(-45deg, var(--elev) 25%, transparent 25%) 0 0 / 12px 12px;
    background-color: var(--surface);
  }
  &-custom {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--elev);
    color: var(--muted);
    font-size: 18px;
    input {
      position: absolute;
      inset: 0;
      opacity: 0;
      cursor: pointer;
    }
  }
}

.spacer { flex: 1; }

.download {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  border-radius: 10px 2px 10px 2px;
  background: var(--grad);
  color: var(--ink);
  font-family: var(--body);
  font-weight: 700;
  font-size: 15px;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  box-shadow: 0 0 22px var(--glow);
  cursor: pointer;
  &:hover { filter: brightness(1.07); transform: translateY(-1px); }
}
</style>
