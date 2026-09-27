import { fileURLToPath, URL } from 'node:url';
import { execSync } from 'node:child_process';

import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

const commitHash = (
  process.env.GIT_REV ?? execSync('git rev-parse --short HEAD').toString()
).slice(0, 7);

// https://vitejs.dev/config/
export default defineConfig({
  // Base public path. Defaults to '/' for local dev; set VITE_BASE (e.g.
  // '/editor/') when the built app is served under a sub-path behind a proxy.
  base: process.env.VITE_BASE ?? '/',
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  define: {
    __suilsEditorVersion: JSON.stringify(
      `${new Date().toISOString().split('T')[0]}-${commitHash}`,
    ),
  },
});
