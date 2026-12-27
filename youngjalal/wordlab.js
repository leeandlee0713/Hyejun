'use strict';

function validWords(rows) {
  return rows && typeof rows==='object' && !Array.isArray(rows) &&
    Object.entries(rows).every(([id,row])=>vocabulary.has(id) && row && typeof row.saved==='boolean' &&
      (row.known===undefined || typeof row.known==='boolean') &&
      typeof row.note==='string' && row.note.length<=500 && Number.isInteger(row.level) &&
      row.level>=0 && row.level<intervals.length && ((row.due===null && row.level===0) || (validCount(row.due) && row.due<=dayNumber()+31)));
}
function wordState(id) {
  return progress.words[id] ??= {saved:false,note:'',level:0,due:null};
}
const wordDue = id => !wordKnown(id) && progress.words[id]?.due!=null && progress.words[id].due<=dayNumber();
const wordCount = () => Object.values(progress.words).filter(row=>row.due!==null).length;
const wordAudio = v => `<button type="button" class="play-line" data-role-action="listen" data-source="vocabulary/${v.id}" data-speed="1">${icon('sound',18)} 예문 듣기</button>`;
const wordLink = v => `<a href="#word/${v.id}"><span lang="en-GB">${v.en}</span> · ${v.ko}</a>`;
const wordKnown=id=>progress.words[id]?.known===true;
function setKnown(id,known) {
  wordState(id).known=known;
  save();
}
function wordTile(v) {
  const status=wordKnown(v.id)?'아는 표현':wordDue(v.id)?'복습':progress.words[v.id]?.level?'연습함':'';
  return `<a class="lex-entry" href="#word/${v.id}"><div><small>${v.group||levelNames[v.level]}${progress.words[v.id]?.saved?' · ★':''}</small>
    <strong lang="en-GB">${v.en}</strong><p>${v.ko}</p></div><span>${status}</span>${icon('right',17)}</a>`;
}
function wordList(scope) {
  if (scope==='focus') return focusWords;
  if (scope==='known') return lexicon.filter(v=>wordKnown(v.id));
  if (scope==='saved') return lexicon.filter(v=>progress.words[v.id]?.saved);
  if (scope==='due') return lexicon.filter(v=>wordDue(v.id)).sort((a,b)=>progress.words[a.id].due-progress.words[b.id].due);
  if (Object.hasOwn(levelNames,scope)) return lexicon.filter(v=>v.level===scope);
  return lexicon;
}
function wordMatches(v,term) {
  return [v.en,v.ko,v.root,v.extra,v.group,v.family,v.cue,v.tip,v.example,v.translation,levelNames[v.level]].filter(Boolean)
    .some(value=>normalize(value).includes(term));
}
const mindGroups=[...new Set(feelings.map(f=>f[1]))];
function matchesGroup(v,scope,filter) {
  if (!filter) return true;
  return scope==='focus'?v.anchor===filter:v.group===filter;
}
const starterQueue=()=>startingWords.filter(v=>!wordKnown(v.id));
function focusCover() {
  const start=starterQueue().length;
  const progressCount=focusWords.filter(v=>progress.words[v.id]?.due!=null).length;
  return `<div class="focus-cover">
    <div class="focus-title"><span class="imprint" lang="en-GB">The Expression Book</span>
      <h2>한 장면, 두 가지 표현</h2>
      <p>같은 장면을 두고 뉘앙스가 어떻게 달라지는지 비교합니다. 예문을 가리고 새 상황에 맞게 말해 봅니다.</p>
      <div class="role-tools">
        ${start?`<a class="primary" href="#recite/start">표현 ${start}개로 시작 ${icon('arrow',16)}</a>`:''}
        ${focusWords.some(v=>!wordKnown(v.id))?'<a class="text" href="#recite/focus">다른 표현 연습하기</a>':'<a class="text" href="#vocab/master">학술 심화로 이동</a>'}
      </div>
      <span class="focus-score">추천 표현 ${progressCount} / ${focusWords.length} 연습</span>
    </div>
    <div class="focus-paths">${focusPaths.map((path,i)=>`<a href="#vocab/focus/${path.id}">
      <i>0${i+1}</i><div><strong lang="en-GB">${startingWords[i].en}</strong><span>${path.label} · 21개</span></div>${icon('right',17)}</a>`).join('')}</div>
  </div>`;
}
function wordHome() {
  const sets={...levelNames,all:'전체',saved:'★ 보관',due:'복습',known:'아는 표현'};
  const scope=Object.hasOwn(sets,section)?section:'focus';
  const path=scope==='focus' && focusPaths.find(p=>p.id===location.hash.split('/')[2]);
  const groups=scope==='focus'?focusPaths.map(p=>[p.id,p.label]):scope==='mind'?mindGroups.map(g=>[g,g]):[];
  main.innerHTML=`<section class="sub lexicon">
    <div class="section-heading"><h1>어휘향상</h1><span>연습한 표현 <b>${wordCount()} / ${lexicon.length}</b></span></div>
    ${scope==='focus'&&!path?focusCover():''}
    <div class="tabs lex-tabs">${Object.entries(sets).map(([key,label])=>`<a href="#vocab/${key}" ${key===scope?'aria-current="page"':''}>${label} ${wordList(key).length}</a>`).join('')}</div>
    ${scope==='exam'||scope==='grad'?'<p class="help">두 수준은 연습용 분류입니다. 같은 어근을 공유하는 수능·대학원 어휘를 한 쌍씩 익힐 수 있습니다.</p>':''}
    ${scope==='known'?'<p class="help">아는 표현은 자동 연습과 복습에서 빠집니다. 표현을 열고 ‘연습에 다시 넣기’를 누르면 복귀합니다.</p>':''}
    ${scope==='master'?'<p class="help">논문과 비평에 쓰이는 논증·인식론 어휘를 문맥 속에서 떠올립니다. 예문을 완성한 뒤 표현의 쓰임과 관련어를 확인합니다.</p>':''}
    ${path?`<div class="path-head"><h2>${path.label}</h2><a class="primary" href="#recite/contrast/${path.id}">두 표현 비교 연습 ${icon('arrow',16)}</a></div>`:''}
    <div class="lex-find"><label class="searchbox">${icon('search',20)}
      <input type="search" aria-label="어휘 검색" placeholder="${scope==='focus'&&!path?'전체 어휘에서 검색':'이 목록에서 검색'}"></label>
      ${groups.length?`<select id="word-group" aria-label="표현 주제"><option value="">모든 주제</option>${groups.map(([id,label])=>`<option value="${id}" ${id===path?.id?'selected':''}>${label}</option>`).join('')}</select>`:''}
    </div>
    <div class="section-heading"><h2 id="lex-count" aria-live="polite"></h2>
      <a id="lex-train" href="#recite/${scope}">가리고 연습하기 ${icon('right',16)}</a></div>
    <div class="lex-list" id="word-list"></div></section>`;
  const search=$('.lex-find input'),group=$('#word-group');
  function filter() {
    const term=normalize(search.value);
    const target=term&&scope==='focus'&&!group?.value?'all':scope;
    const items=wordList(target).filter(v=>(!term||wordMatches(v,term))&&matchesGroup(v,target,group?.value));
    const topic=groups.find(([id])=>id===group?.value);
    $('#lex-count').textContent=(topic?.[1]||sets[target])+' · '+items.length;
    const train=$('#lex-train');
    train.hidden=!items.some(v=>!wordKnown(v.id));
    const suffix=topic?'/'+(target==='focus'?topic[0]:'group-'+mindGroups.indexOf(topic[0])):'';
    train.href='#recite/'+target+suffix+(term?'/q-'+encodeURIComponent(term.slice(0,80)):'');
    $('#word-list').innerHTML=items.map(wordTile).join('') ||
      `<p class="empty">${term?'일치하는 표현이 없습니다.':scope==='known'?'연습할 때 이미 아는 표현을 건너뛰면 이곳에 모입니다.':scope==='saved'?'단어 화면에서 별표를 눌러 모을 수 있습니다.':'지금 복습할 표현이 없습니다.'}</p>`;
  }
  search.oninput=filter;
  if (group) group.onchange=()=>{
    if (scope==='focus') location.hash='vocab/focus'+(group.value?'/'+group.value:'');
    else filter();
  };
  filter();
}
function contrast(v) {
  const path=focusPathFor(v);
  if (!path || ![path.id,path.peer].includes(v.id)) return '';
  return `<section class="word-contrast">
    <h2>한 장면, 두 가지 표현</h2><p>${path.scene}</p>
    ${path.cases.map(([line,ko],i)=>{
      const w=vocabulary.get(i?path.peer:path.id);
      return `<div><strong>${w===v?w.en:`<a href="#word/${w.id}">${w.en} ↗</a>`}</strong>
        <p lang="en-GB">${line}</p><p>${ko}</p></div>`;
    }).join('')}
    <a class="text pair-link" href="#recite/contrast/${path.id}">두 표현 비교 연습 ${icon('right',14)}</a>
  </section>`;
}
function endingMeaning(v) {
  return v.en==='preservative'?'보존하는 물질 · 명사':suffixes[v.parts[2]];
}
function wordAnalysis(v,allowPair=true) {
  if (!v.parts) return `<h2>이럴 때 씁니다</h2><p>${v.tip}</p>
    ${v.family?`<h2>형태와 관련어</h2><p>${v.family}</p>`:''}${contrast(v)}`;
  const [prefix,stem,suffix]=v.parts;
  const part=(label,key,text,type)=>`<div class="morph ${type}"><small>${label}</small><strong lang="en-GB">${key}</strong><p>${text}</p></div>`;
  const chain=[prefix && part('접두사',prefix+'-',prefixes[prefix],'prefix'),
    part('어근·어간',stem,v.root,'root'),suffix && part('접미사','-'+suffix,endingMeaning(v),'suffix')].filter(Boolean);
  const related=vocabulary.get(v.partner);
  const same=(index,tag)=>{
    if (!v.parts[index]) return '';
    const peers=lexicon.filter(w=>w!==v && w.parts?.[index]===v.parts[index]);
    return peers.length?`<details><summary>같은 ${tag}로 확장하기 · ${peers.length}개</summary><div class="kin">${peers.map(wordLink).join('')}</div></details>`:'';
  };
  return `<h2>단어 구조</h2><div class="morph-row">${chain.join('<b aria-hidden="true">+</b>')}</div>
    <p class="help">뜻을 익히기 위한 구분입니다. 파생 과정에서 어간의 철자가 달라지거나 접미사가 결합하기도 합니다.</p>
    ${stem==='vis'?`<p class="usage">visible에 부정 접두사 in-을 붙이면 invisible이 됩니다. 여기서는 -ible을 씁니다. <a href="#word/unpredictable">unpredictable</a>의 -able도 가능성을 나타냅니다.</p>`:''}
    <h2>같은 뿌리에서 나온 말</h2><div class="kin">${wordLink(related)}<span>${v.extra}</span></div>
    ${allowPair?`<a class="text pair-link" href="#recite/pair/${v.id}">두 단어를 가리고 번갈아 쓰기 ${icon('right',15)}</a>`:''}
    ${same(0,'접두사')}${same(2,'접미사')}`;
}
function wordExample(v) {
  return `<div class="word-example"><p lang="en-GB">${v.before}<mark>${v.answer}</mark>${v.after}</p>
    <p>${v.translation}</p>${wordAudio(v)}</div>`;
}
function wordDetail() {
  const v=vocabulary.get(section);
  if (!v) return location.replace('#vocab');
  const state=wordState(v.id);
  const path=focusPathFor(v);
  const back=path?'focus/'+path.id:v.level;
  main.innerHTML=`<section class="sub narrow word-page">
    <div class="section-heading"><a href="#vocab/${back}">${icon('left',16)} ${path?.label||levelNames[v.level]}</a>
    <button id="keep-word" class="text" aria-pressed="${state.saved}">${state.saved?'★ 보관 중':'☆ 보관하기'}</button></div>
    <div class="word-meta"><button id="know-word" class="text" aria-pressed="${!!state.known}">${state.known?'연습에 다시 넣기':'아는 표현으로 표시'}</button>
    <small>${v.group||'Word family'}</small></div><h1 lang="en-GB">${v.en}</h1><p class="meaning">${v.ko}</p>
    ${v.parts?wordAnalysis(v)+wordExample(v):wordExample(v)+wordAnalysis(v)}
    <h2><label for="my-example">내 상황에 맞게 바꿔 쓰기</label></h2>
    <p class="help">${v.cue||'예문의 주어나 상황을 바꿔 영어로 한 문장을 만듭니다.'} 작성한 문장은 자동 저장됩니다.</p>
    <textarea id="my-example" lang="en-GB" rows="2" maxlength="500"></textarea>
    ${recorder.panel('내 문장 말하기')}
    <div class="role-tools"><a class="primary" href="#recite/one/${v.id}">가리고 다시 떠올리기</a>
    <a class="secondary" href="#vocab/${back}">다른 표현 보기</a></div>
    </section>`;
  $('#know-word').onclick=e=>{
    setKnown(v.id,!state.known);
    e.currentTarget.setAttribute('aria-pressed',String(state.known));
    e.currentTarget.textContent=state.known?'연습에 다시 넣기':'아는 표현으로 표시';
    notify(state.known?'자동 연습과 복습에서 제외했습니다.':'다시 연습할 수 있습니다.');
  };
  $('#keep-word').onclick=e=>{
    state.saved=!state.saved;
    e.currentTarget.setAttribute('aria-pressed',String(state.saved));
    e.currentTarget.textContent=state.saved?'★ 보관 중':'☆ 보관하기';
    save();
  };
  $('#my-example').value=state.note;
  $('#my-example').oninput=e=>{state.note=e.target.value;save();};
  recorder.mount();
}
function wordQueue(scope,params) {
  if (scope==='start') return starterQueue();
  if (scope==='contrast') {
    const path=focusPaths.find(p=>p.id===params[0]);
    return path?[path.id,path.peer].map(id=>vocabulary.get(id)):[];
  }
  if (scope==='one') return vocabulary.has(params[0])?[vocabulary.get(params[0])]:[];
  if (scope==='pair') {
    const v=vocabulary.get(params[0]);
    return v?.partner?[v,vocabulary.get(v.partner)]:[];
  }
  const group=scope==='focus'?focusPaths.find(path=>path.id===params[0])?.id:
    mindGroups[params.find(s=>s.startsWith('group-'))?.slice(6)];
  let query='';
  try {query=decodeURIComponent(params.find(s=>s.startsWith('q-'))?.slice(2)||'');} catch {return [];}
  const items=wordList(scope).filter(v=>!wordKnown(v.id)&&matchesGroup(v,scope,group)&&(!query||wordMatches(v,query)));
  const due=items.filter(v=>wordDue(v.id));
  const fresh=shuffle(items.filter(v=>progress.words[v.id]?.due==null));
  const extra=shuffle(items.filter(v=>!wordDue(v.id)&&progress.words[v.id]?.due!=null));
  const queue=[...due,...fresh,...extra];
  if (group && !query && fresh.some(v=>v.id===group) && !due.length) {
    queue.unshift(...queue.splice(queue.findIndex(v=>v.id===group),1));
  }
  return queue.slice(0,5);
}
function gradeWord(v,good) {
  const state=wordState(v.id);
  if (!good || state.due==null || state.due<=dayNumber()) {
    state.level=good?Math.min(intervals.length-1,state.level+1):0;
    state.due=dayNumber()+intervals[state.level];
  }
  countToday('word:'+v.id);
  save(true);
}
// In a contrast exercise both answers refer to the same scene. The third and fourth
// pairs ask for the inflected words in context, the first two ask for the concept.
function challengePrompt(v,comparison) {
  const path=focusPathFor(v);
  if (comparison && path) {
    const [line,ko]=path.cases[Number(path.peer===v.id)];
    if (['bias','hindsight'].includes(path.id)) {
      return {title:path.scene,detail:'발언에 나타난 심리 현상을 영어로 쓰십시오.',line,answer:v.en,hint:ko};
    }
    const answer=({
      torn:'feel torn between','be-in-two-minds-about':'in two minds about',
      chuffed:'chuffed with','be-quietly-pleased-with':'quietly pleased with'
    })[v.id];
    return {title:path.scene,detail:ko,line:line.replace(answer,'____'),answer,hint:v.ko};
  }
  return {title:v.ko,detail:v.translation,line:v.before+'____'+v.after,answer:v.answer,hint:v.tip};
}
function recite() {
  const params=location.hash.slice(1).split('/').slice(2);
  let queue=wordQueue(section,params);
  if (!queue.length) return location.replace('#vocab');
  let position=0,weak=[],skipped=0;
  const compare=section==='contrast';
  const title=compare?'두 표현 비교 연습':'표현 떠올리기';
  function step() {
    stopSpeaking();
    recorder.dispose();
    const v=queue[position];
    const prompt=challengePrompt(v,compare);
    let clean=true,finished=false;
    const formHint=v.parts ? `<p class="word-base">같은 어근의 단어 &nbsp; <strong lang="en-GB">${v.extra.split(' · ')[0]}</strong> · ${v.extra.split(' · ').slice(1).join(' · ')}</p>` : '';
    main.innerHTML=`<section class="sub narrow word-page">
      <div class="section-heading"><h1>${title}</h1><a href="#vocab">어휘 목록 ${icon('right',16)}</a></div>
      <div class="meter">${position+1} / ${queue.length}<progress max="${queue.length}" value="${position}" aria-label="어휘 연습 진도"></progress></div>
      <div class="panel session">
        <div id="word-question"><small>${focusPathFor(v)?.label||v.group||levelNames[v.level]}</small><h2>${prompt.title}</h2>
          ${formHint}<p>${prompt.detail}</p><blockquote lang="en-GB">${prompt.line}</blockquote>
        </div>
        <form id="word-form" autocomplete="off">
          <label for="recall-word">먼저 소리 내어 말한 뒤 ${prompt.line.includes('____')?'빈칸에 들어갈 표현을':'해당 용어를'} 씁니다.</label>
          <input id="recall-word" lang="en-GB" spellcheck="false" autocapitalize="off" maxlength="100" required>
          <div class="role-tools"><button class="primary">확인하기</button><button type="button" class="text" id="word-hint">힌트</button>
            <button type="button" class="text" id="word-show">답 확인 후 복습</button>
            <button type="button" class="text" id="word-skip">이미 압니다 · 제외</button></div>
        </form>
        <p id="clue" role="status"></p><div id="word-result" tabindex="-1"></div>
      </div></section>`;
    const answer=$('#recall-word'),msg=$('#clue');
    $('#word-hint').onclick=()=>{
      clean=false;
      const firstLetters=prompt.answer.split(' ').map(w=>w.charAt(0)+'…').join(' ');
      msg.textContent=v.parts?[
        v.parts[0]&&'접두사 ‘'+prefixes[v.parts[0]]+'’',
        '어근·어간 '+v.parts[1]+' (‘'+v.root+'’)',
        v.parts[2]&&'접미사 ‘'+endingMeaning(v)+'’'
      ].filter(Boolean).join(' + '):firstLetters+(compare?' · '+prompt.hint:'');
    };
    function advance() {
      if (++position<queue.length) step();
      else end();
    }
    function show() {
      if (finished) return;
      finished=true;
      if (!clean) weak.push(v);
      gradeWord(v,clean);
      $('#word-form').hidden=true;
      $('#word-question').hidden=!compare;
      $('.meter progress').value=position+1;
      msg.textContent=clean?'한 번에 떠올렸습니다.':'예문을 읽고 한 번 더 연습하십시오.';
      const result=$('#word-result');
      result.innerHTML=`<div id="word-key">
          <h2 lang="en-GB">${v.en}</h2><p>${v.ko}</p>
          ${compare?`<p class="usage">${focusPathFor(v).cases[Number(focusPathFor(v).peer===v.id)][1]}</p>`:''}
          ${wordExample(v)}
          ${v.parts?wordAnalysis(v,false):`<p>${v.tip}</p>${v.family?`<p class="usage">${v.family}</p>`:''}`}
        </div>
        ${v.cue?`<div class="transfer"><h2>이번에는 내 말로</h2><p>${v.cue}</p>
          <button class="secondary" id="transfer-toggle" aria-expanded="false" aria-controls="transfer-practice">예문 가리고 답하기</button>
          <div id="transfer-practice" hidden>
            ${recorder.panel('내 답변 녹음')}
            <label for="transfer-note">내 문장 쓰기 · 자동 저장</label>
            <textarea id="transfer-note" maxlength="500" lang="en-GB" rows="3"></textarea>
          </div></div>`:''}
        <div class="role-tools"><button class="primary" id="word-next">${position+1===queue.length?'결과 보기':'다음 표현'}</button>
          <a class="text" href="#word/${v.id}">${v.cue?'표현 자세히 보기':'내 문장 만들기'}</a></div>`;
      if (v.cue) {
        const notes=$('#transfer-note');
        notes.value=wordState(v.id).note;
        notes.oninput=()=>{wordState(v.id).note=notes.value;save();};
        recorder.mount();
        $('#transfer-toggle').onclick=e=>{
          stopSpeaking();
          recorder.pauseForModel();
          const hide=!$('#word-key').hidden;
          $('#word-key').hidden=hide;
          $('#word-question').hidden=!compare||hide;
          $('#transfer-practice').hidden=false;
          e.currentTarget.setAttribute('aria-expanded','true');
          e.currentTarget.textContent=hide?'예시와 비교하기':'예문 다시 가리기';
          if (hide) $('.transfer').scrollIntoView({block:'start'});
          else result.focus();
        };
      }
      $('#word-next').onclick=advance;
      result.focus();
    }
    $('#word-form').onsubmit=e=>{
      e.preventDefault();
      if (written(answer.value)===written(prompt.answer)) return show();
      clean=false;
      msg.textContent='연습 표현과 다릅니다. 시제와 철자를 확인하고 다시 써 보십시오.';
      answer.focus();
    };
    $('#word-show').onclick=()=>{clean=false;show();};
    $('#word-skip').onclick=()=>{
      setKnown(v.id,true);
      skipped++;
      advance();
      notify('자동 연습에서 제외했습니다. ‘아는 표현’에서 되돌릴 수 있습니다.');
    };
    main.focus({preventScroll:true});window.scrollTo(0,0);
  }
  function end() {
    stopSpeaking();
    recorder.dispose();
    const answered=queue.length-skipped;
    const more=section==='master'?'master':'focus';
    const path=focusPaths.find(p=>p.id===params[0]);
    main.innerHTML=`<section class="sub narrow word-page"><h1>어휘 연습 완료</h1>
      <p class="intro">${answered?`${answered}개 중 ${answered-weak.length}개를 도움 없이 떠올렸습니다.`:''}
      ${skipped?`${skipped}개를 아는 표현으로 표시했습니다.`:''}</p>
      <div class="role-tools">${weak.length?'<button id="retry-words" class="primary">어려웠던 표현 다시 연습</button>':''}
        ${wordList(more).some(v=>!wordKnown(v.id)&&(!path||v.anchor===path.id))?`<a class="secondary" href="#recite/${more}${path?'/'+path.id:''}">${path?path.label:levelNames[more]} 더 연습하기</a>`:''}
        <a class="text" href="#vocab">어휘 목록</a></div>
      ${compare?contrast(queue[0]):''}${queue.map(wordTile).join('')}</section>`;
    if (weak.length) $('#retry-words').onclick=()=>{queue=weak;weak=[];position=0;skipped=0;step();};
    main.focus();window.scrollTo(0,0);
  }
  step();
}
