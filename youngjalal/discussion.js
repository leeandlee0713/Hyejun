'use strict';

const discussionSteps = [
  ['Opinion','내 의견','I think …','질문에 대한 내 입장을 분명히 밝혔습니까?'],
  ['Reason','이유','One reason is that …','내 의견에 이른 이유를 설명했습니까?'],
  ['Example','구체적인 사례','For instance, …','작품 속 장면이나 단어를 근거로 들었습니까?'],
  ['Qualification','반대 관점이나 예외','Admittedly, …','다른 해석이 가능한 이유나 내 주장이 성립하지 않는 경우를 짚었습니까?'],
  ['Conclusion','결론','On balance, …','앞의 근거와 예외를 고려해 최종 판단을 내렸습니까?']
];
// 진행자의 질문과 뜻을 작품별로 묶습니다. 해석에는 여러 답이 가능합니다.
const discussions = {
  pride:[
    ['Do you take Austen’s opening line seriously?', '오스틴의 첫 문장을 곧이곧대로 받아들이나요?'],
    ['What gives you that impression?', '어떤 점에서 그렇게 느꼈나요?'],
    ['Which words in the text support your reading?', '원문에서 어떤 표현이 그 해석을 뒷받침하나요?'],
    ['How might someone challenge your interpretation?', '다른 독자는 그 해석에 어떤 반론을 제기할 수 있을까요?'],
    ['Taking both views into account, how would you read the opening now?', '두 관점을 모두 고려하면 첫 문장을 어떻게 해석하겠어요?']
  ],
  alice:[
    ['Do you agree with Alice about what makes a book worth reading?', '읽을 만한 책의 조건에 대해 앨리스의 생각에 동의하나요?'],
    ['What makes you think so?', '왜 그렇게 생각하나요?'],
    ['Can you point to a moment on the riverbank that illustrates your point?', '강둑에서 벌어진 일 중 그 생각을 잘 보여 주는 장면이 있나요?'],
    ['Could another reader see it differently?', '다른 독자는 다르게 받아들일 수도 있을까요?'],
    ['So what would you look for when choosing a book for someone?', '그렇다면 누군가에게 줄 책을 고를 때 무엇을 고려하겠어요?']
  ],
  holmes:[
    ['Is Holmes being fair to Watson?', '홈스가 왓슨을 공정하게 평가한다고 보나요?'],
    ['Why do you see it that way?', '왜 그렇게 생각하나요?'],
    ['What exactly happens when Holmes asks about the stairs?', '홈스가 계단에 대해 물었을 때 정확히 어떤 일이 있었나요?'],
    ['How might someone defend the opposite view?', '반대 입장에서는 어떤 근거를 들 수 있을까요?'],
    ['What do you conclude about the difference between seeing and observing?', '보는 것과 관찰하는 것의 차이에 대해 어떤 결론을 내렸나요?']
  ]
};

// 같은 질문에 대한 각 캐릭터의 답변입니다. 다섯 문장을 이어 읽으면 하나의 논지가 됩니다.
const talkModels = {
  pride:{
    leo:[
      'My view is clear. Austen is making fun of the families.',
      'They have no right to choose a wife for a stranger.',
      'They practically hand him over to one of their daughters before he has spoken.',
      'He may well be looking for a wife, of course.',
      'Even so, let him speak for himself before we plan the wedding.'
    ],
    virgo:[
      'The wording suggests that Austen is being ironic.',
      'The narrator claims to know something for which the families have very little evidence.',
      'For instance, the word universally clashes with the admission that his views are barely known.',
      'A particular bachelor might genuinely be looking for a wife.',
      'That single case would hardly justify a claim about every wealthy bachelor.'
    ],
    gemini:[
      'What if the joke is really about the neighbours?',
      'They say he needs a wife, but perhaps they need a son-in-law.',
      'Notice how the second sentence moves from his wishes to their daughters.',
      'Then again, he might be just as keen to marry as they hope.',
      'I think the joke works because we can turn the question round. Who needs whom?'
    ],
    pisces:[
      'I can imagine how lonely it would feel to be that new neighbour.',
      'Everyone seems to have a plan for him before anyone has heard his story.',
      'Calling him the rightful property of a daughter makes him sound like a parcel.',
      'Perhaps the families simply want their daughters to be happy.',
      'Still, I find the opening rather sad beneath the humour.'
    ]
  },
  alice:{
    leo:[
      'I disagree with Alice. A book can be brilliant without pictures.',
      'Words alone can take us on an adventure.',
      'We can picture Alice peeping into the book just from the description.',
      'A drawing might help a tired reader get started, though.',
      'I would give the reader a strong story first and let the pictures follow.'
    ],
    virgo:[
      'I doubt that Alice has enough evidence to judge the book.',
      'A quick glance tells her very little about the story.',
      'The narrator says she peeped into the book once or twice.',
      'That may be enough to tell whether the page looks inviting.',
      'I would read a passage before deciding whether to recommend the book.'
    ],
    gemini:[
      'What if Alice needs someone to talk to more than she needs a picture?',
      'She is bored, and a conversation could change that.',
      'When she looks at the book, she mentions conversations as well as pictures.',
      'Her sister might prefer the peace and quiet of reading alone.',
      'I would ask whether the reader wants quiet time or a story to share.'
    ],
    pisces:[
      'I can imagine wanting pictures just as much as Alice does.',
      'A splash of colour might bring a long, dull afternoon to life.',
      'Alice is sitting on the bank with nothing to do when she peeps into the book.',
      'Her sister, however, seems quite content to read without pictures.',
      'I would choose a book to suit the mood of the person reading it.'
    ]
  },
  holmes:{
    leo:[
      'I think Holmes is right to challenge Watson.',
      'A detective needs to train the habit of looking closely.',
      'Watson has seen the staircase hundreds of times and still cannot count the steps from memory.',
      'Of course, he had no reason to expect a test.',
      'Let us try the exercise ourselves before we dismiss it.'
    ],
    virgo:[
      'The evidence supports only part of what Holmes says.',
      'One question cannot measure every aspect of observation.',
      'Holmes tests the number of steps, but he never asks Watson about their condition.',
      'Counting would be a useful test if the number were relevant to a case.',
      'I would need more than one test before judging Watson’s powers of observation.'
    ],
    gemini:[
      'What if Watson noticed something Holmes missed?',
      'Two people can look at the same stairs and ask different questions.',
      'Watson cannot give the number of steps, but Holmes never asks him about their colour.',
      'Still, Holmes has a point about how easily familiar things escape our attention.',
      'I would turn the test round and let Watson ask the next question.'
    ],
    pisces:[
      'I feel for Watson when Holmes puts him on the spot.',
      'I can imagine forgetting small details when a friend is testing me.',
      'Watson repeats the question before admitting that he does not know the answer.',
      'Holmes may simply be trying to teach him a useful habit.',
      'I think we observe more when we feel curious than when we feel embarrassed.'
    ]
  }
};

function newDiscussion() {
  return {oral:discussionSteps.map(()=>false),answers:discussionSteps.map(()=>''),checked:discussionSteps.map(()=>false)};
}
function validDiscussionResponse(value) {
  return typeof value === 'string' && value.length<=700 && (value.match(/[a-z]+(?:['’][a-z]+)?/gi)||[]).length>=3;
}
const discussionIds = new Set(Object.keys(discussions).flatMap(id=>actors.map(a=>id+':'+a.id)));
const discussionActivity = new Set([...discussionIds].flatMap(key=>discussionSteps.map((_,i)=>key+':'+i)));
function validDiscussions(data) {
  return data && typeof data==='object' && !Array.isArray(data) &&
    Object.entries(data).every(([id,row])=>discussionIds.has(id) && row &&
      Array.isArray(row.answers) && Array.isArray(row.checked) &&
      row.answers.length===discussionSteps.length && row.checked.length===discussionSteps.length &&
      (row.oral===undefined || (Array.isArray(row.oral) && row.oral.length===discussionSteps.length &&
        row.oral.every((flag,i)=>typeof flag==='boolean' && (!flag || row.checked[i])))) &&
      row.answers.every((value,i)=>typeof value==='string' && value.length<=700 &&
        typeof row.checked[i]==='boolean' && (!row.checked[i] || row.oral?.[i]===true || validDiscussionResponse(value))));
}
function discussionCount(id) {
  return progress.discussions[id]?.checked.filter(Boolean).length || 0;
}
function discussionLink(id) {
  const counts=actors.map(a=>discussionCount(id+':'+a.id));
  const completed=counts.filter(n=>n===5).length;
  const label = completed ? '완성한 역할 '+completed+'/4' : counts.some(Boolean) ? '토론 이어가기' : '5단계 토론 시작';
  return `<a class="primary" href="#discuss/${id}">💬 ${label} ${icon('right',15)}</a>`;
}
function conductDiscussion() {
  const reading=readings.find(r=>r.id===section && r.course==='read');
  if (!reading) return location.replace('#club');
  const id=reading.id;
  const actor=actors.find(a=>a.id===location.hash.split('/')[2]);
  if (!actor) {
    main.innerHTML=`<section class="sub narrow roleplay">
      <div class="section-heading"><h1>${reading.title}</h1><a href="#club">📚 책 토론 ${icon('right',16)}</a></div>
      <div class="debate-topic"><p lang="en-GB">${discussions[id][0][0]}</p><p>${discussions[id][0][1]}</p></div>
      <h2>누구의 관점으로 답하시겠습니까?</h2>
      <p class="intro">같은 질문에 네 가지 관점으로 답할 수 있습니다. 역할마다 다섯 단계의 진행 상황과 작성한 메모가 따로 저장됩니다.</p>
      <div class="cast-list debate-cast">${actors.map(a=>`
        <a href="#discuss/${id}/${a.id}" style="--tint:${a.color}">
          ${portrait(a)}<div><small>${a.symbol} ${a.sign} · ${a.en}</small><h2>${a.name}</h2><b>${a.trait}</b></div>
          <p>${a.persona}</p><strong lang="en-GB">${a.stem}</strong>
          <span>답변 ${discussionCount(id+':'+a.id)} / 5 ${icon('right',16)}</span>
        </a>`).join('')}</div></section>`;
    return;
  }
  const key=id+':'+actor.id;
  const draft=progress.discussions[key] ??= newDiscussion();
  draft.oral ??= discussionSteps.map(()=>false);
  const steps=discussions[id];
  const audioButton=(i,line,label)=>`<button type="button" class="play-line" data-role-action="listen"
    data-source="discuss-${id}" data-turn="${i}" data-line="${line}" data-speed="1">${icon('sound',17)} ${label}</button>`;
  const firstOpen=()=>draft.checked.indexOf(false);
  const show=(i,autoplay=true)=>{
    recorder.dispose();
    stopSpeaking();
    const complete=i===-1;
    const count=discussionCount(key);
    const previous=draft.answers.filter((_,j)=>draft.checked[j] && j<i).join(' ').trim();
    const parts=discussionSteps.map(([en,ko],j)=>`
      <button type="button" data-stage="${j}" ${i===j?'aria-current="step"':''} ${!draft.checked[j] && j>firstOpen()?'disabled':''}>
        <span lang="en-GB">${draft.checked[j]?'✓ ':j+1+'. '}${en}</span><span>${ko}</span>
      </button>`).join('');
    main.innerHTML=`<section class="sub narrow discussion">
      <div class="section-heading"><h1>${reading.title}</h1><a href="#club">📚 책 토론 ${icon('right',16)}</a></div>
      <div class="role-meter"><a class="text" href="#discuss/${id}">${actor.symbol} ${actor.name} · ${actor.trait} ${icon('right',15)}</a><small>답변 ${count} / 5</small></div>
      <div class="stages" role="group" aria-label="토론 답변 순서">${parts}</div>
      <div id="discussion-body"></div></section>`;
    document.querySelectorAll('[data-stage]').forEach(b=>b.onclick=()=>show(Number(b.dataset.stage)));
    const body=$('#discussion-body');
    if (complete) {
      body.innerHTML=`<h2>🎙️ 내 토론 답변</h2><p class="intro">질문을 듣고 다섯 단계를 떠올리며 한 번에 말합니다. 단계를 누르면 해당 답변을 다시 연습할 수 있습니다.</p>
        <div class="their-line"><p lang="en-GB">${steps[0][0]}</p>${audioButton(0,'q','첫 질문 다시 듣기')}</div>
        ${recorder.panel('다섯 단계 이어 말하기')}
        <div ${draft.answers.some(v=>v.trim())?'':'hidden'}><h3>작성한 메모</h3>
        <div class="role-tools"><button class="secondary" id="hide-response" aria-controls="paragraph" aria-expanded="true">답변 가리고 말하기</button></div>
        <blockquote id="paragraph" lang="en-GB"></blockquote></div>
        <h2>다시 연습하기</h2>
        <div class="role-tools"><a class="secondary" href="#discuss/${id}">🎭 다른 역할로 답하기</a>
        <a class="secondary" href="#read/${id}">📖 원문 다시 읽기</a><a class="text" href="#club">다른 책 고르기</a></div>`;
      $('#paragraph').textContent=draft.answers.map(answer=>answer.trim()).join(' ');
      $('#hide-response').onclick=()=>{
        const hidden=$('#paragraph').hidden=!$('#paragraph').hidden;
        $('#hide-response').textContent=hidden?'답변 펼치기':'답변 가리고 말하기';
        $('#hide-response').setAttribute('aria-expanded',String(!hidden));
        if (hidden) {
          roleplay.stop();
          roleplay.listen($('.their-line .play-line'));
        }
      };
    } else {
      const [name,meaning,starter,check]=discussionSteps[i];
      const [question,translation]=steps[i];
      const sample=talkModels[id][actor.id][i];
      body.innerHTML=`
        ${previous?`<details><summary>앞에서 한 말</summary><p lang="en-GB">${escapeText(previous)}</p></details>`:''}
        <div class="their-line"><small>독서 모임 진행자</small>
          <p lang="en-GB">${question}</p><p>${translation}</p>${audioButton(i,'q','질문 다시 듣기')}</div>
        <form id="response-form">
          <h2><span lang="en-GB">${name}</span> · ${meaning}</h2>
          <p class="help">${actor.persona} 이번 단계에 맞게 한두 문장으로 말합니다.</p>
          <details class="support"><summary>💡 문장 시작과 원문 확인하기</summary>
            <b lang="en-GB">${i===0?actor.stem:starter}</b>
            <blockquote lang="en-GB">${reading.lines.map(line=>line[0]).join(' ')}</blockquote>
            ${progress.notes[id]?`<p>내가 쓴 해석 · ${escapeText(progress.notes[id])}</p>`:''}
          </details>
          ${recorder.panel()}
          <button type="button" class="primary" id="oral-check">말했습니다 · 예시 확인</button>
          <details class="support" ${draft.answers[i]?'open':''}><summary>✍️ 글로 답하거나 메모하기</summary>
          <label for="response">영어 세 단어 이상으로 답합니다. 메모는 자동 저장됩니다.</label>
          <textarea id="response" rows="3" maxlength="700" lang="en-GB" placeholder="Your own words" required></textarea>
          <p role="alert" id="response-error"></p><button class="primary" id="compare-response">${actor.name}의 답변과 비교하기</button></details>
        </form>
        <div id="response-check" hidden tabindex="-1">
          <small>${actor.name}의 예시 · 다른 해석도 가능합니다.</small><blockquote lang="en-GB">${sample}</blockquote>
          ${audioButton(i,actor.id,'예시 듣기')}
          <details class="compare-views"><summary>다른 세 역할과 비교하기</summary>
            ${actors.filter(a=>a!==actor).map(a=>`<div><b>${a.symbol} ${a.name} · ${a.trait}</b>
              <p lang="en-GB">${talkModels[id][a.id][i]}</p>${audioButton(i,a.id,a.name+'의 예시 듣기')}</div>`).join('')}
          </details>
          <label><input type="checkbox" id="self-check">${check}</label>
          <button class="primary" id="next-stage" disabled>${count-Number(draft.checked[i])===4?'다섯 단계 이어 말하기':'다음 질문 듣기'} ${icon('arrow',16)}</button>
        </div>`;
      let oral=false;
      const input=$('#response');
      const error=$('#response-error');
      input.value=draft.answers[i];
      input.oninput=()=>{
        draft.answers[i]=input.value;
        draft.checked[i]=false;
        draft.oral[i]=false;
        oral=false;
        $('#oral-check').hidden=false;
        $('#response-check').hidden=true;
        $('#compare-response').hidden=false;
        $('#self-check').checked=false;
        $('#next-stage').disabled=true;
        error.textContent='';
        $('.role-meter small').textContent='답변 '+discussionCount(key)+' / 5';
        $(`[data-stage="${i}"] span`).textContent=(i+1)+'. '+name;
        save();
      };
      $('#response-form').onsubmit=e=>{
        e.preventDefault();
        if (!validDiscussionResponse(input.value) ||
            draft.answers.some((line,j)=>j!==i && written(line)===written(input.value))) {
          error.textContent='이 단계에 맞는 새 답변을 영어 세 단어 이상으로 작성하십시오.';
          input.focus();
          return;
        }
        compare(false);
      };
      $('#oral-check').onclick=()=>compare(true);
      function compare(byVoice) {
        oral=byVoice;
        recorder.pauseForModel();
        stopSpeaking();
        error.textContent='';
        $('#oral-check').hidden=true;
        $('#compare-response').hidden=true;
        $('#response-check').hidden=false;
        $('#response-check').focus({preventScroll:true});
        $('#response-check').scrollIntoView({block:'nearest'});
      }
      $('#self-check').onchange=e=>$('#next-stage').disabled=!e.target.checked;
      $('#next-stage').onclick=()=>{
        if (!$('#self-check').checked || (!oral && !validDiscussionResponse(draft.answers[i]))) return;
        draft.oral[i]=oral;
        if (oral && !progress.spoken.includes(key+':'+i)) progress.spoken.push(key+':'+i);
        draft.checked[i]=true;
        countToday(key+':'+i);
        save(true);
        show(firstOpen());
      };
    }
    recorder.mount();
    main.focus({preventScroll:true});
    window.scrollTo(0,0);
    if (!complete && autoplay && window.navigator?.userActivation?.hasBeenActive) roleplay.listen($('.their-line .play-line'));
  };
  show(firstOpen());
}
