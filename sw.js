// 파일을 하나라도 고치면 버전을 올린다. 한 버전의 파일을 모두 받은 뒤에 한꺼번에 바꾼다
// 화면을 열 때마다 서버의 이 버전 줄을 읽어 비교하므로 줄의 모양을 바꾸지 않는다
const version = "5.5.1";
const prefix = "goal-to-goal-app-",
  oldPrefix = "hyejun-english-", // 5.5.0까지 쓰던 이름
  cacheName = prefix + version;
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
let began = 0;
self.addEventListener("install", (event) => {
  began = Date.now();
  event.waitUntil(
    caches
      .open(cacheName)
      .then((c) => c.addAll(files.map((url) => new Request(url, { cache: "reload" }))))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (event) =>
  event.waitUntil(
    caches
      .keys()
      .then(async (keys) => {
        await Promise.all(keys.filter((k) => (k.startsWith(prefix) || k.startsWith(oldPrefix)) && k !== cacheName).map((k) => caches.delete(k)));
        await self.clients.claim();
        if (keys.some((k) => k.startsWith(oldPrefix))) reopen();
      }),
  ),
);
// 5.5.0까지는 저장해 둔 예전 화면부터 보여 줬다. 그런 창이 막 열렸으면 새 버전으로 한 번 다시 연다. 10초가 넘었거나 뒤에 있는 창은 화면을 옮길 때 바뀐다
async function reopen() {
  if (!(Date.now() - began < 10000)) return;
  for (const w of await self.clients.matchAll({ type: "window" }))
    if (w.visibilityState === "visible") w.navigate?.("./?renew").catch(() => {});
}
const newer = (v) => !!v && v.localeCompare(version, "en", { numeric: true }) > 0;
// 서버에 올라온 버전. 인터넷이 없거나 느리면 빈 값이라 저장해 둔 화면을 쓴다
async function liveVersion() {
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 2500);
  try {
    const res = await fetch("./sw.js", { cache: "no-store", signal: stop.signal });
    return (res.ok && /^const version = "([\d.]+)";/m.exec(await res.text())?.[1]) || "";
  } catch {
    return "";
  } finally {
    clearTimeout(timer);
  }
}
// 브라우저가 메모리에 둔 예전 파일을 다시 쓰지 않게 코드 파일의 주소에 버전을 붙인다
async function stamp(res, v) {
  const html = (await res.text()).replace("<html ", `<html data-v="${v}" `).replace(/(src|href)="(\.\/[^"?]+\.(?:js|css))"/g, `$1="$2?v=${v}"`);
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
async function openPage(req) {
  const stored = await (await caches.open(cacheName)).match(req, { ignoreSearch: true });
  if (!stored?.headers.get("Content-Type")?.includes("html")) return stored || fetch(req);
  const live = await liveVersion();
  if (newer(live))
    try {
      const res = await fetch("./", { cache: "no-cache" });
      if (res.ok) return await stamp(res, live);
    } catch {}
  return stamp(stored, version);
}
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
  if (req.mode === "navigate") return event.respondWith(openPage(req));
  // 새 버전으로 연 창의 코드 파일은 서버에서 받아 두 버전이 섞이지 않게 한다
  if (newer(new URL(req.url).searchParams.get("v"))) return event.respondWith(fetch(req, { cache: "no-cache" }));
  event.respondWith(caches.open(cacheName).then(async (c) => (await c.match(req, { ignoreSearch: true })) || fetch(req)));
});
