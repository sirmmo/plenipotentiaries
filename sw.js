// Service worker: makes Plenipotentiaries installable and playable offline (solo and hot seat; online
// play needs the network). The page, its code, the scenarios, the fonts and the icons are kept when
// the worker installs, and fetched from the network first afterwards, so a new deploy shows up on
// the next load; images, fonts and wasm come from the cache. Only this game's caches are ever
// deleted. Non-GET requests and other sites (the game server, OpenRouter, a relay) are never touched.
// The Pages workflow stamps __BUILD__ with the commit; the Wavedash and itch.io builds have no worker.

const BUILD = '__BUILD__';
const PREFIX = 'plenipotentiaries-';
const CACHE = `${PREFIX}${BUILD}`;
const JS = ['main.js', 'dom.js', 'lang.js', 'art.js', 'map.js', 'voice.js', 'net.js', 'achievements.js', 'install.js', 'wavedash.js'].map((f) => `js/${f}`);
const ENGINE = ['browser.js', 'bots.js', 'congress.js', 'envoy.js', 'fingerprint.js', 'game.js', 'i18n.js', 'index.js', 'local.js', 'online.js', 'openrouter.js', 'params.js', 'realtime.js', 'rng.js', 'scenario-schema.js', 'schema.js', 'script.js', 'seal.js', 'sha256.js', 'toml.js'].map((f) => `vendor/opencongress/src/${f}`);
const SCENARIO = ['scenario.toml', 'params.toml', 'powers.toml', 'regions.toml', 'clauses.toml', 'objectives.toml', 'history.toml', 'events.pax', 'look.json', 'map.json', 'i18n/en.toml', 'i18n/it.toml', 'i18n/de.toml'];
// The scenarios are listed in game/scenarios.json (read at install); each has the files above.
const GAME = ['game/scenarios.json', 'game/i18n/en.toml', 'game/i18n/it.toml', 'game/i18n/de.toml'];
const FONTS = ['bodoni-moda.woff2', 'bodoni-moda-italic.woff2', 'newsreader.woff2', 'newsreader-italic.woff2', 'cinzel.woff2', 'im-fell-dw-pica.woff2', 'im-fell-dw-pica-italic.woff2', 'pinyon-script.woff2'].map((f) => `fonts/${f}`);
const CORE = ['./', 'index.html', 'style.css', 'manifest.webmanifest', 'achievements.json', 'openrouter-callback.html',
  'vendor/openachievements/openachievements.js', 'vendor/openachievements/openachievements.wasm',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png', ...JS, ...ENGINE, ...GAME, ...FONTS];
const STATIC = /\.(png|woff2?|wasm)$/;

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE);
    const ids = await (await fetch('game/scenarios.json')).json();
    await cache.addAll(ids.flatMap((s) => SCENARIO.map((f) => `game/${s}/${f}`)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
    await self.clients.claim();
  })());
});

const inScope = (url) => {
  const scope = new URL(self.registration.scope);
  return url.origin === scope.origin && url.pathname.startsWith(scope.pathname);
};

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || !inScope(url)) return;
  event.respondWith(STATIC.test(url.pathname) ? cacheFirst(req) : networkFirst(req));
});

async function cacheFirst(req) {
  return (await caches.match(req)) || refresh(req);
}

async function networkFirst(req) {
  try { return await refresh(req); } catch (err) {
    const hit = await caches.match(req, { ignoreSearch: req.mode === 'navigate' });
    if (hit) return hit;
    throw err;
  }
}

async function refresh(req) {
  const res = await fetch(req);
  if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
  return res;
}
