// 단어 예문의 한국어 해석을 words.js와 단어 목록(books/vocabulary.csv)에 넣는 도구.
// 저장소 폴더에서 실행한다.
//
//   node tools/kr.cjs           묶음마다 해석이 있는 예문 수를 본다
//   node tools/kr.cjs list 1    1번 묶음에서 해석이 없는 예문을 tools/kr/band-1.txt 끝에 적는다
//   node tools/kr.cjs apply     tools/kr 폴더에 채운 해석을 words.js와 vocabulary.csv에 넣는다
//
// 묶음 번호는 0 초등 권장, 1 중·고 공통, 2 고등 확장, 3 축구, 4 생활·확장이다.
// 묶음 파일은 한 줄에 하나씩 "단어 번호 | 영어 예문 | 한국어 해석"으로 적는다.
// 해석을 비운 줄은 건너뛰고, 영어 예문이 words.js와 다르면 아무것도 바꾸지 않고 멈춘다.
const { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");
const root = join(__dirname, "..");
const dir = join(__dirname, "kr");
const wordFile = join(root, "words.js");
const csvFile = join(root, "books", "vocabulary.csv");

function readBatch(text, name = "") {
  return text
    .split(/\r?\n/)
    .map((line, i) => ({ line: line.trim(), at: `${name}:${i + 1}` }))
    .filter(({ line }) => line && !line.startsWith("#"))
    .map(({ line, at }) => {
      const [id, en, ko = "", ...rest] = line.split("|").map((x) => x.trim());
      if (!/^\d+$/.test(id) || !en || rest.length) throw new Error(`${at} 줄의 모양이 달라요: ${line}`);
      return { id: +id, en, ko, at };
    });
}

// 해석만 넣은 words.js 전체를 돌려준다. 단어의 번호와 순서, 다른 값은 그대로 둔다.
function applyRows(source, words, rows) {
  const lines = source.split("\n");
  const lineOf = new Map(lines.flatMap((line, i) => (/^\{"id":\d+,/.test(line) ? [[+line.match(/\d+/)[0], i]] : [])));
  const seen = new Set();
  const count = { added: 0, changed: 0, same: 0, empty: 0 };
  for (const { id, en, ko, at } of rows) {
    const w = words[id];
    if (!w || w.id !== id) throw new Error(`${at} ${id}번 단어가 없어요`);
    if (w.sample !== en) throw new Error(`${at} ${id}번(${w.en}) 예문이 words.js와 달라요\n  words.js: ${w.sample}\n  묶음 파일: ${en}`);
    if (seen.has(id)) throw new Error(`${at} ${id}번 단어가 두 번 나와요`);
    seen.add(id);
    if (!ko) {
      count.empty++;
      continue;
    }
    if (!/[가-힣]/.test(ko)) throw new Error(`${at} 해석에 한글이 없어요: ${ko}`);
    if (w.kr === ko) {
      count.same++;
      continue;
    }
    const sample = `"sample":${JSON.stringify(w.sample)}`;
    const old = sample + (w.kr === undefined ? "" : `,"kr":${JSON.stringify(w.kr)}`);
    const i = lineOf.get(id);
    if (i === undefined || !lines[i].includes(old)) throw new Error(`${at} words.js에서 ${id}번 줄을 찾지 못했어요`);
    lines[i] = lines[i].replace(old, () => `${sample},"kr":${JSON.stringify(ko)}`);
    count[w.kr === undefined ? "added" : "changed"]++;
  }
  return { text: lines.join("\n"), count };
}

// 자료실에서 내려받는 단어 목록. 축구 영어를 맨 앞에 둔다.
function toCsv({ words, sets, bands }) {
  const cell = (v) => (/[",\r\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
  const list = [3, 0, 1, 2, 4].flatMap((b) => words.filter((w) => w.band === b).sort((a, z) => (b === 3 ? a.day - z.day || a.seq - z.seq : 0)));
  const rows = list.map((w) => [
    bands[w.band],
    sets[w.g],
    String(w.day),
    w.en,
    w.ko,
    w.also.join(" / "),
    w.sample,
    w.kr || "",
    w.source ? `https://tatoeba.org/en/sentences/show/${w.source}` : "Goal-to-Goal",
    `https://leeandlee0713.github.io/Hyejun/#words/${w.band}?word=${w.id}`,
  ]);
  rows.unshift(["분류", "주제", "일차", "표제어", "뜻", "관련 표기", "예문", "예문 해석", "예문 출처", "웹에서 열기"]);
  return "\uFEFF" + rows.map((r) => r.map(cell).join(",") + "\r\n").join("");
}

const batches = () =>
  existsSync(dir)
    ? readdirSync(dir)
        .filter((f) => f.endsWith(".txt"))
        .sort()
        .flatMap((f) => readBatch(readFileSync(join(dir, f), "utf8"), f))
    : [];

function run([command, band]) {
  const book = require("../words");
  if (command === "list") {
    const b = Number(band);
    if (band === undefined || !book.bands[b]) throw new Error("묶음 번호를 0부터 4까지로 적어 주세요. 예: node tools/kr.cjs list 1");
    const has = new Set(batches().map((r) => r.id));
    const rest = book.words.filter((w) => w.band === b && !w.kr && !has.has(w.id));
    const file = join(dir, `band-${b}.txt`);
    if (rest.length) {
      mkdirSync(dir, { recursive: true });
      const before = existsSync(file) ? readFileSync(file, "utf8").replace(/\s*$/, "\n") : "";
      writeFileSync(file, before + rest.map((w) => `${w.id} | ${w.sample} | \n`).join(""));
    }
    return rest.length ? `${book.bands[b]}: 해석이 없는 예문 ${rest.length}개를 tools/kr/band-${b}.txt에 적었어요` : `${book.bands[b]}: 새로 적을 예문이 없어요`;
  }
  if (command === "apply") {
    const { text, count } = applyRows(readFileSync(wordFile, "utf8"), book.words, batches());
    writeFileSync(wordFile, text);
    delete require.cache[require.resolve("../words")];
    writeFileSync(csvFile, toCsv(require("../words")));
    return `새로 넣은 해석 ${count.added}개, 바꾼 해석 ${count.changed}개, 그대로인 해석 ${count.same}개, 비어 있는 줄 ${count.empty}개`;
  }
  return book.bands
    .map((name, b) => {
      const list = book.words.filter((w) => w.band === b);
      return `${b} ${name}: ${list.filter((w) => w.kr).length} / ${list.length}`;
    })
    .join("\n");
}

if (require.main === module) {
  try {
    console.log(run(process.argv.slice(2)));
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  }
}
module.exports = { readBatch, applyRows, toCsv };
