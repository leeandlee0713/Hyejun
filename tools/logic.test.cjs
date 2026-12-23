// Run from the repository root with node --test tools/logic.test.cjs
// The app scripts are loaded in page order into a small stand-in for the browser, then their own functions are called.
const assert = require("node:assert/strict");
const test = require("node:test");
const vm = require("node:vm");
const { readFileSync, readdirSync } = require("node:fs");
const { join } = require("node:path");
const root = join(__dirname, "..");
const read = (f) => readFileSync(join(root, f), "utf8");
const pageScripts = [...read("index.html").matchAll(/<script src="\.\/([^"]+)" defer>/g)].map((m) => m[1]);
const levelFiles = readdirSync(join(root, "data")).map((f) => "data/" + f);
const compiled = new Map([...pageScripts, ...levelFiles].map((f) => [f, new vm.Script(read(f), { filename: f })]));

function element() {
  const el = {
    style: { setProperty() {} }, dataset: {}, innerHTML: "", textContent: "", className: "", value: "", hidden: true, open: false,
    classList: { set: new Set(), add(...c) { c.forEach((x) => this.set.add(x)); }, remove(...c) { c.forEach((x) => this.set.delete(x)); }, toggle(c, on = !this.set.has(c)) { on ? this.set.add(c) : this.set.delete(c); }, contains(c) { return this.set.has(c); } },
    parts: {},
    querySelector: (s) => el.parts[s] || null,
    querySelectorAll: () => [],
    setAttribute() {}, getAttribute: () => null, removeAttribute() {}, addEventListener() {}, removeEventListener() {},
    append() {}, remove() {}, focus() {}, click() {}, closest: () => null, contains: () => false, scrollIntoView() {},
    showModal() { el.open = true; }, close() { el.open = false; },
  };
  return el;
}
// One browser's localStorage. Every window opened on it shares it. steps: a copy after each change. room: writes left before it is full
const ACTIVE = "hyejun.english.v1", KEPT = "g2g.player.", TEAM = "g2g.players";
function device(store = {}) {
  const d = {
    store: new Map(Object.entries(store).map(([k, v]) => [k, typeof v === "string" ? v : JSON.stringify(v)])), steps: [], room: Infinity,
    getItem: (k) => d.store.get(k) ?? null,
    setItem(k, v) {
      if (d.room-- <= 0) throw new Error("QuotaExceededError");
      d.store.set(k, String(v));
      d.steps.push(Object.fromEntries(d.store));
    },
    removeItem(k) {
      if (d.store.delete(k)) d.steps.push(Object.fromEntries(d.store));
    },
    read: (k) => JSON.parse(d.store.get(k) ?? "null"),
  };
  return d;
}
// saved: the record in localStorage before the page opens. on: a device that other windows use too. hash: the address after #
function boot({ saved, hash = "library", on = device(saved && { [ACTIVE]: saved }), state = null, calm = false } = {}) {
  const byId = { "#sheet": element() }, heard = {}, hear = (type, f) => (heard[type] ??= []).push(f);
  byId["#sheet"].parts[".sheet-in"] = element();
  const g = {
    console, URLSearchParams, performance, setTimeout, clearTimeout, clearInterval,
    setInterval: (f, ms) => setInterval(f, ms).unref(),
    requestAnimationFrame: (f) => setTimeout(f, 0), matchMedia: () => ({ matches: calm, addEventListener() {} }),
    navigator: { userAgent: "test", onLine: true }, scrollTo() {}, scrollY: 0, addEventListener: hear, removeEventListener() {},
    location: { hash: "#" + hash, href: "http://localhost/#" + hash, origin: "http://localhost", replace(to) { g.location.hash = to.slice(to.indexOf("#")); }, reload() { app.reloads++; } },
    history: { length: 1, scrollRestoration: "auto", state, replaceState(s, _, to) { g.history.state = s; if (to) g.location.hash = to; }, pushState() {}, back() {} },
    localStorage: on,
    Blob: class { constructor(parts) { this.text = parts.join(""); } }, URL: { createObjectURL: (b) => (app.file = b.text), revokeObjectURL() {} },
    MutationObserver: class { observe() {} disconnect() {} },
    document: {
      title: "", hidden: false, body: element(), head: element(), documentElement: element(), createElement: () => (app.made = element()), addEventListener: hear,
      querySelector: (s) => (byId[s] ??= element()), querySelectorAll: () => [],
    },
  };
  g.window = g;
  g.self = g;
  const ctx = vm.createContext(g);
  const app = (code) => vm.runInContext(code, ctx);
  Object.assign(app, { on, store: on.store, reloads: 0 });
  for (const f of levelFiles) {
    g.LEVELS ??= {};
    compiled.get(f).runInContext(ctx);
  }
  for (const f of pageScripts) compiled.get(f).runInContext(ctx);
  app.shown = () => byId["#page"].innerHTML;
  app.sheet = () => byId["#sheet"].innerHTML;
  app.told = () => byId["#toast"]?.textContent || "";
  app.play = () => byId["#play"];
  // Browsers tell the other windows about a change, but a sleeping window hears nothing until it is shown again
  app.fire = (type, e = {}) => (heard[type] || []).forEach((f) => f(e));
  app.hear = () => app.fire("storage", { key: ACTIVE });
  app.show = (on) => {
    g.document.hidden = !on;
    app.fire("visibilitychange");
  };
  // What the person sees after this window reloads itself
  app.reopened = () => boot({ on, hash: g.location.hash.slice(1), state: g.history.state });
  app.give = (name, value) => {
    g.given = value;
    app(`${name} = given`);
  };
  return app;
}
// Values made inside the page have another realm's prototypes
const plain = (v) => JSON.parse(JSON.stringify(v));
const player = (stage, goal = "all", min = 10) => ({ me: { goal, stage, min, num: 10, start: "2026-12-1" } });
const STAGES = ["K", "E1", "E2", "M", "H", "U"], GOALS = ["exam", "euro", "all"];
const text = (html) => html.replace(/<br>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");

test("Every script parses", () => {
  const files = [...readdirSync(root).filter((f) => f.endsWith(".js")), ...levelFiles, "assets/icons.js"];
  files.forEach((f) => assert.doesNotThrow(() => new vm.Script(read(f), { filename: f })));
  const inline = [...read("index.html").matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  assert.ok(inline.length > 0);
  inline.forEach((code) => assert.doesNotThrow(() => new vm.Script(code)));
});

test("High school 'all' trains calls, news and interviews on the third day, never TOEIC", () => {
  const app = boot({ saved: player("H") });
  const days = plain(app("Array.from({ length: 40 }, (_, n) => dayPlan(n).second)"));
  const third = days.filter((_, n) => n % 4 === 2);
  assert.deepEqual(new Set(third.map((s) => s.k)), new Set(["call", "news", "speak"]));
  assert.equal(third.length, 10);
  assert.ok(days.every((s) => s.k !== "x" || !/^p\d$/.test(s.x.kind)), "a TOEIC part is still in the plan");
  assert.deepEqual(plain(app("dataFor()")), ["H"]);
  assert.deepEqual(plain(app(`dataFor({ goal: "all", stage: "K" })`)), ["K"]);
});

test("All 40 days open for every stage and goal, and each question has one right answer", () => {
  for (const stage of STAGES)
    for (const goal of stage === "K" ? ["all"] : GOALS) {
      const app = boot({ saved: player(stage, goal) }), at = `${stage} ${goal}`;
      const days = plain(
        app(`Array.from({ length: 40 }, (_, n) => {
          const d = dayPlan(n), halves = [firstHalf(n, rng(n)), secondHalf(n, rng(n + 1))];
          return { words: d.words, kind: d.second.k, title: secondTitle(d.second), steps: halves.map((h) => h.map((s) => ({ t: s.t, opts: s.opts?.map((o) => (typeof o === "string" ? o : o.en || o[0])), a: s.a }))) };
        })`),
      );
      days.forEach((d, n) => {
        assert.equal(d.words.length, stage === "K" ? 2 : 4, `${at} day ${n + 1}`);
        d.words.forEach((w) => assert.ok(w.en && w.ko && w.s && w.k && w.key, `${at} day ${n + 1} ${w.en}`));
        assert.ok(d.title.every(Boolean), `${at} day ${n + 1}`);
        d.steps.forEach((half) => {
          assert.ok(half.length >= 4, `${at} day ${n + 1} is too short`);
          half.filter((s) => s.opts).forEach((s) => {
            assert.equal(new Set(s.opts).size, s.opts.length, `${at} day ${n + 1}: ${s.opts}`);
            if (s.t !== "kpick" && s.t !== "p2") assert.ok(s.a >= 0 && s.a < s.opts.length, `${at} day ${n + 1}`);
          });
        });
      });
      const count = (...k) => days.filter((d) => k.includes(d.kind)).length;
      if (stage !== "K" && goal === "all") assert.deepEqual([count("p"), count("talk"), count("x"), count("call", "news", "speak")], [10, 10, 10, 10], at);
      if (goal === "euro") assert.deepEqual([count("talk"), count("call", "news", "speak")], [20, 20], at);
    }
});

test("Particles follow the last real letter, past brackets and punctuation", () => {
  const app = boot();
  const cases = [
    ["단어", "을를", "단어를"],
    ["문장", "을를", "문장을"],
    ["안건 (목록)", "을를", "안건 (목록)을"],
    ["출전 정지 (한 경기)", "을를", "출전 정지 (한 경기)를"],
    ["비켜!", "을를", "비켜!를"],
    ["뒤에 있어?", "은는", "뒤에 있어?는"],
    ["뛰어 봅시다.", "이가", "뛰어 봅시다.가"],
    ["세트피스~", "을를", "세트피스~를"],
    ["“슛”", "을를", "“슛”을"],
    ["토익 파트 2", "을를", "토익 파트 2를"],
    ["토익 파트 6", "을를", "토익 파트 6을"],
    ["토익 파트 3·4", "을를", "토익 파트 3·4를"],
  ];
  for (const [word, pair, want] of cases) assert.equal(app(`josa(${JSON.stringify(word)}, ${JSON.stringify(pair)})`), want);
});

test("A question about a word uses its first meaning only", () => {
  const app = boot();
  const cases = [
    ["발전하다, 진화하다", "발전하다"],
    ["언니·누나·여동생", "언니"],
    ["안건 (목록)", "안건"],
    ["(운동을) 하다", "운동을 하다"],
    ["경기", "경기"],
  ];
  for (const [ko, want] of cases) assert.equal(app(`mainKo(${JSON.stringify(ko)})`), want);
  const all = plain(app("[...Object.values(LEVELS).flatMap((l) => l.weeks).flatMap((w) => w.days).flatMap((d) => d.w), ...words].map((w) => [w.ko, mainKo(w.ko)])"));
  for (const [ko, main] of all) assert.ok(main && !/[,·()]/.test(main), `${ko} -> ${main}`);
});

test("Wrong answers never share a meaning with the right one", () => {
  const app = boot();
  const same = (a, b) => app(`sameKo(${JSON.stringify(a)}, ${JSON.stringify(b)}) && sameKo(${JSON.stringify(b)}, ${JSON.stringify(a)})`);
  for (const [a, b] of [["닫다·가까운", "가까운"], ["옆·편", "옆에"], ["뒤·등", "뒤에"], ["맛·취향", "맛있는"], ["~에 대해", "대해"], ["달·한 달", "달"]]) assert.equal(same(a, b), true, `${a} / ${b}`);
  for (const [a, b] of [["개", "베개"], ["닫다", "열다"], ["옆·편", "왼쪽"]]) assert.equal(app(`sameKo(${JSON.stringify(a)}, ${JSON.stringify(b)})`), false, `${a} / ${b}`);
  const bad = plain(app(`words.filter((w) => w.band === 0 || w.id % 5 === 0).flatMap((w) => { const s = wordPick(w); return s.opts.filter((o, k) => k !== s.a && sameKo(o, w.ko)).concat(s.opts.length === 4 ? [] : ["few"]).map((o) => w.en + " " + o); })`));
  assert.deepEqual(bad, []);
});
test("The level test can suggest kindergarten and university, and never demotes a matching stage", () => {
  const app = boot();
  const fit = (n, now) => plain(app(`fitFor(${n}, ${JSON.stringify(now)})`));
  assert.deepEqual(fit(0), ["K", "E1"]);
  assert.deepEqual([1, 2, 3, 4, 5].map((n) => fit(n)[0]), ["E1", "E1", "E2", "M", "H"]);
  assert.deepEqual(fit(7), ["U", "H"]);
  assert.equal(fit(7, "U")[0], "U");
  assert.equal(fit(7, "H")[0], "H");
  assert.equal(fit(6, "U")[0], "U");
  assert.equal(fit(7, "M")[0], "U");
  assert.equal(app("FIT.length"), 8);
  app("FIT.flat().forEach((k) => { if (!STAGES[k]) throw new Error(k); })");
});

test("The level test runs from the first question to its result", () => {
  for (const [right, want, other] of [[0, "유치부", "초등부 1~3학년"], [21, "대학·성인", "고등부"]]) {
    const app = boot();
    app("quiz = (steps, cfg) => { opened = { steps, ...cfg } }; showResult = (html, foot) => { result = html + foot }; var opened, result;");
    app("act.levelTest()");
    const steps = app("opened.steps.length");
    assert.equal(steps, 21);
    const marks = right ? Array(21).fill(1) : [0, 0, 0];
    assert.equal(app(`!!opened.stop({ marks: ${JSON.stringify(marks.slice(0, 3))} })`), !right);
    app(`opened.onEnd({ marks: ${JSON.stringify(marks)}, q: ${marks.length}, ok: ${right} })`);
    const shown = text(app("result"));
    assert.ok(shown.includes(want + " 단계가 잘 맞아요"), shown);
    assert.ok(shown.includes(other), shown);
  }
});

test("The weekend match has 10 questions for kindergarten and 11 for the others", () => {
  for (const stage of STAGES)
    for (const goal of stage === "K" ? ["all"] : GOALS) {
      const app = boot({ saved: player(stage, goal) });
      app("openPlay = (cfg) => { opened = cfg }; var opened;");
      for (let w = 0; w < 8; w++) {
        app(`startWeekend(${w})`);
        assert.equal(app("opened.steps.length"), stage === "K" ? 10 : 11, `${stage} ${goal} week ${w + 1}`);
      }
      assert.equal(app("weekendSize()"), stage === "K" ? 10 : 11);
    }
});

test("A 5 to 5 weekend match is a draw, not a loss", () => {
  const app = boot({ saved: player("K") });
  app("openPlay = (cfg) => { opened = cfg }; showResult = (html, foot) => { result = html + foot }; var opened, result;");
  const play = (ok, q = 10) => {
    app(`startWeekend(0); opened.onEnd({ ok: ${ok}, q: ${q} })`);
    return text(app("result"));
  };
  const draw = play(5);
  assert.match(draw, /5 : 5/);
  assert.match(draw, /비겼어요!/);
  assert.match(draw, /한 번 더 도전해 볼까요\?/);
  assert.doesNotMatch(draw, /다음에 다시/);
  assert.match(play(6), /이겼어요/);
  assert.match(play(4), /다음에 다시 도전해요/);
  assert.deepEqual(plain(app("run().wk[0].slice(0, 2)")), [6, 4], "the best score is kept");
});

test("The screens say how many weekend questions there are and use one unit for the week", async () => {
  for (const [stage, n] of [["K", 10], ["E1", 11], ["H", 11]]) {
    const id = stage === "K" ? "K" : "all-" + stage;
    const app = boot({ saved: { ...player(stage), runs: { [id]: { pos: 13, done: {}, wk: {} } } } });
    app(`route.name = "today"`);
    await app("today()");
    assert.ok(text(app.shown()).includes(`${n}문제로 이번 주를 정리해요`), stage);
    app(`route.name = "plan"`);
    await app(`plan("")`);
    const plan = text(app.shown());
    assert.ok(plan.includes(`${n}문제로 이번 주를 정리해요`), stage);
    assert.ok(plan.includes("5일(10하프) 중 3하프 완료"), stage);
    assert.ok(plan.includes("5일 훈련을 마치면 열려요"), stage);
  }
});

test("A new curriculum says how many weeks it takes", async () => {
  for (const [min, weeks] of [[5, 16], [10, 8], [20, 4]])
    for (const stage of ["K", "H"]) {
      const app = boot({ saved: player(stage, "all", min) });
      app(`route.name = "plan"`);
      await app(`plan("new")`);
      assert.ok(text(app.shown()).includes(`10번 선수의 ${weeks}주 커리큘럼이에요`), `${min} minutes`);
    }
});

test("The high school 'all' summary lists what the plan really holds", async () => {
  const app = boot({ saved: player("H") });
  app(`route.name = "plan"`);
  await app(`plan("new")`);
  const shown = text(app.shown());
  ["교과 단어와 축구 용어 160개", "문장 훈련과 현지 회화 20회", "독해·듣기 실전 10회", "경기장 콜, 기사, 인터뷰 10회"].forEach((t) => assert.ok(shown.includes(t), t));
  assert.ok(!shown.includes("토익"));
});

test("First choices start with the stage, and kindergarten is never asked for a goal", () => {
  const app = boot();
  const steps = (o) => plain(app(`ob = ${JSON.stringify({ i: 0, min: 10, num: 10, ...o })}; obSteps()`));
  assert.deepEqual(steps({}), ["stage", "goal", "min", "num"]);
  assert.deepEqual(steps({ stage: "H" }), ["stage", "goal", "min", "num"]);
  assert.deepEqual(steps({ stage: "K" }), ["stage", "min", "num"]);
  assert.deepEqual(steps({ goal: "exam", kept: true }), ["stage", "min", "num"]);
  app(`ob = null; start("exam")`);
  assert.deepEqual(plain(app("[ob.goal, ob.kept, ob.i, obSteps()[0]]")), ["exam", true, 0, "stage"]);
  assert.match(text(app.shown()), /지금 어느 단계인가요\?/);
  // Going back from the minutes of a kindergarten player lands on the stage
  app(`ob = { i: 1, stage: "K", min: 10, num: 10 }; act.obBack()`);
  assert.match(text(app.shown()), /지금 어느 단계인가요\?/);
  app(`ob = { i: 2, stage: "H", goal: "all", min: 10, num: 10 }; act.obBack()`);
  assert.match(text(app.shown()), /어떤 목표로 뛰고 있나요\?/);
});

test("University says who it is for", () => {
  const app = boot();
  assert.match(app("STAGES.U.d"), /구단 사무국·전력 분석/);
  assert.match(app("STAGES.U.d"), /토익/);
  assert.match(app(`ob = { goal: "euro", kept: true }; stageLine("U")`), /현역 선수/);
  assert.match(app(`ob = { stage: "U" }; goalLine("euro")`), /현역 선수/);
});

test("The report praises even results and points at a weak area only when there is one", () => {
  const app = boot({ saved: player("M") });
  const title = (...areas) => text(app(`areaTitle(${JSON.stringify(areas)})`));
  assert.equal(title(["단어", 1, 10], ["읽기", 1, 5]), "모든 영역을 고르게 잘하고 있어요");
  assert.equal(title(["단어", 0.98, 50], ["읽기", 0.91, 40]), "모든 영역을 고르게 잘하고 있어요");
  assert.equal(title(["단어", 0.8, 10], ["읽기", 0.8, 5]), "모든 영역을 고르게 잘하고 있어요");
  assert.equal(title(["단어", 0.4, 10], ["읽기", 0.4, 5]), "모든 영역을 고르게 키워 가고 있어요");
  assert.equal(title(["단어", 0.95, 20], ["회화·콜", 0.6, 5]), "단어를 가장 잘하고 회화·콜은 더 연습하면 좋아요");
  assert.equal(title(["단어", 0.95, 20]), "영역별 정답률");
});

test("The report is written for a parent, or for the player at university", async () => {
  const open = async (stage, goal = "exam") => {
    const app = boot({ saved: player(stage, goal) });
    app(`{ const id = planId(); db.runs[id] = { pos: 8, done: { 0: [dayNo(), 10, 9, 300], 2: [dayNo(), 10, 9, 300], 4: [dayNo(), 10, 9, 300] }, wk: {} };
      Object.assign(dayLog(), { s: 900, q: 30, ok: 27, h: 3, a: { word: [20, 20], read: [10, 7] } }); route.name = "report"; }`);
    await app("report()");
    return [text(app.shown()), app("report.text")];
  };
  for (const stage of STAGES) {
    const [shown, copied] = await open(stage), grown = stage === "U";
    assert.equal(shown.includes("주간 리포트"), grown, stage);
    assert.equal(shown.includes("부모님 리포트"), !grown, stage);
    for (const t of [shown, copied]) {
      assert.equal(t.includes("오늘 스스로 확인해 보세요"), grown, stage);
      assert.equal(t.includes("오늘 저녁에 물어보세요"), !grown, stage);
    }
    assert.doesNotMatch(shown, /“[^”]*[,·(][^”]*”[을를]/, stage);
    assert.match(shown, /단어를 가장 잘하고 읽기는 더 연습하면 좋아요/);
  }
});

test("Questions read naturally for every word in the curriculum", () => {
  for (const stage of ["E1", "E2", "M", "H", "U"]) {
    const app = boot({ saved: player(stage, "euro") });
    const asks = plain(app("Array.from({ length: 40 }, (_, n) => dayPlan(n).words).flatMap((d) => d.flatMap((w) => askList([w])))"));
    for (const [q, a] of asks) {
      assert.ok(q && a, stage);
      const m = q.match(/^“(.+)”(을|를) 영어로/);
      if (!m) continue;
      assert.doesNotMatch(m[1], /[,·()]/, q);
      const last = m[1].replace(/[^가-힣0-9A-Za-z]+$/, "").slice(-1), n = last.charCodeAt(0) - 0xac00;
      if (n >= 0 && n < 11172) assert.equal(m[2], n % 28 ? "을" : "를", q);
    }
  }
});

test("A word met in training and in the word list is counted once", () => {
  const app = boot({ saved: player("E1") });
  const n = (known, srs) => app(`db.known = ${JSON.stringify(known)}; db.srs = Object.fromEntries(${JSON.stringify(srs)}.map((k) => [k, [0, 1]])); learnedCount()`);
  const [key, id] = plain(app(`(() => { for (let d = 0; d < 40; d++) for (let i = 0; i < 4; i++) { const w = levelWord("E1", d, i), hit = words.find((x) => x.en === w.en); if (hit) return [w.key, hit.id]; } })()`));
  assert.equal(n([id], []), 1);
  assert.equal(n([], [key]), 1);
  assert.equal(n([id], [key]), 1);
  assert.equal(n([0, 1, 2], []), 3);
  assert.equal(n([], []), 0);
});

test("The mock exam counts down from 70 minutes and says so once", () => {
  const app = boot({ saved: player("H") });
  const clock = element();
  app.play().parts[".pl-clock"] = clock;
  app("toast = (t) => { told.push(t) }; var told = [];");
  const at = (s) => {
    app(`M.seconds = ${s}; drawClock()`);
    return text(clock.innerHTML).trim();
  };
  assert.equal(app("MOCK_TIME"), 4200);
  app("M = { seconds: 0 }");
  assert.equal(at(0), "남은 시간 70:00");
  assert.equal(at(3000), "남은 시간 20:00");
  assert.equal(clock.classList.contains("low"), false);
  assert.equal(at(3900), "남은 시간 05:00");
  assert.equal(clock.classList.contains("low"), true);
  assert.equal(at(4199.5), "남은 시간 00:01");
  assert.equal(app("told.length"), 0);
  assert.equal(at(4200), "70분 지남 +00:00");
  assert.equal(at(4265), "70분 지남 +01:05");
  assert.equal(app("told.length"), 1);
});

test("Records from earlier versions open unchanged", () => {
  const old = {
    done: [0, 25, 26, 247], retry: [3], checks: { 25: 2 }, saved: [10], known: [0, 1, 3169], miss: [2], errors: ["25.0"], dates: ["2026-12-1"], last: 25, level: 3,
    me: { goal: "all", stage: "H", min: 5, num: 7, start: "2026-12-1" },
    runs: { "all-H": { pos: 12, done: { 0: [20800, 20, 18, 300] }, wk: { 0: [8, 3, 20805] } } },
    log: { "2026-12-1": { s: 300, q: 20, ok: 18, h: 1, a: { word: [20, 18] } } }, srs: { "H.0.0": [2, 20810], "F.256": [0, 20801] }, sess: null, best: { calls: 9 }, rate: 1, results: { 1: 30 },
  };
  const app = boot({ saved: old });
  app("save()");
  const now = JSON.parse(app.store.get("hyejun.english.v1"));
  for (const k in old) assert.deepEqual(now[k], old[k], k);
  // A record from before the first choices existed has none of the newer fields
  const first = { done: [1, 2], known: [5], dates: ["2026-11-1"], last: 2 };
  const app2 = boot({ saved: first });
  app2("save()");
  const now2 = JSON.parse(app2.store.get("hyejun.english.v1"));
  for (const k in first) assert.deepEqual(now2[k], first[k], k);
  assert.equal(now2.me, null);
});

/* ---------- Several players and several windows ---------- */
// A player with something in every kind of record, so a lost part shows
const veteran = {
  done: [1, 2], retry: [4], checks: { 25: 2 }, saved: [10], known: [5], miss: [6], errors: ["25.0"], dates: ["2026-12-21", "2026-12-22"], last: 2, level: 2,
  me: { goal: "exam", stage: "E2", min: 10, num: 10, start: "2026-12-14" },
  runs: { "exam-E2": { pos: 3, done: { 0: [20808, 14, 12, 300], 1: [20808, 10, 9, 280], 2: [20809, 14, 13, 310] }, wk: {} } },
  log: { "2026-12-22": { s: 600, q: 24, ok: 21, h: 2, a: { word: [14, 13], read: [10, 8] } } }, srs: { "E2.0.0": [1, 20809] },
  sess: { v: 1, id: "exam-E2", pos: 3, seed: 7, i: 2, ok: 1, q: 1, sec: 40, wrong: [] }, best: { calls: 9 }, rate: 1, results: { 1: 30 },
};
const rookie = { goal: "euro", stage: "M", min: 5, num: 7, start: "2026-12-23" };
const add = (me = rookie) => `switchTo(newId(), { ...blank(), me: ${JSON.stringify(me)} })`;
const noPid = ({ pid, ...record }) => record;
// Two players on one device. The rookie has trained a little and is on the pitch
function pair() {
  const on = device({ [ACTIVE]: veteran });
  assert.equal(boot({ on })(add()), true);
  const app = boot({ on });
  app(`mark("saved", 77, true); logAnswer(true, "talk"); save(true)`);
  return { on, app, id: app("db.pid"), rookieRecord: on.read(ACTIVE) };
}
// Every record on the device by player number, after a window opens on it. No player may be stored twice or listed without a record
function records(store) {
  const app = boot({ on: device(store) }), found = {};
  const all = [app.on.read(ACTIVE), ...[...app.store.keys()].filter((k) => k.startsWith(KEPT)).map((k) => app.on.read(k))];
  all.forEach((r) => {
    assert.ok(!(r.me?.num in found), `player ${r.me?.num} is stored twice`);
    found[r.me?.num] = noPid(r);
  });
  assert.deepEqual(plain(app("roster().map((p) => p.num)")).sort(), all.map((r) => r.me?.num).sort());
  assert.deepEqual(plain(app("roster().filter((p) => p.id !== pidOf(db) && !stored(PARK + p.id))")), []);
  return found;
}

test("A device with one player keeps using the one old key", () => {
  const app = boot({ saved: veteran });
  app("save()");
  assert.deepEqual([...app.store.keys()], [ACTIVE]);
  assert.deepEqual(app.on.read(ACTIVE), { ...veteran });
});

test("Two players take turns without mixing their records", async () => {
  const on = device({ [ACTIVE]: veteran }), first = boot({ on, hash: "start/new", calm: true });
  assert.match(text(first.shown()), /새 선수는 어느 단계인가요\?/);
  assert.equal(first("ob.num"), 7);
  // The same number at the same level could not be told apart in the list
  first(`Object.assign(ob, { stage: "E1", goal: "all", min: 5, num: 10 }); act.obDone()`);
  assert.match(first.told(), /번호를 바꿔 주세요/);
  assert.deepEqual([...on.store.keys()], [ACTIVE]);
  first(`Object.assign(ob, { stage: "M", goal: "euro", num: 7 })`);
  await first("act.obDone()");
  assert.equal(first.reloads, 1);
  const second = first.reopened();
  assert.equal(second("location.hash"), "#plan/new");
  assert.deepEqual([second("db.me.num"), second("db.me.stage"), second("run().pos"), second("db.dates.length")], [7, "M", 0, 0]);
  // index.html draws this number on the first scene
  assert.equal(on.read(ACTIVE).me.num, 7);
  assert.deepEqual(noPid(on.read(KEPT + 1)), veteran);
  assert.deepEqual(on.read(TEAM).map((p) => Object.keys(p)), [["id", "num", "stage"], ["id", "num", "stage"]]);
  second(`mark("saved", 77, true); logAnswer(true, "talk"); save(true)`);
  const kept = on.read(ACTIVE);
  second(`act.player(null, "1")`);
  assert.equal(second.reloads, 1);
  const third = second.reopened();
  assert.deepEqual([third("location.hash"), third("history.state")], ["#today", null]);
  assert.match(third.told(), /^10번 선수로 바꿨어요$/);
  assert.deepEqual(noPid(on.read(ACTIVE)), veteran);
  third(`act.player(null, ${JSON.stringify(kept.pid)})`);
  assert.deepEqual(on.read(ACTIVE), kept);
  assert.deepEqual(records(Object.fromEntries(on.store)), { 7: noPid(kept), 10: veteran });
});

test("A switch cut off after any write loses no record", () => {
  const start = device({ [ACTIVE]: veteran });
  boot({ on: start })(add());
  const { on, app, rookieRecord } = pair(), before = on.steps.length;
  app(`switchTo("1")`);
  const adding = start.steps, switching = on.steps.slice(before);
  assert.deepEqual([adding.length, switching.length], [3, 4]);
  adding.forEach((store) => assert.deepEqual(records(store)[10], veteran));
  switching.forEach((store) => assert.deepEqual(records(store), { 7: noPid(rookieRecord), 10: veteran }));
});

test("A switch that runs out of space changes nothing", () => {
  for (const room of [0, 1, 2]) {
    const { on, app, id, rookieRecord } = pair();
    on.room = room;
    assert.equal(app(`switchTo("1")`), false, `${room} writes left`);
    assert.deepEqual([app.reloads, on.read(ACTIVE)], [0, rookieRecord]);
    assert.deepEqual(noPid(on.read(KEPT + 1)), veteran);
    assert.equal(on.getItem(KEPT + id), null);
    on.room = Infinity;
    app("save(true)");
    assert.deepEqual(records(Object.fromEntries(on.store)), { 7: noPid(rookieRecord), 10: veteran });
  }
  const alone = device({ [ACTIVE]: veteran });
  alone.room = 0;
  assert.equal(boot({ on: alone })(add()), false);
  assert.deepEqual([...alone.store.keys()], [ACTIVE]);
});

test("Two windows of one player keep the work of both", () => {
  for (const awake of [true, false]) {
    const on = device({ [ACTIVE]: veteran }), a = boot({ on }), b = boot({ on, hash: "me" });
    a(`mark("saved", 20, true); mark("known", 5, false); mark("done", 30, true); logAnswer(true, "word"); db.runs["exam-E2"].pos = 4; save(true)`);
    if (awake) {
      b.hear();
      assert.ok(b("has('saved', 20)"));
    }
    b(`mark("saved", 21, true); mark("retry", 4, false); logAnswer(false, "word"); logAnswer(true, "talk"); db.srs["E2.9.9"] = [0, 1]; save(true)`);
    a.hear();
    const now = on.read(ACTIVE), today = now.log[a("dateKey()")], at = awake ? "awake" : "asleep";
    assert.deepEqual([now.saved.sort(), now.known, now.retry, now.done], [[10, 20, 21], [], [], [1, 2, 30]], at);
    assert.deepEqual([today.q, today.ok, today.a], [3, 2, { word: [2, 1], talk: [1, 1] }], at);
    assert.deepEqual([now.runs["exam-E2"].pos, now.srs], [4, { "E2.0.0": [1, 20809], "E2.9.9": [0, 1] }], at);
    assert.deepEqual([now.me, now.sess, now.log["2026-12-22"]], [veteran.me, veteran.sess, veteran.log["2026-12-22"]], at);
    assert.deepEqual([plain(a("db")), plain(b("db"))], [now, now], at);
    // Both windows agree now, so neither writes again
    const writes = on.steps.length;
    a("save()"), b.hear(), b("save()"), a.hear();
    assert.equal(on.steps.length, writes, at);
  }
});

test("A record wiped or loaded in one window does not come back from another", async () => {
  const on = device({ [ACTIVE]: veteran }), a = boot({ on }), b = boot({ on });
  a("act.wipeNow()");
  b("save(true)");
  const wiped = on.read(ACTIVE);
  assert.deepEqual([wiped.me, wiped.saved, wiped.runs, wiped.log], [null, [], {}, {}]);
  a("act.import()");
  a.made.files = [{ text: async () => JSON.stringify({ app: "goal-to-goal", v: 1, db: { ...veteran, pid: "zz", extra: 1 } }) }];
  await a.made.onchange();
  b.hear();
  assert.deepEqual(plain(b("db.me")), veteran.me);
  assert.deepEqual([on.read(ACTIVE).pid, on.read(ACTIVE).extra, on.read(ACTIVE).saved], [undefined, undefined, [10]]);
  // A wipe also covers what the other window saved a moment ago
  b(`mark("saved", 30, true); save(true)`);
  a("act.wipeNow()");
  assert.deepEqual([on.read(ACTIVE).me, on.read(ACTIVE).saved, on.read(ACTIVE).dates], [null, [], []]);
});

test("A window left on the other player never writes over the new one", () => {
  const { on, id, rookieRecord } = pair(), old = boot({ on, hash: "words" }), asleep = boot({ on, hash: "me" }), app = boot({ on });
  asleep.show(false);
  app(`switchTo("1")`);
  const after = JSON.stringify([...on.store]);
  // Saving before the news arrives, the news itself, and a sleeping window that wakes up later
  old(`mark("saved", 99, true); save(true)`);
  old.hear();
  asleep.hear();
  asleep(`mark("saved", 98, true); save(true)`);
  assert.equal(JSON.stringify([...on.store]), after);
  assert.deepEqual([old.reloads, asleep.reloads], [1, 0]);
  asleep.show(true);
  assert.equal(asleep.reloads, 1);
  for (const w of [old, asleep]) {
    const again = w.reopened();
    assert.deepEqual([again("location.hash"), again("db.me.num")], ["#today", 10]);
    assert.equal(again.told(), "다른 창에서 10번 선수로 바꿨어요");
  }
  assert.deepEqual(on.read(KEPT + id), rookieRecord);
});

test("A window still running an older version cannot wipe out the player on the pitch", () => {
  const { on, app, id, rookieRecord } = pair();
  // versions without player switching write their whole record over whatever is there
  on.setItem(ACTIVE, JSON.stringify(veteran));
  app.hear();
  assert.equal(app.reloads, 1);
  assert.deepEqual(on.read(KEPT + id), rookieRecord);
  assert.deepEqual(records(Object.fromEntries(on.store)), { 7: noPid(rookieRecord), 10: veteran });
});

test("A player survives an older window that saves after the newer one has gone", () => {
  const { on, app, id, rookieRecord } = pair();
  // Leaving the page keeps a copy, and the next window to open on a good record clears it
  app.fire("pagehide");
  assert.deepEqual(on.read(KEPT + id), rookieRecord);
  assert.deepEqual(records(Object.fromEntries(on.store)), { 7: noPid(rookieRecord), 10: veteran });
  const late = { ...veteran, saved: [10, 11] };
  on.setItem(ACTIVE, JSON.stringify(late));
  assert.deepEqual(records(Object.fromEntries(on.store)), { 7: noPid(rookieRecord), 10: late });
});

test("The copy kept on leaving never brings back older or wiped work", () => {
  const { on, app, id } = pair(), asleep = boot({ on, hash: "me" });
  asleep.show(false);
  app(`mark("saved", 78, true); save(true)`);
  app(`switchTo("1")`);
  // Both windows still hold the other player when they close
  const after = JSON.stringify([...on.store]);
  app.fire("pagehide");
  asleep.fire("pagehide");
  assert.equal(JSON.stringify([...on.store]), after);
  assert.deepEqual(on.read(KEPT + id).saved, [77, 78]);
  boot({ on })(`switchTo(${JSON.stringify(id)})`);
  const back = boot({ on, hash: "me" });
  back.show(false);
  back.show(true);
  assert.deepEqual(on.read(KEPT + id).saved, [77, 78]);
  back("act.wipeNow()");
  back.show(false);
  assert.equal(on.read(KEPT + id), null);
  // One player alone needs no copy
  const one = boot({ saved: veteran });
  one.show(false);
  one.fire("pagehide");
  assert.deepEqual([...one.store.keys()], [ACTIVE]);
});

test("A broken active record leaves the resting players alone", () => {
  for (const broken of [undefined, "{", "null"]) {
    const { on, id, rookieRecord } = pair();
    on.setItem(KEPT + id, JSON.stringify(rookieRecord));
    broken === undefined ? on.removeItem(ACTIVE) : on.setItem(ACTIVE, broken);
    const app = boot({ on, hash: "me" });
    app("save()");
    assert.equal(app("db.me"), null);
    assert.deepEqual([noPid(on.read(KEPT + 1)), on.read(KEPT + id)], [veteran, rookieRecord]);
    assert.deepEqual(plain(app("roster().map((p) => p.num ?? null)")), [10, 7, null]);
    assert.match(app.shown(), /data-act="players"/);
  }
});

// The parts of the training screen that the app writes into
const stage = (app) => {
  for (const s of [".pl-in", ".pl-foot", ".pl-main", ".pl-clock", ".track", ".pl-foot [data-act=mockSheet]"]) app.play().parts[s] = element();
  return app;
};
const settle = () => new Promise((ok) => setTimeout(ok, 5));

test("An open half follows the other window", async () => {
  const on = device({ [ACTIVE]: { ...veteran, sess: null } }), a = stage(boot({ on })), b = stage(boot({ on }));
  const open = async (w) => {
    w(`location.hash = "#match/3"; render()`);
    await settle();
  };
  const steps = (w) => plain(w("P.steps.map((s) => s.t + (s.opts || s.s || s.w?.en))"));
  await open(a);
  a("nextStep()");
  // A window that missed the news finds out when it saves, and goes on from the step the first one reached
  await open(b);
  await settle();
  assert.deepEqual([a("P.i"), b("P.i"), steps(b)], [1, 1, steps(a)]);
  // One more step there moves this window to the same step
  b("nextStep()");
  a.hear();
  await settle();
  assert.deepEqual([a("P.i"), b("P.i"), steps(b)], [2, 2, steps(a)]);
  // Finishing there closes the training here, and the half is counted once
  b("P.over = true; endHalf(P, 3)");
  a.hear();
  await settle();
  assert.deepEqual([a("P"), a("location.hash"), a("run().pos"), a.told()], [null, "#today", 4, "다른 창에서 저장한 기록을 불러왔어요"]);
  assert.equal(on.read(ACTIVE).log[a("dateKey()")].h, 1);
  // A player switched elsewhere takes over this window, and the half waits for its own player
  a(`location.hash = "#match/4"; render()`);
  await settle();
  a("nextStep()");
  const sess = on.read(ACTIVE).sess;
  assert.equal(sess.i, 1);
  b.hear();
  b(add());
  a.hear();
  assert.equal(a.reloads, 1);
  a("nextStep()");
  assert.equal(on.read(ACTIVE).me.num, 7);
  assert.deepEqual(on.read(KEPT + 1).sess, sess);
  [a, b].forEach((w) => w("closePlay(true)"));
});

test("An open mock exam follows the other window", () => {
  const on = device({ [ACTIVE]: { ...veteran, me: { ...veteran.me, stage: "H" } } }), a = stage(boot({ on, hash: "exam" })), b = stage(boot({ on, hash: "exam" }));
  a("openMock(1)");
  a("M.answers[0] = 2; drawMockPick()");
  b.hear();
  b("openMock(1)");
  assert.deepEqual(plain(b("M.answers")), { 0: 2 });
  b("M.answers[1] = 1; M.i = 2; drawMock()");
  // Even a hidden window takes the answers at once, because it keeps saving the time
  a.show(false);
  a.hear();
  a("M.seconds = 5; keepMock()");
  assert.deepEqual([on.read(ACTIVE).attempt.answers, on.read(ACTIVE).attempt.i], [{ 0: 2, 1: 1 }, 2]);
  a.show(true);
  b.hear();
  b("endMock()");
  a.hear();
  assert.equal(a("M"), null);
  assert.equal(on.read(ACTIVE).attempt, undefined);
  a("keepMock()");
  assert.equal(on.read(ACTIVE).attempt, undefined);
  b("closeMock()");
});

test("Saving, loading and wiping a record touch only the player on the pitch", async () => {
  const { on, app, id } = pair();
  app(`act.export()`);
  assert.deepEqual([JSON.parse(app.file).db.me.num, app.made.download.startsWith("goal-to-goal-no7-")], [7, true]);
  app("act.import()");
  app.made.files = [{ text: async () => JSON.stringify({ app: "goal-to-goal", v: 1, db: { ...veteran, pid: "1", me: { ...veteran.me, num: 3 } } }) }];
  await app.made.onchange();
  assert.deepEqual([on.read(ACTIVE).pid, on.read(ACTIVE).me.num, on.read(ACTIVE).saved], [id, 3, [10]]);
  app("act.wipe()");
  assert.match(text(app.sheet()), /3번 선수의 기록을 모두 지울까요\?.*다른 선수의 기록은 그대로 남아요/);
  app("act.wipeNow()");
  assert.deepEqual([on.read(ACTIVE).pid, on.read(ACTIVE).me], [id, null]);
  assert.deepEqual(noPid(on.read(KEPT + 1)), veteran);
  // The wiped place is given up when another player comes on
  app(`act.player(null, "1")`);
  assert.deepEqual(plain(app.reopened()("roster().map((p) => p.num)")), [10]);
  assert.deepEqual([...on.store.keys()].sort(), [TEAM, ACTIVE]);
});

test("A record without a curriculum is put away too", async () => {
  // An old file can hold words or a level test but no curriculum and no training days
  for (const db of [{ known: [5, 6] }, { level: 3 }, { checks: { 25: 2 } }]) {
    const { on, app, id } = pair();
    app("act.import()");
    app.made.files = [{ text: async () => JSON.stringify({ app: "goal-to-goal", v: 1, db }) }];
    await app.made.onchange();
    app(`act.player(null, "1")`);
    const next = app.reopened(), [key] = Object.keys(db);
    assert.deepEqual(on.read(KEPT + id)?.[key], db[key], key);
    next("act.players()");
    assert.match(text(next.sheet()), /10번 · 초등부 지금 뛰고 있어요.*새 선수/);
    next(`act.player(null, "${id}")`);
    assert.deepEqual(plain(next.reopened()(`db.${key}`)), db[key]);
  }
});

test("Three players share a device, and the list says how to free a place", () => {
  const { on, app } = pair();
  app("act.players()");
  assert.match(text(app.sheet()), /10번 · 초등부.*7번 · 중등부 지금 뛰고 있어요.*선수 추가하기/);
  assert.equal(app(add({ ...rookie, num: 9, stage: "K" })), true);
  const full = boot({ on, hash: "start/new" });
  assert.equal(full("location.hash"), "#me");
  full("render(); act.players()");
  assert.match(text(full.sheet()), /3명이 모두 찼어요.*10번 · 초등부.*7번 · 중등부.*9번 · 유치부 지금 뛰고 있어요/);
  assert.doesNotMatch(full.sheet(), /addPlayer/);
  assert.match(text(full.shown()), /선수마다 내려받아 두세요/);
  full("act.wipeNow()");
  assert.match(full.shown(), /data-act="players"/);
  full("act.players()");
  assert.match(text(full.sheet()), /새 선수 지금 뛰고 있어요.*선수 추가하기/);
  // A wiped player picks a new curriculum in the same place
  full(`ob = null; start("new")`);
  assert.equal(full("!!ob.add"), false);
  assert.equal(on.read(TEAM).length, 3);
});

test("The goal scene plays on the first visit to home and on every refresh there", () => {
  const script = read("index.html").match(/<script>([^<]*g2g\.intro\.seen[^<]*)<\/script>/)[1];
  const plays = (hash, type, seen) => {
    const added = [], kept = new Map(seen ? [["g2g.intro.seen", "1"]] : []);
    vm.runInNewContext(script, {
      location: { hash }, performance: { getEntriesByType: () => [{ type }] }, matchMedia: () => ({ matches: false }), localStorage: { getItem: () => null },
      sessionStorage: { getItem: (k) => kept.get(k) ?? null, setItem: (k, v) => kept.set(k, v) },
      document: { documentElement: element(), head: { appendChild: (s) => added.push(s.src) }, createElement: () => ({}), querySelector: () => ({}) },
    });
    return added.length === 2;
  };
  for (const hash of ["", "#home"]) {
    assert.equal(plays(hash, "navigate", false), true);
    assert.equal(plays(hash, "reload", true), true);
    // Coming back to the same tab by address or by the back button goes straight to home
    assert.equal(plays(hash, "navigate", true), false);
    assert.equal(plays(hash, "back_forward", true), false);
  }
  for (const seen of [true, false]) for (const type of ["navigate", "reload"]) assert.equal(plays("#today", type, seen), false);
});

test("Every address opens a screen with a title, with and without a player", async () => {
  const pages = ["home", "today", "plan", "start", "start/new", "course", "stage/0", "lesson/25", "football", "calls", "news", "news/0", "words", "words/0", "exam", "sets/M", "toeic", "test", "play", "library", "me", "report", "review", "없는주소"];
  for (const saved of [undefined, player("K"), player("E2", "euro"), player("H"), player("U", "exam")])
    for (const hash of pages) {
      const app = boot({ saved, hash: encodeURI(hash) });
      await new Promise((ok) => setImmediate(ok));
      assert.match(app.shown(), /<h1/, `${saved?.me.stage || "new"} #${hash}`);
      assert.doesNotMatch(text(app.shown()), /undefined|NaN|\[object|null/, `${saved?.me.stage || "new"} #${hash}`);
    }
});
