/*
 * Service worker for the /life/games/ web app. Served from /life/games/, so
 * its scope is that folder and it never controls the rest of the site.
 *
 * - Pages: network first, cached copy when offline. Deploys show up at once.
 * - /_next/static/: cache first. Next.js hashes those file names, so a cached
 *   copy never goes stale.
 * - Other same-origin files (covers, icons, page data): network first.
 * - Anything cross-origin is left alone. Firebase (rooms, auth) and analytics
 *   go straight to the network, so online play works exactly as before.
 *
 * On install it caches the games index and every game page it links to,
 * with their scripts and styles, so the solo games open offline right after
 * the first visit. Online rooms still need a connection.
 */

const VERSION = "v1";
const PREFIX = "life-games-";
const PAGES = `${PREFIX}pages-${VERSION}`;
const ASSETS = `${PREFIX}assets-${VERSION}`;
const SCOPE = new URL("./", self.location.href).pathname; // "/life/games/"
const MAX_ASSETS = 300;

const sameOrigin = (url) => url.origin === self.location.origin;

/** Same-origin script, style and font URLs a page's HTML or CSS points at. */
function assetsIn(text) {
  const found = new Set();
  for (const m of text.matchAll(/["'(](\/_next\/static\/[^"')\s]+)/g)) found.add(m[1]);
  return [...found];
}

async function precache() {
  const pages = await caches.open(PAGES);
  const assets = await caches.open(ASSETS);
  const index = await fetch(SCOPE, { cache: "no-cache" });
  if (!index.ok) return;
  const html = await index.clone().text();
  await pages.put(SCOPE, index);

  // Game pages are the index's links one level down, e.g. /life/games/imposter/.
  const escaped = SCOPE.replace(/[/.]/g, "\\$&");
  const pageUrls = new Set();
  for (const m of html.matchAll(new RegExp(`href="(${escaped}[a-z0-9-]+/)"`, "g"))) pageUrls.add(m[1]);

  const assetUrls = new Set(assetsIn(html));
  await Promise.all(
    [...pageUrls].map(async (url) => {
      try {
        const res = await fetch(url, { cache: "no-cache" });
        if (!res.ok) return;
        for (const a of assetsIn(await res.clone().text())) assetUrls.add(a);
        await pages.put(url, res);
      } catch {
        // Best effort: a page that fails now is cached on its next visit.
      }
    }),
  );

  // Fonts sit inside the CSS, so read the stylesheets for them too.
  for (const css of [...assetUrls].filter((u) => u.endsWith(".css"))) {
    try {
      const res = await fetch(css);
      if (res.ok) for (const a of assetsIn(await res.clone().text())) assetUrls.add(a);
    } catch {}
  }
  await Promise.all(
    [...assetUrls].map((url) =>
      assets.match(url).then((hit) => hit || assets.add(url).catch(() => {})),
    ),
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(precache().catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k.startsWith(PREFIX) && k !== PAGES && k !== ASSETS).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

/** Keep the hashed-asset cache from growing forever across deploys. */
async function trim(cache) {
  const keys = await cache.keys();
  for (const key of keys.slice(0, Math.max(0, keys.length - MAX_ASSETS))) await cache.delete(key);
}

async function networkFirst(request, cacheName, fallbackUrl) {
  const cache = await caches.open(cacheName);
  try {
    const res = await fetch(request);
    if (res.ok && res.type === "basic") cache.put(request, res.clone());
    return res;
  } catch (err) {
    const hit =
      (await cache.match(request, { ignoreSearch: true })) ||
      (fallbackUrl && (await cache.match(fallbackUrl)));
    if (hit) return hit;
    throw err;
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(ASSETS);
  const hit = await cache.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok && res.type === "basic") {
    await cache.put(request, res.clone());
    trim(cache);
  }
  return res;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (!sameOrigin(url)) return; // Firebase, analytics, fonts from elsewhere: untouched.

  if (request.mode === "navigate") {
    event.respondWith(networkFirst(request, PAGES, SCOPE));
  } else if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(cacheFirst(request));
  } else {
    event.respondWith(networkFirst(request, ASSETS));
  }
});
