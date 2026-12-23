const CACHE = "ma-hub-clean-v9";
const SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./standards.js",
  "./bank.js",
  "./syllabus-generator.js",
  "./studio.js",
  "./app.js",
  "./manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin === self.location.origin && url.pathname.endsWith(".json")) return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
