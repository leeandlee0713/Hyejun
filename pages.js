"use strict";
/* 수업, 현지 회화, 기사, 콜, 단어장, 문법, 시험, 자료실 */
const chips = (list, on, label) => `<nav class="chips" aria-label="${label}">${list.map(([to, t]) => go(to, t, "chip" + (to === on ? " on" : ""), to === on ? 'aria-current="page"' : "")).join("")}</nav>`;
const rowBtn = (a, id, ico, t, d = "", end = chev) => `<button type="button" class="row" data-act="${a}" data-id="${attr(id)}">${ico ? `<span class="row-i">${ico[0] === "<" ? ico : art(ico, "", 40)}</span>` : ""}<span class="row-t"><b>${t}</b>${d ? `<small>${d}</small>` : ""}</span><span class="row-e">${end}</span></button>`;
const okMark = `<span class="okmark">${I("check", 16)}</span>`;
const no = (n) => `<span class="nth">${n}</span>`;

/* ---------- 수업 ---------- */
// 자료실 바로가기. 휴대폰 하단 메뉴에 자료실이 없어 수업과 내 기록에서 들어간다
const bookCard = () => `<a class="card rowcard" href="#library">${art("library", "", 56)}<span class="row-t"><b>PDF 교재 자료실</b><small>인쇄해서 쓰는 교재 ${Object.values(pdfs).flat().length}권</small></span>${chev}</a>`;
function course() {
  const next = nextLesson(), f = unitsFoot();
  view(
    `<div class="wrap duo">${head("수업", "유치원부터 수능까지 차례대로 배워요")}<div class="col">
${next ? `<a class="card rowcard hot" href="#lesson/${next.id}">${art("lesson", "", 56)}<span class="row-t"><small>${countDone(general) ? "이어서 들을 수업" : "첫 수업"} · ${school[next.l]}</small><b>${next.t}</b></span>${chev}</a>` : ""}
${bookCard()}
<section class="card pad0"><h2 class="pad">단계별 수업</h2>${paths
      .map((list, i) => {
        const n = countDone(list);
        return row("stage/" + i, `<span class="face"><img src="./assets/3d/stage-${"keeemhh"[i]}.webp" alt="" loading="lazy"></span>`, school[i], focus[i], n === list.length ? okMark : `<span class="count">${n ? `<b>${n}</b>/` : ""}${list.length}강</span>${chev}`);
      })
      .join("")}</section></div>
<aside class="col"><section class="card pad0"><h2 class="pad">축구로 배우기</h2>${row("football", "talk", "현지 회화", `훈련장과 영국 생활 ${f.length + talks.length}강`)}${row("calls", "whistle", "경기장 콜", `듣고 바로 움직이는 콜 ${calls.length}개`)}${row("news", "news", "축구 기사", `영어로 읽는 기사 ${news.length}편`)}</section>
<section class="card pad0"><h2 class="pad">가볍게 시작하기</h2>${row("play", "listen", "그림 듣기 놀이", "소리를 듣고 그림을 찾아요")}${row("test", "watch", "레벨 테스트", db.level != null ? `최근 결과는 ${school[db.level]} 단계예요` : "시작할 단계를 5분 안에 찾아요")}</section></aside></div>`,
  );
}
const lessonRow = (u, n) => row("lesson/" + u.id, no(n), u.t, `<i lang="en">${u.size ? u.size + " words" : u.a}</i>`, has("done", u.id) ? okMark : chev, "les");
function stage(l) {
  const list = paths[l], n = countDone(list), next = list.find((u) => !has("done", u.id)) || list[0], checked = db.checks[l];
  view(
    `<div class="wrap narrow">${head(school[l], goals[l], "course")}${chips(school.map((s, i) => ["stage/" + i, s]), "stage/" + l, "단계")}
<section class="card"><div class="card-h"><h2>${n === list.length ? "모든 수업을 마쳤어요" : n ? `${n}강을 마쳤어요` : "첫 수업을 기다리고 있어요"}</h2><span class="count"><b>${n}</b>/${list.length}강</span></div>${track(n / list.length, "", "수업 진도")}${go("lesson/" + next.id, n === list.length ? "처음부터 다시 듣기" : n ? "이어서 듣기" : "첫 수업 듣기", "btn xl block")}</section>
${[0, 9, 21].map((from, g) => `<section class="card pad0"><h2 class="pad">${groupNames[l][g]}</h2>${list.slice(from, [9, 21, 99][g]).map((u, i) => lessonRow(u, from + i + 1)).join("")}</section>`).join("")}
<section class="card pad0"><h2 class="pad">함께 쓰면 좋아요</h2>${rowBtn("stageCheck", l, "watch", "단계 점검", checked !== undefined ? `최근 ${db.checkSizes?.[l] || 9}문제 가운데 ${checked}문제를 맞혔어요` : `수업 첫 문제 ${list.length}개로 복습해요`)}${row("words/" + [5, 5, 0, 0, 1, 2, 2][l], "cards", "단어장", scopes[[5, 5, 0, 0, 1, 2, 2][l]][0] + " 단어를 외워요")}${l < 2 ? row("play", "listen", "그림 듣기 놀이", "소리를 듣고 그림을 찾아요") : l > 3 ? row("grammar", "exam", "문법", "헷갈리는 규칙만 골라 배우고 바로 풀어요") + row("exam", "mock", "시험", "모의고사와 유형별 문제를 풀어요") : ""}<a class="row" href="./books/level-${l}.pdf" target="_blank" rel="noopener"><span class="row-i">${art("library", "", 40)}</span><span class="row-t"><b>PDF 교재</b><small>인쇄해서 써요</small></span><span class="row-e">${I("arrow-up-right", 20)}</span></a></section></div>`,
  );
}
function alphabet() {
  return `<section class="card"><h2>글자를 눌러 소리를 들어요</h2><div class="abc-g">${words
    .slice(0, 26)
    .map((w) => `<button type="button" data-say="${attr(w.en[0].toUpperCase() + ". " + w.en)}"><b lang="en">${w.en[0].toUpperCase()}${w.en[0]}</b><span lang="en">${w.en}</span><small>${w.ko}</small></button>`)
    .join("")}</div></section>`;
}
function lesson(u) {
  db.last = u.id;
  if (u.c !== 3) db.recent = u.id;
  save();
  const list = listFor(u), i = list.indexOf(u), uk = u.c === 3, read = u.c === 2, long = !!u.size, next = nextFor(u), prev = list[i - 1];
  const lines = [[u.a, u.ak], [u.b, u.bk], ...(u.more || [])], [term, mean, ids] = u.vocab || phrases[u.id], model = u.model || examples[u.id];
  view(
    `<div class="wrap narrow lesson">${head(u.t, `${uk ? "현지 회화 · " + tracks[u.track] : school[u.l]} · ${list.length}강 중 ${i + 1}강`, backFor(u))}
<section class="card"><div class="card-h"><h2>${u.kind?.includes("문법") ? u.kind : read ? "읽고 듣기" : "따라 말하기"}</h2>${speedBar()}</div>
<div class="lines${read ? " read" : ""}">${lines
      .map(([e, k], n) => `<div class="ln${!read && n % 2 ? " b" : ""}"><div><p lang="en" class="en">${e}</p><p class="ko"${long ? " hidden" : ""}>${k}</p></div>${e.includes("____") ? "" : sayBtn(e, { uk, s: 20 })}</div>`)
      .join("")}</div>
<div class="tools">${btn("ko", long ? "우리말 보기" : "우리말 숨기기", "gray s")}${read ? "" : btn("veil", "영어 가리기", "gray s")}</div></section>
${u.id === 0 ? alphabet() : ""}
<section class="card tipcard">${I("lightbulb", 22)}<p>${u.n}</p></section>
<section class="card pad0"><h2 class="pad">표현과 단어</h2><div class="wr big"><div class="wr-m"><b lang="en">${term}</b><span>${mean}</span></div>${sayBtn(term, { uk, s: 20 })}</div>${ids.map((id) => wordRow(words[id])).join("")}</section>
<section class="card write"><h2>내 문장 만들기</h2><p>${u.task}</p><textarea maxlength="1000" rows="3" aria-label="내 영어 문장" placeholder="영어로 써 보세요"></textarea><div class="tools">${btn("sayMine", I("volume-2", 18) + "쓴 문장 듣기", "gray m")}</div><details class="scr"><summary>예시 문장과 비교하기</summary><p lang="en">${model}</p>${sayBtn(model, { uk, s: 18, label: "듣기", cls: "pill" })}</details>${recBox()}</section>
<nav class="pager" aria-label="수업 이동">${prev ? go("lesson/" + prev.id, I("chevron-left", 20) + "이전 수업") : "<span></span>"}${next ? go("lesson/" + next.id, "다음 수업" + chev) : ""}</nav>
<div class="dock">${long ? btn("bank", "이 지문으로 4문제 풀기", "xl block", u.id) : btn("lessonQuiz", "확인 문제 풀기", "xl block", u.id)}</div></div>`,
    "docked",
  );
}
// 수업 확인 문제를 훈련 화면 문제로 바꾼다
const unitStep = ([t, y, x, z, err], label, r = Math.random) => {
  const cut = t.lastIndexOf("\n"), u = unitOf.get(err);
  return { t: "pick", label, quote: cut > 0 ? t.slice(0, cut) : "", q: t.slice(cut + 1), ...mixOpts(y, [x, z], r), optEn: !/[가-힣]/.test(y), why: u?.n, area: u?.c === 3 ? "talk" : u?.c === 2 ? "read" : "sentence", err, uk: u?.c === 3 };
};
const markErr = (ok, st) => mark("errors", st.err, !ok);
Object.assign(act, {
  lessonQuiz(b, id) {
    const u = units[+id];
    quiz(questions(u).map((q) => unitStep(q, "확인 문제")), {
      onGrade: markErr,
      onEnd(p) {
        const good = !p.wrong.length || p.fixed;
        if (good) mark("done", u.id, true);
        save(true);
        const next = nextFor(u);
        quizDone(p, {
          ico: good ? "medal" : "lesson",
          doneTitle: good ? "수업을 마쳤어요" : "거의 다 왔어요",
          doneText: good ? u.t : "헷갈린 문제는 내 기록의 수업 오답에 담아 뒀어요",
          foot: good && next ? `<div class="two">${btn("leave", "닫기", "gray xl")}${btn("jump", "다음 수업 듣기", "xl grow", "lesson/" + next.id)}</div>` : `<div class="two">${btn("leave", "닫기", "gray xl")}${btn("lessonQuiz", "다시 풀기", "xl grow", u.id)}</div>`,
        });
      },
      onClose: render,
    });
  },
  stageCheck(b, id) {
    const l = +id, list = paths[l];
    quiz(list.map((u) => unitStep(questions(u)[0], school[l] + " 점검")), {
      onGrade: markErr,
      onEnd(p) {
        db.checks[l] = p.ok;
        (db.checkSizes ??= {})[l] = p.q;
        save(true);
        const weak = p.wrong.map((s) => unitOf.get(s.err));
        showResult(
          `<div class="mid-card">${art("watch", "", 120)}<h2>${p.q}문제 가운데 ${p.ok}문제를 맞혔어요</h2><p>${weak.length ? "아래 수업을 한 번 더 들어 보세요" : "다음 단계로 올라갈 준비가 됐어요"}</p></div>${weak.length ? `<div class="list">${weak.map((u) => rowBtn("jump", "lesson/" + u.id, "", u.t, `<i lang="en">${u.a}</i>`)).join("")}</div>` : ""}`,
          weak.length ? btn("leave", "확인", "xl block") : `<div class="two">${btn("leave", "닫기", "gray xl")}${btn("jump", l < 6 ? school[l + 1] + " 수업 보기" : "모의고사 풀기", "xl grow", l < 6 ? "stage/" + (l + 1) : "exam/mock")}</div>`,
        );
      },
      onClose: render,
    });
  },
  review() {
    const list = allq.filter((q) => has("errors", q[4]));
    if (!list.length) return toast("다시 볼 문제가 없어요");
    quiz(shuffle(list).slice(0, 15).map((q) => unitStep(q, "수업 오답")), { onGrade: markErr, onAgain: markErr, onClose: render, doneText: "맞힌 문제는 목록에서 뺐어요" });
  },
  // 결과 화면에서 다른 페이지로 옮겨 간다
  jump(b, to) {
    closePlay(true);
    swap(to);
  },
  veil(b) {
    const list = $$(".lines .en"), hide = !list[0]?.classList.contains("veil");
    list.forEach((e) => e.classList.toggle("veil", hide));
    b.textContent = hide ? "영어 보기" : "영어 가리기";
  },
  sayMine(b) {
    const v = $("textarea", b.closest(".write")).value.trim();
    if (!v) return toast("먼저 영어 문장을 써 보세요");
    speakText(v, { uk: units[db.last]?.c === 3 });
  },
});

/* ---------- 현지 회화 ---------- */
const footChips = (on) => chips([["football", "현지 회화"], ["calls", "경기장 콜"], ["news", "축구 기사"], ["words/3", "축구 용어"]], on, "축구로 배우기");
function football() {
  const list = unitsFoot();
  view(
    `<div class="wrap narrow">${head("현지 회화", "훈련장부터 라커룸, 인터뷰까지 영국 발음으로 들어요")}${footChips("football")}
<button type="button" class="card rowcard" data-act="footTest">${art("watch", "", 56)}<span class="row-t"><b>축구 영어 레벨 테스트</b><small>${db.flevel != null ? `최근 10문제 가운데 ${db.flevel}문제를 맞혔어요` : "10문제로 나에게 맞는 수업을 찾아요"}</small></span>${chev}</button>
${tracks
      .map((name, t) => {
        const part = list.filter((u) => u.track === t);
        return `<section class="card pad0"><h2 class="pad">${name}<span class="count"><b>${countDone(part)}</b>/${part.length}</span></h2>${part.map((u) => row("lesson/" + u.id, "", u.t, `<i lang="en">${u.a}</i>`, `<span class="lv">${["입문", "입문", "초급", "초급", "중급", "중급", "상급"][u.l]}</span>${has("done", u.id) ? okMark : chev}`)).join("")}</section>`;
      })
      .join("")}
<section class="card pad0"><h2 class="pad">영국에서 살아 보기<span class="count"><b>${talks.filter((_, i) => db.best["t" + i]).length}</b>/${talks.length}</span></h2>${talks.map((k, i) => rowBtn("talk", i, "", k.t, k.mail ? "메일 쓰기" : josa(k.role, "과와") + " 이야기하기", db.best["t" + i] ? okMark : chev)).join("")}</section>
<section class="card pad0">${row("library", "library", "PDF 교재로 보기", `${list.length + talks.length}강 중 핵심 12강을 인쇄해서 써요`)}</section></div>`,
  );
}
Object.assign(act, {
  talk(b, id) {
    const i = +id;
    quiz(talkSteps(talkOf({ i }), Math.random), {
      onEnd(p) {
        db.best["t" + i] = 1;
        save(true);
        quizDone(p, { doneTitle: "대화 하나를 익혔어요", doneText: talks[i].t, ico: "talk", foot: talks[i + 1] ? `<div class="two">${btn("leave", "닫기", "gray xl")}${btn("talk", "다음 대화 하기", "xl grow", i + 1)}</div>` : undefined });
      },
      onClose: render,
    });
  },
  footTest() {
    quiz(footballPlacement.map(([q, y, x, z]) => ({ t: "pick", label: "축구 영어 레벨 테스트", q, ...mixOpts(y, [x, z], Math.random), optEn: !/[가-힣]/.test(y), area: "talk", skip: true })), {
      blind: true, marks: [], extra: false,
      onEnd(p) {
        const n = p.ok, [a, z, name] = n < 4 ? [0, 1, "입문"] : n < 8 ? [2, 3, "초급"] : [4, 6, "중급과 상급"];
        db.flevel = n;
        save(true);
        const pick = unitsFoot().filter((u) => u.l >= a && u.l <= z), first = pick.filter((u) => !has("done", u.id)).concat(pick).slice(0, 5);
        showResult(
          `<div class="mid-card">${art("watch", "", 120)}<h2>${name} 수업부터 시작해요</h2><p>10문제 가운데 ${n}문제를 맞혔어요</p></div><div class="list">${first.map((u) => rowBtn("jump", "lesson/" + u.id, "", u.t, `<i lang="en">${u.a}</i>`)).join("")}</div>`,
          `<div class="two">${btn("leave", "닫기", "gray xl")}${btn("jump", "첫 수업 듣기", "xl grow", "lesson/" + first[0].id)}</div>`,
        );
      },
      onClose: render,
    });
  },
});

/* ---------- 경기장 콜 ---------- */
function callsPage() {
  view(
    `<div class="wrap narrow">${head("경기장 콜", "영국 훈련장에서 외치는 말을 듣고 바로 움직여요")}${footChips("calls")}
<section class="card callcard"><div class="call-p">${pitchSVG(calls[1])}</div><h2>8초 안에 골라 보세요</h2><p>${db.best.calls ? `최고 기록은 10개 가운데 ${db.best.calls}개예요` : "콜을 듣고 어떻게 움직일지 고르면 돼요"}</p>${btn("callRun", "섞어서 10개 풀기", "xl block")}</section>
<section class="card pad0"><h2 class="pad">콜 ${calls.length}개<span class="count">영국 발음</span></h2>${calls.map((c, i) => `<div class="wr"><button type="button" class="wr-m" data-act="callOne" data-id="${i}"><b lang="en">${c.en}</b><span>${c.ko}</span></button>${sayBtn(c.en, { uk: true, s: 20 })}</div>`).join("")}</section></div>`,
  );
}
Object.assign(act, {
  callRun() {
    quiz(shuffle(calls).slice(0, 10).map((c) => ({ t: "call", c, ...mixOpts(c.y, c.x, Math.random), area: "talk" })), {
      extra: false,
      onEnd(p) {
        const best = db.best.calls || 0;
        db.best.calls = Math.max(best, p.ok);
        save(true);
        quizDone(p, { doneTitle: `콜 ${p.q}개 가운데 ${p.ok}개에 반응했어요`, doneText: p.ok > best ? "지금까지 가장 좋은 기록이에요" : "들릴 때마다 몸이 먼저 움직이게 해 봐요", ico: "whistle", foot: `<div class="two">${btn("leave", "닫기", "gray xl")}${btn("callRun", "한 번 더 풀기", "xl grow")}</div>` });
      },
      onClose: render,
    });
  },
  // 목록에서 고른 콜부터 앞뒤로 넘겨 가며 본다
  callOne: (b, id) => quiz(calls.map((c) => ({ t: "call", c, ...mixOpts(c.y, c.x, Math.random), area: "talk" })), { i: +id, browse: true, extra: false }),
});

/* ---------- 축구 기사 ---------- */
const NEWS_LV = ["모두", "초급", "중급", "상급"];
let newsLv = NEWS_LV[0];
const newsEasy = news.map((_, i) => i).sort((a, b) => NEWS_LV.indexOf(news[a].level) - NEWS_LV.indexOf(news[b].level) || a - b);
function newsList() {
  const done = (db.news || []).filter((i) => news[i]), pool = newsEasy.filter((i) => newsLv === NEWS_LV[0] || news[i].level === newsLv), left = pool.filter((i) => !done.includes(i));
  // 맨 위에는 읽던 기사를, 없으면 아직 안 읽은 가장 쉬운 기사를 크게 놓는다
  const top = left.includes(db.lastNews) ? db.lastNews : (left[0] ?? pool[0]);
  const card = (i, more = "") => {
    const a = news[i];
    return `<a class="card newscard${more && " top"}" href="#news/${i}"><img src="./assets/news/${a.art}.webp" width="1120" height="630" alt="" ${more ? "" : 'loading="lazy" '}decoding="async"><div>${more}<small>${a.cat} · ${a.level}${done.includes(i) ? okMark : ""}</small><b lang="en">${a.title}</b><p lang="en">${a.deck}</p></div></a>`;
  };
  view(
    `<div class="wrap">${head("축구 기사", "경기 결과부터 이적 소식까지 영어로 읽어요")}
<div class="news-h"><div class="seg" role="group" aria-label="난이도">${NEWS_LV.map((t) => `<button type="button" data-act="newsLv" data-id="${t}" aria-pressed="${t === newsLv}">${t}</button>`).join("")}</div><span class="count"><b>${done.length}</b>/${news.length}편 읽음</span></div>
${card(top, `<em>${top === db.lastNews && left.includes(top) ? "읽던 기사" : left.length ? "다음에 읽을 기사" : "다시 읽을 기사"}</em>`)}
<div class="newsgrid">${news.map((_, i) => (pool.includes(i) && i !== top ? card(i) : "")).join("")}</div>
<p class="fine">영국 축구 매체의 기사 형식을 살려 새로 쓴 연습용 기사예요. 구단과 선수 이름은 모두 지어냈어요.</p></div>`,
  );
}
act.newsLv = (b, id) => {
  newsLv = id;
  newsList();
  $(`[data-act=newsLv][data-id="${id}"]`)?.focus({ preventScroll: true });
};
function newsPage(i) {
  const a = news[i], done = (db.news || []).includes(i);
  db.lastNews = i;
  save();
  view(
    `<div class="wrap narrow article">${head(`<span lang="en">${a.title}</span>`, `${a.cat} · ${a.level}`, "news")}
<img class="art-img" src="./assets/news/${a.art}.webp" width="1120" height="630" alt=""><p class="deck" lang="en">${a.deck}</p>
<div class="tools">${sayBtn(a.paragraphs.map((p) => p[0]).join(" "), { uk: true, s: 20, label: "전체 듣기", cls: "pill" })}${btn("ko", "우리말 보기", "gray s")}${speedBar()}</div>
<section class="card lines read">${a.paragraphs.map(([e, k]) => `<div class="ln"><div><p lang="en" class="en">${e}</p><p class="ko" hidden>${k}</p></div>${sayBtn(e, { uk: true, s: 20 })}</div>`).join("")}</section>
<section class="card pad0"><h2 class="pad">기사에 나온 표현</h2>${a.key.map(([e, k]) => `<div class="wr"><div class="wr-m"><b lang="en">${e}</b><span>${k}</span></div>${sayBtn(e, { uk: true, s: 20 })}</div>`).join("")}</section>
<nav class="pager" aria-label="기사 이동">${i ? go("news/" + (i - 1), I("chevron-left", 20) + "이전 기사") : "<span></span>"}${i < news.length - 1 ? go("news/" + (i + 1), "다음 기사" + chev) : ""}</nav>
<div class="dock">${btn("newsQuiz", done ? "확인 문제 다시 풀기" : `확인 문제 ${a.quiz.length}개 풀기`, "xl block", i)}</div></div>`,
    "docked",
  );
}
act.newsQuiz = (b, id) => {
  const i = +id, a = news[i];
  quiz(newsSteps(i, Math.random).slice(1), {
    onEnd(p) {
      const good = !p.wrong.length || p.fixed;
      if (good && !(db.news || []).includes(i)) db.news = [...(db.news || []), i];
      save(true);
      quizDone(p, { doneTitle: good ? "기사 한 편을 다 읽었어요" : "기사를 다시 읽고 풀어 봐요", doneText: `<span lang="en">${a.title}</span>`, ico: "news", foot: good && news[i + 1] ? `<div class="two">${btn("leave", "닫기", "gray xl")}${btn("jump", "다음 기사 읽기", "xl grow", "news/" + (i + 1))}</div>` : btn("leave", "확인", "xl block") });
    },
    onClose: render,
  });
};

/* ---------- 단어장 ---------- */
let wb = { scope: "all", day: 0, topic: 0, group: "all", status: "all", q: "", page: 0 };
const PER = [5, 10, 30], perPage = () => (PER.includes(db.per) ? db.per : 10); // 한 번에 보는 단어 수
let cover = ""; // 가린 쪽. en 영어, ko 한글 뜻
const peeked = new Set(); // 가린 채로 눌러서 연 단어
const hides = (w) => (cover && !peeked.has(w.id) ? cover : "");
const wordHint = (w, hide = "") => (hide === "en" ? `${w.ko}, 가린 영어 보기` : hide === "ko" ? `${w.en}, 가린 뜻 보기` : `${w.en} 예문 보기`);
const STATUS = [["all", "모두"], ["new", "외울 것"], ["miss", "다시 볼 것"], ["saved", "저장"], ["known", "외운 것"]];
const wordRow = (w, hide = "") =>
  `<div class="wr${hide && " hide-" + hide}" data-word="${w.id}"><button type="button" class="wr-m" data-act="word" data-id="${w.id}" aria-label="${attr(wordHint(w, hide))}"><b lang="en">${pictures[w.en] && wb.scope === "5" && route.name === "words" ? `<i class="pic">${pictures[w.en]}</i>` : ""}${w.en}</b><span>${w.ko}</span></button>${has("known", w.id) ? okMark : ""}${sayBtn(w.spoken, { uk: w.c === 3, s: 20 })}${starBtn(w)}</div>`;
// 경기장 그림에 붙이는 이름표
const spotTag = (w, ko, cls, at, hide = hides(w)) => `<button type="button" class="spot ${cls}${hide && " hide-" + hide}" data-word="${w.id}" data-act="word" data-id="${w.id}"${at && ` style="${at}"`} aria-label="${attr(wordHint(w, hide))}"><b lang="en">${w.en}</b><span>${ko}</span></button>`;
const drawBoard = () => $("#board") && ($("#board").innerHTML = boardHTML(wb.topic, bandWords("3").filter((w) => w.day === wb.topic), spotTag));
const starBtn = (w) => `<button type="button" class="star" data-act="star" data-id="${w.id}" aria-pressed="${has("saved", w.id)}" aria-label="${w.en} 저장">${I("bookmark", 20)}</button>`;
const chosen = () => {
  const q = wb.q.trim().toLowerCase();
  return bandWords(wb.scope).filter(
    (w) => (!wb.day || w.day === wb.day) && (!wb.topic || w.day === wb.topic) && (wb.group === "all" || w.g === +wb.group) && (wb.status === "all" || (wb.status === "new" ? !has("known", w.id) : has(wb.status, w.id))) && (!q || [w.en, w.ko, ...w.also].join(" ").toLowerCase().includes(q)),
  );
};
function wordsPage() {
  const s = wb.scope, pool = bandWords(s), known = pool.filter((w) => has("known", w.id)).length, days = "0124".includes(s) ? Math.ceil(pool.length / 20) : 0;
  const inDay = (d) => pool.filter((w) => w.day === d), dayDone = (d) => inDay(d).filter((w) => has("known", w.id)).length;
  const groups = s === "3" || s === "5" ? [] : [...new Set(pool.map((w) => w.g))].filter((g) => g < 10).sort((a, b) => a - b);
  view(
    `<div class="wrap narrow">${head("단어장", scopes[s][1])}${chips(scopeOrder.map((k) => ["words/" + k, scopes[k][0]]), "words/" + s, "단어 묶음")}
${s === "3" ? chips([["words/3", "모든 주제"], ...topics.map((t, i) => ["words/3?topic=" + (i + 1), t[0]])], wb.topic ? "words/3?topic=" + wb.topic : "words/3", "축구 주제").replace('class="chips"', 'class="chips small"') : ""}
${s === "3" && boards[wb.topic] ? `<section class="card boardcard"><h2>${topics[wb.topic - 1][0]}</h2><div id="board"></div></section>` : ""}
<section class="card"><div class="card-h"><h2>${known ? `${num(known)}개를 외웠어요` : `단어 ${num(pool.length)}개가 있어요`}</h2><span class="count"><b>${num(known)}</b>/${num(pool.length)}</span></div>${track(known / pool.length, "", "외운 단어")}
${days ? `<label class="pickday"><span>학습일</span><select id="wbDay"><option value="0">전체 ${days}일</option>${Array.from({ length: days }, (_, i) => `<option value="${i + 1}"${wb.day === i + 1 ? " selected" : ""}>${i + 1}일차 · ${dayDone(i + 1)}/${inDay(i + 1).length}</option>`).join("")}</select>${I("chevron-down", 18)}</label>` : ""}
<div class="two">${btn("wordTest", "단어 시험 보기", "weak xl grow")}${btn("cards", "카드로 외우기", "xl grow")}</div></section>
<section class="card pad0 wb"><div class="find"><label class="search">${I("search", 20)}<input id="wbFind" type="search" placeholder="단어나 뜻 찾기" aria-label="단어나 뜻 찾기" value="${attr(wb.q)}"></label>${groups.length > 1 ? `<label class="mini-sel"><select id="wbGroup" aria-label="주제"><option value="all">주제 전체</option>${groups.map((g) => `<option value="${g}"${wb.group === String(g) ? " selected" : ""}>${sets[g]}</option>`).join("")}</select>${I("chevron-down", 16)}</label>` : ""}</div>
<div class="filters"><div class="seg" role="group" aria-label="단어 상태">${STATUS.map(([k, n]) => `<button type="button" data-act="wbStatus" data-id="${k}" aria-pressed="${wb.status === k}">${n}</button>`).join("")}</div></div>
<div class="wb-view"><div class="covers" role="group" aria-label="가리고 외우기">${[["en", "영어 가리기"], ["ko", "한글 뜻 가리기"]].map(([k, t]) => `<button type="button" data-act="cover" data-id="${k}" aria-pressed="${cover === k}">${I(cover === k ? "eye-off" : "eye", 18)}${t}</button>`).join("")}</div><div class="seg" role="group" aria-label="한 번에 볼 단어 수">${PER.map((n) => `<button type="button" data-act="wbPer" data-id="${n}" aria-pressed="${perPage() === n}">${n}개 보기</button>`).join("")}</div></div>
<div id="wbList"></div></section>
<details class="card about"><summary>${s === "3" ? "용어를 고른 기준과 참고 자료" : "단어를 고른 기준과 출처"}${I("chevron-down", 20)}</summary>${
      s === "3"
        ? `<p>국제 경기 규칙, 훈련 자료, 전술 분석, 경기 기사에 나오는 표현을 주제별로 골랐어요. 영국식 철자를 쓰고 예문은 상황에 맞춰 새로 썼어요. 팀마다 콜이 조금씩 다르니 새 팀에 가면 뜻을 먼저 맞춰 보세요.</p><p class="refs">${Object.values(footballSources).map(([n, url]) => `<a href="${url}" target="_blank" rel="noopener">${n}</a>`).join("")}</p>`
        : `<p><a href="${MOE}" target="_blank" rel="noopener">교육부 고시 제2022-33호 별책 14, 별표 3</a>의 대표 단어 3,000개를 담았어요. 초등 권장 800개, 중학교와 고등학교 공통 권장 1,200개, 나머지 1,000개는 고등 확장으로 묶었어요.</p><p>일차는 20개씩 나눈 학습 순서예요. 뜻은 대표 뜻이고, 예문은 새로 쓴 문장과 <a href="https://tatoeba.org/en/downloads" target="_blank" rel="noopener">Tatoeba CC0</a> 문장을 썼어요.</p>`
    }</details></div>`,
  );
  $("#wbList").addEventListener("change", (e) => {
    if (e.target.id !== "wbGo") return;
    wb.page = +e.target.value;
    turnPage();
  });
  $("#wbFind").addEventListener("input", (e) => {
    wb.q = e.target.value;
    wb.page = 0;
    drawWords();
  });
  $("#wbDay")?.addEventListener("change", (e) => {
    wb.day = +e.target.value;
    wb.page = 0;
    history.replaceState(null, "", "#words/" + s + (wb.day ? "?day=" + wb.day : ""));
    drawWords();
  });
  $("#wbGroup")?.addEventListener("change", (e) => {
    wb.group = e.target.value;
    wb.page = 0;
    drawWords();
  });
  peeked.clear();
  drawBoard();
  drawWords();
}
// 쪽을 넘기면 열어 둔 단어를 다시 가리고, 목록 머리가 화면 위로 넘어가 있으면 끌어내린다
function turnPage() {
  peeked.clear();
  drawBoard();
  drawWords();
  if ($("#wbList").getBoundingClientRect().top < 72) $("#wbList").scrollIntoView({ block: "start" });
}
function drawWords() {
  const per = perPage(), list = chosen(), pages = Math.ceil(list.length / per);
  wb.page = clampN(wb.page, 0, Math.max(0, pages - 1));
  $("#wbList").innerHTML =
    list.slice(wb.page * per, wb.page * per + per).map((w) => wordRow(w, hides(w))).join("") +
    (list.length ? "" : wb.q ? empty("cards", "찾는 단어가 없어요", "철자나 뜻을 바꿔 다시 찾아 보세요.") : empty("cards", { saved: "저장한 단어가 없어요", miss: "다시 볼 단어가 없어요", known: "아직 외운 단어가 없어요", new: "이 묶음을 모두 외웠어요" }[wb.status] || "단어가 없어요", { saved: "단어 옆 책갈피를 누르면 여기에 모여요.", miss: "카드나 시험에서 헷갈린 단어가 여기에 모여요.", known: "카드로 외우면 여기에 쌓여요.", new: "다른 묶음을 골라 이어 가 보세요." }[wb.status] || "")) +
    (pages > 1 ? `<div class="pages">${btn("wbPage", "이전", "gray s", -1, wb.page ? "" : "disabled")}<label class="mini-sel"><select id="wbGo" aria-label="쪽 고르기">${Array.from({ length: pages }, (_, i) => `<option value="${i}"${i === wb.page ? " selected" : ""}>${i + 1} / ${pages}</option>`).join("")}</select>${I("chevron-down", 16)}</label>${btn("wbPage", "다음", "gray s", 1, wb.page < pages - 1 ? "" : "disabled")}</div>` : "");
}
const sampleBox = (w) => {
  const form = spelled[w.en] || w.en;
  return `<div class="wc-x"><p lang="en">${w.sample.replace(new RegExp("\\b" + form.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![A-Za-z])", "i"), "<mark>$&</mark>")}</p>${w.kr ? `<p>${w.kr}</p>` : ""}${sayBtn(w.sample, { uk: w.c === 3, s: 18, label: "문장 듣기", cls: "pill" })}</div>`;
};
function wordSheet(w) {
  sheet(
    w.band === 3 ? topics[w.day - 1][0] : scopes[w.band][0] + (w.band < 3 ? ` ${w.day}일차` : ""),
    `<div class="wc"><div class="wc-h"><strong lang="en">${w.en}</strong>${sayBtn(w.spoken, { uk: w.c === 3, s: 22 })}</div><p class="wc-k">${w.ko}</p>${w.also.length ? `<p class="wc-a">관련 단어 <span lang="en">${w.also.join(", ")}</span></p>` : ""}${sampleBox(w)}${spelled[w.en] ? `<p class="fine">예문은 자주 쓰는 표기 <span lang="en">${spelled[w.en]}</span>에 맞췄어요.</p>` : ""}${w.source ? `<p class="fine">예문 Tatoeba CC0 #${w.source}</p>` : ""}</div><div class="two">${btn("star", I("bookmark", 20) + `<span>${has("saved", w.id) ? "저장했어요" : "저장하기"}</span>`, "gray xl grow", w.id, `aria-pressed="${has("saved", w.id)}"`)}${btn("knowWord", has("known", w.id) ? "다시 외울래요" : "외웠어요", "xl grow", w.id)}</div>`,
    {
      onClose() {
        if (route.name !== "words" || !$("#wbList")) return;
        drawWords();
        $(`[data-word="${w.id}"] .wr-m`)?.focus({ preventScroll: true }); // 목록을 다시 그린 뒤에도 누르던 단어로 돌아온다
      },
    },
  );
}
VIEW.card = (st) => {
  const w = st.w;
  return `<p class="pl-l">카드 ${st.i + 1}/${st.of}</p><div class="flip"><div class="wc-h"><strong lang="en">${w.en}</strong>${sayBtn(w.spoken, { uk: w.c === 3, s: 24 })}</div><button type="button" class="reveal" data-act="flip">눌러서 뜻 보기</button><div class="flip-b" hidden><p class="wc-k">${w.ko}</p>${sampleBox(w)}</div></div>`;
};
const wordPick = (w) => {
  const sameBand = words.filter((v) => v.band === w.band && v.id !== w.id).map((v) => ({ en: v.en, ko: v.ko }));
  return { t: "pick", label: "단어 시험", big: w.en, audio: w.spoken, uk: w.c === 3, ...mixOpts(w.ko, others({ en: w.en, ko: w.ko }, shuffle(sameBand).slice(0, 160), 3, Math.random).map((v) => v.ko), Math.random), area: "word", quick: true, wid: w.id };
};
Object.assign(act, {
  // 가린 단어는 먼저 보여 주고, 보이는 단어는 예문을 연다
  word(b, id) {
    const w = words[+id];
    if (!b.closest(".hide-en, .hide-ko")) return wordSheet(w);
    peeked.add(w.id);
    $$(`[data-word="${w.id}"]`).forEach((e) => {
      e.classList.remove("hide-en", "hide-ko");
      (e.matches("button") ? e : $(".wr-m", e)).setAttribute("aria-label", wordHint(w));
    });
  },
  cover(b, id) {
    cover = cover === id ? "" : id;
    peeked.clear();
    $$("[data-act=cover]").forEach((e) => {
      const on = e.dataset.id === cover;
      e.setAttribute("aria-pressed", on);
      $(".ico", e).outerHTML = I(on ? "eye-off" : "eye", 18);
    });
    drawBoard();
    drawWords();
  },
  // 보기 개수를 바꿔도 보던 첫 단어가 있는 쪽에 머문다
  wbPer(b, id) {
    wb.page = Math.floor((wb.page * perPage()) / +id);
    db.per = +id;
    save();
    $$("[data-act=wbPer]").forEach((e) => e.setAttribute("aria-pressed", e === b));
    drawWords();
  },
  star(b, id) {
    const n = +id, on = !has("saved", n);
    mark("saved", n, on);
    save();
    $$(`[data-act=star][data-id="${n}"]`).forEach((e) => {
      e.setAttribute("aria-pressed", on);
      const t = $("span", e);
      if (t) t.textContent = on ? "저장했어요" : "저장하기";
    });
    if (!sheetEl.open) toast(on ? "단어를 저장했어요" : "저장 목록에서 뺐어요");
  },
  knowWord(b, id) {
    const n = +id, on = !has("known", n);
    mark("known", n, on);
    if (on) mark("miss", n, false);
    save(true);
    sheetEl.close();
    toast(on ? "외운 단어에 담았어요" : "외울 단어로 옮겼어요");
  },
  wbStatus(b, id) {
    wb.status = id;
    wb.page = 0;
    $$("[data-act=wbStatus]").forEach((e) => e.setAttribute("aria-pressed", e === b));
    drawWords();
  },
  wbPage(b, id) {
    wb.page += +id;
    turnPage();
  },
  cards() {
    let list = chosen();
    const left = list.filter((w) => !has("known", w.id));
    list = (left.length ? left : list).slice(0, wb.day ? 20 : 10);
    if (!list.length) return toast("외울 단어를 먼저 골라 주세요");
    let good = 0;
    quiz(list.map((w, i) => ({ t: "card", w, i, of: list.length })), {
      extra: false, keep: true, note: "외운 단어를 저장했어요",
      onCard: () => good++,
      onEnd: (p) => quizDone(p, { doneTitle: good ? `단어 ${good}개를 외웠어요` : "카드를 모두 봤어요", doneText: good < list.length ? `나머지 ${list.length - good}개는 다시 볼 단어에 담았어요` : "내일 단어 시험으로 확인해 봐요", ico: "cards", foot: `<div class="two">${btn("leave", "닫기", "gray xl")}${btn("cards", "이어서 외우기", "xl grow")}</div>` }),
      onClose: render,
    });
  },
  flipIt: () => act.flip($(".reveal", playEl)),
  flip(b) {
    b.hidden = true;
    $(".flip-b", b.parentNode).hidden = false;
    $(".pl-foot", playEl).innerHTML = `<div class="two">${btn("cardNo", "다시 볼래요", "gray xl grow")}${btn("cardOk", "외웠어요", "xl grow")}</div>`;
  },
  cardOk: () => cardMark(true),
  cardNo: () => cardMark(false),
  wordTest() {
    const list = shuffle(chosen()).slice(0, 10);
    if (list.length < 1) return toast("시험 볼 단어를 먼저 골라 주세요");
    const set = (ok, st) => {
      mark("miss", st.wid, !ok);
      if (!ok) mark("known", st.wid, false);
    };
    quiz(list.map(wordPick), { onGrade: set, onClose: render, doneTitle: "단어 시험을 마쳤어요", ico: "cards" });
  },
  async wordReview() {
    const due = dueKeys(), ids = [...new Set(due.map((k) => k.split(".")[0]))].filter((l) => l !== "F" && STAGES[l]);
    try {
      await need(...ids);
    } catch {
      return toast("인터넷에 연결한 뒤 다시 눌러 주세요");
    }
    const list = due.map(lookup).filter((w) => w && !w.e).slice(0, 12);
    if (!list.length) return toast("오늘 복습할 단어가 없어요");
    quiz(list.map((w, i) => reviewStep(w, Math.random, i)), { onClose: render, doneTitle: "오늘 복습을 마쳤어요", ico: "cards" });
  },
});
function cardMark(ok) {
  const st = P?.steps[P.i];
  if (!st) return;
  mark("known", st.w.id, ok);
  mark("miss", st.w.id, !ok);
  if (ok) P.onCard?.();
  save(true);
  nextStep();
}
function reviewPage() {
  const due = dueKeys(), box = [0, 0, 0, 0, 0];
  Object.values(db.srs).forEach(([b]) => box[b]++);
  const all = Object.keys(db.srs).length;
  view(
    `<div class="wrap narrow">${head("단어 복습", "잊을 때쯤 다시 물어봐서 오래 남게 해요", "today")}
${
      all
        ? `<section class="card"><h2>${due.length ? `오늘 복습할 단어가 ${due.length}개 있어요` : "오늘 복습을 모두 마쳤어요"}</h2><p>${due.length ? "맞힐 때마다 다음에 만나는 날이 멀어져요" : "내일 훈련하면 복습할 단어가 다시 생겨요"}</p>${due.length ? btn("wordReview", `${Math.min(12, due.length)}개 복습하기`, "xl block") : go("words", "단어장 보기", "btn weak xl block")}</section>
<section class="card"><h2>복습 간격별 단어</h2><ul class="areas">${["1일", "3일", "7일", "14일", "30일"].map((n, i) => `<li><span>${n}</span><i style="--w:${box[i] / Math.max(1, ...box)}"></i><b>${box[i]}개</b></li>`).join("")}</ul></section>`
        : empty("cards", "첫 훈련을 마치면 복습이 시작돼요", "훈련에서 만난 단어를 1일, 3일, 7일 뒤에 다시 물어봐요.", go("today", "오늘 훈련 보기", "btn l"))
    }</div>`,
  );
}

/* ---------- 문법 ---------- */
// 단계 안에서는 적힌 차례대로 배운다. 진도는 db.best의 "g" + 단원 번호에 [맞힌 수, 문제 수]로 남는다
const gramSteps = gramLevels.map((_, l) => grammar.map((g, i) => i).filter((i) => grammar[i].l === l)), gramOrder = gramSteps.flat();
const gramDone = (i) => db.best["g" + i];
const gramNext = () => gramOrder.find((i) => !gramDone(i));
const starred = (s) => s.replace(/\*(.+?)\*/g, "<mark>$1</mark>"), plain = (s) => s.replace(/\*/g, "");
const hasKo = (s) => /[가-힣]/.test(s);
const young = () => ["K", "E1", "E2"].includes(db.me?.stage); // 초등부까지는 분야를 회화만 골라 둔 채로 시작한다
// 줄이 바뀔 때 ~만 앞줄에 남지 않게 한다
const tie = (s) => s.replace(/~( ?)(?=[가-힣])/g, (_, gap) => "~" + (gap ? "\u00a0" : "\u2060"));
// 영어 표현도 가운데에서 끊기지 않게 한다. 제목과 표처럼 짧은 글에만 쓴다
const whole = (s) => tie(s.replace(/([A-Za-z~]) (?=[A-Za-z~])/g, "$1\u00a0"));
function gramList() {
  const next = gramNext(), n = gramOrder.filter(gramDone).length, at = next === undefined ? 0 : grammar[next].l;
  view(
    `<div class="wrap narrow">${head("문법", `핵심을 읽고 예시문제를 풀어요. 기초부터 수능 어법까지 ${grammar.length}단원이에요`)}
<section class="card"><div class="card-h"><h2>${n === grammar.length ? "모든 단원을 마쳤어요" : n ? `${n}단원을 마쳤어요` : "첫 단원부터 시작해요"}</h2><span class="count"><b>${n}</b>/${grammar.length}단원</span></div>${track(n / grammar.length, "", "문법 진도")}${go("grammar/" + (next ?? gramOrder[0]), next === undefined ? "처음부터 다시 보기" : `${n ? "이어서" : "첫 단원"} 배우기 · ${grammar[next].t}`, "btn xl block")}</section>
${gramSteps
      .map((list, l) => {
        const [name, about] = gramLevels[l], k = list.filter(gramDone).length;
        return `<details class="wk gl${k === list.length ? " ok" : l === at ? " cur" : ""}"${l === at ? " open" : ""}><summary><span class="w-dot">${k === list.length ? I("check", 16) : l === at ? BALL : l + 1}</span><span class="row-t"><b>${name}</b><small>${about}</small></span><span class="count"><b>${k}</b>/${list.length}</span>${I("chevron-down", 20)}</summary>${list.map((i, j) => row("grammar/" + i, no(j + 1), grammar[i].t, hasKo(grammar[i].d) ? grammar[i].d : `<i lang="en">${grammar[i].d}</i>`, gramDone(i) ? okMark : i === next ? "<em>지금</em>" : chev, "les")).join("")}</details>`;
      })
      .join("")}
<section class="card pad0"><h2 class="pad">더 풀어 보기</h2>${rowBtn("bank", 5, "exam", "심화 문법 문제", `수능 어법 유형 ${poolFor(5).length}문제에서 10문제씩 나와요`)}${row("stage/4", "lesson", "문장으로 익히는 수업", "중학교 수업에서 같은 문법을 대화로 만나요")}</section></div>`,
  );
}
// 예시문제: 단원마다 네 분야, 분야마다 다섯 문제. 자료는 data/g0.js부터 g3.js까지 단계별로 나눠 두고 단원을 열 때 받는다
const GRAM_KINDS = { daily: ["현지회화", "거리, 가게, 학교에서 쓰는 말"], foot: ["축구회화", "훈련장과 경기장에서 쓰는 말"], exam: ["수능", "빈칸 채우기와 틀린 곳 찾기"], toeic: ["토익", "안내문과 업무 메일에 나오는 문장"] };
const GKS = Object.keys(GRAM_KINDS), GX = 5, gxNo = "①②③④";
const gxSrc = (i, at) => window.GRAM?.[grammar[i].l]?.[i]?.[GKS[Math.floor(at / GX)]][at % GX];
// 저장: gk 고른 분야, gx 단원마다 스무 칸. "-"는 아직, "0"은 맞힌 문제, 나머지는 고른 오답의 번호다
const gramKinds = () => {
  const k = GKS.filter((x) => Array.isArray(db.gk) && db.gk.includes(x));
  return k.length ? k : young() ? GKS.slice(0, 2) : GKS;
};
const gxLog = (i) => (/^[-0-4]{20}$/.test(db.gx?.[i]) ? db.gx[i] : "-".repeat(20));
const gxPart = (i, k, at = GKS.indexOf(k) * GX) => gxLog(i).slice(at, at + GX);
let gramAt = -1, gramPane = "idea", gramOn = GKS, gramTurn = 0; // 보는 단원, 좁은 화면에서 보는 쪽, 고른 분야, 다시 푼 횟수
const gramY = {}; // 좁은 화면에서 핵심과 예시문제를 오갈 때 보던 자리
const ideaBody = ([, d, ex, keep]) => `${tie(d).split("\n").map((t) => `<p>${t}</p>`).join("")}${keep ? `<ul class="byheart" aria-label="외울 말">${tie(keep).split(", ").map((w) => `<li>${w.replace(/^[^~가-힣]+/, (en) => `<b lang="en">${en.trim()}</b> `)}</li>`).join("")}</ul>` : ""}<div class="lines">${ex.map(([e, k]) => `<div class="ln"><div><p lang="en" class="en">${starred(e)}</p><p class="ko">${k}</p></div>${sayBtn(plain(e), { s: 20 })}</div>`).join("")}</div>`;

/* 예시문제 하나. q [문장, 해석, 정답, 오답, 해설, 핵심 번호], c 고른 보기의 번호. 아직 풀지 않았으면 "-"
   [ ]로 묶은 곳이 있으면 틀린 곳 찾기다. 이때 정답은 틀린 말이고 오답 칸에는 고친 말이 있다. 한글이 적혀 있으면 그 말을 뺀다 */
const isSpot = (q) => q[0].includes("[");
// 보기 [글, 번호]. 번호 0이 정답이다. 틀린 곳 찾기는 문장에 나온 차례대로 둔다
const gxOpts = (q, seed) => (isSpot(q) ? [...q[0].matchAll(/\[(.+?)\]/g)].map(([, t], n) => [t, t === q[2] ? 0 : n + 1]) : mixOpts(q[2], q[3], rng(seed)).opts.map((t) => [t, t === q[2] ? 0 : q[3].indexOf(t) + 1]));
const gxLook = (x, c) => (c === "-" ? "gx-b" : "gx-b " + (!x ? "right" : x === +c ? "wrong" : "dim"));
function gxText(q, c) {
  let n = 0;
  const fix = isSpot(q) && !hasKo(q[3][0]) ? ` <mark>${q[3][0]}</mark>` : "", part = (_, t) => (c === "-" ? `<span class="gx-s"><b>${gxNo[n++]}</b><u>${t}</u></span>` : t === q[2] ? `<s>${t}</s>${fix}` : t);
  return q[0].split("\n").map((l, w, all) => `<p>${all[1] ? `<b>${"AB"[w]}</b>` : ""}<span>${l.replace("____", c === "-" ? hole : `<mark>${q[2]}</mark>`).replace(/\[(.+?)\]/g, part)}</span></p>`).join("");
}
const gxSay = (q) => {
  const s = q[0].replace("____", q[2]).replace(/\[(.+?)\]/g, (_, t) => (t !== q[2] ? t : hasKo(q[3][0]) ? "" : q[3][0])).replace(/ +/g, " ").split("\n");
  return s[1] ? `A: ${s[0]}\nB: ${s[1]}` : s[0];
};
const gxWhy = (i, q, c, uk) => {
  const idea = grammar[i].c[q[5] - 1];
  return `<div class="gx-t${c === "0" ? " ok" : ""}"><p>${c === "0" ? I("circle-check", 20) + "맞아요" : I("rotate-ccw", 18) + "정답을 확인해요"}</p>${sayBtn(gxSay(q), { s: 20, uk })}</div><p class="gx-k">${q[1].replace("\n", "<br>")}</p><p>${tie(q[4])}</p><details class="gx-c idea"><summary><b>핵심 ${q[5]}</b><span>${whole(idea[0])}</span>${I("chevron-down", 18)}</summary>${ideaBody(idea)}</details>`;
};
function gxItem(i, at) {
  const q = gxSrc(i, at), c = gxLog(i)[at], n = (at % GX) + 1, spot = isSpot(q);
  return `<li class="gx${c === "-" ? "" : " done"}"><span class="gx-n">${n}</span><div>${spot ? `<p class="gx-m">틀린 곳 찾기</p>` : ""}<div class="gx-q" lang="en">${gxText(q, c)}</div><div class="gx-o" role="group" aria-label="${n}번 보기">${gxOpts(q, i * 1000 + at * 10 + gramTurn).map(([t, x], j) => `<button type="button" class="${gxLook(x, c)}" data-act="gramPick" data-id="${at}.${x}" lang="en"${c === "-" ? "" : ' aria-disabled="true"'}>${spot ? `<span>${gxNo[j]}</span>` : ""}${t}</button>`).join("")}</div><div class="gx-a" role="status">${c === "-" ? "" : gxWhy(i, q, c, at < 2 * GX)}</div></div></li>`;
}
// 분야마다 다섯 문제라 승부차기 점수판처럼 보여 준다
const gxKicks = (i, k) => {
  const s = gxPart(i, k);
  return `<span class="kicks" data-k="${k}" role="img" aria-label="5문제 가운데 ${s.replace(/-/g, "").length}문제를 풀어 ${s.split("0").length - 1}문제를 맞혔어요">${[...s].map((c) => (c === "-" ? "<i></i>" : `<i class="${c === "0" ? "in" : "out"}">${I(c === "0" ? "check" : "x", 12)}</i>`)).join("")}</span>`;
};
const gxCount = (i) => `<b>${gramOn.map((k) => gxPart(i, k)).join("").replace(/-/g, "").length}</b>/${gramOn.length * GX}문제`;
const gxFoot = (i) => {
  const s = gramOn.map((k) => gxPart(i, k)).join(""), n = s.replace(/-/g, "").length, bad = s.replace(/[-0]/g, "").length;
  return n ? `<p>${n < s.length ? `${s.length}문제 가운데 ${n}문제를 풀었어요` : bad ? `${n}문제 가운데 ${n - bad}문제를 맞혔어요` : `${n}문제를 모두 맞혔어요`}</p><div class="two">${bad ? btn("gramAgain", `틀린 ${bad}문제 다시 풀기`, "weak", "bad") : ""}${btn("gramAgain", "처음부터 다시 풀기", "gray", "all")}</div>` : "";
};
const gxWait = () => `<section class="card"><div class="gx-w">${track(0.5, "roll", "예시문제를 불러오는 중")}</div></section>`;
const gxList = (i) =>
  !gxSrc(i, 0) ? gxWait()
  : !gramOn.length ? `<section class="card gx-0"><p>보고 싶은 분야를 골라 주세요</p></section>`
  : gramOn.map((k) => `<section class="card gx-g"><div class="card-h"><div><h3>${GRAM_KINDS[k][0]}</h3><p>${GRAM_KINDS[k][1]}</p></div>${gxKicks(i, k)}</div><ol>${[...Array(GX).keys()].map((n) => gxItem(i, GKS.indexOf(k) * GX + n)).join("")}</ol></section>`).join("") + `<section class="card gx-f">${gxFoot(i)}</section>`;
function gxDraw() {
  $(".gx-l").innerHTML = gxList(gramAt);
  $(".gx-h .count").innerHTML = gxCount(gramAt);
  $$("[data-act=gramKind]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.id === "all" ? gramOn.length === GKS.length : gramOn.includes(b.dataset.id)));
}
function gxLoad(i) {
  const here = (f) => () => gramAt === i && route.name === "grammar" && $(".gx-l") && f();
  need("G" + grammar[i].l).then(here(gxDraw), here(() => ($(".gx-l").innerHTML = `<section class="card">${empty("watch", "예시문제를 불러오지 못했어요", "인터넷에 연결한 뒤 다시 눌러 주세요.", btn("gramLoad", "다시 불러오기", "l"))}</section>`)));
}
// 넓은 화면은 핵심과 예시문제를 나란히 두고, 좁은 화면은 위쪽 버튼으로 오간다
function gramPage(i) {
  const g = grammar[i], list = gramSteps[g.l], at = gramOrder.indexOf(i), prev = gramOrder[at - 1], next = gramOrder[at + 1], [top, ...rows] = g.f, more = g.m.map((id) => units[id]);
  const cell = (t) => (hasKo(t) ? `<td>${whole(t)}</td>` : `<td lang="en">${t}</td>`), seen = gramAt === i && $(".gx-l")?.scrollTop;
  if (gramAt !== i) (gramAt = i), (gramPane = "idea"), (gramY.idea = gramY.try = 0);
  gramOn = gramKinds();
  const kind = (id, name, on) => `<button type="button" class="gkind" data-act="gramKind" data-id="${id}" aria-pressed="${on}"><span class="tick">${I("check", 12)}</span>${name}</button>`;
  view(
    `<div class="wrap narrow lesson gram" data-pane="${gramPane}">${head(g.t, `${gramLevels[g.l][0]} · ${list.length}단원 중 ${list.indexOf(i) + 1}단원 · 핵심 ${g.c.length}가지`, "grammar")}
<div class="gram-tab"><div class="seg fill" role="group" aria-label="볼 내용">${[["idea", "핵심 개념"], ["try", "예시문제"]].map(([id, t]) => `<button type="button" data-act="gramPane" data-id="${id}" aria-pressed="${gramPane === id}">${t}</button>`).join("")}</div></div>
<div class="ideas">${g.c.map((c, n) => `<section class="card idea"><h2><span class="d-n">${n + 1}</span>${whole(c[0])}</h2>${ideaBody(c)}</section>`).join("")}
<section class="card"><h2>한눈에 정리하기</h2><div class="gt"><table><thead><tr>${top.map((t) => `<th scope="col">${t}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map(cell).join("")}</tr>`).join("")}</tbody></table></div></section>
<section class="card slip"><h2>이렇게 틀리기 쉬워요</h2><p class="no-x" lang="en">${I("x", 20)}<span>${g.x[0]}</span></p><p class="yes-x" lang="en">${I("check", 20)}<span>${g.x[1]}</span></p><p>${tie(g.x[2])}</p></section>
${more.length ? `<section class="card pad0"><h2 class="pad">대화로 더 만나기</h2>${more.map((u) => row("lesson/" + u.id, "", u.t, `<i lang="en">${u.a}</i>`, has("done", u.id) ? okMark : chev)).join("")}</section>` : ""}
${btn("gramPane", "예시문제 풀어 보기", "weak xl block to-try", "try")}
<nav class="pager" aria-label="단원 이동">${prev === undefined ? "<span></span>" : go("grammar/" + prev, I("chevron-left", 20) + "이전 단원")}${next === undefined ? "" : go("grammar/" + next, "다음 단원" + chev)}</nav></div>
<div class="gside"><section class="card gx-h"><div class="card-h"><h2>예시문제</h2><span class="count">${gxCount(i)}</span></div><div class="gkinds" role="group" aria-label="예시문제 분야">${kind("all", "전체", gramOn.length === GKS.length)}${GKS.map((k) => kind(k, GRAM_KINDS[k][0], gramOn.includes(k))).join("")}</div></section>
<div class="gx-l">${gxList(i)}</div>
<div class="dock">${btn("gramQuiz", gramDone(i) ? "확인 문제 다시 풀기" : `확인 문제 ${gramSet(i).length}개 풀기`, "xl block", i)}</div></div></div>`,
    "docked",
  );
  if (seen) $(".gx-l").scrollTop = seen;
  if (!gxSrc(i, 0)) gxLoad(i);
}
Object.assign(act, {
  gramKind(b, id) {
    gramOn = id === "all" ? (gramOn.length === GKS.length ? [] : GKS) : GKS.filter((k) => (k === id) !== gramOn.includes(k));
    if (gramOn.length) (db.gk = [...gramOn]), save();
    gxDraw();
    $(".gx-l").scrollTop = 0;
  },
  gramPane(b, id) {
    const box = b.closest(".gram"), top = $(".hd", box).getBoundingClientRect().bottom + scrollY - $("#header").offsetHeight;
    gramY[gramPane] = scrollY;
    gramPane = box.dataset.pane = id;
    $$(".gram-tab button", box).forEach((x) => x.setAttribute("aria-pressed", x.dataset.id === id));
    scrollTo(0, gramY[id] > top ? gramY[id] : Math.min(scrollY, top)); // 보던 자리가 있으면 거기로, 없으면 맨 위로
  },
  gramPick(b, id) {
    if (b.getAttribute("aria-disabled")) return;
    const i = gramAt, [at, x] = id.split(".").map(Number), box = b.closest(".gx"), q = gxSrc(i, at), c = String(x), s = gxLog(i);
    logAnswer(!x, "sentence");
    db.gx = { ...db.gx, [i]: s.slice(0, at) + c + s.slice(at + 1) };
    save(true);
    // 고른 단추에 초점이 남도록 새로 그리지 않고 바뀐 곳만 고친다
    box.classList.add("done");
    $(".gx-q", box).innerHTML = gxText(q, c);
    $(".gx-a", box).innerHTML = gxWhy(i, q, c, at < 2 * GX);
    $$(".gx-b", box).forEach((o) => {
      o.className = gxLook(+o.dataset.id.split(".")[1], c);
      o.setAttribute("aria-disabled", "true");
    });
    $(`.kicks[data-k=${GKS[Math.floor(at / GX)]}]`).outerHTML = gxKicks(i, GKS[Math.floor(at / GX)]);
    $(".gx-h .count").innerHTML = gxCount(i);
    $(".gx-f").innerHTML = gxFoot(i);
    box.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  },
  // 고른 분야에서 틀린 문제만 또는 전부 지우고 다시 푼다
  gramAgain(b, id) {
    const s = [...gxLog(gramAt)].map((c, at) => (gramOn.includes(GKS[Math.floor(at / GX)]) && (id === "all" || c !== "0") ? "-" : c)).join("");
    db.gx = { ...db.gx, [gramAt]: s };
    if (!/\d/.test(s)) delete db.gx[gramAt];
    gramTurn++;
    save();
    gxDraw();
    const first = $(".gx:not(.done)");
    first?.scrollIntoView({ block: "start" });
    $(".gx-b", first || undefined)?.focus({ preventScroll: true });
  },
  gramLoad() {
    $(".gx-l").innerHTML = gxWait();
    gxLoad(gramAt);
  },
});
// 단원 문제: 빈칸 채우기, 맞는 문장 고르기, 문장 만들기 차례로 푼다
const gramSet = (i, r = Math.random) => {
  const g = grammar[i], [right, a, b, why] = g.p;
  return [
    ...shuffle(g.q, r).map(([s, k, y, x, z, w]) => ({ t: "pick", label: "빈칸 채우기", q: s.replace("____", hole), en: true, sub: k, ...mixOpts(y, [x, z], r), optEn: true, why: tie(w), fill: true, area: "sentence" })),
    { t: "pick", label: "맞는 문장 고르기", q: "바르게 쓴 문장은 무엇일까요?", ...mixOpts(right, [a, b], r), optEn: true, why: tie(why), sayRight: true, area: "sentence" },
    ...g.s.map(([s, k, alt]) => qOrder(s, k, r, false, { alt })),
  ];
};
act.gramQuiz = (b, id) => {
  const i = +id, g = grammar[i], next = gramOrder[gramOrder.indexOf(i) + 1];
  quiz(gramSet(i), {
    onEnd(p) {
      const good = !p.wrong.length || p.fixed, was = gramDone(i);
      if (good && !(was?.[0] >= p.ok)) db.best["g" + i] = [p.ok, p.q];
      save(true);
      quizDone(p, {
        ico: good ? "medal" : "lesson",
        doneTitle: good ? "단원을 마쳤어요" : "거의 다 왔어요",
        doneText: good ? `${g.t}<br>${p.q}문제 가운데 ${p.ok}문제를 한 번에 맞혔어요` : "개념을 다시 읽고 풀면 금방 풀려요",
        foot: `<div class="two">${btn("leave", good && next !== undefined ? "닫기" : "개념 다시 보기", "gray xl")}${good && next !== undefined ? btn("jump", "다음 단원 배우기", "xl grow", "grammar/" + next) : btn("gramQuiz", "다시 풀기", "xl grow", i)}</div>`,
      });
    },
    onClose: render,
  });
};

/* ---------- 시험 ---------- */
let downloading = false;
const examNote = `<p class="fine">수능과 토익 유형에 맞춰 새로 만든 연습 문제예요. 실제 기출문제나 등급 예측 자료가 아니에요. 듣기는 컴퓨터가 읽어 주는 소리예요.</p>`;
const longReads = units.filter((u) => u.size);
// 시험 탭의 다섯 갈래. d는 첫 화면에 적는 설명이고, 하던 것이 있으면 그것을 알려 준다
const EXAMS = {
  random: { t: "랜덤문제", ico: "ball", page: mixPage, d: () => (mixLive() ? `${mixLive().n}문제 가운데 ${mixLive().i + 1}번째부터 이어 풀어요` : mixToday()[0] ? `오늘 ${mixToday()[0]}문제를 풀었어요` : "매일 바뀌는 문제를 골라 풀어요") },
  mock: { t: "수능 모의고사", ico: "mock", page: mockPage, d: () => (db.attempt ? `${bankLabel(db.attempt.id)} ${db.attempt.i + 1}번부터 이어 풀어요` : "45문제를 70분 동안 풀어요") },
  sets: { t: "단계별 실전", ico: "medal", page: levelsPage, d: () => "초등부터 토익까지 100세트예요" },
  type: { t: "유형별 풀기", ico: "exam", page: typePage, d: () => (db.retry.length ? `다시 풀 문제가 ${db.retry.length}개 있어요` : "듣기, 문법, 독해를 골라 풀어요") },
  long: { t: "긴 글 읽기", ico: "library", page: longPage, d: () => (countDone(longReads) ? `${longReads.length}편 가운데 ${countDone(longReads)}편을 읽었어요` : `긴 지문 ${longReads.length}편을 읽고 풀어요`) },
};
const examHead = (k, d) => head(EXAMS[k].t, d, "exam");
function examPage() {
  view(
    `<div class="wrap">${head("시험", "풀고 싶은 방식을 골라요")}<nav class="exams" aria-label="시험 종류">${Object.entries(EXAMS)
      .map(([k, x]) => go("exam/" + k, `${art(x.ico, "", 112)}<span class="row-t"><b>${x.t}</b><small>${x.d()}</small></span>${chev}`, "card exam-c"))
      .join("")}</nav>${examNote}</div>`,
  );
}
const audioCard = () => `<section class="card"><h2>듣기를 미리 저장해요</h2><p>원정 가는 길에 데이터 없이 들을 수 있어요. 약 6MB예요.</p>${btn("offlineAudio", downloading ? "저장하고 있어요" : "듣기 음성 저장하기", "weak l block", "", downloading ? "disabled" : "")}</section>`;
function mockPage() {
  const a = db.attempt, score = (i) => (db.results?.[i] !== undefined ? `최근 45문제 가운데 ${db.results[i]}문제를 맞혔어요` : bankTopics[i]);
  view(
    `<div class="wrap narrow">${examHead("mock", "실제 시험처럼 45문제를 70분 동안 풀어요")}
${a ? `<button type="button" class="card rowcard hot" data-act="mock" data-id="${a.id}">${art("watch", "", 56)}<span class="row-t"><small>풀던 문제 · ${a.i + 1}번</small><b>${bankLabel(a.id)} 이어 풀기</b></span>${chev}</button>` : ""}
<section class="card pad0"><h2 class="pad">회차 고르기<span class="count">45문제 · 70분</span></h2>${[1, 2, 3].map((i) => rowBtn("mock", i, "mock", `모의고사 ${i}회`, score(i))).join("")}</section>
<section class="card pad0"><h2 class="pad">시간이 없는 날</h2>${rowBtn("bank", 0, "watch", "미니 모의고사", db.mock ? `최근 12문제 가운데 ${db.mock.a + db.mock.b}문제를 맞혔어요` : "12문제로 짧게 풀어요")}</section>
${audioCard()}${examNote}</div>`,
  );
}
function levelsPage() {
  const mine = db.me?.stage, solved = (L) => Object.keys(db.best).filter((k) => k.startsWith(`x.${L}.`)).length;
  const set = (L, ico, d) => row("sets/" + L, ico, SETS[L], `${d} · ${solved(L) ? `20세트 가운데 ${solved(L)}세트` : "20세트"}`, (mine === L ? "<em>내 단계</em>" : "") + chev);
  view(
    `<div class="wrap narrow">${examHead("sets", "내 단계에 맞는 세트를 한 번에 하나씩 풀어요")}
<section class="card pad0"><h2 class="pad">학교 영어</h2>${set("E1", "lesson", "그림일기 같은 짧은 글")}${set("E2", "news", "짧은 글과 대화")}${set("M", "exam", "내신과 수능 기초")}${set("H", "mock", "수능 유형")}</section>
<section class="card pad0"><h2 class="pad">토익</h2>${set("U", "watch", "파트 2부터 7까지")}</section>${examNote}</div>`,
  );
}
function typePage() {
  const drill = (id, ico, d) => rowBtn("bank", id, ico, bankLabel(id), `${d} · ${poolFor(id).length}문제`);
  view(
    `<div class="wrap narrow">${examHead("type", "약한 유형만 골라 10문제씩 풀어요")}
${db.retry.length ? `<button type="button" class="card rowcard hot" data-act="retry">${art("medal", "", 56)}<span class="row-t"><small>시험 오답</small><b>다시 풀 문제 ${db.retry.length}개</b></span>${chev}</button>` : ""}
<section class="card pad0"><h2 class="pad">유형 고르기</h2>${drill(4, "listen", "대화와 안내 듣기")}${drill(7, "exam", "목적, 요지, 빈칸, 순서")}${drill(5, "lesson", "수능 어법")}${drill(6, "library", "긴 글 하나에 여러 문제")}</section>
${audioCard()}${examNote}</div>`,
  );
}
function longPage() {
  const n = countDone(longReads);
  view(
    `<div class="wrap narrow">${examHead("long", "긴 지문을 읽고 4문제씩 풀어요")}
<section class="card"><div class="card-h"><h2>${n ? `${n}편을 읽었어요` : `지문 ${longReads.length}편이 있어요`}</h2><span class="count"><b>${n}</b>/${longReads.length}편</span></div>${track(n / longReads.length, "", "읽은 지문")}</section>
<section class="card pad0"><h2 class="pad">지문 고르기</h2>${longReads.map((u, i) => row("lesson/" + u.id, no(i + 1), u.t.replace("장문 · ", ""), `${u.size}단어 · 4문제`, has("done", u.id) ? okMark : chev)).join("")}</section>${examNote}</div>`,
  );
}
const bankStep = (i, r = Math.random) => {
  const q = exam[i];
  return { t: "pass", x: { p: q.passage, k: "" }, listen: q.listen, q: q.q, label: q.type, ...mixOpts(q.y, q.opts, r), optEn: !/[가-힣]/.test(q.y), why: q.why, area: "exam", last: true, bank: i };
};
const markBank = (ok, st) => mark("retry", st.bank, !ok);
Object.assign(act, {
  bank(b, id) {
    const n = +id, ids = poolFor(n), long = n >= 10;
    const list = n === 0 || long ? ids : shuffle(ids).slice(0, 10);
    quiz(list.map((i) => bankStep(i)), {
      extra: false, onGrade: markBank,
      onEnd(p) {
        const u = units[n];
        if (n === 0) {
          const bad = new Set(p.wrong.map((s) => s.bank)), right = list.filter((i) => !bad.has(i)), a = right.filter((i) => exam[i].listen).length;
          db.mock = { a, b: right.length - a };
        }
        if (long && !p.wrong.length) mark("done", u.id, true);
        save(true);
        quizDone(p, { doneTitle: p.ok === p.q ? "모두 맞혔어요" : `${p.q}문제 가운데 ${p.ok}문제를 맞혔어요`, doneText: p.wrong.length ? "틀린 문제는 시험 오답에 담아 뒀어요" : bankLabel(n), ico: long ? "news" : "exam", foot: long ? undefined : `<div class="two">${btn("leave", "닫기", "gray xl")}${btn("bank", "이어서 풀기", "xl grow", n)}</div>` });
      },
      onClose: render,
    });
  },
  retry() {
    if (!db.retry.length) return toast("다시 풀 문제가 없어요");
    quiz(shuffle(db.retry).slice(0, 15).map((i) => bankStep(i)), { extra: false, onGrade: markBank, onClose: render, doneText: "맞힌 문제는 목록에서 뺐어요", ico: "exam" });
  },
  async offlineAudio(b) {
    if (downloading) return;
    if (!window.caches || !navigator.serviceWorker?.controller) return toast("저장할 준비를 하고 있어요. 새로고침한 뒤 다시 눌러 주세요");
    downloading = true;
    const say = (t, off = true) => {
      const e = $("[data-act=offlineAudio]");
      if (e) (e.textContent = t), (e.disabled = off);
    };
    let n = 0;
    try {
      const cache = await caches.open("goal-to-goal-listening-v1"), queue = [...recordings.values()], total = queue.length;
      const next = async () => {
        while (queue.length) {
          const f = queue.shift();
          if (!(await cache.match(f))) await cache.add(f);
          say(`${total}개 중 ${++n}개를 저장했어요`);
        }
      };
      say("저장하고 있어요");
      const done = await Promise.allSettled([next(), next(), next()]);
      if (done.some((r) => r.status === "rejected")) throw 0;
      say("모두 저장했어요");
      toast("이제 데이터 없이도 들을 수 있어요");
    } catch {
      say("이어서 저장하기", false);
      toast("인터넷 연결과 저장 공간을 확인한 뒤 다시 눌러 주세요");
    }
    downloading = false;
  },
});

/* ---------- 랜덤문제 ---------- */
// 분야: [이름, 그림, 설명, 받아야 하는 단계 자료]
const MIX = {
  foot: ["축구회화", "whistle", "훈련장과 경기장에서 쓰는 말"],
  daily: ["일상회화", "talk", "약속, 길 묻기, 가게에서 쓰는 말"],
  exam: ["수능독해", "exam", "짧은 지문부터 긴 글까지", "H"],
  toeic: ["토익독해", "mock", "빈칸 채우기, 이메일과 안내문", "U"],
};
const MIX_KINDS = Object.keys(MIX), MIX_MAX = 50, MIX_SIZES = [5, 10, 20, 30];
// 대화를 읽어야 답할 수 있는 수업 문제. 문제 앞에 그 대화를 보여 준다
const TALK_FIRST = new Set([22, 24, 29, 31, 32, 222, 224, 225, 231, 235, 236, 237, 238, 239, 241, 243, 244, 245, 247, 11, 12, 45, 46, 50, 52, 54, 55, 56]);
const TALKS_FOOT = [1, 5, 6, 8, 9, 11]; // 현지 대화 가운데 축구 이야기. 나머지는 일상회화로 낸다
const mixMade = {};
// 분야마다 문제 만드는 함수를 모은다. 함수 하나가 문제 하나다
const mixPool = (k) => (mixMade[k] ??= { foot: footPool, daily: dailyPool, exam: examPool, toeic: toeicPool }[k]());
const linesOf = (u) => [[u.a, u.ak], [u.b, u.bk], ...(u.more || [])];
// 대사 한 줄의 뜻을 묻는다. 뜻이 겹치지 않고 길이가 비슷한 다른 대사의 뜻을 오답으로 쓴다
const meanStep = (lines, all, uk) => (r) => {
  const ok = lines.filter(([e]) => !e.includes("__")), [e, k] = ok[Math.floor(r() * ok.length)], far = (x) => Math.abs(x.length - k.length) > 5;
  const wrong = shuffle(all.filter((x) => !sameKo(x, k)), r).sort((a, b) => far(a) - far(b)).slice(0, 2);
  return { t: "pick", label: "뜻 고르기", quote: e, q: "무슨 뜻일까요?", ...mixOpts(k, wrong, r), uk, quick: true, area: "talk" };
};
function talkPool(list, talkIds) {
  const uk = list[0].c === 3, chat = talkIds.map((i) => talks[i]), all = [...new Set([...list.flatMap(linesOf), ...chat.flatMap((t) => t.lines)].map((l) => l[1]))];
  return [
    ...list.flatMap((u) => {
      const [first, second] = questions(u), L = linesOf(u), say = (n) => L.map((l, i) => `${"AB"[i % 2]}: ${l[n]}`).join("\n");
      return [
        (r) => ({ ...unitStep(first, TALK_FIRST.has(u.id) ? "대화 읽기" : "", r), area: "talk", ...(TALK_FIRST.has(u.id) && { t: "pass", x: { p: say(0), k: say(1) }, last: true }) }),
        u.q2 ? (r) => { const st = unitStep(second, "대화 잇기", r); return { ...st, q: st.q.replace("다음에 이어진 말의 뜻은?", "이어질 말로 가장 알맞은 것은?"), area: "talk" }; } : meanStep(L, all, uk),
      ];
    }),
    ...chat.flatMap((t) => [(r) => ({ t: "pick", label: "상황에 맞는 말", q: t.q, ...mixOpts(t.y, t.x, r), optEn: !/[가-힣]/.test(t.y), why: t.n, area: "talk", uk: true, sayRight: true }), meanStep(t.lines, all, true)]),
  ];
}
const footPool = () => [
  ...talkPool(unitsFoot(), TALKS_FOOT),
  ...calls.flatMap((c) => [
    (r) => ({ t: "pick", label: "콜 외치기", q: `‘${c.ko}’<br>영어로 어떻게 외칠까요?`, sub: c.s, ...mixOpts(c.en, shuffle(calls.filter((x) => x !== c), r).slice(0, 2).map((x) => x.en), r), optEn: true, why: c.why, area: "talk", uk: true, sayRight: true }),
    (r) => ({ t: "pick", label: "콜 알아듣기", quote: c.en, q: "이 콜을 들으면 어떻게 움직일까요?", sub: c.s, ...mixOpts(c.y, c.x, r), why: c.why, area: "talk", uk: true }),
  ]),
  ...footballPlacement.map(([q, y, x, z]) => (r) => ({ t: "pick", label: "", q, ...mixOpts(y, [x, z], r), optEn: !/[가-힣]/.test(y), quick: true, area: "talk" })),
];
const dailyPool = () => talkPool(units.filter((u) => u.c === 1), talks.map((_, i) => i).filter((i) => !TALKS_FOOT.includes(i)));
const examPool = () => [...poolFor(7), ...poolFor(6)].map((i) => (r) => bankStep(i, r)).concat(setsOf("H").filter((x) => x.kind === "read").map((x) => (r) => xSteps(x, r)[0]));
const toeicPool = () => setsOf("U").filter((x) => ["p5", "p6", "p7"].includes(x.kind)).flatMap((x) => x.items.map((_, i) => (r) => ({ ...xSteps(x, r)[i], label: PART[x.kind].replace("토익 ", ""), last: true })));

// 저장: k 고른 분야, n 문제 수, p 분야마다 다음에 낼 차례, d와 r 오늘 푼 수와 맞힌 수, s 풀던 문제
const mixKept = () => {
  const m = db.mix || {}, k = MIX_KINDS.filter((x) => Array.isArray(m.k) && m.k.includes(x));
  return { k: k.length ? k : young() ? ["foot", "daily"] : MIX_KINDS, n: Number.isInteger(m.n) ? clampN(m.n, 1, MIX_MAX) : 10 };
};
const mixToday = () => (db.mix?.d === dayNo() && Array.isArray(db.mix.r) ? db.mix.r : [0, 0]);
const mixLive = () => {
  const s = db.mix?.s;
  return s && s.d === dayNo() && Array.isArray(s.w) && s.i > 0 && s.i < s.n && Array.isArray(s.k) && s.k.length && s.k.every((k) => MIX[k] && s.at?.[k] >= 0) ? s : null;
};
// 분야마다 끝없이 이어지는 차례가 있다. 날마다 12칸씩 앞으로 가고, 그보다 많이 풀었으면 푼 다음 자리에서 이어 간다
// 한 바퀴를 다 돌면 차례를 새로 섞되 처음에 나눠 둔 세 묶음 안에서만 섞는다. 그래서 푼 문제는 적어도 두 묶음이 지나야 다시 나온다
const mixAt = (k) => Math.max(db.mix?.p?.[k] || 0, dayNo() * 12);
function mixDraw(k, from, n) {
  const size = mixPool(k).length, out = [], id = MIX_KINDS.indexOf(k), all = shuffle([...Array(size).keys()], rng(id)), cut = Math.ceil(size / 3);
  const turn = (c, r = rng(c * 10 + id)) => [0, 1, 2].flatMap((b) => shuffle(all.slice(b * cut, (b + 1) * cut), r));
  let i = from, c = Math.floor(i / size), ids = turn(c);
  for (; out.length < Math.min(n, size); i++) {
    if (Math.floor(i / size) !== c) ids = turn(++c);
    if (!out.includes(ids[i % size])) out.push(ids[i % size]); // 많이 풀 때도 한 번에 같은 문제를 두 번 내지 않는다
  }
  return [out, i];
}
// 저장한 s로 같은 문제를 같은 차례로 다시 만든다
function mixSteps(s) {
  const r = rng(s.seed), next = {}, bunch = new Map();
  shuffle(s.k, r).forEach((k, j) => {
    const [ids, end] = mixDraw(k, s.at[k], Math.floor(s.n / s.k.length) + (j < s.n % s.k.length));
    next[k] = end;
    ids.forEach((id) => {
      const st = mixPool(k)[id](rng(s.seed + id * 4 + MIX_KINDS.indexOf(k))), key = st.t === "pass" ? st.x.p : st;
      st.mix = k;
      st.label = [MIX[k][0], st.label.replace(/^(독해|장문) · /, "")].filter(Boolean).join(" · ");
      bunch.set(key, [...(bunch.get(key) || []), st]); // 지문이 같은 문제는 붙여 낸다
    });
  });
  return { next, steps: shuffle([...bunch.values()], r).flatMap((a) => a.sort((x, y) => (x.n ?? x.bank ?? 0) - (y.n ?? y.bank ?? 0))) };
}
let mixKinds = [];
function mixPage() {
  const s = mixLive(), t = new Date(), [q, ok] = mixToday(), m = mixKept();
  mixKinds = m.k;
  const kind = (id, ico, name, d) => `<button type="button" class="row" data-act="mixKind" data-id="${id}" aria-pressed="false"><span class="row-i">${art(ico, "", 40)}</span><span class="row-t"><b>${name}</b><small>${d}</small></span><span class="tick">${I("check", 16)}</span></button>`;
  view(
    `<div class="wrap narrow mixer">${examHead("random", `${t.getMonth() + 1}월 ${t.getDate()}일 · ${q ? `오늘 ${q}문제 가운데 ${ok}문제를 맞혔어요` : "날마다 새로운 문제가 나와요"}`)}
${s ? `<button type="button" class="card rowcard hot" data-act="mixGo" data-id="live">${art("ball", "", 56)}<span class="row-t"><small>풀던 문제 · ${s.n}문제 가운데 ${s.i + 1}번째</small><b>멈춘 곳부터 이어 풀기</b></span>${chev}</button>` : ""}
<section class="card pad0"><h2 class="pad">어떤 문제를 풀까요?</h2><p class="pad fine">여러 개를 고르면 섞여서 나와요</p><div class="kinds" role="group" aria-label="문제 분야">${kind("all", "all", "전체", "네 가지를 골고루 섞어요")}${MIX_KINDS.map((k) => kind(k, MIX[k][1], MIX[k][0], MIX[k][2])).join("")}</div></section>
<div class="side"><section class="card"><h2>몇 문제를 풀까요?</h2><div class="howmany">${btn("mixMore", I("minus", 20), "gray", -1, 'aria-label="한 문제 줄이기"')}<label><input id="mixN" type="text" inputmode="numeric" autocomplete="off" maxlength="2" value="${m.n}" aria-label="문제 수. 1부터 ${MIX_MAX}까지"><span>문제</span></label>${btn("mixMore", I("plus", 20), "gray", 1, 'aria-label="한 문제 늘리기"')}</div>
<div class="seg fill" role="group" aria-label="자주 고르는 문제 수">${MIX_SIZES.map((n) => `<button type="button" data-act="mixSize" data-id="${n}">${n}</button>`).join("")}</div><p class="fine">숫자를 눌러 ${MIX_MAX}문제까지 직접 적을 수 있어요</p></section>
<div class="dock">${btn("mixGo", "", "xl block")}</div></div></div>`,
    "docked",
  );
  const box = $("#mixN");
  box?.addEventListener("input", () => +box.value && setMixN(+box.value, true));
  box?.addEventListener("change", () => setMixN(+box.value || mixKept().n));
  box?.addEventListener("focus", () => box.select());
  drawMix();
}
// 고른 것에 맞춰 체크와 버튼 글을 바꾼다
function drawMix() {
  const { n } = mixKept(), all = mixKinds.length === MIX_KINDS.length;
  $$("[data-act=mixKind]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.id === "all" ? all : mixKinds.includes(b.dataset.id)));
  $$("[data-act=mixSize]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.id === n));
  const b = $(".dock [data-act=mixGo]");
  if (!b) return;
  b.textContent = mixKinds.length ? `${n}문제 풀기` : "풀 분야를 골라 주세요";
  b.disabled = !mixKinds.length;
}
const keepMix = (o) => {
  db.mix = { ...db.mix, ...o };
  save();
};
function setMixN(n, typing) {
  n = clampN(Math.round(n), 1, MIX_MAX);
  if (!typing && $("#mixN")) $("#mixN").value = n;
  keepMix({ n });
  drawMix();
}
const onMix = (ok, st) => {
  if (st.bank !== undefined) markBank(ok, st);
  if (st.err !== undefined) markErr(ok, st);
};
const mixFoot = () => `<div class="two">${btn("leave", "닫기", "gray xl")}${btn("mixGo", "새 문제 더 풀기", "xl grow")}</div>`;
Object.assign(act, {
  mixKind(b, id) {
    mixKinds = id === "all" ? (mixKinds.length === MIX_KINDS.length ? [] : MIX_KINDS) : MIX_KINDS.filter((k) => (k === id) !== mixKinds.includes(k));
    if (mixKinds.length) keepMix({ k: mixKinds });
    drawMix();
  },
  mixMore: (b, d) => setMixN(mixKept().n + +d),
  mixSize: (b, n) => setMixN(+n),
  async mixGo(b, id) {
    const live = id === "live" && mixLive(), m = mixKept();
    b.disabled = true;
    try {
      await need(...(live || m).k.map((k) => MIX[k][3]).filter(Boolean));
    } catch {
      b.disabled = false;
      return toast("인터넷 연결을 확인한 뒤 다시 눌러 주세요");
    }
    if (route.name !== "exam" || !b.isConnected) return;
    const s = live || { d: dayNo(), k: m.k, n: m.n, seed: Math.floor(Math.random() * 1e9), at: Object.fromEntries(m.k.map((k) => [k, mixAt(k)])), i: 0, ok: 0, q: 0, w: [] };
    const { steps, next } = mixSteps(s);
    // 한 번 낸 문제는 끝까지 풀지 않아도 다음 묶음에 다시 나오지 않는다
    if (!live) keepMix({ k: m.k, n: m.n, p: { ...db.mix?.p, ...next }, s });
    quiz(steps, {
      i: s.i, ok: s.ok, q: s.q, wrong: s.w.map((i) => steps[i]).filter(Boolean), extra: false, keep: true, nth: true, onGrade: onMix, onClose: render,
      onStep: (p) => keepMix({ s: { ...s, i: p.i, ok: p.ok, q: p.q, w: p.wrong.map((w) => steps.indexOf(w)) } }),
      onEnd(p) {
        const [q, ok] = mixToday(), sum = [q + p.q, ok + p.ok];
        db.mix = { ...db.mix, d: dayNo(), r: sum };
        delete db.mix.s;
        save(true);
        const part = s.k.map((k) => [MIX[k][0], steps.filter((st) => st.mix === k).length, p.wrong.filter((st) => st.mix === k).length]).filter((a) => a[1]);
        showResult(
          `<div class="mid-card">${art(p.ok === p.q ? "all" : "medal", "", 120)}<h2>${p.ok === p.q ? "모두 맞혔어요" : `${p.q}문제 가운데 ${p.ok}문제를 맞혔어요`}</h2><p>오늘은 모두 ${sum[0]}문제를 풀었어요</p></div><ul class="areas">${part.map(([t, a, bad]) => `<li><span>${t}</span><i style="--w:${(a - bad) / a}"></i><b>${a - bad}/${a}</b></li>`).join("")}</ul>${p.wrong.length ? `<div class="list">${rowBtn("mixWrong", "", "lesson", "틀린 문제 다시 풀기", `해설을 읽고 ${p.wrong.length}문제만 다시 풀어요`)}</div>` : ""}`,
          mixFoot(),
        );
      },
    });
    if (live) toast("멈춘 곳부터 이어 가요");
  },
  mixWrong() {
    quiz(P.wrong, { extra: false, nth: true, onGrade: onMix, onClose: render, onEnd: (p) => quizDone(p, { doneTitle: p.ok === p.q ? "이제 모두 맞혔어요" : "한 번 더 보면 외워져요", ico: p.ok === p.q ? "medal" : "lesson", foot: mixFoot() }) });
  },
});

/* ---------- 단계별 실전 세트 ---------- */
const SETS = { E1: "초등부 1~3학년", E2: "초등부 4~6학년", M: "중등부 독해·듣기", H: "고등부 독해·듣기", U: "토익 훈련" };
const setsOf = (L) => window.LEVELS[L].weeks.flatMap((w) => w.days).map((d) => d.x).filter(Boolean);
async function setsPage(L) {
  if (!window.LEVELS[L]) {
    wait();
    try {
      await need(L);
    } catch {
      return offline("again");
    }
    if (route.name !== "sets" && route.name !== "toeic") return;
  }
  const list = setsOf(L), done = list.filter((_, i) => db.best[`x.${L}.${i}`]).length;
  const one = (x, i) => {
    const b = db.best[`x.${L}.${i}`], kind = PART[x.kind] || (x.kind === "listen" ? "듣기" : "독해");
    return rowBtn("set", L + "." + i, no(i + 1), x.t, `${kind}${x.items ? ` · ${x.items.length}문제` : " · " + x.type.replace(/^(듣기|독해|읽기) · /, "")}`, b ? `<span class="count">${b[0]}/${b[1]}</span>${okMark}` : chev);
  };
  const parts = L === "U" ? ["p2", "p3", "p5", "p6", "p7"].map((k) => [PART[k], list.map((x, i) => [x, i]).filter(([x]) => x.kind === k)]) : [["읽기", list.map((x, i) => [x, i]).filter(([x]) => x.kind === "read")], ["듣기", list.map((x, i) => [x, i]).filter(([x]) => x.kind === "listen")]];
  view(
    `<div class="wrap narrow">${head(SETS[L], L === "U" ? "업무와 구단 이야기로 토익 유형을 익혀요" : "축구 이야기를 읽고 듣고 문제를 풀어요", "exam/sets")}
<section class="card"><div class="card-h"><h2>${done ? `${done}세트를 풀었어요` : `${list.length}세트가 있어요`}</h2><span class="count"><b>${done}</b>/${list.length}</span></div>${track(done / list.length, "", "푼 세트")}</section>
${parts.map(([n, a]) => `<section class="card pad0"><h2 class="pad">${n}</h2>${a.map(([x, i]) => one(x, i)).join("")}</section>`).join("")}</div>`,
  );
}
act.set = (b, id) => {
  const [L, i] = id.split("."), x = setsOf(L)[+i];
  quiz(xSteps(x, Math.random), {
    extra: false,
    onEnd(p) {
      const k = `x.${L}.${i}`, was = db.best[k];
      if (!was || p.ok / p.q > was[0] / was[1]) db.best[k] = [p.ok, p.q];
      save(true);
      const more = setsOf(L)[+i + 1];
      quizDone(p, { doneText: x.t, ico: x.kind === "listen" || x.kind === "p2" || x.kind === "p3" ? "listen" : "mock", doneTitle: p.ok === p.q ? "모두 맞혔어요" : `${p.q}문제 가운데 ${p.ok}문제를 맞혔어요`, foot: more ? `<div class="two">${btn("leave", "닫기", "gray xl")}${btn("set", "다음 세트 풀기", "xl grow", L + "." + (+i + 1))}</div>` : undefined });
    },
    onClose: render,
  });
};

/* ---------- 모의고사 45문제: 답을 고쳐 가며 풀고 마지막에 채점 ---------- */
let M = null;
const MOCK_TIME = 4200; // 70분
// 남은 시간을 보여 주고, 70분이 되면 한 번 알린 뒤 더 쓴 시간을 센다
function drawClock() {
  const left = MOCK_TIME - Math.floor(M.seconds), c = $(".pl-clock", playEl);
  if (c) {
    c.innerHTML = left > 0 ? `<small>남은 시간</small>${mmss(left)}` : `<small>70분 지남</small>+${mmss(-left)}`;
    c.classList.toggle("low", left <= 300);
  }
  if (left > 0 || M.rang) return;
  M.rang = true;
  toast("70분이 지났어요. 이어서 풀고 제출해도 돼요");
}
function openMock(id, fresh = false) {
  if (!fresh && db.attempt?.id === id) M = db.attempt;
  else {
    if (!fresh && db.attempt && Object.keys(db.attempt.answers).length)
      return sheet("다른 모의고사로 바꿀까요?", `<p>${bankLabel(db.attempt.id)}에서 고른 답 ${Object.keys(db.attempt.answers).length}개가 지워져요.</p><div class="two">${btn("close", "닫기", "gray xl")}${btn("mockFresh", "바꿔서 시작하기", "xl grow", id)}</div>`);
    const ids = poolFor(id);
    M = { id, full: true, ids, i: 0, answers: {}, order: ids.map((n) => lineUp([exam[n].y, ...exam[n].opts])), seconds: 0 };
  }
  M.stamp = Date.now();
  closePlay(true);
  playEl.hidden = false;
  playEl.className = "play mock";
  document.body.classList.add("playing");
  playEl.innerHTML = `<div class="pl-top"><button type="button" class="x" data-act="mockOut" aria-label="저장하고 나가기">${I("x", 24)}</button>${track(0, "", "푼 문제")}<span class="pl-clock"></span></div><div class="pl-main" tabindex="-1"><div class="pl-in"></div></div><div class="pl-foot"></div>`;
  history.pushState({ play: 1 }, "", location.href);
  clearInterval(openMock.timer);
  openMock.timer = setInterval(() => {
    if (!M || M.over) return clearInterval(openMock.timer);
    keepMock();
  }, 1000);
  drawMock();
  drawClock();
}
function keepMock() {
  if (!M || M.over) return;
  const dt = (Date.now() - M.stamp) / 1000;
  M.stamp = Date.now();
  if (dt > 0 && dt < 90) M.seconds += dt;
  drawClock();
  if (Math.floor(M.seconds) % 5 === 0) {
    db.attempt = M;
    save();
  }
}
// 다른 창에서 같은 회차를 더 풀었으면 그 답으로 이어 가고, 제출했거나 다른 회차로 바꿨으면 닫는다
function syncMock() {
  const now = db.attempt, { i, answers } = M;
  if (M.over || now === M) return;
  if (now?.id !== M.id) {
    M.over = true;
    closeMock();
    history.back();
    return toast("다른 창에서 저장한 기록을 불러왔어요");
  }
  M = now;
  M.stamp = Date.now();
  if (M.i !== i || !same(M.answers, answers)) drawMock();
}
function drawMock() {
  silence();
  const { i, ids, answers, order } = M, q = exam[ids[i]], st = { listen: q.listen, x: { p: q.passage, k: "" }, q: q.q, label: `${i + 1}번 · ${q.type}`, opts: order[i], optEn: !/[가-힣]/.test(order[i][0]) };
  db.attempt = M;
  save();
  const box = $(".pl-in", playEl);
  playEl.dataset.step = "pass";
  box.innerHTML = VIEW.pass(st);
  $$(".opt", box).forEach((o, n) => {
    o.dataset.act = "mockPick";
    o.classList.toggle("picked", answers[i] === n);
    o.setAttribute("aria-pressed", answers[i] === n);
  });
  $(".pl-main", playEl).scrollTop = 0;
  setTrack($(".track", playEl), Object.keys(answers).length / ids.length);
  $(".pl-foot", playEl).className = "pl-foot";
  $(".pl-foot", playEl).innerHTML = `<div class="two three">${btn("mockGo", I("chevron-left", 22), "gray xl", i - 1, `aria-label="이전 문제"${i ? "" : " disabled"}`)}${btn("mockSheet", `답안지 ${Object.keys(answers).length}/${ids.length}`, "gray xl grow")}${i < ids.length - 1 ? btn("mockGo", "다음", "xl grow", i + 1) : btn("mockSheet", "제출하기", "xl grow")}</div>`;
}
function endMock() {
  M.over = true;
  clearInterval(openMock.timer);
  const { ids, answers, order, id, seconds } = M, good = (n) => answers[n] !== undefined && order[n][answers[n]] === exam[ids[n]].y;
  const right = ids.filter((_, n) => good(n));
  ids.forEach((x, n) => {
    mark("retry", x, !good(n));
    if (answers[n] !== undefined) logAnswer(good(n), "exam");
  });
  dayLog().s += Math.min(seconds, 5400);
  delete db.attempt;
  (db.results ??= {})[id] = right.length;
  save(true);
  const part = (g) => {
    const a = ids.filter((x) => exam[x].group === g);
    return a.length ? `<li><span>${g}</span><i style="--w:${right.filter((x) => exam[x].group === g).length / a.length}"></i><b>${right.filter((x) => exam[x].group === g).length}/${a.length}</b></li>` : "";
  };
  $(".pl-clock", playEl).textContent = "";
  setTrack($(".track", playEl), 1);
  showResult(
    `<div class="mid-card">${art("exam", "", 120)}<h2>${ids.length}문제 가운데 ${right.length}문제를 맞혔어요</h2><p>${Math.max(1, Math.round(seconds / 60))}분 동안 풀었어요${seconds > MOCK_TIME + 30 ? `.<br>시험 시간 70분보다 ${Math.round((seconds - MOCK_TIME) / 60)}분 더 걸렸어요` : ""}</p></div><ul class="areas">${["듣기", "독해", "문법", "장문"].map(part).join("")}</ul><h3 class="sub-h">답과 해설</h3><div class="answers">${ids
      .map((x, n) => {
        const q = exam[x], mine = order[n][answers[n]];
        return `<details class="${good(n) ? "hit" : "miss"}"><summary><span class="nth">${n + 1}</span><span class="row-t"><b>${q.q}</b><small>${good(n) ? "맞았어요" : mine ? "틀렸어요" : "풀지 않았어요"} · ${q.type}</small></span>${I("chevron-down", 20)}</summary><div lang="en" class="txt">${q.listen ? talkHTML(q.passage, true) : `<p class="pre">${q.passage}</p>`}</div>${q.listen ? sayBtn(q.passage, { s: 18, label: "듣기", cls: "pill" }) : ""}${mine && !good(n) ? `<p class="mine-a">내 답 ${mine}</p>` : ""}<p class="right-a">정답 ${q.y}</p><p>${q.why}</p></details>`;
      })
      .join("")}</div>`,
    `<div class="two">${btn("mockOut", "닫기", "gray xl")}${right.length < ids.length ? btn("mockRetry", "틀린 문제 다시 풀기", "xl grow") : ""}</div>`,
  );
}
function closeMock(back = true) {
  if (!M) return;
  if (!M.over) {
    keepMock();
    db.attempt = M;
    save();
  }
  clearInterval(openMock.timer);
  M = null;
  silence();
  playEl.hidden = true;
  playEl.innerHTML = "";
  document.body.classList.remove("playing");
  if (route.name === "exam") render();
}
window.addEventListener("popstate", () => closeMock());
Object.assign(act, {
  mock: (b, id) => openMock(+id),
  mockFresh(b, id) {
    sheetEl.close();
    openMock(+id, true);
  },
  mockPick(b, id) {
    M.answers[M.i] = +id;
    drawMockPick();
  },
  mockGo(b, id) {
    if (sheetEl.open) sheetEl.close();
    M.i = clampN(+id, 0, M.ids.length - 1);
    drawMock();
  },
  mockSheet() {
    const left = M.ids.length - Object.keys(M.answers).length;
    sheet(
      left ? `아직 ${left}문제가 남았어요` : "모든 문제에 답했어요",
      `<div class="sheetnums">${M.ids.map((_, i) => `<button type="button" class="${M.answers[i] !== undefined ? "on" : ""}${i === M.i ? " cur" : ""}" data-act="mockGo" data-id="${i}" aria-label="${i + 1}번으로 가기">${i + 1}</button>`).join("")}</div>${left ? `<p class="fine">비워 둔 문제는 틀린 것으로 채점해요.</p>` : ""}<div class="two">${btn("close", "더 풀기", "gray xl")}${btn("mockEnd", "제출하고 채점하기", "xl grow")}</div>`,
    );
  },
  mockEnd() {
    sheetEl.close();
    endMock();
  },
  mockOut() {
    if (!M.over && Object.keys(M.answers).length) toast("여기까지 저장했어요. 이어서 풀 수 있어요");
    history.back();
  },
  mockRetry() {
    closeMock();
    act.retry();
  },
});
function drawMockPick() {
  const n = M.answers[M.i];
  $$(".opt", playEl).forEach((o, i) => {
    o.classList.toggle("picked", i === n);
    o.setAttribute("aria-pressed", i === n);
  });
  setTrack($(".track", playEl), Object.keys(M.answers).length / M.ids.length);
  $(".pl-foot [data-act=mockSheet]", playEl).textContent = M.i < M.ids.length - 1 ? `답안지 ${Object.keys(M.answers).length}/${M.ids.length}` : $(".pl-foot [data-act=mockSheet]", playEl).textContent;
  db.attempt = M;
  save(true);
}

/* ---------- 레벨 테스트 ---------- */
// 처음 막힌 단계(0~6)와 모두 통과(7)에 맞는 훈련 단계. 둘이면 앞을 추천하고 뒤도 고를 수 있게 보여 준다
const FIT = [["K", "E1"], ["E1"], ["E1"], ["E2"], ["M"], ["H"], ["H", "U"], ["U", "H"]];
const FIT_IF = { K: "글자 읽기가 아직 어렵다면", E1: "알파벳을 읽을 수 있다면", H: "수능을 준비하고 있다면", U: "토익과 업무 영어를 배우고 싶다면" };
// 고등부와 대학·성인은 지금 단계가 맞으면 그대로 이어 가게 한다
const fitFor = (n, now = db.me?.stage) => (n > 5 && FIT[n].includes(now) ? [now, ...FIT[n].filter((x) => x !== now)] : FIT[n]);
function testPage() {
  view(
    `<div class="wrap narrow">${head("레벨 테스트", "시작할 단계를 5분 안에 찾아요")}<section class="card mid">${art("watch", "", 140)}<h2>쉬운 문제부터 풀어요</h2><p>단계마다 3문제씩 나와요.<br>어려워지는 곳에서 멈추고 알맞은 단계를 알려 드려요.</p>${btn("levelTest", "테스트 시작하기", "xl block")}</section>
<section class="card pad0">${row("play", "listen", "글자 읽기가 어렵다면", "그림 듣기 놀이로 시작해요")}${db.level != null ? row("stage/" + db.level, "lesson", `최근 결과 ${school[db.level]}`, "수업 목록을 볼 수 있어요") : ""}</section></div>`,
  );
}
act.levelTest = () => {
  const groupOk = (m, g) => m.slice(g * 3, g * 3 + 3).reduce((a, b) => a + b, 0);
  quiz(placement.map(([q, y, x, z]) => ({ t: "pick", label: "레벨 테스트", q, ...mixOpts(y, [x, z], Math.random), optEn: !/[가-힣]/.test(y), skip: true, area: "sentence" })), {
    blind: true, marks: [], extra: false,
    stop: (p) => p.marks.length % 3 === 0 && groupOk(p.marks, p.marks.length / 3 - 1) < 2,
    onEnd(p) {
      const stuck = school.findIndex((_, g) => groupOk(p.marks, g) < 2), l = stuck < 0 ? 6 : stuck;
      db.level = l;
      delete db.recent;
      save(true);
      const [fit, alt] = fitFor(stuck < 0 ? 7 : stuck), now = db.me?.stage;
      showResult(
        `<div class="mid-card">${`<img class="win s" src="./assets/3d/stage-${STAGES[fit].img}.webp" alt="">`}<h2>${STAGES[fit].n} 단계가 잘 맞아요</h2><p>${p.q}문제 가운데 ${p.ok}문제를 맞혔어요.<br>수업은 ${school[l]}${stuck < 0 ? "에서 골라" : "부터"} 들으면 좋아요</p></div>${alt ? `<div class="list">${rowBtn("fitGo", alt, `<span class="face"><img src="./assets/3d/stage-${STAGES[alt].img}.webp" alt=""></span>`, alt === now ? "지금 단계로 계속하기" : josa(STAGES[alt].n, ["으로", "로"]) + " 시작하기", FIT_IF[alt] + " 이 단계도 좋아요")}</div>` : ""}`,
        `<div class="two">${btn("jump", "수업 보기", "gray xl", "stage/" + l)}${btn("fitGo", fit === now ? "훈련하러 가기" : now ? "커리큘럼에 반영하기" : "이 단계로 시작하기", "xl grow", fit)}</div>`,
      );
    },
  });
};
// 레벨 테스트에서 고른 단계로 맞춘다
act.fitGo = (b, id) => {
  const me = db.me;
  if (me?.stage === id) return act.jump(b, "today");
  closePlay(true);
  // 처음 온 사람과 유치부에서 올라온 사람은 목표부터 고른다
  if (!me || me.stage === "K") {
    ob = { i: 1, stage: id, goal: me?.goal, min: me?.min, num: me?.num || 10 };
    return swap("start");
  }
  me.stage = id;
  db.sess = null;
  save();
  shell();
  swap("plan/new");
};

/* ---------- 그림 듣기 놀이 ---------- */
function playPage() {
  view(
    `<div class="wrap narrow">${head("그림 듣기 놀이", "글자를 몰라도 소리만 듣고 할 수 있어요")}<section class="card mid">${art("listen", "", 140)}<h2>소리를 듣고 그림을 찾아요</h2><p>한 번에 여섯 개씩 나와요.<br>부모님과 함께 소리 내어 따라 해 보세요.</p>${btn("picRun", "놀이 시작하기", "xl block")}</section>
<section class="card pad0">${row("words/5", "cards", "그림 단어장", "놀이에 나오는 단어 40개를 미리 봐요")}${row("stage/0", "lesson", "유치원 수업", "짧은 문장을 듣고 따라 해요")}</section></div>`,
  );
}
act.picRun = () => {
  const pick = shuffle(pictureWords), toW = (w) => ({ en: w.en, ko: w.ko, e: pictures[w.en], s: w.sample, k: "", wid: w.id });
  quiz(pick.slice(0, 6).map((w) => ({ t: "kpick", w: toW(w), opts: shuffle([w, ...shuffle(pictureWords.filter((x) => x !== w)).slice(0, 2)]).map((x) => (x === w ? null : toW(x))), area: "listen" })).map((st) => ({ ...st, opts: st.opts.map((o) => o || st.w) })), {
    cls: "kids", extra: false,
    onGrade(ok, st) {
      mark("miss", st.w.wid, !ok);
      if (!ok) mark("known", st.w.wid, false);
    },
    onEnd: (p) => quizDone(p, { doneTitle: "그림을 다 찾았어요", doneText: `${p.q}개 가운데 ${p.ok}개를 한 번에 찾았어요`, ico: "ball", foot: `<div class="two">${btn("leave", "닫기", "gray xl")}${btn("picRun", "한 번 더 놀기", "xl grow")}</div>` }),
  });
};

/* ---------- 자료실 ---------- */
function library() {
  view(
    `<div class="wrap narrow">${head("자료실", "인쇄해서 쓰는 PDF 교재예요. QR을 찍으면 소리가 나와요")}${Object.entries(pdfs)
      .map(
        ([name, list]) =>
          `<section class="card pad0"><h2 class="pad">${name}</h2>${list.map(([f, t, d, p]) => `<div class="row pdf"><a class="row-t" href="./books/${f}.pdf" target="_blank" rel="noopener"><b>${t}</b><small>${d} · ${p}쪽</small></a><a class="x" href="./books/${f}.pdf" download aria-label="${t} 내려받기">${I("download", 20)}</a></div>`).join("")}</section>`,
      )
      .join("")}<section class="card pad0"><div class="row pdf"><a class="row-t" href="./books/vocabulary.csv" download><b>전체 단어 목록</b><small>엑셀에서 열 수 있는 파일이에요</small></a><a class="x" href="./books/vocabulary.csv" download aria-label="전체 단어 목록 내려받기">${I("download", 20)}</a></div></section></div>`,
  );
}
