// Run from the repository root with node --test tools/content.test.cjs
const assert = require("node:assert/strict");
const test = require("node:test");
const vm = require("node:vm");
const { existsSync, readFileSync, readdirSync, statSync } = require("node:fs");
const { join } = require("node:path");
const root = join(__dirname, "..");
const read = (f) => readFileSync(join(root, f), "utf8");
const { words, topics } = require("../words");
const { units } = require("../lessons");
const { readBatch, applyRows, toCsv } = require("./kr.cjs");
const bank = vm.runInNewContext(read("exam.js") + "\nexam");
const LEVELS = {}, GRAM = {};
for (const f of readdirSync(join(root, "data"))) vm.runInNewContext(read("data/" + f), { window: { LEVELS, GRAM } });
const days = (L) => LEVELS[L].weeks.flatMap((w) => w.days);
const hangul = /[가-힣]/;

test("Listening passages have audio files, including shared scripts", () => {
  const clips = new Set();
  bank.forEach((q, i) => {
    if (!q.listen || clips.has(q.passage)) return;
    clips.add(q.passage);
    assert.ok(statSync(join(root, "audio", "listen-" + String(i).padStart(3, "0") + ".mp3")).size > 10000);
  });
  assert.equal(clips.size, 52);
});
test("All headwords have an example containing the word or its teaching spelling", () => {
  const aliases = {
    livingroom: "living room",
    advertize: "advertise",
    oversea: "overseas",
  };
  assert.equal(words.length, 3170);
  words.forEach((w, i) => {
    assert.equal(w.id, i);
    assert.ok(w.ko && w.en && w.spoken);
    const word = (aliases[w.en] || w.en).toLowerCase();
    assert.ok(w.sample.toLowerCase().includes(word), w.en);
  });
  assert.deepEqual(
    [0, 1, 2, 3, 4].map((b) => words.filter((w) => w.band === b).length),
    [800, 1200, 1000, 135, 35],
  );
});
test("Football vocabulary is arranged in topics with Korean translations", () => {
  const soccer = words.filter((w) => w.band === 3);
  assert.equal(new Set(soccer.map((w) => w.en)).size, 135);
  assert.equal(topics.length, 9);
  topics.forEach((_, i) => assert.equal(soccer.filter((w) => w.day === i + 1 && w.kr && w.g === i + 13).length, 15));
});
test("Every example has a Korean translation, and the word list file matches words.js", () => {
  words.forEach((w) => {
    assert.ok(hangul.test(w.kr || ""), w.id + " " + w.en);
    assert.doesNotMatch(w.kr, /[<>&]/, w.id + " " + w.en); // 화면에 HTML로 그대로 들어간다
    assert.doesNotMatch(w.sample, /\[[A-Z]\]|_{2,}/, w.id + " " + w.en);
  });
  assert.equal(read("books/vocabulary.csv"), toCsv(require("../words")));
});
test("The translation tool changes nothing but the translation, and stops when the English differs", () => {
  const source = read("words.js"), before = source.split("\n"), w = words.find((x) => x.band === 1);
  const row = (en, ko) => readBatch(`${w.id} | ${en} | ${ko}`);
  const lines = applyRows(source, words, row(w.sample, "시험으로 넣은 해석이에요.")).text.split("\n");
  const changed = lines.filter((line, i) => line !== before[i]);
  assert.equal(lines.length, before.length);
  assert.equal(changed.length, 1);
  const { kr, ...rest } = JSON.parse(changed[0].replace(/,$/, "")), { kr: _, ...was } = w;
  assert.equal(kr, "시험으로 넣은 해석이에요.");
  assert.deepEqual(rest, was);
  assert.throws(() => applyRows(source, words, row("Another sentence.", "다른 문장이에요.")), /예문이 words.js와 달라요/);
  assert.throws(() => applyRows(source, words, row(w.sample, "no Korean")), /한글이 없어요/);
  for (const f of readdirSync(join(root, "tools/kr"))) assert.equal(applyRows(source, words, readBatch(read("tools/kr/" + f), f)).text, source, f + " is not in words.js yet. Run node tools/kr.cjs apply");
});
test("Lessons keep stable IDs and valid word references", () => {
  for (let l = 0; l < 7; l++) assert.equal(units.filter((u) => u.l === l && u.c !== 3).length, 30);
  assert.equal(units.filter((u) => u.c === 3).length, 12);
  units.forEach((u, i) => {
    assert.equal(u.id, i);
    assert.equal(new Set([u.y, u.x, u.z]).size, 3);
    if (u.vocab) assert.ok(u.vocab[2].length && u.vocab[2].every((id) => words[id]));
    if (u.size) assert.ok(u.size >= 180);
  });
});
test("Three papers have 17 listening and 28 written items, with distinct questions", () => {
  assert.equal(bank.length, 180);
  assert.equal(new Set(bank.map((q) => q.q + "\n" + q.passage)).size, bank.length);
  for (let i = 0; i < 3; i++) {
    const paper = bank.slice(12 + 45 * i, 57 + 45 * i);
    assert.ok(paper.every((q, i) => q.listen === i < 17));
  }
  bank.forEach((q) => {
    assert.equal(new Set([q.y, ...q.opts]).size, 5);
    assert.ok(q.why && q.passage && q.q);
    if (q.lesson) assert.ok(units[q.lesson]);
  });
});
test("Every stage has 8 weeks of 5 training days with new words", () => {
  assert.deepEqual(Object.keys(LEVELS).sort(), ["E1", "E2", "H", "K", "M", "U"]);
  for (const L in LEVELS) {
    assert.equal(LEVELS[L].weeks.length, 8, L);
    LEVELS[L].weeks.forEach((w) => assert.ok(w.t && w.days.length === 5, L + " " + w.t));
    const all = days(L).flatMap((d) => d.w);
    assert.equal(all.length, L === "K" ? 80 : 160, L);
    if (L !== "K") assert.equal(new Set(all.map((w) => w.en)).size, 160, L + " repeats a word");
    all.forEach((w) => {
      assert.ok(w.en && hangul.test(w.ko) && w.s && hangul.test(w.k), L + " " + w.en);
      const form = (w.f || w.en).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      assert.match(w.s, new RegExp("(^|[^A-Za-z])" + form + "(?![A-Za-z])", w.f ? "" : "i"), L + " " + w.en);
    });
  }
});
test("Sentence days and practice days have one clear answer and a reason", () => {
  const options = (o, a, where) => {
    assert.ok(o.length >= 3 && new Set(o.map((x) => x.toLowerCase())).size === o.length, where + " options");
    if (a !== undefined) assert.ok(o[a] !== undefined, where + " answer");
  };
  for (const L of ["E1", "E2", "M", "H", "U"])
    days(L).forEach((d, i) => {
      const at = `${L} day ${i + 1}`;
      assert.equal(!!d.p, i % 2 === 0, at);
      assert.equal(!!d.x, i % 2 === 1, at);
      if (d.p) {
        assert.equal(d.p.e.length, 3, at);
        assert.equal(d.p.b.s.split("____").length, 2, at);
        options(d.p.b.o, undefined, at);
        assert.ok(hangul.test(d.p.b.why) && d.p.r.s && d.p.r.k, at);
      } else if (d.x.items)
        d.x.items.forEach((q) => {
          options(q.o, undefined, at);
          assert.ok(hangul.test(q.why), at);
        });
      else {
        options(d.x.o, d.x.a, at);
        assert.ok(d.x.p && hangul.test(d.x.k) && d.x.q && hangul.test(d.x.why), at);
        if (d.x.kind === "listen") assert.equal(d.x.p.split("\n").length, d.x.k.split("\n").length, at + " lines");
      }
    });
});
test("Every grammar unit has 5 examples of each kind, with one right answer and a key point behind it", () => {
  const { grammar, gramLevels } = vm.runInNewContext(read("grammar.js") + "\n({ grammar, gramLevels })"), seen = new Set();
  assert.deepEqual(Object.keys(GRAM).map(Number), [...gramLevels.keys()]);
  grammar.forEach((g, i) => {
    const kinds = GRAM[g.l][i], used = new Set();
    g.c.forEach(([t, d, ex, keep], n) => {
      assert.ok(hangul.test(t) && hangul.test(d) && ex.length, `${i}.${n + 1}`);
      ex.forEach(([en, ko]) => assert.ok(en.split("*").length % 2 === 1 && !hangul.test(en) && hangul.test(ko), `${i}.${n + 1} ${en}`));
      if (keep !== undefined) assert.ok(keep.split(", ").length > 1 && keep.split(", ").every((w) => /^[a-zA-Z]/.test(w)), `${i}.${n + 1} words`);
    });
    assert.deepEqual(Object.keys(kinds), ["daily", "foot", "exam", "toeic"], "unit " + i);
    for (const k in kinds) {
      assert.equal(kinds[k].length, 5, `${i} ${k}`);
      kinds[k].forEach(([s, ko, right, other, why, point], n) => {
        const at = `${i} ${k} ${n + 1}`, spots = [...s.matchAll(/\[(.+?)\]/g)].map((m) => m[1]), talk = k === "daily" || k === "foot";
        const opts = spots.length ? spots : [right, ...other];
        assert.equal(s.split("____").length, spots.length ? 1 : 2, at);
        assert.equal(opts.length, talk ? 3 : 4, at);
        assert.equal(new Set(opts.map((o) => o.toLowerCase())).size, opts.length, at + " repeats an option");
        assert.equal(opts.filter((o) => o === right).length, 1, at);
        if (spots.length) assert.ok(other.length === 1 && other[0] !== right, at + " needs one correction");
        // A blank that opens a sentence takes capital letters
        if (/(^|\n|[.?!] )____/.test(s)) assert.ok(opts.every((o) => /^[A-Z]/.test(o)), at + " capitals");
        assert.equal(s.split("\n").length, talk ? 2 : 1, at + " lines");
        assert.equal(ko.split("\n").length, s.split("\n").length, at + " lines in Korean");
        assert.ok(hangul.test(ko) && hangul.test(why), at);
        assert.ok(g.c[point - 1], at + " key point");
        used.add(point);
        assert.ok(!seen.has(s), at + " is asked twice");
        seen.add(s);
      });
    }
    assert.equal(used.size, g.c.length, `unit ${i}: a key point is never practised`);
  });
  assert.equal(seen.size, 640);
});
test("The offline list holds every file a page needs, and nothing that is missing", () => {
  const files = vm.runInNewContext(read("sw.js") + "\nfiles", { self: { addEventListener() {} } });
  assert.equal(new Set(files).size, files.length);
  files.filter((f) => f !== "./").forEach((f) => assert.ok(existsSync(join(root, f)), f + " is missing"));
  const html = read("index.html"), css = read("style.css");
  const need = new Set(
    [...html.matchAll(/(?:src|href)="\.\/([^"#]+)"/g), ...css.matchAll(/url\(["']?\.\/([^"')]+)/g)].map((m) => m[1]).filter((f) => !f.startsWith("books/")),
  );
  readdirSync(join(root, "data")).forEach((f) => need.add("data/" + f));
  readdirSync(join(root, "assets/3d")).forEach((f) => need.add("assets/3d/" + f));
  for (const f of readdirSync(root)) if (f.endsWith(".js") && f !== "sw.js") need.add(f);
  need.forEach((f) => assert.ok(files.includes(f), f + " is not saved for offline use"));
});
test("Every published version can read the version line of the next one", () => {
  assert.match(read("sw.js"), /^const version = "[\d.]+";/m);
});
test("Addresses printed in the PDF books still open", () => {
  const app = read("app.js");
  for (const page of ["football", "words", "lesson", "stage", "home", "course", "news", "exam", "play", "test", "library", "me"]) assert.match(app, new RegExp("\\b" + page + "\\b[,:]"), page);
  assert.match(app, /q\.get\("day"\)/);
  assert.match(app, /q\.get\("topic"\)/);
  assert.match(app, /q\.get\("word"\)/);
});
