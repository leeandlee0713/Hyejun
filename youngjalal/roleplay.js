'use strict';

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
  return `<svg class="portrait" aria-hidden="true" viewBox="0 0 100 100"><use href="./cast.svg#${actor.id}"/></svg>`;
}
function roleBanner(topic) {
  const actor = actors.find(a => a.topic === topic);
  return `<a class="role-banner" href="#roleplay${actor ? '/' + actor.id : ''}">
    <div><small>캐릭터 대화 연습 · ${actor ? topicName(topic) : Object.keys(progress.roles).length + ' / ' + scenes.length + ' 완료'}</small>
    <strong>${actor ? actor.name + ' 역할로 대화하기' : '오늘은 어떤 역할을 해 볼까요?'}</strong>
    <span>질문을 듣고 내 역할에 맞게 답합니다.</span>
    <b>대화 시작하기 ${icon('arrow',17)}</b></div>
    <div class="cast">${actor ? portrait(actor) : actors.map(portrait).join('')}</div></a>`;
}

const roleplay = (() => {
  let actor, style, scene, position, choices, mistakes, score, solved, clip;
  const group = () => scenes.filter(s => s.actor === actor.id);
  const number = s => String(scenes.indexOf(s)+1).padStart(2,'0');
  const person = () => `<div class="player" style="--tint:${actor.color}">${portrait(actor)}
    <div><small>${actor.role} · ${actor.name}</small><b lang="en">${actor.habit}</b>
    <span>${actor.anchor}</span></div></div>`;
  const coach = text => `<div class="coach"><small>대화 코치</small>${text}</div>`;
  const action = (name, label, cls='secondary', data='') =>
    `<button type="button" class="${cls}" data-role-action="${name}" ${data}>${label}</button>`;

  function stop() {
    if (!clip) return;
    clip.onended = clip.onerror = null;
    clip.pause();
    clip = null;
    $('.play-line.speaking')?.classList.remove('speaking');
  }
  function listen(button) {
    const same = button.classList.contains('speaking');
    stop();
    if (same) return;
    const {turn, line, speed, source} = button.dataset;
    const audio = new Audio(`./voices/${source}-${Number(turn)+1}-${line}.mp3`);
    clip = audio;
    audio.playbackRate = Number(speed);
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
    stop();
    main.innerHTML = `<section class="sub narrow roleplay">
      <div class="section-heading"><h1>${title}</h1><a href="#phrases">일상 회화 ${icon('right',16)}</a></div>
      ${html}</section>`;
    document.title = title + ' · 영잘알';
    main.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  function setup() {
    actor = actors.find(a => a.id === section);
    if (actor) return chooseStyle(true);
    display('캐릭터 대화 연습', `
      ${coach('오늘은 어떤 역할을 해 볼까요? 캐릭터마다 이어지는 대화가 세 편씩 있습니다.')}
      <div class="cast-list">${actors.map(a => {
        const tasks = scenes.filter(s => s.actor === a.id);
        const done = tasks.filter(s => progress.roles[s.id]).length;
        return `<a href="#roleplay/${a.id}" style="--tint:${a.color}">
          ${portrait(a)}<div><small>${topicName(a.topic)}</small><h2>${a.name}</h2></div>
          <p>${a.profile}</p><strong lang="en">${a.habit}</strong>
          <span>${done} / ${tasks.length} 완료 ${icon('right',16)}</span></a>`;
      }).join('')}</div>
      <p class="role-summary">전체 과제 ${Object.keys(progress.roles).length} / ${scenes.length} 완료</p>`);
  }
  function chooseStyle(greet = false) {
    const sample = (line,label) => player(0,line,label,1,actor.id);
    display('답변 방식 정하기', `
      ${person()}
      <div class="my-line"><span lang="en">${actor.hello}</span>${sample('hello','인사 듣기')}</div>
      ${coach('이제 ' + actor.name + ' 역할입니다. 다음 질문에 어떻게 답하시겠습니까?')}
      <div class="style-example"><span lang="en">${actor.demo.question}</span>
        <p>${actor.demo.meaning}</p>${sample('q','예시 질문 듣기')}</div>
      <div class="style-options">${Object.entries(replyStyles).map(([id,mode]) => `
        <div class="style-option">
          <strong>${mode.name}</strong><span>${mode.hint}</span>
          <b lang="en">${actor.demo[id]}</b>
          <div class="role-tools">${sample(id,'답변 듣기')}
            ${action('style','이 방식 선택','primary',`data-style="${id}" aria-label="${mode.name} 선택"`)}</div>
        </div>`).join('')}</div>
      <a class="text" href="#roleplay">캐릭터 다시 고르기</a>`);
    if (greet && window.navigator?.userActivation?.hasBeenActive) listen($('.my-line button'));
  }
  function chooseScene() {
    display('대화 과제 고르기', `
      ${person()}<div class="my-line">${replyStyles[style].name}</div>
      ${coach('어느 장면부터 시작할까요? 질문을 듣고 먼저 소리 내어 답한 다음, 보기에서 대사를 고릅니다.')}
      <div class="scene-list">${group().map(s => {
        const best = progress.roles[s.id]?.[style];
        return action('begin', `<small>과제 ${number(s)}${best === undefined ? '' : ' · 완료 · 최고 기록 ' + best + '/' + s.turns.length}</small>
          <strong>${s.title} ${icon('right',17)}</strong><span>${s.setting}</span>`, 'style-option', `data-scene="${s.id}"`);
      }).join('')}</div>
      <div class="role-tools">${action('choose-style','방식 바꾸기','text')}<a class="text" href="#roleplay">캐릭터 바꾸기</a></div>`);
  }
  function begin(task) {
    scene = task;
    position = score = 0;
    ask();
  }
  function ask() {
    const turn = scene.turns[position];
    choices = replyChoices(turn, style);
    solved = false;
    mistakes = 0;
    display(scene.title, `
      <div class="role-meter"><small>과제 ${number(scene)} · 문답 ${position+1} / ${scene.turns.length}</small>
        ${action('tasks','과제 목록','text')}</div>
      ${person()}
      <div class="role-guide"><b>${replyStyles[style].name}</b>
        <p>${turn.clues.join(' · ')}</p></div>
      <div class="their-line">
        <small>${actor.partner}</small>
        <div class="role-tools">${player(position,'q','질문 다시 듣기')}${player(position,'q','천천히 듣기',0.75)}</div>
        <details id="question-text"><summary>질문과 해석</summary>
          <p lang="en">${turn.question}</p><p>${turn.meaning}</p>
        </details>
      </div>
      <div id="think"><p>먼저 ‘${actor.name}’ 역할로 소리 내어 답해 봅니다.</p>
        ${action('reveal','답변 선택지 보기 ' + icon('arrow',18),'primary')}</div>
      <div id="replies" hidden>
        <h2 tabindex="-1">${actor.name}의 대사를 고르십시오.</h2>
        <div class="choices">${choices.map((line,i) =>
          action('answer',`<b>${'ABC'[i]}</b><span lang="en">${line}</span>`, 'choice', `data-index="${i}"`)).join('')}</div>
        <div id="role-feedback" role="status" tabindex="-1"></div>
      </div>`);
    listen($('.play-line'));
  }
  function answer(button) {
    if (solved || button.disabled) return;
    stop();
    const turn = scene.turns[position];
    const selected = choices[button.dataset.index];
    const feedback = $('#role-feedback');
    button.disabled = true;
    solved = selected === turn.reply[style];
    button.classList.add(solved ? 'right' : 'wrong');
    button.insertAdjacentHTML('beforeend',icon(solved ? 'check' : 'close',18));
    if (!solved) {
      mistakes++;
      const reason = selected === turn.reply[otherStyle(style)]
        ? '내용은 맞습니다. ' + replyStyles[style].hint
        : '답변 형식은 맞지만 내용이 다릅니다. 두 단서를 확인하십시오. ' + turn.clues.join(' · ');
      feedback.innerHTML = `<p>${reason}</p><b>다시 선택하십시오.</b>`;
    } else {
      if (!mistakes) score++;
      const last = position === scene.turns.length-1;
      if (last) {
        const records = progress.roles[scene.id] ??= {};
        records[style] = Math.max(records[style] || 0, score);
      }
      save(true);
      document.querySelectorAll('#replies .choice').forEach(el => el.disabled = true);
      const order = style === 'same' ? turn.clues : [...turn.clues].reverse();
      feedback.innerHTML = `<b>정답입니다. ${order.join(' → ')}</b>
        <p lang="en">${turn.reply[style]}</p>
        <div class="role-tools">${player(position,style,'모범 답변 듣기')}
          ${action('next', last ? '연습 결과 보기' : '다음 질문 듣기','primary')}</div>`;
    }
    feedback.focus({preventScroll:true});
    feedback.scrollIntoView({block:'nearest'});
  }
  function result() {
    const next = scenes[scenes.indexOf(scene)+1];
    display('대화 연습 완료', `
      ${person()}
      <h2 class="edit-group">${scene.title} · ${scene.turns.length}문답 완료</h2>
      <p class="role-summary">한 번에 맞힌 문답 ${score} / ${scene.turns.length} · 전체 과제 ${Object.keys(progress.roles).length} / ${scenes.length} 완료</p>
      ${coach('이번에는 보기 없이 연기해 봅니다. 질문을 다시 듣고 답한 뒤 대사를 펼쳐 확인합니다.')}
      <div class="rehearsal">${scene.turns.map((turn,i) => `<div>
        ${player(i,'q','질문 ' + (i+1) + ' 듣기')}
        <details><summary>대사 확인</summary><p lang="en">${turn.question}</p>
          <p lang="en">${turn.reply[style]}</p>${player(i,style,'모범 답변 듣기')}</details></div>`).join('')}</div>
      <div class="role-tools">
        ${next?.actor === actor.id ? action('next-scene','다음 과제','primary') : '<a class="primary" href="#roleplay">캐릭터 고르기</a>'}
        ${action('again','같은 방식으로 다시 연습')}
        ${action('switch',replyStyles[otherStyle(style)].name)}
        ${action('tasks','과제 목록','text')}
      </div>`);
  }
  function handle(button) {
    switch (button.dataset.roleAction) {
      case 'style': style = button.dataset.style; chooseScene(); break;
      case 'choose-style': chooseStyle(); break;
      case 'tasks': chooseScene(); break;
      case 'begin': begin(group().find(s => s.id === button.dataset.scene)); break;
      case 'listen': listen(button); break;
      case 'reveal':
        $('#think').hidden = true;
        $('#replies').hidden = false;
        $('#replies h2').focus({preventScroll:true});
        $('#replies').scrollIntoView({block:'nearest'});
        break;
      case 'answer': answer(button); break;
      case 'next': if (++position < scene.turns.length) ask(); else result(); break;
      case 'again': begin(scene); break;
      case 'switch': style = otherStyle(style); begin(scene); break;
      case 'next-scene': begin(scenes[scenes.indexOf(scene)+1]); break;
    }
  }
  return {setup,handle,stop};
})();
