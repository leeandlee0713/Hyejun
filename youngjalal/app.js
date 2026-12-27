'use strict';
const $ = selector => document.querySelector(selector);
const main = $('#content');
const sheet = $('dialog');
const book = new Map([...units, ...expressions].map(p => [p.id, p]));
const topicName = id => [...subjects,...topics].find(t => t.id === id)?.name;
const recordIds = new Set([...book.keys(), ...retiredIds]);
const quizEligible = p => !!p && p.topic !== 'lexis';
const quizSubjects = subjects.filter(t => t.id !== 'lexis');
const quizUnits = units.filter(quizEligible);
const phraseGroups = ['여행','학교'].map(name => ({
  name, topics:topics.filter(t => t.group === name)
}));
function collection(key) {
  // 이전 회화의 기록은 백업에 보존하되 현행 목록과 진도에는 포함하지 않습니다.
  return progress[key].map(id => book.get(id)).filter(key === 'mistakes' ? quizEligible : Boolean);
}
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
const editIds = new Set(assignments.map(e => e.id));
const canonical = id => legacyIds.get(id) || id;
const validCount = n => Number.isSafeInteger(n) && n >= 0;
const validDay = n => validCount(n) && n <= dayNumber() + 1;
const validDraft = ([id,text]) => editIds.has(id) && typeof text === 'string' && text.length <= 2400;
function validQuick(q) {
  const choices = book.get(q?.id)?.options;
  return choices && validDay(q.day) && choices.includes(q.answer) &&
    Array.isArray(q.options) && q.options.length === 3 && choices.every(s => q.options.includes(s));
}
function normalizeProgress(data = {}) {
  const ids = (key, allowed = recordIds) => Array.isArray(data[key])
    ? [...new Set(data[key].map(canonical).filter(id => allowed.has(id)))] : [];
  const record = data.quick;
  const quick = validQuick(record) ? {
    day:record.day, id:record.id, options:record.options, answer:record.answer
  } : undefined;
  // 구버전에서 확인할 수 있는 퀴즈 이력은 마지막 오늘의 퀴즈 한 건뿐입니다.
  const attempts = validCount(data.attempts) ? data.attempts : Number(!!quick);
  const correct = validCount(data.correct) && data.correct <= attempts ? data.correct :
    Number(!!quick && attempts > 0 && quick.answer === book.get(quick.id).options[0]);
  return {
    start: validDay(data.start) ? data.start : dayNumber(),
    saved: ids('saved'), learned: ids('learned'), mistakes: ids('mistakes'),
    days: Array.isArray(data.days) ? [...new Set(data.days.filter(validDay))] : [],
    discussions: validDiscussions(data.discussions) ? data.discussions : {},
    analysed: ids('analysed', readingIds),
    training: validTraining(data.training) ? data.training : newTraining(),
    notes: validNotes(data.notes) ? data.notes : {},
    roles: validRoleScores(data.roles) ? data.roles : {},
    quick, attempts, correct, edited: ids('edited',editIds),
    drafts: Object.fromEntries(Object.entries(data.drafts || {}).filter(validDraft))
  };
}
function readProgress() {
  try { return normalizeProgress(JSON.parse(localStorage.getItem(storageKey)) || {}); }
  catch { return normalizeProgress(); }
}
function parseBackup(text) {
  const {format, data} = JSON.parse(text);
  const ids = (key, allowed = recordIds) => Array.isArray(data[key]) &&
    data[key].every(id => allowed.has(canonical(id))) &&
    new Set(data[key].map(canonical)).size === data[key].length;
  if (format !== 'youngjalal.backup.v1' || !data || !validDay(data.start) ||
      !ids('saved') || !ids('learned') || !ids('mistakes') || !ids('edited', editIds) ||
      !Array.isArray(data.days) || !data.days.every(validDay) || new Set(data.days).size !== data.days.length ||
      !validCount(data.attempts) || !validCount(data.correct) || data.correct > data.attempts ||
      !data.drafts || typeof data.drafts !== 'object' || Array.isArray(data.drafts) ||
      !Object.entries(data.drafts).every(validDraft) ||
      ('discussions' in data && !validDiscussions(data.discussions)) ||
      ('analysed' in data && !ids('analysed', readingIds)) ||
      ('notes' in data && !validNotes(data.notes)) ||
      ('training' in data && !validTraining(data.training)) ||
      ('roles' in data && !validRoleScores(data.roles)) ||
      ('quick' in data && (!validQuick(data.quick) || !data.attempts))) {
    throw new Error('Invalid backup');
  }
  return normalizeProgress(data);
}
function exportProgress() {
  const json = JSON.stringify({format:'youngjalal.backup.v1',data:progress},null,2);
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([json],{type:'application/json'}));
  link.download = 'youngjalal-' + new Date().toISOString().slice(0,10) + '.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}
async function restoreProgress(file) {
  if (!file) return;
  let next;
  try {
    if (file.size > 1024 * 1024) throw new Error();
    next = parseBackup(await file.text());
  } catch { return notify('유효한 영잘알 백업 JSON 파일(1MB 이하)을 선택하십시오.'); }
  if (!window.confirm('현재 학습 기록과 초안을 백업 파일의 내용으로 바꾸시겠습니까?')) return;
  try { localStorage.setItem(storageKey,JSON.stringify(next)); }
  catch { return notify('저장 공간이 부족하거나 저장이 차단되어 복원하지 못했습니다.'); }
  progress = next;
  quick = undefined;
  render();
  notify('학습 기록과 초안을 복원했습니다.');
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
  catch { notify('이 브라우저에서는 기록이 창을 닫을 때까지만 유지됩니다.'); }
}
function streak() {
  const active = new Set(progress.days);
  let d = dayNumber(), total = 0;
  if (!active.has(d)) d--;
  while (active.has(d--)) total++;
  return total;
}
function placeNavRule() {
  const active = $('nav [aria-current]');
  const rule = $('#nav-rule');
  if (!rule.style) return;
  rule.hidden = !active;
  if (active) {
    rule.style.width = active.offsetWidth + 'px';
    rule.style.transform = 'translateX(' + active.offsetLeft + 'px)';
  }
}
window.addEventListener('resize',placeNavRule);
document.fonts?.ready.then(placeNavRule);
function renderHeader() {
  placeNavRule();
  $('#chapters').innerHTML = chapterNav();
  $('#actions').innerHTML = `<a class="icon search" href="#search" ${page === 'search' ? 'aria-current="page"' : ''} aria-label="통합 검색">${icon('search',24)}</a>
    <a class="icon" href="#saved" aria-label="내 보관함" ${page === 'saved' ? 'aria-current="page"' : ''}>${icon('mark',23)}</a>
    <button class="profile" data-action="stats">${icon('chart',19)}내 학습</button>`;
}
function speakButton(id, cue = "en") {
  return `<button class="icon sound" data-action="speak" data-id="${id}" data-cue="${cue}"
    aria-label="${cue === 'cue' ? book.get(id).listener + '의 답변' : cue === 'en' ? book.get(id).en : '예문 ' + cue.toUpperCase()} 듣기">${icon('sound',22)}</button>`;
}
function bookmark(id, blind = false) {
  const on = progress.saved.includes(id);
  return `<button class="icon mark" data-action="mark" data-id="${id}" aria-pressed="${on}"
    aria-label="${blind ? '현재 문제' : book.get(id).en} 보관함에 저장">${icon('mark')}</button>`;
}
function toggleSaved(id) {
  const saved = progress.saved;
  if (saved.includes(id)) saved.splice(saved.indexOf(id), 1);
  else saved.unshift(id);
  notify(saved.includes(id) ? '내 보관함에 저장했습니다.' : '내 보관함에서 삭제했습니다.');
  save();
  document.querySelectorAll(`.mark[data-id="${id}"]`).forEach(el => el.setAttribute('aria-pressed', saved.includes(id)));
  if (page === 'saved') listResults();
}

let voice;
function stopSpeaking() {
  roleplay.stop();
  if (!voice) return;
  voice = null;
  window.speechSynthesis.cancel();
  $('.speaking')?.classList.remove('speaking');
}
function speak(button) {
  const p = book.get(button.dataset.id);
  if (!p.a) {
    button.dataset.source = 'phrases/'+p.id;
    button.dataset.line = button.dataset.cue;
    if (voice) stopSpeaking();
    return roleplay.listen(button);
  }
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return notify('이 브라우저에서는 음성 재생을 지원하지 않습니다.');
  const wasPlaying = button.classList.contains('speaking');
  stopSpeaking();
  if (wasPlaying) return;
  const text = p[button.dataset.cue];
  const line = new SpeechSynthesisUtterance(Array.isArray(text) ? text[0] : text.replace(' vs. ', ' versus '));
  line.lang = 'en-GB';
  line.rate = 0.88;
  const voices = speechSynthesis.getVoices();
  const english = voices.find(v => v.lang === 'en-GB');
  if (english) line.voice = english;
  voice = line;
  button.classList.add('speaking');
  line.onend = line.onerror = event => {
    if (voice !== line) return;
    button.classList.remove('speaking');
    voice = null;
    if (event.type === 'error') notify('재생할 수 없습니다. 기기의 영어 음성 설정을 확인하십시오.');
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
      <h2 lang="en-GB" class="${p.en.length > 18 ? 'long' : ''}">${p.en.replace(' vs. ', ' <i>vs.</i> ')}</h2>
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
function studyCards() {
  return `<div class="topics">${subjects.map(t =>
    `<a href="#study/${t.id}" style="background:${t.color}">
      <strong>${t.name}</strong><span>${units.filter(p => p.topic === t.id).length}개 수업</span>${art(t.tile,true)}
    </a>`).join('')}</div>`;
}
function phraseCards() {
  return `<div class="phrase-groups">${phraseGroups.map(g => `
    <section><h2>${g.name === '학교' ? '학교에서 많이 쓰는 표현' : g.name}</h2>
      <div class="topics basic">${g.topics.map((t,i) => `
        <a href="#phrases/${t.id}" style="background:${t.color}">
          <strong>${i+1}. ${t.name}</strong><span>표현 ${Object.keys(t.rows).length}개</span>${art(t.tile)}
        </a>`).join('')}</div>
    </section>`).join('')}</div>`;
}
function list(items, excerpts = new Map()) {
  return items.map(p => `<div class="row">
    <button class="row-text" data-action="open" data-id="${p.id}">
      <small>${topicName(p.topic)}</small>
      <strong lang="en-GB">${p.en}</strong>${progress.learned.includes(p.id) ? '<span class="done" aria-label="학습 완료">' + icon('check',15) + '</span>' : ''}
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
  main.innerHTML = `<div class="welcome"><h1>오늘의 영어 수업</h1></div>
    <div class="directories">${directory('academic',true)}${directory('practical',true)}</div>
    ${practiceBar(true)}
    <section class="hero block" aria-label="오늘의 뉘앙스">${hero()}</section>
    ${studyLinks()}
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
let searchFilter;
function library() {
  searchFilter = 'all';
  const saved = page === 'saved', pro = page === 'study', search = page === 'search';
  const groups = saved ? [['saved','저장한 항목'],['mistakes','오답 노트'],['learned','학습한 항목']]
    : [['all','전체'], ...(pro ? subjects : topics).map(t => [t.id,t.name])];
  const selected = groups.find(([key]) => section === key) || groups[0];
  main.innerHTML = `<section class="sub">
    <h1>${search ? '통합 검색' : saved ? '내 보관함' : pro ? '심화 학습' : '일상 회화'}</h1>
    ${page === 'phrases' ? roleBanner(section) + `<div class="role-tools"><a class="secondary" href="#recall${topics.some(t=>t.id===section)?'/'+section:''}">🧩 표현 떠올리기</a><a class="text" href="#practical">실용영어 전체 ${icon('right',15)}</a></div>` + (!section ? `<h2 class="phrase-library">여행과 학교에서 쓰는 ${expressions.length}문장</h2>` : '') : ''}
    <label class="searchbox">${icon('search')}
    <input type="search" aria-label="영어나 한국어로 검색" placeholder="${search ? '수업, 교정 과제, 회화에서 검색' : '영어나 한국어로 검색'}" autocomplete="off"></label>
    ${search ? '<div class="tabs filters" role="group" aria-label="검색 범위"></div>' : !saved && !section ? (pro ? studyCards() : phraseCards()) : tabs(groups, selected[0], page)}
    ${search ? '<div id="related-courses"></div>' : ''}
    <div class="result-heading" aria-live="polite"></div><div class="panel" id="results"></div>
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
  const all = page === 'phrases' ? expressions : page === 'search' ? [...book.values()] : units;
  const source = saved ? collection(key) : all.filter(p => !topicName(section) || p.topic === section);
  const excerpts = new Map();
  const matches = s => s && normalize(s).includes(query);
  let items = source.filter(p => {
    if (!query || [topicName(p.topic),p.group,p.en,p.ko].some(matches)) return true;
    const line = [p.a,p.b,p.cue,p.translation,p.tip,p.distinction,p.boundary,p.prompt,p.why].flat().find(matches);
    if (line) excerpts.set(p.id,line);
    return !!line;
  });
  let results = page === 'search' ? assignments.filter(e =>
    [e.title,e.source,e.brief,e.audience,e.model,e.alternative,e.rationale,e.audience2,...e.checks].some(matches)) : [];
  if (page === 'search') {
    const related = query && searchFilter==='all' ? relatedCourses(matches) : '';
    $('#related-courses').innerHTML=related;
    const count = items.filter(p => p.a).length;
    const filters = [['all','전체',items.length+results.length],['study','심화 학습',count],
      ['edit','영문 교정',results.length],['phrases','일상 회화',items.length-count]];
    $('.filters').innerHTML = filters.map(([key,label,n]) =>
      `<button data-action="filter" data-id="${key}" aria-pressed="${searchFilter === key}">${label}(${n})</button>`).join('');
    if (searchFilter === 'edit') items = [];
    if (searchFilter === 'study') items = items.filter(p => p.a);
    if (searchFilter === 'phrases') items = items.filter(p => !p.a);
    if (['study','phrases'].includes(searchFilter)) results = [];
  }
  const tasks = results.map(e => `<a class="row" href="#edit/${e.id}"><div class="row-text">
    <small>영문 교정</small><strong>${e.title}</strong><span>${matches(e.source) ? e.source : [e.model,e.alternative,e.rationale].some(matches) ? '교정 예시와 해설에서 찾았습니다.' : e.brief}</span>
    </div>${icon('right',20)}</a>`).join('');
  const tiles = $('.sub .phrase-groups, .sub > .topics');
  if (tiles) tiles.hidden = !!query;
  const group = saved ? key : topicName(section) ? section : page === 'phrases' ? 'phrases' : 'all';
  $('.result-heading').innerHTML = `<h2>${query ? '검색 결과' : topicName(section) || '전체'} <em>${items.length + results.length}</em></h2>
    ${!query && items.some(quizEligible) && page !== 'search' ? `<a href="#quiz/${group}">퀴즈로 연습하기 ${icon('right',16)}</a>` : ''}`;
  const empty = query ? '검색 결과가 없습니다. 다른 말로 검색하십시오.' :
    {saved:'다시 볼 수업이나 표현 옆의 북마크를 누르십시오.',learned:'수업에서 학습 완료를 누르면 여기에 모입니다.',mistakes:'다시 풀어야 할 문제가 없습니다.'}[key];
  if (page==='search' && !items.length && !results.length && $('#related-courses').innerHTML) {
    $('.result-heading').innerHTML='';
    $('#results').innerHTML='';
    return;
  }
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
    <h2 id="dialog-title" lang="${tag === '학습 기록' ? 'ko' : 'en-GB'}">${title}</h2>${contents}`;
  sheet.showModal();
  sheet.scrollTop = 0;
}
function lesson(p) {
  const example = (line, cue, speaker) => `<div class="example"><div>
    ${speaker ? `<small>${speaker}</small>` : ''}<strong lang="en-GB">${line[0]}</strong>
    <p>${line[1]}</p></div>${speakButton(p.id,cue)}</div>`;
  const content = p.a ? `<p class="intro">${p.distinction}</p>${example(p.a,'a')}${example(p.b,'b')}
    <h3>해석할 때 주의할 점</h3><p>${p.boundary}</p>${reference(p.ref)}`
    : `${example([p.en,p.ko],'en',p.speaker)}${example([p.cue,p.translation],'cue',p.listener)}
      <h3>이럴 때 씁니다</h3><p>${p.tip}</p>`;
  const done = progress.learned.includes(p.id);
  showDialog(p.en,topicName(p.topic),`${content}
    <div class="controls">${bookmark(p.id)}
      ${quizEligible(p) && page !== 'quiz' ? `<a class="secondary" href="#quiz/item/${p.id}">확인 문제</a>` : ''}
      <button class="primary" data-id="${p.id}" data-action="learn">${icon('check',18)} ${done ? '복습 완료' : '학습 완료'}</button>
    </div>`);
}
function stats() {
  const n = units.filter(p => progress.learned.includes(p.id)).length;
  showDialog('내 학습','학습 기록',`<p class="streak">${icon('flame',24)} 연속 학습 ${streak()}일 · 총 ${progress.days.length}일</p>
    <p class="totals">누적 퀴즈 풀이 <b>${progress.attempts}문제</b> · 정답률 <b>${progress.attempts ? Math.round(progress.correct * 100 / progress.attempts) + '%' : '—'}</b></p>
    ${practiceBar(true)}
    ${[['academic','지문 근거 찾기',progress.analysed.length,readings.length],['club','책 토론 5단계 답변',Object.keys(progress.discussions).filter(k=>discussionCount(k)===5).length,Object.keys(discussions).length*actors.length],['study','심화 학습',n,units.length],['edit','영문 교정',progress.edited.length,assignments.length],['roleplay','캐릭터 대화 과제',Object.keys(progress.roles).length,scenes.length],['phrases','일상 회화',expressions.filter(p => progress.learned.includes(p.id)).length,expressions.length]]
      .map(([url,title,count,max]) => `<a class="progress" href="#${url}">${title} <span>${count} / ${max}</span><progress aria-label="${title} 진도" max="${max}" value="${count}"></progress></a>`).join('')}
    <p>캐릭터 대화는 네 번의 문답을 마치면 과제 하나가 완료됩니다. 하루 목표에는 대화·표현 연습과 책 토론에서 완성한 답변을 각각 한 번씩 반영합니다. 퀴즈 통계에는 오늘의 퀴즈와 실전 퀴즈 풀이만 포함합니다.</p>
    <div class="controls"><a class="secondary" href="#saved">보관함 ${collection('saved').length}</a>
      <a class="primary" href="#saved/mistakes">오답 노트 ${collection('mistakes').length}</a></div>
    <h3>기록과 초안 백업</h3>
    <p>불러오면 현재 기록과 초안이 교체됩니다.</p>
    <div class="controls backup">
      <button class="secondary" data-action="export">JSON 내보내기</button>
      <button class="secondary" data-action="import">JSON 불러오기</button>
      <input id="backup" type="file" accept=".json,application/json" hidden>
    </div>`);
  $('#backup').onchange = event => {
    const input = event.target;
    restoreProgress(input.files[0]);
    input.value = '';
  };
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
  return {p, options:shuffle(choices), correct:choices[0], prompt:p.prompt || `A(${p.speaker})의 말은 무슨 뜻입니까?\nA. ${p.en}\nB. ${p.cue}`};
}
function renderQuestion(q, quick = false) {
  const {p,options,correct,prompt,answer} = q;
  const [brief,...text] = prompt.split('\n');
  const choices = options.map((s,i) => {
    const picked = answer === s;
    const right = answer && correct === s;
    return `<button data-action="${quick ? 'quick' : 'answer'}" data-index="${i}" class="choice ${right ? 'right' : picked ? 'wrong' : ''}" ${answer ? 'disabled' : ''}>
      <b>${'ABC'[i]}</b><span lang="${p.a ? 'en-GB' : 'ko'}">${s}</span>${picked || right ? icon(right ? 'check' : 'close',18) : ''}</button>`;
  }).join('');
  const feedback = answer ? `<div class="feedback" tabindex="-1" role="status">
    <strong>${correct === answer ? '정답입니다.' : '정답은 ' + 'ABC'[options.indexOf(correct)] + '입니다.'}</strong>
    <p>${p.why || p.tip}</p>
    <button class="text" data-action="open" data-id="${p.id}">관련 수업 보기 ${icon('right',15)}</button></div>` : '';
  return `<div class="question"><small>${topicName(p.topic)}</small>
    ${quick ? `<h3>${brief}</h3>` : `<h2>${brief}</h2>`}${text.length ? '<p lang="en-GB">'+text.join('<br>')+'</p>' : ''}
    <div class="choices">${choices}</div>${feedback}</div>`;
}
let quick;
function quickQuiz() {
  const p = quizUnits[(dayOffset() + 2) % quizUnits.length];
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
  if (q.answer || !q.options[i]) return;
  q.answer = q.options[i];
  progress.attempts++;
  if (q.answer === q.correct) progress.correct++;
  const id = q.p.id;
  progress.mistakes = progress.mistakes.filter(x => x !== id);
  if (q.answer !== q.correct) progress.mistakes.unshift(id);
  if (q === quick) {
    progress.quick = {day:dayNumber(),id,options:q.options,answer:q.answer};
    $('#quick').innerHTML = quickQuiz();
    $('#quick .feedback')?.focus({preventScroll:true});
  } else quizStep();
  save(true);
}
let round, position, pool;
function start(items) {
  pool = items;
  position = 0;
  const picks = items === quizUnits ? quizSubjects.map(t =>
    shuffle(quizUnits.filter(p => p.topic === t.id))[0]) : items.filter(quizEligible);
  round = shuffle(picks).slice(0,5).map(question);
  if (!round.length) {
    main.innerHTML = '<div class="sub empty">풀 수 있는 문제가 없습니다.<a href="#quiz">다른 퀴즈 선택</a></div>';
    return;
  }
  quizStep();
}
function quizStep() {
  const q = round[position];
  const wrong = round.filter(q => q.answer !== q.correct);
  const panel = q ? `<div class="meter"><span>${position + 1} / ${round.length}</span>
      <progress aria-label="퀴즈 진행률" value="${position + Number(!!q.answer)}" max="${round.length}"></progress>${bookmark(q.p.id, !q.answer)}</div>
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
function quizPool(id) {
  if (id === 'all') return quizUnits;
  if (id === 'phrases') return expressions;
  if (['saved','mistakes','learned'].includes(id)) return collection(id).filter(quizEligible);
  if (id === 'item') return [book.get(canonical(location.hash.split('/')[2]))].filter(quizEligible);
  return [...quizUnits,...expressions].filter(p => p.topic === id);
}
function quizLinks(groups) {
  return `<div class="panel links quiz-links">${groups.map(({id,name}) => {
    const n = quizPool(id).length;
    return n ? `<a href="#quiz/${id}">${name}<span>${n}문제 중 ${Math.min(n,5)}문제 ${icon('right',17)}</span></a>` :
      `<div>${name}<span>풀 수 있는 문제 없음</span></div>`;
  }).join('')}</div>`;
}
function quiz() {
  if (section) {
    const items = quizPool(section);
    if (items.length) return start(items);
    location.replace('#quiz');
    return;
  }
  main.innerHTML = `<section class="sub narrow"><h1>실전 퀴즈</h1>
    <p class="intro">한 번에 최대 5문제입니다. 문맥에 가장 잘 맞는 답을 고르십시오.</p>
    <a class="quiz-hero" href="#quiz/all"><div><strong>심화 종합 퀴즈</strong><span>네 분야에서 한 문제씩 출제합니다.</span></div>${art(5,true)}</a>
    ${quizLinks(quizSubjects)}
    <div class="section-heading edit-group"><h2>일상 회화</h2><a href="#roleplay">캐릭터 대화 연습 ${icon('right',16)}</a></div>
    ${quizLinks([{id:'phrases',name:'일상 회화 전체'}, ...topics])}
    <h2 class="edit-group">나의 복습</h2>
    ${quizLinks([{id:'saved',name:'저장한 항목'},{id:'mistakes',name:'오답 노트'},{id:'learned',name:'학습한 항목'}])}
  </section>`;
}

// 원문 길이가 짧고 초안은 2,400자 이하입니다. 공백과 구두점도 그대로 보존합니다.
function highlightDiff(source, draft) {
  const tokens = text => text.match(/[\p{L}\p{N}]+(?:['’][\p{L}]+)*|\s+|[^\s]/gu) || [];
  const a = tokens(source), b = tokens(draft);
  const lengths = Array.from({length:a.length+1}, () => new Uint16Array(b.length+1));
  for (let i=a.length-1; i>=0; i--) {
    for (let j=b.length-1; j>=0; j--) {
      lengths[i][j] = a[i] === b[j] ? 1 + lengths[i+1][j+1] :
        Math.max(lengths[i+1][j],lengths[i][j+1]);
    }
  }
  const fragment = document.createDocumentFragment();
  let i=0, j=0;
  while (i<a.length || j<b.length) {
    if (a[i] === b[j]) {
      fragment.append(a[i++]);
      j++;
      continue;
    }
    const remove = j === b.length || (i < a.length && lengths[i+1][j] >= lengths[i][j+1]);
    const mark = document.createElement(remove ? 'del' : 'ins');
    mark.textContent = remove ? a[i++] : b[j++];
    fragment.append(mark);
  }
  $('#diff').replaceChildren(fragment);
}

let currentEdit;
function editor() {
  const edit = assignments.find(e => e.id === section);
  if (!edit) {
    main.innerHTML = `<section class="sub narrow"><h1>영문 교정</h1>
      <p class="intro">편집 지시에 맞춰 원문을 고친 뒤, 예시와 대조해 의미와 어조를 점검하십시오. 작성 중인 문장은 자동으로 저장됩니다.</p>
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
      <h2 class="source-title">원문</h2><blockquote lang="en-GB">${edit.source}</blockquote>
      <label for="draft">내 교정문</label>
      <textarea id="draft" lang="en-GB" maxlength="2400" rows="${edit.alternative ? 7 : 4}" placeholder="Write your revision here."></textarea>
      <div class="draft-tools"><span>이 브라우저에 자동 저장됩니다.</span><button class="text" data-action="reset">다시 쓰기</button></div>
      <button class="primary wide" data-action="compare" aria-controls="comparison">예시와 비교하기 ${icon('arrow',19)}</button>
      <div id="comparison" hidden tabindex="-1">
        <h3>원문과 내 교정문 비교</h3>
        <p><del>삭제</del> <ins>추가</ins></p>
        <blockquote id="diff" lang="en-GB"></blockquote>
        <h3>${edit.audience || '교정'} 예시</h3><blockquote lang="en-GB">${edit.model}</blockquote>
        ${edit.alternative ? `<h3>같은 내용을 ${edit.audience2 === '담당 편집자' ? '담당 편집자에게' : edit.audience2 + '에'} 쓴다면</h3>
          <blockquote lang="en-GB">${edit.alternative}</blockquote><h3>편집 판단</h3><p>${edit.rationale}</p><h3>직접 확인하기</h3>` : ''}
        <p>다른 문장도 가능합니다. 내 문장을 읽고 두 기준을 직접 확인하십시오.</p>
        ${edit.checks.map(c => `<label><input type="checkbox"> ${c}</label>`).join('')}
        <div class="controls"><button class="secondary" data-action="open" data-id="${edit.id}">관련 수업</button>
          <button class="primary" data-action="finish" disabled>검토 완료</button></div>
      </div>
    </div></section>`;
  const draft = $('#draft');
  draft.value = progress.drafts[edit.id] || '';
  draft.oninput = () => {
    if (draft.value) progress.drafts[edit.id] = draft.value;
    else delete progress.drafts[edit.id];
    if (!draft.value.trim()) {
      $('#comparison').hidden = true;
      $('#diff').replaceChildren();
      $('[data-action="compare"]').hidden = false;
    } else if (!$('#comparison').hidden) highlightDiff(edit.source,draft.value);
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
  if (page === 'phrases' && section && section !== 'all' && !topics.some(t => t.id === section)) {
    location.replace('#phrases');
    return;
  }
  if (page === 'study' && section === 'search') {
    location.replace('#search');
    return;
  }
  if (page==='roleplay' && Object.hasOwn(previousActors,section)) {
    location.replace('#roleplay/'+previousActors[section]);
    return;
  }
  const routes = {
    discuss:conductDiscussion, academic:hub, practical:hub, travel:locationCourse, school:locationCourse, club:bookClub,
    grad:readingMenu, read:readingMenu, bbc:readingMenu, recall:roleplay.review, roleplay:roleplay.setup,
    search:library, home, study:library, edit:editor, quiz, saved:library, phrases:library
  };
  if (!Object.hasOwn(routes, page)) page = 'home';
  document.querySelectorAll('nav a').forEach(el => {
    if (el.hash === '#' + trackOf(page)) el.setAttribute('aria-current','page');
    else el.removeAttribute('aria-current');
  });
  renderHeader();
  window.scrollTo(0,0);
  routes[page]();
  if (page !== 'search') main.focus({preventScroll:true});
  document.title = (page === 'home' ? '깊이 읽고 정확하게 쓰는 영어' : $('h1')?.textContent || '학습') + ' · 영잘알';
}
document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (link?.dataset.action === 'skip') { event.preventDefault(); main.focus(); return; }
  if (link && sheet.open && link.hash && link.target !== '_blank') sheet.close();
  if (link && link.hash && link.hash === location.hash) { event.preventDefault(); render(); return; }
  const button = event.target.closest('button');
  if (!button || button.disabled) return;
  if (button.dataset.roleAction) return roleplay.handle(button);
  const {action,id,index} = button.dataset;
  switch (action) {
    case 'goal':
      if (!goals.includes(Number(id))) return;
      training().goal = Number(id);
      save();
      button.closest('.daily').outerHTML = practiceBar();
      $(`[data-action="goal"][data-id="${id}"]`).focus({preventScroll:true});
      notify('하루 목표를 '+id+'개로 바꿨습니다.');
      break;
    case 'filter':
      searchFilter = id;
      listResults();
      $(`.filters [data-id="${id}"]`).focus({preventScroll:true});
      break;
    case 'prev': shiftSlide(-1); break;
    case 'next': shiftSlide(1); break;
    case 'open': lesson(book.get(id)); break;
    case 'speak': speak(button); break;
    case 'mark': toggleSaved(id); break;
    case 'export': exportProgress(); break;
    case 'import': $('#backup').click(); break;
    case 'stats': stats(); break;
    case 'close': sheet.close(); break;
    case 'learn':
      progress.learned = [id,...progress.learned.filter(x => x !== id)];
      sheet.close();
      save(true);
      if (page === 'home') home();
      if (['saved','study','phrases','search'].includes(page)) {
        listResults();
        $(`#results .row-text[data-id="${id}"]`)?.focus({preventScroll:true});
      }
      notify('학습을 기록했습니다.');
      break;
    case 'quick': submit(quick, Number(index)); break;
    case 'answer': submit(round[position], Number(index)); break;
    case 'more': position++; quizStep(); break;
    case 'retry': start(round.filter(q => q.answer !== q.correct).map(q => q.p)); break;
    case 'restart': start(pool); break;
    case 'reset':
      $('#draft').value = '';
      $('#draft').oninput();
      $('#draft').focus();
      break;
    case 'compare':
      if (!$('#draft').value.trim()) {
        notify('먼저 교정문을 작성하십시오.');
        $('#draft').focus();
        break;
      }
      highlightDiff(currentEdit.source,$('#draft').value);
      $('#comparison').hidden = false;
      button.hidden = true;
      $('#comparison').focus({preventScroll:true});
      $('#comparison').scrollIntoView({block:'start'});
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
  const previous = progress.quick;
  progress = readProgress();
  if (JSON.stringify(previous) !== JSON.stringify(progress.quick)) {
    quick = undefined;
    if (page === 'home') $('#quick').innerHTML = quickQuiz();
  }
  if (page === 'saved') listResults();
  document.querySelectorAll('.mark').forEach(el => el.setAttribute('aria-pressed', progress.saved.includes(el.dataset.id)));
});
save();
render();
