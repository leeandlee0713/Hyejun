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
    document, window:{addEventListener(){}, scrollTo(){}}, location:{hash:'',replace(hash){this.hash=hash; run('render()');}},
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
  run('location.hash="#quiz/all"; render()');
  assert.equal(run('round.length'),4);
  assert.equal(run('round.some(q => q.p.topic === "lexis")'),false);
  assert.equal(run('new Set(round.map(q => q.p.topic)).size'),4);
  run('const q = round[0]; submit(q,q.options.findIndex(s => s !== q.correct))');
  assert.equal(run('readProgress().mistakes[0]'),run('q.p.id'));
  run('start([q.p]); submit(round[0], round[0].options.indexOf(q.correct))');
  assert.equal(run('readProgress().mistakes.length'),0);
  assert.equal(run('streak()'),1);
});
test('통합 검색은 대소문자, 공백, 어포스트로피에 관계없이 대사와 교정 과제를 찾는다', () => {
  const run = load();
  run('location.hash="#study/search"; render()');
  for (const [input,expected] of [['휴대폰충전기','phone charger'],['Im LOOKING for',"I'm looking for a small souvenir."],['boardings','보도문 속 인용과 검증'],['reviewers agreed','Not all vs. None']]) {
    run(`$('.searchbox input').value=${JSON.stringify(input)}; listResults();`);
    assert.ok(run("$('#results').innerHTML").includes(expected),input);
  }
});
test('이전 사이트의 저장 키나 서비스 워커 없이 로컬 정적 자산을 불러온다', () => {
  const run = load();
  assert.equal(run('storageKey'),'youngjalal.v1');
  const files = [...read('index.html').matchAll(/(?:src|href)="(\.[^"]+)"/g),
                 ...read('style.css').matchAll(/url\("([^"]+)"\)/g)];
  for (const [,file] of files) assert.ok(fs.existsSync(path.join(__dirname,file.split("?")[0])),file);
  assert.doesNotMatch(read('app.js'), /serviceWorker|localStorage\.clear/);
});

test('심화 30개, 문단 4개, 문장 10개, 회화 80개의 필수 필드와 문체를 확인합니다', () => {
  const run = load();
  const fields = {
    units: 'id topic en ko distinction boundary a b prompt options why ref',
    workshops: 'id title brief source model checks audience audience2 alternative rationale',
    edits: 'id title brief source model checks',
    expressions: 'id topic group speaker listener en ko cue translation tip'
  };
  const counts = {units:30, workshops:4, edits:10, expressions:80};
  for (const [table, keys] of Object.entries(fields)) {
    const rows = run(table);
    assert.equal(rows.length,counts[table]);
    assert.equal(new Set(rows.map(p => p.id)).size,rows.length);
    for (const row of rows) {
      for (const key of keys.split(' ')) {
        const values = [row[key]].flat();
        assert.ok(values.length && values.every(v => typeof v === 'string' && v.trim()),row.id + '/' + key);
        for (const v of values) {
          assert.doesNotMatch(v,/\b(?:travelled|\d{1,2} (?:May|July))\b/);
          if (table === 'expressions' && ['ko','translation'].includes(key)) continue;
          for (const [,word] of v.matchAll(/([가-힣]+)[.?!]/gu)) {
            assert.match(word,/(?:니다|니까|십시오)$/,row.id + '/' + word);
          }
        }
      }
    }
  }
  assert.doesNotMatch(read('app.js') + read('index.html'),/[가-힣]요[.?]/u);
});

test('참고 URL 30개와 퀴즈 104개의 정답 및 보기 구성을 확인합니다', () => {
  const run = load();
  const answers = [
    'inferred','discrete','militates against','credible','historical','elicit',
    'Not all three agreed.','I needn’t have taken a taxi.','in case',
    'The five who arrived early received a guide.','had reviewed','did the panel acknowledge',
    'In contrast','Even if','If anything','namely','In other words','lest',
    'Participants scored higher than nonparticipants.','suggest',
    'No alarm was audible in the available recording.','consistent with',
    '60% of respondents agreed.','reported','by','aim to','brought forward',
    'resending','we could have another day','pending'
  ];
  for (const [i,p] of run('units').entries()) {
    const url = new URL(run(`reference("${p.ref}")`).match(/href="([^"]+)"/)[1]);
    assert.equal(url.protocol,'https:');
    assert.ok(['dictionary.cambridge.org','www.phrasebank.manchester.ac.uk'].includes(url.hostname));
    assert.match(url.pathname,/^\/(?:[a-z]+(?:-[a-z]+)*\/)*[a-z]+(?:-[a-z]+)*\/?$/);
    assert.equal(p.options[0],answers[i],p.id);
  }
  const questions = run('[...quizUnits, ...expressions].map(question)');
  assert.equal(questions.length,104);
  for (const q of questions) {
    assert.equal(q.options.length,3);
    assert.equal(new Set(q.options).size,3);
    assert.equal(q.correct,q.p.options?.[0] || q.p.ko);
    assert.equal(q.options.filter(v => v === q.correct).length,1);
    if (q.p.speaker) {
      assert.equal(q.prompt,`A(${q.p.speaker})의 말은 무슨 뜻입니까?\nA. ${q.p.en}\nB. ${q.p.cue}`);
    }
  }
});

test('이전 검색 주소와 범위 필터가 전체 124개를 표시합니다', () => {
  const run = load();
  run('location.hash="#study/search"; render()');
  assert.equal(run('location.hash'),'#search');
  for (const [filter,n] of Object.entries({all:124,study:30,edit:14,phrases:80})) {
    run(`searchFilter='${filter}'; listResults()`);
    assert.equal(run("$('#results').innerHTML").match(/class="row"/g).length,n);
  }
});

test('퀴즈 제목은 제출 후에만 표시하며 중복 제출을 집계하지 않습니다', () => {
  const run = load();
  run('start([book.get("even")])');
  assert.match(run('main.innerHTML'),/aria-label="현재 문제 보관함에 저장"/);
  run('submit(round[0],round[0].options.indexOf("Even if")); submit(round[0],0)');
  assert.match(run('main.innerHTML'),/aria-label="Even if vs\. Even though 보관함에 저장"/);
  run('submit(quick,quick.options.findIndex(v => v !== quick.correct))');
  assert.equal(run('readProgress().attempts'),2);
  assert.equal(run('readProgress().correct'),1);
});

test('기존 ID를 변환하고 손상된 백업은 거부합니다', () => {
  const run = load();
  run(`const old = [...legacyIds.keys()];
    const data = normalizeProgress({saved:old,learned:old,mistakes:old,drafts:{cause:"draft"}});
    const backup = patch => parseBackup(JSON.stringify({format:'youngjalal.backup.v1',data:{...data,...patch}}));`);
  for (const key of ['saved','learned','mistakes']) {
    assert.deepEqual(run(`data.${key}`),run('[...legacyIds.values()]'));
  }
  assert.deepEqual(run('backup({})'),run('data'));
  for (const patch of [{correct:1},{attempts:-1},{days:['today']},{edited:['seat']},
    {saved:['unknown']},{quick:{}},{drafts:{cause:12}},{drafts:{cause:'x'.repeat(2401)}}]) {
    assert.throws(() => run(`backup(${JSON.stringify(patch)})`));
  }
});

test('여행과 학교의 네 주제만 남고 각각 20개 새 대화로 연습합니다', () => {
  const run = load();
  assert.deepEqual(Array.from(run('topics'),t => [t.group,t.name,t.speaker]),[
    ['여행','물건 사기','손님'],['여행','길 찾기','여행객'],
    ['학교','선생님이 많이 쓰는 표현','선생님'],['학교','학생이 많이 쓰는 표현','학생']
  ]);
  assert.equal(run('new Set(expressions.map(p => p.en)).size'),80);
  assert.equal(run('expressions.some(p => retiredIds.has(p.id))'),false);
  for (const t of run('topics')) {
    assert.equal(Object.keys(t.rows).length,20);
    run(`location.hash="#phrases/${t.id}"; render()`);
    assert.equal(run("$('#results').innerHTML").match(/class="row"/g).length,20);
    run(`location.hash="#quiz/${t.id}"; render()`);
    assert.equal(run('round.length'),5);
    assert.ok(run(`round.every(q => q.p.topic === "${t.id}")`));
  }
  run('location.hash="#search"; render(); searchFilter="phrases"');
  for (const term of ['여행','학교']) {
    run(`$('.searchbox input').value="${term}"; listResults()`);
    assert.equal(run("$('#results').innerHTML").match(/class="row"/g).length,40);
  }
});

test('남아 있는 예전 링크와 보관함, 오답, 홈에서도 어휘 문제가 출제되지 않습니다', () => {
  const run = load();
  for (const route of ['#quiz','#quiz/lexis','#quiz/item/imply','#quiz/item/seat']) {
    run(`location.hash="${route}"; render()`);
    assert.equal(run('location.hash'),'#quiz');
    assert.doesNotMatch(run('main.innerHTML'),/어휘와 뉘앙스|#quiz\/lexis/);
  }
  run('location.hash="#study/lexis"; render(); lesson(book.get("imply"))');
  assert.match(run('sheet.innerHTML'),/Imply vs\. Infer/);
  assert.doesNotMatch(run('sheet.innerHTML') + run("$('.result-heading').innerHTML"),/#quiz\//);
  for (const key of ['saved','learned','mistakes']) {
    run(`progress.${key}=["imply","seat","even","restroom"]; location.hash="#quiz/${key}"; render()`);
    assert.deepEqual(Array.from(run('round'),q => q.p.id).sort(),['even','restroom']);
    run('start(pool)');
    assert.equal(run('round.length'),2);
  }
  for (let i=0; i<30; i++) {
    run(`progress.start=dayNumber()-${i}; quickQuiz()`);
    assert.notEqual(run('quick.p.topic'),'lexis');
  }
});

test('이전 회화의 ID는 백업에 보존하되 목록이나 새 진도에는 표시하지 않습니다', () => {
  const run = load();
  run(`const archive = [...retiredIds];
    const old = {...progress, saved:[...archive,"imply"], learned:archive, mistakes:[...archive,"imply"]};
    progress = parseBackup(JSON.stringify({format:"youngjalal.backup.v1",data:old}));
    save(); stats()`);
  assert.equal(run('archive.length'),80);
  assert.equal(run('readProgress().learned.length'),80);
  assert.equal(run('collection("learned").length'),0);
  assert.equal(run('collection("mistakes").length'),0);
  assert.equal(run('collection("saved").length'),1);
  assert.match(run('sheet.innerHTML'),/0 \/ 80/);
  run('location.hash="#phrases/food"; render()');
  assert.equal(run('location.hash'),'#phrases');
});
