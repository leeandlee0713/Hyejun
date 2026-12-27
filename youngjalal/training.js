'use strict';

// 대사와 답변 방식을 한 쌍으로 기억합니다. 연습한 적 없는 대사는 복습에 출제하지 않습니다.
const practiceCards = new Map(expressions.map(p => [p.id,{phrase:p, line:p.en}]));
for (const scene of scenes) {
  scene.turns.forEach((turn,i) => {
    for (const style of Object.keys(replyStyles)) {
      practiceCards.set(`${scene.id}:${i}:${style}`,{scene,i,style,line:turn.reply[style]});
    }
  });
}
const spokenIds=new Set([...practiceCards.keys(),...discussionActivity]);
function validActivity(key) {
  return typeof key==='string' && (spokenIds.has(key) ||
    (key.startsWith('word:') && vocabulary.has(key.slice(5))) ||
    (key.startsWith('write:') && writingIds.has(key.slice(6))));
}
const goals = [4,8,12];
const intervals = [0,1,3,7,14,30];
function newTraining() {
  return {goal:8, day:dayNumber(), done:[], memory:{}, resume:null};
}
function validTraining(t) {
  if (!t || !goals.includes(t.goal) || !validDay(t.day) || !Array.isArray(t.done) ||
    new Set(t.done).size !== t.done.length || !t.done.every(validActivity) ||
    !t.memory || typeof t.memory !== 'object' || Array.isArray(t.memory) ||
    !Object.entries(t.memory).every(([key,m]) => practiceCards.has(key) && m &&
      Number.isInteger(m.level) && m.level >= 0 && m.level < intervals.length &&
      validCount(m.due) && m.due <= dayNumber()+31)) return false;
  const r = t.resume;
  return r === null || !!(r && scenes.some(s => s.id === r.scene && Array.isArray(r.marks) &&
    r.marks.length < s.turns.length && r.marks.every(v => typeof v === 'boolean')) &&
    typeof r.style==='string' && Object.hasOwn(replyStyles,r.style));
}
function training() {
  const t = progress.training;
  if (t.day !== dayNumber()) {
    t.day = dayNumber();
    t.done = [];
  }
  return t;
}
function recordPractice(key, firstTry) {
  const t = training();
  const old = t.memory[key];
  if (!firstTry || !old || old.due <= t.day) {
    const level = firstTry ? Math.min((old?.level || 0)+1,intervals.length-1) : 0;
    t.memory[key] = {level, due:t.day+intervals[level]};
  }
  countToday(key);
  save(true);
}
function countToday(key) {
  const {done}=training();
  if (!done.includes(key)) done.push(key);
}
function dueCards() {
  const t = training();
  return Object.keys(t.memory).filter(k => t.memory[k].due <= t.day)
    .sort((a,b) => t.memory[a].due-t.memory[b].due);
}
function practiceQueue(topic) {
  const t = training();
  const pool = expressions.filter(p => !topic || p.topic === topic).map(p => p.id);
  const due = dueCards().filter(k => !topic || pool.includes(k));
  const fresh = shuffle(pool.filter(k => !t.memory[k]));
  const extra = shuffle(pool.filter(k => t.memory[k] && t.memory[k].due > t.day))
    .sort((a,b) => t.memory[a].due-t.memory[b].due);
  const n = Math.min(4, t.goal > t.done.length ? t.goal-t.done.length : 4);
  return [...due,...fresh,...extra].slice(0,n);
}
function practiceBar(compact=false) {
  const {goal,done,resume} = training();
  const due = dueCards().length;
  const task = resume && scenes.find(s => s.id === resume.scene);
  return `<div class="daily">
    <div><strong>${done.length >= goal ? '🏆 오늘 목표 달성' : '🎯 오늘 마친 연습'} <em>${done.length} / ${goal}</em></strong>
    ${page==='home' ? `<span class="chain">${icon('flame',17)} 연속 학습 ${streak()}일</span>` : ''}
    <progress aria-label="오늘 마친 연습" value="${Math.min(goal,done.length)}" max="${goal}"></progress>
    ${compact ? '' : `<div class="goal-set">하루 목표 ${goals.map(n => `<button data-action="goal" data-id="${n}" aria-pressed="${goal===n}">${n}개</button>`).join('')}</div>`}</div>
    <div class="role-tools">
      ${task ? `<a class="secondary" href="#roleplay/resume">▶ ${task.title} 이어서 하기</a>` : ''}
      <a href="#recall" class="primary">${due ? '다시 볼 표현 '+due+'개' : '🎙️ 한 문장 말하기'} ${icon('arrow',17)}</a>
    </div></div>`;
}
function written(text) {
  return text.toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?“”":;]/g,'').replace(/\s+/g,' ').trim();
}
