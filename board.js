"use strict";
/* 축구 용어를 세로로 놓은 경기장 그림에 적는다. 아래가 우리 골대, 위가 상대 골대고 멀어질수록 좁아진다 */
const BOARD = { w: 360, near: [506, 338], far: [64, 193] }; // near, far: 가까운 골라인과 먼 골라인의 높이와 너비
// 경기장 자리를 그림 자리로 옮긴다. u는 왼쪽에서 오른쪽, v는 우리 골라인에서 상대 골라인까지 0~100이다. s는 멀수록 작아지는 크기
const onBoard = (u, v) => {
  const [y0, w0] = BOARD.near, [y1, w1] = BOARD.far, k = w0 / w1 - 1, s = 1 / (1 + (k * v) / 100);
  return [BOARD.w / 2 + ((u - 50) / 100) * w0 * s, y0 + ((y1 - y0) * (1 + k) * v * s) / 100, s];
};

/* 주제마다 그림에 적을 말. 여기 없는 말은 그림 아래에 모은다
   spots [단어, 짧은 뜻, u, v, 이름표 자리, 표시]  이름표 자리: t 위, b 아래, l 왼쪽, r 오른쪽, c 그 자리
     표시: m 우리 선수, o 상대 선수, r 자리를 옮긴 선수, c 주장, j 심판, b 공, key m과 key o는 이름표 안의 색 설명, 비우면 이름표만
   more [u, v, 표시] 이름 없는 표시, zone [왼쪽, 아래, 오른쪽, 위] 색을 덧칠할 곳, mark [[u, v], …] 굵은 선
   way [u, v, u, v, 종류, 굽은 정도] 화살표. 종류: ball 공이 가는 길, run 선수가 뛰는 길, span 양쪽 끝
   from: 이 높이부터 위쪽만 크게 그린다, net: 우리 골대를 크게 그린다, low: 상대 골대 위에 적을 말이 없어 위를 비우지 않는다 */
const boards = {
  1: {
    note: "이름을 누르면 발음과 예문이 나와요",
    spots: [
      ["striker", "최전방 공격수", 50, 90, "l", "m"],
      ["false nine", "내려오는 공격수", 50, 72, "b", "r"],
      ["winger", "측면 공격수", 9, 75, "b", "m"],
      ["playmaker", "공격 조율", 62, 54, "b", "m"],
      ["midfielder", "미드필더", 25, 49, "b", "m"],
      ["wing-back", "윙백", 95, 41, "t", "r"],
      ["holding midfielder", "수비형 미드필더", 50, 32, "b", "m"],
      ["full-back", "측면 수비수", 9, 25, "b", "m"],
      ["centre-back", "중앙 수비수", 50, 16, "c", ""],
      ["captain", "주장", 71, 16, "r", "c"],
      ["goalkeeper", "골키퍼", 50, 4.5, "l", "m"],
      ["coach", "코치", -23, 119, "c", ""],
      ["substitute", "교체 선수", -20, 100, "c", ""],
      ["teammate", "같은 팀", 123, 119, "c", "key m"],
      ["opponent", "상대 팀", 120, 100, "c", "key o"],
    ],
    more: [[29, 16, "m"], [91, 25, "m"], [91, 75, "m"], [50, 98, "o"], [66, 87, "o"], [34, 78, "o"], [80, 66, "o"]],
    way: [[91, 28, 94.5, 37, "run"], [50, 87, 50, 77, "run"]],
  },
  2: {
    note: "공과 가까운 쪽 골포스트가 near post예요",
    rest: "장비와 라커룸",
    spots: [
      ["goal", "골대", 50, 103, "t", ""],
      ["pitch", "경기장", 50, 74, "c", ""],
      ["halfway line", "하프라인", 50, 50, "c", ""],
      ["touchline", "옆 경계선", 100, 30, "l", ""],
      ["penalty area", "페널티 구역", 60, 10.5, "c", ""],
      ["ball", "공", 25, 11, "t", "b"],
      ["goal line", "골라인", 88, 0, "t", ""],
      ["near post", "가까운 골대", 36.5, -3.4, "l", ""],
      ["net", "골망", 50, -3.4, "c", ""],
      ["far post", "먼 골대", 63.5, -3.4, "r", ""],
      ["bench", "교체 대기석", -17, 84, "c", ""],
    ],
    mark: [[[100, 0], [100, 100]], [[0, 50], [100, 50]], [[0, 0], [100, 0]]],
    way: [[27, 9.5, 36.5, 1, "run"], [28, 10, 62, 1, "run"]],
    net: true,
  },
  4: {
    note: "실선은 공이 가는 길, 점선은 선수가 뛰는 길이에요",
    from: 46,
    low: true,
    spots: [
      ["cutback", "뒤로 내주는 패스", 22, 97, "l", "m"],
      ["header", "헤더", 58, 95, "r", "m"],
      ["cross", "크로스", 91, 81, "r", "m"],
      ["shoot", "슛하다", 40, 80, "l", "m"],
      ["through ball", "찔러 주는 패스", 55, 73, "r", ""],
      ["dribble", "공을 몰고 전진", 10, 62, "b", "m"],
      ["one-two", "주고받는 패스", 74, 58, "r", "m"],
      ["switch", "반대편으로 전환", 50, 51, "b", ""],
    ],
    more: [[52, 63, "m"], [62, 66, "m"], [56, 88, "m"], [42, 72, "o"], [68, 79, "o"], [32, 88, "o"], [50, 99, "o"], [90, 53, "m"], [12, 52, "m"]],
    way: [[24, 96, 38, 88, "ball"], [89, 82, 61, 94, "ball", 10], [41, 82, 48, 98, "ball"], [52, 65, 55.5, 85, "ball"], [11, 65, 14, 80, "run"], [73, 59, 64, 65, "ball"], [64, 66.5, 81, 68.5, "ball"], [76, 59, 83, 67, "run"], [15, 52, 86, 53, "ball", -16]],
  },
  5: {
    note: "흰 선수가 우리 팀이고 위로 공격해요. 점선은 선수가 뛰는 길이에요",
    spots: [
      ["width", "좌우 폭", 50, 114, "c", ""],
      ["depth", "앞뒤 깊이", -17, 104, "c", ""],
      ["in behind", "수비진 배후로", 50, 90, "c", ""],
      ["between the lines", "두 라인 사이", 50, 68, "c", ""],
      ["overlap", "바깥쪽 추월", 109, 55, "c", ""],
      ["underlap", "안쪽 추월", 21, 51, "r", ""],
      ["break the lines", "라인을 돌파하다", 56, 43, "r", ""],
      ["passing lane", "패스 길", 34, 26, "l", ""],
      ["build-up", "후방 빌드업", 74, 8, "c", ""],
    ],
    zone: [[0, 81, 100, 100], [0, 62, 100, 75]],
    more: [[14, 78, "o"], [38, 78, "o"], [62, 78, "o"], [86, 78, "o"], [24, 59, "o"], [50, 59, "o"], [76, 59, "o"], [50, 4, "m"], [34, 15, "m"], [66, 15, "m"], [8, 34, "m"], [92, 34, "m"], [50, 32, "m"], [10, 58, "m"], [88, 58, "m"]],
    way: [[2, 113, 98, 113, "span"], [-7, 30, -7, 91, "span"], [48, 6, 36, 13, "ball"], [36, 17, 48, 30, "ball"], [51, 35, 60, 66, "ball"], [93, 37, 95, 74, "run", 14], [10, 37, 22, 71, "run", 14]],
  },
  6: {
    note: "흰 선수가 우리 팀이에요. 진한 세 칸은 수비를 시작하는 높이예요",
    low: true,
    spots: [
      ["high press", "높은 압박", 50, 91, "c", ""],
      ["mid-block", "중원 수비", 50, 49, "c", ""],
      ["low block", "낮은 수비", 50, 13, "c", ""],
      ["press", "압박하다", 30, 72, "l", "m"],
      ["cover", "뒤를 받치다", 43, 66, "r", "m"],
      ["track back", "따라 내려오다", 84, 56, "r", ""],
      ["mark", "맡아 막다", 17, 38, "l", "m"],
      ["defensive line", "수비 라인", 82, 29, "b", "m"],
      ["save", "선방", 50, 3, "l", "m"],
      ["clear", "걷어내다", 21, 12, "l", ""],
    ],
    zone: [[0, 77, 100, 100], [0, 43, 100, 63], [0, 6, 100, 27]],
    mark: [[[25, 29], [82, 29]]],
    more: [[37, 79, "o"], [23, 41, "o"], [25, 29, "m"], [44, 29, "m"], [63, 29, "m"], [84, 72, "m"]],
    way: [[32, 74, 35, 77.5, "run"], [84, 69, 84, 44, "run"], [32, 8, 7, 25, "ball"]],
  },
  8: {
    note: "흰 선수가 우리 팀이고 위로 공격해요",
    rest: "반칙과 카드",
    spots: [
      ["corner kick", "코너킥", 1, 99, "t", "b"],
      ["penalty kick", "페널티킥", 50, 88.5, "l", "b"],
      ["offside", "오프사이드", 80, 86, "r", "m"],
      ["free kick", "프리킥", 30, 70, "b", "b"],
      ["referee", "주심", 62, 57, "r", "j"],
      ["kick-off", "킥오프", 50, 50, "b", "b"],
      ["throw-in", "스로인", 0, 36, "r", "b"],
      ["assistant referee", "부심", 104, 24, "l", "j"],
      ["goal kick", "골킥", 41, 5, "r", "b"],
    ],
    mark: [[[0, 78], [100, 78]]],
    more: [[30, 78, "o"], [66, 78, "o"]],
  },
};
// 한 주제의 그림을 만든다. look(단어, 짧은 뜻, 모양, 자리)이 이름표 하나를 그린다
function boardHTML(topic, list, look) {
  const b = boards[topic];
  if (!b) return "";
  const from = b.from || 0, top = b.low ? 44 : 0, high = (from ? 512 : b.net ? 552 : 526) - top; // 그림의 위쪽 끝과 높이
  const at = (u, v) => onBoard(u, ((v - from) / (100 - from)) * 100), f = (n) => +n.toFixed(1), key = (k) => k.startsWith("key");
  const line = (pts, end = "") => "M" + pts.map(([u, v]) => at(u, v).slice(0, 2).map(f).join(" ")).join("L") + end;
  const box = (a, c, d, e) => line([[a, c], [d, c], [d, e], [a, e]], "Z");
  const man = (u, v, kind) => {
    const [x, y, s] = at(u, v), r = (kind === "b" ? 2.4 : 4) + 5 * s;
    return `<ellipse class="sh" cx="${f(x)}" cy="${f(y + r * 0.72)}" rx="${f(r * 0.95)}" ry="${f(r * 0.5)}"/><circle class="m-${kind}" cx="${f(x)}" cy="${f(y)}" r="${f(r)}"/>${kind === "c" ? `<path class="band" d="M${f(x - r * 0.86)} ${f(y + 1.4)}h${f(r * 1.72)}"/>` : ""}`;
  };
  const arrow = ([a, c, d, e, kind, bend = 0]) => {
    const [x1, y1] = at(a, c), [x2, y2] = at(d, e), len = Math.hypot(x2 - x1, y2 - y1) || 1, cx = (x1 + x2) / 2 - ((y2 - y1) / len) * bend, cy = (y1 + y2) / 2 + ((x2 - x1) / len) * bend;
    const tip = (x, y) => {
      const g = Math.atan2(y - cy, x - cx), end = (t) => `${f(x - 7 * Math.cos(g + t))} ${f(y - 7 * Math.sin(g + t))}`;
      return `M${end(0.52)}L${f(x)} ${f(y)}L${end(-0.52)}`;
    };
    return `<path class="wy ${kind}" d="M${f(x1)} ${f(y1)}Q${f(cx)} ${f(cy)} ${f(x2)} ${f(y2)}"/><path class="wy ${kind === "span" ? "span" : ""}" d="${tip(x2, y2)}${kind === "span" ? tip(x1, y1) : ""}"/>`;
  };
  const goalAt = (y, w, h, lean) => `<path class="mesh" d="${Array.from({ length: 9 }, (_, i) => `M${f(180 - w + (w / 4) * i)} ${y}l${f((4 - i) * (lean / 4))} ${h}`).join("")}${[1 / 3, 2 / 3].map((t) => `M${f(180 - w + lean * t)} ${f(y + h * t)}h${f((w - lean * t) * 2)}`).join("")}"/><path class="gl" d="M${180 - w} ${y}l${lean} ${h}h${(w - lean) * 2}l${lean} ${-h}"/>`;
  const ring = Array.from({ length: 49 }, (_, i) => [50 + 13.5 * Math.cos((i / 24) * Math.PI), 50 + 8.7 * Math.sin((i / 24) * Math.PI)]);
  const spots = b.spots.map(([en, ko, u, v, side, kind]) => ({ w: list.find((w) => w.en === en), ko, u, v, side, kind })), used = new Set(spots.map((s) => s.w));
  const label = ({ w, ko, u, v, side, kind }) => {
    const [x, y, s] = at(u, v), gap = side === "c" ? 0 : kind && !key(kind) ? 7 + 5 * s : 5;
    const px = x + (side === "r" ? gap : side === "l" ? -gap : 0), py = y + (side === "b" ? gap : side === "t" ? -gap : 0);
    return look(w, ko, `s-${side}${key(kind) ? " " + kind : ""}`, `left:${f((px / BOARD.w) * 100)}%;top:${f(((py - top) / high) * 100)}%`);
  };
  const rest = list.filter((w) => !used.has(w)), grass = box(-2, from || -2, 102, 102);
  return `<div class="board"><svg viewBox="0 ${top} ${BOARD.w} ${high}" role="img" aria-label="세로로 놓은 경기장 그림. 아래가 우리 골대, 위가 상대 골대예요"><clipPath id="grass"><path d="${grass}"/></clipPath>
<path class="gr" d="${grass}"/><g clip-path="url(#grass)"><path class="st" d="${[0, 1, 2, 3, 4].map((i) => box(-2, i * 20 + 10, 102, i * 20 + 20)).join("")}"/>${(b.zone || []).map((z) => `<path class="zone" d="${box(...z)}"/>`).join("")}
<path class="ln" d="${box(0, 0, 100, 100)}${line([[0, 50], [100, 50]])}${box(20.4, 0, 79.6, 15.7)}${box(36.5, 0, 63.5, 5.2)}${box(20.4, 84.3, 79.6, 100)}${box(36.5, 94.8, 63.5, 100)}${line(ring)}"/>${(b.mark || []).map((m) => `<path class="mk" d="${line(m)}"/>`).join("")}</g>
${goalAt(BOARD.far[0], 14, -11, 2)}${from ? "" : b.net ? goalAt(BOARD.near[0], 47, 34, 7) : goalAt(BOARD.near[0], 25, 14, 4)}
${(b.way || []).map(arrow).join("")}${[...(b.more || []), ...spots.filter((s) => s.kind && !key(s.kind)).map((s) => [s.u, s.v, s.kind])].sort((p, q) => q[1] - p[1]).map((m) => man(...m)).join("")}</svg>${spots.map(label).join("")}</div>
<p class="board-n">${b.note}</p>${rest.length ? `<div class="board-r"><h3>${b.rest || "함께 쓰는 말"}</h3>${rest.map((w) => look(w, w.ko, "in", "")).join("")}</div>` : ""}`;
}
