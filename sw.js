const CACHE_NAME = "dua-zikr-v53";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon.svg",
  "./companion.js",
  "./seerah.js",
  "./companion.css",
  "./quran.js",
  "./hadith.js",
  "./quran.css"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin && (url.hostname === "quranenc.com" || url.hostname === "api.alquran.cloud" || url.hostname === "cdn.jsdelivr.net")) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        try {
          const response = await fetch(request);
          if (response && response.ok) cache.put(request, response.clone());
          return response;
        } catch (error) {
          if (cached) return cached;
          throw error;
        }
      })
    );
    return;
  }
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    // Open the installed app from cache immediately; refresh it in the background.
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request) || await cache.match("./index.html");
      const refresh = fetch(request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          cache.put(request, copy);
          cache.put("./index.html", copy.clone());
        }
        return response;
      });
      if (cached) {
        event.waitUntil(refresh.catch(() => {}));
        return cached;
      }
      try { return await refresh; }
      catch { return new Response("Offline", { status: 503, statusText: "Offline" }); }
    })());
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      }).catch(() => new Response("Offline", { status: 503, statusText: "Offline" }));
    })
  );
});
