"use strict";
const $ = (s) => document.querySelector(s),
  root = $("#page"),
  modal = $("#pop");
const I = (n, s = 20) =>
  '<svg aria-hidden="true" width="' +
  s +
  '" height="' +
  s +
  '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
  icons[n] +
  "</svg>";
const ball =
  '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.6"><circle cx="12" cy="12" r="10"/><path fill="currentColor" d="M12 8 8 11l1.5 5h5l1.5-5Z"/><path d="M12 8V4l4-1M8 11 4 9l1-4m4 11-3 3-3-3m12 0 3 3 3-3m-5-5 4-2-1-4M8 3l4 1M2 12l2-3m8 13-6-3m12 0-6 3m10-7-2-6"/></svg>';
const courses = ["기초 영어", "일상 회화", "수능 영어", "축구 영어"],
  sub = [
    "알파벳부터 기초 문장까지",
    "매일 쓰는 생활 속 표현",
    "유형별 독해와 핵심 어휘",
    "훈련과 경기 속 영어",
  ],
  levels = ["첫걸음", "입문", "초급", "초중급", "중급", "중상급", "상급"];
const today = (date = new Date()) =>
  [date.getFullYear(), date.getMonth() + 1, date.getDate()].join("-");
const key = "hyejun.english.v1";
let db = {
  done: [],
  retry: [],
  checks: {},
  saved: [],
  known: [],
  miss: [],
  errors: [],
  dates: [],
  last: -1,
  level: null,
};
try {
  Object.assign(db, JSON.parse(localStorage.getItem(key) || "{}"));
} catch {}
let timer,
  active,
  slide = 0,
  qu,
  card,
  route = "",
  param = "",
  filter = "all",
  setFilter = "all",
  search = "",
  mode = "all";
function toast(t) {
  $("#toast").textContent = t;
  $("#toast").className = "show";
  clearTimeout(timer);
  timer = setTimeout(() => ($("#toast").className = ""), 2800);
}
function save(practice = false) {
  if (practice && !db.dates.includes(today())) db.dates.push(today());
  try {
    localStorage.setItem(key, JSON.stringify(db));
  } catch {
    toast("저장 공간을 사용할 수 없어 현재 창에서만 기록됩니다.");
  }
}
const has = (a, id) => db[a].includes(id),
  mark = (a, id, yes) => {
    db[a] = db[a].filter((x) => x !== id);
    if (yes) db[a].push(id);
  };
const shuffle = (arr) => {
  arr = arr.slice();
  for (let i = arr.length - 1; i; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};
const rates = [
  ["느리게", 0.72],
  ["보통", 0.9],
  ["경기 속도", 1.08],
];
let warnedUK = false;
const speedBar = () =>
  `<div class="speed" role="group" aria-label="음성 속도"><small>${I("volume-2", 15)}속도</small>${rates.map(([name], i) => `<button data-act="rate" data-id="${i}" aria-pressed="${(db.rate ?? 1) === i}">${name}</button>`).join("")}</div>`;
// Linked listening items share a single recording of their common passage.
const recordings = new Map();
exam.forEach((q, index) => {
  if (q.listen && !recordings.has(q.passage))
    recordings.set(
      q.passage,
      "./audio/listen-" + String(index).padStart(3, "0") + ".mp3",
    );
});
let player = null;
function silence() {
  voiceRun++;
  if (player) {
    player.onended = player.onerror = null;
    player.pause();
    player = null;
  }
  if (active) {
    active.classList.remove("talk");
    active = null;
  }
  window.speechSynthesis?.cancel();
}
function say(btn) {
  const cur = active;
  silence();
  if (cur === btn) return;
  const clip = recordings.get(decodeURIComponent(btn.dataset.say));
  if (clip && typeof Audio === "function") {
    active = btn;
    btn.classList.add("talk");
    const audio = (player = new Audio(clip));
    audio.playbackRate = btn.dataset.speed ? 0.78 : 1;
    audio.onended = () => {
      if (player === audio) silence();
    };
    const fallback = () => {
      if (player !== audio) return;
      silence();
      sayText(btn);
    };
    audio.onerror = fallback;
    audio.play().catch(fallback);
    return;
  }
  sayText(btn);
}
function sayText(btn) {
  if (!window.speechSynthesis) {
    toast("이 기기에서는 음성 재생을 지원하지 않아요.");
    return;
  }
  const uk = !!(btn.dataset.uk || btn.closest("[data-accent=uk]")),
    english = speechSynthesis
      .getVoices()
      .filter((v) => /^en[-_]/i.test(v.lang))
      .sort((a, b) => Number(b.localService) - Number(a.localService)),
    british = english.filter((v) => /^en[-_]gb/i.test(v.lang)),
    voices = uk && british.length ? british : english;
  if (uk && english.length && !british.length && !warnedUK) {
    warnedUK = true;
    toast("이 기기에는 영국 영어 음성이 없어 다른 영어 음성으로 들려줘요.");
  }
  const parts = decodeURIComponent(btn.dataset.say)
    .split(/\s+\/\s+|(?<=[?!.])\s+/)
    .flatMap((s, i) => (s.trim() ? [{ s, i }] : []));
  const speaking = ++voiceRun;
  active = btn;
  btn.classList.add("talk");
  function playPart() {
    if (speaking !== voiceRun || active !== btn) return;
    const part = parts.shift();
    if (!part) {
      btn.classList.remove("talk");
      active = null;
      return;
    }
    const line = new SpeechSynthesisUtterance(part.s);
    line.lang = uk ? "en-GB" : "en-US";
    line.rate = Number(btn.dataset.speed || rates[db.rate ?? 1][1]);
    const dialog = decodeURIComponent(btn.dataset.say).includes(" / ");
    const index = dialog
      ? decodeURIComponent(btn.dataset.say)
          .split(" / ")
          .findIndex((s) => s.includes(part.s))
      : 0;
    if (voices.length)
      line.voice = voices[(((index % 2) + 2) % 2) % voices.length];
    line.onend = playPart;
    line.onerror = (e) => {
      if (active === btn && speaking === voiceRun) {
        btn.classList.remove("talk");
        active = null;
        if (!["canceled", "interrupted"].includes(e.error))
          toast("영어 음성을 확인하거나 대본으로 학습해 주세요.");
      }
    };
    speechSynthesis.speak(line);
  }
  playPart();
}
let voiceRun = 0;
let downloading = false;
async function downloadListening() {
  if (downloading) return;
  if (!window.caches || !navigator.serviceWorker?.controller) {
    toast("오프라인 기능을 준비하고 있어요. 잠시 후 다시 시도해 주세요.");
    return;
  }
  downloading = true;
  const update = (label) => {
    const button = $("[data-act=offlineAudio]");
    if (button) {
      button.disabled = downloading;
      button.textContent = label;
    }
  };
  let n = 0;
  try {
    const cache = await caches.open("goal-to-goal-listening-v1");
    const queue = Array.from(recordings.values());
    update("음성 저장 중");
    async function next() {
      while (queue.length) {
        const clip = queue.shift();
        if (!(await cache.match(clip))) await cache.add(clip);
        update("음성 저장 중 · " + ++n + " / " + recordings.size);
      }
    }
    const results = await Promise.allSettled([next(), next(), next()]);
    if (results.some((r) => r.status === "rejected"))
      throw new Error("Audio download incomplete");
    downloading = false;
    update("듣기 전체 저장 완료");
    toast("이 기기에서 오프라인으로 들을 수 있어요.");
  } catch {
    downloading = false;
    update("남은 음성 다시 저장");
    toast("인터넷 연결과 기기 저장 공간을 확인해 주세요.");
  }
}

const speak = (t, s = 20, label = "", uk = false) =>
  `<button class="audio" aria-label="영어 듣기 ${t}" data-say="${encodeURIComponent(t)}"${uk ? ' data-uk="1"' : ""}>${I("volume-2", s)}${label}</button>`;
const btn = (a, t, cls = "", id = "") =>
  `<button class="${cls}" data-act="${a}" data-id="${id}">${t}</button>`;
const go = (to, t, cls = "") => `<a href="#${to}" class="${cls}">${t}</a>`;
const logo = go(
  "home",
  '<img src="./assets/brand.svg" alt="">Goal-to-Goal',
  "logo",
);
const link = (target, title) =>
  go(target, title + I("chevron-right", 17), "link");
const art = (i) => `<img class="art" src="assets/course${i}.svg" alt="">`;
const unitList = (c) =>
  c === 3 ? footballOrder : units.filter((u) => u.c === c);
const heading = (s, t, info = "") =>
  `<div class="pagehead"><div><div class="crumb">${go("home", "홈")} ${I("chevron-right", 14)} ${s}</div><h1>${t}</h1></div>${info}</div>`;
const count = (arr) => arr.filter((u) => has("done", u.id)).length;
function shell() {
  const tabs = [
    ["home", "홈", "house"],
    ["course", "학습 코스", "book-open"],
    ["words", "단어장", "layers"],
    ["library", "자료실", "folder-open"],
    ["football", "축구 영어", "ball"],
  ];
  let r =
    route === "lesson"
      ? units[param]?.c === 3
        ? "football"
        : "course"
      : ["stage", "exam", "play"].includes(route)
        ? "course"
        : route === "news"
          ? "football"
          : route;
  $("#header").innerHTML =
    `<div class="wrap bar">${logo}<nav>${tabs.map(([k, name, ico]) => go(k, `<i>${ico === "ball" ? ball : I(ico)}</i>${name}`, r === k ? "here" : "")).join("")}</nav>${go("me", I("chart-no-axes-column", 19) + "내 학습", "account " + (r === "me" ? "here" : ""))}</div>`;
  $("#footer").innerHTML =
    `<div class="wrap foot">${logo}<span>나만의 영어 학습 공간</span>${btn("install", I("smartphone", 17) + "앱 설치 안내")}${btn("privacy", "학습 기록 안내")}</div>`;
}
const catalogDays = [6, 7, 9, 11, 8, 10, 12],
  slides = catalogDays.map(
    (_, i) => catalogDays[(new Date().getDay() + i) % 7],
  );
const school = [
  "유치원",
  "초등 1·2",
  "초등 3·4",
  "초등 5·6",
  "중학교",
  "고등학교",
  "수능 실전",
];
const focus = [
  "소리와 그림",
  "파닉스와 첫 문장",
  "질문과 대답",
  "대화와 짧은 글",
  "문장 구조와 문법",
  "구문과 논리 독해",
  "유형별 문제 풀이",
];
const goals = [
  "영어 소리를 듣고 그림을 고르거나 몸짓으로 답해요.",
  "글자와 소리를 연결하고 짧은 문장을 읽어요.",
  "친숙한 주제로 질문하고 내 말로 대답해요.",
  "약속과 계획을 의논하고 짧은 메모를 쓸 수 있어요.",
  "주어와 동사를 찾고 시간을 바꿔 문장을 만들어요.",
  "복잡한 문장을 나누어 읽고 근거를 찾아 글을 요약해요.",
  "듣기와 독해에서 선택지를 비교하고 근거를 설명해요.",
];
const order = [
  [33, 34, 1, 2, 35, 36, 37, 38, 0],
  [39, 40, 3, 41, 4, 5, 42, 43, 44],
  [6, 45, 7, 46, 8, 47, 48, 49, 50],
  [9, 10, 11, 51, 52, 53, 54, 55, 56],
  [57, 12, 13, 58, 59, 60, 61, 62, 14],
  [63, 64, 65, 66, 67, 15, 16, 17, 68],
  [18, 19, 20, 69, 70, 71, 72, 73, 74],
];
for (const u of units.slice(75)) if (u.c !== 3) order[u.l].push(u.id);
const paths = order.map((ids) => ids.map((i) => units[i])),
  general = paths.flat();
const listFor = (u) => (u.c === 3 ? unitList(3) : paths[u.l]);
const nextFor = (u) => {
  const list = u.c === 3 ? unitList(3) : general;
  return list[list.indexOf(u) + 1];
};
const backFor = (u) => (u.c === 3 ? "football" : "stage/" + u.l);
const titles = (u) =>
  u.c === 3 ? "축구 영어" : school[u.l] + " · " + focus[u.l];
const selectedLevel = () => units[db.recent]?.l ?? db.level ?? 0;
const routeStart = () =>
  db.recent != null && !has("done", db.recent)
    ? units[db.recent]
    : paths
        .slice(selectedLevel())
        .flat()
        .find((u) => !has("done", u.id)) ||
      general.find((u) => !has("done", u.id));
const sign = (l) =>
  ["유치원", "초 1·2", "초 3·4", "초 5·6", "중학교", "고등학교", "수능"][l];
const showNum = (n) => n.toLocaleString("ko-KR");
const vocabTarget = [5, 5, 0, 0, 1, 2, 2];
const MOE =
  "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=141&boardSeq=93458&lev=0&page=1&s=moe&searchType=null&statusYN=W";
function road() {
  return (
    '<div class="road">' +
    school
      .map((name, i) => {
        let n = count(paths[i]);
        return go(
          "stage/" + i,
          `<span class="index">${n === paths[i].length ? I("check", 16) : "0" + (i + 1)}</span><div><h3>${name}</h3><p>${focus[i]}</p></div><div class="stageprog"><progress max="${paths[i].length}" value="${n}"></progress><small>${n}/${paths[i].length}</small></div>`,
          "stop s" + i,
        );
      })
      .join("") +
    "</div>"
  );
}
function hero() {
  const start = routeStart(),
    ongoing = db.recent != null || db.level != null;
  return `<div class="hero journey"><div class="copy">
 <div class="eyebrow">${I("book-open", 21)} Goal-to-Goal</div>
 <h1>ABC부터 수능 영어까지</h1><p>7단계 210강 · 듣기부터 장문 독해까지</p>
 <div class="heroBtns">${go(ongoing && start ? "lesson/" + start.id : "lesson/33", ongoing && start ? "이어서 학습하기" : "첫 수업 시작하기" + "", "primary")}${go("test", I("scan-line", 17) + "내 레벨 찾기", "outline")}</div>
 ${ongoing && start ? "<small>다음 수업 · " + school[start.l] + " / " + start.t + "</small>" : ""}
 </div></div>`;
}
function daily() {
  const u = units[slides[slide]];
  return `<div class="row"><h2>오늘의 회화</h2><div class="miniSlider"><button data-act="prev" aria-label="이전 표현">${I("chevron-left", 18)}</button>${slide + 1} / 7<button data-act="next" aria-label="다음 표현">${I("chevron-right", 18)}</button></div></div>
 <h3 class="phrase" lang="en">${u.a} ${speak(u.a, 22)}</h3><p>${u.ak}</p>${link("lesson/" + u.id, "대화 연습하기")}`;
}
function home() {
  let dayWords = bandWords(vocabTarget[selectedLevel()]).filter(
    (w) => !has("known", w.id),
  );
  if (dayWords.length < 4) dayWords = bandWords(vocabTarget[selectedLevel()]);
  root.innerHTML =
    hero() +
    `<section><div class="row"><h2>단계별 학습</h2>${link("course", "전체 210강 보기")}</div>${road()}</section>
 <section class="shortcuts">${go("play", art(0) + "<span><b>그림으로 듣기</b><small>글자를 몰라도 시작해요</small></span>" + I("chevron-right", 19), "shortcut c0")}
 ${go("words/0", art(1) + "<span><b>기본 어휘 3,000</b><small>하루 20개씩 150일</small></span>" + I("chevron-right", 19), "shortcut c1")}
 ${go("exam", art(2) + "<span><b>수능 문제은행</b><small>45문항씩 3회 · 유형 연습</small></span>" + I("chevron-right", 19), "shortcut c2")}
 ${go("football", art(3) + "<span><b>축구 영어</b><small>회화 " + unitList(3).length + "강 · 기사 " + news.length + "편 · 어휘 135</small></span>" + I("chevron-right", 19), "shortcut c3")}</section>
 <section class="columns"><article class="panel" id="daily">${daily()}</article><article class="panel"><div class="row"><h2>이번 주 학습</h2>${link("me", "기록 보기")}</div>${week()}${resume()}</article></section>
 <section class="panel"><div class="row"><h2>나의 추천 단어</h2>${link("words/" + vocabTarget[selectedLevel()], "단어장 보기")}</div>${dayWords.slice(0, 4).map(wordRow).join("")}</section>`;
}
function curriculum(l) {
  root.innerHTML =
    heading(
      "학습 코스",
      l === -1 ? "유치원부터 수능까지" : school[l] + " 영어",
      go("test", "내 레벨 찾기", "outline"),
    ) +
    '<div class="tabs">' +
    go("course", "전체", l === -1 ? "on" : "") +
    school
      .map((s, i) => go("stage/" + i, sign(i), l === i ? "on" : ""))
      .join("") +
    "</div>" +
    '<p class="fine guide">학교급은 시작점을 고르는 참고 기준이에요. 나이와 관계없이 원하는 단계에서 시작할 수 있어요. 유치원과 초등 1·2 과정은 듣기와 놀이 중심의 자체 준비 과정입니다.</p>' +
    paths
      .map((list, i) => {
        if (l !== -1 && l !== i) return "";
        const u = list.find((u) => !has("done", u.id)) || list[0];
        return `<section class="panel catalog s${i}"><div class="ctop"><div><h2>${school[i]} · ${focus[i]}</h2><p>${goals[i]}</p><p>완료 ${count(list)} / ${list.length}강</p></div>${go("lesson/" + u.id, count(list) === list.length ? "다시 보기" : count(list) ? "이어서 학습" : "시작하기", "primary")}</div>
 <div class="tools">${btn("stagecheck", I("list-checks", 16) + (db.checks[i] !== undefined ? "단계 점검 " + db.checks[i] + "/" + (db.checkSizes?.[i] || 9) : "단계 점검 " + list.length + "문제"), "outline", i)}${i < 2 ? go("play", "그림 듣기 놀이", "outline") : ""}${go("words/" + vocabTarget[i], I("layers", 16) + " 추천 단어장", "outline")}${go("library", "교재실", "outline")}${i >= 4 ? go("exam", "모의고사 문제은행", "outline") : ""}</div>
 ${list.map((u, j) => ([0, 9, 21].includes(j) ? '<div class="subunit"><b>' + (j === 0 ? "기본 수업" : j === 9 ? ["몸으로 듣기", "소리와 철자", "일상 질문", "대화와 계획", "핵심 문법", "심화 문법", "수능 어법"][i] : ["생활 표현", "소리에서 문장으로", "상황별 대화", "생활문 읽기", "문장 확장", "고급 구문", "장문 독해"][i]) + "</b><small>" + (j === 0 ? "01–09" : j === 9 ? "10–21" : "22–30") + "</small></div>" : "") + item(u)).join("")}</section>`;
      })
      .join("") +
    (l !== -1
      ? `<div class="row bottom">${go("course", "전체 단계")}${go(l < 6 ? "stage/" + (l + 1) : "exam", l < 6 ? "다음 단계 · " + school[l + 1] : "수능 문제은행", "level")}</div>`
      : "");
}
const pictures = {
  apple: "🍎",
  banana: "🍌",
  orange: "🍊",
  grape: "🍇",
  bread: "🍞",
  milk: "🥛",
  egg: "🥚",
  cake: "🍰",
  cat: "🐱",
  dog: "🐶",
  fish: "🐟",
  rabbit: "🐰",
  tiger: "🐯",
  monkey: "🐵",
  elephant: "🐘",
  lion: "🦁",
  book: "📕",
  pencil: "✏️",
  bag: "🎒",
  hat: "🧢",
  ball: "⚽",
  clock: "🕘",
  car: "🚗",
  bus: "🚌",
  moon: "🌙",
  sun: "☀️",
  rain: "🌧️",
  tree: "🌳",
  hand: "✋",
  ear: "👂",
  nose: "👃",
  foot: "🦶",
  eye: "👁️",
  red: "🔴",
  blue: "🔵",
  yellow: "🟡",
  green: "🟢",
  one: "1️⃣",
  two: "2️⃣",
  three: "3️⃣",
};
const pictureWords = Object.keys(pictures).map((k) =>
  words.find((w) => w.c !== 3 && w.en === k),
);
let play;
function playPage() {
  if (!play || play.step >= 5)
    play = { items: shuffle(pictureWords).slice(0, 5), step: 0, points: 0 };
  const w = play.items[play.step],
    opts = shuffle([
      w,
      ...shuffle(pictureWords.filter((x) => x !== w)).slice(0, 2),
    ]);
  root.innerHTML =
    heading(
      "유치원 · 초등 준비",
      "소리 듣고 그림 찾기",
      go("words/5", "그림 단어장", "outline"),
    ) +
    `<article class="panel narrow play"><p>${play.step + 1} / 5 · 소리를 듣고 알맞은 그림을 눌러요.</p>
 ${btn("sound", I("volume-2", 34) + " 영어 듣기", "primary", w.id)}
 <div class="choices">${opts.map((v) => btn("pic", pictures[v.en], "picture", v.id)).join("")}</div><div id="pfeedback" aria-live="polite">${btn("hint", "글자로 보기", "outline")}</div></article>`;
}
function playAnswer(el, id) {
  const w = play.items[play.step],
    good = w.id === id;
  if (el.disabled) return;
  if (good) play.points++;
  mark("miss", w.id, !good);
  if (!good) mark("known", w.id, false);
  save(true);
  document.querySelectorAll(".picture").forEach((b) => {
    b.disabled = true;
    if (+b.dataset.id === w.id) b.classList.add("winner");
  });
  $("#pfeedback").innerHTML =
    "<h2>" +
    (good ? "잘했어요! " : "다시 들어 봐요. ") +
    w.en +
    " · " +
    w.ko +
    "</h2>" +
    btn(
      "nextPic",
      play.step === 4 ? "결과 보기" : "다음 그림 " + I("arrow-right"),
      "outline",
    );
}

function week() {
  let d = new Date();
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return `<div class="week">${Array.from("월화수목금토일", (name) => {
    const cur = today(d),
      yes = db.dates.includes(cur);
    d.setDate(d.getDate() + 1);
    return `<div class="${cur === today() ? "today" : ""}"><small>${name}</small><b class="${yes ? "checked" : ""}">${yes ? I("check", 17) : cur.split("-")[2]}</b></div>`;
  }).join("")}</div>`;
}

function resume() {
  const u = units[db.last];
  return u
    ? go(
        "lesson/" + u.id,
        "<span><small>최근에 본 수업</small>" +
          u.t +
          "</span>" +
          I("arrow-right"),
        "resumeLink",
      )
    : go(
        "test",
        "<span><small>어디서 시작할지 고민된다면</small>영어 레벨 테스트</span>" +
          I("arrow-right"),
        "resumeLink",
      );
}
const item = (u) =>
  go(
    "lesson/" + u.id,
    `<span class="leveltag">${u.c === 3 ? "Lv." + u.l : String(paths[u.l].indexOf(u) + 1).padStart(2, "0")}</span><div><h3>${u.t}</h3><p lang="en">${u.size ? u.size + "단어 · 2문단 · 연계 문제 4개" : u.a}</p></div>${has("done", u.id) ? '<span class="passed">완료 ' + I("circle-check", 18) + "</span>" : I("chevron-right")}`,
    "item",
  );
function catalog(c) {
  const arr = unitList(3);
  root.innerHTML =
    heading(
      "선택 과정",
      "축구 영어",
      go("words/3", "축구 단어장 " + I("arrow-right", 17), "outline"),
    ) +
    footTabs("football") +
    `<section class="panel catalog c3" data-accent="uk"><div class="ctop">${art(3)}<div><h2>영국 훈련장부터 생활까지</h2><p>음성은 영국식 영어로 재생돼요. · ${count(arr)} / ${arr.length}강 완료</p></div></div>
 <div class="tools">${btn("ftest", I("scan-line", 16) + (db.flevel != null ? "축구 레벨 테스트 · 최근 " + db.flevel + "/10" : "축구 레벨 테스트 10문항"), "outline")}${speedBar()}</div>
 ${tracks
   .map((name, t) => {
     const list = arr.filter((u) => u.track === t);
     return `<h3 class="track">${String(t + 1).padStart(2, "0")} ${name}<small>${count(list)} / ${list.length}</small></h3>${list.map(item).join("")}`;
   })
   .join("")}</section>`;
}
const footTabs = (on) =>
  `<div class="tabs foottabs">${[
    ["football", "회화 수업", unitList(3).length + "강"],
    ["news", "기사 읽기", news.length + "편"],
    ["words/3", "축구 단어장", "135"],
  ]
    .map(([to, name, n]) => go(to, name + " <small>" + n + "</small>", on === to ? "on" : ""))
    .join("")}</div>`;
const newsDone = () => db.news || [];
function newsList() {
  root.innerHTML =
    heading("축구 영어", "축구 영어 기사 읽기") +
    footTabs("news") +
    `<p class="fine guide">영국 축구 매체의 기사 형식(경기 결과, 전술 분석, 이적, 부상, 기자회견)을 참고해 이 사이트에서 직접 쓴 연습용 기사예요. 구단과 선수는 모두 가상이며 실제 사건이 아닙니다. 음성은 영국식 영어로 재생돼요.</p>
 <div class="newsgrid">${news
   .map(
     (a, i) =>
       `<a class="panel newscard" href="#news/${i}"><img src="assets/news/${a.art}.svg" alt="" loading="lazy"><div><p class="newsmeta"><b>${a.cat}</b> · ${a.level}${newsDone().includes(i) ? ' · <span class="passed">완료</span>' : ""}</p><h3 lang="en">${a.title}</h3><p lang="en">${a.deck}</p></div></a>`,
   )
   .join("")}</div>`;
}
function newsPage(i) {
  const a = news[i];
  db.lastNews = i;
  save();
  const all = a.paragraphs.map((p) => p[0]).join(" ");
  root.innerHTML = `<div class="narrow"><div class="crumb">${go("news", I("arrow-left", 17) + "기사 읽기")} · ${i + 1} / ${news.length}</div>
 <article class="panel article" data-accent="uk"><p class="newsmeta"><b>${a.cat}</b> · ${a.level}</p><h1 lang="en">${a.title}</h1><p class="deck" lang="en">${a.deck}</p>
 <img class="newsart" src="assets/news/${a.art}.svg" alt="${a.cat} 일러스트">
 <div class="articletools">${speak(all, 20, " 기사 전체 듣기")}${speedBar()}${btn("newsKo", "해석 보기", "outline")}</div>
 ${a.paragraphs.map(([en, ko]) => `<div class="para"><div><p lang="en" class="en">${en}</p><p class="ko" hidden>${ko}</p></div>${speak(en, 18)}</div>`).join("")}
 <div class="lessonWords"><h3>핵심 표현</h3>${a.key.map(([en, ko]) => `<div class="wordrow"><div class="whead"><strong lang="en">${en}</strong></div>${speak(en, 18)}<span>${ko}</span></div>`).join("")}</div>
 <div class="row">${btn("newsQuiz", "확인 문제 " + a.quiz.length + "개 풀기 " + I("arrow-right", 18), "primary", i)}</div></article>
 <div class="row bottom">${i ? go("news/" + (i - 1), I("arrow-left", 17) + "이전 기사") : ""}${go("news", "기사 목록")}${i < news.length - 1 ? go("news/" + (i + 1), "다음 기사" + I("arrow-right", 17)) : ""}</div></div>`;
}
function alphabet() {
  return (
    "<h2>" +
    I("volume-2") +
    '알파벳을 눌러 보세요</h2><div class="alphabet">' +
    words
      .slice(0, 26)
      .map((w) => {
        const small = w.en[0],
          upper = small.toUpperCase();
        return (
          '<button data-say="' +
          encodeURIComponent(upper + ". " + w.en) +
          '"><strong>' +
          upper +
          " " +
          small +
          "</strong>" +
          w.en +
          "<small>" +
          w.ko +
          "</small></button>"
        );
      })
      .join("") +
    "</div>"
  );
}
const examples = [
  "A, apple. B, bag.",
  "My pen is blue.",
  "One, two, three, four, five.",
  "I'm Jun. I'm a student.",
  "Do you like apples?",
  "The book is on the desk. It's in my bag. It's under the chair.",
  "Not bad. How about you?",
  "Can I get some milk and a sandwich, please?",
  "Let's meet at four on Friday.",
  "Go straight past the library. Then turn right.",
  "I visited my cousin and played a game.",
  "Could you speak more slowly, please?",
  "I have a piano lesson on Friday. Would you mind meeting on Saturday instead?",
  "I started painting in March. I've been painting since March.",
  "The drop box is closed, so please return all books at the desk before noon.",
  "Being busy can feel productive, yet finishing important work is what counts.",
  "A bus schedule is easier to read when it shows just the stops and times we need.",
  "Hiding seeds in many locations reduces the risk of losing the entire supply at once.",
  "If fewer people had switched to cars, traffic might have moved faster.",
  "Our school garden, which opened last spring, is run by student volunteers.",
  "We could compare the groups' motivation before the workshop.",
  "Hi, I'm Sam. Welcome to the team!",
  "Where's the ball?",
  "I play as a midfielder.",
  "Let's warm up together.",
  "If the defender is chasing me, play it ahead. If the path is blocked, play it to my feet.",
  "Time! You've got space.",
  "Wait for me. Don't press yet!",
  "Away! Clear it!",
  "We leave at six. Please be here by five forty.",
  "We could play a short pass inside and switch from there.",
  "We were slow to react in the first half, but we won more second balls after the break.",
  "If their full-back stays wide, we could play through the middle, but we might lose the ball in a crowded area.",
  "Good morning, Mom!",
  "Woof, woof! It's a dog.",
  "Nose. Ear. Nose. Ear.",
  "A big chair and a small cup.",
  "An orange, please.",
  "Good night, Teddy!",
  "Cap. Cape. Cap. Cape.",
  "Cat, mat, hat. They all end in A, T.",
  "I'm ten years old.",
  "Can I borrow a ruler?",
  "It's sunny and warm.",
  "This is my book. That's Mina's bag.",
  "I can sing, but I can't dance.",
  "How much is this pen? It's a thousand won.",
  "My friend is reading a book.",
  "I'd like some rice and soup for dinner.",
  "I go swimming on Sundays.",
  "Please bring a water bottle tomorrow.",
  "I'm going to visit my aunt. We're going to bake bread. What are you going to do?",
  "My pencil is longer than my pen.",
  "I always brush my teeth. I sometimes walk to school. I never skip breakfast.",
  "I'd rather stay home because it's raining.",
  "The bakery is between the bank and the library.",
  "Thank you for the photos. They made me feel like I was there.",
  "The girls by the windows play the violin.",
  "I study English to talk to friends around the world.",
  "I enjoy drawing and playing the guitar.",
  "These trees were planted by local students.",
  "I have a cousin who makes short films.",
  "If it snows, I'll stay home. Otherwise, I'll ride my bike.",
  "Because Lina had missed the bus, she decided to walk.",
  "If the trail were safer, more children might use it.",
  "We noticed the stars only after the lights went out.",
  "The climate of the coast is milder than the climate of the mountains.",
  "They charge a dollar for each bag. I charge my phone at night.",
  "Community gardens let people share both materials and knowledge.",
  "The new pass carries the owner's photo. This is the change that prevents sharing.",
  "She noticed a pattern, turned the pots, and observed the new growth.",
  "The number has doubled. People visit the garden.",
  "A low doorway makes visitors slow down and look up.",
  "An empty seat at last night's concert cannot be sold today.",
  "For some students, drawing a diagram may help with certain texts.",
];
function lesson(u) {
  db.last = u.id;
  if (u.c !== 3) db.recent = u.id;
  save();
  let list = listFor(u),
    idx = list.indexOf(u),
    read = u.c === 2,
    lines = [
      [u.a, u.ak],
      [u.b, u.bk],
      ...(u.more || []),
    ];
  root.innerHTML = `<div class="narrow"><div class="crumb">${go(backFor(u), I("arrow-left", 17) + titles(u))} · ${idx + 1} / ${list.length}강</div>
 <div class="row top"><h1>${u.t}</h1><b class="leveltag">${u.c === 3 ? "Lv." + u.l + " " + levels[u.l] : u.l + 1 + "단계"}</b></div>
 <article class="panel lesson c${u.c} ${u.size ? "longread" : ""}"${u.c === 3 ? ' data-accent="uk"' : ""}><h2>${I("headphones")}${u.kind?.includes("문법") ? u.kind : read ? "지문 읽고 듣기" : "듣고 따라 말하기"}<span class="htools">${u.c === 3 ? btn("hideEn", "영어 가리기", "outline") : ""}${btn("translate", u.size ? "요약 보기" : "해석 숨기기", "outline")}</span></h2>
 ${u.c === 3 ? speedBar() : ""}${lines
   .map(
     ([e, k], i) =>
       `<div class="line"><b>${read ? i + 1 : "AB"[i % 2]}</b><div><strong lang="en" class="en">${e}</strong><p class="ko" ${u.size ? "hidden" : ""}>${k}</p></div>${e.includes("____") ? "" : speak(e, 22)}</div>`,
   )
   .join("")}
 ${u.id === 0 ? alphabet() : ""}<div class="tip"><h3>${I("lightbulb", 20)} 학습 포인트</h3><p>${u.n}</p></div>
 ${u.size ? btn("mock", "이 지문으로 4문항 풀기", "outline", u.id) : ""}${dictionaryFor(u)}<h2>${I("pencil-line")} 직접 표현해 보기</h2><p>${u.task}</p>
 ${u.c !== 3 && u.l < 2 ? go("play", "그림 듣기 놀이 " + I("arrow-right", 16), "level") : ""}<textarea maxlength="1000" aria-label="나의 영어 연습장" placeholder="여기에 영어로 써 보세요. 이 연습장은 화면을 떠나면 지워져요."></textarea><details class="model"><summary>예시 답안과 비교하기</summary><div class="row"><p lang="en">${u.model || examples[u.id]}</p>${speak(u.model || examples[u.id])}</div></details>
 <div class="row">${btn("listenMine", I("volume-2", 18) + " 쓴 문장 듣기", "outline")}${btn("check", "확인 문제 풀기 " + I("arrow-right", 18), "primary", u.id)}</div></article>
 <div class="row bottom">${idx ? go("lesson/" + list[idx - 1].id, I("arrow-left", 17) + "이전 수업") : ""}${go(backFor(u), "수업 목록")}${nextFor(u) ? go("lesson/" + nextFor(u).id, "다음 수업" + I("arrow-right", 17)) : ""}</div></div>`;
}

const footballSources = {
  PL: [
    "Premier League · 포지션과 대형",
    "https://www.premierleague.com/en/news/4243787/the-4-4-2-football-tactics-explained",
  ],
  IFAB: [
    "IFAB · 경기 규칙과 용어",
    "https://theifab.com/laws/latest/glossary/football-terms/",
  ],
  FIFA: [
    "FIFA · 소규모 훈련",
    "https://www.fifatrainingcentre.com/en/practice/grassroots/12-to-15/use-the-numerical-advantage.php",
  ],
  PASS: [
    "FIFA · 패스와 볼 배급",
    "https://www.fifatrainingcentre.com/en/resources-tools/football-language/in-possession/distributing-the-ball/index.php",
  ],
  UEFA: [
    "UEFA · 전술 분석",
    "https://www.uefa.com/uefachampionsleague/news/0282-1839121e5648-4e3e6286e1b8-1000--tactical-talking-points/",
  ],
  DEF: [
    "FIFA · 비소유 수비",
    "https://www.fifatrainingcentre.com/en/resources-tools/football-language/out-of-possession/index.php",
  ],
  CALL: [
    "Soccer Coach Weekly · 패스할 때의 콜",
    "https://www.soccercoachweekly.net/tactics/info-on-the-pass",
  ],
  REPORT: [
    "Premier League · 경기 기사",
    "https://www.premierleague.com/en/news/4437115/mateta-hat-trick-denies-bournemouth-victory-in-six-goal-thriller",
  ],
  OPTA: [
    "Opta · 경기 기록 해설",
    "https://theanalyst.com/articles/opta-football-stats-definitions",
  ],
};
const externalLink = ([n, url]) =>
  `<a class="link" target="_blank" rel="noopener" href="${url}">${n} ${I("arrow-up-right", 14)}</a>`;
function sampleHTML(w) {
  const form =
    { livingroom: "living room", oversea: "overseas", advertize: "advertise" }[
      w.en
    ] || w.en;
  const sample = w.sample.replace(
    new RegExp("\\b" + form + "\\b", "i"),
    "<mark>$&</mark>",
  );
  return `<div class="sample"><div class="row"><h3>예문</h3>${speak(w.sample, 20, " 예문 듣기")}</div><p lang="en">${sample}</p>${w.kr ? "<p>" + w.kr + "</p>" : ""}</div>
 ${form !== w.en ? "<p class='fine'>예문에서는 자주 쓰는 표기 " + form + "을 사용했어요.</p>" : ""}
 ${w.band === 3 ? '<p class="fine">관련 자료 · ' + externalLink(footballSources[topics[w.day - 1][1]]) + "</p>" : w.source ? '<p class="fine">예문 · Tatoeba CC0 #' + w.source + "</p>" : ""}`;
}
function openExample(w) {
  silence();
  popup(
    w.band === 3
      ? "축구 영어 · " + sets[w.g]
      : scopes[w.band] + " · " + w.day + "일차",
    `<div class="term"><h2 lang="en">${w.en} ${speak(w.spoken)}</h2><p>${w.ko}</p></div>${sampleHTML(w)}<div class="row">${btn("star", I("bookmark", 18) + " 단어 저장", has("saved", w.id) ? "outline kept" : "outline", w.id)}${btn("close", "확인", "primary")}</div>`,
  );
  labelStars();
}
function topicMenu() {
  return `<div class="topics" aria-label="축구 주제">${[["전체", 135], ...topics.map((t) => [t[0], 15])].map(([label, n], i) => go("words/3" + (i ? "?topic=" + i : ""), label + " <small>" + n + "</small>", (i === 0 && setFilter === "all") || +setFilter === i + 12 ? "selected" : "")).join("")}</div><details class="criteria"><summary>현장 용어 선정 기준과 참고 자료</summary><p>국제 경기 규칙과 훈련 자료, 전술 분석, 경기 기사에서 쓰이는 표현을 주제별로 골랐어요. 영국식 철자와 라커룸에서 쓰는 표현을 함께 실었어요. 팀마다 콜이 다를 수 있으니 뜻을 먼저 맞추세요. 예문은 상황별로 직접 썼습니다.</p><div class="refs">${Object.values(footballSources).map(externalLink).join("")}</div></details>`;
}

const scopes = [
  "초등 권장",
  "중학·고등 공통",
  "고등 확장",
  "축구 전용",
  "생활·확장",
  "그림 입문",
];
const scopeIds = [3, "all", 5, 0, 1, 2, 4];
function bandWords(i) {
  if (+i === 5) return pictureWords;
  if (+i === 3)
    return words
      .filter((w) => w.band === 3)
      .sort((a, b) => a.day - b.day || a.seq - b.seq);
  if (i === "all")
    return [0, 1, 2, 4].flatMap((b) => words.filter((w) => w.band === b));
  return words.filter((w) => w.band === +i);
}
const gradeText = [
  "초등학교에서 사용을 권장한 대표어 800개입니다. 40일 동안 하루 20개를 익혀요.",
  "중학교와 고등학교 공통과목에서 사용을 권장한 대표어 1,200개입니다. 60일 분량입니다.",
  "기본 어휘 중 학교급 권장 표시가 없는 1,000개를 고등 독해용으로 묶었습니다. 50일 분량입니다. 수능 출제 빈도 순위는 아닙니다.",
  "9개 주제에 15개씩 모았어요. 단어를 누르면 현장 예문과 우리말 해석을 보고 영어로 들을 수 있어요.",
  "기존 학습 단어 중 교육과정 대표형과 별도인 파생어와 생활 표현 35개입니다.",
  "글자를 모르더라도 그림으로 익힐 수 있는 40개를 골랐어요. 일반 영어에서 뽑은 단어로 암기 기록을 공유해요.",
];
const wordRow = (w) =>
  `<div class="wordrow" data-word="${w.id}"><button class="whead" data-act="example" data-id="${w.id}" aria-label="${w.en} 예문 보기"><strong lang="en">${filter === "5" && route === "words" ? pictures[w.en] + " " : ""}${w.en}</strong>${w.also.length ? "<small>관련 표기 · " + w.also.join(" / ") + "</small>" : ""}</button>${speak(w.spoken, 18, "", w.c === 3)}<span>${w.ko}</span><small class="grade">${w.band === 3 ? sets[w.g] : scopes[w.band] + " · " + w.day + "일차"}</small>${btn("star", I("bookmark", 19), has("saved", w.id) ? "kept" : "", w.id)}</div>`;
const options = (arr, cur) =>
  arr
    .map(
      ([k, v]) =>
        `<option value="${k}" ${String(k) === cur ? "selected" : ""}>${v}</option>`,
    )
    .join("");
let day = "all",
  wordCursor = 0;
const booksInfo = () =>
  `<details class="criteria"><summary>단어장 분류 기준과 출처</summary><p><a class="link" href="${MOE}" target="_blank" rel="noopener">교육부 고시 제2022-33호 별책 14 · 별표 3 ${I("arrow-up-right", 15)}</a>의 대표형을 기준으로 셌습니다. 별표 하나는 초등 권장, 둘은 중학교와 고등학교 공통과목 권장입니다. 나머지는 이 사이트에서 ‘고등 확장’으로 부릅니다.</p><p>교육과정의 3,000개는 단어군 대표형입니다. 관련 철자나 파생어를 따로 더하지 않습니다. 한국어는 학습용 대표 뜻입니다. 학년별 필수 암기 순서나 수능 출제 빈도를 의미하지 않습니다.</p><p>일차는 각 묶음에서 기존 수록 단어를 먼저 두고 나머지 대표형을 알파벳순으로 20개씩 나눈 자체 순서입니다. 40일 + 60일 + 50일로 기본 150일입니다. 생활·확장 35개와 축구 영어 135개는 별도입니다. 그림 입문은 일반 영어 안에서 골랐습니다. 일반 예문은 직접 쓴 문장과 <a class="link" href="https://tatoeba.org/en/downloads" target="_blank" rel="noopener">Tatoeba CC0</a> 자료를 사용했어요.</p></details>`;
function wordPage() {
  let pool = bandWords(filter),
    b = +filter;
  const days =
    filter === "all" || b === 5 || b === 3 ? 0 : Math.ceil(pool.length / 20);
  const groups = [...new Set(pool.map((w) => w.g))].filter((i) => i < 10);
  const title = filter === "all" ? "일반 영어 단어장" : scopes[b] + " 단어장";
  const n = pool.filter((w) => has("known", w.id)).length;
  root.innerHTML =
    heading("단어장", title, go("library", "PDF 자료실", "outline")) +
    `<div class="tabs wordtabs">${scopeIds.map((i) => go("words/" + i, (i === "all" ? "일반 전체" : scopes[i]) + " <small>" + showNum(bandWords(i).length) + "</small>", filter === String(i) ? "on" : "")).join("")}</div>
 <article class="panel wordinfo"><div class="row"><h3>${filter === "all" ? "교육과정 기본 어휘 3,000 + 보충 35" : scopes[b]}</h3><small>암기 ${showNum(n)} / ${showNum(pool.length)}</small></div><progress value="${n}" max="${pool.length}"></progress><p>${filter === "all" ? "초등 800개 → 중학·고등 공통 1,200개 → 고등 확장 1,000개 순서로 학습해요. 위에서 단어장을 선택하면 하루 20개씩 나눠 볼 수 있어요." : gradeText[b]}</p>${b === 3 ? topicMenu() : booksInfo()}
 ${days ? `<div class="row day"><label>학습일 <select id="day">${options([["all", "전체 " + days + "일"], ...Array.from({ length: days }, (_, i) => [i + 1, i + 1 + "일차 · " + pool.filter((w) => w.day === i + 1 && has("known", w.id)).length + "/" + pool.filter((w) => w.day === i + 1).length])], day)}</select></label>${btn("pending", "이어서 외우기 " + I("arrow-right", 15), "outline")}</div>` : b === 5 ? go("play", "그림 듣기 놀이", "outline") : ""}</article>
 <article class="panel vocabulary"><div class="filters"><label class="search">${I("search", 19)}<input id="find" type="search" placeholder="단어 · 관련 표기 · 뜻 검색" aria-label="단어 검색"></label>
 <select aria-label="주제" id="group" ${b === 3 ? "hidden" : ""}>${options([["all", "전체 주제"], ...groups.map((i) => [i, sets[i] + " (" + pool.filter((w) => w.g === i).length + ")"])], setFilter)}</select>
 <select aria-label="암기 상태" id="status">${options(
   [
     ["all", "전체 상태"],
     ["saved", "저장한 단어"],
     ["known", "외웠어요"],
     ["miss", "다시 공부"],
     ["new", "미암기"],
   ],
   mode,
 )}</select></div>
 <div class="row wordmenu"><h3 id="amount"></h3><div>${btn("cards", I("layers", 17) + "암기 카드", "outline")}${btn("wordtest", I("list-checks", 17) + "단어 시험", "primary")}</div></div><p class="fine clue">단어를 누르면 예문과 발음을 확인할 수 있어요.</p><div id="wordlist"></div>
 <p class="fine drillinfo">암기 카드는 선택 범위에서 최대 20개, 단어 시험은 최대 10개씩 무작위로 나옵니다.</p><div class="row pages" id="pagination"></div></article>`;
  $("#find").value = search;
  function watch(sel, fn, evt = "onchange") {
    let el = $(sel);
    if (el)
      el[evt] = (e) => {
        fn(e.target.value);
        wordCursor = 0;
        listWords();
      };
  }
  watch("#find", (v) => (search = v), "oninput");
  watch("#group", (v) => (setFilter = v));
  watch("#status", (v) => (mode = v));
  watch("#day", (v) => {
    day = v;
    history.replaceState(
      null,
      "",
      "#words/" + filter + (day === "all" ? "" : "?day=" + day),
    );
  });
  listWords();
}
const chosen = () =>
  bandWords(filter).filter(
    (w) =>
      (day === "all" || w.day === +day) &&
      (setFilter === "all" || w.g === +setFilter) &&
      (mode === "all" ||
        (mode === "new" ? !has("known", w.id) : has(mode, w.id))) &&
      [w.en, w.ko, ...w.also]
        .join(" ")
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
function listWords() {
  let arr = chosen(),
    pages = Math.ceil(arr.length / 40);
  wordCursor = Math.max(0, Math.min(wordCursor, pages - 1));
  $("#amount").textContent = showNum(arr.length) + "개";
  $("#wordlist").innerHTML =
    arr
      .slice(wordCursor * 40, wordCursor * 40 + 40)
      .map(wordRow)
      .join("") ||
    '<p class="blank">조건에 맞는 단어가 없어요. 일차와 필터를 바꿔 보세요.</p>';
  $("#pagination").innerHTML =
    pages > 1
      ? `<button class="outline" data-act="pageBack" ${wordCursor ? "" : "disabled"}>이전</button><span>${wordCursor + 1} / ${pages}</span><button class="outline" data-act="pageNext" ${wordCursor < pages - 1 ? "" : "disabled"}>다음</button>`
      : "";
  labelStars();
}
function distract(w) {
  const other = words.filter(
    (v) =>
      v.band === w.band &&
      v.ko !== w.ko &&
      !w.ko.split("·").some((m) => v.ko.includes(m)),
  );
  return shuffle([...new Set(other.map((v) => v.ko))]).slice(0, 2);
}
const phrases = [
  ["A is for", "A로 시작하는 단어는", [0, 1]],
  ["What color", "무슨 색", [793, 51]],
  ["How many", "몇 개", [28, 0]],
  ["Nice to meet you.", "만나서 반가워.", [13, 126]],
  ["Do you like ...?", "…을 좋아하니?", [46, 1915, 1784]],
  ["under the desk", "책상 아래에", [83, 59, 82]],
  ["How’s it going?", "요즘 어떻게 지내?", [2193, 1439]],
  ["For here or to go?", "드시고 갈 건가요, 가져갈 건가요?", [2427, 121]],
  ["Let's meet at six.", "6시에 만나자.", [2840, 126, 2545]],
  ["at the light", "신호등에서", [84, 106, 2913, 107]],
  ["go for a walk", "산책하다", [30, 32, 74]],
  ["say that again", "다시 말하다", [133, 93, 102]],
  ["Would you mind ...?", "…해도 괜찮을까요?", [1906]],
  ["since last spring", "지난봄부터", [1768, 2539, 2629]],
  ["before noon", "정오 전에", [84, 2333, 87]],
  ["what matters", "중요한 것", [2441, 1821]],
  ["leave out", "생략하다", [1807, 1033]],
  ["at once", "한꺼번에", [1527, 2466, 2382]],
  ["switch from A to B", "A에서 B로 바꾸다", [236, 2880, 677]],
  ["a first draft", "초고", [1097]],
  ["from the outset", "처음부터", [470, 2447, 2798]],
  ["Welcome to the team!", "우리 팀에 온 걸 환영해!", [253]],
  ["By the goal.", "골대 옆에.", [244, 242]],
  ["play as a winger", "윙어로 뛰다", [260, 259]],
  ["face each other", "서로 마주 보다", [266]],
  ["to feet", "발밑으로", [280, 270]],
  ["Man on!", "뒤에 상대가 붙었어!", [295, 296]],
  ["Cover me!", "뒤를 맡아 줘!", [281, 282]],
  ["Keeper's ball!", "골키퍼가 처리할게!", [256, 276]],
  ["by five forty", "5시 40분까지", []],
  ["the far side", "공과 멀리 떨어진 반대편", [260, 285]],
  ["after half-time", "하프타임 이후에", [293, 241]],
  ["provided someone covers", "누군가 커버해 준다면", [258, 284, 280]],
  ["Good morning!", "좋은 아침이야!", [71, 120]],
  ["It's a cat.", "고양이야.", [2, 3]],
  ["clap your hands", "손뼉을 치다", [1966, 755, 1490]],
  ["big or small", "큰가요, 작은가요?", [53, 54, 1143]],
  ["A banana, please.", "바나나 주세요.", [0, 503]],
  ["See you tomorrow!", "내일 보자!", [1952, 75]],
  ["cap and cape", "모자와 망토", [671, 673]],
  ["on a mat", "매트 위에", [2, 7]],
  ["eight years old", "여덟 살", [1135, 3085]],
  ["Can I borrow ...?", "…을 빌려도 될까?", [86, 2088, 1746]],
  ["sunny but cold", "맑지만 추운", [3020, 785]],
  ["my sister's", "내 여자 형제의 것", [1, 63]],
  ["I can't dive.", "다이빙을 못 해.", [2742, 1076]],
  ["How much is ...?", "…은 얼마인가요?", [1969, 2824]],
  ["draw a picture", "그림을 그리다", [1101, 2112]],
  ["I'd like ...", "…을 원해요.", [69, 2597]],
  ["on Saturdays", "토요일마다", [2136, 2787]],
  ["bring your lunch", "점심 도시락을 가져오다", [626, 69, 2059]],
  ["be going to", "…할 계획이다", [3026, 2989]],
  ["heavier than", "…보다 무거운", [607, 1514, 2801]],
  ["How often", "얼마나 자주", [1999, 39, 538]],
  ["I'd rather walk.", "차라리 걷고 싶어.", [93, 2287]],
  ["between A and B", "A와 B 사이에", [109, 556, 76]],
  ["Thanks for ...", "…해 줘서 고마워.", [2111, 532, 122]],
  ["by the windows", "창가에", [3057, 2983, 42]],
  ["manage to", "어떻게든 …해 내다", [1125, 691, 2880]],
  ["read aloud", "소리 내어 읽다", [392, 89, 137]],
  ["were planted", "심어졌다", [19, 2629, 1772]],
  ["a friend who ...", "…하는 친구", [61, 2333, 558]],
  ["if it rains", "비가 온다면", [17, 75, 206]],
  ["having missed the bus", "버스를 놓친 뒤에", [1873, 93, 984]],
  ["if the trail were shorter", "산책로가 더 짧다면", [2879, 203, 159]],
  ["only after", "…하고 나서야 비로소", [1971, 2641, 11]],
  ["that of the mountains", "산지의 기후", [766, 779, 1903]],
  ["charge a fee", "요금을 청구하다", [718, 1276]],
  ["as well as", "…뿐만 아니라", [2466, 353, 2500]],
  ["the owner's photo", "소유자의 사진", [90, 204, 118]],
  ["to test this idea", "이 생각을 검증하기 위해", [1971, 11, 362]],
  ["the number of", "…의 수", [1977, 2989, 1092]],
  [
    "guide what people notice",
    "사람들이 무엇에 주목할지 이끌다",
    [1924, 2075, 2978],
  ],
  ["unused capacity", "쓰지 않은 공급 여력", [2458, 2668, 2840]],
  ["might depend on", "…에 따라 달라질지도 모른다", [1033, 1101, 1014]],
];
function dictionaryFor(u) {
  const [term, meaning, ids] = u.vocab || phrases[u.id];
  return (
    '<div class="lessonWords"><h3>핵심 표현과 단어</h3><div class="row phraseBox"><div><b lang="en">' +
    term +
    "</b><p>" +
    meaning +
    "</p></div>" +
    speak(term) +
    "</div>" +
    ids.map((i) => wordRow(words[i])).join("") +
    "</div>"
  );
}

let mock = null;
const poolFor = (id) =>
  exam
    .map((_, i) => i)
    .filter((i) => {
      if (id === 0) return i < 12;
      if (id <= 3) return i >= 12 + (id - 1) * 45 && i < 12 + id * 45;
      if (id >= 10) return exam[i].lesson === id && exam[i].group === "장문";
      return exam[i].group === ["듣기", "문법", "장문", "독해"][id - 4];
    });
const bankLabel = (id) =>
  id === 0
    ? "미니 모의고사"
    : id < 4
      ? "모의고사 " + id + "회"
      : id >= 10
        ? units[id].t
        : ["듣기", "심화 문법", "장문 독해", "유형별 독해"][id - 4];
const bookNames = [
  "",
  "지도와 소음 · 무대 연습 · 공유 공구",
  "번역과 추리 · 강변의 기억 · 열의 이동",
  "대기 시간 · 아이디어 회의 · 성과 측정",
];
function examPage() {
  mock = null;
  const resume = db.attempt;
  const score = (i) =>
    db.results?.[i] !== undefined
      ? "최근 " + db.results[i] + " / " + poolFor(i).length
      : "";
  const set = (i) =>
    `<article class="panel paper"><div class="row"><b class="leveltag">SET 0${i}</b><small>${score(i) || "45문항"}</small></div><h2>모의고사 ${i}회</h2><p>${bookNames[i]}</p>${btn("mock", resume?.id === i ? "이어서 풀기" : "시작하기 " + I("arrow-right", 17), "primary wide", i)}</article>`;
  root.innerHTML =
    heading(
      "수능 실전",
      "모의고사 문제은행",
      go("stage/6", "수능 수업", "outline"),
    ) +
    `<article class="panel bankIntro"><h2>회차마다 듣기 17문항 + 독해 28문항</h2><p>세 회차 모두 5지선다예요. 70분을 목표로 풀고 마지막에 답을 제출하면 해설이 열려요. 남은 문제는 이 기기에서 이어 풀 수 있어요.</p><p class="fine">직접 만든 연습 문제로, 실제 기출이나 등급 예측 자료가 아닙니다. 듣기는 영어 합성 음성으로 제작했어요. 느리게 듣기와 대본도 제공해요.</p>
 ${btn("offlineAudio", downloading ? "음성 저장 중" : "듣기 전체 오프라인 저장 · 약 6MB", "outline")}
 ${resume ? `<div class="resumeExam">${btn("resumeMock", bankLabel(resume.id) + " · " + (resume.i + 1) + "번 이어 풀기", "primary")}<small>한 회차만 저장해요. 다른 회차로 바꿀 때 먼저 확인해요.</small></div>` : ""}</article>
 <div class="papers">${[1, 2, 3].map(set).join("")}</div>
 <article class="panel bankDrill"><div class="row"><h2>유형별 연습</h2><small>총 ${exam.length}문항</small></div><p>회차와 미니 모의고사에 나온 문제, 추가 문법 33문항을 모았어요. 한 문제씩 바로 해설을 확인합니다.</p>
 <div class="drills">${[4, 5, 6, 7].map((i, j) => btn("mock", I(["headphones", "pencil-line", "book-open", "list-checks"][j]) + bankLabel(i) + " · " + poolFor(i).length + "문항", "outline", i)).join("")}</div>
 <div class="row">${btn("mock", "미니 모의고사 12문항", "outline", 0)}${db.mock ? "<small>최근 " + (db.mock.a + db.mock.b) + "/12</small>" : ""}${db.retry.length ? btn("retry", "오답 " + db.retry.length + "문항 복습", "primary") : ""}</div></article>
 <article class="panel bankDrill"><h2>장문 한 편씩 읽기</h2><p>두 문단을 읽고 요지, 세부 내용, 추론 등을 묻는 네 문제를 풀어 보세요.</p>${units
   .filter((u) => u.size)
   .map((u) =>
     go(
       "lesson/" + u.id,
       `<div><h3>${u.t.slice(5)}</h3><small>${u.size}단어 · 4문항</small></div>${I("chevron-right")}`,
       "item",
     ),
   )
   .join("")}</article>`;
}
function startMock(id, retry = false) {
  const full = !retry && id >= 1 && id <= 3;
  if (full && db.attempt?.id === id) mock = db.attempt;
  else {
    if (
      full &&
      db.attempt &&
      !confirm("다른 회차를 시작하면 이어 풀던 답안이 지워져요. 바꿀까요?")
    )
      return;
    const ids = retry ? db.retry.slice() : poolFor(id);
    if (!ids.length) return;
    mock = {
      id,
      full,
      ids,
      i: 0,
      answers: {},
      order: ids.map((n) => shuffle([exam[n].y, ...exam[n].opts])),
      retry,
      seconds: 0,
    };
  }
  mock.stamp = Date.now();
  mockPage();
}
function keepMock() {
  if (mock?.full && !mock.submitted) {
    mock.seconds += Math.max(0, (Date.now() - mock.stamp) / 1000);
    mock.stamp = Date.now();
    db.attempt = mock;
    save();
  }
}
function endMock() {
  if (!mock || mock.submitted) return;
  keepMock();
  const { ids, answers, order, id, full } = mock,
    good = (n) =>
      answers[n] !== undefined && order[n][answers[n]] === exam[ids[n]].y;
  const right = ids.filter((x, n) => good(n)),
    a = right.filter((i) => exam[i].listen).length;
  ids.forEach((x, n) => mark("retry", x, !good(n)));
  if (full) {
    delete db.attempt;
    (db.results ??= {})[id] = right.length;
  }
  if (!mock.retry && id === 0) db.mock = { a, b: right.length - a };
  mock.submitted = true;
  save(true);
  root.innerHTML =
    heading("수능 실전", "채점 결과", go("exam", "문제은행", "outline")) +
    `<article class="panel narrow"><h1>${right.length} / ${ids.length} 정답</h1><p>${[
      "듣기",
      "문법",
      "독해",
      "장문",
    ]
      .map((g) => {
        let n = ids.filter((i) => exam[i].group === g).length;
        return n
          ? g + " " + right.filter((i) => exam[i].group === g).length + "/" + n
          : "";
      })
      .filter(Boolean)
      .join(" · ")}</p>
 ${full ? "<p>풀이 시간 약 " + Math.ceil(mock.seconds / 60) + "분</p>" : ""}<div class="row">${btn("toBank", "문제은행", "outline")}${db.retry.length ? btn("retry", "누적 오답 다시 풀기", "primary") : ""}</div><h2>답안과 근거</h2>
 ${ids
   .map((x, n) => {
     const q = exam[x];
     return `<details class="reviewQ"><summary>${n + 1}. ${good(n) ? "정답" : "오답"} · ${q.type}</summary><h3>${q.q}</h3><p class="excerpt" lang="en">${q.passage}</p>${speak(q.passage, 18, " 듣기")}<p>내 답 · ${order[n][answers[n]] ?? "미응답"}</p><b>정답 · ${q.y}</b><p>${q.why}</p>${q.lesson ? go("lesson/" + q.lesson, "연결 수업", "link") : ""}</details>`;
   })
   .join("")}</article>`;
  window.scrollTo(0, 0);
}
function mockPage() {
  silence();
  keepMock();
  const { i, ids, answers, full, order } = mock,
    q = exam[ids[i]];
  if (!q) {
    endMock();
    return;
  }
  const passage = `<p lang="en" class="excerpt">${q.passage}</p>`,
    last = i === ids.length - 1;
  const title = full
    ? bankLabel(mock.id)
    : mock.retry
      ? "오답 복습"
      : bankLabel(mock.id);
  root.innerHTML =
    heading(
      "수능 실전",
      title,
      btn("toBank", full ? "저장하고 나가기" : "문제은행", "outline"),
    ) +
    `<article class="panel narrow paperQ"><div class="row"><b>${i + 1} / ${ids.length} · ${q.type}</b>${full ? `<small>선택 ${Object.keys(answers).length} / 45 · ${Math.floor(mock.seconds / 60)}분 경과</small>` : ""}</div><progress value="${i + 1}" max="${ids.length}"></progress><h2 class="question">${q.q}</h2>
 ${q.listen ? `<div class="sounds">${speak(q.passage, 22, " 듣기")}${speak(q.passage, 18, " 천천히").replace("data-say=", 'data-speed="0.72" data-say=')}</div><details><summary>듣기 대본 보기</summary>${passage}</details>` : passage}
 <div class="options">${order[i].map((t, n) => btn("mockanswer", n + 1 + ". " + t, "option" + (answers[i] === n ? " selected" : ""), n)).join("")}</div>
 <div id="exp" aria-live="polite"></div>
 ${full ? `<div class="row">${i ? btn("mockprev", "이전", "outline") : ""}${btn("mocknext", last ? "답안 검토" : "다음 문제", "primary")}</div><details class="answerSheet"><summary>답안지 · 문항 이동</summary>${sheet()}</details>` : ""}</article>`;
  window.scrollTo(0, 0);
}
const sheet = () =>
  `<div class="numbers">${mock.ids.map((_, i) => btn("jumpMock", String(i + 1), mock.answers[i] === undefined ? "outline" : "primary", i)).join("")}</div>`;
function checkSheet() {
  const missing = mock.ids.length - Object.keys(mock.answers).length;
  root.innerHTML =
    heading("수능 실전", "답안 검토") +
    `<article class="panel narrow"><h2>미응답 ${missing}문항</h2><p>숫자를 누르면 답을 바꿀 수 있어요. 빈칸은 오답으로 처리됩니다.</p>${sheet()}${btn("submitMock", "제출하고 해설 보기", "primary wide")}</article>`;
  window.scrollTo(0, 0);
}
function mockAnswer(e, n) {
  if (e.disabled) return;
  silence();
  const { i, ids, order, answers, full } = mock,
    x = ids[i],
    q = exam[x];
  answers[i] = n;
  if (full) {
    keepMock();
    document.querySelectorAll(".paperQ .option").forEach((v, j) => {
      v.classList.toggle("selected", j === n);
      v.setAttribute("aria-pressed", j === n);
    });
    $(".paperQ .row small").textContent =
      "선택 " +
      Object.keys(answers).length +
      " / 45 · " +
      Math.floor(mock.seconds / 60) +
      "분 경과";
    $(".answerSheet .numbers").outerHTML = sheet();
    return;
  }
  const ok = order[i][n] === q.y;
  mark("retry", x, !ok);
  save(true);
  document.querySelectorAll(".option").forEach((v, j) => {
    v.disabled = true;
    if (order[i][j] === q.y) v.classList.add("right");
  });
  if (!ok) e.classList.add("wrong");
  $("#exp").innerHTML =
    `<div class="tip"><h3>${ok ? "정답이에요!" : "정답 · " + q.y}</h3><p>${q.why}</p></div>${btn("mocknext", i === ids.length - 1 ? "결과 확인" : "다음 문제", "primary")}`;
  $("#exp button").focus();
}

function labelStars() {
  document.querySelectorAll("[data-act=star]").forEach((e) => {
    e.ariaLabel = words[+e.dataset.id].en + " 저장";
    e.setAttribute("aria-pressed", has("saved", +e.dataset.id));
  });
}
function popup(title, body) {
  modal.innerHTML = `<div class="row"><h3>${title}</h3><button aria-label="닫기" data-act="close">${I("x")}</button></div>${body}`;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
function drawCard() {
  let w = card.arr[card.idx];
  if (!w) {
    popup(
      "암기 카드",
      '<h2 class="finish">카드 ' +
        card.arr.length +
        "개를 복습했어요.</h2>" +
        btn("close", "단어장으로", "primary wide"),
    );
    return;
  }
  popup(
    scopes[w.band] + " · " + (card.idx + 1) + " / " + card.arr.length,
    `<div class="flash"><button data-act="reveal" aria-label="${w.en} 예문 보기"><strong lang="en">${w.en}</strong></button>${speak(w.spoken, 24, "", w.c === 3)}<div>${card.flip ? w.ko : btn("flip", "뜻 확인하기", "outline")}</div></div><details id="cardExample"><summary>예문 보기</summary>${sampleHTML(w)}</details><div class="row">${btn("unlearn", "다시 공부", "outline")}${btn("learn", "외웠어요 " + I("check", 18), "primary")}</div>`,
  );
}
function testPage() {
  root.innerHTML = `<article class="panel narrow assess">${I("scan-line", 40)}<h1>내 레벨 찾기</h1><p>유치원부터 수능까지 · 21문항 · 약 5분</p><p>글자 읽기가 어려우면 그림 듣기 놀이로 시작하세요. 기초 단어부터 문법과 독해까지 단계별로 세 문제씩 풀어 보세요. 듣기와 말하기 실력은 따로 평가하지 않아요. 결과와 관계없이 모든 수업을 열 수 있어요.</p>${btn("placement", "테스트 시작 " + I("arrow-right", 18), "primary")}<p>${go("play", "그림 듣기 놀이", "outline")}</p>${db.level !== null ? "<p>최근 추천 단계 · " + (db.level + 1) + "단계 " + school[db.level] + "</p>" : ""}</article>`;
}
function begin(type, arr, u) {
  qu = { type, arr, u, i: 0, correct: [], answered: false };
  question();
}
function question() {
  const { arr, i, type } = qu,
    [t, y, x, z] = arr[i];
  qu.answered = false;
  const title = {
    stage: "단계 점검",
    test: "내 레벨 찾기",
    words: "단어 시험",
    lesson: "확인 문제",
    news: "기사 확인 문제",
    review: "다시 풀기",
    ftest: "축구 레벨 테스트",
  }[type];
  popup(
    title + " · " + (i + 1) + " / " + arr.length,
    `<progress value="${i + 1}" max="${arr.length}"></progress><h2 class="question">${t}</h2><div class="options">${shuffle(
      [y, x, z],
    )
      .map((a) => btn("answer", a, "option", a === y ? 1 : 0))
      .join(
        "",
      )}${type === "test" || type === "ftest" ? btn("answer", "잘 모르겠어요", "option", 2) : ""}</div><div id="feedback" aria-live="polite"></div>`,
  );
}
function chooseAnswer(el, id) {
  if (qu.answered) return;
  qu.answered = true;
  qu.correct.push(id);
  const [t, y, x, z, w] = qu.arr[qu.i];
  if (qu.type === "words") {
    mark("miss", w, !id);
    if (!id) mark("known", w, false);
  }
  if (qu.type === "stage" || qu.type === "lesson" || qu.type === "review") {
    mark("errors", w, !id);
  }
  save(true);
  modal.querySelectorAll(".option").forEach((b) => {
    b.disabled = true;
    if (b.dataset.id === "1") b.classList.add("right");
  });
  if (!id) el.classList.add("wrong");
  $("#feedback").innerHTML =
    "<p>" +
    (id ? "정답이에요!" : "정답은 “" + y + "”입니다.") +
    "</p>" +
    btn(
      "continue",
      qu.i === qu.arr.length - 1
        ? "결과 보기"
        : "다음 문제 " + I("arrow-right", 17),
      "primary wide",
    );
  if (qu.type === "stage" || qu.type === "lesson" || qu.type === "review") {
    let src = units.find((u) => questions(u).some((a) => a[4] === w));
    if (src)
      $("#feedback button").insertAdjacentHTML(
        "beforebegin",
        "<p>" + src.n + "</p>",
      );
  }
  $("#feedback button").focus();
}
function result() {
  const { correct: r, type, arr, u } = qu;
  const n = r.reduce((s, v) => s + v, 0);
  let t = "",
    action = "";
  if (type === "stage") {
    db.checks[u] = n;
    (db.checkSizes ??= {})[u] = arr.length;
    save(true);
    const weak = paths[u].filter((v, i) => !r[i]);
    popup(
      school[u] + " 단계 점검",
      `<div class="finish"><strong>${n} / ${arr.length}</strong><h2>${weak.length ? "복습할 수업" : "모두 맞혔어요!"}</h2><p>점검은 수업 첫 문제로 복습하며 수업 완료 기록과 구분됩니다.</p>${weak.map(item).join("")}</div>${weak.length ? btn("close", "수업 목록", "outline wide") : go(u === 6 ? "exam" : "stage/" + (u + 1), u === 6 ? "수능 문제은행" : "다음 단계", "primary wide")}`,
    );
    return;
  }
  if (type === "ftest") {
    db.flevel = n;
    save(true);
    const band = n < 4 ? [0, 1] : n < 8 ? [2, 3] : [4, 6],
      name = n < 4 ? "초급" : n < 8 ? "중급" : "상급",
      pick = unitList(3).filter((v) => v.l >= band[0] && v.l <= band[1]),
      start = pick.find((v) => !has("done", v.id)) || pick[0];
    popup(
      "축구 레벨 테스트",
      `<div class="finish"><strong>${n} / 10</strong><h2>추천 · ${name} 수업부터</h2><p>${name} 수업 ${pick.length}개가 있어요. 트랙 순서와 관계없이 원하는 수업을 열 수 있어요.</p>${pick.slice(0, 6).map(item).join("")}</div>${go("lesson/" + start.id, "추천 수업 시작 " + I("arrow-right", 17), "primary wide")}`,
    );
    return;
  }
  if (type === "test") {
    const scores = levels.map((_, i) =>
      r.slice(i * 3, i * 3 + 3).reduce((s, v) => s + v, 0),
    );
    let l = scores.findIndex((s) => s < 2);
    if (l < 0) l = 6;
    db.level = l;
    delete db.recent;
    t =
      "추천 단계 · " +
      (l + 1) +
      "단계" +
      " " +
      school[l] +
      "</h2><p>단계별 3문제 중 정답이 두 개 미만인 첫 단계부터 시작해요. 모두 통과하면 상급을 추천해요.</p><p>" +
      scores.map((v, i) => sign(i) + "　" + v + "/3").join("　 ") +
      "</p>";
    action = go("stage/" + l, "추천 단계 열기", "primary wide");
  } else if (type === "news") {
    if (n === arr.length && !newsDone().includes(u)) db.news = [...newsDone(), u];
    t = n === arr.length ? "기사를 완료했어요!" : "기사를 다시 읽고 도전해 보세요.";
    action =
      n === arr.length && u < news.length - 1
        ? go("news/" + (u + 1), "다음 기사 " + I("arrow-right", 17), "primary wide")
        : n === arr.length
          ? go("news", "기사 목록", "primary wide")
          : btn("newsQuiz", "다시 풀기", "primary wide", u);
  } else if (type === "lesson") {
    if (n === arr.length) {
      mark("done", u.id, true);
      t = "수업을 완료했어요!";
      let next = nextFor(u);
      action = next
        ? go(
            "lesson/" + next.id,
            "다음 수업 " + I("arrow-right", 17),
            "primary wide",
          )
        : go(
            u.c === 3 ? "football" : "exam",
            u.c === 3 ? "수업 목록" : "수능 문제은행",
            "primary wide",
          );
    } else {
      t = "한 번 더 도전해 보세요.";
      action = btn("check", "다시 풀기", "primary wide", u.id);
    }
  } else {
    t =
      n === arr.length
        ? "모두 맞혔어요!"
        : type === "words"
          ? "틀린 단어는 ‘다시 공부’에서 복습하세요."
          : "남은 문제는 내 학습에서 다시 풀 수 있어요.";
    action = btn("close", "돌아가기", "primary wide");
  }
  save(true);
  popup(
    "학습 결과",
    '<div class="finish"><strong>' +
      n +
      " / " +
      arr.length +
      "</strong><h2>" +
      t +
      (type === "test" ? "" : "</h2>") +
      "</div>" +
      action,
  );
}
const extra = [
  ["Which letter comes after A?", "B", "C", "D"],
  ["Which number comes after three?", "four", "two", "one"],
  ["What color is grass usually?", "green", "red", "blue"],
  ["She ___ a student.", "is", "am", "are"],
];
function questions(u) {
  let pool = listFor(u).filter((a) => a.id !== u.id),
    qid = u.id * 2 + (u.id >= 33 ? 4 : 0);
  let arr = [
    [u.q, u.y, u.x, u.z, qid],
    [
      u.a + "\n위 문장에 가장 가까운 뜻은?",
      u.ak,
      pool[0].ak,
      pool[1].ak,
      qid + 1,
    ],
  ];
  if (u.q2) arr[1] = [...u.q2, qid + 1];
  if (u.id < 4) arr.push([...extra[u.id], 66 + u.id]);
  return arr;
}
const allq = units.flatMap(questions);
const pdfs = [
  ...school.map((n, i) => [
    "level-" + i,
    "0" + (i + 1) + "　" + n,
    focus[i] + " · 30강",
    "33쪽",
  ]),
  ["football", "축구 영어", "새 팀에서 전술 미팅까지 12강", "14쪽"],
  ["match-words", "축구 전용 단어장", "9개 주제 · 135개와 예문", "18쪽"],
  ["core-0", "초등 권장 800", "20개씩 40일", "40쪽"],
  ["core-1", "중학교·고등 공통 1,200", "20개씩 60일", "60쪽"],
  ["core-2", "고등 확장 1,000", "20개씩 50일", "50쪽"],
  ["more", "생활·확장 표현 35", "보충 어휘", "2쪽"],
  ["words", "주제별 어휘 복습", "일반 영어에서 뽑은 240개", "16쪽"],

  ["coach", "코치 가이드", "수준별 사용법과 관찰 기록", "2쪽"],
];
function library() {
  root.innerHTML =
    heading("자료실", "PDF 자료실") +
    '<div class="bookgrid">' +
    pdfs
      .map(
        ([file, name, desc, p], i) =>
          `<article class="panel book c${i < 3 ? 0 : i < 5 ? 1 : i === 5 || i === 6 || i === 8 ? 2 : 3}"><div>${I("book-open", 32)} PDF · ${p}</div><h2>${name}</h2><p>${desc}</p><a class="outline" download href="./books/${file}.pdf">${I("download", 18)} 내려받기</a><a class="link" href="./books/${file}.pdf" target="_blank" rel="noopener">열기${I("arrow-up-right", 16)}</a></article>`,
      )
      .join("") +
    '</div><p class="fine">수능 영어 지문과 문제는 이 사이트에서 연습할 수 있도록 직접 만든 자료입니다.</p><a href="./books/vocabulary.csv" download class="link">전체 단어 목록 CSV 내려받기</a>';
}
function me() {
  root.innerHTML =
    heading(
      "내 학습",
      "나의 학습 기록",
      btn("privacy", "저장 안내", "outline"),
    ) +
    `<div class="columns"><article class="panel"><h2>이번 주 학습</h2>${week()}${resume()}</article><article class="panel"><h2>과정별 완료</h2>${[...paths, unitList(3)].map((list, i) => go(i === 7 ? "football" : "stage/" + i, (i === 7 ? "축구 영어" : school[i]) + '<progress max="' + list.length + '" value="' + count(list) + '"></progress>' + count(list) + " / " + list.length, "stat")).join("")}${go("exam", "수능 문제은행 · " + (db.attempt ? "이어 풀기" : db.retry.length ? "오답 " + db.retry.length + "문항" : "결과 보기"), "stat")}
</article></div>
 <section class="panel"><div class="row"><h2>오답 노트 · ${db.errors.length}문제</h2>${db.errors.length ? btn("review", "다시 풀기", "outline") : ""}</div>${
   units
     .filter((u) => questions(u).some((a) => db.errors.includes(a[4])))
     .map(item)
     .join("") || "<p>수업에서 틀린 문제가 여기에 표시됩니다.</p>"
 }</section>
 <section class="panel"><h2>내 단어장</h2>${[true, false]
   .map((f) => {
     let arr = words.filter((w) => (w.c === 3) === f);
     return go(
       f ? "words/3" : "words",
       `<span>${f ? "축구" : "일반"} 영어</span><p>암기 ${arr.filter((w) => has("known", w.id)).length} · 저장 ${arr.filter((w) => has("saved", w.id)).length} · 다시 공부 ${arr.filter((w) => has("miss", w.id)).length}</p>${I("chevron-right", 16)}`,
       "item",
     );
   })
   .join("")}</section>`;
}
function render() {
  keepMock();
  mock = null;
  silence();
  modal.close();
  const [path, query] = location.hash.slice(1).split("?");
  [route, param = ""] = path.split("/");
  const requestedDay = new URLSearchParams(query).get("day");
  if (!route) route = "home";
  if (
    route === "stage" ||
    route === "course" ||
    route === "exam" ||
    route === "play"
  )
    play = null;
  day = "all";
  wordCursor = 0;
  $("#toast").className = "";
  if (!/^\d+$/.test(param)) param = "";
  filter = ["0", "1", "2", "3", "4", "5"].includes(param) ? param : "all";
  if (
    route === "words" &&
    +filter <= 4 &&
    filter !== "3" &&
    bandWords(filter).some((w) => w.day === +requestedDay)
  )
    day = String(+requestedDay);
  search = "";
  mode = setFilter = "all";
  shell();
  if (route === "lesson" && units[param]) lesson(units[param]);
  else if (route === "football") catalog(3);
  else if (route === "news")
    param !== "" && news[param] ? newsPage(+param) : newsList();
  else if (route === "stage")
    curriculum(param !== "" && +param < 7 ? +param : -1);
  else if (route === "play") playPage();
  else if (route === "exam") examPage();
  else if (route === "course") curriculum(-1);
  else if (route === "test") testPage();
  else if (route === "library") library();
  else if (route === "words") {
    const params = new URLSearchParams(query),
      topic = +params.get("topic"),
      w = /^\d+$/.test(params.get("word")) ? words[params.get("word")] : null;
    if (
      filter === "3" &&
      Number.isInteger(topic) &&
      topic > 0 &&
      topic <= topics.length
    )
      setFilter = String(12 + topic);
    if (w && bandWords(filter).includes(w)) {
      if (w.band === 3) setFilter = String(w.g);
      else if (+filter < 5) day = String(w.day);
      wordCursor = Math.floor(chosen().indexOf(w) / 40);
    }
    wordPage();
    if (w && bandWords(filter).includes(w)) openExample(w);
  } else if (route === "me" && !mock) me();
  else home();
  labelStars();
  window.scrollTo(0, 0);
  document.title =
    (route === "home"
      ? "영어 학습 홈"
      : root.querySelector("h1")?.textContent || "학습") + " · Goal-to-Goal";
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button,a");
  if (!b) {
    const row = e.target.closest(".wordrow");
    if (row) openExample(words[row.dataset.word]);
    return;
  }
  if (b.tagName === "A") {
    if (b.hash && b.hash === location.hash) render();
    return;
  }
  if (b.dataset.say !== undefined && b.dataset.act !== "listenMine") {
    say(b);
    return;
  }
  const id = +b.dataset.id,
    a = b.dataset.act;
  switch (a) {
    case "stagecheck":
      begin(
        "stage",
        paths[id].map((u) => questions(u)[0]),
        id,
      );
      break;
    case "example":
      openExample(words[id]);
      break;
    case "reveal":
      $("#cardExample").open = !$("#cardExample").open;
      break;
    case "offlineAudio":
      downloadListening();
      break;
    case "mock":
    case "retry":
      startMock(id, a === "retry");
      break;
    case "resumeMock":
      startMock(db.attempt.id);
      break;
    case "toBank":
      keepMock();
      silence();
      if (route === "exam") {
        examPage();
        window.scrollTo(0, 0);
      } else location.hash = "exam";
      break;
    case "mockanswer":
      mockAnswer(b, id);
      break;
    case "mockprev":
      mock.i--;
      mockPage();
      break;
    case "jumpMock":
      mock.i = id;
      mockPage();
      break;
    case "submitMock":
      endMock();
      break;
    case "mocknext":
      silence();
      if (mock.full && mock.i === mock.ids.length - 1) checkSheet();
      else {
        mock.i++;
        mockPage();
      }
      break;
    case "hint":
      b.textContent = play.items[play.step].en;
      break;
    case "sound":
      b.dataset.say = encodeURIComponent(words[id].en);
      say(b);
      break;
    case "pic":
      playAnswer(b, id);
      break;
    case "nextPic":
      silence();
      if (++play.step === 5) {
        root.innerHTML =
          heading("그림 듣기", "다섯 문제를 다 풀었어요!") +
          '<article class="panel narrow assess"><h1>' +
          play.points +
          " / 5</h1><p>" +
          btn("againPic", "다시 놀기", "primary") +
          "</p>" +
          go("stage/0", "유치원 수업으로", "outline") +
          "</article>";
      } else playPage();
      break;
    case "againPic":
      play = null;
      playPage();
      break;
    case "pageBack":
    case "pageNext":
      wordCursor += a === "pageNext" ? 1 : -1;
      listWords();
      $(".vocabulary").scrollIntoView();
      break;
    case "pending": {
      const pool = bandWords(filter),
        v = pool.find((w) => !has("known", w.id));
      if (!v) {
        toast("이 묶음을 모두 외웠어요.");
        break;
      }
      day = String(v.day);
      history.replaceState(null, "", "#words/" + filter + "?day=" + day);
      mode = setFilter = "all";
      search = "";
      wordCursor = 0;
      wordPage();
      $(".day").scrollIntoView();
      break;
    }

    case "next":
    case "prev":
      silence();
      slide = (slide + (a === "next" ? 1 : 6)) % 7;
      $("#daily").innerHTML = daily();
      break;
    case "star":
      mark("saved", id, !has("saved", id));
      save();
      document
        .querySelectorAll(`[data-act=star][data-id="${id}"]`)
        .forEach((el) => el.classList.toggle("kept", has("saved", id)));
      labelStars();
      toast(has("saved", id) ? "단어를 저장했어요." : "저장 목록에서 뺐어요.");
      if (route === "words" && mode === "saved") listWords();
      break;
    case "translate": {
      let show = b.textContent.endsWith("보기");
      root.querySelectorAll(".ko").forEach((k) => (k.hidden = !show));
      b.textContent = b.textContent.slice(0, 2) + (show ? " 숨기기" : " 보기");
      break;
    }
    case "listenMine": {
      let v = $("textarea").value.trim();
      if (!v) return toast("먼저 연습장에 영어 문장을 써 보세요.");
      b.dataset.say = encodeURIComponent(v);
      say(b);
      break;
    }
    case "cards":
    case "wordtest": {
      let arr = shuffle(chosen()).slice(0, 20);
      if (!arr.length) return toast("먼저 학습할 단어를 선택해 주세요.");
      if (a === "cards") {
        card = { arr, idx: 0, flip: false };
        drawCard();
      } else
        begin(
          "words",
          arr
            .slice(0, 10)
            .map((w) => [w.en + "의 뜻은?", w.ko, ...distract(w), w.id]),
        );
      break;
    }
    case "flip":
      card.flip = true;
      drawCard();
      break;
    case "learn":
    case "unlearn": {
      let w = card.arr[card.idx++];
      mark("known", w.id, a === "learn");
      mark("miss", w.id, a === "unlearn");
      save(true);
      card.flip = false;
      drawCard();
      break;
    }
    case "check":
      begin("lesson", questions(units[id]), units[id]);
      break;
    case "placement":
      begin("test", placement);
      break;
    case "newsQuiz":
      begin(
        "news",
        news[id].quiz.map((q) => [...q]),
        id,
      );
      break;
    case "newsKo": {
      let show = b.textContent === "해석 보기";
      root.querySelectorAll(".para .ko").forEach((k) => (k.hidden = !show));
      b.textContent = show ? "해석 숨기기" : "해석 보기";
      break;
    }
    case "ftest":
      begin("ftest", footballPlacement);
      break;
    case "rate":
      db.rate = id;
      save();
      document
        .querySelectorAll("[data-act=rate]")
        .forEach((e) => e.setAttribute("aria-pressed", +e.dataset.id === id));
      toast("음성 속도 · " + rates[id][0]);
      break;
    case "hideEn": {
      let show = b.textContent === "영어 보기";
      root.querySelectorAll(".line .en").forEach((k) => (k.hidden = !show));
      b.textContent = show ? "영어 가리기" : "영어 보기";
      break;
    }
    case "review":
      begin(
        "review",
        allq.filter((q) => has("errors", q[4])),
      );
      break;
    case "answer":
      chooseAnswer(b, id === 1 ? 1 : 0);
      break;
    case "continue":
      if (++qu.i === qu.arr.length) result();
      else question();
      break;
    case "close":
      modal.close();
      break;
    case "privacy":
      popup(
        "학습 기록 안내",
        "<p>진도, 오답, 레벨과 저장한 단어는 이 브라우저에만 보관돼요. 다른 기기와 동기화되지 않으며 사이트 데이터를 지우면 기록이 사라져요.</p><p>문제은행 듣기는 미리 만든 합성 음성을 사용합니다. 수업과 어휘, 음성 파일을 불러오지 못한 경우에는 기기나 브라우저의 음성 서비스를 사용해요. 일부 음성은 인터넷이 필요합니다. 연습장에 개인정보를 쓰지 마세요.</p>",
      );
      break;
    case "install":
      popup(
        "홈 화면에 추가하기",
        "<p>아이폰에서는 Safari의 공유 메뉴에서 ‘홈 화면에 추가’를 선택하세요.</p><p>안드로이드에서는 Chrome 메뉴에서 ‘앱 설치’ 또는 ‘홈 화면에 추가’를 선택하세요.</p><p>첫 접속 후 기본 수업과 단어장을 오프라인으로 사용할 수 있어요. PDF는 미리 내려받아 두세요.</p>",
      );
      break;
  }
});
modal.addEventListener("close", () => {
  silence();
  if (route === "words" && $("#wordlist")) {
    const y = scrollY;
    wordPage();
    window.scrollTo(0, y);
  }
  if (route === "me" && !mock) me();
  if (route === "football" && qu?.type === "ftest") {
    catalog(3);
    qu = null;
  }
  if (qu?.type === "stage" && ["course", "stage"].includes(route)) {
    curriculum(route === "stage" && param !== "" && +param < 7 ? +param : -1);
    qu = null;
  }
});
window.addEventListener("pagehide", keepMock);
window.addEventListener("hashchange", render);
render();
if ("serviceWorker" in navigator)
  navigator.serviceWorker
    .register("./sw.js")
    .catch(() => toast("오프라인 저장을 사용할 수 없어요."));
