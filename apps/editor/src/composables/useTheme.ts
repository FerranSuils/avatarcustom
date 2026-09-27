import { ref } from 'vue';

export type Theme = 'dark' | 'light';
const KEY = 'suils-theme';

function initial(): Theme {
  try {
    const stored = localStorage.getItem(KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    /* ignore */
  }
  return 'dark';
}

const theme = ref<Theme>(initial());

function apply(value: Theme) {
  document.documentElement.setAttribute('data-theme', value);
}
apply(theme.value);

/** Reactive light/dark theme, persisted to localStorage. Dark is the default. */
export function useTheme() {
  function toggle() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(KEY, theme.value);
    } catch {
      /* ignore */
    }
    apply(theme.value);
  }
  return { theme, toggle };
}
