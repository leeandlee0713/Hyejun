"use strict";
/* 주소에 맞는 화면을 띄우고, 누르기를 한곳에서 처리한다 */
const TABS = [["home", "홈", "home"], ["today", "훈련", "ball"], ["course", "수업", "book"], ["words", "단어", "cards"], ["grammar", "문법", "blocks"], ["news", "기사", "paper"], ["exam", "시험", "exam"]];
const MENU = [["today", "오늘 훈련"], ["course", "수업"], ["words", "단어장"], ["grammar", "문법"], ["news", "기사"], ["exam", "시험"], ["library", "자료실"]];
const OWNER = { start: "today", plan: "today", match: "today", weekend: "today", review: "today", report: "me", stage: "course", lesson: "course", football: "course", calls: "course", play: "course", test: "course", sets: "exam", toeic: "exam" };
function shell() {
  const on = OWNER[route.name] || route.name, me = db.me;
  const tab = on === "library" ? "course" : on; // 휴대폰 하단 메뉴에는 자료실이 없어 수업을 켜 둔다
  const link = ([to, t], cur = on === to) => go(to, t, cur ? "on" : "", cur ? 'aria-current="page"' : "");
  $("#header").innerHTML = `<div class="bar"><a class="logo" href="#home" aria-label="Goal-to-Goal 홈">${LOGO}</a><nav aria-label="주요 메뉴">${MENU.map((t) => link(t)).join("")}</nav><a class="mebtn" href="#me" aria-label="내 기록"${on === "me" ? ' aria-current="page"' : ""}>${me ? shirt(me.num) : I("user", 24)}<span>내 기록</span></a></div>`;
  $("#tabs").innerHTML = TABS.map(([to, t, ico]) => link([to, solid(ico) + t], tab === to)).join("");
  $("#footer").hidden = route.name !== "home";
  $("#footer").innerHTML = `<div class="foot">${LOGO}${btn2("install", "홈 화면에 추가하기")}${btn2("privacy", "학습 기록 안내")}${btn2("sources", "자료 출처")}${go("library", "PDF 교재")}</div>`;
}
const btn2 = (a, t) => `<button type="button" data-act="${a}">${t}</button>`;

/* ---------- 화면 고르기 ---------- */
const PAGES = {
  home, today, course, football, me, report, library, calls: callsPage, test: testPage, play: playPage, review: reviewPage,
  exam: () => (Object.hasOwn(EXAMS, route.param) ? EXAMS[route.param].page() : examPage()),
  start: () => start(route.param),
  plan: () => plan(route.param),
  stage: () => (/^[0-6]$/.test(route.param) ? stage(+route.param) : course()),
  lesson: () => (/^\d+$/.test(route.param) && units[route.param] ? lesson(units[route.param]) : course()),
  grammar: () => (/^\d+$/.test(route.param) && grammar[route.param] ? gramPage(+route.param) : gramList()),
  news: () => (/^\d+$/.test(route.param) && news[route.param] ? newsPage(+route.param) : newsList()),
  sets: () => (SETS[route.param] ? setsPage(route.param) : examPage()),
  toeic: () => setsPage("U"),
  words: openWords,
  match: () => openMatch((pos) => startHalf(pos), (pos) => pos <= run().pos),
  weekend: () => openMatch((w) => startWeekend(w), (w) => w < Math.floor(run().pos / 10)),
};
// 교재 QR 주소: #words/묶음?word=번호, ?day=일차, ?topic=주제
function openWords() {
  const q = route.query, scope = scopes[route.param] ? route.param : "all", pool = bandWords(scope);
  wb = { scope, day: 0, topic: 0, group: "all", status: STATUS.some(([k]) => k === q.get("status")) ? q.get("status") : "all", q: "", page: 0 };
  const day = +q.get("day"), topic = +q.get("topic"), w = /^\d+$/.test(q.get("word") || "") ? words[q.get("word")] : null;
  if (scope !== "3" && scope !== "5" && scope !== "all" && pool.some((x) => x.day === day)) wb.day = day;
  if (scope === "3" && Number.isInteger(topic) && topic > 0 && topic <= topics.length) wb.topic = topic;
  if (w && pool.includes(w)) {
    if (w.band === 3) wb.topic = w.day;
    else if (scope !== "5" && scope !== "all") wb.day = w.day;
    wb.page = Math.floor(chosen().indexOf(w) / perPage());
    wordsPage();
    return wordSheet(w);
  }
  wordsPage();
}
async function openMatch(open, allowed) {
  const n = +route.param;
  if (!db.me) return location.replace("#start");
  wait("bare");
  try {
    await need(...dataFor());
  } catch {
    return offline("again");
  }
  if (route.name !== "match" && route.name !== "weekend") return;
  if (!/^\d+$/.test(route.param) || n >= TOTAL || !allowed(n)) return location.replace("#today");
  open(n);
}
const spots = new Map(); // 뒤로 왔을 때 보던 자리로 돌아간다
let linked = true, swapped = false, here = location.hash, from = null; // from: 바로 앞 기록의 주소
let renewed = false;
// 지금 화면을 다른 화면으로 바꾼다. 기록은 쌓지 않는다
function swap(to) {
  if (location.hash === "#" + to) return render();
  swapped = linked = true;
  location.replace("#" + to);
}
// 훈련을 마치고 나갈 때: 앞 화면에서 왔으면 되돌아가고, 아니면 바꾼다
function exitTo(to) {
  if (from === "#" + to) history.back();
  else swap(to);
}
function render() {
  const [path, query = ""] = location.hash.slice(1).split("?"), [name, ...rest] = path.split("/");
  route.name = Object.hasOwn(PAGES, name) ? name : "home";
  try {
    route.param = decodeURIComponent(rest.join("/"));
  } catch {
    route.param = "";
  }
  route.query = new URLSearchParams(query);
  silence();
  closePlay(true);
  if (M) closeMock();
  if (sheetEl.open) sheetEl.close();
  shell();
  PAGES[route.name]();
  setTitle();
}
function moved() {
  // 새 버전을 다 받았으면 화면을 옮길 때 바꿔 끼운다. 홈은 첫 장면이 갑자기 나올 수 있어 건너뛴다
  if (renewed && !/^#?(home)?$/.test(location.hash)) return location.reload();
  spots.set(here, scrollY);
  if (!swapped) from = linked ? here : null;
  here = location.hash;
  const back = !linked && spots.get(here);
  linked = swapped = false;
  if (route.name === "start" && !location.hash.startsWith("#start")) ob = null;
  render();
  scrollTo(0, back || 0);
  if (P || sheetEl.open) return;
  root.focus({ preventScroll: true });
}

/* ---------- 창을 여러 개 열었을 때 ---------- */
// 기록을 보여 주는 화면. 글을 쓰는 화면과 그리면서 저장하는 화면은 빼서, 쓰던 글이 지워지거나 두 창이 서로를 부르지 않게 한다
const LIVE = ["home", "today", "plan", "me", "report", "review", "course", "stage", "grammar", "exam"];
// 다른 창이 저장한 기록을 따라간다. 훈련은 이어서 풀게 두고, 선수가 바뀌었으면 새 선수로 연다
function follow() {
  const ours = pull();
  if (ours && M) syncMock(); // 보이지 않는 창도 시험 시간을 저장하니 답은 바로 맞춘다
  if (document.hidden) return; // 화면은 돌아왔을 때 맞춘다
  if (!ours) return reopen("today", "other");
  if (!stale) return;
  stale = false;
  shell();
  if (P && !P.over) P.onSync?.(P);
  else if (!P && !M && LIVE.includes(route.name)) PAGES[route.name]();
}
// 선수가 바뀌면 화면을 통째로 새로 연다. by는 새로 연 뒤 누가 바꿨는지 알릴 때 쓴다
let leaving = false;
function reopen(to, by) {
  if (leaving) return;
  leaving = true;
  history.replaceState({ by }, "", "#" + to);
  location.reload();
}

// 선수가 여럿이면 화면을 떠날 때 지금 선수의 기록도 보관해 둔다. 예전 버전을 띄워 둔 창이 나중에 뛰는 자리를 덮어써도 되찾을 수 있다
function leave() {
  if (M) keepMock();
  if (pull() && roster().length > 1 && !isEmpty(db)) park();
}

/* ---------- 누르기 ---------- */
document.addEventListener("click", (e) => {
  const b = e.target.closest("button, a, summary");
  if (!b) return;
  if (b.tagName === "A") {
    if (!b.hash || b.target || b.origin !== location.origin) return;
    linked = true;
    if (b.closest("#play") && P) {
      // 훈련 화면 안의 링크는 화면을 닫고 이동한다
      e.preventDefault();
      act.jump(b, b.hash.slice(1));
    } else if (b.hash === location.hash) {
      e.preventDefault();
      render();
      scrollTo(0, 0);
    }
    return;
  }
  if (b.dataset.say !== undefined) {
    const same = speaking === b;
    silence();
    if (!same) speakText(b.dataset.say, { uk: !!b.dataset.uk, rate: b.dataset.slow ? 0.66 : undefined, el: b, tap: true });
    return;
  }
  const a = b.dataset.act;
  if (a && act[a]) act[a](b, b.dataset.id ?? "");
});

/* ---------- 안내 창 ---------- */
let installer = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installer = e;
});
Object.assign(act, {
  install() {
    if (installer) {
      installer.prompt();
      installer = null;
      return;
    }
    sheet("홈 화면에 추가하기", `<p><b>아이폰</b><br>사파리에서 공유 버튼을 누르고 ‘홈 화면에 추가’를 골라요.</p><p><b>안드로이드</b><br>크롬 메뉴에서 ‘홈 화면에 추가’를 골라요.</p><p>한 번 열어 두면 인터넷이 끊긴 곳에서도 훈련과 단어장을 쓸 수 있어요.</p><div class="two">${btn("close", "확인", "xl")}</div>`);
  },
  privacy: () =>
    sheet("학습 기록 안내", `<p>훈련 기록과 저장한 단어는 이 기기의 브라우저에만 남아요. 이름, 연락처, 학교를 묻지 않아요.</p><p>인터넷 사용 기록(캐시)을 지우면 기록도 사라져요. 기기를 바꾸기 전에 내 기록에서 파일로 내려받아 두세요.</p><p>녹음한 목소리는 저장하거나 보내지 않고, 화면을 떠나면 사라져요. 영어 음성은 기기의 음성 기능으로 들려드려요.</p><div class="two">${btn("close", "확인", "xl")}</div>`),
  sources: () =>
    sheet("자료 출처", `<p>단어 3,000개는 <a href="${MOE}" target="_blank" rel="noopener">교육부 고시 제2022-33호 별책 14</a>의 기본 어휘를 따랐어요.</p><p>일부 예문은 <a href="https://tatoeba.org/en/downloads" target="_blank" rel="noopener">Tatoeba CC0</a> 문장이에요. 글꼴은 <a href="https://github.com/orioncactus/pretendard" target="_blank" rel="noopener">Pretendard</a>, 아이콘은 <a href="https://lucide.dev" target="_blank" rel="noopener">Lucide</a>를 써요.</p><p>수능과 토익 유형 문제, 기사, 대화는 이 사이트에서 새로 썼어요. 기사와 지문에 나오는 구단과 선수는 모두 지어낸 이름이에요.</p><div class="two">${btn("close", "확인", "xl")}</div>`),
});

/* ---------- 시작 ---------- */
history.scrollRestoration = "manual";
window.addEventListener("hashchange", moved);
window.addEventListener("pagehide", leave);
// 잠든 창은 storage 소식을 놓칠 수 있어 돌아왔을 때도 확인한다
window.addEventListener("storage", (e) => (e.key === KEY || e.key === null) && follow());
window.addEventListener("pageshow", (e) => e.persisted && follow());
document.addEventListener("visibilitychange", () => (document.hidden ? (silence(), leave()) : follow()));
render();
document.documentElement.classList.add("built");
if (history.state?.by) {
  toast(`${history.state.by === "other" ? "다른 창에서 " : ""}${db.me ? db.me.num + "번" : "새"} 선수로 바꿨어요`);
  history.replaceState(null, "");
}
if ("serviceWorker" in navigator) {
  const sw = navigator.serviceWorker, had = !!sw.controller;
  sw.addEventListener("controllerchange", async () => {
    // 이 창보다 새 버전이 저장됐을 때만 다시 연다. 이 소식은 예전 저장분을 지우기 전에 올 수 있어 버전끼리 비교한다
    const mine = "goal-to-goal-app-" + (document.documentElement.dataset.v || "0");
    const names = (await caches.keys()).filter((k) => k.startsWith("goal-to-goal-app-"));
    renewed = had && names.some((k) => k.localeCompare(mine, "en", { numeric: true }) > 0);
  });
  window.addEventListener("load", () => setTimeout(() => sw.register("./sw.js").catch(() => {}), 4500));
  // 홈 화면에 추가한 앱은 며칠씩 켜져 있기도 해서 돌아올 때도 새 버전을 찾는다
  document.addEventListener("visibilitychange", () => document.hidden || sw.getRegistration().then((r) => r?.update()).catch(() => {}));
}
