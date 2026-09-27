<script setup lang="ts">
import Header from './components/Header.vue';
import EditorControls from './components/EditorControls.vue';
import StylePicker from './components/StylePicker.vue';
</script>

<template>
  <div class="app">
    <Header />
    <div class="app-body">
      <aside class="app-left">
        <EditorControls />
      </aside>
      <main class="app-right">
        <StylePicker />
      </main>
    </div>
  </div>
</template>

<style scoped lang="scss">
.app {
  display: flex;
  flex-direction: column;
  min-height: 100%;
  background: var(--bg);
}

.app-body {
  flex: 1;
  display: flex;
  align-items: stretch;
  min-height: 0;
}

.app-left {
  width: 460px;
  flex-shrink: 0;
  background: var(--surface);
  border-right: 1px solid var(--border);
}

.app-right {
  flex: 1;
  min-width: 0;
  background: var(--bg);
}

@media (max-width: 900px) {
  .app-body {
    flex-direction: column;
  }
  .app-left {
    width: 100%;
    border-right: 0;
    border-bottom: 1px solid var(--border);
  }
}
</style>
