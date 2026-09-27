import { defineStore } from 'pinia';
import { computed } from 'vue';
import { useLocalStorage, useStorage } from '@vueuse/core';
import { CUSTOM_STYLES } from '@/config/styles';
import getCustomApiUrl from '@/utils/getCustomApiUrl';

type StyleOptions = { seed: string; backgroundColor: string };
type OptionsCollection = Record<string, StyleOptions>;

const useMainStore = defineStore('main', () => {
  const selectedStyleName = useLocalStorage<string>('suils_editor_style', 'suils');

  // Per-style seed + background, persisted. Seeded with a visible default so the
  // preview and picker thumbnails always show something.
  const defaults: OptionsCollection = {};
  for (const name of CUSTOM_STYLES) {
    defaults[name] = { seed: 'Suils', backgroundColor: '' };
  }

  const optionsCollection = useStorage<OptionsCollection>(
    `suils_editor_options_${__suilsEditorVersion}`,
    defaults,
    undefined,
    { mergeDefaults: true },
  );

  const selectedOptions = computed({
    get: () =>
      optionsCollection.value[selectedStyleName.value] ?? {
        seed: 'Suils',
        backgroundColor: '',
      },
    set: (value: StyleOptions) => {
      optionsCollection.value[selectedStyleName.value] = value;
    },
  });

  const customSeed = computed({
    get: () => selectedOptions.value?.seed || 'Suils',
    set: (value: string) => {
      selectedOptions.value = { ...selectedOptions.value, seed: value };
    },
  });

  const customBackgroundColor = computed({
    get: () => selectedOptions.value?.backgroundColor ?? '',
    set: (value: string) => {
      selectedOptions.value = {
        ...selectedOptions.value,
        backgroundColor: value.replace(/^#/, ''),
      };
    },
  });

  /** All styles for the picker grid, each with a stable "Suils" thumbnail. */
  const styleList = computed(() =>
    CUSTOM_STYLES.map((name) => ({
      name,
      active: selectedStyleName.value === name,
      previewUrl: getCustomApiUrl(name, { seed: 'Suils', size: 128, format: 'svg' }),
    })),
  );

  /** Live preview URL for the selected style at the current seed + background. */
  const previewUrl = computed(() =>
    getCustomApiUrl(selectedStyleName.value, {
      seed: customSeed.value,
      backgroundColor: customBackgroundColor.value,
      size: 400,
      format: 'svg',
    }),
  );

  function selectStyle(name: string) {
    selectedStyleName.value = name;
  }

  function shuffleSeed() {
    customSeed.value = Math.random().toString(36).slice(2, 10);
  }

  async function downloadPng(size = 512) {
    const url = getCustomApiUrl(selectedStyleName.value, {
      seed: customSeed.value,
      backgroundColor: customBackgroundColor.value,
      size,
      format: 'png',
    });
    const res = await fetch(url);
    const blob = await res.blob();
    const href = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = href;
    link.download = `${selectedStyleName.value}-${customSeed.value || 'suils'}.png`;
    link.click();
    link.remove();
    URL.revokeObjectURL(href);
  }

  return {
    selectedStyleName,
    customSeed,
    customBackgroundColor,
    styleList,
    previewUrl,
    selectStyle,
    shuffleSeed,
    downloadPng,
  };
});

export default useMainStore;
