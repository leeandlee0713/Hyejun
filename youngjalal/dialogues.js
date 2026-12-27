'use strict';

// 캐릭터마다 같은 말버릇과 목표를 세 장면에 걸쳐 반복합니다.
const actors = [
  {
    id:'virgo', topic:'shop', name:'버고', en:'Virgo', sign:'처녀자리', symbol:'♍',
    trait:'꼼꼼한 분석가', persona:'먼저 사실과 숫자를 확인합니다. 근거가 약하면 판단을 보류합니다.', stem:'The evidence suggests …',
    role:'선물을 고르는 여행객', partner:'매장 직원',
    profile:'동생에게 줄 선물을 꼼꼼히 고릅니다. 원하는 물건을 말한 뒤 작은 부탁을 하나 더 합니다.',
    hello:"I'm Virgo. I'd like to check the price and size before I choose.",
    demo:{
      question:"Which bag would you like, and how many do you need?", meaning:'어떤 가방으로 드릴까요? 몇 개 필요하세요?',
      same:"I'd like the blue bag, and I need two of them.", reverse:"Two, please. The blue ones."
    },
    habit:"I'd like …", anchor:'선물 상자를 열 동생을 떠올립니다.', color:'#f9d6d5'
  },
  {
    id:'pisces', topic:'directions', name:'파이시스', en:'Pisces', sign:'물고기자리', symbol:'♓',
    trait:'감성적인 이야기꾼', persona:'눈앞에 장면을 그립니다. 인물의 표정과 감정에 기대어 말합니다.', stem:'I can imagine …',
    role:'길을 묻는 사진가', partner:'안내소 직원',
    profile:'노을빛이 물에 번지는 다리 사진을 찍으려 합니다. 마음속에 그린 풍경을 떠올리며 길을 묻습니다.',
    hello:"I'm Pisces. I'm heading to the river. Imagine the sunset on the water!",
    demo:{
      question:"Where are you going, and who's coming with you?", meaning:'어디로 가세요? 누구와 함께 가세요?',
      same:"I'm heading to the river with a friend.", reverse:"With a friend. To the river."
    },
    habit:"I'm heading to …", anchor:'카메라를 들고 지도의 목적지를 짚습니다.', color:'#cfe9df'
  },
  {
    id:'leo', topic:'teacher', name:'레오', en:'Leo', sign:'사자자리', symbol:'♌',
    trait:'결단력 있는 리더', persona:'입장부터 또렷하게 밝힙니다. 마지막에는 함께 할 행동을 제안합니다.', stem:'My view is clear.',
    role:'모둠 활동을 이끄는 선생님', partner:'학생',
    profile:'학생들과 지도를 만듭니다. 먼저 할 일을 정하고 짧고 분명한 말로 모둠을 이끕니다.',
    hello:"I'm Leo, your teacher. Let's get started. We're drawing a map today.",
    demo:{
      question:"What should we draw, and which pencil should we use?", meaning:'무엇을 그릴까요? 어떤 연필을 쓸까요?',
      same:"Let's draw a tree with the green pencil.", reverse:"The green one. A tree."
    },
    habit:"Let's …", anchor:'칠판 앞에서 학생들과 눈을 맞춥니다.', color:'#f2dfea'
  },
  {
    id:'gemini', topic:'student', name:'제미니', en:'Gemini', sign:'쌍둥이자리', symbol:'♊',
    trait:'호기심 많은 토론가', persona:'질문으로 시작합니다. 두 가능성을 나란히 놓고 익숙한 해석을 뒤집습니다.', stem:'What if …?',
    role:'발표를 준비하는 학생', partner:'선생님',
    profile:'수달이 도구를 쓰는 모습을 친구들에게 보여 주고 싶습니다. 발표를 준비하며 떠오른 질문을 선생님께 묻습니다.',
    hello:"Hi, I'm Gemini. What if I start my presentation with a question?",
    demo:{
      question:"What have you written, and who helped you?", meaning:'무엇을 썼나요? 누가 도와줬나요?',
      same:"I've written a short speech, and my dad helped me.", reverse:"My dad. A short speech."
    },
    habit:"I've …", anchor:'준비한 발표 카드를 한 장 꺼냅니다.', color:'#d8ebd8'
  }
];
const replyStyles = {
  same: { name:'같은 순서로 길게 답하기', hint:'질문에 나온 순서대로 두 가지를 완전한 문장으로 말합니다.' },
  reverse: { name:'순서를 바꿔 짧게 답하기', hint:'두 번째 질문에 먼저 답하고, 첫 번째 답을 짧게 덧붙입니다.' }
};

// 단서 두 개는 질문 순서대로 둡니다. 각 형식에는 내용 하나만 바꾼 오답이 있습니다.
// 뒤의 두 대사는 앞선 답을 받아 진행합니다. 빈칸과 기억 연습에 쓸 핵심 표현도 함께 둡니다.
function follow(question, meaning, clues, same, reverse, focus) {
  return {question, meaning, clues, reply:{same,reverse}, focus};
}
function exchange(question, meaning, clues, same, reverse, wrongSame, wrongReverse) {
  return {question, meaning, clues, reply:{same,reverse}, mismatch:{same:wrongSame,reverse:wrongReverse}};
}
const scenes = [
  {
    id:'present', actor:'virgo', title:'동생의 선물 고르기', setting:'기념품 가게에서 평소 그림을 좋아하는 동생을 위한 선물을 찾습니다.',
    ending:["Here's the small yellow one. Shall we look at some pencils to go with it?", "여기 작은 노란색 스케치북이 있어요. 함께 쓸 연필도 보시겠어요?"],
    turns:[
      exchange("What are you looking for, and who is it for?", "무엇을 찾으세요? 누구에게 줄 건가요?",
        ['선물은 스케치북','받을 사람은 여동생'],
        "I'd like a sketchbook, and it's for my little sister.", "For my little sister. A sketchbook, please.",
        "I'd like a sketchbook, and it's for my little brother.", "For my little brother. A sketchbook, please."),
      exchange("Right, a sketchbook for your sister. What size would she like, and what colour cover?", "네. 여동생분을 위한 스케치북이군요. 크기와 표지 색은 어떤 게 좋을까요?",
        ['크기는 작은 것','표지는 노란색'],
        "I'd like a small one with a yellow cover.", "Yellow, please. A small one.",
        "I'd like a large one with a yellow cover.", "Yellow, please. A large one."),
      follow("We've got a yellow one. What sort of paper does she like, and what does she draw with?", "노란색 제품이 있어요. 어떤 종이를 좋아하고 무엇으로 그림을 그리나요?",
        ["두꺼운 종이", "연필로 그림"],
        "She likes thick paper and draws in pencil.", "In pencil. Thick paper, please.", "thick paper"),
      follow("This one's ideal for pencils. How many would you like, and do you need a bag?", "연필로 그리기에 딱 맞아요. 몇 권 드릴까요? 봉투도 필요하세요?",
        ["한 권", "봉투는 필요 없음"],
        "I'd like just one, and I don't need a bag.", "No bag, thanks. Just one.", "just one")
    ]
  },
  {
    id:'pencils', actor:'virgo', title:'스케치북에 어울리는 색연필', setting:'스케치북과 함께 쓸 색연필도 고릅니다. 여행 가방에 넣기 편해야 합니다.',
    ending:["I'll put the six pencils with the sketchbook and take them to the till.", "색연필 여섯 자루를 스케치북과 함께 계산대로 가져갈게요."],
    turns:[
      exchange("What else would you like, and how much do you want to spend?", "또 무엇을 원하세요? 예산은 얼마인가요?",
        ['추가로 살 물건은 색연필','예산은 10파운드 이하'],
        "I'd like some colouring pencils, and my limit is ten pounds.", "Ten pounds at most. Colouring pencils, please.",
        "I'd like some colouring pencils, and my limit is twenty pounds.", "Twenty pounds at most. Colouring pencils, please."),
      exchange("Ten pounds should be plenty. How many pencils do you need, and what kind of case would you like?", "10파운드면 충분하겠네요. 연필은 몇 자루 필요하세요? 어떤 케이스로 드릴까요?",
        ['수량은 여섯 자루','케이스는 금속 필통'],
        "I'd like six pencils in a metal case.", "A metal case, please. Six pencils.",
        "I'd like six pencils in a plastic case.", "A plastic case, please. Six pencils."),
      follow("Here's a metal tin of six. Which colours does she use most, and what does she draw?", "여섯 자루가 든 금속 필통이에요. 무슨 색을 주로 쓰고 어떤 그림을 그리나요?",
        ["주로 초록색과 파란색", "풍경화"],
        "She mostly uses green and blue to draw landscapes.", "Landscapes. Green and blue.", "green and blue"),
      follow("These are lovely for landscapes. Would you like to try them, and where shall I put the tin?", "풍경화를 그리기 좋은 색연필이에요. 써 보시겠어요? 필통은 어디에 둘까요?",
        ["써 보지 않아도 됨", "스케치북 옆에"],
        "No need to try them, thanks. Please put the tin next to the sketchbook.", "Next to the sketchbook. No need to try them.", "next to")
    ]
  },
  {
    id:'checkout', actor:'virgo', title:'선물 포장과 계산', setting:'선물을 하나로 포장하고 집에 가져갈 영수증도 챙깁니다.',
    ending:["Here's your receipt with the returns date marked. I hope she loves the present!", "반품 기한을 표시한 영수증이에요. 여동생분이 선물을 좋아하면 좋겠네요!"],
    turns:[
      exchange("Should I wrap these together or separately, and what kind of paper would you like?", "같이 포장할까요, 따로 포장할까요? 포장지는 어떤 걸 원하세요?",
        ['두 물건을 함께 포장','포장지는 별무늬'],
        "I'd like them wrapped together in paper with stars on it.", "Stars, please. Both together.",
        "I'd like them wrapped separately in paper with stars on it.", "Stars, please. Each one separately."),
      exchange("There we are, all wrapped up in stars. How would you like to pay, and what kind of receipt would you like?", "별무늬 종이로 다 포장했어요. 어떻게 결제하시겠어요? 영수증은 어떤 방식으로 드릴까요?",
        ['결제는 카드로','영수증은 종이로'],
        "I'd like to pay by card, and I'd like a paper receipt.", "A paper receipt, please. By card.",
        "I'd like to pay in cash, and I'd like a paper receipt.", "A paper receipt, please. In cash."),
      follow("Here's the card reader. Would you like to pay contactless, and where shall I put the receipt?", "카드 단말기예요. 카드를 대서 결제하시겠어요? 영수증은 어디에 넣어 드릴까요?",
        ["비접촉 결제", "봉투 안에"],
        "I'll pay contactless, and I'd like the receipt in an envelope.", "In an envelope, please. Contactless.", "contactless"),
      follow("I've got an envelope here. Is the receipt for you or your sister, and what should I mark on it?", "봉투가 여기 있어요. 영수증은 본인과 여동생 중 누구 몫인가요? 무엇을 표시해 드릴까요?",
        ["내 영수증", "반품 기한 표시"],
        "It's for me. Could you mark the returns date on it?", "The returns date, please. It's for me.", "returns date")
    ]
  },
  {
    id:'stationRoute', actor:'pisces', title:'호텔에서 역까지', setting:'해 질 무렵 다리를 찍으러 나섭니다. 첫 목적지는 기차역입니다.',
    ending:["Follow the high street past the bakery. You'll see the north entrance on your right.", "번화가를 따라 빵집을 지나세요. 오른쪽에 북문이 보일 거예요."],
    turns:[
      exchange("Where are you heading, and how are you getting there?", "어디로 가세요? 어떻게 가실 건가요?",
        ['목적지는 기차역','이동 수단은 도보'],
        "I'm heading to the railway station, and I'm walking there.", "On foot. To the railway station.",
        "I'm heading to the railway station, and I'm taking a bus.", "By bus. To the railway station."),
      exchange("The station's a short walk from here. Which entrance are you trying to find, and how much time do you have?", "역은 걸어서 금방이에요. 어느 입구를 찾으세요? 시간이 얼마나 있나요?",
        ['입구는 북문','남은 시간은 15분'],
        "I'm heading to the north entrance, and I have fifteen minutes.", "Fifteen minutes. The north entrance.",
        "I'm heading to the south entrance, and I have fifteen minutes.", "Fifteen minutes. The south entrance."),
      follow("Fifteen minutes is enough. Do you fancy the high street or the park, and what are you carrying?", "15분이면 충분해요. 번화가와 공원 중 어느 쪽으로 가실래요? 짐은 무엇을 들고 계세요?",
        ["번화가로 이동", "카메라 가방"],
        "I'd prefer the high street as I'm carrying a camera bag.", "A camera bag. The high street, please.", "high street"),
      follow("With that bag, let's avoid the steps. Which shop can you see, and which side is it on?", "그 가방이 있으니 계단은 피하죠. 어떤 가게가 보이나요? 어느 쪽에 있나요?",
        ["빵집", "오른쪽"],
        "I can see a bakery, and it's on my right.", "On my right. A bakery.", "on my right")
    ]
  },
  {
    id:'trainRoute', actor:'pisces', title:'공원행 열차 찾기', setting:'역에 도착했습니다. 무거운 카메라 가방을 메고 승강장으로 갑니다.',
    ending:["Take the lift to platform three. The front carriage will be nearest the park exit.", "엘리베이터를 타고 3번 승강장으로 가세요. 맨 앞 객차가 공원 출구와 가장 가까워요."],
    turns:[
      exchange("Which stop are you going to, and when do you need to get there?", "어느 역까지 가세요? 언제까지 도착해야 하나요?",
        ['내릴 역은 리버 파크','도착 기한은 5시'],
        "I'm heading to River Park, and I need to be there by five.", "By five. River Park.",
        "I'm heading to River Park, and I need to be there by six.", "By six. River Park."),
      exchange("There's a train to River Park at half past four. Which platform do you need, and would you prefer the stairs or the lift?", "4시 반에 리버 파크행 열차가 있어요. 몇 번 승강장으로 가세요? 계단과 엘리베이터 중 어느 쪽이 편하세요?",
        ['승강장은 3번','엘리베이터 이용'],
        "I'm heading to platform three, and I'd prefer the lift.", "The lift, please. Platform three.",
        "I'm heading to platform two, and I'd prefer the lift.", "The lift, please. Platform two."),
      follow("The lift's just there. Have you got a ticket, and is it a single or a return?", "엘리베이터는 바로 저기 있어요. 표가 있으세요? 편도인가요, 왕복인가요?",
        ["이미 표가 있음", "왕복 승차권"],
        "I've already got a ticket, and it's a return.", "A return. I've got one already.", "return"),
      follow("Good, that return is valid. Where would you like to sit, and which exit do you need?", "네, 그 왕복 승차권으로 탈 수 있어요. 어디에 앉고 싶으세요? 어느 출구로 가세요?",
        ["맨 앞 객차", "공원 출구"],
        "I'd like to sit in the front carriage for the park exit.", "The park exit. The front carriage, please.", "front carriage")
    ]
  },
  {
    id:'sunset', actor:'pisces', title:'해 지기 전 마지막 길', setting:'리버 파크에 내렸습니다. 공원 안내소에서 다리가 잘 보이는 곳까지 갈 길을 확인합니다.',
    ending:["Take the riverside path to the wooden gate. There's a bench by the viewpoint. Enjoy the sunset!", "강변 길을 따라 나무 대문까지 가세요. 전망대 옆에 벤치가 있어요. 노을 구경 잘하세요!"],
    turns:[
      exchange("Which way are you going, and what do you want to photograph?", "어느 쪽으로 가세요? 무엇을 찍고 싶으세요?",
        ['방향은 서쪽','촬영 대상은 다리'],
        "I'm heading west, and I want to photograph the bridge.", "The bridge. West.",
        "I'm heading east, and I want to photograph the bridge.", "The bridge. East."),
      exchange("The bridge looks lovely from the west bank. Where do you want to set up, and how soon do you need to get there?", "서쪽 강변에서 다리가 멋지게 보여요. 어디에 촬영 장비를 설치하려고 하세요? 얼마나 빨리 도착해야 하나요?",
        ['촬영 장소는 전망대','10분 이내에 도착'],
        "I'm heading to the viewpoint, and I need to get there within ten minutes.", "Within ten minutes. At the viewpoint.",
        "I'm heading to the viewpoint, and I need to get there within thirty minutes.", "Within thirty minutes. At the viewpoint."),
      follow("The viewpoint's close. Which path would you prefer, and what would you like to avoid?", "전망대는 가까워요. 어느 길이 좋으세요? 무엇을 피하고 싶으세요?",
        ["강변 길", "자전거를 피하고 싶음"],
        "I'd prefer the riverside path, and I'd like to avoid the bikes.", "No bikes, please. The riverside path.", "riverside path"),
      follow("Bikes aren't allowed there. Where are you now, and what do you need near the viewpoint?", "그 길에는 자전거가 못 들어가요. 지금 어디에 계시고 전망대 근처에 무엇이 있어야 하나요?",
        ["나무 대문 옆", "벤치 필요"],
        "I'm by the wooden gate, and I need a bench near the viewpoint.", "A bench, please. I'm by the wooden gate.", "wooden gate")
    ]
  },
  {
    id:'teams', actor:'leo', title:'지도 만들기 수업 시작', setting:'학생들이 처음으로 학교 주변 지도를 그립니다. 활동을 시작할 수 있게 자리를 정해 줍니다.',
    ending:["Right, one sheet per group. We're ready to draw the school!", "네, 모둠마다 한 장씩이군요. 학교를 그릴 준비가 됐어요!"],
    turns:[
      exchange("How many of us should be in each group, and where should we sit?", "한 모둠에 몇 명씩 모일까요? 어디에 앉으면 돼요?",
        ['한 모둠에 네 명','창가에 앉기'],
        "Let's make groups of four and sit by the windows.", "By the windows. Groups of four.",
        "Let's make groups of three and sit by the windows.", "By the windows. Groups of three."),
      exchange("There are four of us by the window now. What should we get out, and what should we put away?", "이제 네 명이 창가에 모였어요. 무엇을 꺼내고 무엇을 넣어야 해요?",
        ['꺼낼 것은 연필','넣을 것은 교과서'],
        "Let's get our pencils out and put away our textbooks.", "Textbooks away. Pencils out.",
        "Let's take out our felt-tip pens and put away our textbooks.", "Textbooks away. Markers out."),
      follow("Our pencils are ready. Where's the paper, and how many sheets shall we take?", "연필은 준비됐어요. 종이는 어디에 있고 몇 장씩 가져갈까요?",
        ["선생님 책상 위", "모둠당 한 장"],
        "It's on my desk. Let's take one sheet per group.", "One sheet per group. On my desk.", "per group"),
      follow("We've got our sheet. Which way round should it go, and what shall we write at the top?", "종이를 가져왔어요. 어느 방향으로 놓고 맨 위에 무엇을 쓸까요?",
        ["가로 방향", "모둠 이름"],
        "Let's use landscape format and write our group name at the top.", "Our group name. Landscape format.", "landscape")
    ]
  },
  {
    id:'mapClass', actor:'leo', title:'지도의 첫 선 그리기', setting:'학생들이 지도에 무엇을 그릴지 정하고 길을 표시하는 방법을 안내합니다.',
    ending:["Right, a key in the corner and the library route in blue. Our map's ready!", "네, 모서리에는 범례, 도서관 가는 길은 파란색이군요. 지도를 다 그렸어요!"],
    turns:[
      exchange("What should we draw first, and where should we put it?", "무엇부터 그릴까요? 어디에 그리면 돼요?",
        ['먼저 그릴 것은 학교','위치는 지도 중앙'],
        "Let's draw the school first and put it in the middle of the map.", "In the middle. The school first.",
        "Let's draw the park first and put it in the middle of the map.", "In the middle. The park first."),
      exchange("The school's in the middle now. Which route should we mark, and what colour should we use?", "가운데에 학교를 그렸어요. 어디로 가는 길을 표시할까요? 무슨 색을 쓸까요?",
        ['도서관으로 가는 길','색은 파란색'],
        "Let's mark the route to the library and use blue for it.", "Blue. The route to the library.",
        "Let's mark the route to the library and use red for it.", "Red. The route to the library."),
      follow("We've drawn the blue line. What should we add next, and where should it go?", "파란 선을 그렸어요. 다음으로 무엇을 어디에 더 그릴까요?",
        ["횡단보도 추가", "도서관 맞은편"],
        "Let's add a zebra crossing opposite the library.", "Opposite the library. A zebra crossing.", "zebra crossing"),
      follow("The crossing's in. How do we explain the symbols, and where should we put the explanation?", "횡단보도를 그렸어요. 지도 기호는 어떻게 설명하죠? 설명은 어디에 넣을까요?",
        ["범례 사용", "모서리에 배치"],
        "Let's make a key and put it in the corner.", "In the corner. A key.", "in the corner")
    ]
  },
  {
    id:'classWrap', actor:'leo', title:'모둠 발표와 수업 마무리', setting:'모둠별로 지도를 소개한 뒤 완성한 작품을 교실에 모으려고 합니다.',
    ending:["I'll tidy the tables and put the pencils back. See you tomorrow!", "탁자를 치우고 연필도 제자리에 놓을게요. 내일 뵐게요!"],
    turns:[
      exchange("Who should go first, and how long can each group speak?", "누가 먼저 발표하나요? 모둠마다 몇 분씩 발표할 수 있나요?",
        ['첫 발표는 2모둠','발표 시간은 3분씩'],
        "Let's start with group two and give each group three minutes.", "Three minutes each. Group two first.",
        "Let's start with group two and give each group five minutes.", "Five minutes each. Group two first."),
      exchange("Group two can manage three minutes. Where should we leave our maps, and when should we hand them in?", "2모둠은 3분이면 될 것 같아요. 지도는 어디에 놓을까요? 언제까지 내면 되나요?",
        ['제출 장소는 뒤쪽 탁자','제출 기한은 점심시간 전'],
        "Let's put the maps on the back table before lunch.", "Before lunch. On the back table.",
        "Let's put the maps on the back table after lunch.", "After lunch. On the back table."),
      follow("Before lunch, got it. Who should collect the maps, and what should we check first?", "점심 전까지군요. 누가 지도를 모을까요? 먼저 무엇을 확인하죠?",
        ["모둠장이 수거", "모둠 이름 확인"],
        "Let's ask the group leaders to collect them after we check the group names.", "Group names first. The group leaders can collect them.", "group leaders"),
      follow("The names are all there. What shall we tidy, and where do the pencils go?", "이름은 다 있어요. 무엇을 치우고 연필은 어디에 둘까요?",
        ["탁자 정리", "연필은 찬장 안"],
        "Let's tidy the tables and put the pencils in the cupboard.", "In the cupboard. Let's tidy the tables.", "cupboard")
    ]
  },
  {
    id:'topicChoice', actor:'gemini', title:'발표 주제 정하기', setting:'좋아하는 동물을 소개하는 발표입니다. 무엇을 조사했는지 선생님께 설명합니다.',
    ending:["A photo of an otter with a stone sounds perfect. Bring your draft to our next lesson.", "돌을 든 수달 사진이면 딱 좋겠어요. 다음 수업에 초안을 가져오세요."],
    turns:[
      exchange("Which animal did you pick, and why?", "어떤 동물을 골랐나요? 왜 골랐나요?",
        ['고른 동물은 수달','이유는 도구를 쓰는 점'],
        "I've picked otters because they use tools.", "Because they use tools. Otters.",
        "I've picked otters because they swim fast.", "Because they swim fast. Otters."),
      exchange("Otters using tools would make a great topic. Where have you looked for information, and what do you still need?", "도구를 쓰는 수달이라니 좋은 주제네요. 어디에서 자료를 찾았나요? 아직 무엇이 필요한가요?",
        ['자료를 찾은 곳은 도서관','더 필요한 것은 사진 한 장'],
        "I've looked in the library, and I still need a photo.", "A photo. I checked the library.",
        "I've looked in the library, and I still need a video.", "A video. I checked the library."),
      follow("I can help with the photo. What should it show, and where will you put it?", "사진 찾는 걸 도와줄게요. 어떤 모습이 담겨야 하나요? 어디에 넣을 건가요?",
        ["돌을 든 수달", "첫 슬라이드"],
        "I'd like an otter holding a stone for my first slide.", "On my first slide. An otter holding a stone.", "first slide"),
      follow("That'll make a good opening. What comes after the photo, and how will you finish?", "도입부로 좋겠네요. 사진 다음에는 무엇이 나오고 어떻게 마칠 건가요?",
        ["짧은 영상", "질문으로 마무리"],
        "I've got a short video next, and I'll finish with a question.", "With a question. A short video comes next.", "short video")
    ]
  },
  {
    id:'practiceTalk', actor:'gemini', title:'발표 연습 중 도움 청하기', setting:'조사를 마치고 원고를 소리 내어 읽습니다. 혼자 해결하기 어려운 부분을 선생님께 묻습니다.',
    ending:["Good idea. Let's practise the last line together before you speak to the class.", "좋아요. 반 친구들 앞에서 발표하기 전에 마지막 문장을 같이 연습해 봅시다."],
    turns:[
      exchange("What have you finished, and what would you like help with?", "어디까지 마쳤나요? 어떤 부분을 도와줄까요?",
        ['마친 부분은 도입부','도움이 필요한 부분은 결말'],
        "I've finished the introduction, and I need help with the ending.", "The ending, please. The introduction is done.",
        "I've finished the introduction, and I need help with the title.", "The title, please. The introduction is done."),
      exchange("We can work on the ending. How many times have you practised, and which word is giving you trouble?", "마무리는 같이 연습해 봅시다. 몇 번 연습했나요? 어떤 단어가 어렵나요?",
        ['연습 횟수는 세 번','어려운 단어는 habitat'],
        "I've practised three times, and I'm having trouble with the word habitat.", "Habitat. Three times.",
        "I've practised twice, and I'm having trouble with the word habitat.", "Habitat. Twice."),
      follow("Let's try habitat together. Where do these otters live, and what do they eat?", "habitat을 같이 발음해 봅시다. 이 수달들은 어디에서 살고 무엇을 먹나요?",
        ["바닷가 근처", "조개류"],
        "They live near the coast and feed on shellfish.", "Shellfish. Near the coast.", "coast"),
      follow("Shellfish, lovely. Which bit shall we practise again, and who with?", "조개류군요. 어느 부분을 누구와 다시 연습하고 싶나요?",
        ["마지막 문장", "선생님과 함께"],
        "I'd like to practise the last line with you.", "With you, please. The last line.", "last line")
    ]
  },
  {
    id:'showtime', actor:'gemini', title:'발표 직전 준비 확인', setting:'드디어 발표 날입니다. 챙겨 온 준비물과 발표 계획을 선생님께 말씀드립니다.',
    ending:["The photo's on the screen. The class is ready. Over to you, Gemini!", "사진을 띄웠어요. 친구들도 준비됐네요. 이제 제미니가 시작해 보세요!"],
    turns:[
      exchange("What have you brought, and where would you like to stand?", "무엇을 가져왔나요? 어디에 서서 발표하고 싶나요?",
        ['준비물은 발표 카드','발표 위치는 화면 옆'],
        "I've brought my cue cards, and I'd like to stand by the screen.", "By the screen. My cue cards.",
        "I've brought my cue cards, and I'd like to stand by the door.", "By the door. My cue cards."),
      exchange("You can stand by the screen with your cards. How many slides have you prepared, and how much time do you need?", "카드를 들고 화면 옆에 서면 돼요. 슬라이드를 몇 장 준비했나요? 시간은 얼마나 필요한가요?",
        ['슬라이드는 다섯 장','필요한 시간은 2분'],
        "I've prepared five slides, and I need two minutes.", "Two minutes. Five slides.",
        "I've prepared four slides, and I need two minutes.", "Two minutes. Four slides."),
      follow("Five slides in two minutes. What should I put on the screen first, and when should I start the timer?", "2분에 다섯 장이군요. 처음에 화면에 무엇을 띄우면 될까요? 언제 시간 측정을 시작할까요?",
        ["수달 사진", "말을 시작할 때"],
        "Please show the otter photo and start the timer when I speak.", "When I speak. The otter photo first.", "otter photo"),
      follow("The photo's ready. Who will change the slides, and when can we ask questions?", "사진은 준비됐어요. 누가 슬라이드를 넘기나요? 질문은 언제 받나요?",
        ["내가 직접 넘김", "발표가 끝난 뒤"],
        "I'll change the slides myself, and you can ask questions at the end.", "At the end. I'll change them myself.", "at the end")
    ]
  },
  {
    id:'pride', actor:'virgo', club:true, title:'오만과 편견 · 누구의 진실일까?', setting:'첫 문장의 과장된 확신을 근거로 결혼을 바라보는 이웃들의 시선을 토론합니다.',
    ending:["So the neighbours may be telling us more about themselves than about him. Lovely point, Virgo.", "이웃들은 그 남자보다 자기 자신에 관해 더 많이 드러내는 셈이군요. 좋은 지적이에요, 버고."],
    turns:[
      exchange("What did you underline, and what tone did you hear?", "어떤 단어에 밑줄을 그었나요? 어떤 어조로 들렸나요?",
        ["밑줄은 universally", "반어적인 어조"], "I underlined the word universally, and the tone struck me as ironic.", "Ironic. I marked universally.",
        "I underlined the word universally, and the tone struck me as solemn.", "Solemn. I marked universally."),
      follow("Ironic? Whose view is it, and whose voice is missing?", "반어적이라고요? 누구의 생각이고 누구의 목소리가 빠졌나요?",
        ["이웃들의 시선", "남자 본인의 목소리가 빠짐"], "I'd argue it's the neighbours' view. We never hear from the man himself.", "The man himself is silent. The neighbours are speaking.", "neighbours"),
      follow("But if everyone agrees, why doubt it, and what would you ask him?", "모두 동의한다면 왜 의심하나요? 그 남자에게 무엇을 묻고 싶나요?",
        ["근거가 없음", "그가 원하는 것을 질문"], "There's no evidence. I'd ask him what he wants.", "What does he want? There's no evidence.", "evidence"),
      follow("Suppose he wants to marry. Would you change your mind, and why?", "그가 결혼하고 싶어 한다면 생각을 바꿀 건가요? 왜인가요?",
        ["생각을 바꾸지 않음", "한 사례로는 부족함"], "I wouldn't change my mind because one example isn't enough.", "One example isn't enough. So no.", "one example")
    ]
  },
  {
    id:'alice', actor:'pisces', club:true, title:'앨리스 · 좋은 책의 조건', setting:'앨리스가 그림과 대화를 찾는 이유를 생각하고, 독자의 취향과 작품의 가치를 구분합니다.',
    ending:["I like that distinction. A book can be good and still be wrong for this reader today.", "그 구분이 좋네요. 좋은 책이라도 오늘 이 독자에게는 맞지 않을 수 있죠."],
    turns:[
      exchange("What does Alice want in a book, and how does she feel?", "앨리스가 책에서 원하는 것은 무엇이고 기분은 어떤가요?",
        ["그림과 대화", "지루함"], "She wants pictures and conversations, and she's bored.", "Bored. She wants pictures and conversations.",
        "She wants pictures and conversations, and she's frightened.", "Frightened. She wants pictures and conversations."),
      follow("Does boredom tell us about the book or the reader, and why?", "앨리스가 지루해한다는 사실은 책과 독자 중 어느 쪽에 대해 더 많은 걸 알려 줄까요? 왜 그렇게 생각하나요?",
        ["독자에 관한 단서", "앨리스의 취향을 보여 줌"], "It tells us about the reader because it reveals her taste.", "It reveals her taste. The reader.", "reader"),
      follow("If it's a matter of taste, whose opinion is missing, and what would you ask her?", "취향의 문제라면 누구의 의견이 빠졌나요? 무엇을 물을까요?",
        ["언니의 의견", "책의 매력을 질문"], "We haven't heard from her sister. I'd ask what she likes about the book.", "What does she like about it? I'd ask her sister.", "her sister"),
      follow("What would you recommend to Alice instead, and why?", "앨리스에게 어떤 책을 대신 추천할까요? 왜인가요?",
        ["만화책", "그림과 대화를 결합함"], "I'd recommend a comic because it combines pictures and dialogue.", "Pictures and dialogue together. A comic.", "comic")
    ]
  },
  {
    id:'holmes', actor:'gemini', club:true, title:'셜록 홈스 · 보는 것과 관찰하는 것', setting:'계단을 매일 본 왓슨이 계단 수를 기억하지 못합니다. 홈스의 비판이 공정한지 토론합니다.',
    ending:["So noticing the right detail might matter more than counting everything. I'll remember that.", "모든 걸 세기보다 필요한 단서를 알아보는 게 더 중요할 수 있겠네요. 기억해 둘게요."],
    turns:[
      exchange("Who notices the number of steps, and what does that show?", "계단 수에 주목한 건 누구인가요? 그 사람의 어떤 면을 알 수 있나요?",
        ["홈스", "세부에 대한 주의력"], "Holmes notices the number, and it shows his attention to detail.", "Attention to detail. Holmes.",
        "Watson notices the number, and it shows his attention to detail.", "Attention to detail. Watson."),
      follow("Does that make Watson careless, or simply busy with something else?", "그렇다면 왓슨이 부주의한 건가요, 아니면 다른 일에 집중한 걸까요?",
        ["부주의하다고 보지 않음", "다른 일에 집중"], "I wouldn't call him careless. He was focused on something else.", "Focused on something else. Not careless.", "focused"),
      follow("What distinction is Holmes making, and do you agree with it?", "홈스는 무엇을 구분하나요? 그 구분에 동의하나요?",
        ["보기와 관찰하기", "어느 정도 동의"], "He separates seeing from observing, and I agree up to a point.", "Up to a point. Seeing versus observing.", "up to a point"),
      follow("Where would you draw the line, and what matters most to you?", "어디까지 관찰해야 할까요? 무엇이 가장 중요하다고 보나요?",
        ["모든 것을 셀 필요는 없음", "관련성이 가장 중요"], "I wouldn't count everything. For me, relevance matters most.", "Relevance matters most. No need to count everything.", "relevance")
    ]
  }
];

// 독서 모임에 오면 같은 캐릭터가 책에 맞는 말버릇과 무대 지시를 사용합니다.
const clubRoles = {
  pride:{
    hello:"I'm Virgo. I've marked the exact words that made me doubt the narrator.",
    anchor:'문장에 밑줄을 긋고 근거를 짚습니다.',
    demo:{question:'What did you bring, and why?',meaning:'무엇을 가져왔나요? 왜 가져왔나요?',
      same:'I brought a pencil to mark the evidence.',reverse:'To mark the evidence. A pencil.'}
  },
  alice:{
    hello:"I'm Pisces. I can imagine sitting on the bank beside Alice.",
    anchor:'앨리스 옆에 앉아 책을 들여다보는 모습을 그립니다.',
    demo:{question:'Where are you in the story, and what can you hear?',meaning:'이야기 속 어디에 있나요? 무슨 소리가 들리나요?',
      same:'I am on the bank and I can hear the river.',reverse:'The river. On the bank.'}
  },
  holmes:{
    hello:"I'm Gemini. What if Watson actually noticed something Holmes missed?",
    anchor:'두 사람의 역할을 바꿔 생각하며 질문합니다.',
    demo:{question:'Who would you question, and what would you ask about?',meaning:'누구에게 무엇을 물어보고 싶나요?',
      same:"I'd question Holmes about the stairs.",reverse:'The stairs. Holmes.'}
  }
};
function sceneActor(task) {
  const a = actors.find(a=>a.id===task.actor);
  return task.club ? {...a,...clubRoles[task.id],topic:'club',role:'독서 모임 회원',partner:'독서 모임 진행자',habit:a.stem,source:'intro-'+task.id} : a;
}
function sceneRoute(id) {
  const task=scenes.find(s=>s.id===id);
  return '#roleplay/'+task.actor+'/'+task.id;
}
