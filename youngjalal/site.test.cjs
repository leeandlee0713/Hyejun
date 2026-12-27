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
  for (const [,file] of read('index.html').matchAll(/<script defer src="\.\/([^"?]+)/g)) run(read(file));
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
          if (key !== 'id') assert.doesNotMatch(v,/\b(?:traveled|(?:May|July) \d{1,2}|color|elevator|sidewalk|restroom|dollars?)\b/);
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
  run('start([book.get("even")]); submit(round[0],round[0].options.findIndex(v => v !== round[0].correct))');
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
    assert.equal(run('location.hash'),'#vocab');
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
  run('location.hash="#home";render()');
  assert.doesNotMatch(run('main.innerHTML')+read('index.html'),/실전 퀴즈|오늘의 퀴즈/);
  assert.match(run('main.innerHTML'),/href="#vocab"/);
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

test('네 캐릭터가 생활 주제별 세 과제씩 맡으며 모든 문답과 예시에 음성이 있습니다', () => {
  const run = load();
  const {actors,scenes} = run('({actors, scenes})');
  const expected = new Set();
  const addClips = (id,n,lines) => {
    for (const line of lines) expected.add(`${id}-${n}-${line}.mp3`);
  };
  assert.equal(actors.length,4);
  assert.equal(scenes.length,15);
  assert.equal(new Set(scenes.map(s => s.id)).size,15);
  assert.equal(new Set(actors.map(a => a.habit)).size,4);
  assert.equal(new Set(actors.map(a => a.topic)).size,4);
  for (const a of actors) {
    assert.equal(scenes.filter(s => !s.club && s.actor === a.id).length,3);
    assert.ok(a.name && a.role && a.partner && a.habit && a.profile && a.anchor && a.hello);
    assert.ok(a.demo.question && a.demo.meaning && a.demo.same && a.demo.reverse);
    assert.ok(read('cast.svg').includes(`id="${a.id}"`));
    addClips(a.id,1,['hello','q','same','reverse']);
    run(`location.hash="#phrases/${a.topic}"; render()`);
    assert.ok(run('main.innerHTML').includes(`href="#roleplay/${a.id}"`));
    run(`location.hash="#roleplay/${a.id}"; render()`);
    assert.ok(run('main.innerHTML').includes(a.hello));
    for (const style of ['same','reverse']) {
      run(`roleplay.handle({dataset:{roleAction:"style",style:"${style}"}})`);
      assert.equal(run('main.innerHTML').match(/data-scene=/g).length,3);
      for (const s of scenes) assert.equal(run('main.innerHTML').includes(s.title),!s.club && s.actor === a.id);
    }
  }
  for (const s of scenes) {
    assert.ok(s.title && s.setting && actors.some(a => a.id === s.actor));
    assert.equal(s.turns.length,4);
    assert.ok(s.ending.length===2 && s.ending.every(Boolean));
    expected.add(s.id+'-end.mp3');
    for (const [i,t] of s.turns.entries()) {
      assert.match(t.question,/\?$/);
      assert.ok(t.meaning && t.clues.length === 2 && t.clues.every(Boolean));
      assert.ok(t.reply.same.split(' ').length > t.reply.reverse.split(' ').length);
      addClips(s.id,i+1,['q','same','reverse']);
      for (const mode of ['same','reverse']) {
        if (i>=2) assert.ok(t.reply[mode].toLowerCase().includes(t.focus.toLowerCase()));
        if (i!==0) continue;
        const choices = run(`replyChoices(scenes.find(s=>s.id==="${s.id}").turns[${i}],"${mode}")`);
        assert.equal(choices.length,3);
        assert.equal(new Set(choices).size,3);
        assert.ok(choices.includes(t.reply.same) && choices.includes(t.reply.reverse));
        assert.ok(choices.includes(t.mismatch[mode]));
      }
    }
  }
  const dir = path.join(__dirname,'voices');
  for (const id of run('Object.keys(clubRoles)')) {
    addClips('intro-'+id,1,['hello','q','same','reverse']);
    for(let n=1;n<=5;n++) addClips('discuss-'+id,n,['q',...actors.map(a=>a.id)]);
  }
  assert.equal(expected.size,298);
  assert.deepEqual(new Set(fs.readdirSync(dir).filter(name=>name.endsWith('.mp3'))),expected);
  const phraseAudio = run("expressions.flatMap(p=>[p.id+'-en.mp3',p.id+'-cue.mp3'])");
  assert.deepEqual(new Set(fs.readdirSync(path.join(dir,'phrases'))),new Set(phraseAudio));
  for (const f of phraseAudio) expected.add('phrases/'+f);
  assert.equal(expected.size,458);
  for (const file of expected) assert.ok(fs.statSync(path.join(dir,file)).size>5000,file);
});

test('형식별 대화 기록은 한 과제로 집계하며 예전 백업을 읽고 잘못된 기록은 거부합니다', () => {
  const run = load();
  run(`const restore = roles => parseBackup(JSON.stringify({format:'youngjalal.backup.v1',data:{...progress,roles}}))`);
  assert.equal(run('Object.keys(restore(undefined).roles).length'),0);
  run('progress = restore({present:{same:0, reverse:2}}); save(); stats()');
  assert.equal(run('readProgress().roles.present.reverse'),2);
  assert.equal(run('readProgress().roles.present.same'),0);
  assert.match(run('sheet.innerHTML'),/1 \/ 15/);
  for (const value of [null,[],{fake:{same:2}},{present:{}},{present:{bad:1}},
    {present:{same:-1}},{present:{same:5}},{present:{reverse:'2'}}]) {
    assert.throws(()=>run(`restore(${JSON.stringify(value)})`));
  }
});

test('두 과정에서 여섯 주제로 이동하고 원서 3편은 같은 독서 모임으로 연결됩니다', () => {
  const run=load();
  for (const [name,children] of [['academic',['grad','bbc','read']],['practical',['travel','school','club']]]) {
    run(`location.hash="#${name}";render()`);
    const html=run('main.innerHTML');
    for (const id of children) {
      assert.ok(html.includes(`href="#${id}"`));
      run(`location.hash="#${id}";render()`);
      assert.equal(run('trackOf(page)'),name);
      assert.doesNotMatch(run('main.innerHTML'),/undefined|\[object Object\]/);
    }
  }
  const lessons=run('readings');
  assert.equal(lessons.length,8);
  assert.equal(new Set(lessons.map(r=>r.id)).size,8);
  for (const r of lessons) {
    assert.ok(r.question && r.note && r.sample && r.lines[r.answer]);
    assert.ok(r.lines.every(line=>line.length===3 && line.every(Boolean)));
    run(`location.hash="#${r.course}/${r.id}";render()`);
    const html=run('main.innerHTML');
    assert.ok(html.includes(r.title));
    assert.equal(html.match(/data-evidence=/g).length,r.lines.length);
    if (r.course==='read') {
      assert.equal(new URL(r.url).hostname,'www.gutenberg.org');
      assert.ok(html.includes('#discuss/'+r.id));
      assert.ok(run(`scenes.some(s=>s.club && s.id==='${r.id}')`));
    }
    if (r.course==='bbc') {
      assert.equal(new URL(r.url).hostname,'www.bbc.com');
      assert.ok(html.includes('영잘알 작성'));
    }
    if (r.next) assert.ok(run(`[...subjects,...assignments].some(s=>s.id==='${r.next[0].split('/')[1]}')`));
  }
});
test('기사 분석은 소수점과 문장 경계를 구분하고 태그를 이스케이프합니다',()=>{
  const run=load();
  const s=run(`articleSentences('According to the council, 51.9% voted. However, this may change.')`);
  assert.equal(s.length,2);
  assert.equal(s[0].clues[1].words[0],'51.9%');
  assert.deepEqual(Array.from(s.flatMap(r=>r.clues.map(c=>c.name))),['출처','수치','가능성','대조']);
  run(`$('#article').value='<img src=x onerror=alert(1)> He said 23 people came.'; analyseArticle()`);
  assert.doesNotMatch(run("$('#sentences').innerHTML"),/<img/);
  assert.match(run("$('#sentences').innerHTML"),/<mark>said<\/mark>/);
});
test('대화 120개와 회화 80개를 연습하고 복습일·목표·오답을 구분합니다',()=>{
  const run=load();
  assert.equal(run('practiceCards.size'),200);
  assert.equal(run("practiceQueue('teacher').every(k=>book.get(k).topic==='teacher')"),true);
  run(`const key='pride:2:reverse';recordPractice(key,false);recordPractice(key,false)`);
  assert.equal(run('training().done.length'),1);
  assert.equal(run('practiceQueue()[0]'),'pride:2:reverse');
  assert.equal(run('practiceQueue().length'),4);
  run('recordPractice(key,true); recordPractice(key,true)');
  assert.equal(run('training().memory[key].level'),1);
  assert.equal(run('training().memory[key].due'),run('dayNumber()+1'));
  assert.equal(run('dueCards().length'),0);
  run('training().memory[key].due=dayNumber();progress.training.day--;');
  assert.equal(run('training().done.length'),0);
  run('recordPractice(key,true)');
  assert.equal(run('training().memory[key].due'),run('dayNumber()+3'));
  assert.equal(run(`written("I’d like one!")===written("i'd  like one.")`),true);
  assert.equal(run(`written("one")===written("none")`),false);
});
test('학습 백업은 필기와 대화 중간 기록을 보존하고 잘못된 새 필드를 거부합니다',()=>{
  const run=load();
  run(`const loadPatch = patch=>parseBackup(JSON.stringify({format:'youngjalal.backup.v1',data:{...progress,...patch}}));
    const oldV = loadPatch({training:undefined,notes:undefined,analysed:undefined});
    training().resume={scene:"present",style:"reverse",marks:[true,false]};
    progress.notes.pride='My interpretation';
    progress.analysed=['pride'];recordPractice('present:1:reverse',false);`);
  assert.equal(run('oldV.training.goal'),8);
  assert.deepEqual(run('loadPatch({})'),run('progress'));
  for(const patch of ['{notes:{none:2}}','{notes:{alice:"a".repeat(1601)}}','{analysed:["missing"]}',
    '{training:null}','{training:{...training(),goal:0}}','{training:{...training(),done:["missing"]}}',
    '{training:{...training(),memory:{findCharger:{level:7,due:0}}}}',
    '{training:{...training(),resume:{scene:"present",style:"same",marks:[true,2]}}}']) {
    assert.throws(()=>run(`loadPatch(${patch})`));
  }
});

test('별자리 네 역할은 책마다 다섯 가지 서로 다른 답변을 순서대로 연습합니다',()=>{
  const run=load();
  assert.deepEqual(Array.from(run('actors'),a=>a.en).sort(),['Gemini','Leo','Pisces','Virgo']);
  assert.deepEqual(Array.from(run('discussionSteps'),s=>s[0]),['Opinion','Reason','Example','Qualification','Conclusion']);
  for (const key of ['id','name','symbol','trait','persona','stem']) {
    assert.equal(run(`new Set(actors.map(a=>a.${key})).size`),4);
  }
  for (const [old,id] of Object.entries(run('previousActors'))) {
    run(`location.hash='#roleplay/${old}';render()`);
    assert.equal(run('location.hash'),'#roleplay/'+id);
  }
  for (const id of ['pride','alice','holmes']) {
    run(`location.hash='#discuss/${id}'; render()`);
    const html=run('main.innerHTML');
    const prompts=run('discussions.'+id);
    assert.equal(prompts.length,5);
    assert.ok(prompts.every(p=>p.length===2 && p.every(Boolean)));
    for(const a of run('actors')){
      assert.ok(html.includes('#discuss/'+id+'/'+a.id));
      const replies=run(`talkModels.${id}.${a.id}`);
      assert.equal(replies.length,5);
      assert.ok(replies.every(text=>run(`validDiscussionResponse(${JSON.stringify(text)})`)));
    }
    for(let i=0;i<5;i++) assert.equal(run(`new Set(Object.values(talkModels.${id}).map(lines=>lines[${i}])).size`),4);
  }
});
test('독서 토론 필기는 책과 역할별로 분리하며 빈 답변을 완료 처리한 백업을 거부합니다',()=>{
  const run=load();
  run(`const bookBackup = rows => parseBackup(JSON.stringify({format:'youngjalal.backup.v1',data:{...progress,discussions:rows}}));
    const draft=newDiscussion();draft.answers[0]="I think so.";draft.checked[0]=true;
    progress = bookBackup({'pride:leo':draft,'pride:virgo':newDiscussion()})`);
  assert.equal(run('discussionCount("pride:leo")'),1);
  assert.equal(run('discussionCount("pride:virgo")'),0);
  assert.throws(()=>run(`bookBackup({'pride:other':draft})`));
  assert.throws(()=>run(`draft.answers[0]='';bookBackup({'pride:leo':draft})`));
  assert.throws(()=>run(`bookBackup({'pride:leo':{answers:['A long answer'],checked:[true]}})`));
});

test('독서 토론의 하루 목표는 답변 단계별로 한 번만 오르고 새 과정도 검색됩니다',()=>{
  const run=load();
  run(`countToday("pride:virgo:0");countToday("pride:virgo:0");countToday("pride:virgo:1");save(true)`);
  assert.equal(run('readProgress().training.done.length'),2);
  run('location.hash="#search";render()');
  for (const [query,route] of [['버고','roleplay/virgo'],['오만과 편견','discuss/pride'],['dissertation','grad/finding'],['Brexit','bbc/vote']]){
    run(`$('.searchbox input').value='${query}';listResults()`);
    assert.ok(run("$('#related-courses').innerHTML").includes('#'+route));
  }
});

test('어휘 280개 모두 예문과 영국식 음성이 있고 어근별 짝과 접사를 복원할 수 있습니다', () => {
  const run=load();
  const words=run('lexicon');
  assert.equal(words.length,280);
  assert.equal(new Set(words.map(v=>v.id)).size,280);
  assert.equal(new Set(words.map(v=>v.en)).size,280);
  assert.equal(new Set(words.map(v=>v.example)).size,280);
  const voiceDir=path.join(__dirname,'voices','vocabulary');
  assert.deepEqual(new Set(fs.readdirSync(voiceDir)), new Set(words.map(v=>v.id+'.mp3')));
  for (const level of ['exam','grad','mind']) assert.equal(run(`wordList('${level}').length`),60);
  assert.equal(run('new Set(feelings.map(row=>row[1])).size'),10);
  for (const v of words) {
    assert.ok(v.en && v.ko && v.translation && v.answer && v.example,v.id);
    assert.match(v.id,/^[a-z-]+$/);
    assert.equal(v.before+v.answer+v.after,v.example);
    assert.doesNotMatch(v.example,/[[\]]|undefined/);
    assert.ok(fs.statSync(path.join(voiceDir,v.id+'.mp3')).size>5000,v.id);
    if (!v.parts) {
      assert.ok(v.group && v.tip && v.answer.trim(),v.id);
      if (v.level==='master') assert.ok(v.family && v.en===v.answer.toLowerCase(),v.id);
      if (v.anchor) assert.ok(v.cue,v.id);
      assert.match(v.tip,/(다|오)\.$/,v.id);
      continue;
    }
    const [prefix,stem,suffix]=v.parts;
    assert.ok(stem && v.root && v.extra && (prefix || suffix),v.id);
    assert.equal(v.parts.join(''),v.en);
    assert.equal(v.answer.toLowerCase(),v.en);
    assert.ok(!prefix || run(`prefixes['${prefix}']`),v.id);
    assert.ok(!suffix || run(`suffixes['${suffix}']`),v.id);
    assert.equal(run(`vocabulary.get('${v.partner}').partner`),v.id);
    assert.notEqual(run(`vocabulary.get('${v.partner}').level`),v.level);
    assert.equal(run(`wordQueue('pair',['${v.id}'])[1].id`),v.partner);
    assert.doesNotMatch(run(`wordAnalysis(vocabulary.get('${v.id}'))`),/undefined/);
    assert.match(v.translation,/(다|오)\.$/);
  }
  assert.deepEqual(Array.from(run("vocabulary.get('invisible').parts")),['in','vis','ible']);
  assert.equal(run("vocabulary.get('unpredictable').parts[2]"),'able');
  assert.equal(run("wordQueue('mind',['group-0','q-weigh'])[0].id"),'weigh-mind');
  assert.equal(run("wordQueue('pair',['missing']).length"),0);
});

test('어휘 복습은 같은 날 중복으로 집계하지 않고 어려운 표현부터 제시합니다',()=>{
  const run=load();
  run(`const term=vocabulary.get('invisible');gradeWord(term,false);wordState(term.id).saved=true;save()`);
  assert.equal(run("wordQueue('all',[])[0].id"),'invisible');
  assert.equal(run("wordList('due').length"),1);
  run('gradeWord(term,true);gradeWord(term,true)');
  assert.equal(run('training().done.length'),1);
  assert.equal(run("wordList('due').length"),0);
  assert.equal(run('readProgress().words.invisible.due'),run('dayNumber()+1'));
  assert.equal(run("wordList('saved').length"),1);
  assert.equal(run('wordCount()'),1);
  assert.equal(run("trackOf('recite')"),'vocab');
  assert.equal(run("trackOf('word')"),'vocab');
});

test('18개 쓰기 과제는 초안과 수정본을 구별하며 지문별 기록과 연결됩니다',()=>{
  const run=load();
  assert.equal(run('writingIds.size'),18);
  for (const course of ['grad','bbc','read']) assert.equal(run(`writingTasks.filter(t=>t.course==='${course}').length`),6);
  for (const t of run('writingTasks')) {
    assert.ok(t.title && t.source && t.brief && t.hint && t.model);
    assert.equal(t.checks.length,2);
    assert.ok(t.checks.every(c=>c.endsWith('니다.')),t.id);
    assert.ok(run(`readyDraft(writingTasks.find(t=>t.id==='${t.id}').model)`));
    run(`location.hash='#write/${t.id}';render()`);
    assert.ok(run('main.innerHTML').includes(t.brief));
    assert.equal(run("$('#read-model').disabled"),true);
  }
  assert.equal(run('readings.every(r=>writingIds.has(r.id))'),true);
  assert.equal(run("trackOf('write')"),'academic');
  assert.equal(run("changedDraft('This is a short sentence.', '  This is  a short sentence.  ')"),false);
  assert.equal(run("changedDraft('This is a short sentence.', 'This is a more precise sentence.')"),true);
  assert.equal(run("readyDraft('가나다라마')"),false);
});

test('새 백업은 구두 점검과 수정본을 복원하고 잘못된 완료 기록을 거부합니다',()=>{
  const run=load();
  run(`const backupOutput=patch=>parseBackup(JSON.stringify({format:'youngjalal.backup.v1',data:{...progress,...patch}}));
    const sampleWriting={reviewed:true,revision:'This small sample may limit the findings.',checks:[true,true],done:true};
    const spokenBook=newDiscussion();
    spokenBook.checked[0]=spokenBook.oral[0]=true;
    const spokenAnswer='pride:leo:0';
    const good=backupOutput({spoken:[spokenAnswer],discussions:{'pride:leo':spokenBook},
       notes:{finding:'This small sample limits the findings.'},writing:{finding:sampleWriting}});
    const legacy=backupOutput({words:undefined,writing:undefined,spoken:undefined,attempts:1,correct:1,
       quick:{id:'even',day:dayNumber(),options:book.get('even').options,answer:book.get('even').options[0]}})`);
  assert.equal(run('legacy.quick.id'),'even');
  assert.equal(run('legacy.spoken.length'),0);
  assert.equal(run('good.writing.finding.done'),true);
  assert.equal(run('good.discussions["pride:leo"].oral[0]'),true);
  assert.equal(run("validActivity('write:finding') && validActivity('word:invisible') && validActivity(spokenAnswer)"),true);
  for (const patch of [
    '{spoken:["not-real"]}','{spoken:[spokenAnswer,spokenAnswer]}','{writing:{finding:sampleWriting}}',
    '{notes:good.notes,writing:{finding:{...sampleWriting,revision:good.notes.finding}}}',
    '{notes:good.notes,writing:{finding:{...sampleWriting,checks:[true,false]}}}',
    '{words:{invisible:{saved:false,note:"",level:1,due:null}}}',
    '{words:{invisible:{saved:true,note:"x".repeat(501),level:1,due:0}}}',
    '{training:{...training(),done:["word:unknown"]}}','{training:{...training(),done:["write:unknown"]}}',
    '{discussions:{"pride:leo":{...spokenBook,oral:[true]}}}'
  ]) assert.throws(()=>run('backupOutput('+patch+')'),/Invalid backup/);
});

test('네 출발 표현은 각각 다른 20개 표현으로 확장되고 같은 장면에서 두 개씩 비교합니다',()=>{
  const run=load();
  assert.equal(run('wordList("master").length'),20);
  assert.equal(run('wordList("focus").length'),84);
  assert.equal(run('new Set(focusWords.map(v=>v.id)).size'),84);
  assert.equal(run('challengeWords.length'),100);
  assert.deepEqual(Array.from(run('wordQueue("start",[])'),v=>v.id),['hindsight','bias','torn','chuffed']);
  for (const path of run('focusPaths')) {
    const id=JSON.stringify(path.id);
    assert.equal(run(`focusWords.filter(v=>v.anchor===${id}).length`),21);
    const set=run(`wordQueue("focus",[${id}])`);
    assert.equal(set.length,5);
    assert.equal(set[0].id,path.id);
    assert.ok(set.every(v=>v.anchor===path.id && v.cue && v.tip));
    const prompts=run(`wordQueue("contrast",[${id}]).map(v=>challengePrompt(v,true))`);
    assert.equal(prompts.length,2);
    assert.equal(prompts[0].title,prompts[1].title);
    assert.notEqual(prompts[0].answer,prompts[1].answer);
    for (const q of prompts) {
      assert.ok(q.line && q.answer && q.hint && q.detail);
      assert.equal(q.line.toLowerCase().includes(q.answer.toLowerCase()),false);
    }
  }
  assert.deepEqual(Array.from(run('wordQueue("contrast",["hindsight"])'),v=>v.en),['hindsight bias','outcome bias']);
  assert.equal(run('wordQueue("contrast",["missing"]).length'),0);
});

test('아는 표현은 복습·추천에서 빠지고 보관, 필기, 이전 진도는 복구할 수 있습니다',()=>{
  const run=load();
  run(`const v=vocabulary.get("hindsight");
    gradeWord(v,false);
    Object.assign(wordState(v.id),{saved:true,note:"I knew it all along."});
    setKnown(v.id,true);
    const restoreWords=words=>parseBackup(JSON.stringify({format:'youngjalal.backup.v1',data:{...progress,words}}));
    progress=restoreWords(progress.words)`);
  assert.equal(run('wordList("known").length'),1);
  assert.equal(run('wordList("due").length'),0);
  assert.equal(run('wordList("saved").length'),1);
  assert.equal(run('wordQueue("start",[]).length'),3);
  assert.equal(run('wordQueue("focus",["hindsight"]).some(w=>w.id===v.id)'),false);
  assert.equal(run('readProgress().words.hindsight.note'),'I knew it all along.');
  assert.throws(()=>run('restoreWords({hindsight:{...wordState(v.id),known:"yes"}})'),/Invalid backup/);
  run('setKnown(v.id,false)');
  assert.equal(run('wordList("known").length'),0);
  assert.equal(run('wordList("due")[0].id'),'hindsight');
  assert.equal(run('wordQueue("start",[]).length'),4);
  assert.equal(run('training().done.length'),1);
});
