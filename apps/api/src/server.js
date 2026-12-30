/*!
 * Suils HTTP API
 *
 * A tiny HTTP server that turns a seed into an avatar. Every style is a
 * seed-composed, hand-authored Suils style from ./custom. SVG and JSON are
 * rendered natively; raster formats (png/jpg/webp/avif) are rasterized from
 * the SVG with resvg + sharp.
 *
 *   GET /{style}/{format}?seed=Felix&size=256&backgroundColor=b6e3f4
 *
 * where {format} is one of: svg (default), png, jpg, jpeg, webp, avif, json.
 */

import http from 'node:http';
import fs from 'node:fs';
import { styles as CUSTOM } from './custom/index.js';
import { loadGrokCatalog } from './custom/realCatalog.js';

const HOST = process.env.HOST ?? '0.0.0.0';
const PORT = Number(process.env.PORT ?? 3000);
// Upper bound on the rendered pixel size for raster formats (guards memory).
const MAX_SIZE = Number(process.env.MAX_SIZE ?? 2048);
const CACHE_MAX_AGE = Number(process.env.CACHE_CONTROL_MAX_AGE ?? 86400);
const PUBLIC_BASE_URL = (process.env.PUBLIC_BASE_URL ?? '').replace(/\/+$/, '');
// Cosmetic host shown in the code examples on the landing page.
const DISPLAY_HOST = (PUBLIC_BASE_URL || 'https://avatars.suils.es').replace(/^https?:\/\//, '');

const RASTER_FORMATS = new Set(['png', 'jpg', 'jpeg', 'webp', 'avif']);
const MIME = {
  svg: 'image/svg+xml; charset=utf-8',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  avif: 'image/avif',
  json: 'application/json; charset=utf-8',
  html: 'text/html; charset=utf-8',
  text: 'text/plain; charset=utf-8',
};

// resvg + sharp are native modules. Import them lazily so the server still
// boots and serves SVG/JSON even if those binaries are absent.
let resvgPromise;
let sharpPromise;
const getResvg = () => (resvgPromise ??= import('@resvg/resvg-js'));
const getSharp = () => (sharpPromise ??= import('sharp'));

/**
 * Rasterizes an SVG string. The SVG already carries the requested width/height
 * (render() embeds `size`), so resvg only needs an explicit fit when a size is
 * given. JPG gets a white background (no alpha channel in JPEG).
 */
async function rasterize(svg, format, size) {
  const { renderAsync } = await getResvg();
  const rendered = await renderAsync(svg, {
    fitTo: size ? { mode: 'width', value: size } : { mode: 'original' },
    font: { loadSystemFonts: true },
  });
  const png = Buffer.from(rendered.asPng());
  if (format === 'png') return png;

  const sharp = (await getSharp()).default;
  const image = sharp(png);
  if (format === 'jpg' || format === 'jpeg') {
    image.flatten({ background: '#ffffff' });
  }
  const target = format === 'jpg' ? 'jpeg' : format;
  return image.toFormat(target).toBuffer();
}

// Every served style is a Suils custom style. Alphabetical for a tidy gallery.
const ALL_STYLE_NAMES = Object.keys(CUSTOM).sort();

// Brand assets: the Suils wordmark (wide) and the square favicon derived from
// it. Served at /logo.png and /favicon.png.
const LOGO = fs.readFileSync(new URL('./logo.png', import.meta.url));
const FAVICON = fs.readFileSync(new URL('./favicon.png', import.meta.url));

// ---------------------------------------------------------------------------
// HTTP handling
// ---------------------------------------------------------------------------

function send(res, status, type, body, { cache = false } = {}) {
  const headers = {
    'Content-Type': type,
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'X-Content-Type-Options': 'nosniff',
  };
  if (cache) headers['Cache-Control'] = `public, max-age=${CACHE_MAX_AGE}`;
  res.writeHead(status, headers);
  res.end(body);
}

const sendJson = (res, status, obj, opts) =>
  send(res, status, MIME.json, JSON.stringify(obj), opts);

/** Renders a Suils style: SVG/JSON natively, raster via resvg + sharp. */
async function handleAvatar(res, styleName, format, params) {
  if (format === 'catalog' && styleName === 'real') {
    const avatars = loadGrokCatalog().map(({ id, file, name, aliases, traits }) => ({
      id, file, name, aliases, traits,
    }));
    return sendJson(res, 200, { count: avatars.length, avatars });
  }

  if (format !== 'svg' && format !== 'json' && !RASTER_FORMATS.has(format)) {
    return sendJson(res, 400, {
      error: `Unknown format "${format}".`,
      formats: ['svg', 'png', 'jpg', 'jpeg', 'webp', 'avif', 'json'],
    });
  }

  const mod = CUSTOM[styleName];
  const seed = params.get('seed') ?? '';
  const size = params.has('size')
    ? Math.min(Math.max(Math.trunc(Number(params.get('size')) || 0), 1), MAX_SIZE)
    : undefined;
  const options = {
    size,
    backgroundColor: params.get('backgroundColor') ?? undefined,
  };

  try {
    // Optional module hooks: styles whose raster/json output cannot be produced
    // from a shared vector SVG (e.g. "real") implement these.
    if (format !== 'svg' && format !== 'json' && mod.renderRaster) {
      const buffer = await mod.renderRaster(seed, options, format, params);
      return send(res, 200, MIME[format], buffer, { cache: true });
    }
    if (format === 'json' && mod.renderJson) {
      const meta = await mod.renderJson(seed, params);
      return sendJson(res, 200, { style: styleName, seed, options: meta }, { cache: true });
    }

    const svg = await mod.render(seed, options, params);
    if (format === 'svg') return send(res, 200, MIME.svg, svg, { cache: true });
    if (format === 'json') {
      return send(res, 200, MIME.json, JSON.stringify({
        style: styleName,
        seed,
        options: mod.traits(seed),
        svg,
      }), { cache: true });
    }

    const buffer = await rasterize(svg, format, size);
    return send(res, 200, MIME[format], buffer, { cache: true });
  } catch (error) {
    return sendJson(res, 500, { error: String(error?.message ?? error) });
  }
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === 'OPTIONS') return send(res, 204, MIME.text, '');
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return sendJson(res, 405, { error: 'Method not allowed.' });
    }

    const url = new URL(req.url, 'http://localhost');
    const parts = url.pathname.split('/').filter(Boolean);

    if (parts.length === 0) {
      return send(res, 200, MIME.html, landingPage());
    }
    if (parts[0] === 'healthz') return send(res, 200, MIME.text, 'ok');
    if (parts[0] === 'favicon.ico') return send(res, 204, MIME.text, '');
    if (parts[0] === 'favicon.png') return send(res, 200, MIME.png, FAVICON, { cache: true });
    if (parts[0] === 'logo.png') return send(res, 200, MIME.png, LOGO, { cache: true });
    if (parts[0] === 'styles' && parts.length === 1) {
      return sendJson(res, 200, { styles: ALL_STYLE_NAMES }, { cache: true });
    }
    if (parts.length > 2) return sendJson(res, 404, { error: 'Not found.' });

    const styleName = parts[0];
    const format = (parts[1] ?? 'svg').toLowerCase();
    if (CUSTOM[styleName]) {
      return await handleAvatar(res, styleName, format, url.searchParams);
    }
    return sendJson(res, 404, {
      error: `Unknown style "${styleName}".`,
      styles: ALL_STYLE_NAMES,
    });
  } catch (error) {
    return sendJson(res, 500, { error: String(error?.message ?? error) });
  }
});

// ---------------------------------------------------------------------------
// Branding + landing page
// ---------------------------------------------------------------------------

/** Inline brand image (the Suils wordmark PNG served at /logo.png). */
function logoLockup(heightPx) {
  return `<img class="logo-img" src="./logo.png" alt="Suils" style="height:${heightPx}px;width:auto;display:block" />`;
}

/** Dark/techy landing page: hero, usage, live style gallery, footer. */
function landingPage() {
  const heroStyles = [
    ['unicorn', 'Anna'], ['zeus', 'Leo'], ['kawaii', 'Mia'],
    ['cat', 'Max'], ['samurai', 'Zoe'], ['glitch', 'Kai'],
    ['robot', 'Sam'], ['mermaid', 'Ivy'], ['ninja', 'Rex'],
  ].filter(([s]) => CUSTOM[s]);

  const heroTiles = heroStyles
    .map(([s, seed], i) => `<a class="htile${i === 0 ? ' htile-sel' : ''}" href="./${s}/svg?seed=${seed}" title="${s}"><img loading="eager" width="116" height="116" src="./${s}/svg?seed=${seed}&size=180" alt="${s}" />${i === 0 ? '<span class="p1">P1</span>' : ''}</a>`)
    .join('');

  const cards = ALL_STYLE_NAMES
    .map((name) => `<a class="card" href="./${name}/svg?seed=Suils" title="${name}"><img loading="lazy" width="88" height="88" src="./${name}/svg?seed=Suils&size=132" alt="${name}" /><span>${name}</span></a>`)
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Suils — Avatar API</title>
  <meta name="description" content="Suils is a self-hosted, deterministic avatar API with ${ALL_STYLE_NAMES.length} in-house styles. Same seed, same face — SVG & raster from any URL." />
  <link rel="icon" type="image/png" href="./favicon.png" />
  <script>try{var _t=localStorage.getItem('suils-theme');if(_t)document.documentElement.setAttribute('data-theme',_t);}catch(e){}</script>
  <style>
    @font-face{font-family:'Orbitron';src:url('/fonts/orbitron.woff2') format('woff2');font-weight:400 900;font-display:swap;}
    @font-face{font-family:'Rajdhani';src:url('/fonts/rajdhani-500.woff2') format('woff2');font-weight:500;font-display:swap;}
    @font-face{font-family:'Rajdhani';src:url('/fonts/rajdhani-600.woff2') format('woff2');font-weight:600;font-display:swap;}
    @font-face{font-family:'Rajdhani';src:url('/fonts/rajdhani-700.woff2') format('woff2');font-weight:700;font-display:swap;}
    @font-face{font-family:'Press Start 2P';src:url('/fonts/press-start-2p.woff2') format('woff2');font-weight:400;font-display:swap;}
    @font-face{font-family:'Chakra Petch';src:url('/fonts/chakra-petch.woff2') format('woff2');font-weight:500;font-display:swap;}
    :root{
      --bg:#07090D; --surface:#0A0E14; --elev:#131A24; --border:#1F2A38;
      --hi:#E8F0F2; --muted:#8B98A9; --subtle:#5C6878;
      --green:#3DD68C; --acc:#3DD68C; --ink:#06130B;
      --cyan:#4DD8FF; --gold:#FFC94D; --magenta:#FF5C7A; --purple:#B18CFF;
      --glow:rgba(61,214,140,.45); --glow-soft:rgba(61,214,140,.16);
      --nav-bg:rgba(7,9,13,.82);
      --disp:'Orbitron','Segoe UI',system-ui,sans-serif;
      --body:'Rajdhani','Segoe UI',system-ui,sans-serif;
      --arcade:'Press Start 2P',ui-monospace,monospace;
      --code:'Chakra Petch',ui-monospace,SFMono-Regular,Menlo,monospace;
    }
    /* Light theme (dark is the default above). */
    [data-theme="light"]{
      --bg:#EEF2F6; --surface:#F6F9FC; --elev:#FFFFFF; --border:#C9D5E0;
      --hi:#0D1219; --muted:#4A5766; --subtle:#7A8794;
      --green:#3DD68C; --acc:#0E8C58; --ink:#06130B;
      --glow:rgba(14,140,88,.28); --glow-soft:rgba(14,140,88,.10);
      --nav-bg:rgba(238,242,246,.85);
    }
    *{box-sizing:border-box;}
    html{scroll-behavior:smooth;}
    body{margin:0;background:var(--bg);color:var(--hi);
      font-family:var(--body);font-weight:500;
      font-size:17px;line-height:1.55;-webkit-font-smoothing:antialiased;}
    a{color:inherit;text-decoration:none;}
    .wrap{max-width:1200px;margin:0 auto;padding:0 32px;}
    /* nav */
    nav{position:sticky;top:0;z-index:20;display:flex;align-items:center;justify-content:space-between;
      height:70px;padding:0 32px;border-bottom:1px solid var(--border);
      background:var(--nav-bg);backdrop-filter:blur(12px);}
    .theme-toggle{width:38px;height:38px;border-radius:9px;background:var(--elev);border:1.5px solid var(--border);
      color:var(--acc);font-size:15px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;line-height:1;}
    .theme-toggle:hover{border-color:var(--acc);}
    .logo{display:inline-flex;align-items:center;gap:11px;filter:drop-shadow(0 0 10px var(--glow-soft));}
    .logo svg{border-radius:9px;display:block;}
    .logo-word{font-family:var(--disp);font-weight:800;font-size:20px;letter-spacing:.06em;}
    .nav-links{display:flex;align-items:center;gap:28px;}
    .nav-links a{color:var(--muted);font-weight:600;font-size:15px;letter-spacing:.14em;text-transform:uppercase;}
    .nav-links a:hover{color:var(--hi);}
    /* The primary CTA sits inside .nav-links, whose link color would otherwise
       override it — keep its text dark on the green fill. */
    .nav-links a.btn-primary{color:#06130b;}
    .nav-links a.btn-primary:hover{color:#06130b;}
    .btn{display:inline-flex;align-items:center;gap:9px;font-family:var(--body);font-weight:700;
      border-radius:10px 2px 10px 2px;letter-spacing:.09em;text-transform:uppercase;
      padding:14px 26px;font-size:16px;cursor:pointer;border:1.5px solid transparent;transition:.15s;}
    .btn-primary{background:var(--green);color:var(--ink);box-shadow:0 0 22px var(--glow);}
    .btn-primary:hover{filter:brightness(1.07);transform:translateY(-1px);}
    .btn-secondary{background:var(--elev);border-color:rgba(61,214,140,.5);color:var(--hi);}
    .btn-secondary:hover{border-color:var(--green);box-shadow:0 0 16px var(--glow-soft);}
    .btn-sm{padding:10px 20px;font-size:14px;}
    /* hero */
    .hero{display:grid;grid-template-columns:1.05fr .95fr;gap:56px;align-items:center;padding:84px 0 76px;
      background:radial-gradient(90% 90% at 50% 0%,var(--glow-soft) 0%,transparent 62%);}
    .badge{display:inline-flex;align-items:center;gap:10px;color:var(--acc);
      font-family:var(--arcade);font-size:10px;padding:2px 0;}
    .badge .dot{width:8px;height:8px;border-radius:2px;background:var(--green);box-shadow:0 0 8px var(--glow);}
    h1{font-family:var(--disp);font-size:56px;line-height:1.12;letter-spacing:.01em;font-weight:900;text-transform:uppercase;margin:22px 0 0;}
    h1 .accent{color:var(--acc);text-shadow:0 0 24px var(--glow);}
    .lead{color:var(--muted);font-size:19px;max-width:36ch;margin:20px 0 26px;}
    .cta{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:24px;}
    .code-chip{display:inline-flex;align-items:center;gap:10px;background:var(--surface);border:1.5px solid var(--border);
      border-radius:8px;padding:13px 18px;font-family:var(--code);font-size:14px;color:var(--cyan);}
    .code-chip .m{color:var(--gold);font-weight:600;}
    /* character-select panel */
    .cs{background:var(--surface);border:1.5px solid rgba(61,214,140,.35);border-radius:14px;
      box-shadow:0 0 40px var(--glow-soft);padding:18px 20px;}
    .cs-head{display:flex;align-items:center;gap:10px;margin-bottom:14px;}
    .cs-head .dot{width:8px;height:8px;border-radius:2px;background:var(--green);box-shadow:0 0 8px var(--glow);}
    .cs-head span{font-family:var(--arcade);font-size:10px;color:var(--hi);}
    .hero-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;}
    .htile{position:relative;border-radius:10px;overflow:hidden;background:var(--elev);border:1.5px solid var(--border);aspect-ratio:1;transition:transform .15s,border-color .15s;}
    .htile:hover{transform:translateY(-4px);border-color:var(--green);}
    .htile img{width:100%;height:100%;display:block;}
    .htile-sel{border:2px solid var(--green);box-shadow:0 0 20px var(--glow);}
    .htile-sel .p1{position:absolute;top:6px;left:6px;background:var(--green);color:var(--ink);
      font-family:var(--arcade);font-size:8px;padding:3px 6px;border-radius:4px;}
    .cs-ready{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:14px;
      background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:10px 14px;}
    .cs-ready b{font-weight:700;letter-spacing:.12em;font-size:15px;}
    .cs-ready span{font-family:var(--arcade);font-size:9px;color:var(--acc);}
    /* section */
    section.band{border-top:1px solid var(--border);}
    .surface{background:var(--surface);}
    .sec{padding:76px 0;}
    .eyebrow{color:var(--acc);font-family:var(--arcade);font-size:10px;letter-spacing:.06em;text-transform:uppercase;}
    h2{font-family:var(--disp);font-size:32px;letter-spacing:.02em;font-weight:900;text-transform:uppercase;margin:14px 0 0;}
    .sub{color:var(--muted);font-size:17px;margin:12px 0 0;}
    .center{text-align:center;}
    /* stats strip */
    .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:22px;padding:26px 0;}
    .stat{display:flex;align-items:center;gap:13px;background:var(--surface);border:1.5px solid var(--border);border-radius:10px;padding:15px 20px;}
    .stat i{width:4px;height:34px;border-radius:2px;background:var(--green);box-shadow:0 0 10px var(--glow);}
    .stat[data-c="cyan"] i{background:var(--cyan);box-shadow:0 0 10px rgba(77,216,255,.5);}
    .stat[data-c="gold"] i{background:var(--gold);box-shadow:0 0 10px rgba(255,201,77,.5);}
    .stat[data-c="magenta"] i{background:var(--magenta);box-shadow:0 0 10px rgba(255,92,122,.5);}
    .stat b{display:block;font-family:var(--disp);font-weight:700;font-size:21px;line-height:1.15;}
    .stat small{color:var(--muted);font-size:12px;letter-spacing:.18em;}
    /* console code block */
    .codeblock{margin-top:28px;background:var(--surface);border:1.5px solid rgba(61,214,140,.3);border-radius:12px;
      box-shadow:0 0 34px var(--glow-soft);overflow:hidden;}
    .con-bar{display:flex;align-items:center;gap:7px;background:var(--elev);padding:10px 16px;}
    .con-bar i{width:10px;height:10px;border-radius:50%;display:inline-block;}
    .con-bar i:nth-child(1){background:var(--magenta);} .con-bar i:nth-child(2){background:var(--gold);} .con-bar i:nth-child(3){background:var(--green);}
    .con-bar span{color:var(--subtle);font-family:var(--code);font-size:12px;margin-left:6px;}
    .con-body{padding:20px 24px;font-family:var(--code);font-size:14.5px;line-height:2;overflow-x:auto;white-space:pre;}
    .codeblock .c{color:var(--subtle);}
    .codeblock .u{color:var(--hi);}
    .formats{margin-top:24px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;color:var(--muted);font-size:14px;}
    .formats code{color:var(--acc);font-family:var(--code);}
    .fmt{display:inline-flex;padding:8px 15px;border-radius:8px;font-family:var(--code);font-size:13px;letter-spacing:.08em;
      border:1.5px solid var(--border);}
    .fmt[data-f="svg"]{color:var(--green);border-color:rgba(61,214,140,.55);background:rgba(61,214,140,.09);}
    .fmt[data-f="png"]{color:var(--cyan);border-color:rgba(77,216,255,.5);background:rgba(77,216,255,.08);}
    .fmt[data-f="jpg"]{color:var(--gold);border-color:rgba(255,201,77,.5);background:rgba(255,201,77,.08);}
    .fmt[data-f="webp"]{color:var(--magenta);border-color:rgba(255,92,122,.5);background:rgba(255,92,122,.08);}
    .fmt[data-f="avif"]{color:var(--purple);border-color:rgba(177,140,255,.5);background:rgba(177,140,255,.08);}
    .fmt[data-f="json"]{color:var(--hi);}
    /* style grid */
    .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:20px;margin-top:40px;}
    .card{display:flex;flex-direction:column;align-items:center;gap:9px;text-decoration:none;transition:transform .12s;}
    .card:hover{transform:translateY(-4px);}
    .card img{width:92px;height:92px;border-radius:10px;background:var(--elev);border:1.5px solid var(--border);transition:border-color .12s,box-shadow .12s;}
    .card:hover img{border-color:var(--green);box-shadow:0 0 14px var(--glow-soft);}
    .card span{color:var(--muted);font-weight:600;font-size:12px;letter-spacing:.1em;text-transform:uppercase;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;}
    /* footer */
    footer{border-top:1px solid var(--border);background:var(--surface);}
    .foot-top{display:flex;justify-content:space-between;gap:48px;flex-wrap:wrap;padding:52px 0 30px;}
    .foot-brand{max-width:340px;}
    .foot-brand .tag{color:var(--muted);font-size:14px;margin-top:14px;}
    .foot-cols{display:flex;gap:64px;flex-wrap:wrap;}
    .foot-col h4{font-family:var(--arcade);font-size:9px;font-weight:400;color:var(--acc);margin:0 0 14px;letter-spacing:.06em;}
    .foot-col a{display:block;color:var(--muted);font-size:14px;margin-bottom:10px;letter-spacing:.08em;text-transform:uppercase;font-weight:600;}
    .foot-col a:hover{color:var(--hi);}
    .foot-bot{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;
      border-top:1px solid var(--border);padding:22px 0 34px;color:var(--subtle);font-size:13px;letter-spacing:.08em;}
    .foot-bot .hs{font-family:var(--arcade);font-size:9px;color:var(--acc);}
    @media(max-width:900px){
      .hero{grid-template-columns:1fr;gap:40px;padding:56px 0;}
      h1{font-size:40px;} .lead{max-width:none;}
      .stats{grid-template-columns:repeat(2,1fr);}
      .nav-links a:not(.btn){display:none;}
      .wrap,nav{padding-left:20px;padding-right:20px;}
    }
  </style>
</head>
<body>
  <nav>
    <a href="/">${logoLockup(34)}</a>
    <div class="nav-links">
      <a href="#styles">Styles</a>
      <a href="./editor/">Editor</a>
      <a href="./docs/">Docs</a>
      <a href="./styles">API</a>
      <button class="theme-toggle" id="tt" aria-label="Toggle theme">🌙</button>
      <a class="btn btn-primary btn-sm" href="./docs/">Press start</a>
    </div>
  </nav>

  <div class="wrap">
    <section class="hero">
      <div>
        <span class="badge"><span class="dot"></span>PLAYER ONE — READY</span>
        <h1>Pick a seed.<br />Spawn your <span class="accent">avatar</span>.</h1>
        <p class="lead">Every username, email or ID maps to the same avatar — every run. Self-hosted SVG &amp; raster at ${DISPLAY_HOST}. No tracking, no accounts. ${ALL_STYLE_NAMES.length} styles unlocked.</p>
        <div class="cta">
          <a class="btn btn-primary" href="#usage">▶ Try the API</a>
          <a class="btn btn-secondary" href="./editor/">Open editor</a>
        </div>
        <span class="code-chip"><span class="m">GET</span> ${DISPLAY_HOST}/suils/svg?seed=Anna</span>
      </div>
      <div class="cs">
        <div class="cs-head"><span class="dot"></span><span>SELECT YOUR FIGHTER</span></div>
        <div class="hero-grid">${heroTiles}</div>
        <div class="cs-ready"><b>SEED: ANNA</b><span>READY ▮</span></div>
      </div>
    </section>
  </div>

  <section class="band surface">
    <div class="wrap">
      <div class="stats">
        <div class="stat"><i></i><span><b>${ALL_STYLE_NAMES.length}</b><small>STYLES UNLOCKED</small></span></div>
        <div class="stat" data-c="cyan"><i></i><span><b>999999</b><small>SEEDS</small></span></div>
        <div class="stat" data-c="gold"><i></i><span><b>6</b><small>FORMATS</small></span></div>
        <div class="stat" data-c="magenta"><i></i><span><b>0</b><small>TRACKING</small></span></div>
      </div>
    </div>
  </section>

  <section class="band">
    <div class="wrap sec" id="usage">
      <span class="eyebrow">LEVEL 01 — HOW TO PLAY</span>
      <h2>One URL. Every format.</h2>
      <div class="codeblock">
        <div class="con-bar"><i></i><i></i><i></i><span>suils@arcade — terminal</span></div>
        <div class="con-body"><span class="c"># SVG (default)</span>
<span class="u">https://${DISPLAY_HOST}/suils/svg?seed=Felix</span>

<span class="c"># PNG 256px with a custom background</span>
<span class="u">https://${DISPLAY_HOST}/kawaii/png?seed=Jane&amp;size=256&amp;backgroundColor=b6e3f4</span>

<span class="c"># JSON (svg + resolved options)</span>
<span class="u">https://${DISPLAY_HOST}/unicorn/json?seed=Robot</span></div>
      </div>
      <p class="formats"><span class="fmt" data-f="svg">SVG</span><span class="fmt" data-f="png">PNG</span><span class="fmt" data-f="jpg">JPG</span><span class="fmt" data-f="webp">WEBP</span><span class="fmt" data-f="avif">AVIF</span><span class="fmt" data-f="json">JSON</span><span>· Power-ups: <code>seed</code>, <code>size</code>, <code>backgroundColor</code></span></p>
    </div>
  </section>

  <section class="band surface">
    <div class="wrap sec" id="styles">
      <div class="center">
        <span class="eyebrow">LEVEL 02 — STYLES</span>
        <h2>Choose your class</h2>
        <p class="sub">${ALL_STYLE_NAMES.length} classes authored in-house — pick one, and every seed becomes a new skin.</p>
      </div>
      <div class="grid">${cards}</div>
    </div>
  </section>

  <footer>
    <div class="wrap">
      <div class="foot-top">
        <div class="foot-brand">
          ${logoLockup(30)}
          <p class="tag">Deterministic avatars, self-hosted. ${ALL_STYLE_NAMES.length} in-house styles, one URL.</p>
        </div>
        <div class="foot-cols">
          <div class="foot-col"><h4>Product</h4><a href="#styles">Styles</a><a href="./editor/">Editor</a><a href="./styles">API</a></div>
          <div class="foot-col"><h4>Resources</h4><a href="./docs/">Docs</a><a href="./docs/styles/">Style catalog</a><a href="./healthz">Status</a></div>
          <div class="foot-col"><h4>More</h4><a href="./docs/licenses/">Licenses</a><a href="./docs/introduction/">About</a></div>
        </div>
      </div>
      <div class="foot-bot">
        <span>© 2026 Suils. All styles &amp; UI © Suils. · Deterministic avatars · MIT · Insert coin to continue</span>
        <span class="hs">HI-SCORE: ${ALL_STYLE_NAMES.length}</span>
      </div>
    </div>
  </footer>
  <script>
    (function(){var k='suils-theme';function ap(v){document.documentElement.setAttribute('data-theme',v);var b=document.getElementById('tt');if(b)b.textContent=v==='light'?'☀️':'🌙';}
    ap(localStorage.getItem(k)||'dark');
    var b=document.getElementById('tt');if(b)b.addEventListener('click',function(){var v=(localStorage.getItem(k)||'dark')==='dark'?'light':'dark';localStorage.setItem(k,v);ap(v);});})();
  </script>
</body>
</html>`;
}

server.listen(PORT, HOST, () => {
  console.log(
    `[suils-api] listening on http://${HOST}:${PORT} — ${ALL_STYLE_NAMES.length} styles`,
  );
});

// Graceful shutdown so `docker stop` returns quickly.
for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
