"use strict";
/* 홈, 첫 선택, 오늘 훈련, 커리큘럼, 내 기록, 부모님 리포트 */
const route = { name: "home", param: "", query: new URLSearchParams() };
// 탭 제목은 화면의 큰 제목을 따라간다
function setTitle() {
  const h = $("h1", root)?.cloneNode(true);
  h && $$("br", h).forEach((b) => b.replaceWith(" "));
  document.title = (route.name === "home" ? "" : (h?.textContent.trim() || "훈련") + " | ") + "Goal-to-Goal 축구로 배우는 무료 영어";
}
const view = (html, cls = "") => {
  document.documentElement.dataset.view = cls || "app";
  root.className = cls;
  root.innerHTML = html;
  setTitle();
  $$(".chips .on").forEach((x) => (x.parentNode.scrollLeft = x.offsetLeft - x.parentNode.offsetLeft - (x.parentNode.clientWidth - x.offsetWidth) / 2));
};
const wait = (cls = "") => view(`<div class="wrap narrow"><div class="loading">${track(0.5, "roll", "불러오는 중")}</div></div>`, cls);
const offline = (again) => view(`<div class="wrap narrow">${empty("watch", "훈련을 불러오지 못했어요", "인터넷에 연결한 뒤 다시 눌러 주세요.", btn(again, "다시 불러오기", "l"))}</div>`);

/* ---------- 홈 ---------- */
const GROW = [
  ["k", "유치부", "Kick the ball!", "공을 차요!", "소리를 듣고 그림을 찾고 몸으로 움직여요"],
  ["e", "초등부", "Can I join your team?", "너희 팀에 들어가도 돼?", "묻고 답하는 짧은 문장을 소리 내어 말해요"],
  ["m", "중등부", "I have never missed a training session.", "저는 훈련에 빠진 적이 한 번도 없어요.", "문장 구조를 익히고 짧은 글을 읽어요"],
  ["h", "고등부", "What matters is how quickly the team reacts after losing the ball.", "중요한 건 공을 뺏긴 뒤 팀이 얼마나 빨리 반응하느냐예요.", "수능 유형 지문을 읽고 근거를 찾아 풀어요"],
  ["u", "대학부", "I am writing to apply for the performance analyst position.", "전력 분석관 자리에 지원하려고 메일을 드려요.", "토익과 업무 영어로 다음 진로까지 준비해요"],
];
// 홈 사진. 어두운 화면에서는 야간 경기로 바뀐다
const heroArt = () => {
  const n = document.documentElement.dataset.theme === "dark" ? "-night" : "";
  return `<picture><source media="(max-width: 767px)" srcset="./assets/3d/hero-m${n}.webp"><img src="./assets/3d/hero${n}.webp" width="2400" height="1350" alt="골대 앞에 유치부부터 대학부까지 다섯 선수가 나란히 서 있어요" fetchpriority="high"></picture>`;
};
new MutationObserver(() => $(".hero picture") && ($(".hero picture").outerHTML = heroArt())).observe(document.documentElement, { attributeFilter: ["data-theme"] });
function heroBox() {
  const me = db.me;
  if (!me)
    return `<h1>축구는 그대로,<br>영어는 하루 10분</h1><p>유치부부터 대학까지, 축구로 배우는<br>무료 영어 훈련이에요</p><div class="hero-b">${go("start", "내 커리큘럼 만들기", "btn xl")}${btn("toTry", "한 문제 풀어 보기", "ghost xl")}</div>`;
  const r = run(), { w, d, half } = posInfo(Math.min(r.pos, TOTAL - 1)), did = halvesOn() >= target();
  return `<h1>${did ? `오늘 훈련 끝,<br>내일 또 만나요` : `${me.num}번 선수,<br>오늘도 하루 ${me.min}분`}</h1><p>${me.stage === "K" ? "" : GOALS[me.goal].n + " · "}${stageName(me.stage)}<br>${seasonDone() ? "한 시즌 훈련을 모두 마쳤어요" : `${w + 1}주차 ${DAYNAME[d]} ${half ? "후반" : "전반"} 차례예요`}</p><div class="hero-b">${go("today", did ? "오늘 기록 보기" : "오늘 훈련 시작하기", "btn xl")}${go("plan", "커리큘럼 보기", "btn ghost xl")}</div>`;
}
const flowCards = [
  ["전반 5분", "오늘의 단어 4개", "축구 문장으로 익히고 바로 꺼내 써요", `<div class="mini"><strong lang="en">press</strong><span>압박하다</span><p lang="en">We <mark>press</mark> as a team.</p></div>`],
  ["하프타임", "나눠서 해도 돼요", "버스에서 전반, 숙소에서 후반을 뛰어도 이어져요", `<div class="mini ht">${I("clock", 28)}<span>전반 5:00</span><em>멈춘 곳부터 이어 가요</em></div>`],
  ["후반 5분", "목표에 맞춘 실전", "수능 지문, 토익 문장, 현지 대화가 목표에 따라 나와요", `<div class="mini q"><p lang="en">We <i class="hole"></i> together for three years.</p><ul lang="en"><li>train</li><li class="on">have trained</li></ul></div>`],
  ["풀타임", "틀린 건 추가 시간에", "한 번 더 맞히고 끝내요. 며칠 뒤 다시 물어봐요", `<div class="mini st"><dl><div><dt>맞힌 문제</dt><dd>14<small>/16</small></dd></div><div><dt>걸린 시간</dt><dd>10<small>분</small></dd></div></dl></div>`],
];
const appBar = () => `<div class="inapp"><p><b>브라우저에서 열어 주세요</b><span>소리가 잘 나고 기록도 계속 남아요</span></p>${btn("openOut", "열기", "s")}</div>`;
function home() {
  const c = calls[0];
  view(
    `${inApp ? appBar() : ""}<section class="hero" data-hero>${heroArt()}<div class="hero-t">${heroBox()}</div></section>
<section class="sec wrap"><h2>어떤 목표로 뛰고 있나요?</h2><p class="lead">하나를 고르면 내 단계에 맞는 커리큘럼이 나와요</p><div class="goals">${Object.entries(GOALS).map(([k, g]) => go("start/" + k, `<b>${g.t}</b><span>${g.d}</span>${art(g.ico, "", 160)}`, "goal")).join("")}</div></section>
<section class="sec tint"><div class="wrap"><h2>하루 훈련은 한 경기처럼<br>전반과 후반으로 나눠요</h2><div class="flow">${track(0, "big", "하루 훈련 흐름")}<ol class="flow-l" tabindex="0" aria-label="하루 훈련 순서">${flowCards.map(([a, b, d, m]) => `<li><small>${a}</small><b>${b}</b><span>${d}</span>${m}</li>`).join("")}</ol></div></div></section>
<section class="sec wrap try" id="try"><div><h2>“Man on!”이 들리면<br>어떻게 해야 할까요?</h2><p class="lead">${c.s}</p><div class="try-q"><button type="button" class="btn weak l" data-say="${attr(c.en)}" data-uk="1">${I("volume-2", 20)}콜 들어 보기</button><div class="opts">${[c.x[0], c.y, c.x[1]].map((o, i) => `<button type="button" class="opt" data-act="tryCall" data-id="${i}"><span class="no">${i + 1}</span><span>${o}</span></button>`).join("")}</div><div class="try-a" aria-live="polite"></div></div></div><div class="try-p">${pitchSVG(c)}<p class="legend"><span class="k-me">나</span><span class="k-m">우리 팀</span><span class="k-o">상대</span></p></div></section>
<section class="sec tint"><div class="wrap ages"><h2>같은 축구, 단계마다<br>자라는 영어</h2><div class="grow-b" aria-live="polite"></div><div class="grow-r" role="tablist" aria-label="단계">${GROW.map(([k, n], i) => `<button type="button" role="tab" class="gr-${k}" data-act="grow" data-id="${i}"><img src="./assets/3d/stage-${k}.webp" alt="" loading="lazy" decoding="async"><span>${n}</span></button>`).join("")}</div></div></section>
<section class="sec wrap parent"><div><h2>부모님은 일주일에<br>한 장만 보면 돼요</h2><p class="lead">얼마나 훈련했고 무엇을 배웠는지,<br>저녁에 물어볼 질문까지 정리해 드려요</p><ul class="facts"><li><b>모두 무료예요</b><span>결제도, 회원가입도 없어요</span></li><li><b>기록은 이 기기에만 남아요</b><span>이름이나 연락처를 묻지 않아요</span></li><li><b>인터넷이 끊겨도 이어져요</b><span>원정 버스에서도 훈련할 수 있어요</span></li></ul></div><div class="rep-card" aria-label="주간 리포트 예시"><p class="rep-l">주간 리포트 예시</p><b class="rep-t">이번 주에 52분 훈련했어요</b><div class="bars">${[10, 10, 0, 12, 10, 10, 0].map((m, i) => `<i style="--h:${m / 12}"${i === 5 ? ' class="on"' : ""}><span>${"월화수목금토일"[i]}</span></i>`).join("")}</div><p class="rep-q">${I("message-circle", 20)}<span>오늘 저녁에 물어보세요<b>“압박하다”를 영어로 뭐라고 해?</b></span></p></div></section>
<section class="sec wrap"><h2>필요한 영어가<br>한곳에 다 있어요</h2><div class="list two-col">${row("course", "lesson", "단계별 수업", `유치원부터 수능까지 ${units.filter((u) => u.c !== 3).length}강`)}${row("words", "cards", "단어장", `교육과정 3,000개와 축구 용어 135개`)}${row("grammar", "exam", "문법", `기초부터 수능 어법까지 ${grammar.length}단원`)}${row("exam/random", "ball", "랜덤문제", "매일 바뀌는 문제를 원하는 만큼")}${row("exam", "mock", "시험", `수능 모의고사와 유형별 문제 ${exam.length}개`)}${row("toeic", "watch", "토익 훈련", "파트 2부터 7까지 20세트")}${row("football", "talk", "현지 회화", `훈련장과 영국 생활 ${unitsFoot().length + talks.length}강`)}${row("calls", "whistle", "경기장 콜", `듣고 바로 움직이는 콜 ${calls.length}개`)}${row("news", "news", "축구 기사", `경기 결과부터 이적 소식까지 ${news.length}편`)}${row("library", "library", "PDF 교재", "인쇄해서 쓰는 교재 15권")}</div></section>
<section class="wrap"><div class="last"><div><h2>${db.me ? "오늘 훈련도<br>한 경기처럼" : "목표만 고르면<br>바로 시작해요"}</h2>${db.me ? go("today", "오늘 훈련 보기", "btn white xl") : go("start", "내 커리큘럼 만들기", "btn white xl")}</div><img src="./assets/3d/duo.webp" width="454" height="541" alt="" loading="lazy" decoding="async"></div></section>`,
    "home",
  );
  act.grow($("[data-act=grow]"), "2");
  const list = $(".flow-l"), t = $(".flow .track");
  const sync = () => {
    const max = list.scrollWidth - list.clientWidth;
    if (max > 8) setTrack(t, clampN(list.scrollLeft / max, 0, 1));
  };
  list.addEventListener("scroll", sync, { passive: true });
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) {
        if (list.scrollWidth - list.clientWidth <= 8) {
          $(".flow").classList.add("run");
          setTrack(t, 1);
        }
        io.disconnect();
      }
    }, { threshold: 0.45 });
    io.observe($(".flow"));
  }
}
Object.assign(act, {
  toTry: () => $("#try").scrollIntoView({ behavior: calm() ? "auto" : "smooth" }),
  tryCall(b, id) {
    const c = calls[0], box = $("#try"), ok = +id === 1;
    $$(".opt", box).forEach((o, i) => {
      o.disabled = true;
      o.classList.add(i === 1 ? "right" : i === +id ? "wrong" : "dim");
    });
    playPitch($(".pitch", box), c);
    speakText(c.en, { uk: true });
    $(".try-a", box).innerHTML = `<p><b>${ok ? "맞아요" : "정답은 2번이에요"}</b>${c.why}</p>${db.me ? go("calls", "콜 더 풀어 보기", "btn l") : go("start", "내 커리큘럼 만들기", "btn l")}`;
  },
  grow(b, id) {
    const [, n, s, k, d] = GROW[+id];
    $$("[data-act=grow]").forEach((x, i) => x.setAttribute("aria-selected", i === +id));
    $(".grow-b").innerHTML = `<div class="grow-s"><p lang="en">${s}</p><p>${k}</p>${sayBtn(s, { s: 20 })}</div><p class="grow-d">${d}</p>`;
  },
});

/* ---------- 첫 선택 ---------- */
let ob = null;
const OB = ["stage", "goal", "min", "num"];
// 유치부는 모두 같은 놀이로 시작하니 목표를 묻지 않는다. 홈에서 목표를 눌러 들어왔을 때(kept)도 건너뛴다
const obSteps = () => OB.filter((k) => k !== "goal" || (ob.stage !== "K" && !ob.kept));
const MINS = { 5: ["5분", "하루에 전반이나 후반만 뛰어요", 16], 10: ["10분", "전반과 후반을 모두 뛰어요", 8], 20: ["20분", "하루에 두 경기를 뛰어요", 4] };
// #start/new는 새 선수를 더한다. 마지막 단계를 마칠 때까지 아무것도 저장하지 않는다
function start(sub) {
  const add = sub === "new" && !!db.me, team = roster();
  if (add && team.length >= MAX_PLAYERS) return swap("me");
  if (!ob || !!ob.add !== add) ob = add ? { i: 0, add, num: [10, 7, 9, 11].find((n) => !team.some((p) => p.num === n)) } : { i: 0, goal: db.me?.goal, stage: db.me?.stage, min: db.me?.min, num: db.me?.num || 10 };
  if (GOALS[sub]) Object.assign(ob, { goal: sub, kept: true, i: 0 }), history.replaceState(null, "", "#start");
  drawStart();
}
const pickRow = (k, on, ico, t, d, a = "ob") => `<button type="button" class="pickrow${on ? " on" : ""}" data-act="${a}" data-id="${k}">${ico}<span class="row-t"><b>${t}</b>${d ? `<small>${d}</small>` : ""}</span>${I("check", 22)}</button>`;
// 대학·성인 단계는 축구 진로와 토익이 중심이다. 현역 선수는 유럽 진출을 고르도록 안내한다
const stageLine = (k) => (k === "U" && ob.kept && ob.goal === "euro" ? "현역 선수를 위한 현지 회화와 경기장 콜 중심이에요" : STAGES[k].d);
const goalLine = (k) => (ob.stage !== "U" ? GOALS[k].d : { exam: "토익과 업무 영어를 구단 사무국 이야기로 익혀요", euro: "현역 선수라면 이 목표가 잘 맞아요", all: "토익 영어와 현지 영어를 하루씩 번갈아 훈련해요" }[k]);
function drawStart() {
  const steps = obSteps(), k = steps[ob.i];
  const Q = {
    goal: ["어떤 목표로<br>뛰고 있나요?", "나중에 언제든 바꿀 수 있어요", () => Object.entries(GOALS).map(([id, g]) => pickRow(id, ob.goal === id, art(g.ico, "", 56), g.t, goalLine(id))).join("")],
    stage: [ob.add ? "새 선수는<br>어느 단계인가요?" : "지금 어느 단계인가요?", (ob.kept ? `‘${GOALS[ob.goal].n}’ 목표로 시작해요.<br>` : "") + "영어가 처음이라면 한 단계 낮게 골라도 좋아요", () => STAGE_KEYS.map((id) => pickRow(id, ob.stage === id, `<span class="face"><img src="./assets/3d/stage-${STAGES[id].img}.webp" alt=""></span>`, STAGES[id].n, stageLine(id))).join("")],
    min: ["하루에 얼마나<br>훈련할까요?", "훈련이 많은 날에는 반만 해도 이어져요", () => Object.entries(MINS).map(([id, m]) => pickRow(id, ob.min === +id, `<span class="mins">${id}<small>분</small></span>`, m[1], `주 5일이면 ${m[2]}주 만에 한 시즌을 마쳐요`)).join("")],
    num: ["등번호를 골라요", "내 이름 대신 쓰는 번호예요", () => `<div class="numpick"><div class="bigshirt">${shirt(ob.num)}</div><div class="stepper"><button type="button" data-act="numStep" data-id="-1" aria-label="번호 내리기">−</button><input id="num" inputmode="numeric" maxlength="2" value="${ob.num}" aria-label="등번호"><button type="button" data-act="numStep" data-id="1" aria-label="번호 올리기">+</button></div></div>`],
  }[k];
  view(`<div class="wrap narrow ob"><div class="ob-top"><button type="button" class="back" data-act="obBack" aria-label="뒤로">${I("chevron-left", 24)}</button>${track((ob.i + 0.5) / steps.length, "", "선택 진행")}</div><h1>${Q[0]}</h1><p class="lead">${Q[1]}</p><div class="picks">${Q[2]()}</div>${k === "num" ? `<div class="dock">${btn("obDone", "커리큘럼 만들기", "xl block")}</div>` : ""}</div>`, "bare");
  $("#num")?.addEventListener("input", (e) => {
    const v = e.target.value.replace(/\D/g, "").slice(0, 2);
    e.target.value = v;
    setNum(+v || 0, false);
  });
}
function setNum(n, write = true) {
  ob.num = clampN(n, 0, 99);
  $(".bigshirt").innerHTML = shirt(ob.num || "?");
  if (write) $("#num").value = ob.num;
}
Object.assign(act, {
  ob(b, id) {
    const k = obSteps()[ob.i];
    ob[k] = k === "min" ? +id : id;
    $$(".pickrow").forEach((r) => r.classList.toggle("on", r === b));
    setTimeout(() => {
      if (route.name !== "start" || !ob || obSteps()[ob.i] !== k) return; // 두 번 눌러도 한 단계만 넘어간다
      ob.i++;
      drawStart();
      window.scrollTo(0, 0);
      root.focus({ preventScroll: true });
    }, 220);
  },
  obBack() {
    if (ob.i > 0) {
      ob.i--;
      drawStart();
      root.focus({ preventScroll: true });
    } else {
      ob = null;
      history.length > 1 ? history.back() : (location.hash = "home");
    }
  },
  numStep(b, id) {
    let n = ob.num + +id;
    setNum(n > 99 ? 1 : n < 1 ? 99 : n);
  },
  async obDone() {
    if (!ob.num) ob.num = 10;
    const now = ob, { add, stage, num } = ob;
    if (roster().some((p) => (add || p.id !== pidOf(db)) && p.num === num && stageName(p.stage) === stageName(stage))) return toast("이미 있는 선수예요. 번호를 바꿔 주세요");
    const me = { goal: ob.goal || "all", stage, min: ob.min || 10, num, start: (!add && db.me?.start) || dateKey() };
    view(`<div class="wrap narrow making"><h1>${me.num}번 선수에게 맞는<br>훈련을 짜고 있어요</h1>${track(0, "big", "커리큘럼 만드는 중")}</div>`, "bare");
    const t = $(".making .track");
    requestAnimationFrame(() => requestAnimationFrame(() => setTrack(t, 0.96)));
    try {
      await Promise.all([need(...dataFor(me)), new Promise((ok) => setTimeout(ok, calm() ? 200 : 1500))]);
    } catch {
      return offline("obDone");
    }
    if (route.name !== "start" || ob !== now) return;
    if (add) {
      if (switchTo(newId(), { ...blank(), me })) return reopen("plan/new");
      drawStart();
      toast("선수를 추가하지 못했어요. 저장 공간을 확인해 주세요");
      return follow();
    }
    db.me = me;
    db.sess = db.sess?.id === planId(me) ? db.sess : null;
    ob = null;
    save();
    shell();
    swap("plan/new");
  },
});

/* ---------- 오늘 훈련 ---------- */
async function today() {
  if (!db.me)
    return view(`<div class="wrap narrow">${head("오늘 훈련")}${empty("watch", "커리큘럼을 만들면 오늘 훈련이 나와요", "몇 가지만 고르면 하루 10분짜리 훈련을 준비해 드려요.", go("start", "내 커리큘럼 만들기", "btn l"))}</div>`);
  if (!dataFor().every((x) => window.LEVELS[x])) {
    wait();
    try {
      await need(...dataFor());
    } catch {
      return offline("again");
    }
    if (route.name !== "today") return;
  }
  const me = db.me, r = run(), kid = me.stage === "K", did = halvesOn(), goal = target(), done = did >= goal;
  if (seasonDone()) return plan("");
  const { n, half, w, d } = posInfo(r.pos), day = dayPlan(n), s2 = secondTitle(day.second), mw = nextMatch();
  const resume = db.sess?.id === planId() && db.sess.pos === r.pos && db.sess.i > 0;
  const due = kid ? 0 : dueKeys().length;
  const line = (h, ico, t, sub) => {
    const ok = half > h;
    return `<li class="${ok ? "ok" : half === h ? "now" : ""}">${art(ico, "", 48)}<span class="row-t"><small>${kid ? (h ? "몸으로 놀기" : "그림 단어") : h ? "후반" : "전반"}</small><b>${t}</b><small${/[가-힣]/.test(sub) ? "" : ' lang="en"'}>${sub}</small></span>${ok ? `<span class="okmark">${I("check", 18)}</span>` : "<em>5분</em>"}</li>`;
  };
  const cta = resume ? "이어서 하기" : half ? (kid ? "몸으로 놀기 시작하기" : "후반 시작하기") : done ? "한 번 더 훈련하기" : "훈련 시작하기";
  view(
    `<div class="wrap duo">${head(done ? "오늘 훈련을<br>모두 마쳤어요" : `${me.num}번 선수,<br>오늘은 ${w + 1}주차 ${DAYNAME[d]}이에요`)}<div class="col">
<section class="card fixture"><div class="fx-h"><b>${day.t}</b><span>${day.week}</span></div>${track(half / 2, "", "오늘 훈련 진행")}<ol>${line(0, kid ? "cards" : "cards", kid ? "그림 단어 2개" : `단어 4개${due ? ` · 복습 ${Math.min(4, due)}개` : ""}`, day.words.map((x) => x.en).join(", "))}${line(1, s2[2], s2[0], s2[1])}</ol>${go("match/" + r.pos, cta, "btn xl block" + (done ? " weak" : ""))}</section>
${mw >= 0 ? `<a class="card rowcard" href="#weekend/${mw}">${art("medal", "", 56)}<span class="row-t"><b>${mw + 1}주차 주말 경기</b><small>${weekendSize()}문제로 이번 주를 정리해요</small></span>${chev}</a>` : ""}
<section class="card"><div class="card-h"><h2>${w + 1}주차 ${day.week}</h2>${go("plan", "전체 보기", "more")}</div><div class="days">${[0, 1, 2, 3, 4].map((i) => dayRow(w * DAYS + i, r)).join("")}</div></section></div>
<aside class="col">${weekCard()}<section class="card pad0"><h2 class="pad">더 뛰고 싶은 날</h2>${kid ? row("play", "listen", "그림 듣기 놀이", "소리를 듣고 그림을 찾아요") : row("exam/random", "ball", "랜덤문제", "매일 바뀌는 문제를 원하는 만큼 풀어요") + row("calls", "whistle", "경기장 콜", "듣고 8초 안에 골라요")}${due ? row("review", "cards", "단어 복습", `다시 볼 때가 된 단어 ${due}개`) : ""}${db.errors.length ? rowBtn("review", "", "mock", "다시 볼 문제", `수업에서 헷갈린 문제 ${db.errors.length}개`) : ""}${kid ? row("stage/0", "lesson", "유치원 수업", "짧은 문장을 듣고 따라 해요") : me.goal === "euro" ? row("football", "talk", "현지 회화", "훈련장과 영국 생활 대화를 골라 들어요") : row(me.stage === "U" ? "toeic" : "exam", "exam", me.stage === "U" ? "토익 훈련" : "시험", "시간이 날 때 한 세트씩 풀어요")}${row("report", "report", repName(), "이번 주 기록을 한 장으로 정리했어요")}</section></aside></div>`,
  );
}
function dayRow(n, r) {
  const day = dayPlan(n), a = r.done[n * 2], b = r.done[n * 2 + 1], cur = Math.floor(r.pos / 2) === n, open = n * 2 <= r.pos;
  const s = secondTitle(day.second);
  const body = `<span class="d-n">${a && b ? I("check", 16) : (n % DAYS) + 1}</span><span class="row-t"><b>${day.t}</b><small>${s[0]} · ${/[가-힣]/.test(s[1]) ? s[1] : `<i lang="en">${s[1]}</i>`}</small></span>`;
  return open ? go("match/" + (cur ? r.pos : n * 2), body + (cur ? "<em>지금</em>" : chev), `d ${a && b ? "ok" : ""} ${cur ? "cur" : ""}`) : `<div class="d off">${body}</div>`;
}
const weekDates = (off = 0) => {
  const d = new Date();
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + off * 7);
  return Array.from({ length: 7 }, () => {
    const k = dateKey(d), n = d.getDate();
    d.setDate(d.getDate() + 1);
    return [k, n];
  });
};
function weekCard() {
  const s = streak(), W = weekDates();
  return `<section class="card"><div class="card-h"><h2>${s ? `${s}일 연속 훈련 중` : "이번 주 훈련"}</h2></div><div class="week">${W.map(([k, n], i) => `<div class="${db.dates.includes(k) ? "on" : ""}${k === dateKey() ? " now" : ""}"><span>${"월화수목금토일"[i]}</span><b>${db.dates.includes(k) ? I("check", 16) : n}</b></div>`).join("")}</div></section>`;
}
act.again = () => render();

/* ---------- 커리큘럼 ---------- */
async function plan(sub) {
  if (!db.me) return start("");
  if (!dataFor().every((x) => window.LEVELS[x])) {
    wait();
    try {
      await need(...dataFor());
    } catch {
      return offline("again");
    }
    if (route.name !== "plan" && route.name !== "today") return;
  }
  const me = db.me, r = run(), g = GOALS[me.goal], st = STAGES[me.stage], kid = me.stage === "K", fresh = sub === "new", at = Math.floor(r.pos / 10), end = seasonDone();
  const mix = {
    exam: me.stage === "U" ? ["업무 영어 단어 160개", "이메일과 회의 문장 20개", "토익 파트 2~7 실전 20세트"] : [`${stageName(me.stage)} 단어 160개`, "문법으로 문장 만들기 20회", `${me.stage === "H" ? "수능" : me.stage === "M" ? "내신·수능" : "읽기·듣기"} 실전 20회`],
    euro: ["축구 용어와 생활 단어 160개", "훈련장·라커룸·생활 회화 20회", "경기장 콜, 기사, 인터뷰 20회"],
    all: ["교과 단어와 축구 용어 160개", "문장 훈련과 현지 회화 20회", `${me.stage === "H" ? "독해·듣기" : me.stage === "U" ? "토익" : "읽기·듣기"} 실전 10회`, "경기장 콜, 기사, 인터뷰 10회"],
  }[me.goal];
  const items = kid ? ["그림 단어 80개", "몸으로 하는 영어 40가지", "부모님과 나누는 말 40가지"] : mix;
  const weeksLeft = Math.ceil((TOTAL - r.pos) / (target() * 5)), fin = new Date(Date.now() + weeksLeft * 7 * 864e5);
  const nextStage = STAGE_KEYS[STAGE_KEYS.indexOf(me.stage) + 1];
  view(
    `<div class="wrap narrow">${end ? `<div class="mid-card">${art("all", "", 160)}<h1>${stageName(me.stage)} 시즌을 완주했어요</h1><p>${nextStage ? `다음 시즌은 ${STAGES[nextStage].n} 단계를 추천해요` : "다른 목표로 한 시즌 더 뛸 수 있어요"}</p>${btn("season", nextStage ? "다음 시즌 시작하기" : "다른 목표 고르기", "xl", nextStage || "")}</div>` : head(fresh ? `${me.num}번 선수의<br>${MINS[me.min][2]}주 커리큘럼이에요` : "내 커리큘럼", fresh ? `주 5일, 하루 ${me.min}분이면 ${fin.getMonth() + 1}월 ${fin.getDate()}일쯤 완주해요${{ 5: "<br>한 주차를 2주에 나눠 뛰어요", 20: "<br>일주일에 두 주차씩 뛰어요" }[me.min] || ""}` : "")}
<section class="card sum"><div class="sum-h">${art(g.ico, "", 72)}<div><b>${kid ? "소리와 놀이로 시작하기" : g.t}</b><span>${st.n} · 하루 ${me.min}분</span></div></div><ul class="ticks">${items.map((t) => `<li>${I("check", 18)}${t}</li>`).join("")}</ul>${fresh ? "" : go("start", kid ? "단계나 시간 바꾸기" : "목표나 단계 바꾸기", "btn gray l block")}</section>
<section class="weeks"><div class="w-goal">${goalMark()}<span>킥오프</span></div>${window.LEVELS[me.stage].weeks
      .map((wk, w) => {
        const done = clampN(r.pos - w * 10, 0, 10), cur = w === at && !end, m = r.wk[w];
        return `<details class="wk ${done === 10 ? "ok" : cur ? "cur" : ""}"${cur && !fresh ? " open" : ""}><summary><span class="w-dot">${cur ? BALL : done === 10 ? I("check", 16) : w + 1}</span><span class="row-t"><b>${wk.t}</b><small>${w + 1}주차${done && done < 10 ? ` · 5일(10하프) 중 ${done}하프 완료` : done === 10 ? " · 완주" : ""}${m ? ` · 주말 경기 ${m[0]} : ${m[1]}` : ""}</small></span>${I("chevron-down", 20)}</summary><div class="days">${[0, 1, 2, 3, 4].map((i) => dayRow(w * DAYS + i, r)).join("")}${done === 10 ? go("weekend/" + w, `<span class="d-n">${I("flag", 15)}</span><span class="row-t"><b>주말 경기</b><small>${m ? `최고 기록 ${m[0]} : ${m[1]}` : `${weekendSize()}문제로 이번 주를 정리해요`}</small></span>${chev}`, "d") : `<div class="d off"><span class="d-n">${I("flag", 15)}</span><span class="row-t"><b>주말 경기</b><small>5일 훈련을 마치면 열려요</small></span></div>`}</div></details>`;
      })
      .join("")}<div class="w-goal end">${goalMark(true)}<span>골</span></div></section>
${kid || end ? "" : `<p class="alt">${fresh ? "단계가 맞는지 궁금하다면" : "단계가 너무 쉽거나 어렵다면"} ${go("test", "레벨 테스트로 확인하기", "link")}</p>`}${end ? "" : `<div class="dock">${go("match/" + r.pos, r.pos ? "이어서 훈련하기" : "첫 훈련 시작하기", "btn xl block")}</div>`}</div>`,
    end ? "" : "docked",
  );
}
act.season = (b, id) => {
  // 다음 단계로 올라가면 시간부터, 목표를 바꾸거나 유치부를 마쳤으면 목표부터 고른다
  const { goal, stage, min, num } = db.me;
  ob = { i: id && stage !== "K" ? 2 : 1, goal, stage: id || stage, min, num };
  location.hash = "start";
};

/* ---------- 내 기록 ---------- */
const minutesOn = (k) => Math.round((db.log[k]?.s || 0) / 60);
const barChart = (W, label) => {
  const m = W.map(([k]) => minutesOn(k)), max = Math.max(10, ...m);
  return `<div class="bars" role="img" aria-label="${label} ${m.map((v, i) => "월화수목금토일"[i] + " " + v + "분").join(", ")}">${m.map((v, i) => `<i style="--h:${v / max}" class="${W[i][0] === dateKey() ? "on" : ""}">${v ? `<b>${v}</b>` : ""}<span>${"월화수목금토일"[i]}</span></i>`).join("")}</div>`;
};
const sumWeek = (W) => W.reduce((o, [k]) => {
  const L = db.log[k];
  if (L) {
    (o.s += L.s), (o.q += L.q), (o.ok += L.ok), (o.h += L.h);
    for (const a in L.a) (o.a[a] ??= [0, 0]), (o.a[a][0] += L.a[a][0]), (o.a[a][1] += L.a[a][1]);
  }
  return o;
}, { s: 0, q: 0, ok: 0, h: 0, a: {} });
// 익힌 단어 수. 훈련과 단어장에서 모두 만난 영단어는 한 번만 센다
const sameWord = (en) => en.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const learnedCount = () => new Set([...db.known.map((i) => words[i]?.en), ...Object.keys(db.srs).map((k) => lookup(k)?.en || k)].filter(Boolean).map(sameWord)).size;
const THEMES = [["auto", "기기 설정"], ["light", "밝게"], ["dark", "어둡게"]];
const themePick = () => {
  try {
    return localStorage.getItem("g2g.theme") || "auto";
  } catch {
    return "auto";
  }
};
function me() {
  const m = db.me, W = weekDates(), S = sumWeek(W), g = m && GOALS[m.goal], many = roster().length > 1;
  // 훈련 단어의 철자는 단계별 자료에 있다. 아직 안 불러온 단계가 있으면 받은 뒤에 센다
  const more = [...new Set(Object.keys(db.srs).map((k) => k.split(".")[0]))].filter((L) => STAGES[L] && !window.LEVELS[L]);
  view(
    `<div class="wrap duo">${head("내 기록")}<div class="col">
<section class="card"><div class="profile">${m ? `<div class="bigshirt">${shirt(m.num)}</div><div><b>${m.num}번 선수</b><span>${m.stage === "K" ? "" : g.n + " · "}${STAGES[m.stage].n}<br>하루 ${m.min}분</span></div>` : `${art("watch", "", 72)}<div><b>아직 커리큘럼이 없어요</b><span>목표를 고르면 기록이 쌓여요</span></div>${go("start", "만들기", "btn s")}`}</div>${m || many ? `<div class="two">${m ? go("start", "커리큘럼 바꾸기", "btn gray m") : ""}${btn("players", "선수 바꾸기", "gray m")}</div>` : ""}</section>
<section class="card"><div class="card-h"><h2>이번 주 ${Math.round(S.s / 60)}분</h2>${go("report", repName(), "more")}</div>${barChart(W, "이번 주 훈련 시간")}<dl class="stats"><div><dt>연속 훈련</dt><dd>${streak()}<small>일</small></dd></div><div><dt>정답률</dt><dd>${S.q ? `${Math.round((S.ok / S.q) * 100)}<small>%</small>` : "–"}</dd></div><div><dt>익힌 단어</dt><dd><span id="learned">${more.length ? "–" : num(learnedCount())}</span><small>개</small></dd></div></dl></section>
${bookCard()}</div>
<aside class="col"><section class="card pad0"><h2 class="pad">다시 보기</h2>${row("review", "cards", "단어 복습", dueKeys().length ? `다시 볼 때가 된 단어 ${dueKeys().length}개` : "오늘 복습할 단어가 없어요")}${`<button type="button" class="row" data-act="review"><span class="row-i">${art("lesson", "", 40)}</span><span class="row-t"><b>수업 오답</b><small>${db.errors.length ? `헷갈린 문제 ${db.errors.length}개` : "모두 해결했어요"}</small></span><span class="row-e">${chev}</span></button>`}${`<button type="button" class="row" data-act="retry"><span class="row-i">${art("exam", "", 40)}</span><span class="row-t"><b>시험 오답</b><small>${db.retry.length ? `다시 풀 문제 ${db.retry.length}개` : "모두 해결했어요"}</small></span><span class="row-e">${chev}</span></button>`}${row("words?status=saved", "medal", "저장한 단어", db.saved.length ? `${num(db.saved.length)}개를 모았어요` : "단어장에서 책갈피를 눌러 모아요")}${row("test", "watch", "레벨 테스트", db.level != null ? `최근 결과는 ${school[db.level]} 단계예요` : "21문제로 시작할 단계를 찾아요")}</section>
<section class="card"><h2>화면 밝기</h2><p>밤에는 어두운 화면이 눈에 편해요</p><div class="seg fill" role="group" aria-label="화면 밝기">${THEMES.map(([k, t]) => `<button type="button" data-act="theme" data-id="${k}" aria-pressed="${k === themePick()}">${t}</button>`).join("")}</div></section>
<section class="card pad0"><h2 class="pad">기록 옮기기</h2><p class="pad fine">${many ? "지금 뛰는 선수의 기록만 내려받고 불러와요. 휴대폰을 바꾸기 전에 선수마다 내려받아 두세요." : "기록은 이 기기에만 저장돼요. 휴대폰을 바꾸기 전에 파일로 내려받아 두세요."}</p><button type="button" class="row" data-act="export"><span class="row-t"><b>기록 내려받기</b></span><span class="row-e">${I("download", 20)}</span></button><button type="button" class="row" data-act="import"><span class="row-t"><b>기록 불러오기</b></span><span class="row-e">${I("upload", 20)}</span></button><button type="button" class="row" data-act="wipe"><span class="row-t"><b>기록 모두 지우기</b></span><span class="row-e">${chev}</span></button></section></aside></div>`,
  );
  if (!more.length) return;
  const fill = () => $("#learned") && ($("#learned").textContent = num(learnedCount()));
  need(...more).then(fill, fill);
}
const playerName = (p) => (p.num ? `${p.num}번 · ${stageName(p.stage)}` : "새 선수");
Object.assign(act, {
  players() {
    const at = pidOf(db), team = roster(), full = db.me && team.length >= MAX_PLAYERS;
    sheet(
      "지금 뛸 선수를 골라요",
      `<p>선수마다 커리큘럼과 기록이 따로 쌓여요.<br>${full ? `${MAX_PLAYERS}명이 모두 찼어요. 자리를 비우려면 그만둔 선수로 바꾼 뒤 기록을 모두 지워 주세요.` : `한 기기에서 ${MAX_PLAYERS}명까지 함께 쓸 수 있어요.`}</p><div class="picks">${team.map((p) => pickRow(p.id, p.id === at, shirt(p.num || "?"), playerName(p), p.id === at ? "지금 뛰고 있어요" : "", "player")).join("")}</div><div class="two">${btn("close", "닫기", "gray xl")}${full ? "" : btn("addPlayer", "선수 추가하기", "xl grow" + (team.length > 1 ? " weak" : ""))}</div>`,
    );
  },
  player(b, id) {
    sheetEl.close();
    if (id === pidOf(db)) return;
    if (switchTo(id)) return reopen("today", "self");
    toast("선수를 바꾸지 못했어요. 저장 공간을 확인해 주세요");
    follow();
  },
  addPlayer() {
    sheetEl.close();
    location.hash = "start/new";
  },
  theme(b, id) {
    try {
      id === "auto" ? localStorage.removeItem("g2g.theme") : localStorage.setItem("g2g.theme", id);
    } catch {}
    paintTheme(id === "auto" ? "" : id);
    $$("[data-act=theme]").forEach((e) => e.setAttribute("aria-pressed", e === b));
  },
  export() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: "goal-to-goal", v: 1, db })], { type: "application/json" }));
    a.download = `goal-to-goal-${db.me && roster().length > 1 ? `no${db.me.num}-` : ""}${dateKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast("기록 파일을 내려받았어요");
  },
  import() {
    const f = document.createElement("input");
    f.type = "file";
    f.accept = "application/json,.json";
    f.onchange = async () => {
      try {
        const o = JSON.parse(await f.files[0].text());
        if (o.app !== "goal-to-goal" || typeof o.db !== "object") throw 0;
        const base = blank(), next = {};
        for (const k of new Set([...Object.keys(base), "recent", "rate", "flevel", "lastNews", "news", "attempt", "results", "mock", "checkSizes", "per", "mix", "gk", "gx"])) {
          const v = o.db[k];
          if (v === undefined) continue;
          if (Array.isArray(base[k]) && !Array.isArray(v)) continue;
          next[k] = v;
        }
        overwrite(tidy(Object.assign(base, next)));
        shell();
        render();
        toast("기록을 불러왔어요");
      } catch {
        toast("Goal-to-Goal에서 내려받은 기록 파일을 골라 주세요");
      }
    };
    f.click();
  },
  wipe() {
    const many = roster().length > 1;
    sheet((many ? `${db.me ? db.me.num + "번" : "지금"} 선수의 ` : "") + "기록을 모두 지울까요?", `<p>훈련 기록, 단어, 커리큘럼이 이 기기에서 사라져요. 지우면 되돌릴 수 없어요.${many ? " 다른 선수의 기록은 그대로 남아요." : ""}</p><div class="two">${btn("close", "닫기", "gray xl")}${btn("wipeNow", "모두 지우기", "danger xl grow")}</div>`);
  },
  wipeNow() {
    overwrite(blank());
    sheetEl.close();
    shell();
    roster().length > 1 ? render() : (location.hash = "home");
    toast("기록을 모두 지웠어요");
  },
});

/* ---------- 부모님 리포트(대학·성인은 주간 리포트) ---------- */
const grown = () => db.me?.stage === "U";
const repName = () => (grown() ? "주간 리포트" : "부모님 리포트");
const askName = () => (grown() ? "오늘 스스로 확인해 보세요" : "오늘 저녁에 물어보세요");
const AREA = { word: "단어", sentence: "문장", listen: "듣기", read: "읽기", talk: "회화·콜", toeic: "토익", exam: "수능 문제" };
// 영역별 정답률 제목. 점수가 같거나 모두 90% 이상이면 약한 곳을 짚지 않는다
function areaTitle(areas) {
  const p = areas.map((a) => Math.round(a[1] * 100)), hi = p[0], lo = p.at(-1);
  if (areas.length < 2) return "영역별 정답률";
  if (lo >= 90 || (hi === lo && lo >= 70)) return "모든 영역을<br>고르게 잘하고 있어요";
  if (hi === lo) return "모든 영역을<br>고르게 키워 가고 있어요";
  return `${josa(areas[0][0], "을를")} 가장 잘하고<br>${josa(areas.at(-1)[0], "은는")} 더 연습하면 좋아요`;
}
// 배운 단어로 만드는 질문: [질문, 정답]
function askList(got) {
  if (db.me?.stage === "K") return got.slice(-3).map((w) => [`${w.e} 이거 영어로 뭐야?`, w.en]);
  const pick = got.slice(-6).filter((_, i, a) => i % Math.ceil(a.length / 2) === 0).slice(0, 2);
  const word = (ko) => `“${ko}”${josa(ko, "을를").slice(ko.length)}`;
  return [
    ...pick.map((w) => [`${word(mainKo(w.ko))} 영어로 ${grown() ? "말해 보세요" : "뭐라고 해?"}`, w.en]),
    ...got.slice(-1).map((w) => [`${grown() ? "이 문장을 영어로 말해 보세요." : "이 말을 영어로 해 볼래?"} “${w.k}”`, w.s]),
  ];
}
let repWeek = 0;
async function report() {
  repWeek = Math.min(0, repWeek);
  if (db.me)
    try {
      await need(...dataFor());
    } catch {}
  if (route.name !== "report") return;
  const W = weekDates(repWeek), S = sumWeek(W), min = Math.round(S.s / 60), days = W.filter(([k]) => db.log[k]?.q).length;
  const from = W[0][0].split("-"), to = W[6][0].split("-"), range = `${from[1]}월 ${from[2]}일 ~ ${to[1]}월 ${to[2]}일`;
  const inWeek = (n) => {
    const k0 = dayNo(new Date(+from[0], from[1] - 1, +from[2]));
    return n >= k0 && n < k0 + 7;
  };
  const got = [];
  if (db.me && window.LEVELS[db.me.stage]) {
    const r = run();
    for (const p in r.done) if (p % 2 === 0 && inWeek(r.done[p][0])) got.push(...dayPlan(p / 2).words);
  }
  const areas = Object.entries(S.a).filter(([k, v]) => AREA[k] && v[0] >= 3).map(([k, v]) => [AREA[k], v[1] / v[0], v[0]]).sort((a, b) => b[1] - a[1]);
  const asks = askList(got);
  view(
    `<div class="wrap narrow">${head(repName(), range, "", `<div class="wknav"><button type="button" class="x" data-act="repMove" data-id="-1" aria-label="지난주">${I("chevron-left", 22)}</button><button type="button" class="x" data-act="repMove" data-id="1" aria-label="다음 주"${repWeek === 0 ? " disabled" : ""}>${I("chevron-right", 22)}</button></div>`)}
${
      S.q
        ? `<section class="card"><h2 class="rep-h">${days}일 동안 ${min}분 훈련하고<br>${num(S.q)}문제 가운데 ${num(S.ok)}문제를 맞혔어요</h2>${barChart(W, "요일별 훈련 시간")}</section>
${asks.length ? `<section class="card"><h2>${askName()}</h2><ol class="asks">${asks.map(([q, a]) => `<li><p>${q}</p><details><summary>정답 보기</summary><p lang="en">${a} ${sayBtn(a, { s: 18 })}</p></details></li>`).join("")}</ol></section>` : ""}
${areas.length ? `<section class="card"><h2>${areaTitle(areas)}</h2><ul class="areas">${areas.map(([n, p, q]) => `<li><span>${n}</span><i style="--w:${p}"></i><b>${Math.round(p * 100)}%</b><small>${q}문제</small></li>`).join("")}</ul></section>` : ""}
${got.length ? `<section class="card"><h2>이번 주에 배운 단어 ${got.length}개</h2><ul class="wordchips">${got.map((w) => `<li><b lang="en">${w.en}</b><span>${w.ko}</span></li>`).join("")}</ul></section>` : ""}
<div class="two">${btn("copyRep", I("copy", 20) + "글로 복사하기", "gray xl grow")}${navigator.share ? btn("shareRep", I("share", 20) + "보내기", "xl grow") : ""}</div>`
        : empty("report", repWeek ? "이 주에는 훈련 기록이 없어요" : "첫 훈련을 마치면 리포트가 나와요", repWeek ? "다른 주를 눌러 확인해 보세요." : `훈련 시간과 배운 단어, ${grown() ? "스스로 확인할" : "저녁에 물어볼"} 질문을 정리해 드려요.`, repWeek ? "" : go("today", "오늘 훈련 보기", "btn l"))
    }</div>`,
  );
  report.text = `Goal-to-Goal 주간 리포트 (${range})\n${days}일 동안 ${min}분 훈련, ${S.q}문제 중 ${S.ok}문제 정답${got.length ? `\n배운 단어: ${got.map((w) => w.en).join(", ")}` : ""}${asks.length ? `\n${askName()}\n${asks.map(([q, a]) => `- ${q} (${a})`).join("\n")}` : ""}`;
}
Object.assign(act, {
  repMove(b, id) {
    repWeek = Math.min(0, repWeek + +id);
    report();
  },
  async copyRep() {
    try {
      await navigator.clipboard.writeText(report.text);
      toast("리포트를 복사했어요");
    } catch {
      sheet("리포트", `<textarea class="copybox" rows="8" readonly>${report.text}</textarea>`);
    }
  },
  shareRep: () => navigator.share({ title: "Goal-to-Goal 주간 리포트", text: report.text }).catch(() => {}),
});
