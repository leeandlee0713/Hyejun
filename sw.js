const prefix = "hyejun-english-",
  cacheName = prefix + "3.1.0";
const base = [
  "./",
  "index.html",
  "style.css",
  "app.js",
  "words.js",
  "exam.js",
  "lessons.js",
  "football.js",
  "manifest.webmanifest",
  ...[
    "brand.svg",
    "london.svg",
    "icon192.png",
    "icon512.png",
    "icons.js",
    "noto.woff2",
    "manrope.woff2",
    "course0.svg",
    "course1.svg",
    "course2.svg",
    "course3.svg",
  ].map((n) => "assets/" + n),
];
self.addEventListener("install", (event) =>
  event.waitUntil(
    caches
      .open(cacheName)
      .then((c) =>
        c.addAll(base.map((url) => new Request(url, { cache: "reload" }))),
      )
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith(prefix) && k !== cacheName)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || !req.url.startsWith(self.registration.scope))
    return;
  event.respondWith(
    caches.open(cacheName).then(async (c) => {
      let hit = await c.match(req, { ignoreSearch: true });
      return hit || fetch(req);
    }),
  );
});
