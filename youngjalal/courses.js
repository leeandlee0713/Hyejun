'use strict';

const tracks = {
  academic: {
    title:'학술영어', intro:'근거를 찾아 쓰고, 다시 다듬습니다.',
    entries:[
      ['grad','영국 대학원 영어','논문 초록 · 세미나 · 지도교수 이메일'],
      ['bbc','BBC 영문 기사','헤드라인 · 출처 · 숫자 읽기'],
      ['read','영어 원서 분석','오만과 편견 · 앨리스 · 셜록 홈스']
    ]
  },
  practical: {
    title:'실용영어', intro:'영국식 영어를 듣고 직접 답합니다.',
    entries:[
      ['travel','여행','물건 사기 · 길 찾기','🧳'],
      ['school','학교','선생님 역할 · 학생 역할','🏫'],
      ['club','책 토론','세 권의 고전을 읽고 의견 나누기','📚']
    ]
  }
};
const readingIds = new Set(readings.map(r=>r.id));
const validNotes = notes => notes && typeof notes==='object' && !Array.isArray(notes) &&
  Object.entries(notes).every(([k,v]) => (writingIds.has(k) || k==='article') &&
    typeof v==='string' && v.length<=1600);
function trackOf(route) {
  if (['vocab','word','recite'].includes(route)) return 'vocab';
  if (['academic','write','grad','bbc','read','study','edit'].includes(route)) return 'academic';
  if (['practical','travel','school','club','discuss','phrases','roleplay','recall'].includes(route)) return 'practical';
  return route;
}
function chapterNav() {
  const track = trackOf(page);
  if (!Object.hasOwn(tracks,track) || page === track) return '';
  const topic = page==='roleplay' ? actors.find(a=>a.id===section)?.topic : section;
  const category = page==='discuss' || (page==='roleplay' && Object.hasOwn(clubRoles,location.hash.split('/')[2])) ? 'club' :
    page==='write' ? (writingTasks.find(t=>t.id===section)?.course||section) :
    ['study','edit'].includes(page) ? 'grad' :
    ['roleplay','phrases','recall'].includes(page) ?
      ({shop:'travel',directions:'travel',teacher:'school',student:'school',club:'club'})[topic] : page;
  return tracks[track].entries.map(([route,label,,emoji])=>
    `<a href="#${route}" ${category===route?'aria-current="page"':''}>${emoji||''} ${label}</a>`).join('');
}
function directory(id, home=false) {
  const {title,intro,entries} = tracks[id];
  const art = `<div aria-hidden="true" class="frontage"></div>`;
  return `<section class="directory ${id}">
    <div class="track-title"><span class="imprint" lang="en-GB">${id==='academic'?'Academic':'Practical'} English</span>${home ? `<h2><a href="#${id}">${title} ${icon('right',22)}</a></h2>` : `<h1>${title}</h1>`}
      <p>${intro}</p>${art}</div>
    <div class="track-entries">${entries.map(([route,label,desc,emoji],index) =>
      `<a href="#${route}"><span aria-hidden="true">${emoji||'0'+(index+1)}</span><div><strong>${label}</strong>
        <p>${desc}</p></div>${icon('right',18)}</a>`).join('')}</div>
    <a class="track-start" href="${id==='academic'?'#write':'#roleplay'}">
      ${id==='academic'?'✎ &nbsp; 쓰기 연습 시작':'🎙️ &nbsp; 말하기 연습 시작'} ${icon('arrow',18)}</a></section>`;
}
function studyLinks() {
  return `<div class="tool-links"><a href="#study">심화 학습 <b>30</b></a><a href="#edit">영문 교정 <b>14</b></a>
    <a href="#write">학술영어 쓰기 <b>18</b></a></div>`;
}
function hub() {
  const study = page==='academic';
  main.innerHTML = `<section class="sub hub">${directory(page)}
    ${study ? `<h2>읽기와 쓰기 연습</h2>${studyLinks()}
      <h2>분야별 심화 학습</h2>${studyCards()}` :
      `${practiceBar()}${roleBanner()}<div class="tool-links">
        <a href="#phrases">🗂️ 여행·학교 표현 80개</a><a href="#recall">🎙️ 보고 말하기</a></div>`}
    </section>`;
}
const topicTitles = {shop:'🛍️ 물건 사기',directions:'🗺️ 길 찾기',teacher:'👩‍🏫 선생님 역할',student:'🎒 학생 역할'};
function locationCourse() {
  const title = page==='school' ? '학교' : '여행';
  const cards = topics.filter(t=>t.group===title).map(t=>{
    const actor = actors.find(a=>a.topic===t.id);
    return `<section class="situation" style="--tint:${actor.color}">
      <div class="player">${portrait(actor)}<div><h2>${topicTitles[t.id]}</h2>
        <strong>${actor.symbol} ${actor.name} · ${actor.trait}</strong><span lang="en-GB">${actor.habit}</span></div></div>
      <p>${actor.profile}</p>
      <div class="mini-scenes">${scenes.filter(s=>!s.club && s.actor===actor.id).map((s,i)=>
        `<a href="#roleplay/${actor.id}/${s.id}"><b>${progress.roles[s.id]?'✅':i+1}</b>${s.title}${icon('right',16)}</a>`).join('')}</div>
      <div class="role-tools"><a class="primary" href="#roleplay/${actor.id}">🎭 역할 맡기</a>
        <a class="secondary" href="#recall/${t.id}">🎙️ 말하기 연습</a>
        <a class="text" href="#phrases/${t.id}">표현 20개 ${icon('right',14)}</a></div>
      </section>`;
  }).join('');
  main.innerHTML = `<section class="sub"><h1>${page==='school'?'🏫':'🧳'} ${title}</h1>
    <p class="intro">${page==='school'?'수업을 진행하는 선생님과 발표를 준비하는 학생의 입장에서 말합니다.':'선물을 고르는 버고와 길을 묻는 파이시스가 되어 말합니다.'} 장면을 고른 뒤 인사를 듣고 답변 방식을 정합니다.</p>
    <div class="situations">${cards}</div>${practiceBar()}</section>`;
}
function bookClub() {
  main.innerHTML = `<section class="sub narrow"><h1>📚 책 토론</h1>
    <p class="intro">책과 캐릭터를 고른 뒤 진행자의 질문에 영어로 답합니다. 내 의견과 이유를 밝히고, 구체적인 사례와 반대 관점을 짚은 뒤 결론을 내립니다.</p>
    <div class="discussion-guide">${discussionSteps.map(([en,ko],i)=>`<span><b lang="en-GB">${i+1}. ${en}</b>${ko}</span>`).join('')}</div>
    <div class="reading-list">${readings.filter(r=>r.course==='read').map((r,i)=>`
      <section class="book-choice"><h2>${['💍','🐇','🔎'][i]} ${r.title}</h2>
        <p>${r.motif}</p>
        ${progress.notes[r.id]?`<details><summary>📝 내가 쓴 해석</summary><p>${escapeText(progress.notes[r.id])}</p></details>`:''}
        <div class="role-tools">${discussionLink(r.id)}
        <a class="secondary" href="${sceneRoute(r.id)}">🎭 대화 예행연습${progress.roles[r.id]?' ✓':''}</a>
        <a class="text" href="#read/${r.id}">📖 원문 읽기</a></div></section>`).join('')}</div>${practiceBar(true)}</section>`;
}
function external(url,label) {
  return `<a class="ref" href="${url}" rel="noopener noreferrer" target="_blank">${label} ↗</a>`;
}
function readingMenu() {
  const selected = readings.find(r=>r.course===page && r.id===section);
  if (selected) return analyse(selected);
  const [,label] = tracks.academic.entries.find(([id])=>id===page);
  const intro = {
    grad:'영국 대학원에서 접하는 세 가지 상황을 연습합니다. 근거를 먼저 찾고 상대와 목적에 맞게 영어로 씁니다.',
    bbc:'BBC 기사 제목을 살펴보고, 같은 주제로 직접 만든 연습문에서 문장 구조를 분석합니다. 아래 도구에 기사 일부를 붙여 넣어도 됩니다.',
    read:'저작권 보호 기간이 끝난 영국 고전 세 편을 발췌했습니다. 문장을 분석한 다음 독서 모임에서 해석을 말해 봅니다.'
  };
  main.innerHTML = `<section class="sub narrow"><h1>${label}</h1><p class="intro">${intro[page]}</p>
    <a class="primary" href="#write/${page}">이 분야 쓰기 과제 6개 ${icon('arrow',16)}</a>
    <div class="reading-list">${readings.filter(r=>r.course===page).map((r,i)=>
      `<a href="#${page}/${r.id}"><b class="folio">${progress.analysed.includes(r.id)?icon('check'):'0'+(i+1)}</b><div>
       <small>${r.source}</small><h2>${r.title}</h2>
       <p lang="en-GB">${r.original||r.headline||r.lines[0][0]}</p></div>${icon('right',19)}</a>`).join('')}</div>
    ${page==='grad'?studyLinks():page==='bbc'?articleTool():'<a class="secondary" href="#club">📚 독서 모임에서 이야기하기</a>'}</section>`;
  if (page==='bbc') {
    $('#analyse-article').onclick = analyseArticle;
    bindNote('article');
  }
}
function escapeText(value) {
  return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}
function noteField(prompt) {
  return `<div class="writing note"><label for="reading-note">${prompt}</label>
    <textarea id="reading-note" maxlength="1600" rows="4" lang="en-GB" placeholder="Write in your own words."></textarea>
    <p>내가 쓴 글은 이 브라우저에 자동 저장됩니다.</p></div>`;
}
function bindNote(id) {
  const el = $('#reading-note');
  el.value = progress.notes[id] || '';
  el.oninput = () => {
    if (el.value) progress.notes[id] = el.value;
    else delete progress.notes[id];
    if (progress.writing[id]) Object.assign(progress.writing[id],{done:false,reviewed:false,checks:[false,false]});
    const compare = $('#show-sample');
    if (compare) {
      compare.disabled = !el.value.trim();
      $('#sample').hidden = true;
    }
    save();
  };
}
function analyse(r) {
  const title = tracks.academic.entries.find(([id])=>id===r.course)[1];
  main.innerHTML = `<section class="sub narrow analysis">
    <div class="section-heading"><a href="#${page}">${icon('left',16)} ${title}</a>
      ${r.url?external(r.url,r.headline?'BBC 원문':'Project Gutenberg 원문'):''}</div>
    <small>${r.source}</small><h1>${r.title}</h1>
    ${r.headline?`<h2 lang="en-GB">${r.headline}</h2><p>${r.lead}</p><h3>같은 주제의 연습문 · 영잘알 작성</h3>`:''}
    ${r.original?`<h2 lang="en-GB">${r.original}</h2>`:''}
    <p class="challenge"><b>근거 찾기</b> ${r.question} 해당 부분을 선택하십시오.</p>
    <div class="passage">${r.lines.map(([line],i)=>
      `<button data-evidence="${i}"><b>${i+1}</b><span lang="en-GB">${line}</span></button>`).join('')}</div>
    <div id="reading-status" role="status" tabindex="-1"></div>
    <div id="insights" ${progress.analysed.includes(r.id)?'':'hidden'}><h2>문장별 해석과 분석</h2>
      ${r.lines.map(([,ko,detail],i)=>`<div class="insight"><b>${i+1}. ${ko}</b><p>${detail}</p></div>`).join('')}
      <h2>내 문장으로 쓰기</h2>${noteField(r.note)}
      <a class="primary" href="#write/${r.id}">초안 점검하고 고쳐 쓰기 ${icon('arrow',16)}</a>
      <button class="secondary" id="show-sample" ${progress.notes[r.id]?.trim()?'':'disabled'}>예시와 비교하기</button>
      <div id="sample" hidden tabindex="-1"><small>가능한 답변의 한 예입니다.</small><blockquote lang="en-GB">${r.sample}</blockquote></div>
      <div class="role-tools">${r.original?discussionLink(r.id):
        r.next?`<a class="secondary" href="#${r.next[0]}">${r.next[1]}</a>`:'<a class="secondary" href="#bbc">다른 기사 분석하기</a>'}
        <a class="text" href="#${page}">목록으로</a></div>
    </div></section>`;
  bindNote(r.id);
  document.querySelectorAll('[data-evidence]').forEach(btn=>btn.onclick = () => {
    const hit = Number(btn.dataset.evidence) === r.answer;
    const msg = $('#reading-status');
    btn.disabled = true;
    btn.classList.add(hit?'correct':'incorrect');
    msg.textContent = hit ? '근거를 찾았습니다. 문장별 해설을 확인하고 자신의 해석을 써 보십시오.' :
      '다른 부분을 찾아보십시오. ' + r.lines[Number(btn.dataset.evidence)][2];
    if (hit) {
      document.querySelectorAll('[data-evidence]').forEach(b=>b.disabled=true);
      $('#insights').hidden = false;
      if (!progress.analysed.includes(r.id)) progress.analysed.push(r.id);
      save(true);
      msg.focus({preventScroll:true});
      msg.scrollIntoView({block:'start'});
    }
  });
  $('#show-sample').onclick = () => {
    $('#sample').hidden = false;
    $('#sample').focus();
  };
}
function articleTool() {
  return `<section class="article-tool writing"><h2>BBC 기사 직접 분석하기</h2>
    ${external('https://www.bbc.com/news','BBC News에서 기사 고르기')}
    <label for="article">기사에서 읽고 싶은 영어 문단을 붙여 넣으십시오.</label>
    <textarea id="article" lang="en-GB" rows="5" maxlength="5000" placeholder="Paste an excerpt from BBC News."></textarea>
    <p>본문은 이 화면에서만 처리하며 저장하거나 전송하지 않습니다. 최대 5,000자입니다.</p>
    <button class="primary" id="analyse-article">문장별 단서 찾기</button>
    <div id="article-status" role="status"></div><div id="sentences"></div>
    ${noteField('출처를 밝히고 기사에서 확인된 사실과 필자의 해석을 구분해 영어로 요약하십시오.')}
    </section>`;
}
const markers = [
  ['출처',/\b(?:according to|said|says?|told|reports?|reported|claimed|announced|added|warned|explained|confirmed)\b/gi,'누구의 말이며, 기자가 직접 확인한 내용입니까?'],
  ['가능성',/\b(?:may|might|could|appears?|likely|suggests?|suggested|estimated|believed|expected)\b/gi,'단정할 수 없는 내용은 무엇입니까?'],
  ['수치',/[£$€]?\d+(?:[.,]\d+)*(?:%|\s*(?:per cent|million|billion|thousand)\b)?/gi,'기준 시점과 비교 대상은 무엇입니까?'],
  ['대조',/\b(?:but|however|yet|although|despite|whereas|while|in contrast)\b/gi,'앞뒤의 주장이 어떻게 달라집니까?']
];
function articleSentences(text) {
  const segments = Intl.Segmenter ? [...new Intl.Segmenter('en-GB',{granularity:'sentence'}).segment(text)].map(s=>s.segment)
    : text.split(/(?<=[.?!])\s+/);
  return segments.map(s=>s.trim()).filter(Boolean).map(line => {
    const clues = markers.flatMap(([name,re,prompt])=> {
      const words = [...new Set(line.match(re))];
      return words.length?[{name,words,prompt}]:[];
    });
    return {line,clues};
  });
}
function analyseArticle() {
  const text = $('#article').value.trim();
  const rows = /[a-z]/i.test(text) ? articleSentences(text) : [];
  $('#article-status').textContent = rows.length ? `${rows.length}개 문장으로 나눴습니다. 표시한 단어를 보고 문맥에 맞는지 판단하십시오.` : '분석할 영어 문단을 입력하십시오.';
  $('#sentences').innerHTML = rows.map(({line,clues},i) => {
    const pattern = new RegExp(markers.map(([,re])=>re.source).join('|'),'gi');
    let offset = 0, html = '';
    for (const match of line.matchAll(pattern)) {
      html += escapeText(line.slice(offset,match.index)) + '<mark>'+escapeText(match[0])+'</mark>';
      offset = match.index+match[0].length;
    }
    return `<div class="insight"><p lang="en-GB">${i+1}. ${html+escapeText(line.slice(offset))}</p>
      ${clues.map(c=>`<p><b>${c.name} · ${escapeText(c.words.join(', '))}</b> ${c.prompt}</p>`).join('')||'<p>주어와 동사를 짚고 핵심 사건을 한 줄로 요약하십시오.</p>'}</div>`;
  }).join('');
}

// 기존 124개 수업·표현의 집계와 별도로 새 과정의 관련 지문·대화·쓰기·어휘도 찾습니다.
function relatedCourses(matches) {
  const links = [];
  for (const r of readings) {
    if ([r.title,r.source,r.original,r.headline,r.question,r.note,r.sample,...r.lines.flat()].some(matches)) {
      links.push([r.course+'/'+r.id,r.title]);
    }
    if (r.original && [r.title,r.original,'책 토론',...discussions[r.id].flat(),...Object.values(talkModels[r.id]).flat()].some(matches)) {
      links.push(['discuss/'+r.id,r.title+' 토론']);
    }
  }
  for (const actor of actors) {
    if ([actor.name,actor.en,actor.trait,actor.sign,actor.stem].some(matches)) links.push(['roleplay/'+actor.id,actor.symbol+' '+actor.name+' 역할']);
  }
  for (const s of scenes) {
    if ([s.title,s.setting,...s.turns.flatMap(t=>[t.question,t.meaning,t.reply.same,t.reply.reverse])].some(matches)) {
      links.push([sceneRoute(s.id).slice(1),'대화 · '+s.title]);
    }
  }
  for (const t of writingTasks) {
    if ([t.title,t.brief,t.source,t.model].some(matches)) links.push(['write/'+t.id,'쓰기 · '+t.title]);
  }
  for (const v of lexicon) {
    if ([v.en,v.ko,v.group,v.root,v.family,v.tip,v.cue,v.example,v.translation].some(matches)) links.push(['word/'+v.id,'어휘 · '+v.en]);
  }
  if (!links.length) return '';
  return `<div class="related-links"><h2>관련 지문·대화·쓰기·어휘</h2>${links.map(([route,label])=>`<a href="#${route}">${label}</a>`).join('')}</div>`;
}
