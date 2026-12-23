// 파일을 하나라도 고치면 버전을 올린다. 한 버전의 파일을 모두 받은 뒤에 한꺼번에 바꾼다
const prefix = "hyejun-english-",
  cacheName = prefix + "5.5.0";
const list = (folder, names, ext = "") => names.split(" ").map((n) => folder + n + ext);
const files = [
  "./",
  ...list("", "index.html style.css manifest.webmanifest"),
  ...list("", "stage3d intro words lessons football news exam camp core plan shelf board grammar session home pages app", ".js"),
  ...list("data/", "k e1 e2 m h u g0 g1 g2 g3", ".js"),
  ...list("assets/", "brand.svg icon192.png icon512.png icons.js pretendard.woff2"),
  ...list("assets/3d/", "hero hero-m hero-night hero-m-night win duo stage-k stage-e stage-m stage-h stage-u", ".webp"),
  ...list("assets/3d/i-", "all ball cards euro exam lesson library listen medal mock news report talk watch whistle", ".webp"),
  ...list("assets/news/news", "1 2 3 4 5 6 7 8 9 10", ".webp"),
];
self.addEventListener("install", (event) =>
  event.waitUntil(
    caches
      .open(cacheName)
      .then((c) => c.addAll(files.map((url) => new Request(url, { cache: "reload" }))))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(prefix) && k !== cacheName).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  ),
);
// 휴대폰의 재생기는 MP3를 조각으로 나눠 달라고 한다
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
    end = match[2] ? Math.min(Number(match[2]), bytes.size - 1) : bytes.size - 1;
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
  if (req.method !== "GET" || !req.url.startsWith(self.registration.scope)) return;
  if (new URL(req.url).pathname.endsWith(".mp3")) {
    event.respondWith(listeningResponse(req).catch(() => fetch(req)));
    return;
  }
  event.respondWith(caches.open(cacheName).then(async (c) => (await c.match(req, { ignoreSearch: true })) || fetch(req)));
});
