'use strict';

// 캐릭터마다 같은 말버릇과 목표를 세 장면에 걸쳐 반복합니다.
const actors = [
  {
    id:'hana', topic:'shop', name:'하나', role:'선물을 고르는 여행객', partner:'매장 직원',
    profile:'동생에게 줄 선물을 꼼꼼히 고릅니다. 원하는 물건을 말한 뒤 작은 부탁을 하나 더 합니다.',
    hello:"Hi, I'm Hana. I'd like to find a little surprise for my sister.",
    demo:{
      question:"Which bag would you like, and how many do you need?", meaning:'어떤 가방으로 드릴까요? 몇 개 필요하세요?',
      same:"I'd like the blue bag, and I need two of them.", reverse:"Two, please. The blue ones."
    },
    habit:"I'd like …", anchor:'선물 상자를 열 동생을 떠올립니다.', color:'#ffe9e4'
  },
  {
    id:'ben', topic:'directions', name:'벤', role:'길을 묻는 사진가', partner:'안내소 직원',
    profile:'해가 지기 전에 다리 사진을 찍으려 합니다. 지도를 펴고 목적지와 시간을 꼭 확인합니다.',
    hello:"Hi, I'm Ben. I'm heading to the river to catch the sunset.",
    demo:{
      question:"Where are you going, and who's coming with you?", meaning:'어디로 가세요? 누구와 함께 가세요?',
      same:"I'm heading to the river with a friend.", reverse:"With a friend. To the river."
    },
    habit:"I'm heading to …", anchor:'카메라를 들고 지도의 목적지를 짚습니다.', color:'#dff0ff'
  },
  {
    id:'lee', topic:'teacher', name:'리 선생님', role:'모둠 활동을 이끄는 선생님', partner:'학생',
    profile:'학생들과 지도를 만듭니다. 지시할 때도 함께 해 보자는 말로 시작하고 한 번에 두 가지씩 안내합니다.',
    hello:"Hello, I'm Ms. Lee. Let's draw a map together.",
    demo:{
      question:"What should we draw, and which pencil should we use?", meaning:'무엇을 그릴까요? 어떤 연필을 쓸까요?',
      same:"Let's draw a tree with the green pencil.", reverse:"The green one. A tree."
    },
    habit:"Let's …", anchor:'칠판 앞에서 학생들과 눈을 맞춥니다.', color:'#e6e6ff'
  },
  {
    id:'max', topic:'student', name:'맥스', role:'발표를 준비하는 학생', partner:'선생님',
    profile:'직접 해 본 다음 막힌 부분만 묻습니다. 발표를 앞두고 해낸 일과 필요한 도움을 나눠 말합니다.',
    hello:"Hey, I'm Max. I've got a presentation to give today.",
    demo:{
      question:"What have you written, and who helped you?", meaning:'무엇을 썼나요? 누가 도와줬나요?',
      same:"I've written a short speech, and my dad helped me.", reverse:"My dad. A short speech."
    },
    habit:"I've …", anchor:'준비한 발표 카드를 한 장 꺼냅니다.', color:'#dcf4e7'
  }
];
const replyStyles = {
  same: { name:'같은 순서로 길게 답하기', hint:'질문에 나온 순서대로 두 가지를 완전한 문장으로 말합니다.' },
  reverse: { name:'순서를 바꿔 짧게 답하기', hint:'두 번째 질문에 먼저 답하고, 첫 번째 답을 짧게 덧붙입니다.' }
};

// 단서 두 개는 질문 순서대로 둡니다. 각 형식에는 내용 하나만 바꾼 오답이 있습니다.
function exchange(question, meaning, clues, same, reverse, wrongSame, wrongReverse) {
  return {question, meaning, clues, reply:{same,reverse}, mismatch:{same:wrongSame,reverse:wrongReverse}};
}
const scenes = [
  {
    id:'present', actor:'hana', title:'동생의 선물 고르기', setting:'기념품 가게에서 평소 그림을 좋아하는 동생을 위한 선물을 찾습니다.',
    turns:[
      exchange("What are you looking for, and who is it for?", "무엇을 찾으세요? 누구에게 줄 건가요?",
        ['선물은 스케치북','받을 사람은 여동생'],
        "I'd like a sketchbook, and it's for my little sister.", "For my little sister. A sketchbook, please.",
        "I'd like a sketchbook, and it's for my little brother.", "For my little brother. A sketchbook, please."),
      exchange("What size would you like, and what color should the cover be?", "크기는 어느 정도로 할까요? 표지는 무슨 색이 좋으세요?",
        ['크기는 작은 것','표지는 노란색'],
        "I'd like a small one with a yellow cover.", "Yellow, please. A small one.",
        "I'd like a large one with a yellow cover.", "Yellow, please. A large one.")
    ]
  },
  {
    id:'pencils', actor:'hana', title:'스케치북에 어울리는 색연필', setting:'스케치북과 함께 쓸 색연필도 고릅니다. 여행 가방에 넣기 편해야 합니다.',
    turns:[
      exchange("What else would you like, and how much do you want to spend?", "또 무엇을 원하세요? 예산은 얼마인가요?",
        ['추가로 살 물건은 색연필','예산은 10달러 이하'],
        "I'd like some colored pencils, and my limit is ten dollars.", "Ten dollars at most. Colored pencils, please.",
        "I'd like some colored pencils, and my limit is twenty dollars.", "Twenty dollars at most. Colored pencils, please."),
      exchange("How many pencils do you need, and what kind of case would you like?", "연필은 몇 자루 필요하세요? 어떤 케이스로 드릴까요?",
        ['수량은 여섯 자루','케이스는 금속 필통'],
        "I'd like six pencils in a metal case.", "A metal case, please. Six pencils.",
        "I'd like six pencils in a plastic case.", "A plastic case, please. Six pencils.")
    ]
  },
  {
    id:'checkout', actor:'hana', title:'선물 포장과 계산', setting:'선물을 하나로 포장하고 집에 가져갈 영수증도 챙깁니다.',
    turns:[
      exchange("Should I wrap these together or separately, and what kind of paper would you like?", "같이 포장할까요, 따로 포장할까요? 포장지는 어떤 걸 원하세요?",
        ['두 물건을 함께 포장','포장지는 별무늬'],
        "I'd like them wrapped together in paper with stars on it.", "Stars, please. Both together.",
        "I'd like them wrapped separately in paper with stars on it.", "Stars, please. Each one separately."),
      exchange("How would you like to pay, and what kind of receipt would you like?", "어떻게 결제하시겠어요? 영수증은 어떤 방식으로 드릴까요?",
        ['결제는 카드로','영수증은 종이로'],
        "I'd like to pay by card, and I'd like a paper receipt.", "A paper receipt, please. By card.",
        "I'd like to pay in cash, and I'd like a paper receipt.", "A paper receipt, please. In cash.")
    ]
  },
  {
    id:'stationRoute', actor:'ben', title:'호텔에서 역까지', setting:'해 질 무렵 다리를 찍으러 나섭니다. 첫 목적지는 기차역입니다.',
    turns:[
      exchange("Where are you headed, and how are you getting there?", "어디로 가세요? 어떻게 가실 건가요?",
        ['목적지는 기차역','이동 수단은 도보'],
        "I'm heading to the train station, and I'm walking there.", "On foot. To the train station.",
        "I'm heading to the train station, and I'm taking a bus.", "By bus. To the train station."),
      exchange("Which entrance are you trying to find, and how much time do you have?", "어느 입구를 찾으세요? 시간이 얼마나 있나요?",
        ['입구는 북문','남은 시간은 15분'],
        "I'm heading to the north entrance, and I have fifteen minutes.", "Fifteen minutes. The north entrance.",
        "I'm heading to the south entrance, and I have fifteen minutes.", "Fifteen minutes. The south entrance.")
    ]
  },
  {
    id:'trainRoute', actor:'ben', title:'공원행 열차 찾기', setting:'역에 도착했습니다. 무거운 카메라 가방을 메고 승강장으로 갑니다.',
    turns:[
      exchange("Which stop are you going to, and when do you need to get there?", "어느 역까지 가세요? 언제까지 도착해야 하나요?",
        ['내릴 역은 리버 파크','도착 기한은 5시'],
        "I'm heading to River Park, and I need to be there by five.", "By five. River Park.",
        "I'm heading to River Park, and I need to be there by six.", "By six. River Park."),
      exchange("Which platform do you need, and would you prefer the stairs or the elevator?", "몇 번 승강장으로 가세요? 계단과 엘리베이터 중 어느 쪽이 편하세요?",
        ['승강장은 3번','엘리베이터 이용'],
        "I'm heading to platform three, and I'd prefer the elevator.", "The elevator, please. Platform three.",
        "I'm heading to platform two, and I'd prefer the elevator.", "The elevator, please. Platform two.")
    ]
  },
  {
    id:'sunset', actor:'ben', title:'해 지기 전 마지막 길', setting:'리버 파크에 내렸습니다. 공원 안내소에서 다리가 잘 보이는 곳까지 갈 길을 확인합니다.',
    turns:[
      exchange("Which way are you going, and what do you want to photograph?", "어느 쪽으로 가세요? 무엇을 찍고 싶으세요?",
        ['방향은 서쪽','촬영 대상은 다리'],
        "I'm heading west, and I want to photograph the bridge.", "The bridge. I'm going west.",
        "I'm heading east, and I want to photograph the bridge.", "The bridge. I'm going east."),
      exchange("Where do you want to set up, and how soon do you need to get there?", "어디에 촬영 장비를 설치하려고 하세요? 얼마나 빨리 도착해야 하나요?",
        ['촬영 장소는 전망대','10분 이내에 도착'],
        "I'm heading to the lookout, and I need to get there within ten minutes.", "Within ten minutes. At the lookout.",
        "I'm heading to the lookout, and I need to get there within thirty minutes.", "Within thirty minutes. At the lookout.")
    ]
  },
  {
    id:'teams', actor:'lee', title:'지도 만들기 수업 시작', setting:'학생들이 처음으로 학교 주변 지도를 그립니다. 활동을 시작할 수 있게 자리를 정해 줍니다.',
    turns:[
      exchange("How many people should be in each group, and where should we sit?", "한 모둠에 몇 명씩 모일까요? 어디에 앉으면 돼요?",
        ['한 모둠에 네 명','창가에 앉기'],
        "Let's make groups of four and sit by the windows.", "By the windows. Groups of four.",
        "Let's make groups of three and sit by the windows.", "By the windows. Groups of three."),
      exchange("What should we take out, and what should we put away?", "무엇을 꺼내고 무엇을 넣어야 해요?",
        ['꺼낼 것은 연필','넣을 것은 교과서'],
        "Let's take out our pencils and put away our textbooks.", "Textbooks away. Pencils out.",
        "Let's take out our markers and put away our textbooks.", "Textbooks away. Markers out.")
    ]
  },
  {
    id:'mapClass', actor:'lee', title:'지도의 첫 선 그리기', setting:'학생들이 지도에 무엇을 그릴지 정하고 길을 표시하는 방법을 안내합니다.',
    turns:[
      exchange("What should we draw first, and where should we put it?", "무엇부터 그릴까요? 어디에 그리면 돼요?",
        ['먼저 그릴 것은 학교','위치는 지도 중앙'],
        "Let's draw the school first and put it in the middle of the map.", "In the middle. The school first.",
        "Let's draw the park first and put it in the middle of the map.", "In the middle. The park first."),
      exchange("Which route should we mark, and what color should we use?", "어디로 가는 길을 표시할까요? 무슨 색을 쓸까요?",
        ['도서관으로 가는 길','색은 파란색'],
        "Let's mark the route to the library and use blue for it.", "Blue. The route to the library.",
        "Let's mark the route to the library and use red for it.", "Red. The route to the library.")
    ]
  },
  {
    id:'classWrap', actor:'lee', title:'모둠 발표와 수업 마무리', setting:'모둠별로 지도를 소개한 뒤 완성한 작품을 교실에 모으려고 합니다.',
    turns:[
      exchange("Who should go first, and how long can each group speak?", "누가 먼저 발표하나요? 모둠마다 몇 분씩 발표할 수 있나요?",
        ['첫 발표는 2모둠','발표 시간은 3분씩'],
        "Let's start with group two and give each group three minutes.", "Three minutes each. Group two first.",
        "Let's start with group two and give each group five minutes.", "Five minutes each. Group two first."),
      exchange("Where should we leave our maps, and when should we turn them in?", "지도는 어디에 놓을까요? 언제까지 내면 되나요?",
        ['제출 장소는 뒤쪽 탁자','제출 기한은 점심시간 전'],
        "Let's put the maps on the back table before lunch.", "Before lunch. On the back table.",
        "Let's put the maps on the back table after lunch.", "After lunch. On the back table.")
    ]
  },
  {
    id:'topicChoice', actor:'max', title:'발표 주제 정하기', setting:'좋아하는 동물을 소개하는 발표입니다. 무엇을 조사했는지 선생님께 설명합니다.',
    turns:[
      exchange("Which animal did you pick, and why?", "어떤 동물을 골랐나요? 왜 골랐나요?",
        ['고른 동물은 수달','이유는 도구를 쓰는 점'],
        "I've picked otters because they use tools.", "Because they use tools. Otters.",
        "I've picked otters because they swim fast.", "Because they swim fast. Otters."),
      exchange("Where have you looked for information, and what do you still need?", "어디에서 자료를 찾았나요? 아직 무엇이 필요한가요?",
        ['자료를 찾은 곳은 도서관','더 필요한 것은 사진 한 장'],
        "I've looked in the library, and I still need a photo.", "A photo. I checked the library.",
        "I've looked in the library, and I still need a video.", "A video. I checked the library.")
    ]
  },
  {
    id:'practiceTalk', actor:'max', title:'발표 연습 중 도움 청하기', setting:'조사를 마치고 원고를 소리 내어 읽습니다. 혼자 해결하기 어려운 부분을 선생님께 묻습니다.',
    turns:[
      exchange("What have you finished, and what would you like help with?", "어디까지 마쳤나요? 어떤 부분을 도와줄까요?",
        ['마친 부분은 도입부','도움이 필요한 부분은 결말'],
        "I've finished the introduction, and I need help with the ending.", "The ending, please. The introduction is done.",
        "I've finished the introduction, and I need help with the title.", "The title, please. The introduction is done."),
      exchange("How many times have you practiced, and which word is giving you trouble?", "몇 번 연습했나요? 어떤 단어가 어렵나요?",
        ['연습 횟수는 세 번','어려운 단어는 habitat'],
        "I've practiced three times, and I'm having trouble with the word habitat.", "Habitat. Three times.",
        "I've practiced twice, and I'm having trouble with the word habitat.", "Habitat. Twice.")
    ]
  },
  {
    id:'showtime', actor:'max', title:'발표 직전 준비 확인', setting:'드디어 발표 날입니다. 챙겨 온 준비물과 발표 계획을 선생님께 말씀드립니다.',
    turns:[
      exchange("What have you brought, and where would you like to stand?", "무엇을 가져왔나요? 어디에 서서 발표하고 싶나요?",
        ['준비물은 발표 카드','발표 위치는 화면 옆'],
        "I've brought my note cards, and I'd like to stand by the screen.", "By the screen. My note cards.",
        "I've brought my note cards, and I'd like to stand by the door.", "By the door. My note cards."),
      exchange("How many slides have you prepared, and how much time do you need?", "슬라이드를 몇 장 준비했나요? 시간은 얼마나 필요한가요?",
        ['슬라이드는 다섯 장','필요한 시간은 2분'],
        "I've prepared five slides, and I need two minutes.", "Two minutes. Five slides.",
        "I've prepared four slides, and I need two minutes.", "Two minutes. Four slides.")
    ]
  }
];
