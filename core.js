"use strict";
/* 공통 도구: 화면 조각, 저장, 소리, 알림 창 */
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = $("#page"),
  sheetEl = $("#sheet"),
  playEl = $("#play");
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const num = (n) => Number(n).toLocaleString("ko-KR");
const clampN = (n, a, b) => Math.min(b, Math.max(a, n));
// 받침에 맞는 조사를 붙인다. josa("단어", "을를") → 단어를
// 끝에 붙은 괄호와 문장 부호는 건너뛰고 마지막 글자로 판별한다. josa("안건 (목록)", "을를") → 안건 (목록)을
const josa = (t, pair) => {
  const c = String(t).replace(/[^0-9A-Za-z가-힣]+$/, "").slice(-1), n = c.charCodeAt(0) - 0xac00;
  return t + pair[(n >= 0 && n < 11172 ? n % 28 : c && "013678".includes(c)) ? 0 : 1];
};
// 여러 뜻 가운데 말로 묻기 좋은 대표 뜻 하나. "(운동을) 하다" → 운동을 하다, "안건 (목록)" → 안건
const mainKo = (ko) => ko.replace(/\s*\([^)]*\)\s*$/, "").replace(/[()]/g, "").split(/[,·]/)[0].replace(/^~\s+/, "").trim() || ko;
const attr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/* ---------- 아이콘과 로고 ---------- */
const I = (n, s = 20) =>
  `<svg class="ico" aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[n]}</svg>`;
const art = (name, cls = "", s = 96) => `<img class="art3 ${cls}" src="./assets/3d/i-${name}.webp" alt="" width="${s}" height="${s}" loading="lazy" decoding="async">`;
const LOGO =
  '<svg class="wordmark" viewBox="0 0 225.38 33.2" aria-hidden="true"><path d="M23.57 11.39A11.58 11.58 0 1 0 25.78 18.41L15.04 18.41M32.52 22.1a7.68 7.68 0 1 0 15.36 0a7.68 7.68 0 1 0 -15.36 0ZM54.62 22.1a7.68 7.68 0 1 0 15.36 0a7.68 7.68 0 1 0 -15.36 0ZM69.98 14.52V29.78M77.82 5.82V29.78M86.46 22.4H90.82M101.42 8.22V29.78M98.06 14.42H106.42M135.36 22.4H139.72M168.51 11.39A11.58 11.58 0 1 0 170.72 18.41L159.98 18.41M177.46 22.1a7.68 7.68 0 1 0 15.36 0a7.68 7.68 0 1 0 -15.36 0ZM199.56 22.1a7.68 7.68 0 1 0 15.36 0a7.68 7.68 0 1 0 -15.36 0ZM214.92 14.52V29.78M222.76 5.82V29.78" fill="none" stroke="currentColor" stroke-width="5.24" stroke-linecap="round" stroke-linejoin="round"/><circle cx="120.44" cy="22.1" r="10.3" fill="#00a35c"/><path d="M120.44 16.95L125.34 20.51L123.47 26.27L117.41 26.27L115.54 20.51Z" fill="#fff"/></svg>';
// 채운 모양 아이콘(하단 탭)
const SOLID = {
  home: '<path d="M11.1 2.8a1.5 1.5 0 0 1 1.8 0l7 5.2A2.8 2.8 0 0 1 21 10.200V18.200A2.800 2.800 0 0 1 18.200 21H15v-4.800a3 3 0 0 0-6 0V21H5.800A2.800 2.800 0 0 1 3 18.200v-8A2.800 2.800 0 0 1 4.100 8Z"/>',
  ball: '<circle cx="12" cy="12" r="9.600"/><path fill="#fff" d="m12 7.900 3.900 2.830-1.490 4.590H9.590L8.100 10.730Z"/><path stroke="#fff" stroke-width="1.500" stroke-linecap="round" d="M12 7.900V3.200M15.900 10.730l4.500-1.500M14.410 15.320l2.800 3.900M9.590 15.320l-2.800 3.900M8.100 10.730l-4.500-1.500"/>',
  book: '<path d="M11.100 6.300C9.300 4.900 6.900 4.200 4.300 4.300A1.700 1.700 0 0 0 2.600 6v11a1.700 1.700 0 0 0 1.800 1.700c2.500-.1 4.800.5 6.700 1.800Zm1.800 0c1.800-1.400 4.200-2.100 6.800-2A1.700 1.700 0 0 1 21.400 6v11a1.700 1.700 0 0 1-1.800 1.700c-2.500-.1-4.800.5-6.700 1.800Z"/>',
  cards: '<path opacity=".45" d="M9.500 2.500h8.200A2.800 2.800 0 0 1 20.500 5.300v10.900a2.800 2.800 0 0 1-2.200 2.700V8.800a3.900 3.900 0 0 0-3.900-3.900H7A2.800 2.800 0 0 1 9.500 2.500Z"/><rect x="3.500" y="6.500" width="13" height="15" rx="2.800"/><path stroke="#fff" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" fill="none" d="m7.300 17 2.700-6.500 2.700 6.500M8.200 15h3.600"/>',
  blocks: '<rect x="7.200" y="2.600" width="9.600" height="8.600" rx="2.400"/><rect opacity=".45" x="2.200" y="12.800" width="9.600" height="8.600" rx="2.400"/><rect x="13.200" y="12.800" width="8.600" height="8.600" rx="2.400"/>',
  paper: '<path opacity=".45" d="M18.900 8.200h.4a2.300 2.300 0 0 1 2.300 2.300v7.300a2.700 2.700 0 0 1-2.700 2.700Z"/><rect x="2.400" y="3.500" width="15" height="17" rx="2.800"/><path stroke="#fff" stroke-width="1.700" stroke-linecap="round" fill="none" d="M6.300 8.300h7.200M6.300 12h7.200M6.300 15.700h3.800"/>',
  exam: '<path d="M7.300 2.500h9.400a2.800 2.800 0 0 1 2.800 2.800v13.400a2.800 2.800 0 0 1-2.800 2.800H7.300a2.800 2.800 0 0 1-2.800-2.800V5.300a2.800 2.800 0 0 1 2.800-2.800Z"/><path stroke="#fff" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round" fill="none" d="m8.300 8.300 1.300 1.300 2.300-2.500M14.300 8.700h1.400M8.300 15.200l1.300 1.300 2.300-2.500M14.300 15.600h1.400"/>',
};
const solid = (n) => `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">${SOLID[n]}</svg>`;
const BALL =
  '<svg class="fb-ball" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#fff"/><path fill="#16201b" d="m12 7.200 4.560 3.320-1.740 5.360H9.180L7.440 10.520ZM12 1.200l3.300 1.100L12 4.700 8.700 2.300ZM22.200 9.200l.3 4.100-3-2.200 1.200-3.600ZM18.400 20.600l-3.700 1.900.9-3.500h3.900ZM5.600 20.600l-1.100-1.600h3.900l.9 3.500ZM1.800 9.200l1.500-1.700 1.200 3.600-3 2.200Z"/><path stroke="#16201b" stroke-width=".9" d="M12 7.200V4.700M16.560 10.520l2.940.6M14.820 15.880l.8 3.120M9.180 15.880 8.400 19M7.440 10.520l-2.940.6"/><circle cx="12" cy="12" r="11" fill="none" stroke="#16201b" stroke-opacity=".16"/></svg>';
const goalMark = (flip) =>
  `<svg class="post${flip ? " rev" : ""}" viewBox="0 0 16 28" aria-hidden="true"><path class="net" d="M5 3.500 14.500 5M5 9.500l9.500.5M5 15h9.500M5 20.500l9.500-.5M8.500 3.500v21M11.800 4v20"/><path class="bar" d="M14.500 2.500h-7a4.500 4.500 0 0 0-4.500 4.500v14a4.500 4.500 0 0 0 4.500 4.500h7"/></svg>`;
// 골대에서 골대로 굴러가는 진행 표시
const track = (p, cls = "", label = "진행") =>
  `<div class="track ${cls}" style="--p:${p}" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(p * 100)}">${goalMark()}<span class="lane"><i></i><b><em>${BALL}</em></b></span>${goalMark(true)}</div>`;
const setTrack = (el, p) => {
  if (!el) return;
  el.style.setProperty("--p", p);
  el.setAttribute("aria-valuenow", Math.round(p * 100));
};
const shirt = (n) =>
  `<svg class="shirt" viewBox="0 0 40 36" aria-hidden="true"><path d="M13.500 2.500 3.600 6.700a2.600 2.600 0 0 0-1.500 3.100l1.700 5.700a2.300 2.300 0 0 0 2.900 1.500l2.300-.7v14.900a2.800 2.800 0 0 0 2.800 2.800h16.400a2.800 2.800 0 0 0 2.800-2.800V16.300l2.300.7a2.300 2.300 0 0 0 2.900-1.500l1.700-5.700a2.600 2.600 0 0 0-1.500-3.100l-9.900-4.200a6.600 6.600 0 0 1-13 0Z" fill="currentColor"/><text x="20" y="25.500" text-anchor="middle">${n}</text></svg>`;

/* ---------- 저장 ---------- */
// KEY에는 지금 뛰는 선수의 기록이 통째로 있다. 쉬는 선수의 기록은 같은 모양으로 PARK + id에, 선수마다 id·번호·단계는 LIST에 둔다
const KEY = "hyejun.english.v1", PARK = "g2g.player.", LIST = "g2g.players", MAX_PLAYERS = 3;
const blank = () => ({ done: [], retry: [], checks: {}, saved: [], known: [], miss: [], errors: [], dates: [], last: -1, level: null, me: null, runs: {}, log: {}, srs: {}, sess: null, best: {} });
const stored = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const forget = (key) => {
  try {
    localStorage.removeItem(key);
  } catch {}
};
const parse = (text) => {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
};
const pidOf = (d) => d.pid || "1"; // 선수를 나누기 전의 기록에는 pid가 없다
const newId = () => Date.now().toString(36);
let seen = stored(KEY); // 이 창이 마지막으로 읽거나 쓴 원문
let db = Object.assign(blank(), parse(seen));
let stale = false; // 다른 창의 기록을 읽었는데 화면은 아직 그대로다
// 선수를 바꾸다 끊기거나 화면을 떠나면(app.js의 leave) 한 선수의 기록이 두 곳에 남는다. 뛰는 쪽을 믿고 보관본을 지운다
if (parse(seen)) forget(PARK + pidOf(db));
else if (stored(PARK + pidOf(db))) db.pid = newId(); // 뛰는 쪽을 읽지 못했으면 보관본을 지키고 새 자리에서 시작한다

const dateKey = (d = new Date()) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].join("-");
const dayNo = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const UNITS = ["me", "sess", "attempt", "mock", "mix"]; // 나누면 뜻이 깨지는 묶음
// 두 창에서 따로 바뀐 기록을 합친다. was는 이 창이 마지막으로 본 기록이다
// 한쪽만 바뀐 것은 바뀐 쪽을 따른다. 둘 다 바뀌었으면 번호 목록은 더하고 뺀 것을, 하루 기록은 늘어난 수를 합치고, 나머지는 저장된 쪽을 따른다
function blend(was, mine, theirs, top = "", depth = 0) {
  if (same(mine, was)) return theirs;
  if (same(theirs, was)) return mine;
  const log = top === "log", lists = Array.isArray(mine) && Array.isArray(theirs);
  if (log && typeof theirs === "number") return theirs + mine - (was || 0);
  if (lists && depth === 1) return [...theirs.filter((x) => mine.includes(x) || !was?.includes(x)), ...mine.filter((x) => !was?.includes(x) && !theirs.includes(x))];
  if (!mine || !theirs || typeof theirs !== "object" || UNITS.includes(top) || (lists && !log)) return theirs;
  const out = lists ? [] : {};
  for (const k of new Set([...Object.keys(theirs), ...Object.keys(mine)])) {
    const v = blend(was?.[k], mine[k], theirs[k], top || k, depth + 1);
    if (v !== undefined) out[k] = v;
  }
  return out;
}
// 다른 창이 저장한 기록을 읽어 합친다. 다른 창에서 선수를 바꿨으면 그대로 두고 false를 돌려준다
function pull() {
  const raw = stored(KEY), theirs = raw !== seen && parse(raw), id = pidOf(db);
  if (!theirs) return true;
  if (pidOf(theirs) !== id) {
    // 선수 바꾸기가 없던 버전을 띄워 둔 창은 보관하지 않고 덮어쓴다. 이때는 이 창에 남은 기록을 대신 보관한다
    if (!stored(PARK + id) && parse(stored(LIST))?.some((p) => p.id === id)) park();
    return false;
  }
  const next = tidy(blend(Object.assign(blank(), parse(seen)), db, Object.assign(blank(), theirs)));
  stale ||= !same({ ...next, attempt: 0 }, { ...db, attempt: 0 }); // 모의고사 시간은 5초마다 바뀌어 빼고 본다
  db = next;
  seen = raw;
  return true;
}
let saveWarned = false;
function save(practice = false) {
  const before = seen;
  if (!pull()) return follow();
  if (seen !== before) setTimeout(follow); // 화면도 곧 맞춘다
  if (practice && !db.dates.includes(dateKey())) db.dates.push(dateKey());
  const text = JSON.stringify(db);
  if (text === stored(KEY)) return;
  try {
    localStorage.setItem(KEY, text);
    seen = text;
  } catch {
    if (!saveWarned) toast("저장 공간이 없어 이 창에서만 기록돼요");
    saveWarned = true;
  }
}
// 합치지 않고 지금 선수의 기록을 통째로 바꾼다. 자리(pid)는 그대로 둔다
function overwrite(next) {
  pull();
  db = { ...next, ...(db.pid && { pid: db.pid }) };
  forget(PARK + pidOf(db)); // 화면을 떠날 때 보관한 옛 기록이 남지 않게 한다
  save();
}

/* ---------- 선수 ---------- */
// 지금 뛰는 선수의 기록을 보관 자리에 복사한다
function park() {
  const id = pidOf(db);
  try {
    localStorage.setItem(PARK + id, JSON.stringify({ ...db, pid: id }));
    return true;
  } catch {
    return false;
  }
}
// 선수 목록. 지금 뛰는 선수의 번호와 단계는 기록에서 바로 읽는다
function roster() {
  const id = pidOf(db), list = (parse(stored(LIST)) || []).filter((p) => p.id === id || stored(PARK + p.id)), at = list.findIndex((p) => p.id === id);
  list.splice(at < 0 ? list.length : at, 1, { id, num: db.me?.num, stage: db.me?.stage });
  return list;
}
// 지킬 기록이 있는지 본다. 마지막으로 본 화면과 읽는 빠르기만 있으면 빈 자리다
const isEmpty = (d) => Object.entries(d).every(([k, v]) => ["pid", "last", "recent", "lastNews", "rate", "per", "mix", "gk"].includes(k) || v == null || (typeof v === "object" && !Object.keys(v).length));
// 뛰는 선수를 바꾼다. rec는 새로 더하는 선수의 첫 기록이다. 부른 쪽에서 화면을 새로 연다
// 어느 줄에서 끊겨도 모든 기록이 뛰는 자리나 보관 자리에 남는다. 저장 공간이 모자라면 원래대로 두고 false를 돌려준다
function switchTo(id, rec = parse(stored(PARK + id))) {
  if (!pull() || !rec) return false;
  const at = pidOf(db), used = !isEmpty(db); // 모두 지운 자리는 보관하지 않고 목록에서 뺀다
  const list = roster().filter((p) => p.id !== at || used);
  if (!list.some((p) => p.id === id)) list.push({ id, num: rec.me?.num, stage: rec.me?.stage });
  try {
    if (used && !park()) throw 0;
    localStorage.setItem(LIST, JSON.stringify(list));
    localStorage.setItem(KEY, JSON.stringify({ ...rec, pid: id }));
  } catch {
    forget(PARK + at);
    return false;
  }
  forget(PARK + id);
  return true;
}

/* ---------- 기록하기 ---------- */
const has = (a, id) => db[a].includes(id);
const mark = (a, id, yes) => {
  db[a] = db[a].filter((x) => x !== id);
  if (yes) db[a].push(id);
};
// 하루 기록: s 초, q 푼 문제, ok 맞힌 문제, h 뛴 하프 수, a 영역별 [푼, 맞힌]
const dayLog = (k = dateKey()) => (db.log[k] ??= { s: 0, q: 0, ok: 0, h: 0, a: {} });
let lastTick = 0;
function tick() {
  const now = Date.now(),
    dt = (now - lastTick) / 1000;
  lastTick = now;
  if (dt > 0) dayLog().s += dt < 75 ? dt : 5;
}
function logAnswer(ok, area = "word") {
  tick();
  const L = dayLog(),
    a = (L.a[area] ??= [0, 0]);
  L.q++;
  a[0]++;
  if (ok) L.ok++, a[1]++;
}

/* ---------- 섞기 ---------- */
const rng = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const shuffle = (arr, r = Math.random) => {
  arr = arr.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

/* ---------- 소리 ---------- */
const rates = [["느리게", 0.72], ["보통", 0.92], ["경기 속도", 1.08]];
const recordings = new Map(); // 미리 만든 듣기 음성(문제은행)
exam.forEach((q, i) => {
  if (q.listen && !recordings.has(q.passage)) recordings.set(q.passage, "./audio/listen-" + String(i).padStart(3, "0") + ".mp3");
});
let player = null, speaking = null, voiceRun = 0, warnedUK = false;
// 카카오톡 같은 앱 안에서 열면 소리가 나지 않거나 기록이 따로 남는다
const UA = navigator.userAgent, kakao = /KAKAOTALK/i.test(UA);
const inApp = kakao || /NAVER\(inapp|Instagram|FBAN|FBAV|FB_IAB|\bLine\/|DaumApps|; wv\)/i.test(UA);
// 영어 소리가 나지 않는 상태. 듣기 문제를 글로 바꿔 보여 준다
let silent = !window.speechSynthesis;
document.documentElement.classList.toggle("silent", silent);
const READ = "글로 읽고 골라요";
function setSilent(on) {
  if (silent === on) return;
  silent = on;
  document.documentElement.classList.toggle("silent", on);
  if (!on) return;
  $$(".tts .hear-p").forEach((p) => (p.textContent = READ));
  $$(".tts + .scr").forEach((d) => (d.open = true));
}
function soundHelp() {
  if (inApp) return sheet("브라우저에서 열면<br>소리가 나요", `<p>${kakao ? "카카오톡" : "앱"} 안에서는 영어 소리가 나지 않아요. 브라우저로 옮기면 소리도 나고 훈련 기록도 계속 남아요.</p><div class="two">${btn("close", "닫기", "gray xl")}${btn("openOut", "브라우저에서 열기", "xl grow")}</div>`);
  sheet("이 기기에는<br>영어 음성이 없어요", `<p>크롬이나 엣지에서 열면 영어 음성을 들을 수 있어요. 휴대폰은 설정에서 ‘음성’을 찾아 영어를 더해 주세요.</p><p>그동안 듣기 문제는 글로 보여 드려요.</p><div class="two">${btn("close", "확인", "xl")}</div>`);
}
const NOVELTY = /albert|bad news|bahh|bells|boing|bubbles|cellos|fred|good news|jester|junior|organ|superstar|trinoids|whisper|wobble|zarvox|ralph|kathy|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley/i;
const voiceRank = (v) => (/natural|neural|premium/i.test(v.name) ? 5 : 0) + (/google|enhanced|siri/i.test(v.name) ? 3 : 0) + (/samantha|daniel|serena|kate|aria|jenny|guy|sonia|ryan/i.test(v.name) ? 2 : 0) + (v.localService ? (navigator.onLine === false ? 9 : 0.5) : 0);
function voices(uk) {
  const all = (window.speechSynthesis?.getVoices() || []).filter((v) => /^en[-_]/i.test(v.lang) && !NOVELTY.test(v.name)).sort((a, b) => voiceRank(b) - voiceRank(a));
  const want = all.filter((v) => (uk ? /^en[-_]gb/i : /^en[-_]us/i).test(v.lang));
  return { list: want.length ? want : all, exact: want.length > 0 || !all.length };
}
if (window.speechSynthesis) {
  speechSynthesis.getVoices();
  speechSynthesis.addEventListener?.("voiceschanged", () => voices());
  // 아이폰은 첫 누르기 안에서 한 번 말하게 해야 그다음부터 저절로 들려준다
  addEventListener("click", () => {
    const u = new SpeechSynthesisUtterance(" ");
    u.volume = 0;
    speechSynthesis.speak(u);
  }, { once: true, capture: true });
}
function silence() {
  voiceRun++;
  if (player) {
    player.onended = player.onerror = null;
    player.pause();
    player = null;
  }
  speaking?.classList.remove("talking");
  speaking = null;
  window.speechSynthesis?.cancel();
}
// text: "A 문장 / B 문장" 또는 "A: ...\nB: ..." 는 두 사람 목소리로 읽는다
function speakText(text, { uk = false, rate, el = null, done, tap = false } = {}) {
  silence();
  const run = voiceRun;
  speaking = el;
  el?.classList.add("talking");
  const end = () => {
    if (run !== voiceRun) return;
    el?.classList.remove("talking");
    if (speaking === el) speaking = null;
    done?.();
  };
  const clip = recordings.get(text);
  const mute = () => {
    if (run !== voiceRun) return;
    setSilent(true);
    end();
    if (tap) soundHelp();
  };
  const viaVoice = () => {
    if (!window.speechSynthesis) return mute();
    const { list, exact } = voices(uk);
    if (uk && !exact && !warnedUK) {
      warnedUK = true;
      toast("영국 영어 음성이 없어 다른 영어 음성으로 들려드려요");
    }
    const talk = /^[AB]: /m.test(text), parts = [];
    let who = 0;
    (talk ? text.split("\n") : text.split(/\s+\/\s+/)).forEach((line, i) => {
      if (talk) who = line.startsWith("B:") ? 1 : 0;
      else who = i % 2;
      line.replace(/^[AB]: /, "").replace(/_{2,}/g, "blank").replace(/([?!.])\s+/g, "$1\n").split(/\n+/).forEach((s) => s.trim() && parts.push([s.trim(), who]));
    });
    const next = () => {
      if (run !== voiceRun) return;
      const p = parts.shift();
      if (!p) return end();
      const u = new SpeechSynthesisUtterance(p[0]), t0 = performance.now();
      let began = false;
      u.lang = uk ? "en-GB" : "en-US";
      u.rate = rate || rates[db.rate ?? 1][1];
      if (list.length) u.voice = list[p[1] % list.length];
      if (list.length < 2 && p[1]) u.pitch = 0.82;
      u.onstart = () => {
        began = true;
        if (run === voiceRun) setSilent(false);
      };
      // 영어 음성이 없는 기기는 시작도 하지 않고 곧바로 끝낸다
      u.onend = () => (began || performance.now() - t0 > 120 ? next() : mute());
      u.onerror = (e) => {
        if (run !== voiceRun || ["canceled", "interrupted"].includes(e.error)) return;
        /unavailable|failed|hardware/.test(e.error) ? mute() : end();
      };
      speechSynthesis.speak(u);
      setTimeout(() => run === voiceRun && !began && end(), 5000);
    };
    next();
  };
  if (clip && typeof Audio === "function") {
    const a = (player = new Audio(clip));
    a.playbackRate = rate && rate < 0.8 ? 0.8 : 1;
    a.onended = end;
    a.onerror = () => run === voiceRun && viaVoice();
    a.play().catch(() => run === voiceRun && viaVoice());
  } else viaVoice();
}
const sayBtn = (t, { s = 20, label = "", uk = false, cls = "", slow = false } = {}) =>
  `<button type="button" class="say ${cls}" data-say="${attr(t)}"${uk ? ' data-uk="1"' : ""}${slow ? ' data-slow="1"' : ""} aria-label="${attr((slow ? "천천히 듣기 " : "듣기 ") + t.slice(0, 80))}"><span class="wave" aria-hidden="true"><i></i><i></i><i></i></span>${I("volume-2", s)}${label ? `<span>${label}</span>` : ""}</button>`;
const speedBar = () =>
  `<div class="seg small" role="group" aria-label="음성 속도">${rates.map(([n], i) => `<button type="button" data-act="rate" data-id="${i}" aria-pressed="${(db.rate ?? 1) === i}">${n}</button>`).join("")}</div>`;

/* ---------- 버튼, 줄, 알림 ---------- */
const btn = (a, t, cls = "", id = "", more = "") => `<button type="button" class="btn ${cls}" data-act="${a}" data-id="${attr(id)}" ${more}>${t}</button>`;
const go = (to, t, cls = "", more = "") => `<a href="#${to}" class="${cls}" ${more}>${t}</a>`;
const chev = I("chevron-right", 20);
// 목록 한 줄. ico: 3D 그림 이름 또는 html
const row = (to, ico, t, d = "", end = chev, cls = "") =>
  `<a class="row ${cls}" href="#${to}">${ico ? `<span class="row-i">${ico[0] === "<" ? ico : art(ico, "", 40)}</span>` : ""}<span class="row-t"><b>${t}</b>${d ? `<small>${d}</small>` : ""}</span><span class="row-e">${end}</span></a>`;
const head = (t, d = "", back = "", tools = "") =>
  `<header class="hd">${back ? `<a class="back" href="#${back}" aria-label="뒤로">${I("chevron-left", 24)}</a>` : ""}<div><h1>${t}</h1>${d ? `<p>${d}</p>` : ""}</div>${tools}</header>`;
let toastTimer;
function toast(t) {
  const el = $("#toast");
  el.textContent = t;
  el.className = "show";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (el.className = ""), 2800);
}
function sheet(title, body, { wide = false, onClose } = {}) {
  sheetEl.className = wide ? "wide" : "";
  sheetEl.innerHTML = `<div class="sheet-in"><div class="sheet-h"><h2 id="sheetT">${title}</h2><button type="button" class="x" aria-label="닫기" data-act="close">${I("x", 22)}</button></div><div class="sheet-b">${body}</div></div>`;
  sheetEl._onClose = onClose;
  if (!sheetEl.open) sheetEl.showModal();
  $(".sheet-in", sheetEl).scrollTop = 0;
}
sheetEl.addEventListener("click", (e) => e.target === sheetEl && sheetEl.close());
sheetEl.addEventListener("close", () => {
  silence();
  const f = sheetEl._onClose;
  sheetEl._onClose = null;
  f?.();
});
const empty = (ico, t, d, action = "") => `<div class="empty">${art(ico, "", 96)}<b>${t}</b><p>${d}</p>${action}</div>`;

/* ---------- 동작 등록 ---------- */
const act = {
  close: () => sheetEl.close(),
  openOut() {
    const url = location.origin + location.pathname;
    if (kakao) location.href = "kakaotalk://web/openExternal?url=" + encodeURIComponent(url);
    else if (/Android/i.test(UA)) location.href = `intent://${url.replace(/^https?:\/\//, "")}#Intent;scheme=${location.protocol.slice(0, -1)};end`;
    else sheet("Safari에서 열어 주세요", `<p>화면 위나 아래의 메뉴를 누르고 ‘Safari로 열기’를 골라 주세요. 메뉴가 보이지 않으면 주소를 복사해 Safari에 붙여 넣으세요.</p><div class="two">${btn("close", "닫기", "gray xl")}${btn("copyUrl", "주소 복사하기", "xl grow", url)}</div>`);
  },
  copyUrl: (b, url) => navigator.clipboard?.writeText(url).then(() => toast("주소를 복사했어요"), () => toast(url)),
  rate(b, id) {
    db.rate = +id;
    save();
    $$("[data-act=rate]").forEach((e) => e.setAttribute("aria-pressed", e.dataset.id === id));
  },
};

/* ---------- 녹음(기기 안에서만) ---------- */
let recorder = null, recUrl = null;
async function record(b) {
  const box = b.closest(".rec");
  if (recorder) {
    recorder.stop();
    return;
  }
  silence();
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") return toast("이 기기에서는 녹음을 쓸 수 없어요. 소리 내어 말해 보세요");
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch {
    return toast("마이크를 허용하면 내 발음을 들어 볼 수 있어요");
  }
  const chunks = [];
  recorder = new MediaRecorder(stream);
  recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  recorder.onstop = () => {
    stream.getTracks().forEach((t) => t.stop());
    if (recUrl) URL.revokeObjectURL(recUrl);
    recUrl = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType }));
    recorder = null;
    if (box?.isConnected) {
      box.classList.remove("on");
      box.classList.add("has");
      $(".rec-l", box).textContent = "다시 녹음하기";
    }
  };
  recorder.start();
  setTimeout(() => recorder?.state === "recording" && recorder.stop(), 20000);
  box.classList.add("on");
  $(".rec-l", box).textContent = "녹음 끝내기";
}
const recBox = () =>
  `<div class="rec"><button type="button" class="btn weak l" data-act="rec">${I("mic", 20)}<span class="rec-l">내 목소리 녹음하기</span></button><button type="button" class="btn gray l mine" data-act="recPlay">${I("play", 18)}내 목소리 듣기</button></div>`;
act.rec = (b) => record(b);
act.recPlay = (b) => {
  if (!recUrl) return;
  silence();
  player = new Audio(recUrl);
  player.play().catch(() => {});
};
const stopRecording = () => {
  if (recorder?.state === "recording") recorder.stop();
};
