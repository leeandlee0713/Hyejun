"use strict";
/* 맞춤 커리큘럼: 목표와 단계로 8주(40회)를 짜고, 복습 간격을 관리한다 */
const GOALS = {
  exam: { n: "수능·시험", t: "시험을 준비해요", ico: "exam", d: "수능과 토익에 나오는 영어를 경기 이야기로 익혀요" },
  euro: { n: "유럽 진출", t: "유럽에서 뛰고 싶어요", ico: "euro", d: "훈련장 콜부터 라커룸 대화, 입단 면담까지 준비해요" },
  all: { n: "전부 다", t: "전부 다 잘하고 싶어요", ico: "all", d: "시험 영어와 현지 영어를 하루씩 번갈아 훈련해요" },
};
const STAGES = {
  K: { n: "유치부", d: "글자를 몰라도 소리와 놀이로 시작해요", img: "k", lv: 0, words: 5 },
  E1: { n: "초등부 1~3학년", s: "초등부", d: "짧은 문장을 듣고 따라 말해요", img: "e", lv: 1, words: 0 },
  E2: { n: "초등부 4~6학년", s: "초등부", d: "묻고 답하며 짧은 글을 읽어요", img: "e", lv: 3, words: 0 },
  M: { n: "중등부", d: "문장 구조를 익히고 글을 읽어요", img: "m", lv: 4, words: 1 },
  H: { n: "고등부", d: "수능 유형 지문에서 근거를 찾아요", img: "h", lv: 5, words: 2 },
  U: { n: "대학·성인", d: "구단 사무국·전력 분석 등 축구 진로와 토익 영어 중심이에요", img: "u", lv: 6, words: 2 },
};
const STAGE_KEYS = Object.keys(STAGES);
// 저장된 목표나 단계가 맞지 않으면 처음부터 다시 고르게 한다
const okMe = (m) => (m && GOALS[m.goal] && STAGES[m.stage] ? { ...m, num: clampN(parseInt(m.num) || 10, 1, 99), min: [5, 10, 20].includes(m.min) ? m.min : 10 } : null);
// 예전 기록을 지금 구조에 맞춘다
const tidy = (d) => {
  d.me = okMe(d.me);
  // 고등부 '전부 다'의 후반이 토익에서 콜·기사·인터뷰로 바뀌었다. 토익을 풀던 중이었다면 새 후반을 처음부터 연다
  if (d.sess && !d.sess.v && d.sess.id === "all-H" && d.sess.pos % 8 === 5) d.sess = null;
  return d;
};
tidy(db);
const stageName = (k) => STAGES[k].s || STAGES[k].n;
const WEEKS = 8, DAYS = 5, TOTAL = WEEKS * DAYS * 2; // 하프 80개

/* ---------- 단계별 데이터 불러오기 ---------- */
window.LEVELS ??= {};
const loading = {};
const need = (...ids) =>
  Promise.all(
    ids.map((id) =>
      window.LEVELS[id]
        ? Promise.resolve()
        : (loading[id] ??= new Promise((ok, no) => {
            const s = document.createElement("script");
            s.src = "./data/" + id.toLowerCase() + ".js" + (document.documentElement.dataset?.v ? "?v=" + document.documentElement.dataset.v : "");
            s.onload = () => ok();
            s.onerror = () => (delete loading[id], s.remove(), no(new Error("load " + id)));
            document.head.append(s);
          })),
    ),
  );

/* ---------- 유럽·전체 목표에 들어가는 재료 ---------- */
const U = (...ids) => ids.map((id) => ({ u: id })),
  T = (...ids) => ids.map((i) => ({ i }));
const TALK_PLAN = {
  E1: [...U(22, 21, 232, 23, 24), ...T(0), ...U(222, 233, 236, 240), ...T(1), ...U(241, 25, 26, 230, 242, 223, 226, 239, 245)],
  E2: [...U(23, 24, 222, 233, 236), ...T(0), ...U(240, 241), ...T(1), ...U(25, 26, 230, 223, 226), ...T(2), ...U(239, 242, 245), ...T(3), ...U(224)],
  M: [...U(222, 233, 236, 25, 26), ...T(2), ...U(223, 226, 230, 242), ...T(3), ...U(239, 245, 224, 27, 28, 227, 234, 237, 244)],
  H: [...U(223, 226, 230), ...T(2), ...U(242, 239, 245), ...T(3), ...U(224, 227, 228), ...T(4), ...U(234, 237, 243), ...T(5), ...U(244, 246), ...T(7, 8)],
  U: [...U(224, 228), ...T(4), ...U(237, 243), ...T(5, 6), ...U(244, 246), ...T(7, 8), ...U(225, 229), ...T(9), ...U(235, 238), ...T(10), ...U(31, 247), ...T(11)],
};
const NEWS_PLAN = { E1: [1, 4, 6], E2: [1, 4, 6], M: [1, 4, 6, 3, 5, 7], H: [3, 5, 7, 9, 0, 2], U: [7, 9, 5, 0, 2, 8] };
const PATTERN = {
  euroE: "cscncscscncscscnsssc",
  euro: "cnscnscnscnscnscnscc",
  allE: "cscncscscn",
  all: "cscncscncs",
};
const mixItems = (pattern, stage) => {
  let c = 0, s = 0, n = 0;
  return [...pattern].map((x) => (x === "c" ? { k: "call", g: c++ % 8 } : x === "s" ? { k: "speak", i: s++ % speaks.length } : { k: "news", i: NEWS_PLAN[stage][n++ % NEWS_PLAN[stage].length] }));
};
const talkOf = (ref) => {
  if (ref.i !== undefined) return { ...talks[ref.i], id: "t" + ref.i, uk: true };
  const u = units[ref.u];
  return { id: u.id, unit: u, t: u.t, n: u.n, role: "상대", lines: [[u.a, u.ak], [u.b, u.bk], ...(u.more || [])], q: u.q, y: u.y, x: [u.x, u.z], v: [u.vocab ? u.vocab.slice(0, 2) : [u.b, u.bk]], uk: true };
};

/* ---------- 커리큘럼 ---------- */
const topicWords = words.filter((w) => w.band === 3).reduce((o, w) => ((o[w.day - 1] ??= []).push(w), o), {});
Object.values(topicWords).forEach((a) => a.sort((x, y) => x.seq - y.seq));
const footWord = (w) => {
  const hit = w.sample.match(new RegExp("\\b" + w.en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![A-Za-z])", "i"));
  return { key: "F." + w.id, en: w.en, ko: w.ko, s: w.sample, k: w.kr, f: hit?.[0], uk: true };
};
const levelWord = (L, n, i) => {
  const w = window.LEVELS[L]?.weeks[Math.floor(n / DAYS)]?.days[n % DAYS]?.w[i];
  return w && { ...w, key: `${L}.${n}.${i}` };
};
const lookup = (key) => {
  const [L, n, i] = key.split(".");
  if (L === "F") return words[n]?.band === 3 ? footWord(words[n]) : null;
  return levelWord(L, +n, +i);
};
const planId = (me = db.me) => (me ? (me.stage === "K" ? "K" : me.goal + "-" + me.stage) : "");
const dataFor = (me = db.me) => [me.stage];
const run = () => {
  const r = (db.runs[planId()] ??= { pos: 0, done: {}, wk: {} });
  r.done ??= {};
  r.wk ??= {};
  return r;
};
function dayPlan(n, me = db.me) {
  const { goal, stage } = me,
    w = Math.floor(n / DAYS), d = n % DAYS,
    week = window.LEVELS[stage].weeks[w], day = week.days[d];
  const base = { n, w, d, week: week.t, t: day.t };
  if (stage === "K") return { ...base, words: day.w.map((x, i) => ({ ...x, key: `K.${n}.${i}` })), second: { k: "kid", day } };
  const L = [0, 1, 2, 3].map((i) => levelWord(stage, n, i)), F = topicWords[w] || [];
  // 교과 단어와 겹치는 축구 용어는 같은 주제의 다른 말로 바꾼다
  const foot = (i) => footWord(F.find((f, j) => (j === i || j > 9) && !L.some((x) => x.en === f.en)) || F[i]);
  const list = goal === "euro" ? [foot(d * 2), foot(d * 2 + 1), L[0], L[1]] : goal === "all" ? [...L.slice(0, 3), foot(d)] : L;
  const own = day.p ? { k: "p", p: day.p } : { k: "x", x: day.x };
  let second = own;
  const small = stage[0] === "E";
  if (goal === "euro") second = n % 2 === 0 ? { k: "talk", ref: TALK_PLAN[stage][n / 2] } : mixItems(small ? PATTERN.euroE : PATTERN.euro, stage)[(n - 1) / 2];
  if (goal === "all") {
    const c = Math.floor(n / 4);
    if (n % 4 === 1) second = { k: "talk", ref: TALK_PLAN[stage][c * 2] };
    if (n % 4 === 2) second = mixItems(small ? PATTERN.allE : PATTERN.all, stage)[c];
  }
  return { ...base, words: list, second };
}
const PART = { p2: "토익 파트 2", p3: "토익 파트 3·4", p5: "토익 파트 5", p6: "토익 파트 6", p7: "토익 파트 7" };
// [종류, 제목, 그림]
function secondTitle(s) {
  switch (s.k) {
    case "p": return ["문장 훈련", s.p.t, "lesson"];
    case "x": return PART[s.x.kind] ? [PART[s.x.kind], s.x.t, s.x.kind === "p2" || s.x.kind === "p3" ? "listen" : "mock"] : s.x.kind === "listen" ? ["듣기 실전", s.x.t, "listen"] : ["독해 실전", s.x.t, "mock"];
    case "talk": return ["현지 회화", talkOf(s.ref).t, "talk"];
    case "call": return ["경기장 콜", calls.slice(s.g * 3, s.g * 3 + 3).map((c) => c.en).join(" "), "whistle"];
    case "news": return ["축구 기사", news[s.i].title, "news"];
    case "speak": return ["인터뷰 말하기", speaks[s.i].k, "talk"];
    default: return ["몸으로 하기", s.day.act.k, "ball"];
  }
}

/* ---------- 오늘 할 일 ---------- */
const halvesOn = (k = dateKey()) => db.log[k]?.h || 0;
const target = () => Math.max(1, (db.me?.min || 10) / 5);
const posInfo = (pos) => ({ n: Math.floor(pos / 2), half: pos % 2, w: Math.floor(pos / 10), d: Math.floor(pos / 2) % DAYS });
const seasonDone = () => run().pos >= TOTAL;
const nextMatch = () => {
  const r = run(), open = Math.floor(r.pos / 10);
  for (let w = 0; w < open; w++) if (!r.wk[w]) return w;
  return -1;
};
function streak() {
  const s = new Set(db.dates), d = new Date();
  let n = 0;
  if (!s.has(dateKey(d))) d.setDate(d.getDate() - 1);
  while (s.has(dateKey(d))) n++, d.setDate(d.getDate() - 1);
  return n;
}
const DAYNAME = ["첫째 날", "둘째 날", "셋째 날", "넷째 날", "다섯째 날"];

/* ---------- 간격 반복 ---------- */
const GAP = [1, 3, 7, 14, 30];
function learned(key) {
  if (!db.srs[key]) db.srs[key] = [0, dayNo() + 1];
}
function recall(key, ok) {
  const box = ok ? Math.min((db.srs[key]?.[0] ?? -1) + 1, GAP.length - 1) : 0;
  db.srs[key] = [box, dayNo() + GAP[box]];
}
const dueKeys = () =>
  Object.entries(db.srs)
    .filter(([, v]) => v[1] <= dayNo())
    .sort((a, b) => a[1][1] - b[1][1])
    .map(([k]) => k);
