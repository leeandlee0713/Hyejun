'use strict';

// 기존 링크는 새 인물의 같은 생활 주제로 보냅니다. 진도는 장면 ID에 저장됩니다.
const previousActors = {hana:'virgo',ben:'pisces',lee:'leo',max:'gemini'};
function validRoleScores(scores) {
  const record = obj => obj && typeof obj === 'object' && !Array.isArray(obj);
  return record(scores) && Object.entries(scores).every(([id, modes]) => {
    const scene = scenes.find(s => s.id === id);
    return scene && record(modes) && Object.keys(modes).length > 0 &&
      Object.entries(modes).every(([style, score]) => Object.hasOwn(replyStyles, style) &&
        Number.isInteger(score) && score >= 0 && score <= scene.turns.length);
  });
}
const otherStyle = style => style === 'same' ? 'reverse' : 'same';
function replyChoices(turn, style) {
  return shuffle([turn.reply[style], turn.reply[otherStyle(style)], turn.mismatch[style]]);
}
function portrait(actor) {
  return `<svg class="portrait" aria-hidden="true" viewBox="0 0 100 100"><use href="./cast.svg?v=4#${actor.id}"/></svg>`;
}
const roleTopic = topic => topic === 'club' ? '📚 책 토론' : topicName(topic);
function roleBanner(topic) {
  const actor = actors.find(a => a.topic === topic);
  return `<a class="role-banner" href="#roleplay${actor ? '/' + actor.id : ''}">
    <div><small>캐릭터 대화 연습 · ${actor ? roleTopic(topic) : Object.keys(progress.roles).length + ' / ' + scenes.length + ' 완료'}</small>
    <strong>${actor ? actor.name + ' 역할로 대화하기' : '오늘은 어떤 역할에 도전하시겠습니까?'}</strong>
    <span>질문을 듣고 직접 답한 뒤 내 목소리와 영국식 예시를 비교합니다.</span>
    <b>🎙️ 말하기 시작 ${icon('arrow',17)}</b></div>
    <div class="cast">${actor ? portrait(actor) : actors.map(portrait).join('')}</div></a>`;
}

const roleplay = (() => {
  let actor, style, scene, position, choices, mistakes, solved, clip;
  let marks, reviewKeys, currentKey, target, kind, pieces, order, reviewFromScene;
  const steps = ['💬 대사 고르기','🧩 어순 맞추기','✍️ 빈칸 채우기','💭 대사 떠올리기'];
  const group = () => scenes.filter(s => !s.club && s.actor === actor.id);
  const number = s => String(scenes.indexOf(s)+1).padStart(2,'0');
  const person = () => `<div class="player" style="--tint:${actor.color}">${portrait(actor)}
    <div><small>${actor.symbol} ${actor.name} · ${actor.trait} · ${actor.role}</small><b lang="en-GB">${actor.habit}</b>
    <span>${actor.anchor}</span></div></div>`;
  const coach = text => `<div class="coach"><small>대화 코치</small>${text}</div>`;
  const action = (name, label, cls='secondary', data='') =>
    `<button type="button" class="${cls}" data-role-action="${name}" ${data}>${label}</button>`;

  function stop() {
    if (!clip) return;
    clip.onended = clip.onerror = null;
    clip.pause();
    clip = null;
    $('.speaking')?.classList.remove('speaking');
  }
  function listen(button) {
    recorder.pauseForModel();
    const same = button.classList.contains('speaking');
    stop();
    if (same) return;
    const {turn, line, speed, source} = button.dataset;
    const file = source.startsWith('vocabulary/') ? source : source.startsWith('phrases/') || line === 'end' ? source + '-' + line :
      `${source}-${Number(turn)+1}-${line}`;
    const audio = new Audio(`./voices/${file}.mp3?v=${source.startsWith('vocabulary/')?'6':'5'}`);
    clip = audio;
    audio.playbackRate = Number(speed || 1);
    button.classList.add('speaking');
    audio.onended = () => { if (clip === audio) stop(); };
    const fail = () => {
      if (clip !== audio) return;
      stop();
      const transcript = $('#question-text');
      if (transcript && line === 'q') transcript.open = true;
      button.closest('.rehearsal > div')?.querySelector('details')?.setAttribute('open','');
      notify('음성을 재생할 수 없습니다. 화면의 대사를 확인하십시오.');
    };
    audio.onerror = fail;
    audio.play().catch(fail);
  }
  function player(index, line, label, speed=1, source=scene.id) {
    return action('listen', icon('sound',18) + label, 'play-line',
      `data-source="${source}" data-turn="${index}" data-line="${line}" data-speed="${speed}"`);
  }
  function display(title, html) {
    recorder.dispose();
    stop();
    main.innerHTML = `<section class="sub narrow roleplay">
      <div class="section-heading"><h1>${title}</h1><a href="#practical">실용영어 ${icon('right',16)}</a></div>
      ${html}</section>`;
    document.title = title + ' · 영잘알';
    main.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  function setup() {
    reviewKeys = null;
    const saved = training().resume;
    if (section === 'resume' && saved) {
      const task = scenes.find(s => s.id === saved.scene);
      actor = sceneActor(task);
      style = saved.style;
      return begin(task,saved.marks);
    }
    actor = actors.find(a => a.id === section);
    if (actor) {
      if (linkedScene()?.club) actor = sceneActor(linkedScene());
      return chooseStyle(true);
    }
    display('캐릭터 대화 연습', `
      ${practiceBar(true)}
      ${coach('오늘은 어떤 역할에 도전하시겠습니까? 여행과 학교에서 세 장면씩 연습하고 독서 모임에서 한 번 더 역할을 맡습니다.')}
      <div class="cast-list">${actors.map(a => {
        const tasks = scenes.filter(s => !s.club && s.actor === a.id);
        const done = tasks.filter(s => progress.roles[s.id]).length;
        return `<a href="#roleplay/${a.id}" style="--tint:${a.color}">
          ${portrait(a)}<div><small>${a.symbol} ${a.sign} · ${a.en}</small><h2>${a.name}</h2><b>${a.trait}</b></div>
          <p>${a.persona}</p><strong lang="en-GB">${a.habit}</strong>
          <span>${roleTopic(a.topic)} · ${done} / ${tasks.length} 완료 ${icon('right',16)}</span></a>`;
      }).join('')}</div>
      <h2 class="edit-group">📚 독서 모임 대화</h2>
      <div class="mini-scenes">${scenes.filter(s=>s.club).map(s=>`<a href="${sceneRoute(s.id)}">${sceneActor(s).symbol} ${s.title} ${progress.roles[s.id]?'✓':''}${icon('right',16)}</a>`).join('')}</div>
      <a class="secondary" href="#club">💬 다섯 단계로 내 의견 말하기</a>
      <p class="role-summary">전체 과제 ${Object.keys(progress.roles).length} / ${scenes.length} 완료</p>`);
  }
  const linkedScene = () => scenes.find(s => s.actor === actor.id && s.id === location.hash.split('/')[2]);
  function chooseStyle(greet = false) {
    const sample = (line,label) => player(0,line,label,1,actor.source || actor.id);
    display('답변 방식 정하기', `
      ${person()}
      <p class="role-guide">${linkedScene()?.setting || actor.profile}</p>
      <div class="my-line"><span lang="en-GB">${actor.hello}</span>${sample('hello','인사 듣기')}</div>
      ${coach('이제 ' + actor.name + ' 역할입니다. 다음 질문에 어떻게 답하시겠습니까?')}
      <div class="style-example"><span lang="en-GB">${actor.demo.question}</span>
        <p>${actor.demo.meaning}</p>${sample('q','예시 질문 듣기')}</div>
      <div class="style-options">${Object.entries(replyStyles).map(([id,mode]) => `
        <div class="style-option">
          <strong>${mode.name}</strong><span>${mode.hint}</span>
          <b lang="en-GB">${actor.demo[id]}</b>
          <div class="role-tools">${sample(id,'답변 듣기')}
            ${action('style','이 방식 선택','primary',`data-style="${id}" aria-label="${mode.name} 선택"`)}</div>
        </div>`).join('')}</div>
      <a class="text" href="#roleplay">캐릭터 다시 고르기</a>`);
    if (greet && window.navigator?.userActivation?.hasBeenActive) listen($('.my-line button'));
  }
  function chooseScene() {
    display('대화 과제 고르기', `
      ${person()}<div class="my-line">${replyStyles[style].name}</div>
      ${coach('질문을 듣고 네 번 답합니다. 먼저 직접 말하고 예시와 비교합니다. 말하기 어려운 곳에서는 글로도 답할 수 있습니다.')}
      <div class="scene-list">${group().map(s => {
        const best = progress.roles[s.id]?.[style];
        return action('begin', `<small>과제 ${number(s)}${best === undefined ? '' : ' · 완료 · 최고 기록 ' + best + '/' + s.turns.length}</small>
          <strong>${s.title} ${icon('right',17)}</strong><span>${s.setting}</span>`, 'style-option', `data-scene="${s.id}"`);
      }).join('')}</div>
      <div class="role-tools">${action('choose-style','방식 바꾸기','text')}<a class="text" href="#roleplay">캐릭터 바꾸기</a></div>`);
  }
  function begin(task, previous=[]) {
    scene = task;
    actor = sceneActor(task);
    reviewKeys = null;
    marks = [...previous];
    position = marks.length;
    training().resume = {scene:scene.id,style,marks:[...marks]};
    save();
    ask();
  }
  function review(keys) {
    reviewFromScene = !!keys;
    const topic = topics.find(t => t.id === section);
    reviewKeys = keys || practiceQueue(topic?.id);
    marks = [];
    position = 0;
    ask();
  }
  function model(label, speed=1) {
    const {phrase,scene:task,i,style:mode} = practiceCards.get(currentKey);
    return phrase ? player(0,'en',label,speed,'phrases/'+phrase.id) : player(i,mode,label,speed,task.id);
  }
  function ask() {
    currentKey = reviewKeys ? reviewKeys[position] : `${scene.id}:${position}:${style}`;
    const card = practiceCards.get(currentKey);
    const {phrase,scene:task,i,style:mode,line} = card;
    const turn = task?.turns[i];
    const who = task && sceneActor(task);
    solved = false;
    mistakes = 0;
    const level = training().memory[currentKey]?.level || 0;
    kind = reviewKeys ? (level > 0 ? 3 : 1) : position;
    target = kind === 2 ? turn.focus : line;
    const count = reviewKeys ? reviewKeys.length : scene.turns.length;
    choices = kind === 0 ? replyChoices(turn,mode) : [];
    const clues = turn && (mode === 'same' ? turn.clues : [...turn.clues].reverse());
    const history = !reviewKeys && position ? `
      <details class="history"><summary>앞선 대화 ${position}개 보기</summary>
      ${scene.turns.slice(0,position).map(t=>`<p lang="en-GB">${t.question}</p><p class="my-line" lang="en-GB">${t.reply[style]}</p>`).join('')}</details>
      <div class="my-line previous" lang="en-GB">${scene.turns[position-1].reply[style]}</div>` : '';
    display(reviewKeys ? '표현 떠올리기' : scene.title, `
      <div class="role-meter"><small>${reviewKeys ? '기억 연습' : '과제 '+number(scene)} · ${position+1} / ${count}</small>
        ${reviewKeys ? '<a class="text" href="#practical">연습 종료</a>' : action('tasks',scene.club?'책 토론 목록':'과제 목록','text')}</div>
      <progress class="step-progress" max="${count}" value="${position}" aria-label="완료한 문답"></progress>
      ${phrase ? `<div class="their-line"><small>${roleTopic(phrase.topic)} · ${phrase.speaker} 역할</small>
        <h2>${phrase.ko}</h2><p>영어로 어떻게 말하겠습니까?</p></div>` :
        `${history || (!reviewKeys ? person() : '')}
        <div class="their-line"><small>${who.partner} → ${who.name}</small>
          <div class="role-tools">${player(i,'q','질문 다시 듣기',1,task.id)}${player(i,'q','천천히 듣기',0.75,task.id)}</div>
          <details id="question-text"><summary>질문과 해석</summary>
            <p lang="en-GB">${turn.question}</p><p>${turn.meaning}</p></details>
        </div>
        <div class="role-guide"><b>${replyStyles[mode].name}</b>
          <p>${clues.join(' → ')}</p></div>`}
      <h2>🎙️ 내 차례입니다</h2>
      <p class="help">${phrase?'우리말을 보고 영어로 말합니다.':'위의 두 단서를 순서대로 넣어 영어로 답합니다.'} 녹음한 뒤 예시와 직접 비교할 수 있습니다.</p>
      ${recorder.panel()}
      <div class="role-tools" id="oral-actions">${action('spoken','말했습니다 · 예시 확인','primary')}
      ${action('text-mode','글로 연습하기','text')}</div>
      <div id="oral-model" class="oral-model" tabindex="-1" hidden></div>
      <div id="replies" hidden><h2 tabindex="-1">${steps[kind]}</h2>
        <div id="exercise"></div>
        <div id="role-feedback" role="status" tabindex="-1"></div>
      </div>`);
    recorder.mount();
    if (turn) listen($('#question-text').closest('.their-line').querySelector('button'));
  }
  function exercise() {
    const el = $('#exercise');
    if (kind === 0) {
      el.innerHTML = `<div id="think"><p>먼저 ${actor.name} 역할로 소리 내어 답합니다.</p>
          ${action('reveal','답변 선택지 보기 ' + icon('arrow',18),'primary')}</div>
          <div class="choices" hidden>${choices.map((line,i) =>
            action('answer',`<b>${'ABC'[i]}</b><span lang="en-GB">${line}</span>`, 'choice', `data-index="${i}"`)).join('')}</div>`;
      return;
    }
    if (kind === 1) {
      pieces = shuffle(target.split(' '));
      if (pieces.join(' ') === target) pieces.push(pieces.shift());
      order = [];
      el.innerHTML = `<p class="help">단어를 순서대로 누릅니다. 위에 놓인 단어를 누르면 뺄 수 있습니다.</p>
        <div class="words built" role="group" lang="en-GB" aria-label="내 대사" aria-live="polite"></div>
        <div class="words bank" lang="en-GB">${pieces.map((p,i) => action('pick',p,'piece',`data-index="${i}"`)).join('')}</div>
        <div class="role-tools">${action('verify','확인하기','primary','disabled')}${action('clear','다시 놓기','text')}
        ${action('hint','💡 힌트','text')}</div><div id="hint" role="status"></div>`;
      return;
    }
    const {line} = practiceCards.get(currentKey);
    const start = line.toLowerCase().indexOf(target.toLowerCase());
    el.innerHTML = `<form id="utterance" autocomplete="off">
      <label for="written">${kind===2 ? '빠진 표현을 입력하십시오.' : '소리 내어 답한 다음 연습할 대사를 영어로 쓰십시오.'}</label>
      ${kind===2 ? `<blockquote lang="en-GB">${line.slice(0,start)}<strong> ____ </strong>${line.slice(start+target.length)}</blockquote>` : ''}
      <input lang="en-GB" id="written" spellcheck="false" autocapitalize="off" maxlength="280" placeholder="${kind===2 ? 'Missing words' : 'Your reply'}">
      <p class="help">연습 대사와 비교합니다. 대소문자와 문장 끝의 구두점은 채점하지 않습니다.</p>
      <div class="role-tools"><button class="primary" type="submit">확인하기</button>
        ${model('대사 미리 듣기',0.85)}${action('hint','💡 힌트','text')}${kind===3 ? action('tiles','단어 보기로 전환','text') : ''}</div>
      <div id="hint" role="status"></div></form>`;
    $('#utterance').onsubmit = e => { e.preventDefault(); verify(); };
  }
  function updateWords() {
    $('.built').innerHTML = order.map(i => action('remove',pieces[i],'piece',`data-index="${i}" aria-label="${pieces[i]} 빼기"`)).join('');
    document.querySelectorAll('.bank button').forEach((b,i) => b.disabled = order.includes(i));
    $('[data-role-action="verify"]').disabled = order.length!==pieces.length;
    $('#role-feedback').textContent = '';
  }
  function hint() {
    mistakes++;
    const next = kind === 1 ? target.split(' ').slice(0,order.length+1).join(' ') : target;
    $('#hint').innerHTML = `<span lang="en-GB">${next}</span>${model('대사 듣기',0.8)}`;
  }
  function hearModel() {
    if (solved) return;
    $('#oral-actions').hidden=true;
    const {phrase,line}=practiceCards.get(currentKey);
    const region=$('#oral-model');
    region.hidden=false;
    region.innerHTML=`<small>영국식 답변 예시</small><blockquote lang="en-GB">${line}</blockquote>
      ${model('예시 듣기')}${model('천천히 듣기',0.78)}
      <p>${phrase?'상황에 맞게 뜻을 전달했습니까?':'두 내용을 정한 순서와 길이에 맞게 말했습니까?'} 다른 표현으로 답해도 됩니다. 예시를 듣고 강세와 호흡을 맞춰 한 번 더 말합니다.</p>
      <div class="role-tools">${action('oral-ok','스스로 말했습니다','primary')}${action('oral-weak','복습에 추가하고 계속')}
        ${action('oral-retry','가리고 다시 말하기','text')}</div>`;
    region.focus();
    listen($('#oral-model button'));
  }
  function verify(button, oral=false) {
    if (solved) return;
    const typed = kind > 1;
    const value = oral ? target : typed ? $('#written').value :
      kind === 1 ? order.map(i => pieces[i]).join(' ') : choices[button.dataset.index];
    if (!written(value)) { $('#written')?.focus(); return; }
    stop();
    const feedback = $('#role-feedback');
    feedback.classList.toggle('retrying',written(value)!==written(target));
    const {phrase,scene:task,i,style:mode,line} = practiceCards.get(currentKey);
    const turn = task?.turns[i];
    if (written(value)!==written(target)) {
      mistakes++;
      let reason = '연습 대사와 표현이 다릅니다. 힌트를 보거나 다시 써 보십시오.';
      if (kind === 0) {
        button.disabled = true;
        button.classList.add('wrong');
        reason = value === turn.reply[otherStyle(mode)] ? '내용은 맞습니다. '+replyStyles[mode].hint :
          '전달할 내용이 다릅니다. 두 단서를 다시 확인하십시오.';
      } else if (kind === 1) {
        const words = target.split(' ');
        const index = order.findIndex((n,j) => written(words[j]) !== written(pieces[n]));
        reason = `${index+1}번째 단어부터 순서가 다릅니다. 위의 단어를 눌러 위치를 바꿉니다.`;
      }
      feedback.innerHTML = `<p>🔎 ${reason}</p>`;
      if (typed) $('#written').focus();
      feedback.scrollIntoView({block:'nearest'});
      return;
    }
    solved = true;
    if (oral) {
      if (!progress.spoken.includes(currentKey)) progress.spoken.push(currentKey);
      $('#oral-model').hidden=true;
      $('#replies').hidden=false;
      $('#replies h2').hidden=true;
    }
    marks.push(!mistakes);
    const last = marks.length === (reviewKeys || scene.turns).length;
    if (!reviewKeys) {
      if (last) {
        const records = progress.roles[scene.id] ??= {};
        records[style] = Math.max(records[style] || 0, marks.filter(Boolean).length);
        training().resume = null;
      } else training().resume = {scene:scene.id,style,marks:[...marks]};
    }
    recordPractice(currentKey,!mistakes);
    const t = training();
    $('#exercise').hidden = true;
    $('.step-progress').value = marks.length;
    feedback.innerHTML = `<b>${mistakes ? '🌱 해냈습니다. 잠시 뒤 다시 연습합니다.' : oral ? '🎙️ 직접 말하고 점검했습니다.' : '✨ 한 번에 맞혔습니다!'}</b>
      <div class="my-line"><p lang="en-GB">${line}</p>${model('예시 대사 듣기')}</div>
      ${phrase ? `<div class="their-line"><small>${phrase.listener}</small><p lang="en-GB">${phrase.cue}</p>
        <p>${phrase.translation}</p>${player(0,'cue','답변 듣기',1,'phrases/'+phrase.id)}</div><p>${phrase.tip}</p>` : ''}
      <div class="role-tools"><b>🎯 오늘 ${t.done.length} / ${t.goal}</b>
        ${action('next', last ? (reviewKeys ? '연습 결과 보기' : '마지막 대사 듣기') : (reviewKeys ? '다음 표현' : '대화 이어가기') + icon('arrow',17),'primary')}</div>`;
    feedback.focus({preventScroll:true});
    feedback.scrollIntoView({block:'nearest'});
    if (!oral) listen($('#role-feedback .play-line'));
  }
  function result() {
    const next = scenes[scenes.indexOf(scene)+1];
    const weak = (reviewKeys || scene.turns.map((_,i)=>`${scene.id}:${i}:${style}`)).filter((_,i)=>!marks[i]);
    const extra = reviewKeys && !reviewFromScene;
    display(reviewKeys ? '기억 연습 완료' : '대화 연습 완료', `
      ${reviewKeys ? '' : `<div class="their-line"><small>${actor.partner}</small><p lang="en-GB">${scene.ending[0]}</p>
        <p>${scene.ending[1]}</p>${player(0,'end','마지막 대사 듣기')}</div>`}
      <h2>🎉 ${marks.length}개 완료 · 한 번에 해낸 표현 ${marks.filter(Boolean).length}개</h2>
      <p class="role-summary">도움 없이 떠올린 표현은 복습 간격이 점차 길어집니다.</p>
      ${weak.length ? action('weak',`🔁 어려웠던 표현 ${weak.length}개 다시 연습`,'primary wide') : ''}
      ${!extra ? `<div class="role-tools">
        ${!next?.club && next?.actor === actor.id ? action('next-scene','다음 장면으로','primary') : '<a class="primary" href="#roleplay">캐릭터 고르기</a>'}
        ${action('again','다시 연습')}${action('switch',replyStyles[otherStyle(style)].name)}
        ${action('tasks',scene.club?'책 토론 목록':'과제 목록','text')}</div>
        ${scene.club ? `<div class="role-tools">${discussionLink(scene.id)}<a class="secondary" href="#read/${scene.id}">📖 원문에서 근거 찾기</a></div>` : ''}
        ${coach('이번에는 보기 없이 연기해 봅니다. 질문을 다시 듣고 답한 뒤 대사를 펼쳐 확인합니다.')}
        <div class="rehearsal">${scene.turns.map((turn,i) => `<div>
          ${player(i,'q','질문 ' + (i+1) + ' 듣기')}
          <details><summary>대사 확인</summary><p lang="en-GB">${turn.question}</p>
            <p lang="en-GB">${turn.reply[style]}</p>${player(i,style,'모범 답변 듣기')}</details></div>`).join('')}</div>` : ''}
      ${practiceBar(true)}${extra ? '<a class="text" href="#roleplay">🎭 대화에서 써 보기</a>' : ''}`);
    if (!reviewKeys) listen($('.their-line .play-line'));
  }
  function handle(button) {
    const idx = Number(button.dataset.index);
    switch (button.dataset.roleAction) {
      case 'style': style = button.dataset.style; if (linkedScene()) begin(linkedScene()); else chooseScene(); break;
      case 'choose-style': chooseStyle(); break;
      case 'tasks': if (scene?.club) location.hash='club'; else chooseScene(); break;
      case 'begin': begin(group().find(s => s.id === button.dataset.scene)); break;
      case 'listen': listen(button); break;
      case 'spoken': hearModel(); break;
      case 'oral-ok': verify(button,true); break;
      case 'oral-weak': mistakes++; verify(button,true); break;
      case 'oral-retry':
        mistakes++;
        stop();
        $('#oral-model').hidden=true;
        $('#oral-actions').hidden=false;
        $('[data-role-action="spoken"]').focus();
        break;
      case 'text-mode':
        stop();
        recorder.pauseForModel();
        $('#oral-actions').hidden=true;
        $('#replies').hidden=false;
        exercise();
        $('#replies h2').focus();
        if (kind===0) handle($('[data-role-action="reveal"]'));
        break;
      case 'reveal':
        $('#think').hidden = true;
        $('#replies .choices').hidden = false;
        $('#replies .choice').focus({preventScroll:true});
        $('#replies').scrollIntoView({block:'nearest'});
        break;
      case 'pick': order.push(idx); updateWords(); break;
      case 'remove': order = order.filter(i=>i!==idx); updateWords(); break;
      case 'clear': order = []; updateWords(); break;
      case 'tiles': kind = 1; mistakes++; $('#role-feedback').textContent=''; exercise(); $('#replies h2').focus(); break;
      case 'hint': hint(); break;
      case 'verify':
      case 'answer': verify(button); break;
      case 'next': if (++position < (reviewKeys || scene.turns).length) ask(); else result(); break;
      case 'weak': {
        const keys = reviewKeys || scene.turns.map((_,i)=>`${scene.id}:${i}:${style}`);
        const fromScene = !reviewKeys || reviewFromScene;
        review(keys.filter((_,i)=>!marks[i]));
        reviewFromScene = fromScene;
        break;
      }
      case 'again': begin(scene); break;
      case 'switch': style = otherStyle(style); begin(scene); break;
      case 'next-scene': begin(scenes[scenes.indexOf(scene)+1]); break;
    }
  }
  return {setup,handle,stop,listen,review};
})();
