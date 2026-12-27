'use strict';

function validWords(rows) {
  return rows && typeof rows==='object' && !Array.isArray(rows) &&
    Object.entries(rows).every(([id,row])=>vocabulary.has(id) && row && typeof row.saved==='boolean' &&
      typeof row.note==='string' && row.note.length<=500 && Number.isInteger(row.level) &&
      row.level>=0 && row.level<intervals.length && ((row.due===null && row.level===0) || (validCount(row.due) && row.due<=dayNumber()+31)));
}
function wordState(id) {
  return progress.words[id] ??= {saved:false,note:'',level:0,due:null};
}
const wordDue = id => progress.words[id]?.due!=null && progress.words[id].due<=dayNumber();
const wordCount = () => Object.values(progress.words).filter(row=>row.due!==null).length;
const wordAudio = v => `<button type="button" class="play-line" data-role-action="listen" data-source="vocabulary/${v.id}" data-speed="1">${icon('sound',18)} 예문 듣기</button>`;
const wordLink = v => `<a href="#word/${v.id}"><span lang="en-GB">${v.en}</span> · ${v.ko}</a>`;
function wordTile(v) {
  const status=wordDue(v.id)?'복습':progress.words[v.id]?.level?'연습함':'';
  return `<a class="lex-entry" href="#word/${v.id}"><div><small>${v.group||levelNames[v.level]}${progress.words[v.id]?.saved?' · ★':''}</small>
    <strong lang="en-GB">${v.en}</strong><p>${v.ko}</p></div><span>${status}</span>${icon('right',17)}</a>`;
}
function wordList(scope) {
  if (scope==='saved') return lexicon.filter(v=>progress.words[v.id]?.saved);
  if (scope==='due') return lexicon.filter(v=>wordDue(v.id)).sort((a,b)=>progress.words[a.id].due-progress.words[b.id].due);
  if (Object.hasOwn(levelNames,scope)) return lexicon.filter(v=>v.level===scope);
  return lexicon;
}
function wordMatches(v,term) {
  return [v.en,v.ko,v.root,v.extra,v.group,v.tip,v.example,v.translation,levelNames[v.level]].filter(Boolean)
    .some(value=>normalize(value).includes(term));
}
function wordHome() {
  const scope=['all','saved','due',...Object.keys(levelNames)].includes(section)?section:'all';
  const sets={all:'전체',...levelNames,saved:'★ 보관',due:'복습'};
  const list=wordList(scope);
  const groups=[...new Set(feelings.map(f=>f[1]))];
  main.innerHTML=`<section class="sub lexicon">
    <div class="section-heading"><h1>어휘향상</h1><span>연습한 표현 <b>${wordCount()} / ${lexicon.length}</b></span></div>
    ${scope==='all'?`<div class="lex-cover">
      <div><span class="imprint" lang="en-GB">The Word Book</span><h2>단어를 나누고, 문장으로 기억합니다.</h2>
        <p>어근이 같은 두 단어를 비교하고, 예문을 가린 뒤 직접 표현을 떠올립니다.</p>
        <div class="role-tools"><a class="primary" href="#recite/${wordList('due').length?'due':'all'}">${wordList('due').length?'복습 시작':'오늘의 어휘 연습'} ${icon('arrow',16)}</a></div></div>
      <a href="#word/invisible" class="word-sign" aria-label="invisible의 어원과 단어 가족 보기">
        <b lang="en-GB"><i>in</i>vis<i>ible</i></b>
        <span>부정 &nbsp; + &nbsp; 보다 &nbsp; + &nbsp; 가능</span><strong>단어 구조 살펴보기 ${icon('right',16)}</strong></a>
    </div>`:''}
    <div class="tabs lex-tabs">${Object.entries(sets).map(([key,label])=>`<a href="#vocab/${key}" ${key===scope?'aria-current="page"':''}>${label} ${wordList(key).length}</a>`).join('')}</div>
    ${scope==='exam'||scope==='grad'?'<p class="help">두 수준은 연습용 분류입니다. 같은 어근을 공유하는 수능·대학원 어휘를 한 쌍씩 익힐 수 있습니다.</p>':''}
    <div class="lex-find"><label class="searchbox">${icon('search',20)}
      <input type="search" aria-label="어휘 검색" placeholder="단어, 어근, 뜻, 예문 검색"></label>
      ${scope==='mind'?`<select id="word-group" aria-label="심리표현 주제"><option value="">모든 상황</option>${groups.map(g=>`<option>${g}</option>`).join('')}</select>`:''}
    </div>
    <div class="section-heading"><h2 id="lex-count" aria-live="polite"></h2>
      <a id="lex-train" href="#recite/${scope}">가리고 연습하기 ${icon('right',16)}</a></div>
    <div class="lex-list" id="word-list"></div></section>`;
  const search=$('.lex-find input'),group=$('#word-group');
  function filter() {
    const term=normalize(search.value);
    const items=list.filter(v=>(!term||wordMatches(v,term)) && (!group?.value||v.group===group.value));
    $('#lex-count').textContent=(group?.value||sets[scope])+' · '+items.length;
    $('#lex-train').hidden=!items.length;
    $('#lex-train').href='#recite/'+scope+(group?.value?'/group-'+groups.indexOf(group.value):'')+(term?'/q-'+encodeURIComponent(term.slice(0,80)):'');
    $('#word-list').innerHTML=items.map(wordTile).join('') ||
      `<p class="empty">${term?'일치하는 표현이 없습니다.':scope==='saved'?'단어 화면에서 별표를 눌러 모을 수 있습니다.':'지금 복습할 표현이 없습니다.'}</p>`;
  }
  search.oninput=filter;
  if (group) group.onchange=filter;
  filter();
}
function endingMeaning(v) {
  return v.en==='preservative'?'보존하는 물질 · 명사':suffixes[v.parts[2]];
}
function wordAnalysis(v,allowPair=true) {
  if (!v.parts) return `<h2>이럴 때 씁니다</h2><p>${v.tip}</p>`;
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
  main.innerHTML=`<section class="sub narrow word-page">
    <div class="section-heading"><a href="#vocab/${v.level}">${icon('left',16)} ${levelNames[v.level]}</a>
    <button id="keep-word" class="text" aria-pressed="${state.saved}">${state.saved?'★ 보관 중':'☆ 보관하기'}</button></div>
    <small>${v.group||'Word family'}</small><h1 lang="en-GB">${v.en}</h1><p class="meaning">${v.ko}</p>
    ${v.parts?wordAnalysis(v)+wordExample(v):wordExample(v)+wordAnalysis(v)}
    <h2><label for="my-example">내 상황에 맞게 바꿔 쓰기</label></h2>
    <p class="help">예문의 주어나 상황을 바꿔 영어로 한 문장을 만듭니다. 자동 저장됩니다.</p>
    <textarea id="my-example" lang="en-GB" rows="2" maxlength="500"></textarea>
    ${recorder.panel('내 문장 말하기')}
    <div class="role-tools"><a class="primary" href="#recite/one/${v.id}">가리고 다시 떠올리기</a>
    <a class="secondary" href="#vocab/${v.level}">다른 표현 보기</a></div>
    </section>`;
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
  if (scope==='one') return vocabulary.has(params[0])?[vocabulary.get(params[0])]:[];
  if (scope==='pair') {
    const v=vocabulary.get(params[0]);
    return v?.partner?[v,vocabulary.get(v.partner)]:[];
  }
  const group=[...new Set(feelings.map(f=>f[1]))][params.find(s=>s.startsWith('group-'))?.slice(6)];
  let query='';
  try {query=decodeURIComponent(params.find(s=>s.startsWith('q-'))?.slice(2)||'');} catch {return [];}
  const items=wordList(scope).filter(v=>(!group||group===v.group)&&(!query||wordMatches(v,query)));
  const due=items.filter(v=>wordDue(v.id));
  const fresh=shuffle(items.filter(v=>progress.words[v.id]?.due==null));
  const extra=shuffle(items.filter(v=>!wordDue(v.id)&&progress.words[v.id]?.due!=null));
  return [...due,...fresh,...extra].slice(0,5);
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
function recite() {
  let queue=wordQueue(section,location.hash.slice(1).split('/').slice(2));
  if (!queue.length) return location.replace('#vocab');
  let position=0,weak=[];
  function step() {
    stopSpeaking();
    const v=queue[position];
    let clean=true,finished=false;
    const formHint=v.parts ? `<p class="word-base">같은 어근의 단어 &nbsp; <strong lang="en-GB">${v.extra.split(' · ')[0]}</strong> · ${v.extra.split(' · ').slice(1).join(' · ')}</p>` : '';
    main.innerHTML=`<section class="sub narrow word-page">
      <div class="section-heading"><h1>표현 떠올리기</h1><a href="#vocab">어휘 목록 ${icon('right',16)}</a></div>
      <div class="meter">${position+1} / ${queue.length}<progress max="${queue.length}" value="${position}" aria-label="어휘 연습 진도"></progress></div>
      <div class="panel session"><small>${v.group||levelNames[v.level]}</small><h2>${v.ko}</h2>
      ${formHint}<p>${v.translation}</p><blockquote lang="en-GB">${v.before} ____ ${v.after}</blockquote>
      <form id="word-form" autocomplete="off">
        <label for="recall-word">먼저 소리 내어 말한 뒤 빈칸에 들어갈 표현을 씁니다.</label>
        <input id="recall-word" lang="en-GB" spellcheck="false" autocapitalize="off" maxlength="100" required>
        <div class="role-tools"><button class="primary">확인하기</button><button type="button" class="text" id="word-hint">힌트</button>
        <button type="button" class="text" id="word-show">답 확인 후 복습</button></div></form>
      <p id="clue" role="status"></p><div id="word-result" tabindex="-1"></div></div></section>`;
    const answer=$('#recall-word'),msg=$('#clue');
    $('#word-hint').onclick=()=>{
      clean=false;
      msg.textContent=v.parts?[
        v.parts[0]&&'접두사 ‘'+prefixes[v.parts[0]]+'’',
        '어근·어간 '+v.parts[1]+' (‘'+v.root+'’)',
        v.parts[2]&&'접미사 ‘'+endingMeaning(v)+'’'
      ].filter(Boolean).join(' + '):
        v.answer.split(' ').map(w=>w.charAt(0)+'…').join(' ')+' · '+v.tip;
    };
    function show() {
      if (finished) return;
      finished=true;
      if (!clean) weak.push(v);
      gradeWord(v,clean);
      $('#word-form').hidden=true;
      $('.meter progress').value=position+1;
      msg.textContent=clean?'한 번에 떠올렸습니다.':'예문을 소리 내어 읽고 한 번 더 연습하십시오.';
      const result=$('#word-result');
      result.innerHTML=wordExample(v)+`<p><strong lang="en-GB">${v.en}</strong> · ${v.ko}</p>
        ${v.parts?wordAnalysis(v,false):`<p>${v.tip}</p>`}
        <div class="role-tools"><button class="primary" id="word-next">${position+1===queue.length?'결과 보기':'다음 표현'}</button>
          <a class="text" href="#word/${v.id}">내 문장 만들기</a></div>`;
      $('#word-next').onclick=()=>++position<queue.length?step():end();
      result.focus();
    }
    $('#word-form').onsubmit=e=>{
      e.preventDefault();
      if (written(answer.value)===written(v.answer)) return show();
      clean=false;
      msg.textContent='연습 예문과 다릅니다. 시제와 철자를 확인하고 다시 써 보십시오.';
      answer.focus();
    };
    $('#word-show').onclick=()=>{clean=false;show();};
    main.focus({preventScroll:true});window.scrollTo(0,0);
  }
  function end() {
    stopSpeaking();
    main.innerHTML=`<section class="sub narrow word-page"><h1>어휘 연습 완료</h1>
      <p class="intro">${queue.length}개 중 ${queue.length-weak.length}개를 도움 없이 떠올렸습니다.</p>
      <div class="role-tools">${weak.length?'<button id="retry-words" class="primary">어려웠던 표현 다시 연습</button>':''}
        <a class="secondary" href="#vocab">어휘 목록</a></div>${queue.map(wordTile).join('')}</section>`;
    if (weak.length) $('#retry-words').onclick=()=>{queue=weak;weak=[];position=0;step();};
    main.focus();window.scrollTo(0,0);
  }
  step();
}
