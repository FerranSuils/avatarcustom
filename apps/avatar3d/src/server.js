/*!
 * Suils AI avatar service (Tripo-backed, seed-addressable).
 *
 * Plugs the AI styles into the SAME root URL scheme as the 2D Suils styles,
 * so they behave like extra styles:
 *
 *   GET /<style>/svg?seed=Anna     -> 2D image (SVG wrapping the render)
 *   GET /<style>/png?seed=Anna     -> 2D image (PNG render)
 *   GET /<style>/glb?seed=Anna     -> 3D model (textured GLB)
 *   GET /<style>/json?seed=Anna    -> status + traits + urls
 *   GET /<style>/viewer?seed=Anna  -> 3D viewer (<model-viewer>)
 *   GET /<style>?seed=Anna         -> 3D viewer
 *
 * Styles: anime, realistic, cartoon (see traits.js).
 *
 * Determinism: a seed deterministically picks traits -> a Tripo text-to-3D
 * prompt. Tripo is not bit-reproducible, so "same seed -> same avatar" is made
 * real by CACHING by (style, seed): the first request for a new seed kicks off
 * generation (~1-2 min) and returns a "generating" placeholder; once ready the
 * same URLs return the cached image/model forever (and cost no more credits).
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { STYLES, styleNames, buildPrompt } from './traits.js';

const HOST = process.env.HOST ?? '0.0.0.0';
const PORT = Number(process.env.PORT ?? 3000);
const CACHE_DIR = process.env.CACHE_DIR ?? '/data/cache';
const KEY = process.env.TRIPO_API_KEY ?? '';
const DEFAULT_SEED = process.env.DEFAULT_SEED ?? 'Suils';
const TRIPO = 'https://api.tripo3d.ai/v2/openapi';

fs.mkdirSync(CACHE_DIR, { recursive: true });
if (!KEY) console.warn('[avatar3d] WARNING: TRIPO_API_KEY not set — generation will fail');

const PLACEHOLDER = fs.readFileSync(new URL('./placeholder.png', import.meta.url));
const inflight = new Set();

const hashOf = (style, seed) =>
  crypto.createHash('sha1').update(`${style}|${seed}`).digest('hex');
const cachePath = (h, ext) => path.join(CACHE_DIR, `${h}.${ext}`);
const readMeta = (h) => {
  try { return JSON.parse(fs.readFileSync(cachePath(h, 'json'), 'utf8')); } catch { return null; }
};
const writeMeta = (h, m) => fs.writeFileSync(cachePath(h, 'json'), JSON.stringify(m));

// ---- Tripo REST ----------------------------------------------------------
async function tripoCreate(prompt) {
  const r = await fetch(`${TRIPO}/task`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'text_to_model', prompt, texture: true }),
  });
  const j = await r.json();
  if (j.code !== 0) throw new Error(`tripo create ${j.code}: ${j.message ?? ''}`);
  return j.data.task_id;
}
async function tripoGet(taskId) {
  const r = await fetch(`${TRIPO}/task/${taskId}`, { headers: { Authorization: `Bearer ${KEY}` } });
  const j = await r.json();
  if (j.code !== 0) throw new Error(`tripo get ${j.code}: ${j.message ?? ''}`);
  return j.data;
}
async function downloadTo(url, dest) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`download ${r.status}`);
  const buf = Buffer.from(await r.arrayBuffer());
  const tmp = `${dest}.tmp`;
  await fs.promises.writeFile(tmp, buf);
  await fs.promises.rename(tmp, dest);
}

/** Advances (style, seed) toward a cached model; serialized per-hash. */
async function advance(style, seed) {
  const h = hashOf(style, seed);
  if (fs.existsSync(cachePath(h, 'glb'))) {
    const m = readMeta(h) ?? {};
    return { status: 'ready', progress: 100, traits: m.traits };
  }
  if (inflight.has(h)) {
    const m = readMeta(h) ?? {};
    return { status: 'generating', progress: m.progress ?? 0, traits: m.traits };
  }
  inflight.add(h);
  try {
    let m = readMeta(h);
    if (!m || !m.task_id) {
      const { prompt, traits } = buildPrompt(style, seed);
      const task_id = await tripoCreate(prompt);
      m = { style, seed, prompt, traits, task_id, status: 'generating', progress: 0 };
      writeMeta(h, m);
      return { status: 'generating', progress: 0, traits };
    }
    const t = await tripoGet(m.task_id);
    if (t.status === 'success') {
      const model = t.output?.pbr_model || t.output?.model;
      if (!model) throw new Error('tripo success but no model url');
      await downloadTo(model, cachePath(h, 'glb'));
      const img = t.output?.rendered_image || t.output?.generated_image;
      if (img) { try { await downloadTo(img, cachePath(h, 'png')); } catch {} }
      m.status = 'ready'; m.progress = 100; writeMeta(h, m);
      return { status: 'ready', progress: 100, traits: m.traits };
    }
    if (['failed', 'banned', 'expired', 'cancelled', 'unknown'].includes(t.status)) {
      try { fs.unlinkSync(cachePath(h, 'json')); } catch {}
      return { status: 'error', reason: t.status, traits: m.traits };
    }
    m.progress = t.progress ?? m.progress ?? 0; writeMeta(h, m);
    return { status: 'generating', progress: m.progress, traits: m.traits };
  } catch (e) {
    return { status: 'error', reason: String(e?.message ?? e) };
  } finally {
    inflight.delete(h);
  }
}

// ---- HTTP helpers --------------------------------------------------------
function send(res, status, type, body, headers = {}) {
  res.writeHead(status, {
    'Content-Type': type,
    'Access-Control-Allow-Origin': '*',
    ...headers,
  });
  res.end(body);
}
const LONG_CACHE = { 'Cache-Control': 'public, max-age=31536000, immutable' };
const NO_CACHE = { 'Cache-Control': 'no-store', 'Retry-After': '20' };
const sendJson = (res, s, o, h = {}) =>
  send(res, s, 'application/json; charset=utf-8', JSON.stringify(o), h);

const readCached = (h, ext) => { try { return fs.readFileSync(cachePath(h, ext)); } catch { return null; } };

/** SVG wrapper embedding a PNG buffer (so /style/svg returns a real SVG). */
function svgWrap(pngBuf) {
  const b64 = pngBuf.toString('base64');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><image href="data:image/png;base64,${b64}" width="512" height="512"/></svg>`;
}
function placeholderSvg(style, seed, progress) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#171a21"/><g fill="#9aa0aa" font-family="system-ui,sans-serif" text-anchor="middle"><text x="256" y="240" font-size="26" fill="#e6e8ec">Generating…</text><text x="256" y="280" font-size="18">${style} · ${seed} · ${progress}%</text><text x="256" y="320" font-size="13">Tripo AI · ~1–2 min · reload to see it</text></g></svg>`;
}

// ---- server --------------------------------------------------------------
const server = http.createServer(async (req, res) => {
  try {
    if (req.method === 'OPTIONS') return send(res, 204, 'text/plain', '');
    if (req.method !== 'GET' && req.method !== 'HEAD')
      return sendJson(res, 405, { error: 'method not allowed' });

    const url = new URL(req.url, 'http://localhost');
    const parts = url.pathname.split('/').filter(Boolean).map((x) => decodeURIComponent(x));
    const seed = url.searchParams.get('seed') || DEFAULT_SEED;

    if (parts.length === 0) return send(res, 200, 'text/html; charset=utf-8', indexPage());
    if (parts[0] === 'healthz') return send(res, 200, 'text/plain', 'ok');
    if (parts[0] === 'favicon.ico') return send(res, 204, 'text/plain', '');

    const style = parts[0];
    if (!STYLES[style]) return sendJson(res, 404, { error: `unknown style "${style}"`, styles: styleNames });
    const format = (parts[1] || 'viewer').toLowerCase();
    const h = hashOf(style, seed);

    if (format === 'viewer') return send(res, 200, 'text/html; charset=utf-8', viewerPage(style, seed));

    if (format === 'json' || format === 'status') {
      const r = await advance(style, seed);
      return sendJson(res, 200, { style, seed, ...r, ...urls(style, seed) }, NO_CACHE);
    }

    if (format === 'png') {
      const cached = readCached(h, 'png');
      if (cached) return send(res, 200, 'image/png', cached, LONG_CACHE);
      const r = await advance(style, seed); // kick off / progress
      const again = r.status === 'ready' ? readCached(h, 'png') : null;
      if (again) return send(res, 200, 'image/png', again, LONG_CACHE);
      return send(res, 200, 'image/png', PLACEHOLDER, { ...NO_CACHE, 'X-Avatar-Status': r.status });
    }

    if (format === 'svg') {
      const cached = readCached(h, 'png');
      if (cached) return send(res, 200, 'image/svg+xml; charset=utf-8', svgWrap(cached), LONG_CACHE);
      const r = await advance(style, seed);
      const again = r.status === 'ready' ? readCached(h, 'png') : null;
      if (again) return send(res, 200, 'image/svg+xml; charset=utf-8', svgWrap(again), LONG_CACHE);
      return send(res, 200, 'image/svg+xml; charset=utf-8', placeholderSvg(style, seed, r.progress ?? 0), { ...NO_CACHE, 'X-Avatar-Status': r.status });
    }

    if (format === 'glb') {
      const cached = readCached(h, 'glb');
      if (cached) return send(res, 200, 'model/gltf-binary', cached, LONG_CACHE);
      const r = await advance(style, seed);
      const again = r.status === 'ready' ? readCached(h, 'glb') : null;
      if (again) return send(res, 200, 'model/gltf-binary', again, LONG_CACHE);
      return sendJson(res, 202, { style, seed, ...r, ...urls(style, seed) }, NO_CACHE);
    }

    return sendJson(res, 404, { error: `unknown format "${format}"`, formats: ['svg', 'png', 'glb', 'json', 'viewer'] });
  } catch (e) {
    return sendJson(res, 500, { error: String(e?.message ?? e) });
  }
});

const base = (process.env.PUBLIC_BASE_URL ?? '').replace(/\/$/, '');
const urls = (style, seed) => {
  const s = encodeURIComponent(seed);
  return {
    svg: `${base}/${style}/svg?seed=${s}`,
    png: `${base}/${style}/png?seed=${s}`,
    glb: `${base}/${style}/glb?seed=${s}`,
    viewer: `${base}/${style}/viewer?seed=${s}`,
  };
};

// ---- HTML ----------------------------------------------------------------
const CSS = `:root{color-scheme:light dark;--bg:#0d0f13;--fg:#e6e8ec;--muted:#9aa0aa;--card:#171a21;--border:#242833;--accent:#7c6cff}@media(prefers-color-scheme:light){:root{--bg:#fff;--fg:#111;--muted:#666;--card:#f6f7f9;--border:#e5e7eb}}*{box-sizing:border-box}body{margin:0;font:16px/1.6 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:var(--bg);color:var(--fg)}main{max-width:960px;margin:0 auto;padding:2rem 1.25rem 4rem}a{color:var(--accent)}h1{font-size:1.5rem;margin:.2rem 0}.muted{color:var(--muted)}.card{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:1rem}pre{background:var(--card);border:1px solid var(--border);border-radius:10px;padding:1rem;overflow:auto}`;

function indexPage() {
  const rows = styleNames.map((s) => `<code>/${s}/svg?seed=Anna</code> · <code>/${s}/png?seed=Anna</code> · <a href="/${s}/viewer?seed=Anna">3D viewer</a>`).join('<br>');
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" type="image/png" href="/favicon.png"><title>AI Avatars · Suils</title><style>${CSS}</style></head><body><main><img src="/logo.png" style="height:40px"><h1>AI Avatars</h1><p class="muted">Seed-addressable AI avatars (2D + 3D), same URL scheme as the vector styles. Styles: <b>${styleNames.join(', ')}</b>. First generation of a new seed takes ~1–2 min (Tripo AI); cached after that.</p><div class="card">${rows}</div></main></body></html>`;
}

function viewerPage(style, seed) {
  const u = urls(style, seed);
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" type="image/png" href="/favicon.png"><title>${STYLES[style].label} · ${seed} · Suils</title>
<script type="module" src="https://unpkg.com/@google/model-viewer@4.0.0/dist/model-viewer.min.js"></script>
<style>${CSS}model-viewer{width:100%;height:min(68vh,540px);background:var(--card);border:1px solid var(--border);border-radius:16px}.bar{height:8px;background:var(--border);border-radius:99px;overflow:hidden;max-width:360px;margin:.5rem 0}.bar>div{height:100%;width:0;background:var(--accent);transition:width .4s}.chip{font-size:.8rem;background:var(--card);border:1px solid var(--border);border-radius:99px;padding:.2rem .6rem;color:var(--muted)}.traits{display:flex;gap:.4rem;flex-wrap:wrap;margin:.6rem 0}.spin{display:inline-block;width:14px;height:14px;border:2px solid var(--border);border-top-color:var(--accent);border-radius:50%;animation:sp 1s linear infinite;vertical-align:-2px}@keyframes sp{to{transform:rotate(360deg)}}</style></head>
<body><main>
<p style="display:flex;justify-content:space-between"><a href="/${style}">← ${STYLES[style].label}</a><span class="muted">${STYLES[style].label} · seed <b>${seed}</b></span></p>
<model-viewer id="mv" camera-controls auto-rotate touch-action="pan-y" shadow-intensity="1" style="display:none"></model-viewer>
<div id="st" class="card"><span class="spin"></span> Starting…<div class="bar"><div id="pb"></div></div><div id="msg" class="muted"></div></div>
<div class="traits" id="tr"></div>
<p class="muted">2D: <a href="${u.svg}">svg</a> · <a href="${u.png}">png</a> — 3D: <a href="${u.glb}" download>glb</a>. Same seed always returns this avatar (cached).</p>
<script>
const S=${JSON.stringify(`/${style}/status?seed=${encodeURIComponent(seed)}`)},M=${JSON.stringify(u.glb)};
const mv=document.getElementById('mv'),st=document.getElementById('st'),pb=document.getElementById('pb'),msg=document.getElementById('msg'),tr=document.getElementById('tr');
async function poll(){try{const d=await(await fetch(S,{cache:'no-store'})).json();if(d.traits)tr.innerHTML=Object.entries(d.traits).map(([k,v])=>'<span class=chip>'+k+': '+v+'</span>').join('');if(d.status==='ready'){st.style.display='none';mv.src=M;mv.style.display='block';return}if(d.status==='error'){st.innerHTML='<b>Error:</b> '+(d.reason||'?')+' · <a href=".">retry</a>';return}pb.style.width=(d.progress||0)+'%';msg.textContent='Generating… '+(d.progress||0)+'% (Tripo AI, ~1–2 min)';}catch(e){}setTimeout(poll,3000)}poll();
</script></main></body></html>`;
}

server.listen(PORT, HOST, () =>
  console.log(`[avatar3d] listening on :${PORT} — styles: ${styleNames.join(', ')} — cache: ${CACHE_DIR}`),
);
for (const sig of ['SIGTERM', 'SIGINT']) process.on(sig, () => server.close(() => process.exit(0)));
