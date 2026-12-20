// Run from the repository root with node --test tools/content.test.cjs
const assert = require("node:assert/strict");
const test = require("node:test");
const { readFileSync, statSync } = require("node:fs");
const { join } = require("node:path");
const { words, topics } = require("../words");
const { units } = require("../lessons");
test("Listening passages have audio files, including shared scripts", () => {
  const clips = new Set();
  bank.forEach((q, i) => {
    if (!q.listen || clips.has(q.passage)) return;
    clips.add(q.passage);
    const f = join(
      __dirname,
      "../audio",
      "listen-" + String(i).padStart(3, "0") + ".mp3",
    );
    assert.ok(statSync(f).size > 10000);
  });
  assert.equal(clips.size, 52);
});
const bank = require("node:vm").runInNewContext(
  readFileSync(join(__dirname, "../exam.js"), "utf8") + "\nexam",
);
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
  topics.forEach((_, i) =>
    assert.equal(
      soccer.filter((w) => w.day === i + 1 && w.kr && w.g === i + 13).length,
      15,
    ),
  );
});
test("Lessons keep stable IDs and valid word references", () => {
  for (let l = 0; l < 7; l++)
    assert.equal(units.filter((u) => u.l === l && u.c !== 3).length, 30);
  assert.equal(units.filter((u) => u.c === 3).length, 12);
  units.forEach((u, i) => {
    assert.equal(u.id, i);
    assert.equal(new Set([u.y, u.x, u.z]).size, 3);
    if (u.vocab)
      assert.ok(u.vocab[2].length && u.vocab[2].every((id) => words[id]));
    if (u.size) assert.ok(u.size >= 180);
  });
});
test("Three papers have 17 listening and 28 written items, with distinct questions", () => {
  assert.equal(bank.length, 180);
  assert.equal(
    new Set(bank.map((q) => q.q + "\n" + q.passage)).size,
    bank.length,
  );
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
