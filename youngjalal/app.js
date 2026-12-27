'use strict';
const $ = selector => document.querySelector(selector);
const main = $('#content');
const sheet = $('dialog');
const book = new Map([...units, ...expressions].map(p => [p.id, p]));
const topicName = id => [...subjects,...topics].find(t => t.id === id)?.name;
const paths = {
  chart: '<path d="M4 20h16M6 16v-4m6 4V4m6 12V8" stroke-width="2.3"/>',
  spark: '<path d="M10 3Q9 11 2 12q7 1 8 9 1-8 8-9-7-1-8-9Z" fill="currentColor" stroke-width="1.2"/><path d="M19 2v6m-3-3h6"/>',
  search: '<circle cx="10.6" cy="10.6" r="7.3"/><path d="m16 16 5 5"/>',
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  right: '<path d="m9 5 7 7-7 7"/>',
  left: '<path d="m15 5-7 7 7 7"/>',
  sound: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 8.5a5.5 5.5 0 0 1 0 7M19 5.5a9.5 9.5 0 0 1 0 13"/>',
  mark: '<path d="M7 3.5h10a2 2 0 0 1 2 2V21l-7-4.5L5 21V5.5a2 2 0 0 1 2-2Z"/>',
  check: '<path d="m5 12 4.6 4.6L19.5 6.5"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  flame: '<path fill="#ff7735" stroke="none" d="M11 1C16 3 17 8 17 10c1.2-.5 1.8-1.6 2-3 6 9-.5 16-7 16-7 0-11-6-8-13 1 1.4 2 2 2.5 2C6 7 12 6 11 1"/><path fill="#ffce52" stroke="none" d="M12.5 12c.7 3 4 4 3.3 7.5-1 4.5-8 3.5-7.6-.8.1-2.8 3.7-4.2 4.3-6.7"/>'
};
function icon(name, size = 22) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}
function art(tile, pro = false) {
  return `<i class="art ${pro ? 'pro' : ''}" aria-hidden="true" style="background-position:${tile % 3 * 50}% ${Math.floor(tile / 3) * (pro ? 100 : 50)}%"></i>`;
}
function dayNumber(now = new Date()) {
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000;
}
const storageKey = 'youngjalal.v1';
function readProgress() {
  let data;
  try { data = JSON.parse(localStorage.getItem(storageKey)); } catch {}
  const ids = key => Array.isArray(data?.[key]) ? [...new Set(data[key].filter(id => book.has(id)))] : [];
  return {
    start: Number.isInteger(data?.start) ? data.start : dayNumber(),
    saved: ids('saved'), learned: ids('learned'), mistakes: ids('mistakes'),
    days: Array.isArray(data?.days) ? data.days.filter(Number.isInteger) : [],
    quick: data?.quick, drafts: data?.drafts || {}, edited: ids('edited')
  };
}
let progress = readProgress();
let noticeTimer;
function notify(message) {
  const el = $('#notice');
  (sheet.open ? sheet : document.body).append(el);
  el.textContent = message;
  el.classList.add('visible');
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => el.classList.remove('visible'), 2100);
}
function save(studied = false) {
  if (studied && !progress.days.includes(dayNumber())) progress.days.push(dayNumber());
  try { localStorage.setItem(storageKey, JSON.stringify(progress)); }
  catch { notify('이 브라우저에서는 기록이 창을 닫을 때까지만 유지돼요.'); }
}
function streak() {
  const active = new Set(progress.days);
  let d = dayNumber(), total = 0;
  if (!active.has(d)) d--;
  while (active.has(d--)) total++;
  return total;
}
function renderHeader() {
  $('#actions').innerHTML = `<a class="icon search" href="#study/search" aria-label="통합 검색">${icon('search',24)}</a>
    <a class="icon" href="#saved" aria-label="내 보관함" ${page === 'saved' ? 'aria-current="page"' : ''}>${icon('mark',23)}</a>
    <button class="profile" data-action="stats">${icon('chart',19)}내 학습</button>`;
}
function speakButton(id, cue = "en") {
  return `<button class="icon sound" data-action="speak" data-id="${id}" data-cue="${cue}"
    aria-label="${cue === 'cue' ? '상대방 말' : cue === 'en' ? book.get(id).en : '예문 ' + cue.toUpperCase()} 듣기">${icon('sound',22)}</button>`;
}
function bookmark(id) {
  const on = progress.saved.includes(id);
  return `<button class="icon mark" data-action="mark" data-id="${id}" aria-pressed="${on}"
    aria-label="${book.get(id).en} 보관함에 저장">${icon('mark')}</button>`;
}
function toggleSaved(id) {
  const saved = progress.saved;
  if (saved.includes(id)) saved.splice(saved.indexOf(id), 1);
  else saved.unshift(id);
  notify(saved.includes(id) ? '내 보관함에 저장했어요.' : '내 보관함에서 뺐어요.');
  save();
  document.querySelectorAll(`.mark[data-id="${id}"]`).forEach(el => el.setAttribute('aria-pressed', saved.includes(id)));
  if (page === 'saved') listResults();
}

let voice;
function stopSpeaking() {
  if (!voice) return;
  voice = null;
  window.speechSynthesis.cancel();
  $('.speaking')?.classList.remove('speaking');
}
function speak(button) {
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return notify('이 브라우저에서는 음성 재생을 지원하지 않아요.');
  const wasPlaying = button.classList.contains('speaking');
  stopSpeaking();
  if (wasPlaying) return;
  const p = book.get(button.dataset.id);
  const text = p[button.dataset.cue];
  const line = new SpeechSynthesisUtterance(Array.isArray(text) ? text[0] : text.replace(' vs. ', ' versus '));
  line.lang = 'en-US';
  line.rate = 0.88;
  const voices = speechSynthesis.getVoices();
  const english = voices.find(v => v.lang === 'en-US') || voices.find(v => v.lang.startsWith('en'));
  if (english) line.voice = english;
  voice = line;
  button.classList.add('speaking');
  line.onend = line.onerror = event => {
    if (voice !== line) return;
    button.classList.remove('speaking');
    voice = null;
    if (event.type === 'error') notify('재생할 수 없어요. 기기의 영어 음성 설정을 확인해 주세요.');
  };
  speechSynthesis.speak(line);
}


let page, section, slide = 0;
const featured = ['imply','even','scope','deadline','discreet','historic','case','commit','attribute','mitigate','elicit','evidence','credible','move','hedge'];
const dayOffset = () => Math.max(0, dayNumber() - progress.start);
function hero() {
  const p = book.get(featured[(dayOffset() + slide) % featured.length]);
  return `<div class="hero-copy">
    <div class="label">${icon('spark',18)}오늘의 뉘앙스</div>
    <div class="line" aria-live="polite">
      <h1 lang="en" class="${p.en.length > 18 ? 'long' : ''}">${p.en.replace(' vs. ', ' <i>vs.</i> ')}</h1>
      ${speakButton(p.id)}
    </div>
    <p>${p.ko}</p>
    <div class="hero-actions">
      <button class="primary" data-action="open" data-id="${p.id}">예문으로 비교하기 ${icon('arrow',19)}</button>
      ${bookmark(p.id)}
    </div>
  </div>
  <div class="slider">
    <button data-action="prev" aria-label="이전 비교">${icon('left',17)}</button>
    <span><b>${slide + 1}</b> / 5</span>
    <button data-action="next" aria-label="다음 비교">${icon('right',17)}</button>
  </div>`;
}
function cards(pro) {
  return `<div class="topics ${pro ? '' : 'basic'}">${(pro ? subjects : topics).map(t =>
    `<a href="#${pro ? 'study' : 'phrases'}/${t.id}" style="background:${t.color}">
      <strong>${t.name}</strong><span>${pro ? units.filter(p => p.topic === t.id).length + '개 수업' : '표현 ' + Object.keys(t.rows).length + '개'}</span>${art(t.tile,pro)}
    </a>`).join('')}</div>`;
}
function list(items, excerpts = new Map()) {
  return items.map(p => `<div class="row">
    <button class="row-text" data-action="open" data-id="${p.id}">
      <small>${topicName(p.topic)}</small>
      <strong lang="en">${p.en}</strong>${progress.learned.includes(p.id) ? '<span class="done" aria-label="학습 완료">' + icon('check',15) + '</span>' : ''}
      <span>${excerpts.get(p.id) || p.ko}</span>
    </button>
    ${speakButton(p.id)}${bookmark(p.id)}
  </div>`).join('');
}
function heading(title, url, link) {
  return `<div class="section-heading"><h2>${title}</h2>
    <a href="#${url}">${link} ${icon('right',16)}</a></div>`;
}
function home() {
  const picks = ['anything','neednt','absence','request','cause','aspect','restate','move','pending','consistent'];
  const suggestions = [0,1,2].map(i => book.get(picks[(dayOffset() + i) % picks.length]));
  main.innerHTML = `<section class="hero" aria-label="오늘의 뉘앙스">${hero()}</section>
    <section class="block">${heading('분야별 학습','study','전체 보기')}${cards(true)}</section>
    <div class="columns block">
      <section>${heading('추천 심화 학습','study/all','전체 보기')}
        <div class="panel picks">${list(suggestions)}</div>
      </section>
      <section>${heading('오늘의 퀴즈','quiz','더 풀기')}
        <div class="panel" id="quick">${quickQuiz()}</div>
      </section>
    </div>`;
}
function shiftSlide(direction) {
  stopSpeaking();
  slide = (slide + direction + 5) % 5;
  $('.hero').innerHTML = hero();
  $(direction > 0 ? '.slider button:last-child' : '.slider button:first-child').focus({preventScroll:true});
}
function tabs(items, active, route) {
  return `<div class="tabs">${items.map(([key, label]) =>
    `<a href="#${route}/${key}" ${active === key ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</div>`;
}
function library() {
  const saved = page === 'saved', pro = page === 'study', search = pro && section === 'search';
  const groups = saved ? [['saved','저장한 항목'],['mistakes','오답 노트'],['learned','학습한 항목']]
    : [['all','전체'], ...(pro ? subjects : topics).map(t => [t.id,t.name])];
  const selected = groups.find(([key]) => section === key) || groups[0];
  main.innerHTML = `<section class="sub">
    <h1>${search ? '통합 검색' : saved ? '내 보관함' : pro ? '심화 학습' : '일상 회화'}</h1>
    ${page === 'phrases' && !section ? '<div class="conversation">여덟 가지 상황에서 만나는<br>생활 영어 80문장</div>' : ''}
    <label class="searchbox">${icon('search')}
    <input type="search" aria-label="영어나 한국어로 검색" placeholder="${search ? '수업, 교정 과제, 회화에서 검색' : '영어나 한국어로 검색'}" autocomplete="off"></label>
    ${search ? '' : !saved && !section ? cards(pro) : tabs(groups, selected[0], page)}
    <div class="result-heading"></div><div class="panel" id="results"></div>
  </section>`;
  $('.searchbox input').addEventListener('input', listResults);
  listResults();
  if (search) $('.searchbox input').focus();
}
function normalize(text) {
  return text.toLowerCase().replace(/[^a-z0-9가-힣]/g, '');
}
function listResults() {
  const query = normalize($('.searchbox input').value);
  const saved = page === 'saved';
  const key = ['learned','mistakes'].includes(section) ? section : 'saved';
  const all = page === 'phrases' ? expressions : section === 'search' ? [...book.values()] : units;
  const source = saved ? progress[key].map(id => book.get(id)) : all.filter(p => !topicName(section) || p.topic === section);
  const excerpts = new Map();
  const matches = s => s && normalize(s).includes(query);
  const items = source.filter(p => {
    if (!query || [topicName(p.topic),p.en,p.ko].some(matches)) return true;
    const line = [p.a,p.b,p.cue,p.translation,p.tip,p.distinction,p.boundary].flat().find(matches);
    if (line) excerpts.set(p.id,line);
    return !!line;
  });
  const results = section === 'search' && query ? assignments.filter(e =>
    [e.title,e.source,e.brief,e.audience,e.model,e.alternative,e.rationale].some(matches)) : [];
  const tasks = results.map(e => `<a class="row" href="#edit/${e.id}"><div class="row-text">
    <small>영문 교정</small><strong>${e.title}</strong><span>${matches(e.source) ? e.source : [e.model,e.alternative,e.rationale].some(matches) ? '교정 예시와 해설에서 찾았습니다.' : e.brief}</span>
    </div>${icon('right',20)}</a>`).join('');
  const tiles = $('.sub .topics');
  if (tiles) tiles.hidden = !!query;
  const group = saved ? key : topicName(section) ? section : page === 'phrases' ? 'phrases' : 'all';
  $('.result-heading').innerHTML = `<h2 aria-live="polite">${query ? '검색 결과' : topicName(section) || '전체'} <em>${items.length + results.length}</em></h2>
    ${!query && items.length && section !== 'search' ? `<a href="#quiz/${group}">퀴즈로 연습하기 ${icon('right',16)}</a>` : ''}`;
  const empty = query ? '검색 결과가 없습니다. 다른 말로 검색해 보세요.' :
    {saved:'다시 볼 수업이나 표현 옆의 북마크를 눌러 보세요.',learned:'수업에서 학습 완료를 누르면 여기에 모입니다.',mistakes:'다시 풀어야 할 문제가 없습니다.'}[key];
  $('#results').innerHTML = tasks + list(items, excerpts) || `<div class="empty">${empty}<a href="#${key === 'mistakes' ? 'quiz' : 'study'}">${key === 'mistakes' ? '퀴즈 풀기' : '수업 둘러보기'} ${icon('arrow',18)}</a></div>`;
}

const refs = {
  d: ['Cambridge Dictionary', 'https://dictionary.cambridge.org/dictionary/english/'],
  g: ['English Grammar Today', 'https://dictionary.cambridge.org/grammar/british-grammar/'],
  p: ['Academic Phrasebank', 'https://www.phrasebank.manchester.ac.uk/']
};
function reference(ref) {
  const [type, slug] = ref.split(':');
  const [title, base] = refs[type];
  return `<a target="_blank" rel="noopener noreferrer" class="ref" href="${base + slug}${type === 'p' ? '/' : ''}">더 읽기 · ${title} ↗</a>`;
}
function showDialog(title, tag, contents) {
  stopSpeaking();
  if (sheet.contains($('#notice'))) document.body.append($('#notice'));
  sheet.innerHTML = `<div class="modal-head"><span>${tag}</span>
    <button class="icon" data-action="close" aria-label="닫기" autofocus>${icon('close',24)}</button></div>
    <h2 id="dialog-title">${title}</h2>${contents}`;
  sheet.showModal();
  sheet.scrollTop = 0;
}
function lesson(p) {
  const example = (line, cue) => `<div class="example"><div><strong lang="en">${line[0]}</strong>
    <p>${line[1]}</p></div>${speakButton(p.id,cue)}</div>`;
  const content = p.a ? `<p class="intro">${p.distinction}</p>${example(p.a,'a')}${example(p.b,'b')}
    <h3>해석할 때 주의할 점</h3><p>${p.boundary}</p>${reference(p.ref)}`
    : `<p class="intro">${p.ko}</p>${example([p.cue,p.translation],'cue')}${example([p.en,p.ko],'en')}
      <h3>이럴 때 씁니다</h3><p>${p.tip}</p>`;
  const done = progress.learned.includes(p.id);
  showDialog(p.en,topicName(p.topic),`${content}
    <div class="controls">${bookmark(p.id)}
      ${p.a && page !== 'quiz' ? `<a class="secondary" href="#quiz/item/${p.id}">확인 문제</a>` : ''}
      <button class="primary" data-id="${p.id}" data-action="learn">${icon('check',18)} ${done ? '복습 완료' : '학습 완료'}</button>
    </div>`);
}
function stats() {
  const n = units.filter(p => progress.learned.includes(p.id)).length;
  showDialog('내 학습','학습 기록',`<p class="streak">${icon('flame',24)} 연속 학습 ${streak()}일 · 총 ${progress.days.length}일</p>
    ${[['study','심화 학습',n,units.length],['edit','영문 교정',progress.edited.length,assignments.length],['phrases','일상 회화',progress.learned.length-n,expressions.length]]
      .map(([url,title,count,max]) => `<a class="progress" href="#${url}">${title} <span>${count} / ${max}</span><progress max="${max}" value="${count}"></progress></a>`).join('')}
    <p>수업을 완료하거나 문제를 풀면 학습일로 기록됩니다. 기록과 작성한 초안은 이 브라우저에만 저장됩니다.</p>
    <div class="controls"><a class="secondary" href="#saved">보관함 ${progress.saved.length}</a>
      <a class="primary" href="#saved/mistakes">오답 노트 ${progress.mistakes.length}</a></div>`);
}

// 퀴즈의 정답은 보기 위치가 아니라 보기의 원문으로 확인합니다.
function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function question(p) {
  const choices = p.options || [p.ko, ...shuffle(expressions.filter(o => o.topic === p.topic && o.id !== p.id)).slice(0,2).map(o => o.ko)];
  return {p, options:shuffle(choices), correct:choices[0], prompt:p.prompt || `다음 대답의 의미는?\n${p.cue}\n— ${p.en}`};
}
function renderQuestion(q, quick = false) {
  const {p,options,correct,prompt,answer} = q;
  const [brief,...text] = prompt.split('\n');
  const choices = options.map((s,i) => {
    const picked = answer === s;
    const right = answer && correct === s;
    return `<button data-action="${quick ? 'quick' : 'answer'}" data-index="${i}" class="choice ${right ? 'right' : picked ? 'wrong' : ''}" ${answer ? 'disabled' : ''}>
      <b>${'ABC'[i]}</b><span lang="${p.a ? 'en' : 'ko'}">${s}</span>${picked || right ? icon(right ? 'check' : 'close',18) : ''}</button>`;
  }).join('');
  const feedback = answer ? `<div class="feedback" role="status">
    <strong>${correct === answer ? '정답입니다.' : '정답은 ' + 'ABC'[options.indexOf(correct)] + '입니다.'}</strong>
    <p>${p.why || p.tip}</p>
    <button class="text" data-action="open" data-id="${p.id}">관련 수업 보기 ${icon('right',15)}</button></div>` : '';
  return `<div class="question"><small>${topicName(p.topic)}</small>
    <h3>${brief}</h3>${text.length ? '<p lang="en">'+text.join('<br>')+'</p>' : ''}
    <div class="choices">${choices}</div>${feedback}</div>`;
}
let quick;
function quickQuiz() {
  const p = units[(dayOffset() + 2) % units.length];
  if (quick?.p !== p) {
    quick = question(p);
    const record = progress.quick;
    if (record?.day === dayNumber() && record.id === p.id && p.options.includes(record.answer)) {
      if (Array.isArray(record.options) && record.options.length === 3 &&
          p.options.every(s => record.options.includes(s))) quick.options = record.options;
      quick.answer = record.answer;
    }
  }
  return renderQuestion(quick,true);
}
function submit(q, i) {
  if (q.answer) return;
  q.answer = q.options[i];
  const id = q.p.id;
  progress.mistakes = progress.mistakes.filter(x => x !== id);
  if (q.answer !== q.correct) progress.mistakes.unshift(id);
  if (q === quick) {
    progress.quick = {day:dayNumber(),id,options:q.options,answer:q.answer};
    $('#quick').innerHTML = quickQuiz();
  } else quizStep();
  save(true);
}
let round, position, pool;
function start(items) {
  pool = items;
  if (!items.length) {
    main.innerHTML = '<div class="sub empty">풀 수 있는 문제가 없습니다.<a href="#quiz">다른 퀴즈 선택</a></div>';
    return;
  }
  position = 0;
  const picks = items === units ? subjects.map(t => shuffle(units.filter(p => p.topic === t.id))[0]) : items;
  round = shuffle(picks).slice(0,5).map(question);
  quizStep();
}
function quizStep() {
  const q = round[position];
  const wrong = round.filter(q => q.answer !== q.correct);
  const panel = q ? `<div class="meter"><span>${position + 1} / ${round.length}</span>
      <progress value="${position + Number(!!q.answer)}" max="${round.length}"></progress>${bookmark(q.p.id)}</div>
    ${renderQuestion(q)}
    ${q.answer ? `<button data-action="more" class="primary wide">${position === round.length - 1 ? '결과 보기' : '다음 문제'} ${icon('arrow',20)}</button>` : ''}`
  : `<h2>${round.length}문제 중 ${round.length-wrong.length}문제 정답</h2><p>수업을 열어 예문과 해설을 다시 볼 수 있습니다.</p>
    ${list(round.map(q => q.p))}
    <div class="controls"><button class="secondary" data-action="restart">다시 풀기</button>
    ${wrong.length ? '<button class="primary" data-action="retry">틀린 문제만 풀기</button>' : '<a class="primary" href="#quiz">다른 퀴즈</a>'}</div>`;
  main.innerHTML = `<section class="sub narrow"><div class="section-heading"><h1>실전 퀴즈</h1><a href="#quiz">퀴즈 목록 ${icon('right',16)}</a></div>
    <div class="panel session">${panel}</div></section>`;
  if (q?.answer) $('[data-action="more"]').focus({preventScroll:true});
  else { main.focus({preventScroll:true}); window.scrollTo(0,0); }
}
function quiz() {
  if (!section) {
    main.innerHTML = `<section class="sub narrow"><h1>실전 퀴즈</h1>
      <p class="intro">한 번에 최대 5문제입니다. 문맥에 가장 잘 맞는 답을 고르고 다른 보기와 비교해 보세요.</p>
      <a class="quiz-hero" href="#quiz/all"><div><strong>심화 종합 퀴즈</strong><span>다섯 분야에서 한 문제씩 출제합니다.</span></div>${art(5,true)}</a>
      <div class="panel links">${[...subjects.map(t => [t.id,t.name]),['phrases','일상 회화'],['saved','저장한 항목'],['mistakes','오답 노트'],['learned','학습한 항목']]
        .map(([id,label]) => {
          const n = ['saved','mistakes','learned'].includes(id) ? progress[id].length :
            id === 'phrases' ? expressions.length : units.filter(p => p.topic === id).length;
          return n ? `<a href="#quiz/${id}">${label}<span>${n}문제 중 ${Math.min(n,5)}문제 ${icon('right',17)}</span></a>` :
            `<div>${label}<span>등록된 항목 없음</span></div>`;
        }).join('')}</div></section>`;
    return;
  }
  if (section === 'item') return start([book.get(location.hash.split('/')[2])].filter(Boolean));
  if (['saved','mistakes','learned'].includes(section)) return start(progress[section].map(id => book.get(id)));
  if (section === 'all') return start(units);
  if (section === 'phrases') return start(expressions);
  start([...book.values()].filter(p => p.topic === section));
}

let currentEdit;
function editor() {
  const edit = assignments.find(e => e.id === section);
  if (!edit) {
    main.innerHTML = `<section class="sub narrow"><h1>영문 교정</h1>
      <p class="intro">편집 지시에 맞춰 원문을 고친 뒤, 예시와 대조해 의미와 어조를 점검하세요. 작성 중인 문장은 자동으로 저장됩니다.</p>
      ${[workshops,edits].map((items,index) => `<h2 class="edit-group">${index ? "문장 교정" : "독자별 문단 교정"}</h2><div class="panel links">${items.map((e,i) => `
        <a href="#edit/${e.id}"><b>${String(i+1).padStart(2,'0')}</b>${e.title}
        <span>${progress.edited.includes(e.id) ? '완료' : progress.drafts[e.id] ? '이어서 쓰기' : e.audience || topicName(book.get(e.id).topic)} ${icon('right',17)}</span></a>`).join('')}</div>`).join('')}</section>`;
    return;
  }
  currentEdit = edit;
  main.innerHTML = `<section class="sub narrow">
    <div class="section-heading"><h1>${edit.title}</h1><a href="#edit">과제 목록 ${icon('right',16)}</a></div>
    <div class="panel session writing">
      <small>편집 지시${edit.audience ? " · " + edit.audience : ""}</small><p>${edit.brief}</p>
      <h3>원문</h3><blockquote lang="en">${edit.source}</blockquote>
      <label for="draft">내 교정문</label>
      <textarea id="draft" lang="en" maxlength="2400" rows="${edit.alternative ? 7 : 4}" placeholder="Write your revision here."></textarea>
      <button class="primary wide" data-action="compare">예시와 비교하기 ${icon('arrow',19)}</button>
      <div id="comparison" hidden>
        <h3>${edit.audience || '교정'} 예시</h3><blockquote lang="en">${edit.model}</blockquote>
        ${edit.alternative ? `<h3>같은 내용을 ${edit.audience2 === '담당 편집자' ? '담당 편집자에게' : edit.audience2 + '에'} 쓴다면</h3>
          <blockquote lang="en">${edit.alternative}</blockquote><h3>편집 판단</h3><p>${edit.rationale}</p><h3>직접 확인하기</h3>` : ''}
        <p>다른 문장도 가능합니다. 내 문장을 읽고 두 기준을 직접 확인해 보세요.</p>
        ${edit.checks.map(c => `<label><input type="checkbox"> ${c}</label>`).join('')}
        <div class="controls"><button class="secondary" data-action="open" data-id="${edit.id}">관련 수업</button>
          <button class="primary" data-action="finish" disabled>검토 완료</button></div>
      </div>
    </div></section>`;
  const draft = $('#draft');
  draft.value = progress.drafts[edit.id] || '';
  draft.oninput = () => {
    progress.drafts[edit.id] = draft.value;
    progress.edited = progress.edited.filter(id => id !== edit.id);
    document.querySelectorAll('#comparison input').forEach(el => el.checked = false);
    $('[data-action="finish"]').disabled = true;
    save();
  };
  $('#comparison').onchange = () => {
    $('[data-action="finish"]').disabled = !draft.value.trim() || !!$('#comparison input:not(:checked)');
  };
}
function render() {
  if (sheet.open) sheet.close();
  stopSpeaking();
  [page,section] = location.hash.slice(1).split('/');
  const routes = {home, study:library, edit:editor, quiz, saved:library, phrases:library};
  if (!Object.hasOwn(routes, page)) page = 'home';
  document.querySelectorAll('nav a').forEach(el => {
    if (el.hash === '#' + page) el.setAttribute('aria-current','page');
    else el.removeAttribute('aria-current');
  });
  renderHeader();
  window.scrollTo(0,0);
  routes[page]();
  document.title = (page === 'home' ? '깊이 읽고 정확하게 쓰는 영어' : $('h1')?.textContent || '학습') + ' · 영잘알';
}
document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (link?.dataset.action === 'skip') { event.preventDefault(); main.focus(); return; }
  if (link && sheet.open && link.hash && link.target !== '_blank') sheet.close();
  if (link && link.hash && link.hash === location.hash) { event.preventDefault(); render(); return; }
  const button = event.target.closest('button');
  if (!button || button.disabled) return;
  const {action,id,index} = button.dataset;
  switch (action) {
    case 'prev': shiftSlide(-1); break;
    case 'next': shiftSlide(1); break;
    case 'open': lesson(book.get(id)); break;
    case 'speak': speak(button); break;
    case 'mark': toggleSaved(id); break;
    case 'stats': stats(); break;
    case 'close': sheet.close(); break;
    case 'learn':
      progress.learned = [id,...progress.learned.filter(x => x !== id)];
      sheet.close();
      save(true);
      if (page === 'home') home();
      if (['saved','study','phrases'].includes(page)) listResults();
      notify('학습을 기록했습니다.');
      break;
    case 'quick': submit(quick, Number(index)); break;
    case 'answer': submit(round[position], Number(index)); break;
    case 'more': position++; quizStep(); break;
    case 'retry': start(round.filter(q => q.answer !== q.correct).map(q => q.p)); break;
    case 'restart': start(pool); break;
    case 'compare':
      if (!$('#draft').value.trim()) {
        notify('먼저 교정문을 작성해 주세요.');
        $('#draft').focus();
        break;
      }
      $('#comparison').hidden = false;
      button.hidden = true;
      $('#comparison').scrollIntoView({block:'nearest'});
      break;
    case 'finish':
      if (!progress.edited.includes(currentEdit.id)) progress.edited.push(currentEdit.id);
      save(true);
      location.hash = 'edit';
      notify('교정 과제를 완료했습니다.');
      break;
  }
});
sheet.addEventListener('click', event => {
  if (event.target !== sheet) return;
  const rect = sheet.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) sheet.close();
});
sheet.addEventListener('close', () => {
  stopSpeaking();
  if (sheet.contains($('#notice'))) document.body.append($('#notice'));
});
window.addEventListener('hashchange', render);
window.addEventListener('pagehide', stopSpeaking);
window.addEventListener('storage', event => {
  if (event.key !== storageKey) return;
  progress = readProgress();
  if (page === 'saved') listResults();
  document.querySelectorAll('.mark').forEach(el => el.setAttribute('aria-pressed', progress.saved.includes(el.dataset.id)));
});
save();
render();
