'use strict';

// Reading notes and workshop drafts share an ID so an existing draft can be revised here.
const writingGuides = {
  finding:['워크숍의 효과 해석하기','점수의 평균을 비교했습니다.','참여 동기라는 다른 설명을 제시했습니다.','on average · may reflect'],
  seminar:['세미나에서 질문 던지기','표본 크기에 대한 지적을 먼저 인정했습니다.','유학생을 포함하는 가정을 질문에 담았습니다.','I take your point about … · Would … if we included …?'],
  supervision:['지도교수에게 검토 요청하기','연구 방법을 선택한 근거를 검토해 달라고 요청했습니다.','7월 18일까지 가능할지 정중하게 물었습니다.','Could you comment on whether …? · by 18 July'],
  reign:['여왕의 생애를 한 문장으로 쓰기','향년 96세와 재위 기간 70여 년을 구분했습니다.','같은 인물을 설명하는 명사구를 쉼표로 구분했습니다.','Britain’s monarch · died aged …'],
  vote:['투표 결과와 한계 요약하기','두 비율의 차이를 퍼센트포인트로 썼습니다.','지역별로 결과가 다를 수 있음을 밝혔습니다.','led by … percentage points · could conceal'],
  pride:['첫 문장에 담긴 반어 설명하기','universally를 직접 인용했습니다.','이웃들이 당사자의 뜻을 모른다는 점을 짚었습니다.','sounds ironic · before they know …'],
  alice:['두 독자의 관점 비교하기','앨리스가 책에서 찾는 요소를 밝혔습니다.','언니의 생각은 추측으로 표현했습니다.','whereas · might enjoy'],
  holmes:['왓슨의 관찰력 평가하기','계단 수를 기억하지 못한 사실을 언급했습니다.','관찰력에 대한 판단을 근거로 뒷받침했습니다.','does not necessarily mean · may have noticed']
};
const writingTasks=readings.map(r=>{
  const [title,a,b,hint]=writingGuides[r.id];
  return {id:r.id,course:r.course,title,checks:[a,b],hint,reading:r.id,
    source:r.lines.map(row=>row[0]).join(' '),brief:r.note,model:r.sample};
});
const extraTasks=[
  ['sampling','grad','연구의 한계와 후속 연구',
    'An online questionnaire attracted 83 responses. All respondents were recruited through a cycling society. The study concerns travel to campus.',
    '표본의 편향이 통학 방식 조사에 미칠 영향과 다음 조사에서 참여자를 모집할 방법을 두 문장으로 쓰십시오.',
    '자전거 이용자 비율을 과대평가할 가능성을 설명했습니다.','동아리 밖에서 참여자를 모집할 방법을 제시했습니다.',
    'may overestimate · a broader sample',
    'Recruiting through the cycling society may have led us to overestimate the proportion of students who cycle to campus. We could obtain a broader sample by inviting students from every department.'],
  ['extension','grad','제출 기한 연장 요청하기',
    'Your supervisor expects a draft on 12 May. The archive will remain closed until 14 May. You could send the methods section on time and the full draft on 19 May.',
    '자료실 휴관으로 초안 제출일을 늦춰야 합니다. 지도교수에게 사정을 설명하고 대안을 제시한 뒤 새 기한에 동의를 구하십시오.',
    '원래 기한에 보낼 수 있는 부분을 밝혔습니다.','사유를 설명하고 5월 19일을 제안했습니다.',
    'as scheduled · Would it be possible to …?',
    'The archive is closed until 14 May, so I still need to check a few sources. I can send the methods section on 12 May as scheduled. Would it be possible to submit the full draft on 19 May?'],
  ['synthesis','grad','선행 연구 두 편 종합하기',
    'Study A found that students recalled more facts immediately after taking handwritten notes. Study B found no difference between handwritten and typed notes after a week.',
    '측정 시점을 중심으로 두 연구를 비교한 뒤 손 필기의 장기 효과에 관해 어디까지 결론을 내릴 수 있는지 쓰십시오.',
    '연구마다 기억력을 측정한 시점을 명시했습니다.','장기 효과를 단정하지 않았습니다.',
    'immediately after · whereas · lasting benefit',
    'Study A reported an advantage for handwritten notes on an immediate test, whereas Study B found no difference a week later. Together, the studies offer limited evidence of a lasting benefit.'],
  ['forecast','bbc','전망과 확정 사실 구별하기',
    'A rail operator has ordered 20 trains. It expects the first five to enter service in October. Safety checks are still in progress.',
    '철도 회사가 발주한 열차 수와 10월 운행 전망을 기사 첫 두 문장으로 쓰십시오. 안전 검사 상황도 담으십시오.',
    '20대 발주와 5대 운행 전망을 구분했습니다.','전망의 출처와 안전 검사 상황을 밝혔습니다.',
    'has ordered · expects · subject to',
    'A rail operator has ordered 20 new trains. The company expects the first five to enter service in October, subject to the outcome of ongoing safety checks.'],
  ['attribution','bbc','상반된 주장의 출처 밝히기',
    'Council statement: The new bus lane will reduce delays. Local traders: Fewer parking spaces may deter shoppers. The lane opens next month.',
    '버스 전용 차로 개통 소식을 전하고 시의회의 전망과 상인들의 우려를 각각 출처와 함께 전달하십시오.',
    '다음 달 개통 사실을 포함했습니다.','두 집단의 전망을 구별해 전달했습니다.',
    'the council says · traders fear · could',
    'A new bus lane will open next month. The council says it will cut delays, but local traders fear that the loss of parking spaces could put shoppers off.'],
  ['baseline','bbc','증가율의 기준 밝히기',
    'Library visits in April rose from 8,000 last year to 10,000 this year. The library opened on four extra days this April.',
    '방문 횟수의 전년 동월 대비 증가율을 계산해 쓰고, 두 수치를 비교할 때 고려할 점을 한 문장 덧붙이십시오.',
    '지난해 4월을 기준으로 25% 증가했다고 썼습니다.','올해 4월의 개관 일수가 나흘 더 많았음을 밝혔습니다.',
    'rose by … to … · compared with',
    'Visits to the library rose by 25% to 10,000 this April compared with the same month last year. The library was open for four more days this April.'],
  ['correction','bbc','기사 정정문 작성하기',
    'Original report: The hospital has hired 40 nurses. Confirmed information: Funding for 40 posts has been approved. Recruitment begins in June.',
    '이미 40명을 채용했다고 잘못 보도한 기사에 정정문을 붙이십시오. 승인된 사항과 채용 일정을 분명히 밝히십시오.',
    '이전 보도의 오류를 구체적으로 밝혔습니다.','예산 승인과 6월 채용 시작을 구분했습니다.',
    'An earlier version · funding has been approved',
    'An earlier version of this article incorrectly stated that the hospital had hired 40 nurses. Funding for 40 posts has been approved and recruitment will begin in June.'],
  ['property','read','오만과 편견 · 소유의 언어',
    'pride','rightful property라는 표현이 등장하는 대목에서 소유의 주체와 대상을 짚고 그 표현이 풍자하는 태도를 설명하십시오.',
    '이웃들이 누구를 누구의 몫으로 여기는지 밝혔습니다.','소유를 나타내는 어휘와 풍자의 대상을 연결했습니다.',
    'treat … as · the language of ownership',
    'The families treat the newcomer as the “rightful property” of one of their daughters. The language of ownership makes their confidence in arranging a marriage at his expense seem absurd.'],
  ['narration','read','앨리스 · 질문의 효과',
    'alice','앨리스의 마지막 질문을 간접화법으로 바꾸고, 원문에서 독자가 직접 질문을 들을 때의 효과를 설명하십시오.',
    '간접의문문에서 주어를 동사 앞에 두었습니다.','원문의 질문이 주는 효과를 구체적으로 설명했습니다.',
    'Alice wondered what … · the direct question',
    'Alice wondered what use a book was without pictures or conversations. The direct question lets us hear her impatience as if she were complaining to us.'],
  ['stairs','read','홈스 · 질문의 전환',
    'holmes','홈스가 how often에서 how many로 질문을 바꾸는 이유를 분석하십시오. 왓슨의 대답과 계단 수를 근거로 제시하십시오.',
    '빈도와 수량을 묻는 질문의 차이를 설명했습니다.','왓슨의 경험과 계단 수를 구체적으로 대비했습니다.',
    'by shifting from … to … · despite',
    'By shifting from “how often” to “how many”, Holmes separates familiarity from observation. Watson has seen the stairs hundreds of times, yet he cannot say that there are seventeen steps.']
];
for (const [id,course,title,text,brief,a,b,hint,model] of extraTasks) {
  const r=readings.find(row=>row.id===text);
  writingTasks.push({id,course,title,brief,checks:[a,b],hint,model,reading:r?.id,
    source:r?r.lines.map(line=>line[0]).join(' '):text});
}
const writingIds=new Set(writingTasks.map(t=>t.id));
const countEnglish=text=>(text.match(/[a-z]+(?:[-'’][a-z]+)*/gi)||[]).length;
const readyDraft=text=>countEnglish(text)>=5;
function changedDraft(a,b) {
  return readyDraft(b) && a.trim().replace(/\s+/g,' ')!==b.trim().replace(/\s+/g,' ');
}
function validWriting(data,notes) {
  return data && typeof data==='object' && !Array.isArray(data) &&
    Object.entries(data).every(([id,row])=>writingIds.has(id) && row &&
      typeof row.revision==='string' && row.revision.length<=1600 &&
      typeof row.reviewed==='boolean' && typeof row.done==='boolean' &&
      Array.isArray(row.checks) && row.checks.length===2 && row.checks.every(v=>typeof v==='boolean') &&
      (!row.reviewed || (typeof notes?.[id]==='string' && readyDraft(notes[id]))) &&
      (!row.done || (row.reviewed && row.checks.every(Boolean) && changedDraft(notes[id],row.revision))));
}
function writingCount() {
  return Object.values(progress.writing).filter(row=>row.done).length;
}
function writingHome() {
  const groups=tracks.academic.entries.filter(([id])=>!section || id===section);
  if (!groups.length) return location.replace('#write');
  main.innerHTML=`<section class="sub narrow workshop">
    <div class="section-heading"><h1>학술영어 쓰기</h1><span>완료 ${writingCount()} / ${writingTasks.length}</span></div>
    <p class="intro">근거를 읽고 내 문장으로 씁니다. 예시와 비교한 뒤 두 가지 기준으로 점검하며 고쳐 씁니다.</p>
    <div class="tabs"><a href="#write" ${!section?'aria-current="page"':''}>전체</a>${tracks.academic.entries.map(([id,label])=>`<a href="#write/${id}" ${section===id?'aria-current="page"':''}>${label}</a>`).join('')}</div>
    ${groups.map(([course,title])=>`<h2>${title}</h2>
      ${course==='bbc'?'<p class="help">BBC 기사 주제로 만든 두 과제와 보도문 쓰기용 가상 상황 네 가지입니다.</p>':''}
      <div class="mini-scenes">${writingTasks.filter(t=>t.course===course).map((t,i)=>
        `<a href="#write/${t.id}"><b>${i+1}</b>${t.title}<span>${progress.writing[t.id]?.done?'완료 ✓':progress.notes[t.id]?'이어서 쓰기':''}</span>${icon('right',16)}</a>`).join('')}</div>`).join('')}
    </section>`;
}
function draftFeedback(text) {
  const words=countEnglish(text);
  const lines=[words+'단어'];
  if (words<5) lines.push('영어로 다섯 단어 이상 쓰면 예시를 볼 수 있습니다.');
  else {
    if (/^[a-z]/.test(text.trim())) lines.push('문장 첫 글자를 대문자로 썼는지 확인하십시오.');
    if (!/[.!?][”'’"]?$/.test(text.trim())) lines.push('문장 끝에 마침표나 물음표가 필요합니까?');
    if (text.split(/[.?!]/).some(s=>countEnglish(s)>32)) lines.push('긴 문장에서 핵심 주장과 근거를 나눠 보십시오.');
    if (lines.length===1) lines.push('주어와 동사가 분명한지 소리 내어 읽어 보십시오.');
  }
  return lines.join(' · ');
}
function writeLesson() {
  const task=writingTasks.find(t=>t.id===section);
  if (!task) return writingHome();
  const {id,title,brief,source,checks,model,hint,reading,course}=task;
  const state=progress.writing[id] ??= {reviewed:false,revision:'',checks:[false,false],done:false};
  const next=writingTasks.find(t=>t.course===course && t!==task && !progress.writing[t.id]?.done);
  main.innerHTML=`<section class="sub narrow workshop writing">
    <div class="section-heading"><a href="#write">${icon('left',16)} 쓰기 과제 18개</a>
      ${reading?`<a href="#${course}/${reading}">지문 분석 ${icon('right',16)}</a>`:''}</div>
    <small>${tracks.academic.entries.find(([key])=>key===course)[1]} · ${course==='read'?'원문 발췌':'영잘알 작성 연습문'}</small>
    <h1>${title}</h1>
    <details class="source-text" open><summary>자료 읽기</summary><blockquote lang="en-GB">${source}</blockquote></details>
    <h2><label for="first-draft">1. 내 문장으로 쓰기</label></h2><p>${brief}</p>
    <details class="support"><summary>표현이 떠오르지 않을 때</summary><p lang="en-GB">${hint}</p></details>
    <textarea id="first-draft" lang="en-GB" rows="4" maxlength="1600" aria-describedby="writing-count" placeholder="In my own words …"></textarea>
    <p id="writing-count" class="help"></p>
    <p class="help">초안과 수정본은 이 브라우저에 자동 저장됩니다.</p>
    <button type="button" class="primary" id="read-model" aria-controls="revision-step">예시와 비교하고 고쳐 쓰기</button>
    <div id="revision-step" tabindex="-1" hidden>
      <h2>2. 예시와 비교하기</h2>
      <p>여러 답변 중 한 예입니다. 나와 다른 표현이 어디에 쓰였는지 살펴보십시오.</p>
      <blockquote lang="en-GB">${model}</blockquote>
      <h2><label for="revision">3. 고쳐 쓰기</label></h2>
      <p>초안에서 더 명확하게 전달할 수 있는 부분을 한 곳 이상 바꿉니다.</p>
      <textarea id="revision" rows="4" lang="en-GB" maxlength="1600" aria-describedby="revision-count"></textarea>
      <p id="revision-count" class="help"></p>
      <details open id="draft-changes"><summary>초안과 비교 · <del>삭제</del> <ins>추가</ins></summary><div id="diff" lang="en-GB"></div></details>
      <fieldset><legend>수정본을 읽고 직접 점검합니다.</legend>
        ${checks.map((c,i)=>`<label><input type="checkbox" id="point-${i}">${c}</label>`).join('')}
      </fieldset>
      <button id="finish-writing" class="primary">고쳐 쓰기 완료</button>
      <div id="written-status" role="status"></div>
      <div class="role-tools" id="writing-next" hidden>
        <a class="primary" href="#write${next?'/'+next.id:''}">${next?'다음 과제':'쓰기 목록'} ${icon('arrow',16)}</a>
        ${course==='read'?`<a class="secondary" href="#discuss/${reading}">책 토론에서 말하기</a>`:''}
      </div>
    </div></section>`;
  const first=$('#first-draft'),rev=$('#revision'),compare=$('#read-model'),finish=$('#finish-writing');
  const points=checks.map((_,i)=>$('#point-'+i));
  first.value=progress.notes[id]||'';
  rev.value=state.revision;
  function refresh() {
    const valid=changedDraft(first.value,rev.value);
    $('#writing-count').textContent=draftFeedback(first.value);
    compare.hidden=state.reviewed;
    compare.disabled=!readyDraft(first.value);
    $('#revision-step').hidden=!state.reviewed;
    if (!state.reviewed) return;
    $('#revision-count').textContent=draftFeedback(rev.value);
    $('#draft-changes').hidden=!rev.value;
    if (rev.value) highlightDiff(first.value,rev.value);
    points.forEach((p,i)=>{p.checked=state.checks[i];p.disabled=!valid;});
    finish.disabled=!valid || !state.checks.every(Boolean);
    finish.hidden=state.done;
    $('#writing-next').hidden=!state.done;
    $('#written-status').textContent=state.done?'수정본을 완성했습니다.':!valid?'초안과 다르게 영어로 다섯 단어 이상 쓰십시오.':finish.disabled?'두 항목을 확인하면 완료할 수 있습니다.':'';
  }
  function edit() {
    state.done=false;
    state.checks.fill(false);
    refresh();
    save();
  }
  first.oninput=()=>{
    progress.notes[id]=first.value;
    state.reviewed=false;
    edit();
  };
  compare.onclick=()=>{
    if (!readyDraft(first.value)) return;
    state.reviewed=true;
    if (!rev.value) state.revision=rev.value=first.value;
    refresh();
    save();
    $('#revision-step').focus();
  };
  rev.oninput=()=>{state.revision=rev.value;edit();};
  points.forEach((p,i)=>p.onchange=()=>{
    state.checks[i]=p.checked;
    state.done=false;
    refresh();
    save();
  });
  finish.onclick=()=>{
    if (finish.disabled || state.done) return;
    state.done=true;
    countToday('write:'+id);
    save(true);
    refresh();
    $('#writing-next a').focus();
  };
  refresh();
}
