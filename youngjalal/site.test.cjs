const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

function load() {
  const store = new Map();
  const elements = new Map();
  const document = {
    querySelector(key) {
      if (!elements.has(key)) elements.set(key, {
        innerHTML: '', value: '', dataset: {}, focus() {}, addEventListener() {},
        showModal() { this.open = true; }, close() { this.open = false; },
        contains() { return false; }
      });
      return elements.get(key);
    },
    querySelectorAll() { return []; }, addEventListener() {}
  };
  const context = vm.createContext({
    document, window:{addEventListener(){}, scrollTo(){}}, location:{hash:''},
    localStorage:{getItem:k => store.get(k), setItem:(k,v) => store.set(k,v)}
  });
  const run = code => vm.runInContext(code,context);
  for (const file of ['phrases.js','advanced.js','app.js']) run(read(file));
  return run;
}
test('수업 키가 고유하고 각 분야의 예문, 보기, 풀이, 참고 링크가 있다', () => {
  const run = load();
  assert.equal(run('book.size'),run('units.length + expressions.length'));
  assert.equal(run('subjects.length'),5);
  for (const {id} of run('subjects')) assert.ok(run(`units.filter(p => p.topic === "${id}").length`) >= 6);
  for (const p of run('units')) {
    assert.ok([p.a,p.b].every(row => row.length === 2 && row.every(Boolean)));
    assert.ok(p.prompt && p.why && p.boundary && p.distinction);
    assert.equal(new Set(p.options).size,3);
    assert.match(run(`reference("${p.ref}")`),/href="https:\/\//);
    assert.equal(run(`question(book.get("${p.id}")).correct`),p.options[0]);
  }
});
test('모든 회화에는 양쪽 대사와 번역이 있고, 같은 주제에서 보기 3개가 달라야 한다', () => {
  const run = load();
  for (const topic of run('topics')) {
    const rows = Object.values(topic.rows);
    assert.ok(rows.length >= 3 && rows.every(row => row.length === 5 && row.every(Boolean)));
    assert.equal(new Set(rows.map(row => row[1])).size,rows.length);
  }
});
test('교정 초안 키는 과제마다 다르며 비교 수업이 존재한다', () => {
  const run = load();
  const assignments = run('assignments');
  assert.equal(new Set(assignments.map(e=>e.id)).size,assignments.length);
  for (const e of assignments) {
    assert.ok(run(`book.get("${e.id}").a`));
    assert.ok(e.brief && e.source && e.model && e.checks.length >= 2);
    if (e.audience) assert.ok(e.alternative && e.audience2 && e.rationale);
    run(`location.hash="#edit/${e.id}"; render()`);
    assert.ok(run('main.innerHTML').includes(e.source));
  }
});
test('홈 추천과 수업 및 회화 상세가 전부 열린다', () => {
  const run = load();
  run('for (const id of featured) if (!book.has(id)) throw Error(id)');
  for (const p of run('[...book.values()]')) {
    run(`lesson(book.get("${p.id}"))`);
    assert.ok(run('sheet.innerHTML').includes(p.en));
    run('sheet.close()');
  }
});
test('종합 퀴즈는 분야별 한 문제씩 뽑고, 오답은 맞히면 사라진다', () => {
  const run = load();
  run('start(units)');
  assert.equal(run('new Set(round.map(q => q.p.topic)).size'),5);
  run('const q = round[0]; submit(q,q.options.findIndex(s => s !== q.correct))');
  assert.equal(run('readProgress().mistakes[0]'),run('q.p.id'));
  run('start([q.p]); submit(round[0], round[0].options.indexOf(q.correct))');
  assert.equal(run('readProgress().mistakes.length'),0);
  assert.equal(run('streak()'),1);
});
test('통합 검색은 대소문자, 공백, 어포스트로피에 관계없이 대사와 교정 과제를 찾는다', () => {
  const run = load();
  run('location.hash="#study/search"; render()');
  for (const [input,expected] of [['귀리우유','oat milk'],['Im ON my way',"I\'m on my way."],['boardings','보도문 속 인용과 검증'],['reviewers agreed','Not all vs. None']]) {
    run(`$('.searchbox input').value=${JSON.stringify(input)}; listResults();`);
    assert.ok(run("$('#results').innerHTML").includes(expected),input);
  }
});
test('이전 사이트의 저장 키나 서비스 워커 없이 로컬 정적 자산을 불러온다', () => {
  const run = load();
  assert.equal(run('storageKey'),'youngjalal.v1');
  const files = [...read('index.html').matchAll(/(?:src|href)="(\.[^"]+)"/g),
                 ...read('style.css').matchAll(/url\("([^"]+)"\)/g)];
  for (const [,file] of files) assert.ok(fs.existsSync(path.join(__dirname,file)),file);
  assert.doesNotMatch(read('app.js'), /serviceWorker|localStorage\.clear/);
});
