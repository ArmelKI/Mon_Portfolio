import { forget, isGuideId } from "./assets/annuaire/offline-store.js";

const scope = new URL("./", self.location.href).pathname;
const cachePrefix = scope === "/" ? "faso-shell-v" : "faso-shell:" + scope + ":v";
const SHELL_CACHE = cachePrefix + "5";
const OFFLINE = "hors-ligne/";
const ASSETS = new Set([
  "assets/annuaire/site.css",
  "assets/annuaire/offline-store.js",
  "assets/annuaire/offline-reader.js",
  "assets/annuaire/pwa.js",
]);
const PUBLIC_NAVIGATION = new Set(["", "explorer/", "villes/", "couverture/", "guides/", OFFLINE]);

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    const files = [OFFLINE, ...ASSETS].map((path) => new Request(
      new URL(scope + path, self.location.origin),
      { credentials: "omit", cache: "reload", redirect: "error" },
    ));
    await cache.addAll(files);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const obsolete = (await caches.keys()).filter((name) => name.startsWith(cachePrefix) && name !== SHELL_CACHE);
    await Promise.all(obsolete.map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

async function cached(path) {
  const cache = await caches.open(SHELL_CACHE);
  return (await cache.match(new URL(scope + path, self.location.origin))) || Response.error();
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || !url.pathname.startsWith(scope)) return;
  const path = url.pathname.slice(scope.length);
  if (ASSETS.has(path) && !url.search) {
    event.respondWith(fetch(request).catch(() => cached(path)));
    return;
  }
  if (request.mode !== "navigate") return;

  const guideId = path.match(/^guides\/([^/]+)\/$/)?.[1];
  if (!PUBLIC_NAVIGATION.has(path) && !isGuideId(guideId)) return;
  event.respondWith((async () => {
    let response;
    try {
      response = await fetch(request, { cache: "no-store" });
    } catch {
      if (isGuideId(guideId)) {
        const reader = new URL(scope + OFFLINE, self.location.origin);
        reader.searchParams.set("guide", guideId);
        return Response.redirect(reader);
      }
      return cached(OFFLINE);
    }
    if (isGuideId(guideId) && (response.status === 404 || response.status === 410)) {
      await forget(guideId).catch(() => undefined);
    }
    return response;
  })());
});
