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
function silence() {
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
  if (!window.speechSynthesis) {
    toast("이 기기에서는 음성 재생을 지원하지 않아요.");
    return;
  }
  const line = new SpeechSynthesisUtterance(
    decodeURIComponent(btn.dataset.say),
  );
  line.lang = "en-US";
  line.rate = 0.88;
  const voices = speechSynthesis
    .getVoices()
    .filter((v) => /^en[-_]/i.test(v.lang));
  const v =
    voices.find((v) => v.localService && v.lang === "en-US") ||
    voices.find((v) => v.localService) ||
    voices[0];
  if (v) line.voice = v;
  active = btn;
  btn.classList.add("talk");
  line.onend = () => {
    if (active === btn) {
      btn.classList.remove("talk");
      active = null;
    }
  };
  line.onerror = (e) => {
    line.onend();
    if (!["canceled", "interrupted"].includes(e.error))
      toast("기기 설정에서 영어 음성을 확인해 주세요.");
  };
  speechSynthesis.speak(line);
}
const speak = (t, s = 20, label = "") =>
  `<button class="audio" aria-label="영어 듣기 ${t}" data-say="${encodeURIComponent(t)}">${I("volume-2", s)}${label}</button>`;
const btn = (a, t, cls = "", id = "") =>
  `<button class="${cls}" data-act="${a}" data-id="${id}">${t}</button>`;
const go = (to, t, cls = "") => `<a href="#${to}" class="${cls}">${t}</a>`;
const logo = go(
  "home",
  '<img src="./assets/brand.svg" alt="">Hyejun<span>English</span>',
  "logo",
);
const link = (target, title) =>
  go(target, title + I("chevron-right", 17), "link");
const art = (i) => `<img class="art" src="assets/course${i}.svg" alt="">`;
const unitList = (c) => units.filter((u) => u.c === c);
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
function hero() {
  const u = units[slides[slide]];
  return `<div class="hero"><div class="copy">
 <div class="eyebrow">${I("sun", 21)} 오늘의 영어 한마디</div>
 <h1 lang="en" class="${u.a.length > 21 ? "long" : ""}">${u.a} ${speak(u.a, 24)}</h1><p>${u.ak}</p>
 ${go("lesson/" + u.id, "오늘의 학습 시작하기 " + I("arrow-right", 20), "primary")}</div>
 <div class="slider">${btn("prev", I("chevron-left", 18), "", "")}<span>${slide + 1} <b>/</b> ${slides.length}</span>${btn("next", I("chevron-right", 18))}</div></div>`;
}
function coursesGrid(list = [0, 1, 2, 3]) {
  return `<div class="grid">${list
    .map((i) => {
      let arr = unitList(i);
      return go(
        i === 3 ? "football" : "course/" + i,
        `<div class="topart">${art(i)}</div><div class="ctext"><h3>${courses[i]}${I("arrow-up-right", 19)}</h3><p>${sub[i]}</p></div><div class="cp"><span>${count(arr)} / ${arr.length}강</span><progress max="${arr.length}" value="${count(arr)}"></progress></div>`,
        "course c" + i,
      );
    })
    .join("")}</div>`;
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
function home() {
  let indexes = [60, 125, 154, 170];
  let offset = Math.floor(Date.now() / 86400000) % 19;
  root.innerHTML = `<div id="banner">${hero()}</div>
 <section><div class="row"><h2>학습 코스</h2>${go("test", I("scan-line", 18) + "내 레벨 찾기" + I("chevron-right", 16), "level")}</div>${coursesGrid()}</section>
 <section class="columns"><article class="panel"><div class="row"><h2>오늘의 단어</h2>${link("words", "단어장 보기")}</div>${indexes
   .slice(0, 4)
   .map((i) => wordRow(words[i + offset]))
   .join("")}</article>
 <article class="panel"><div class="row"><h2>이번 주 학습</h2>${link("me", "기록 보기")}</div>${week()}<div class="resume">${resume()}</div></article></section>`;
  controls();
}
function controls() {
  document
    .querySelectorAll(".slider button")
    .forEach((e, i) => (e.ariaLabel = i ? "다음 표현" : "이전 표현"));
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
    `<span class="leveltag">Lv.${u.l}</span><div><h3>${u.t}</h3><p lang="en">${u.a}</p></div>${has("done", u.id) ? '<span class="passed">완료 ' + I("circle-check", 18) + "</span>" : I("chevron-right")}`,
    "item",
  );
function catalog(c) {
  const soccer = c === 3;
  root.innerHTML =
    heading(
      soccer ? "축구 영어" : "학습 코스",
      soccer ? "축구 영어" : "일반 영어",
      soccer
        ? go("words/3", "축구 단어장 " + I("arrow-right", 17), "outline")
        : go("test", "내 레벨 찾기 " + I("arrow-right", 17), "outline"),
    ) +
    (soccer
      ? ""
      : `<div class="tabs">${["전체", ...courses.slice(0, 3)].map((n, i) => go("course" + (i ? "/" + (i - 1) : ""), n, c === i - 1 ? "on" : "")).join("")}</div>`) +
    [0, 1, 2, 3]
      .filter((i) => i === c || (c === -1 && i < 3))
      .map((i) => {
        let arr = unitList(i);
        return `<section class="panel catalog c${i}"><div class="ctop">${art(i)}<div><h2>${courses[i]}</h2><p>${sub[i]} · ${count(arr)} / ${arr.length}강 완료</p></div>${go("words/" + i, I("layers", 18) + " 단어장", "outline")}</div>${arr.map(item).join("")}</section>`;
      })
      .join("");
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
function lesson(u) {
  db.last = u.id;
  save();
  let list = unitList(u.c),
    idx = list.indexOf(u),
    read = u.c === 2;
  root.innerHTML = `<div class="narrow"><div class="crumb">${go(u.c === 3 ? "football" : "course/" + u.c, I("arrow-left", 17) + courses[u.c])} · ${idx + 1} / ${list.length}강</div>
 <div class="row top"><h1>${u.t}</h1><b class="leveltag">Lv.${u.l} ${levels[u.l]}</b></div>
 <article class="panel lesson c${u.c}"><h2>${I("headphones")}${read ? "지문 읽고 듣기" : "듣고 따라 말하기"}${btn("translate", "해석 숨기기", "outline")}</h2>
 ${[
   [u.a, u.ak],
   [u.b, u.bk],
 ]
   .map(
     ([e, k], i) =>
       `<div class="line"><b>${read ? i + 1 : "AB"[i]}</b><div><strong lang="en">${e}</strong><p class="ko">${k}</p></div>${speak(e, 22)}</div>`,
   )
   .join("")}
 ${u.id === 0 ? alphabet() : ""}<div class="tip"><h3>${I("lightbulb", 20)} 학습 포인트</h3><p>${u.n}</p></div>
 <h2>${I("pencil-line")} 직접 표현해 보기</h2><p>${u.task}</p>
 <textarea maxlength="1000" aria-label="나의 영어 연습장" placeholder="여기에 영어로 써 보세요. 이 연습장은 화면을 떠나면 지워져요."></textarea>
 <div class="row">${btn("listenMine", I("volume-2", 18) + " 쓴 문장 듣기", "outline")}${btn("check", "확인 문제 풀기 " + I("arrow-right", 18), "primary", u.id)}</div></article>
 <div class="row bottom">${idx ? go("lesson/" + list[idx - 1].id, I("arrow-left", 17) + "이전 수업") : ""}${go(u.c === 3 ? "football" : "course/" + u.c, "수업 목록")}${list[idx + 1] ? go("lesson/" + list[idx + 1].id, "다음 수업" + I("arrow-right", 17)) : ""}</div></div>`;
}

const wordRow = (w) =>
  `<div class="wordrow"><strong lang="en">${w.en}</strong>${speak(w.en, 18)}<span>${w.ko}</span>${btn("star", I("bookmark", 19), has("saved", w.id) ? "kept" : "", w.id)}</div>`;
const options = (arr, cur) =>
  arr
    .map(
      ([k, v]) =>
        `<option value="${k}" ${String(k) === cur ? "selected" : ""}>${v}</option>`,
    )
    .join("");
function wordPage() {
  const cat = [["all", "일반 영어 전체"], ...courses.map((c, i) => [i, c])];
  root.innerHTML =
    heading(
      "단어장",
      filter === "3" ? "축구 단어장" : "나의 단어장",
      go("library", "PDF 교재실 " + I("arrow-right", 16), "outline"),
    ) +
    `<div class="tabs">${cat.map(([k, t]) => go("words/" + k, t, String(k) === filter ? "on" : "")).join("")}</div>
 <article class="panel"><div class="filters"><label class="search">${I("search", 19)}<input id="find" type="search" placeholder="영어 또는 한국어 검색" aria-label="단어 검색"></label>
 <select aria-label="주제" id="group">${options([["all", "전체 주제"], ...sets.map((t, i) => [i, t]).filter(([i]) => (filter === "all" ? i < 8 : words[i * 30].c === +filter))], setFilter)}</select>
 <select aria-label="암기 상태" id="status">${options(
   [
     ["all", "전체 단어"],
     ["saved", "저장한 단어"],
     ["known", "외웠어요"],
     ["miss", "다시 공부"],
     ["new", "미암기"],
   ],
   mode,
 )}</select></div>
 <div class="row wordmenu"><h3 id="amount"></h3><div>${btn("cards", I("layers", 17) + "암기 카드", "outline")}${btn("wordtest", I("list-checks", 17) + "단어 시험", "primary")}</div></div><div id="wordlist"></div></article>`;
  $("#find").value = search;
  $("#find").oninput = (e) => {
    search = e.target.value;
    listWords();
  };
  $("#group").onchange = (e) => {
    setFilter = e.target.value;
    listWords();
  };
  $("#status").onchange = (e) => {
    mode = e.target.value;
    listWords();
  };
  listWords();
}
const chosen = () =>
  words.filter(
    (w) =>
      (filter === "all" ? w.c !== 3 : w.c === +filter) &&
      (setFilter === "all" || w.g === +setFilter) &&
      (mode === "all" ||
        (mode === "new" ? !has("known", w.id) : has(mode, w.id))) &&
      (w.en + " " + w.ko).toLowerCase().includes(search.trim().toLowerCase()),
  );
function listWords() {
  let arr = chosen();
  $("#amount").textContent = arr.length + "개";
  $("#wordlist").innerHTML =
    arr.map(wordRow).join("") ||
    '<p class="blank">조건에 맞는 단어가 없어요. 다른 필터를 선택해 보세요.</p>';
  labelStars();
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
    sets[w.g] + " · " + (card.idx + 1) + " / " + card.arr.length,
    `<div class="flash"><strong lang="en">${w.en}</strong>${speak(w.en, 24)}<div>${card.flip ? w.ko : btn("flip", "뜻 확인하기", "outline")}</div></div><div class="row">${btn("unlearn", "다시 공부", "outline")}${btn("learn", "외웠어요 " + I("check", 18), "primary")}</div>`,
  );
}
function testPage() {
  root.innerHTML = `<article class="panel narrow assess">${I("scan-line", 40)}<h1>내 레벨 찾기</h1><p>일반 영어 7단계 · 21문항 · 약 5분</p><p>기초 단어부터 문법과 독해까지 단계별로 세 문제씩 풀어 보세요. 듣기와 말하기 실력은 따로 평가하지 않아요. 결과와 관계없이 모든 수업을 열 수 있어요.</p>${btn("placement", "테스트 시작 " + I("arrow-right", 18), "primary")}${db.level !== null ? "<p>최근 추천 단계 · Lv." + db.level + " " + levels[db.level] + "</p>" : ""}</article>`;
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
    test: "내 레벨 찾기",
    words: "단어 시험",
    lesson: "확인 문제",
    review: "다시 풀기",
  }[type];
  popup(
    title + " · " + (i + 1) + " / " + arr.length,
    `<progress value="${i + 1}" max="${arr.length}"></progress><h2 class="question">${t}</h2><div class="options">${shuffle(
      [y, x, z],
    )
      .map((a) => btn("answer", a, "option", a === y ? 1 : 0))
      .join(
        "",
      )}${type === "test" ? btn("answer", "잘 모르겠어요", "option", 2) : ""}</div><div id="feedback" aria-live="polite"></div>`,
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
  if (qu.type === "lesson" || qu.type === "review") {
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
  $("#feedback button").focus();
}
function result() {
  const { correct: r, type, arr, u } = qu;
  const n = r.reduce((s, v) => s + v, 0);
  let t = "",
    action = "";
  if (type === "test") {
    const scores = levels.map((_, i) =>
      r.slice(i * 3, i * 3 + 3).reduce((s, v) => s + v, 0),
    );
    let l = scores.findIndex((s) => s < 2);
    if (l < 0) l = 6;
    db.level = l;
    t =
      "추천 단계 · Lv." +
      l +
      " " +
      levels[l] +
      "</h2><p>단계별 3문제 중 두 문제 이상 맞히지 못한 첫 단계부터 시작해요. 모두 통과하면 상급을 추천해요.</p><p>" +
      scores.map((v, i) => "Lv." + i + "　" + v + "/3").join("　 ") +
      "</p>";
    action = go("lesson/" + l * 3, "추천 수업 열기", "primary wide");
  } else if (type === "lesson") {
    if (n === arr.length) {
      mark("done", u.id, true);
      t = "수업을 완료했어요!";
      let next = units[u.id + 1];
      action =
        next && (u.c === 3) === (next.c === 3)
          ? go(
              "lesson/" + next.id,
              "다음 수업 " + I("arrow-right", 17),
              "primary wide",
            )
          : go(u.c === 3 ? "football" : "course", "수업 목록", "primary wide");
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
  let pool = units.filter((a) => a.c === u.c && a.id !== u.id),
    qid = u.id * 2;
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
  if (u.id < 4) arr.push([...extra[u.id], 66 + u.id]);
  return arr;
}
const allq = units.flatMap(questions);
const pdfs = [
  ...levels.map((n, i) => [
    "level-" + i,
    "Lv." + i + "　" + n,
    units[i * 3].t + " 외 2강",
    "8쪽",
  ]),
  ["football", "축구 영어", "새 팀에서 전술 미팅까지 12강", "14쪽"],
  ["words", "일반 영어 단어장", "기초 · 일상 · 수능 240개", "16쪽"],
  ["match-words", "축구 영어 단어장", "훈련 · 경기 · 전술 60개", "4쪽"],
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
    `<div class="columns"><article class="panel"><h2>이번 주 학습</h2>${week()}${resume()}</article><article class="panel"><h2>과정별 완료</h2>${courses
      .map((c, i) => {
        let l = unitList(i);
        return go(
          i === 3 ? "football" : "course/" + i,
          c +
            '<progress max="' +
            l.length +
            '" value="' +
            count(l) +
            '"></progress>' +
            count(l) +
            " / " +
            l.length,
          "stat",
        );
      })
      .join("")}</article></div>
 <section class="panel"><div class="row"><h2>오답 노트 · ${db.errors.length}문제</h2>${db.errors.length ? btn("review", "다시 풀기", "outline") : ""}</div>${
   units
     .filter((u) => questions(u).some((a) => db.errors.includes(a[4])))
     .map(item)
     .join("") || "<p>수업에서 틀린 문제가 여기에 표시됩니다.</p>"
 }</section>
 <section class="panel"><h2>내 단어장</h2>${[false, true]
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
  silence();
  modal.close();
  [route, param = ""] = location.hash.slice(1).split("/");
  if (!route) route = "home";
  $("#toast").className = "";
  if (!/^\d+$/.test(param)) param = "";
  filter = param && +param <= 3 ? param : "all";
  search = "";
  mode = setFilter = "all";
  shell();
  if (route === "lesson" && units[param]) lesson(units[param]);
  else if (route === "football") catalog(3);
  else if (route === "course")
    catalog(param !== "" && +param < 3 ? +param : -1);
  else if (route === "test") testPage();
  else if (route === "library") library();
  else if (route === "words") wordPage();
  else if (route === "me") me();
  else home();
  labelStars();
  window.scrollTo(0, 0);
  document.title =
    (route === "home"
      ? "영어 학습 홈"
      : root.querySelector("h1")?.textContent || "학습") + " · Hyejun English";
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button,a");
  if (!b) return;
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
    case "next":
    case "prev":
      silence();
      slide = (slide + (a === "next" ? 1 : 6)) % 7;
      $("#banner").innerHTML = hero();
      controls();
      break;
    case "star":
      mark("saved", id, !has("saved", id));
      save();
      b.classList.toggle("kept", has("saved", id));
      labelStars();
      toast(has("saved", id) ? "단어를 저장했어요." : "저장 목록에서 뺐어요.");
      if (route === "words" && mode === "saved") listWords();
      break;
    case "translate": {
      let show = b.textContent === "해석 보기";
      root.querySelectorAll(".ko").forEach((k) => (k.hidden = !show));
      b.textContent = show ? "해석 숨기기" : "해석 보기";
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
      let arr = shuffle(chosen());
      if (!arr.length) return toast("먼저 학습할 단어를 선택해 주세요.");
      if (a === "cards") {
        card = { arr, idx: 0, flip: false };
        drawCard();
      } else
        begin(
          "words",
          arr.slice(0, 10).map((w) => [
            w.en + "의 뜻은?",
            w.ko,
            ...shuffle(words.filter((v) => v.g === w.g && w.ko !== v.ko))
              .slice(0, 2)
              .map((v) => v.ko),
            w.id,
          ]),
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
        "<p>진도, 오답, 레벨과 저장한 단어는 이 브라우저에만 보관돼요. 다른 기기와 동기화되지 않으며 사이트 데이터를 지우면 기록이 사라져요.</p><p>영어 음성은 기기나 브라우저의 음성 서비스를 사용해요. 일부 음성은 인터넷이 필요합니다. 연습장에 개인정보를 쓰지 마세요.</p>",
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
  if (route === "words" && $("#wordlist")) listWords();
  if (route === "me") me();
});
window.addEventListener("hashchange", render);
render();
if ("serviceWorker" in navigator)
  navigator.serviceWorker
    .register("./sw.js")
    .catch(() => toast("오프라인 저장을 사용할 수 없어요."));
