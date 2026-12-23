"use strict";
/* 훈련 화면: 한 화면에 한 문제. 전반(단어) - 하프타임 - 후반(실전) - 추가 시간 - 풀타임 */
let P = null; // 지금 진행 중인 훈련
const letters = ["A", "B", "C", "D"];
const hole = '<span class="hole" aria-label="빈칸"></span>';
const clean = (s) => s.toLowerCase().replace(/[^a-z' ]/g, "").trim();
const markWord = (w, tag = "mark") => {
  const f = w.f || w.en,
    re = new RegExp("(^|[^A-Za-z])(" + f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![A-Za-z])", w.f ? "" : "i");
  return w.s.replace(re, (_, a, b) => a + (tag === "hole" ? hole : `<${tag}>${b}</${tag}>`));
};
const hasWord = (w) => markWord(w, "hole").includes("hole");
const posOf = (ko) => (/다$/.test(ko) ? "v" : /(한|은|는|된|운|적인|진|난|린|른|픈|쁜|큰|찬)$/.test(ko) ? "a" : /(게|히|으로|에서|까지|마다|함께|이미|자주|항상)$/.test(ko) ? "d" : "n");
// 뜻이 겹치는지 본다. 옆, 맛 같은 한 글자 뜻은 그 글자로 시작하는 뜻하고만 겹친다고 본다
const sameKo = (a, b) => {
  const cut = (s) => s.split(/[\s,·()~]+/).filter(Boolean),
    shares = (from, to) => cut(from).some((x) => (x.length > 1 ? to.includes(x) : cut(to).some((y) => y.startsWith(x))));
  return a === b || shares(a, b) || shares(b, a);
};
// 헷갈리지 않는 오답: 같은 품사이면서 뜻이 겹치지 않는 낱말
function others(w, pool, n, r) {
  // 길이까지 비슷한 뜻을 먼저 고른다. 길이만 보고 맞히지 못하게 한다
  const near = (x) => Math.abs(x.ko.length - w.ko.length) <= Math.max(3, w.ko.length * 0.35),
    ok = shuffle(pool.filter((x) => x && x.en !== w.en && !sameKo(x.ko, w.ko)), r),
    rank = (x) => (posOf(x.ko) === posOf(w.ko) ? 0 : 2) + (near(x) ? 0 : 1),
    out = [];
  for (const x of ok.sort((a, b) => rank(a) - rank(b))) {
    if (out.length === n) break;
    if (!out.some((y) => y.en === x.en || sameKo(y.ko, x.ko))) out.push(x);
  }
  return out;
}
// 숫자, 시각, 문장 위치처럼 순서가 있는 보기는 섞지 않고 작은 것부터 놓는다
const sizeOf = (o) => {
  const n = String(o).replace(/(\d),(?=\d{3})/g, "$1").match(/\d+/g);
  return n && String(o).replace(/[\d.,:$£€%()[\]\s-]/g, "").length < 9 ? +n[0] * 1000 + +(n[1] || 0) : NaN;
};
const lineUp = (list, r) => (list.every((o) => !isNaN(sizeOf(o))) ? [...list].sort((a, b) => sizeOf(a) - sizeOf(b)) : shuffle(list, r));
const mixOpts = (right, wrong, r) => {
  const o = lineUp([right, ...wrong], r);
  return { opts: o, a: o.indexOf(right) };
};

/* ---------- 문제 만들기 ---------- */
const qMean = (w, pool, r, n = 3) => ({ t: "pick", label: "뜻 고르기", big: w.en, audio: w.en, uk: w.uk, ...mixOpts(w.ko, others(w, pool, n, r).map((x) => x.ko), r), key: w.key, area: "word", quick: true, after: w });
const qGap = (w, pool, r, n = 3) => ({ t: "pick", label: "빈칸 채우기", q: markWord(w, "hole"), en: true, sub: w.k, ...mixOpts(w.en, others(w, pool, n, r).map((x) => x.en), r), optEn: true, key: w.key, area: "word", quick: true, after: w });
const qHear = (w, pool, r) => ({ t: "pick", label: "듣고 뜻 고르기", listen: w.s, audio: w.s, uk: w.uk, ...mixOpts(w.k, shuffle(pool.filter((x) => x.s !== w.s), r).slice(0, 2).map((x) => x.k), r), key: w.key, area: "listen", quick: true, after: w });
const qSpell = (w, r) => {
  const word = w.en, keep = Math.max(0, word.length - 7), tail = word.slice(keep);
  let tiles = shuffle([...tail], r);
  if (tiles.join("") === tail && tail.length > 1) tiles = [...tiles.slice(1), tiles[0]];
  return { t: "spell", label: "철자 맞추기", w, keep: word.slice(0, keep), tail, tiles, key: w.key, area: "word" };
};
// j: 한 조각으로 묶을 말, alt: 함께 정답으로 받는 어순
const qOrder = (s, k, r, uk, { j = [], alt = [] } = {}) => {
  const end = s.match(/[.!?]+$/)?.[0] || "", toks = j.reduce((t, x) => t.replace(x, x.replaceAll(" ", "\u00a0")), s.slice(0, s.length - end.length)).split(" ");
  let mixed = shuffle(toks.map((_, i) => i), r);
  if (mixed.every((v, i) => v === i)) mixed = mixed.reverse();
  return { t: "order", label: "문장 만들기", toks, mixed, end, k, s, uk, alt, area: "sentence" };
};
// The와 the처럼 대문자로만 다른 낱말은 자리를 서로 바꿔 놓아도 맞다
const rightLine = (st, picks) => {
  const made = (picks.map((i) => st.toks[i]).join(" ") + st.end).replaceAll("\u00a0", " ").toLowerCase();
  return [st.s, ...st.alt].some((x) => x.toLowerCase() === made);
};
const reviewStep = (w, r, i) => {
  const pool = poolOf(w);
  const st = i % 2 && hasWord(w) ? qGap(w, pool, r) : qMean(w, pool, r);
  return { ...st, label: "복습", review: true };
};
const poolOf = (w) => {
  const L = w.key.split(".")[0];
  return L === "F" ? Object.values(topicWords).flat().map(footWord) : window.LEVELS[L].weeks.flatMap((x) => x.days).flatMap((x) => x.w);
};

function firstHalf(n, r) {
  const day = dayPlan(n), W = day.words;
  if (db.me.stage === "K") {
    const older = window.LEVELS.K.weeks.flatMap((w) => w.days).slice(0, n).flatMap((d) => d.w),
      all = window.LEVELS.K.weeks.flatMap((w) => w.days).flatMap((d) => d.w),
      pick = (w, back) => ({ t: "kpick", w, opts: shuffle([w, ...shuffle(all.filter((x) => x.en !== w.en && x.e !== w.e), r).slice(0, 2)], r), key: w.key, area: "listen", back }),
      old = shuffle(older, r).slice(0, 2);
    return [{ t: "kword", w: W[0] }, pick(W[0]), { t: "kword", w: W[1] }, pick(W[1]), ...shuffle([W[0], W[1], ...old], r).map((w) => pick(w, true))];
  }
  const due = dueKeys().filter((k) => !W.some((w) => w.key === k)).map(lookup).filter(Boolean).slice(0, 4),
    small = db.me.stage === "E1", n3 = small ? 2 : 3;
  const pools = new Map(W.map((w) => [w, poolOf(w)])),
    intro = (w, i) => ({ t: "word", w, i, of: W.length });
  const gaps = W.filter(hasWord), short = W.filter((w) => /^[a-z]+$/.test(w.en) && w.en.length > 2).sort((a, b) => a.en.length - b.en.length).slice(0, 2);
  return [
    ...due.map((w, i) => reviewStep(w, r, i)),
    intro(W[0], 0), intro(W[1], 1), qMean(W[0], pools.get(W[0]), r, n3), qMean(W[1], pools.get(W[1]), r, n3),
    intro(W[2], 2), intro(W[3], 3), qMean(W[2], pools.get(W[2]), r, n3), qMean(W[3], pools.get(W[3]), r, n3),
    ...shuffle(gaps, r).map((w) => qGap(w, pools.get(w), r, n3)),
    ...shuffle(W, r).slice(0, 2).map((w) => qHear(w, W, r)),
    ...short.map((w) => qSpell(w, r)),
  ];
}
function secondHalf(n, r) {
  const s = dayPlan(n).second;
  if (s.k === "kid") return kidSteps(s.day, r);
  if (s.k === "p") return pSteps(s.p, r);
  if (s.k === "x") return [...xSteps(s.x, r, true), ...(s.x.items && s.x.v ? s.x.v.slice(0, 3).map((e) => phraseStep(e, s.x.v.concat(levelPhrases()), r)) : [])];
  if (s.k === "talk") return talkSteps(talkOf(s.ref), r);
  if (s.k === "call") return callSteps(calls.slice(s.g * 3, s.g * 3 + 3), r);
  if (s.k === "news") return newsSteps(s.i, r);
  return speakSteps(speaks[s.i], r);
}
const kidSteps = (day, r) => {
  const all = window.LEVELS.K.weeks.flatMap((w) => w.days);
  return [
    { t: "kact", act: day.act },
    ...day.w.map((w) => ({ t: "kpick", w, sentence: true, opts: shuffle([w, ...shuffle(all.flatMap((d) => d.w).filter((x) => x.en !== w.en && x.e !== w.e), r).slice(0, 2)], r), key: w.key, area: "listen" })),
    { t: "ksay", say: day.say },
  ];
};
const pSteps = (p, r) => [
  { t: "point", p },
  { t: "pick", label: "알맞은 말 고르기", q: p.b.s.replace("____", hole), en: true, sub: p.b.k, ...mixOpts(p.b.o[0], p.b.o.slice(1), r), optEn: true, why: p.b.why, fill: true, area: "sentence" },
  { t: "pick", label: "듣고 뜻 고르기", listen: p.e[1][0], audio: p.e[1][0], ...mixOpts(p.e[1][1], [p.e[0][1], p.e[2][1]], r), quick: true, area: "listen", after: { s: p.e[1][0] } },
  { t: "echo", s: p.e[0][0], k: p.e[0][1] },
  qOrder(p.r.s, p.r.k, r, false, p.r),
  { t: "tell", s: p.e[2][0], k: p.e[2][1] },
];
// full: 하루 훈련에서는 지문에 나온 표현까지 이어서 다룬다
function xSteps(x, r, full) {
  const T = PART[x.kind];
  if (x.kind === "p5")
    return x.items.map((q, i) => ({ t: "pick", label: `${T} · ${i + 1}/${x.items.length}`, q: q.s.replace("____", hole), en: true, sub: q.k, hideSub: true, ...mixOpts(q.o[0], q.o.slice(1), r), optEn: true, why: q.why, fill: true, area: "toeic" }));
  if (x.kind === "p2")
    return x.items.map((q, i) => {
      const o = shuffle(q.o.map((t, j) => [t, q.ok[j], j === 0]), r);
      return { t: "p2", label: `${T} · ${i + 1}/${x.items.length}`, s: q.s, k: q.k, o, a: o.findIndex((v) => v[2]), why: q.why, area: "toeic" };
    });
  if (x.kind === "p6")
    return x.items.map((q, i) => ({ t: "pass", x, n: i + 1, q: `(${i + 1})에 알맞은 말은?`, label: `${T} · ${i + 1}/${x.items.length}`, ...mixOpts(q.o[0], q.o.slice(1), r), optEn: true, why: q.why, area: "toeic", last: i === x.items.length - 1 }));
  if (x.items)
    return x.items.map((q, i) => ({ t: "pass", x, listen: x.kind === "p3", q: q.q, label: `${T} · ${i + 1}/${x.items.length}`, ...mixOpts(q.o[0], q.o.slice(1), r), optEn: /[a-z]/i.test(q.o[0]), why: q.why, area: "toeic", last: i === x.items.length - 1 }));
  const fixed = x.a !== undefined,
    one = { t: "pass", x, listen: x.kind === "listen", q: x.q, label: x.type.includes("·") ? x.type : (x.kind === "listen" ? "듣기 · " : "독해 · ") + x.type, ...(fixed ? { opts: x.o, a: x.a } : mixOpts(x.o[0], x.o.slice(1), r)), optEn: !/[가-힣]/.test(x.o[0]), why: x.why, area: x.kind === "listen" ? "listen" : "read", last: true };
  const v = x.v || [], pool = v.concat(levelPhrases()), steps = [one, ...v.slice(0, 2).map((e) => phraseStep(e, pool, r))];
  return full ? [...steps, ...v.slice(2, 4).map((e) => phraseBack(e, pool, r)), ...shadow(x)] : steps;
}
// 들은 대화에서 한 줄을 골라 따라 말한다
function shadow(x) {
  const en = x.p.split("\n"), ko = x.k.split("\n");
  if (x.kind !== "listen" || en.length !== ko.length) return [];
  const cut = (l) => l.replace(/^[AB]: /, ""), i = en.findIndex((l, n) => n > 0 && cut(l).split(" ").length > 4 && cut(l).split(" ").length < 13);
  return i < 0 ? [] : [{ t: "echo", s: cut(en[i]), k: cut(ko[i]), step: "대화 속 한 줄 말하기" }];
}
const levelPhrases = () => (db.me && window.LEVELS[db.me.stage] ? window.LEVELS[db.me.stage].weeks.flatMap((w) => w.days).flatMap((d) => d.x?.v || []) : talks.flatMap((t) => t.v));
const phraseStep = (e, pool, r, uk) => ({ t: "pick", label: "표현 확인", big: e[0], audio: e[0], uk, ...mixOpts(e[1], others({ en: e[0], ko: e[1] }, pool.map((v) => ({ en: v[0], ko: v[1] })), 2, r).map((v) => v.ko), r), area: "word", quick: true });
const phraseBack = (e, pool, r) => ({ t: "pick", label: "영어로 꺼내기", q: e[1], ...mixOpts(e[0], others({ en: e[0], ko: e[1] }, pool.map((v) => ({ en: v[0], ko: v[1] })), 2, r).map((v) => v.en), r), optEn: true, area: "word", quick: true, sayRight: true });
function talkSteps(k, r) {
  const mine = k.lines.filter((_, i) => i % 2 === 1);
  const steps = [{ t: "chat", k }];
  if (!k.mail) steps.push({ t: "role", k });
  else steps.push(qOrder(k.lines[3][0], k.lines[3][1], r, true));
  steps.push({ t: "pick", label: "상황에 맞는 말", q: k.q, ...mixOpts(k.y, k.x, r), optEn: !/[가-힣]/.test(k.y), why: k.n, area: "talk", uk: true, unit: k.unit?.id });
  if (!k.mail) {
    const line = mine.filter((l) => l[0].split(" ").length > 3 && l[0].split(" ").length < 10 && !/[.!?] /.test(l[0]))[0];
    if (line) steps.push(qOrder(line[0], line[1], r, true));
  }
  if (k.v?.[0]?.[1]) steps.push(phraseStep(k.v[0], talks.flatMap((t) => t.v), r, true));
  return steps;
}
const scene = (c) => c.s.replace(/\.$/, "").replace("등 뒤", "등\u00a0뒤");
const callSteps = (list, r) => [
  ...list.map((c) => ({ t: "call", c, ...mixOpts(c.y, c.x, r), area: "talk" })),
  ...shuffle(list, r).map((c) => ({ t: "pick", label: "내가 외칠 콜은?", q: scene(c), ...mixOpts(c.en, shuffle(calls.filter((x) => x !== c), r).slice(0, 2).map((x) => x.en), r), optEn: true, why: `${c.en} ${c.ko}`, quick: true, area: "talk", uk: true, sayRight: true })),
  { t: "echo", s: list.map((c) => c.en).join(" "), k: list.map((c) => c.ko).join(" "), uk: true, step: "크게 외치기" },
];
function newsSteps(i, r) {
  const a = news[i];
  return [
    { t: "article", a, i },
    ...a.quiz.map((q) => ({ t: "pick", label: "기사 확인", q: q[0], ...mixOpts(q[1], q.slice(2), r), optEn: !/[가-힣]/.test(q[1]), area: "read", a2: a })),
    ...a.key.slice(0, 1).map((e) => phraseStep(e, news.flatMap((n) => n.key), r, true)),
  ];
}
function speakSteps(s, r) {
  const st = db.me?.stage || "M", pair = st[0] === "E" ? ["e", "m"] : st === "M" ? ["e", "m"] : ["m", "h"];
  return [
    { t: "pick", label: "질문 알아듣기", listen: s.q, audio: s.q, uk: true, ...mixOpts(s.k, shuffle(speaks.filter((x) => x !== s), r).slice(0, 2).map((x) => x.k), r), quick: true, area: "listen" },
    { t: "echo", s: s[pair[0]][0], k: s[pair[0]][1], ask: s, step: "짧게 답하기" },
    { t: "echo", s: s[pair[1]][0], k: s[pair[1]][1], ask: s, step: "이유를 붙여 길게 답하기" },
    { t: "free", ask: s, model: s[pair[1]] },
  ];
}

/* ---------- 경기장 그림 ---------- */
function pitchSVG(c) {
  const g = (id, x, y, body) => `<g class="pp" data-p="${id}" style="transform:translate(${x}px,${y}px)">${body}</g>`;
  const man = (cls, n = "") => `<circle r="3.300" class="${cls}"/>${n ? `<text y="1.400" text-anchor="middle">${n}</text>` : ""}`;
  // 공이 내 표시를 가리면 옆으로 살짝 뗀다
  const gx = c.b[0] - c.me[0], gy = c.b[1] - c.me[1], gl = Math.hypot(gx, gy), near = gl < 5.4;
  const at = near ? [+(c.me[0] + (gl ? gx / gl : -1) * 5.4).toFixed(1), +(c.me[1] + (gl ? gy / gl : 0) * 5.4).toFixed(1)] : c.b;
  const pos = { me: c.me, b: at };
  c.m.forEach((p, i) => (pos["m" + i] = p));
  c.o.forEach((p, i) => (pos["o" + i] = p));
  const arrows = c.move.map(([id, x, y]) => {
    const [a, b] = pos[id], L = Math.hypot(x - a, y - b) || 1, k = Math.max(0, L - (id === "b" ? 1.5 : 4)) / L;
    return `<path class="way ${id === "b" ? "run" : id[0] === "o" ? "foe" : ""}" pathLength="1" d="M${a} ${b}L${(a + (x - a) * k).toFixed(1)} ${(b + (y - b) * k).toFixed(1)}"/>`;
  });
  return `<svg class="pitch" viewBox="0 0 100 60" role="img" aria-label="경기장 상황 그림"><rect width="100" height="60" rx="4" class="gr"/><path class="st" d="M10 0h10v60H10zM30 0h10v60H30zM50 0h10v60H50zM70 0h10v60H70zM90 0h6a4 4 0 0 1 4 4v52a4 4 0 0 1-4 4h-6z"/><path class="ln" d="M50 3v54M4 3h92v54H4zM4 17h11v26H4M96 17H85v26h11"/><circle class="ln" cx="50" cy="30" r="8"/><path class="gl" d="M4 25H1.800v10H4M96 25h2.200v10H96"/><g class="ways">${arrows.join("")}</g>${c.o.map((p, i) => g("o" + i, ...p, man("po"))).join("")}${c.m.map((p, i) => g("m" + i, ...p, man("pm"))).join("")}${g("me", ...c.me, man("pme", db.me?.num ?? "나"))}${g("b", ...at, '<circle r="1.700" class="pb"/>')}</svg>`;
}
function playPitch(svg, c) {
  svg.classList.add("go");
  c.move.forEach(([id, x, y]) => {
    const el = $(`[data-p="${id}"]`, svg);
    if (el) el.style.transform = `translate(${x}px,${y}px)`;
  });
}

/* ---------- 화면 조각 ---------- */
const optList = (st) => `<div class="opts" role="group" aria-label="보기">${st.opts.map((o, i) => `<button type="button" class="opt" data-act="pick" data-id="${i}"${st.optEn ? ' lang="en"' : ""}><span class="no">${i + 1}</span><span>${o}</span></button>`).join("")}</div>`;
// 미리 만든 음성이 없는 문제는 소리가 안 나는 기기에서 read를 대신 보여 준다
const bigSay = (text, uk, t = "들어 보세요", read = text) => {
  const tts = !recordings.has(text);
  return `<div class="hear${tts ? " tts" : ""}">${sayBtn(text, { uk, s: 30, cls: "xl" })}<p class="hear-p">${tts && silent ? READ : t}</p>${sayBtn(text, { uk, s: 18, label: "천천히", cls: "text", slow: true })}${tts && read ? `<p class="hear-t" lang="en">${read}</p>` : ""}</div>`;
};
const passage = (p, n) => p.replace(/\((\d)\)_{2,}/g, (_, d) => `<span class="hole n${+d === n ? " on" : ""}">${d}</span>`);
const talkHTML = (p, slash = false) => {
  const L = /^[AB]: /m.test(p) ? p.split("\n").map((l) => [l.slice(0, 1), l.slice(3)]) : slash && / \/ /.test(p) ? p.split(/\s+\/\s+/).map((l, i) => ["AB"[i % 2], l]) : null;
  return L ? `<div class="script">${L.map(([a, l]) => `<p><b>${a}</b><span>${l}</span></p>`).join("")}</div>` : `<p class="pre">${p}</p>`;
};
const VIEW = {
  word: (st) => {
    const w = st.w;
    return `<p class="pl-l">오늘의 단어 ${st.i + 1}/${st.of}</p><div class="wc"><div class="wc-h"><strong lang="en">${w.en}</strong>${sayBtn(w.en, { uk: w.uk, s: 22 })}</div><p class="wc-k">${w.ko}</p><div class="wc-x"><p lang="en">${markWord(w)}</p><p>${w.k}</p>${sayBtn(w.s, { uk: w.uk, s: 18, label: "문장 듣기", cls: "pill" })}</div></div>`;
  },
  pick: (st) =>
    `<p class="pl-l">${st.label}</p>${st.big ? `<div class="q-big"><strong lang="en">${st.big}</strong>${sayBtn(st.big, { uk: st.uk, s: 22 })}</div>` : ""}${st.listen ? bigSay(st.listen, st.uk) : ""}${st.quote ? `<div class="quote"><p lang="en">${st.quote}</p>${st.quote.includes("__") ? "" : sayBtn(st.quote, { uk: st.uk, s: 18 })}</div>` : ""}${st.q ? `<h2 class="q${st.en ? " en" : ""}"${st.en ? ' lang="en"' : ""}>${st.q}</h2>` : ""}${st.sub ? `<p class="q-sub"${st.hideSub ? " hidden" : ""}>${st.sub}</p>` : ""}${optList(st)}`,
  pass: (st) => {
    const x = st.x;
    return `<div class="split"><div class="paper">${st.listen ? `${bigSay(x.p, false, "대화를 듣고 답을 골라요", "")}<details class="scr"${silent && !recordings.has(x.p) ? " open" : ""}><summary>대본 보기</summary><div lang="en">${talkHTML(x.p, true)}</div></details>` : `<div lang="en" class="txt">${talkHTML(passage(x.p, st.n))}</div>`}${x.k ? `<details class="tr" hidden><summary>우리말로 확인하기${I("chevron-down", 18)}</summary><p class="pre">${x.k.replace(/^[AB]: /gm, "")}</p></details>` : ""}</div><div><p class="pl-l">${st.label}</p><h2 class="q">${st.q}</h2>${optList(st)}</div></div>`;
  },
  p2: (st) =>
    `<p class="pl-l">${st.label}</p><h2 class="q">질문을 듣고 가장 알맞은 대답을 골라요</h2>${bigSay([st.s, ...st.o.map((v, i) => letters[i] + ". " + v[0])].join(" / "), false, "질문과 대답이 이어서 나와요", st.s)}<div class="opts abc">${st.o.map((v, i) => `<button type="button" class="opt" data-act="pick" data-id="${i}"><span class="no">${letters[i]}</span><span class="late" lang="en">${v[0]}<small lang="ko">${v[1]}</small></span></button>`).join("")}</div>`,
  spell: (st) =>
    `<p class="pl-l">${st.label}</p><h2 class="q">${st.w.ko}</h2><p class="q-sub" lang="en">${markWord(st.w, "hole")}</p><div class="slots" aria-live="polite">${[...st.keep].map((c) => `<i class="fix">${c}</i>`).join("")}${[...st.tail].map(() => "<i></i>").join("")}</div><div class="tiles">${st.tiles.map((c, i) => `<button type="button" class="tile" data-act="tile" data-id="${i}">${c}</button>`).join("")}</div>`,
  order: (st) =>
    `<p class="pl-l">${st.label}</p><h2 class="q">${st.k}</h2><div class="line-up" lang="en" aria-live="polite"><span class="ph">아래 낱말을 차례로 눌러요</span></div><div class="tiles words" lang="en">${st.mixed.map((n) => `<button type="button" class="tile" data-act="tok" data-id="${n}">${st.toks[n]}</button>`).join("")}</div>`,
  point: ({ p }) =>
    `<p class="pl-l">문장 훈련</p><h2 class="q">${p.t}</h2><p class="form" lang="en">${p.g}</p><p class="note">${p.n}</p><ul class="ex">${p.e.map(([e, k]) => `<li><div><p lang="en">${e}</p><p>${k}</p></div>${sayBtn(e, { s: 18 })}</li>`).join("")}</ul>`,
  echo: (st) =>
    `<p class="pl-l">${st.step || "소리 내어 말하기"}</p>${st.ask ? `<div class="ask"><p lang="en">${st.ask.q}</p><p>${st.ask.k}</p>${sayBtn(st.ask.q, { uk: true, s: 18 })}</div>` : ""}<h2 class="q">듣고 그대로 따라 말해요</h2><div class="echo"><p lang="en">${st.s}</p><p>${st.k}</p><div>${sayBtn(st.s, { uk: st.uk || !!st.ask, s: 20, label: "듣기", cls: "pill" })}${sayBtn(st.s, { uk: st.uk || !!st.ask, s: 20, label: "천천히", cls: "pill", slow: true })}</div></div>${recBox()}`,
  tell: (st) =>
    `<p class="pl-l">우리말 보고 말하기</p><h2 class="q">영어로 먼저 말해 봐요</h2><div class="echo tell"><p>${st.k}</p><div class="tell-a" hidden><p lang="en">${st.s}</p>${sayBtn(st.s, { s: 20, label: "듣기", cls: "pill" })}</div></div>`,
  free: (st) =>
    `<p class="pl-l">내 이야기로 답하기</p><div class="ask big"><p lang="en">${st.ask.q}</p><p>${st.ask.k}</p>${sayBtn(st.ask.q, { uk: true, s: 20 })}</div><p class="note">방금 연습한 문장에서 낱말만 바꿔 내 답을 말해요.</p>${recBox()}<details class="scr"><summary>연습한 문장 다시 보기</summary><p lang="en">${st.model[0]}</p><p>${st.model[1]}</p></details>`,
  chat: ({ k }) =>
    k.mail
      ? `<p class="pl-l">현지 회화</p><h2 class="q">${k.t}</h2><div class="mail"><p class="mail-s" lang="en">${k.mail}</p>${k.lines.map(([e, ko]) => `<div><p lang="en">${e}</p><p>${ko}</p></div>`).join("")}</div><p class="note">${k.n}</p>`
      : `<p class="pl-l">현지 회화</p><h2 class="q">${k.t}</h2><div class="chat">${k.lines.map(([e, ko], i) => `<div class="bub ${i % 2 ? "me" : ""}"><div><p lang="en">${e}</p><p>${ko}</p></div>${sayBtn(e, { uk: k.uk, s: 16 })}</div>`).join("")}</div>${sayBtn(k.lines.map((l) => l[0]).join(" / "), { uk: k.uk, s: 20, label: "대화 이어 듣기", cls: "pill mid" })}<p class="note">${k.n}</p>`,
  role: ({ k }) => `<p class="pl-l">역할 바꿔 말하기</p><h2 class="q">초록색이 내 차례예요</h2><p class="q-sub">${josa(k.role || "상대", "이가")} 말하면 우리말을 보고 영어로 답해요</p><div class="chat role">${k.lines.map(([e, ko], i) => (i % 2 ? `<div class="bub me wait" data-i="${i}" hidden><div><p lang="en" class="veil">${e}</p><p>${ko}</p></div>${sayBtn(e, { uk: k.uk, s: 16 })}</div>` : `<div class="bub" data-i="${i}" hidden><div><p lang="en">${e}</p><p>${ko}</p></div>${sayBtn(e, { uk: k.uk, s: 16 })}</div>`)).join("")}</div>`,
  call: (st) =>
    `<div class="callrow"><div>${pitchSVG(st.c)}<p class="legend"><span class="k-me">나</span><span class="k-m">우리 팀</span><span class="k-o">상대</span></p></div><div><p class="pl-l">경기장 콜</p><h2 class="q">${scene(st.c)}</h2><div class="shout" hidden><strong lang="en">${st.c.en}</strong>${sayBtn(st.c.en, { uk: true, s: 20 })}</div><div class="fuse" hidden><i></i></div><div class="later" hidden>${optList(st)}</div></div></div>`,
  article: ({ a, i }) =>
    `<p class="pl-l">축구 기사 · ${a.level}</p><h2 class="q en" lang="en">${a.title}</h2><p class="note" lang="en">${a.deck}</p>${sayBtn(a.paragraphs.map((p) => p[0]).join(" "), { uk: true, s: 20, label: "기사 전체 듣기", cls: "pill mid" })}<div class="art-p">${a.paragraphs.map(([e, k]) => `<div><p lang="en">${e}</p><p class="ko" hidden>${k}</p></div>`).join("")}</div>${btn("ko", "우리말 보기", "gray m")}`,
  kword: ({ w }) => `<div class="k-card"><button type="button" class="k-pic" data-say="${attr(w.en)}" aria-label="${w.en} 듣기">${w.e}</button><strong lang="en">${w.en}</strong><p>${w.ko}</p><div class="k-s"><p lang="en">${markWord(w)}</p><p>${w.k}</p>${sayBtn(w.s, { s: 20 })}</div></div>`,
  kpick: (st) => `<p class="pl-l">듣고 그림 찾기</p>${bigSay(st.sentence ? st.w.s : st.w.en, false, "소리를 듣고 그림을 눌러요")}<div class="k-opts">${st.opts.map((o, i) => `<button type="button" class="k-opt" data-act="kpick" data-id="${i}" aria-label="그림 ${i + 1}">${o.e}</button>`).join("")}</div>`,
  kact: ({ act: a }) => `<p class="pl-l">몸으로 하기</p><div class="k-act">${art("ball", "", 160)}<strong lang="en">${a.s}</strong><p>${a.k}</p>${sayBtn(a.s, { s: 24, label: "다시 듣기", cls: "pill" })}</div><p class="note tip">${a.tip}</p>`,
  ksay: ({ say: s }) =>
    `<p class="pl-l">부모님과 한마디</p><h2 class="q">부모님이 묻고 아이가 답해요</h2><div class="chat"><div class="bub"><div><p lang="en">${s.q}</p><p>${s.qk}</p></div>${sayBtn(s.q, { s: 18 })}</div><div class="bub me"><div><p lang="en">${s.a}</p><p>${s.ak}</p></div>${sayBtn(s.a, { s: 18 })}</div></div><p class="note tip">두 번쯤 주고받은 뒤 역할을 바꿔 보세요.</p>`,
  extra: (st) => `<div class="mid-card">${art("watch", "", 160)}<h2>추가 시간이에요</h2><p>헷갈린 문제 ${st.n}개를 한 번 더 풀고 끝내요</p></div>`,
};
const CTA = { word: "외웠어요", point: "문제 풀기", echo: "말했어요", free: "다 말했어요", chat: "다음", article: "다 읽었어요", kword: "다음", kact: "해 봤어요", ksay: "다 했어요", extra: "계속하기" };
const GRADED = new Set(["pick", "pass", "p2", "spell", "order", "call", "kpick"]);

/* ---------- 진행기 ---------- */
function openPlay(cfg) {
  closePlay(true);
  sheetEl.open && sheetEl.close();
  P = { i: 0, ok: 0, q: 0, sec: 0, wrong: [], extra: true, title: "", ...cfg };
  P.count = P.steps.length;
  if (P.browse) P.nth = true;
  playEl.hidden = false;
  document.body.classList.add("playing");
  playEl.className = "play " + (P.cls || "");
  playEl.innerHTML = `<div class="pl-top"><button type="button" class="x" data-act="leave" aria-label="나가기">${I("x", 24)}</button>${P.score ? scoreBoard() : track(P.i / P.count, "", "훈련 진행")}<span class="pl-clock">${P.title}</span></div><div class="pl-main" tabindex="-1"><div class="pl-in"></div></div><div class="pl-foot"></div>`;
  if (!P.routed && !history.state?.play) history.pushState({ play: 1 }, "", location.href);
  lastTick = Date.now();
  clearInterval(P.timer);
  P.timer = setInterval(() => {
    if (!P || document.hidden || P.over) return;
    P.sec++;
    if (P.clock) $(".pl-clock", playEl).textContent = P.title + " " + mmss(P.sec);
  }, 1000);
  showStep();
}
const mmss = (s) => String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(Math.floor(s % 60)).padStart(2, "0");
const scoreBoard = () => `<div class="score" aria-label="점수"><span>우리</span><b class="us">0</b><i>:</i><b class="them">0</b><span>상대</span></div>`;
function closePlay(silent) {
  if (!P) return;
  clearInterval(P.timer);
  clearTimeout(P.fuse);
  stopRecording();
  silence();
  const p = P;
  P = null;
  playEl.hidden = true;
  playEl.innerHTML = "";
  document.body.classList.remove("playing");
  if (!silent) {
    p.onClose?.();
    root.focus({ preventScroll: true });
  }
  return p;
}
function showStep() {
  const st = P.steps[P.i];
  if (!st) return finishSteps();
  silence();
  clearTimeout(P.fuse);
  P.answered = false;
  P.pick = [];
  const box = $(".pl-in", playEl), foot = $(".pl-foot", playEl);
  playEl.dataset.step = st.t;
  box.innerHTML = VIEW[st.t](st);
  box.style.animation = "none";
  void box.offsetWidth;
  box.style.animation = "";
  $(".pl-main", playEl).scrollTop = 0;
  setTrack($(".track", playEl), P.i / P.count);
  if (P.nth) $(".pl-clock", playEl).textContent = `${P.i + 1} / ${P.count}`;
  foot.className = "pl-foot";
  if (P.browse) foot.innerHTML = turns(btn("shout", "콜 듣기", "xl grow"));
  else if (st.t === "call") foot.innerHTML = btn("shout", "콜 듣기", "xl block");
  else if (st.t === "role") foot.innerHTML = btn("role", "시작하기", "xl block");
  else if (st.t === "spell" || st.t === "order") foot.innerHTML = `<div class="two">${btn("undo", "하나 지우기", "gray xl")}${btn("check2", "확인하기", "xl grow", "", "disabled")}</div>`;
  else if (st.t === "card") foot.innerHTML = btn("flipIt", "뜻 보기", "xl block");
  else if (st.t === "tell") foot.innerHTML = btn("told", "말했어요, 확인하기", "xl block");
  else if (!GRADED.has(st.t)) foot.innerHTML = btn("step", (st.t === "point" && P.steps[P.i + 1]?.t !== "pick" ? "다음" : CTA[st.t]) || "다음", "xl block");
  else foot.innerHTML = st.skip ? btn("dunno", "잘 모르겠어요", "gray xl block") : "";
  $(".pl-main", playEl).focus({ preventScroll: true });
  // 화면이 바뀌면 바로 들려준다
  const auto = { word: st.w?.en, card: st.w?.spoken, kword: st.w?.en, kpick: st.sentence ? st.w?.s : st.w?.en, echo: st.s, kact: st.act?.s }[st.t] ?? (st.t === "pick" && (st.listen || st.big) ? st.audio : "");
  if (auto && !P.mute) setTimeout(() => P && P.steps[P.i] === st && !P.answered && speakText(auto, { uk: st.uk ?? st.w?.uk ?? (st.w?.c === 3 || !!st.ask), el: $(".say", box) }), 260);
  P.onStep?.(P);
}
// 하나씩 넘겨 보는 문제의 이전·다음. 가운데에 다른 버튼이 있으면 다음은 회색으로 둔다
const turns = (mid = "") => `<div class="two turns">${btn("turn", "이전", "gray xl", -1, P.i ? "" : "disabled")}${mid}${btn("turn", P.i < P.count - 1 ? "다음" : "마치기", mid ? "gray xl" : "xl", 1)}</div>`;
function nextStep() {
  if (!P) return;
  tick();
  P.i++;
  if (P.stop?.(P)) return finishSteps();
  if (P.i >= P.count && P.extra && P.wrong.length && !P.ex) {
    P.ex = P.fixed = true;
    const again = P.wrong.map((s) => ({ ...s, again: true }));
    P.steps = [...P.steps.slice(0, P.count), { t: "extra", n: again.length }, ...again];
    P.count = P.steps.length;
  }
  showStep();
}
function finishSteps() {
  P.over = true;
  silence();
  if (P.nth) $(".pl-clock", playEl).textContent = "";
  setTrack($(".track", playEl), 1);
  P.onEnd?.(P);
}
// 결과 화면을 같은 창 안에 보여 준다
function showResult(html, foot) {
  playEl.dataset.step = "result";
  const box = $(".pl-in", playEl);
  box.innerHTML = html;
  box.style.animation = "none";
  void box.offsetWidth;
  box.style.animation = "";
  $(".pl-main", playEl).scrollTop = 0;
  const f = $(".pl-foot", playEl);
  f.className = "pl-foot";
  f.innerHTML = foot;
  $(".pl-main", playEl).focus({ preventScroll: true });
}
function grade(ok, st, { title, why = st.why, delay } = {}) {
  if (!P || P.answered) return;
  P.answered = true;
  clearTimeout(P.fuse);
  if (!st.again) {
    P.q++;
    if (ok) P.ok++;
    else P.wrong.push(st);
    if (!P.quiet) logAnswer(ok, st.area);
    P.onGrade?.(ok, st);
    if (st.key) recall2(st, ok);
  } else {
    tick();
    if (!ok) P.fixed = false;
    P.onAgain?.(ok, st);
  }
  save(true);
  if (P.score) {
    const el = $(ok ? ".us" : ".them", playEl);
    el.textContent = +el.textContent + 1;
    el.parentNode.classList.remove("us-in", "them-in");
    void el.offsetWidth;
    el.parentNode.classList.add(ok ? "us-in" : "them-in");
  }
  if (ok && st.quick && !why) {
    const now = P;
    $(".pl-foot", playEl).className = "pl-foot good slim";
    $(".pl-foot", playEl).innerHTML = `<p class="fb-t">${I("circle-check", 22)}맞아요</p>`;
    setTimeout(() => P === now && P.answered && P.steps[P.i] === st && nextStep(), delay || 750);
    return;
  }
  const foot = $(".pl-foot", playEl), last = P.i === P.count - 1 && !(P.extra && P.wrong.length && !P.ex);
  foot.className = "pl-foot " + (ok ? "good" : "bad");
  foot.innerHTML = `<div class="fb"><p class="fb-t">${ok ? I("circle-check", 22) : I("rotate-ccw", 20)}${title || (ok ? "맞아요" : "정답을 확인해요")}</p>${why ? `<p class="fb-w">${why}</p>` : ""}</div>${P.browse ? turns() : btn("step", last ? "결과 보기" : "다음", "xl block")}`;
  $(".btn:last-child", foot).focus({ preventScroll: true });
  // 아래 칸이 올라와도 정답이 가려지지 않게 한다
  $(".opt.right, .line-up, .slots", playEl)?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
}
// 새 단어는 내일부터, 복습 단어는 간격을 늘린다
function recall2(st, ok) {
  if (st.review) recall(st.key, ok);
  else if (P.kind === "day") {
    learned(st.key);
    if (!ok) db.srs[st.key] = [0, dayNo() + 1];
  }
}

/* ---------- 누르기 ---------- */
Object.assign(act, {
  step: () => nextStep(),
  turn(b, d) {
    if (!P || !P.steps[P.i + +d]) return P && +d > 0 && leavePlay();
    tick();
    P.i += +d;
    showStep();
  },
  leave() {
    if (!P) return;
    if (P.over || P.keep || P.browse || P.i === 0) return leavePlay();
    sheet("그만 풀까요?", `<p>지금 나가면 여기까지 푼 문제는 저장되지 않아요.</p><div class="two">${btn("close", "계속 풀기", "gray xl")}${btn("leaveNow", "나가기", "xl grow")}</div>`);
  },
  leaveNow() {
    sheetEl.close();
    leavePlay();
  },
  pick(b, id) {
    const st = P?.steps[P.i];
    if (!st || P.answered) return;
    id = +id;
    const ok = id === st.a, box = $(".pl-in", playEl);
    silence();
    clearTimeout(P.fuse);
    $$(".opt", box).forEach((o, i) => {
      o.disabled = true;
      if (P.blind) o.classList.toggle("picked", i === id);
      else o.classList.add(i === st.a ? "right" : i === id ? "wrong" : "dim");
    });
    if (P.blind) {
      P.answered = true;
      P.q++;
      if (ok) P.ok++;
      P.marks.push(ok ? 1 : 0);
      tick();
      save(true);
      const now = P;
      return void setTimeout(() => P === now && nextStep(), 320);
    }
    $$(".hole", box).forEach((h) => {
      if (st.after && h.closest(".q")) h.outerHTML = `<mark>${st.after.f || st.after.en}</mark>`;
      else if (st.fill && h.closest(".q")) h.outerHTML = `<mark>${st.opts[st.a]}</mark>`;
    });
    $(".q-sub", box)?.removeAttribute("hidden");
    if (st.t !== "pass") $(".hear-t", box)?.remove();
    if (st.listen && st.t === "pick" && st.after) $(".hear p", box).innerHTML = `<span lang="en">${st.after.s}</span>`;
    else if (st.listen && st.t === "pick") $(".hear p", box).innerHTML = `<span lang="en">${st.listen}</span>`;
    if (st.t === "pass" && st.last) $(".tr", box)?.removeAttribute("hidden");
    if (st.t === "pass" && st.listen && innerWidth >= 1000) $(".scr", box).open = true;
    if (st.t === "p2") $(".hear p", box).innerHTML = `<span lang="en">${st.s}</span><br>${st.k}`;
    box.classList.add("solved");
    setTimeout(() => box.classList.remove("solved"), 0);
    playEl.dataset.step += " done";
    if (st.t === "call") {
      playPitch($(".pitch", box), st.c);
      $(".fuse", box).hidden = true;
      return grade(ok, st, { title: `${st.c.en} ${st.c.ko}`, why: st.c.why });
    }
    if (st.sayRight) speakText(st.opts[st.a], { uk: !!st.uk });
    grade(ok, st);
  },
  told() {
    const st = P.steps[P.i], a = $(".tell-a", playEl);
    a.hidden = false;
    speakText(st.s, { el: $(".say", a) });
    $(".pl-foot", playEl).innerHTML = btn("step", "다음", "xl block");
  },
  dunno() {
    const st = P.steps[P.i];
    if (P.answered) return;
    P.answered = true;
    P.marks?.push(0);
    P.q++;
    nextStep();
  },
  kpick(b, id) {
    const st = P?.steps[P.i];
    if (!st || P.answered) return;
    const ok = st.opts[+id] === st.w, box = $(".pl-in", playEl);
    if (!ok && !st.tried) {
      // 유치부는 한 번 더 듣고 다시 고른다
      st.tried = true;
      b.classList.add("wrong");
      b.disabled = true;
      return speakText(st.sentence ? st.w.s : st.w.en, { el: $(".say", box) });
    }
    $$(".k-opt", box).forEach((o, i) => {
      o.disabled = true;
      if (st.opts[i] === st.w) o.classList.add("right");
    });
    speakText(st.w.en, {});
    grade(ok && !st.tried, st, { title: `${st.w.en} ${st.w.ko}`, why: "" });
  },
  tile(b, id) {
    const st = P?.steps[P.i];
    if (!st || P.answered || b.disabled) return;
    P.pick.push(+id);
    b.disabled = true;
    drawSpell(st);
  },
  tok(b, id) {
    const st = P?.steps[P.i];
    if (!st || P.answered) return;
    if (b.closest(".line-up")) P.pick = P.pick.filter((x) => x !== +id);
    else P.pick.push(+id);
    drawOrder(st);
  },
  undo() {
    const st = P?.steps[P.i];
    if (!st || P.answered || !P.pick.length) return;
    P.pick.pop();
    st.t === "spell" ? drawSpell(st) : drawOrder(st);
  },
  check2() {
    const st = P?.steps[P.i];
    if (!st || P.answered) return;
    const box = $(".pl-in", playEl);
    if (st.t === "spell") {
      const ok = P.pick.map((i) => st.tiles[i]).join("") === st.tail;
      $$(".slots i:not(.fix)", box).forEach((el, i) => {
        el.textContent = st.tail[i];
        el.className = ok ? "good" : "bad";
      });
      $$(".tile", box).forEach((t) => (t.disabled = true));
      $(".q-sub", box).innerHTML = markWord(st.w);
      speakText(st.w.en, { uk: st.w.uk });
      grade(ok, st, { title: ok ? "맞아요" : `정답은 ${st.w.en}`, why: st.w.k });
    } else {
      const ok = rightLine(st, P.pick);
      $(".line-up", box).classList.add(ok ? "good" : "bad");
      $$(".tile", box).forEach((t) => (t.disabled = true));
      if (!ok) $(".line-up", box).innerHTML = `<span class="ans">${st.s}</span>`;
      speakText(st.s, { uk: st.uk });
      grade(ok, st, { why: ok ? "" : "초록색 문장이 정답이에요. 소리를 듣고 한 번 따라 말해요." });
    }
  },
  shout() {
    const st = P.steps[P.i], box = $(".pl-in", playEl);
    $(".shout", box).hidden = $(".later", box).hidden = $(".fuse", box).hidden = false;
    $(".pl-foot", playEl).innerHTML = P.browse ? turns() : "";
    speakText(st.c.en, { uk: true, el: $(".shout .say", box) });
    const secs = db.me?.stage === "E1" ? 12 : 8;
    $(".fuse i", box).style.animationDuration = secs + "s";
    $(".later", box).scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
    const now = P;
    P.fuse = setTimeout(() => {
      if (P !== now || P.answered) return;
      $$(".opt", box).forEach((o, i) => ((o.disabled = true), o.classList.add(i === st.a ? "right" : "dim")));
      $(".fuse", box).hidden = true;
      playPitch($(".pitch", box), st.c);
      grade(false, st, { title: `시간이 지났어요. ${st.c.en} ${st.c.ko}`, why: st.c.why });
    }, secs * 1000);
  },
  role() {
    const st = P.steps[P.i], box = $(".pl-in", playEl), wait = $(".bub.me.wait:not([hidden])", box);
    if (wait) {
      wait.classList.remove("wait");
      tick();
      const line = st.k.lines[+wait.dataset.i][0];
      const more = roleNext(st, box);
      if (!more) {
        speakText(line, { uk: true });
        $(".pl-foot", playEl).innerHTML = btn("step", "다음", "xl block");
      } else speakText(line, { uk: true, done: () => more() });
      return;
    }
    roleNext(st, box)?.();
  },
  ko(b) {
    const list = $$(".ko", b.closest(".pl-in, .lesson, .article")), show = list[0]?.hidden;
    list.forEach((k) => (k.hidden = !show));
    b.textContent = show ? "우리말 숨기기" : "우리말 보기";
  },
});
// 상대 대사를 보여 주고 내 차례를 연다. 남은 대사가 없으면 null
function roleNext(st, box) {
  const hid = $$(".bub[hidden]", box);
  if (!hid.length) return null;
  const show = hid.slice(0, hid[0].classList.contains("me") ? 1 : 2), mine = show.find((b) => b.classList.contains("me"));
  return () => {
    if (!P || P.steps[P.i] !== st) return;
    show[0].hidden = false;
    const openMine = () => {
      if (!P || P.steps[P.i] !== st) return;
      if (mine) mine.hidden = false;
      (mine || show[0]).scrollIntoView({ block: "center", behavior: calm() ? "auto" : "smooth" });
      $(".pl-foot", playEl).innerHTML = mine ? btn("role", "말했어요, 확인하기", "xl block") : btn("step", "다음", "xl block");
    };
    $(".pl-foot", playEl).innerHTML = "";
    if (show[0] === mine) return openMine();
    let went = false;
    const once = () => went || ((went = true), openMine());
    speakText(st.k.lines[+show[0].dataset.i][0], { uk: true, el: $(".say", show[0]), done: once });
    setTimeout(once, 900 + st.k.lines[+show[0].dataset.i][0].length * 75);
  };
}
function drawSpell(st) {
  const box = $(".pl-in", playEl);
  $$(".slots i:not(.fix)", box).forEach((el, i) => (el.textContent = P.pick[i] === undefined ? "" : st.tiles[P.pick[i]]));
  $$(".tile", box).forEach((t, i) => (t.disabled = P.pick.includes(i)));
  $("[data-act=check2]", playEl).disabled = P.pick.length < st.tail.length;
}
function drawOrder(st) {
  const box = $(".pl-in", playEl), up = $(".line-up", box);
  const full = P.pick.length === st.toks.length, tile = (n) => `<button type="button" class="tile up" data-act="tok" data-id="${n}">${st.toks[n]}</button>`;
  up.innerHTML = P.pick.length ? P.pick.map((n, i) => (full && i === P.pick.length - 1 ? `<span class="end">${tile(n)}${st.end}</span>` : tile(n))).join("") : '<span class="ph">아래 낱말을 차례로 눌러요</span>';
  $$(".tiles .tile", box).forEach((t) => (t.disabled = P.pick.includes(+t.dataset.id)));
  $("[data-act=check2]", playEl).disabled = P.pick.length < st.toks.length;
}
function leavePlay() {
  const routed = P?.routed;
  if (P?.keep && !P.over && P.i > 0) toast(P.note || "여기까지 저장했어요. 이어서 할 수 있어요");
  if (routed) {
    const to = P.back || "today";
    closePlay();
    exitTo(to);
  } else history.back();
}
window.addEventListener("popstate", () => {
  if (P && !P.routed) closePlay();
});
document.addEventListener("keydown", (e) => {
  if (!P || sheetEl.open || e.ctrlKey || e.metaKey || e.altKey || /input|textarea|select/i.test(e.target.tagName)) return;
  if (/^[1-5]$/.test(e.key)) $$(".opt:not(:disabled), .k-opt:not(:disabled)", playEl).find((b) => +b.dataset.id === +e.key - 1)?.click();
  else if (e.key === "Escape") act.leave();
  else if (e.key === "Backspace") act.undo();
  else if (P.browse && /^Arrow(Left|Right)$/.test(e.key)) $(`[data-act=turn][data-id="${e.key === "ArrowLeft" ? -1 : 1}"]:not(:disabled)`, playEl)?.click();
  else if (e.key === "Enter" && !e.target.closest("button, a, summary")) ($("[data-act=shout]", playEl) || $(".pl-foot .btn:not(:disabled):last-child", playEl))?.click();
});

/* ---------- 하루 훈련 ---------- */
async function startHalf(pos) {
  const { n, half } = posInfo(pos), me = db.me, id = planId(), isNext = run().pos === pos;
  const s = db.sess?.id === id && db.sess.pos === pos ? db.sess : null;
  const seed = s?.seed ?? Math.floor(Math.random() * 1e9);
  const steps = half ? secondHalf(n, rng(seed)) : firstHalf(n, rng(seed));
  const at = s && s.i < steps.length ? s : null;
  openPlay({
    kind: "day", routed: true, keep: true, clock: me.stage !== "K", title: me.stage === "K" ? "" : half ? "후반" : "전반", cls: me.stage === "K" ? "kids" : "",
    steps, i: at?.i || 0, ok: at?.ok || 0, q: at?.q || 0, sec: at?.sec || 0, wrong: (at?.wrong || []).map((i) => steps[i]).filter(Boolean),
    onStep(p) {
      if (p.ex) return;
      db.sess = { v: 1, id, pos, seed, i: p.i, ok: p.ok, q: p.q, sec: p.sec, wrong: p.wrong.map((w) => p.steps.indexOf(w)).filter((i) => i >= 0) };
      save();
    },
    // 다른 창에서 이 하프를 더 풀었으면 그 자리로 옮기고, 이미 마쳤거나 커리큘럼을 바꿨으면 오늘 훈련으로 나간다
    onSync(p) {
      const now = db.sess;
      if (planId() !== id || (isNext && run().pos !== pos)) return caughtUp();
      if (!p.ex && now?.id === id && now.pos === pos && (now.seed !== seed || now.i !== p.i)) render();
    },
    onEnd: (p) => endHalf(p, pos),
  });
  if (at) toast("멈춘 곳부터 이어 가요");
}
function endHalf(p, pos) {
  const r = run(), { n, half, w } = posInfo(pos), me = db.me, day = dayPlan(n), first = !r.done[pos];
  if (half === 0) day.words.forEach((x) => learned(x.key));
  r.done[pos] = [dayNo(), p.q, p.ok, Math.round(p.sec)];
  if (pos === r.pos) r.pos++;
  if (first) dayLog().h++;
  if (half && day.second.k === "talk" && day.second.ref.u !== undefined && !p.wrong.length) mark("done", day.second.ref.u, true);
  if (half && day.second.k === "news" && !p.wrong.length && !(db.news || []).includes(day.second.i)) db.news = [...(db.news || []), day.second.i];
  db.sess = null;
  save(true);
  const did = halvesOn(), goal = target(), full = did >= goal;
  const kid = me.stage === "K", next = run().pos;
  const learnedLine = half ? secondTitle(day.second)[1] : day.words.map((x) => x.en).join(", ");
  const stats = `<dl class="stats"><div><dt>맞힌 문제</dt><dd>${p.ok}<small>/${p.q}</small></dd></div><div><dt>걸린 시간</dt><dd>${Math.max(1, Math.round(p.sec / 60))}<small>분</small></dd></div><div><dt>연속 훈련</dt><dd>${streak()}<small>일</small></dd></div></dl>`;
  if (!full && half === 0)
    return showResult(
      `<div class="mid-card">${art(kid ? "ball" : "whistle", "", 160)}<h2>${kid ? "단어 놀이를 마쳤어요" : "전반이 끝났어요"}</h2><p>${kid ? "이제 몸으로 해 볼 차례예요" : "후반에는 " + josa(secondTitle(day.second)[0], "을를") + " 해요"}</p>${stats}</div>`,
      `<div class="two">${btn("later", "나중에 이어 하기", "gray xl")}${btn("half", kid ? "이어서 하기" : "후반 시작하기", "xl grow", next)}</div>`,
    );
  const weekEnd = half === 1 && n % DAYS === DAYS - 1;
  const title = next >= TOTAL ? "시즌을 완주했어요" : full ? "오늘 훈련을 마쳤어요" : "후반까지 마쳤어요";
  showResult(
    `<div class="full"><img class="win" src="./assets/3d/win.webp" width="344" height="527" alt=""><div class="full-t"><h2>${title}</h2><p${half ? "" : ' lang="en"'}>${learnedLine}</p>${stats}${weekEnd ? `<a class="row soft" href="#weekend/${w}"><span class="row-i">${art("medal", "", 40)}</span><span class="row-t"><b>${w + 1}주차 주말 경기가 열렸어요</b><small>${weekendSize()}문제로 이번 주를 정리해요</small></span><span class="row-e">${chev}</span></a>` : ""}</div></div>`,
    next >= TOTAL ? btn("toPlan", "다음 시즌 보기", "xl block") : `<div class="two">${btn("half", "더 훈련하기", "gray xl", next)}${btn("later", "확인", "xl grow")}</div>`,
  );
}
function caughtUp() {
  act.later();
  toast("다른 창에서 저장한 기록을 불러왔어요");
}
Object.assign(act, {
  half(b, id) {
    const pos = +id;
    closePlay(true);
    swap("match/" + pos);
  },
  later() {
    closePlay(true);
    exitTo("today");
  },
  toPlan() {
    closePlay(true);
    exitTo("plan");
  },
});

/* ---------- 주말 경기: 11문제, 유치부는 10문제 ---------- */
const weekendSize = () => (db.me?.stage === "K" ? 10 : 11);
function startWeekend(w) {
  const id = planId(), r = rng(Math.floor(Math.random() * 1e9)), days = [0, 1, 2, 3, 4].map((d) => dayPlan(w * DAYS + d));
  let steps;
  if (db.me.stage === "K") {
    const all = window.LEVELS.K.weeks.flatMap((x) => x.days).flatMap((d) => d.w), W = days.flatMap((d) => d.words);
    steps = shuffle(W, r).slice(0, weekendSize()).map((x, i) => ({ t: "kpick", w: x, sentence: i % 2 === 1, opts: shuffle([x, ...shuffle(all.filter((y) => y.en !== x.en && y.e !== x.e), r).slice(0, 2)], r), key: x.key, area: "listen" }));
  } else {
    const W = shuffle(days.flatMap((d) => d.words), r), q = (x) => ({ ...x, review: true });
    const p = days.map((d) => d.second).filter((s) => s.k === "p").map((s) => pSteps(s.p, r)[1]);
    steps = [
      ...W.slice(0, 4).map((x) => q(qMean(x, poolOf(x), r))),
      ...W.slice(4, 8).filter(hasWord).map((x) => q(qGap(x, poolOf(x), r))),
      ...W.slice(8, 10).map((x) => q(qHear(x, W, r))),
      ...p.slice(0, 2),
      ...W.slice(10, 16).map((x) => q(qMean(x, poolOf(x), r))),
    ].slice(0, weekendSize());
  }
  openPlay({
    kind: "weekend", routed: true, score: true, extra: false, title: "", steps, cls: db.me.stage === "K" ? "kids" : "",
    onSync: () => planId() !== id && caughtUp(),
    onEnd(p) {
      const us = p.ok, them = p.q - p.ok, before = run().wk[w];
      if (!before || before[0] < us) run().wk[w] = [us, them, dayNo()];
      save(true);
      const [end, title, text] = weekendEnd(us, them, w);
      showResult(
        `<div class="full"><img class="win" src="./assets/3d/${end === "win" ? "win" : "duo"}.webp" width="344" height="527" alt=""><div class="full-t"><p class="final"><b>${us}</b><i>:</i><b>${them}</b></p><h2>${title}</h2><p>${text}</p></div></div>`,
        end === "draw" ? `<div class="two">${btn("later", "확인", "gray xl")}${btn("rematch", "한 번 더 뛰기", "xl grow", w)}</div>` : `<div class="two">${btn("rematch", "한 번 더 뛰기", "gray xl", w)}${btn("later", "확인", "xl grow")}</div>`,
      );
    },
  });
}
// 점수에 맞는 결과: [결과, 제목, 설명]
function weekendEnd(us, them, w) {
  if (us > them) return ["win", `${w + 1}주차 경기에서 이겼어요`, "이번 주에 배운 말이 몸에 붙었어요"];
  if (us === them) return ["draw", "비겼어요!", "이번 주에 배운 말을 절반이나 맞혔어요.<br>한 번 더 도전해 볼까요?"];
  return ["lose", "다음에 다시 도전해요", db.me.stage === "K" ? "틀린 그림은 부모님과 한 번 더 찾아봐요" : "틀린 단어는 내일 훈련에서 다시 나와요"];
}
act.rematch = (b, id) => {
  closePlay(true);
  startWeekend(+id);
};

/* ---------- 짧은 문제 모음(수업 확인, 단어 시험, 콜, 토익 등) ---------- */
function quiz(steps, cfg = {}) {
  if (!steps.length) return toast("풀 문제가 없어요");
  openPlay({ steps, extra: true, ...cfg, onEnd: (p) => (cfg.onEnd ? cfg.onEnd(p) : quizDone(p, cfg)) });
}
function quizDone(p, { doneTitle = "다 풀었어요", doneText = "", ico = "medal", foot } = {}) {
  showResult(
    `<div class="mid-card">${art(ico, "", 160)}<h2>${doneTitle}</h2><p>${doneText || (p.ok === p.q ? "모두 맞혔어요" : `${p.q}문제 가운데 ${p.ok}문제를 맞혔어요`)}</p></div>`,
    foot || btn("leave", "확인", "xl block"),
  );
}
