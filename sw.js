const prefix = "hyejun-english-",
  cacheName = prefix + "4.1.0";
const base = [
  "./",
  "index.html",
  "style.css",
  "app.js",
  "words.js",
  "exam.js",
  "lessons.js",
  "football.js",
  "news.js",
  "manifest.webmanifest",
  ...[
    "brand.svg",
    "london.svg",
    "icon192.png",
    "icon512.png",
    "icons.js",
    "pretendard.woff2",
    "course0.svg",
    "course1.svg",
    "course2.svg",
    "course3.svg",
    ...Array.from({ length: 10 }, (_, i) => "news/news" + (i + 1) + ".svg"),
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
// Some mobile media players request only part of a cached MP3.
async function listeningResponse(req) {
  const cache = await caches.open("goal-to-goal-listening-v1");
  const stored = await cache.match(req.url);
  if (!stored) return fetch(req);
  const range = req.headers.get("Range");
  if (!range) return stored;
  const match = /^bytes=(\d+)-(\d*)$/i.exec(range);
  if (!match) return stored;
  const bytes = await stored.blob();
  const start = Number(match[1]),
    end = match[2]
      ? Math.min(Number(match[2]), bytes.size - 1)
      : bytes.size - 1;
  if (start > end)
    return new Response(null, {
      status: 416,
      headers: { "Content-Range": "bytes */" + bytes.size },
    });
  return new Response(bytes.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Range": "bytes " + start + "-" + end + "/" + bytes.size,
      "Accept-Ranges": "bytes",
      "Content-Type": "audio/mpeg",
      "Content-Length": end - start + 1,
    },
  });
}
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || !req.url.startsWith(self.registration.scope))
    return;
  if (new URL(req.url).pathname.endsWith(".mp3")) {
    event.respondWith(listeningResponse(req).catch(() => fetch(req)));
    return;
  }
  event.respondWith(
    caches.open(cacheName).then(async (c) => {
      let hit = await c.match(req, { ignoreSearch: true });
      return hit || fetch(req);
    }),
  );
});
