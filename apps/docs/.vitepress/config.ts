import * as path from 'node:path';
import { defineConfig, type HeadConfig } from 'vitepress';

import sidebarDocs from './config/sidebarDocs';

// The site is served under DOCS_BASE (e.g. '/docs/'). Head asset hrefs are
// emitted at build time, so prefix them with the base manually.
const BASE = process.env.DOCS_BASE ?? '/';
const asset = (p: string) => `${BASE.replace(/\/$/, '')}${p}`;

export default defineConfig({
  base: BASE,
  title: 'Suils',
  // Dark is the default; the nav appearance switch toggles to light.
  appearance: 'dark',
  // The catalog is API-driven (no per-style doc pages); skip the dead-link
  // check so links to the live app don't fail the build.
  ignoreDeadLinks: true,
  description:
    'Suils is a self-hosted, deterministic avatar API with 175 in-house avatar styles. Generate profile pictures and placeholder avatars for any project — SVG & raster from any URL.',
  head: [
    // Most pages load avatars from the HTTP API; warming up the connection
    // hides the DNS/TLS latency. Plain <img> requests (no CORS), so the hint
    // must not carry a crossorigin attribute.
    ['link', { rel: 'preconnect', href: 'https://avatars.suils.es' }],
    ['link', { rel: 'icon', type: 'image/png', href: asset('/favicon-96x96.png'), sizes: '96x96' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: asset('/apple-touch-icon.png') }],
    ['meta', { name: 'apple-mobile-web-app-title', content: 'Suils' }],
    ['link', { rel: 'manifest', href: asset('/site.webmanifest') }],
    ['meta', { property: 'og:site_name', content: 'Suils' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    [
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Suils',
        url: 'https://avatars.suils.es',
        description:
          'Suils is a self-hosted, deterministic Avatar API. Generate unique SVG avatars and profile pictures with 175 in-house styles — privacy-focused and self-hostable.',
      }),
    ],
  ],
  srcDir: path.join(__dirname, '..', 'pages'),
  transformHead: (ctx) => {
    const result: HeadConfig[] = [];

    // Preload the self-hosted body font so the first paint doesn't wait a
    // full round trip after the CSS arrives. Font preloads always need
    // `crossorigin`, even for same-origin requests.
    const bodyFont = ctx.assets.find((a) =>
      /rajdhani-latin-500-normal\.[\w-]+\.woff2$/.test(a),
    );
    if (bodyFont) {
      result.push([
        'link',
        {
          rel: 'preload',
          href: bodyFont,
          as: 'font',
          type: 'font/woff2',
          crossorigin: '',
        },
      ]);
    }

    if (ctx.pageData.relativePath) {
      const canonicalPath = ctx.pageData.relativePath
        .replace('index.md', '')
        .replace(/\.md$/, '');
      const canonicalUrl = `https://avatars.suils.es/docs/${canonicalPath}`;

      result.push(['link', { rel: 'canonical', href: canonicalUrl }]);

      if (canonicalPath.startsWith('legal/legal-notice')) {
        result.push(['meta', { name: 'robots', content: 'noindex, nofollow' }]);
      }

      const pageTitle =
        ctx.pageData.frontmatter.title || ctx.pageData.title || 'Suils';
      const pageDescription =
        ctx.pageData.frontmatter.description ||
        ctx.pageData.description ||
        'Suils is a self-hosted, deterministic avatar API with 175 in-house avatar styles.';

      result.push(
        ['meta', { property: 'og:title', content: pageTitle }],
        ['meta', { property: 'og:description', content: pageDescription }],
        ['meta', { property: 'og:url', content: canonicalUrl }],
        ['meta', { name: 'twitter:title', content: pageTitle }],
        ['meta', { name: 'twitter:description', content: pageDescription }],
      );
    }

    return result;
  },
  vite: {
    resolve: {
      alias: {
        '@theme': path.resolve(__dirname, 'theme'),
      },
    },
  },
  themeConfig: {
    logo: '/logo.png',
    siteTitle: '',
    externalLinkIcon: true,
    search: {
      provider: 'local',
    },
    nav: [
      {
        text: 'Docs',
        link: '/introduction/',
        activeMatch: '^/(introduction|getting-started|how-to-use|guides)',
      },
      { text: 'Styles', link: '/styles/', activeMatch: '^/styles' },
      { text: 'Editor', link: 'https://avatars.suils.es/editor' },
      { text: 'API', link: 'https://avatars.suils.es' },
    ],
    outline: [2, 2],
    socialLinks: [],
    sidebar: {
      '/introduction/': sidebarDocs,
      '/getting-started/': sidebarDocs,
      '/how-to-use/': sidebarDocs,
      '/guides/': sidebarDocs,
      '/licenses/': sidebarDocs,
    },
  },
  sitemap: {
    hostname: 'https://avatars.suils.es/docs/',
  },
});
