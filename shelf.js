"use strict";
/* 수업, 단어장, 문제은행이 함께 쓰는 자료와 차례 */
const order = [[33,34,1,2,35,36,37,38,0],[39,40,3,41,4,5,42,43,44],[6,45,7,46,8,47,48,49,50],[9,10,11,51,52,53,54,55,56],[57,12,13,58,59,60,61,62,14],[63,64,65,66,67,15,16,17,68],[18,19,20,69,70,71,72,73,74]];
const pictures = {"apple":"🍎","banana":"🍌","orange":"🍊","grape":"🍇","bread":"🍞","milk":"🥛","egg":"🥚","cake":"🍰","cat":"🐱","dog":"🐶","fish":"🐟","rabbit":"🐰","tiger":"🐯","monkey":"🐵","elephant":"🐘","lion":"🦁","book":"📕","pencil":"✏️","bag":"🎒","hat":"🧢","ball":"⚽","clock":"🕘","car":"🚗","bus":"🚌","moon":"🌙","sun":"☀️","rain":"🌧️","tree":"🌳","hand":"✋","ear":"👂","nose":"👃","foot":"🦶","eye":"👁️","red":"🔴","blue":"🔵","yellow":"🟡","green":"🟢","one":"1️⃣","two":"2️⃣","three":"3️⃣"};
// 수업 id 순서대로 쓰는 예시 답안(0~74)
const examples = [
  "A, apple. B, bag.",
  "My pen is blue.",
  "One, two, three, four, five.",
  "I'm Jun. I'm a student.",
  "Do you like apples?",
  "The book is on the desk. It's in my bag. It's under the chair.",
  "Not bad. How about you?",
  "Can I get some milk and a sandwich, please?",
  "Let's meet at four on Friday.",
  "Go straight past the library. Then turn right.",
  "I visited my cousin and played a game.",
  "Could you speak more slowly, please?",
  "I have a piano lesson on Friday. Would you mind meeting on Saturday instead?",
  "I started painting in March. I've been painting since March.",
  "The drop box is closed, so please return all books at the desk before noon.",
  "Being busy can feel productive, yet finishing important work is what counts.",
  "A bus schedule is easier to read when it shows just the stops and times we need.",
  "Hiding seeds in many locations reduces the risk of losing the entire supply at once.",
  "If fewer people had switched to cars, traffic might have moved faster.",
  "Our school garden, which opened last spring, is run by student volunteers.",
  "We could compare the groups' motivation before the workshop.",
  "Hi, I'm Sam. Welcome to the team!",
  "Where's the ball?",
  "I play as a midfielder.",
  "Let's warm up together.",
  "To feet, please! There's a defender behind me. / Into space! It's open in front of me.",
  "Time! You've got space.",
  "Wait for me. Don't press yet!",
  "Away! Clear it!",
  "We leave at six. Please be here by five forty.",
  "We could play a short pass inside and switch from there.",
  "We were slow to react in the first half, but we won more second balls after the break.",
  "If their full-back stays wide, we could play through the middle, but we might lose the ball in a crowded area.",
  "Good morning, Mom!",
  "Woof, woof! It's a dog.",
  "Nose. Ear. Nose. Ear.",
  "A big chair and a small cup.",
  "An orange, please.",
  "Good night, Teddy!",
  "Cap. Cape. Cap. Cape.",
  "Cat, mat, hat. They all end in A, T.",
  "I'm ten years old.",
  "Can I borrow a ruler?",
  "It's sunny and warm.",
  "This is my book. That's Mina's bag.",
  "I can sing, but I can't dance.",
  "How much is this pen? It's a thousand won.",
  "My friend is reading a book.",
  "I'd like some rice and soup for dinner.",
  "I go swimming on Sundays.",
  "Please bring a water bottle tomorrow.",
  "I'm going to visit my aunt. We're going to bake bread. What are you going to do?",
  "My pencil is longer than my pen.",
  "I always brush my teeth. I sometimes walk to school. I never skip breakfast.",
  "I'd rather stay home because it's raining.",
  "The bakery is between the bank and the library.",
  "Thank you for the photos. They made me feel like I was there.",
  "The girls by the windows play the violin.",
  "I study English to talk to friends around the world.",
  "I enjoy drawing and playing the guitar.",
  "These trees were planted by local students.",
  "I have a cousin who makes short films.",
  "If it snows, I'll stay home. Otherwise, I'll ride my bike.",
  "Because Lina had missed the bus, she decided to walk.",
  "If the trail were safer, more children might use it.",
  "We noticed the stars only after the lights went out.",
  "The climate of the coast is milder than the climate of the mountains.",
  "They charge a dollar for each bag. I charge my phone at night.",
  "Community gardens let people share both materials and knowledge.",
  "The new pass carries the owner's photo. This is the change that prevents sharing.",
  "She noticed a pattern, turned the pots, and observed the new growth.",
  "The number has doubled. People visit the garden.",
  "A low doorway makes visitors slow down and look up.",
  "An empty seat at last night's concert cannot be sold today.",
  "For some students, drawing a diagram may help with certain texts.",
];
// 수업 id 순서대로 쓰는 핵심 표현: [표현, 뜻, 관련 단어 id]
const phrases = [
  ["A is for","A로 시작하는 단어는",[0,1]],
  ["What color","무슨 색",[793,51]],
  ["How many","몇 개",[28,0]],
  ["Nice to meet you.","만나서 반가워.",[13,126]],
  ["Do you like ...?","…을 좋아하니?",[46,1915,1784]],
  ["under the desk","책상 아래에",[83,59,82]],
  ["How’s it going?","요즘 어떻게 지내?",[2193,1439]],
  ["For here or to go?","드시고 갈 건가요, 가져갈 건가요?",[2427,121]],
  ["Let's meet at six.","6시에 만나자.",[2840,126,2545]],
  ["at the light","신호등에서",[84,106,2913,107]],
  ["go for a walk","산책하다",[30,32,74]],
  ["say that again","다시 말하다",[133,93,102]],
  ["Would you mind ...?","…해도 괜찮을까요?",[1906]],
  ["since last spring","지난봄부터",[1768,2539,2629]],
  ["before noon","정오 전에",[84,2333,87]],
  ["what matters","중요한 것",[2441,1821]],
  ["leave out","생략하다",[1807,1033]],
  ["at once","한꺼번에",[1527,2466,2382]],
  ["switch from A to B","A에서 B로 바꾸다",[236,2880,677]],
  ["a first draft","초고",[1097]],
  ["from the outset","처음부터",[470,2447,2798]],
  ["Welcome to the team!","우리 팀에 온 걸 환영해!",[253]],
  ["By the goal.","골대 옆에.",[244,242]],
  ["play as a winger","윙어로 뛰다",[260,259]],
  ["face each other","서로 마주 보다",[266]],
  ["to feet","발밑으로",[280,270]],
  ["Man on!","뒤에 상대가 붙었어!",[295,296]],
  ["Cover me!","뒤를 맡아 줘!",[281,282]],
  ["Keeper's ball!","골키퍼가 처리할게!",[256,276]],
  ["by five forty","5시 40분까지",[]],
  ["the far side","공과 멀리 떨어진 반대편",[260,285]],
  ["after half-time","하프타임 이후에",[293,241]],
  ["provided someone covers","누군가 커버해 준다면",[258,284,280]],
  ["Good morning!","좋은 아침이야!",[71,120]],
  ["It's a cat.","고양이야.",[2,3]],
  ["clap your hands","손뼉을 치다",[1966,755,1490]],
  ["big or small","큰가요, 작은가요?",[53,54,1143]],
  ["A banana, please.","바나나 주세요.",[0,503]],
  ["See you tomorrow!","내일 보자!",[1952,75]],
  ["cap and cape","모자와 망토",[671,673]],
  ["on a mat","매트 위에",[2,7]],
  ["eight years old","여덟 살",[1135,3085]],
  ["Can I borrow ...?","…을 빌려도 될까?",[86,2088,1746]],
  ["sunny but cold","맑지만 추운",[3020,785]],
  ["my sister's","내 여자 형제의 것",[1,63]],
  ["I can't dive.","다이빙을 못 해.",[2742,1076]],
  ["How much is ...?","…은 얼마인가요?",[1969,2824]],
  ["draw a picture","그림을 그리다",[1101,2112]],
  ["I'd like ...","…을 원해요.",[69,2597]],
  ["on Saturdays","토요일마다",[2136,2787]],
  ["bring your lunch","점심 도시락을 가져오다",[626,69,2059]],
  ["be going to","…할 계획이다",[3026,2989]],
  ["heavier than","…보다 무거운",[607,1514,2801]],
  ["How often","얼마나 자주",[1999,39,538]],
  ["I'd rather walk.","차라리 걷고 싶어.",[93,2287]],
  ["between A and B","A와 B 사이에",[109,556,76]],
  ["Thanks for ...","…해 줘서 고마워.",[2111,532,122]],
  ["by the windows","창가에",[3057,2983,42]],
  ["manage to","어떻게든 …해 내다",[1125,691,2880]],
  ["read aloud","소리 내어 읽다",[392,89,137]],
  ["were planted","심어졌다",[19,2629,1772]],
  ["a friend who ...","…하는 친구",[61,2333,558]],
  ["if it rains","비가 온다면",[17,75,206]],
  ["having missed the bus","버스를 놓친 뒤에",[1873,93,984]],
  ["if the trail were shorter","산책로가 더 짧다면",[2879,203,159]],
  ["only after","…하고 나서야 비로소",[1971,2641,11]],
  ["that of the mountains","산지의 기후",[766,779,1903]],
  ["charge a fee","요금을 청구하다",[718,1276]],
  ["as well as","…뿐만 아니라",[2466,353,2500]],
  ["the owner's photo","소유자의 사진",[90,204,118]],
  ["to test this idea","이 생각을 검증하기 위해",[1971,11,362]],
  ["the number of","…의 수",[1977,2989,1092]],
  ["guide what people notice","사람들이 무엇에 주목할지 이끌다",[1924,2075,2978]],
  ["unused capacity","쓰지 않은 공급 여력",[2458,2668,2840]],
  ["might depend on","…에 따라 달라질지도 모른다",[1033,1101,1014]],
];
// 축구 용어 참고 자료: [이름, 주소]
const footballSources = {
  PL: ["Premier League · 포지션과 대형","https://www.premierleague.com/en/news/4243787/the-4-4-2-football-tactics-explained"],
  IFAB: ["IFAB · 경기 규칙과 용어","https://theifab.com/laws/latest/glossary/football-terms/"],
  FIFA: ["FIFA · 소규모 훈련","https://www.fifatrainingcentre.com/en/practice/grassroots/12-to-15/use-the-numerical-advantage.php"],
  PASS: ["FIFA · 패스와 볼 배급","https://www.fifatrainingcentre.com/en/resources-tools/football-language/in-possession/distributing-the-ball/index.php"],
  UEFA: ["UEFA · 전술 분석","https://www.uefa.com/uefachampionsleague/news/0282-1839121e5648-4e3e6286e1b8-1000--tactical-talking-points/"],
  DEF: ["FIFA · 비소유 수비","https://www.fifatrainingcentre.com/en/resources-tools/football-language/out-of-possession/index.php"],
  CALL: ["Soccer Coach Weekly · 패스할 때의 콜","https://www.soccercoachweekly.net/tactics/info-on-the-pass"],
  REPORT: ["Premier League · 경기 기사","https://www.premierleague.com/en/news/4437115/mateta-hat-trick-denies-bournemouth-victory-in-six-goal-thriller"],
  OPTA: ["Opta · 경기 기록 해설","https://theanalyst.com/articles/opta-football-stats-definitions"],
};
const extra = [["Which letter comes after A?","B","C","D"],["Which number comes after three?","four","two","one"],["What color is grass usually?","green","red","blue"],["She ___ a student.","is","am","are"]];

/* ---------- 수업 차례 ---------- */
for (const u of units.slice(75)) if (u.c !== 3) order[u.l].push(u.id);
const paths = order.map((ids) => ids.map((i) => units[i])),
  general = paths.flat();
const unitsFoot = () => footballOrder;
const school = ["유치원", "초등 1·2", "초등 3·4", "초등 5·6", "중학교", "고등학교", "수능 실전"];
const focus = ["소리와 그림", "파닉스와 첫 문장", "질문과 대답", "대화와 짧은 글", "문장 구조와 문법", "구문과 논리 독해", "유형별 문제 풀이"];
const goals = [
  "영어 소리를 듣고 그림을 고르거나 몸짓으로 답해요",
  "글자와 소리를 잇고 짧은 문장을 읽어요",
  "익숙한 주제로 묻고 내 말로 대답해요",
  "약속과 계획을 의논하고 짧은 메모를 써요",
  "주어와 동사를 찾고 시간을 바꿔 문장을 만들어요",
  "복잡한 문장을 나눠 읽고 근거를 찾아 요약해요",
  "듣기와 독해에서 선택지를 비교하고 근거를 설명해요",
];
const groupNames = [
  ["기본 수업", "몸으로 듣기", "생활 표현"],
  ["기본 수업", "소리와 철자", "소리에서 문장으로"],
  ["기본 수업", "일상 질문", "상황별 대화"],
  ["기본 수업", "대화와 계획", "생활문 읽기"],
  ["기본 수업", "핵심 문법", "문장 확장"],
  ["기본 수업", "심화 문법", "고급 구문"],
  ["기본 수업", "수능 어법", "장문 독해"],
];
const listFor = (u) => (u.c === 3 ? footballOrder : paths[u.l]);
const nextFor = (u) => {
  const list = u.c === 3 ? footballOrder : general;
  return list[list.indexOf(u) + 1];
};
// 문법 단원이나 긴 글 목록에서 연 수업은 그 화면으로 되돌아간다
const backFor = (u) => from?.match(/^#(grammar\/\d+|exam\/long)$/)?.[1] || (u.c === 3 ? "football" : "stage/" + u.l);
const countDone = (list) => list.filter((u) => has("done", u.id)).length;
// 이어서 들을 수업: 최근 수업, 레벨 테스트 결과, 고른 단계 순서로 찾는다
const nextLesson = () => {
  const r = units[db.recent];
  if (r && r.c !== 3 && !has("done", r.id)) return r;
  const from = r?.l ?? db.level ?? (db.me ? STAGES[db.me.stage].lv : 0);
  return paths.slice(from).flat().find((u) => !has("done", u.id)) || general.find((u) => !has("done", u.id));
};
// 확인 문제: [질문, 정답, 오답, 오답, 문제 번호]
function questions(u) {
  const pool = listFor(u).filter((a) => a.id !== u.id),
    id = u.id * 2 + (u.id >= 33 ? 4 : 0),
    list = [
      [u.q, u.y, u.x, u.z, id],
      u.q2 ? [...u.q2, id + 1] : [u.a + "\n이 문장에 가장 가까운 뜻은?", u.ak, pool[0].ak, pool[1].ak, id + 1],
    ];
  if (u.id < 4) list.push([...extra[u.id], 66 + u.id]);
  return list;
}
const unitOf = new Map(units.flatMap((u) => questions(u).map((q) => [q[4], u])));
const allq = units.flatMap(questions);

/* ---------- 단어장 ---------- */
const scopes = {
  3: ["축구 용어", "포지션부터 기사 표현까지 9개 주제를 15개씩 익혀요"],
  all: ["전체", "초등, 중·고등, 고등 확장 순서로 외워요"],
  5: ["그림 단어", "글자를 몰라도 그림으로 익혀요"],
  0: ["초등", "하루 20개씩 40일이면 모두 만나요"],
  1: ["중·고등 공통", "하루 20개씩 60일이면 모두 만나요"],
  2: ["고등 확장", "고등 독해에 필요한 단어를 하루 20개씩 50일 동안 익혀요"],
  4: ["생활 표현", "교과 단어의 관련 단어와 생활 표현을 모았어요"],
};
const scopeOrder = ["3", "all", "5", "0", "1", "2", "4"];
const pictureWords = Object.keys(pictures).map((k) => words.find((w) => w.c !== 3 && w.en === k));
const bandWords = (i) => {
  i = String(i);
  if (i === "5") return pictureWords;
  if (i === "3") return words.filter((w) => w.band === 3).sort((a, b) => a.day - b.day || a.seq - b.seq);
  if (i === "all") return [0, 1, 2, 4].flatMap((b) => words.filter((w) => w.band === b));
  return words.filter((w) => w.band === +i);
};
const MOE = "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=141&boardSeq=93458&lev=0&page=1&s=moe&searchType=null&statusYN=W";
const spelled = { livingroom: "living room", oversea: "overseas", advertize: "advertise" };

/* ---------- 문제은행 ---------- */
const poolFor = (id) =>
  exam
    .map((_, i) => i)
    .filter((i) => {
      if (id === 0) return i < 12;
      if (id <= 3) return i >= 12 + (id - 1) * 45 && i < 12 + id * 45;
      if (id >= 10) return exam[i].lesson === id && exam[i].group === "장문";
      return exam[i].group === ["듣기", "문법", "장문", "독해"][id - 4];
    });
const bankLabel = (id) => (id === 0 ? "미니 모의고사" : id < 4 ? "모의고사 " + id + "회" : id >= 10 ? units[id].t : ["듣기", "심화 문법", "장문 독해", "유형별 독해"][id - 4]);
const bankTopics = ["", "지도와 소음, 무대 연습, 공유 공구", "번역과 추리, 강변의 기억, 열의 이동", "대기 시간, 아이디어 회의, 성과 측정"];

/* ---------- PDF 교재: [파일, 이름, 설명, 쪽수] ---------- */
const pdfs = {
  "단계별 교재": school.map((n, i) => ["level-" + i, n, focus[i] + " 30강", 33]),
  "축구 교재": [
    ["football", "축구 영어", `현지 회화 ${footballOrder.length + talks.length}강 가운데 핵심 12강`, 14],
    ["match-words", "축구 용어집", "9개 주제, 135개와 예문", 18],
  ],
  "단어 교재": [
    ["core-0", "초등 권장 800", "20개씩 40일", 40],
    ["core-1", "중·고등 공통 1,200", "20개씩 60일", 60],
    ["core-2", "고등 확장 1,000", "20개씩 50일", 50],
    ["more", "생활 표현 35", "보충 어휘", 2],
    ["words", "주제별 어휘 복습", "일반 영어 240개", 16],
  ],
  "지도자와 부모님": [["coach", "코치 가이드", "수준별 사용법과 관찰 기록", 2]],
};
