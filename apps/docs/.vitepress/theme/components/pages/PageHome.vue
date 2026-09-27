<script setup lang="ts">
import { withBase } from 'vitepress';

const API = 'https://avatars.suils.es';
const heroStrip = [
  ['unicorn', 'Anna'], ['zeus', 'Leo'], ['kawaii', 'Mia'], ['cat', 'Max'],
  ['samurai', 'Zoe'], ['glitch', 'Kai'], ['robot', 'Sam'], ['mermaid', 'Ivy'],
  ['ninja', 'Rex'], ['phoenix', 'Nova'],
];
const useCases = [
  { t: 'User profiles', d: 'Consistent, friendly avatars for every new signup — no upload required.', g: 'a' },
  { t: 'Chat & comments', d: 'Instantly recognizable identities across threads and DMs.', g: 'b' },
  { t: 'Gaming', d: 'Unique player and NPC faces generated from any ID.', g: 'c' },
  { t: 'Forums & community', d: 'Give every member a face from just their username.', g: 'd' },
  { t: 'Teams & dashboards', d: 'Distinct avatars for seats, bots and services.', g: 'e' },
  { t: 'Placeholders', d: 'Deterministic fallback pictures when users skip the upload.', g: 'f' },
];
function preview(style: string, seed: string, size = 180) {
  return `${API}/${style}/svg?seed=${encodeURIComponent(seed)}&size=${size}`;
}
</script>

<template>
  <div class="home">
    <!-- HERO -->
    <section class="home-hero">
      <span class="home-badge"><span class="home-badge-dot" />TUTORIAL MODE — 175 STYLES</span>
      <h1 class="home-title">The game manual<br />for <span class="home-accent">avatars by URL</span>.</h1>
      <p class="home-lead">
        One deterministic HTTP API for 175 in-house avatar styles. Same seed, same
        face — every platform, every time. Drop-in SVG &amp; raster, no accounts,
        no tracking.
      </p>
      <div class="home-cta">
        <a class="home-btn home-btn-primary" :href="withBase('/introduction/')">▶ Start tutorial</a>
        <a class="home-btn home-btn-secondary" :href="withBase('/styles/')">Full roster</a>
      </div>
      <div class="home-strip">
        <a
          v-for="([style, seed]) in heroStrip"
          :key="style"
          class="home-tile"
          :href="`${API}/${style}/svg?seed=${seed}`"
          :title="style"
          target="_blank"
          rel="noopener"
        >
          <img :src="preview(style, seed, 160)" :alt="style" width="84" height="84" loading="eager" />
        </a>
      </div>
    </section>

    <!-- USE CASES -->
    <section class="home-section home-surface">
      <div class="home-wrap">
        <div class="home-head">
          <span class="home-eyebrow">WORLD 01 — USE CASES</span>
          <h2 class="home-h2">Built for every application.</h2>
          <p class="home-sub">Wherever an identity needs a face, Suils fills it — deterministically.</p>
        </div>
        <div class="home-grid">
          <div v-for="c in useCases" :key="c.t" class="home-card">
            <span class="home-icon" :data-g="c.g" />
            <h3 class="home-card-title">{{ c.t }}</h3>
            <p class="home-card-desc">{{ c.d }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- DETERMINISM BAND -->
    <section class="home-section">
      <div class="home-wrap home-band">
        <h2 class="home-h2 home-center">Same seed. Same avatar. <span class="home-accent">Every time.</span></h2>
        <div class="home-demo">
          <span class="home-pill">seed = "Anna"</span>
          <span class="home-arrow">→</span>
          <img class="home-demo-avatar" :src="preview('suils', 'Anna', 160)" alt="suils Anna" width="72" height="72" />
          <span class="home-arrow">→</span>
          <span class="home-pill">svg · png · json</span>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="home-section home-surface">
      <div class="home-wrap home-final">
        <h2 class="home-h2 home-center">Self-host it in minutes.</h2>
        <p class="home-sub home-center">Free and open. Your styles, your brand, your infrastructure.</p>
        <div class="home-cta home-center-flex">
          <a class="home-btn home-btn-primary" href="https://avatars.suils.es/editor" target="_blank" rel="noopener">Open the editor</a>
          <a class="home-btn home-btn-secondary" :href="withBase('/introduction/')">Read the API docs</a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
.home {
  --v: #3dd68c;
  --c: #3dd68c;
  --grad: #3dd68c;
}
.home-wrap { max-width: 1160px; margin: 0 auto; padding: 0 32px; }

/* hero */
.home-hero {
  text-align: center;
  padding: 88px 32px 64px;
  max-width: 900px;
  margin: 0 auto;
}
.home-badge {
  display: inline-flex; align-items: center; gap: 10px;
  font-family: var(--suils-arcade); font-size: 10px;
  color: var(--vp-c-brand-1);
}
.home-badge-dot { width: 8px; height: 8px; border-radius: 2px; background: var(--c); box-shadow: 0 0 8px var(--suils-glow); }
.home-title {
  font-size: 50px; line-height: 1.12; letter-spacing: 0.01em; font-weight: 800;
  text-transform: uppercase;
  margin: 24px 0 0; color: var(--vp-c-text-1);
}
.home-accent { color: var(--vp-c-brand-1); text-shadow: 0 0 22px var(--suils-glow); }
.home-lead {
  color: var(--vp-c-text-2); font-size: 18px; line-height: 1.55;
  max-width: 640px; margin: 22px auto 0;
}
.home-cta { display: flex; gap: 14px; justify-content: center; margin-top: 30px; flex-wrap: wrap; }
.home-center-flex { justify-content: center; }
.home-btn {
  display: inline-flex; align-items: center; padding: 14px 26px; border-radius: 10px 2px 10px 2px;
  font-weight: 700; font-size: 15px; letter-spacing: 0.09em; text-transform: uppercase;
  text-decoration: none; border: 1.5px solid transparent;
  transition: 0.15s;
}
.home-btn-primary { background: var(--grad); color: #06130b; box-shadow: 0 0 20px var(--suils-glow); }
.home-btn-primary:hover { filter: brightness(1.08); }
.home-btn-secondary { background: var(--vp-c-bg-soft); border-color: rgba(61, 214, 140, 0.5); color: var(--vp-c-text-1); }
.home-btn-secondary:hover { border-color: var(--c); box-shadow: 0 0 14px var(--suils-glow-soft); }
.home-strip { display: flex; gap: 13px; justify-content: center; flex-wrap: wrap; margin-top: 44px; }
.home-tile {
  width: 84px; height: 84px; border-radius: 10px; overflow: hidden;
  background: var(--vp-c-bg-soft); border: 1.5px solid var(--vp-c-border);
  transition: transform 0.15s, border-color 0.15s;
}
.home-tile:hover { transform: translateY(-4px); border-color: var(--c); box-shadow: 0 0 14px var(--suils-glow-soft); }
.home-tile img { width: 100%; height: 100%; border-radius: 8px; }

/* sections */
.home-surface { background: var(--vp-c-bg-alt); border-top: 1px solid var(--vp-c-border); border-bottom: 1px solid var(--vp-c-border); }
.home-section { padding: 76px 0; }
.home-head { text-align: center; margin-bottom: 44px; }
.home-eyebrow { color: var(--vp-c-brand-1); font-family: var(--suils-arcade); font-size: 10px; letter-spacing: 0.06em; text-transform: uppercase; }
.home-h2 { font-size: 30px; letter-spacing: 0.02em; font-weight: 800; text-transform: uppercase; margin: 14px 0 0; color: var(--vp-c-text-1); }
.home-center { text-align: center; }
.home-sub { color: var(--vp-c-text-2); font-size: 17px; margin: 12px 0 0; }

/* use-case grid */
.home-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.home-card {
  background: var(--vp-c-bg-soft); border: 1.5px solid var(--vp-c-border);
  border-radius: 12px; padding: 26px;
  transition: border-color 0.15s, transform 0.15s;
}
.home-card:hover { border-color: var(--c); transform: translateY(-2px); box-shadow: 0 0 16px var(--suils-glow-soft); }
.home-icon { display: block; width: 46px; height: 46px; border-radius: 10px; margin-bottom: 14px; }
.home-icon[data-g='a'] { background: var(--grad); box-shadow: 0 0 12px var(--suils-glow); }
.home-icon[data-g='b'] { background: #4dd8ff; }
.home-icon[data-g='c'] { background: #ffc94d; }
.home-icon[data-g='d'] { background: #ff5c7a; }
.home-icon[data-g='e'] { background: #b18cff; }
.home-icon[data-g='f'] { background: linear-gradient(90deg, #ffc94d, #ff5c7a); }
.home-card-title { font-size: 18px; font-weight: 600; color: var(--vp-c-text-1); margin: 0 0 8px; }
.home-card-desc { color: var(--vp-c-text-2); font-size: 14px; line-height: 1.55; margin: 0; }

/* band */
.home-band { text-align: center; }
.home-demo { display: flex; align-items: center; justify-content: center; gap: 18px; flex-wrap: wrap; margin-top: 28px; }
.home-pill {
  background: var(--vp-c-bg-soft); border: 1.5px solid var(--vp-c-border);
  border-radius: 8px; padding: 12px 16px; font-size: 14px; color: var(--vp-c-text-1);
  font-family: var(--suils-code);
}
.home-arrow { color: var(--vp-c-text-3); font-size: 22px; }
.home-demo-avatar { width: 72px; height: 72px; border-radius: 10px; border: 1.5px solid rgba(61, 214, 140, 0.5); box-shadow: 0 0 16px var(--suils-glow-soft); }

.home-final { text-align: center; }

@media (max-width: 860px) {
  .home-title { font-size: 40px; }
  .home-grid { grid-template-columns: 1fr; }
}
</style>
