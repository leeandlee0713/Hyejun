// 기존 보관함, 학습 기록과 오답 노트의 키를 읽을 때 변환합니다.
// 각 대화는 대표 표현과 번역, 상대방의 말과 번역, 표현을 쓸 때의 도움말 순입니다.
const legacyIds = new Map([
  ['down','countMeIn'], ['bother','noWorries'], ['hand','turnIn'], ['cutting','breakingUp'],
  ['later','rainCheck'], ['joined','runningLate'], ['game','upForIt'], ['lost','currentPage']
]);
const topics = [
  { id: 'daily', name: '일상 회화', tile: 0, color: '#e1f7ea', rows: {
    way: ["I'm on my way.", "지금 가는 중이야.", "Have you left home yet?", "집에서 나왔어?", "목적지를 덧붙이려면 I’m on my way to the station처럼 to 뒤에 장소를 말합니다."],
    time: ["Take your time.", "천천히 해.", "Sorry, I need five more minutes.", "미안, 5분만 더 있으면 돼.", "기다릴 수 있으니 서두르지 않아도 된다고 안심시킬 때 씁니다."],
    good: ["Sounds good!", "좋아, 그렇게 하자!", "How about a walk after lunch?", "점심 먹고 산책할까?", "상대의 제안이 마음에 들 때 쓰는 가벼운 대답입니다. 앞에 That을 붙여도 됩니다."],
    treat: ["It's on me.", "내가 살게.", "How much do I owe you for lunch?", "점심값 얼마 주면 돼?", "식사비나 음료값을 내가 낼 때 씁니다. Coffee’s on me라고 하면 커피는 내가 산다는 뜻입니다."],
    noWorries: ["No worries.", "괜찮아, 신경 쓰지 마.", "Sorry I missed your call.", "전화 못 받아서 미안해.", "친구의 가벼운 사과에 괜찮다고 답할 때 잘 어울립니다."],
    free: ["Are you free tonight?", "오늘 저녁에 시간 있어?", "I'd love to see that band live.", "그 밴드 공연을 꼭 보고 싶어.", "약속을 잡을 때 free는 다른 일정이 없다는 뜻입니다."],
    countMeIn: ["Count me in!", "나도 갈래!", "We're going camping this weekend.", "우리 이번 주말에 캠핑 가.", "모임이나 활동에 나도 끼워 달라는 말입니다."],
    rainCheck: ["Can I take a rain check?", "다음으로 미뤄도 될까?", "Want to grab a coffee now?", "지금 커피 한잔할래?", "지금은 어렵지만 다음에 하고 싶다는 뜻입니다. 다음 날짜를 제안하면 더 분명해집니다."],
    up: ["It's up to you.", "네가 정해.", "Should we eat in or go out?", "집에서 먹을까, 나가서 먹을까?", "선택을 상대에게 맡길 때 씁니다. Either is fine with me를 더하면 둘 다 좋다는 뜻입니다."],
    almost: ["I'm almost there.", "거의 다 왔어.", "How soon will you be here?", "얼마나 더 걸려?", "on my way는 이동 중이라는 뜻입니다. almost there는 목적지에 거의 다 왔을 때 씁니다."]
  }},
  { id: 'travel', name: '여행·교통', tile: 1, color: '#e6f2ff', rows: {
    bag: ["Can I leave my bags here?", "여기에 짐을 맡겨도 될까요?", "Your room isn't ready yet.", "아직 객실 준비가 안 됐어요.", "호텔에 짐을 잠깐 맡길 때 leave 뒤에 맡길 물건을 말합니다."],
    station: ["Which way is the station?", "역은 어느 쪽인가요?", "Do you need directions?", "길을 알려 드릴까요?", "Which way is 다음에 찾는 장소를 넣어 방향을 물을 수 있습니다."],
    seat: ["Is this seat taken?", "이 자리 주인 있나요?", "No, go ahead.", "아니요, 앉으셔도 돼요.", "이미 누가 쓰고 있는 자리인지 묻는 말입니다. No라고 답하면 빈자리입니다."],
    bus: ["Does this bus go downtown?", "이 버스 시내에 가나요?", "This is the number 10 bus.", "이 버스는 10번이에요.", "downtown 앞에는 to를 붙이지 않습니다. 역이라면 go to the station이라고 합니다."],
    drop: ["Could you drop me off here?", "여기서 내려 주시겠어요?", "The road ahead is closed.", "앞쪽 도로가 막혀 있어요.", "운전자에게 내려 달라고 부탁할 때 drop과 off 사이에 me를 넣습니다."],
    window: ["A window seat, please.", "창가 자리로 주세요.", "Where would you like to sit?", "어디에 앉으시겠어요?", "통로 쪽은 an aisle seat입니다. aisle의 s는 소리가 나지 않습니다."],
    walk: ["Can I walk there?", "걸어서 갈 수 있나요?", "The museum is near the park.", "박물관은 공원 근처예요.", "there는 ‘그곳으로’라는 뜻까지 담고 있어서 to가 필요 없습니다."],
    transfer: ["Where do I change trains?", "어디서 갈아타야 하나요?", "You'll need to take two trains.", "열차를 두 번 타셔야 해요.", "한 열차에서 다른 열차로 갈아탈 때 change trains라고 합니다."],
    checkin: ["I'd like to check in.", "체크인하려고요.", "Welcome to our hotel. How can I help?", "어서 오세요. 무엇을 도와드릴까요?", "예약자 이름은 I have a reservation under Kim처럼 under 뒤에 말합니다."],
    photo: ["Could you take our picture?", "저희 사진 좀 찍어 주실래요?", "That's a great view, isn't it?", "경치가 정말 좋죠?", "혼자라면 our 대신 my를 넣어 부탁할 수 있습니다."]
  }},
  { id: 'food', name: '카페·식당', tile: 2, color: '#fff1db', rows: {
    go: ["To go, please.", "포장해 주세요.", "For here or to go?", "드시고 가시겠어요, 포장해 드릴까요?", "매장에서 먹을 때는 For here, please라고 답합니다."],
    order: ["I'll have the pasta.", "파스타로 할게요.", "Are you ready to order?", "주문하시겠어요?", "메뉴를 고른 뒤 I’ll have 다음에 음식 이름을 붙입니다."],
    milk: ["Do you have oat milk?", "귀리 우유가 있나요?", "What kind of milk would you like?", "어떤 우유로 드릴까요?", "우유 종류가 궁금할 때 oat 대신 soy나 almond를 넣어도 됩니다."],
    bill: ["Could we get the check?", "계산서 좀 주실래요?", "Would you like anything else?", "더 필요한 건 없으세요?", "식당 계산서를 미국에서는 check, 영국에서는 bill(BrE)이라고 합니다."],
    table: ["A table for two, please.", "두 명 앉을 자리 부탁드려요.", "How many are in your party?", "일행이 몇 분이세요?", "인원수는 for 뒤에 넣습니다. 혼자라면 for one입니다."],
    sweet: ["Could you make it less sweet?", "조금 덜 달게 해 주실 수 있나요?", "Our lemonade is quite sweet.", "저희 레모네이드는 꽤 달아요.", "매운맛을 줄이고 싶으면 less sweet를 less spicy로 바꿀 수 있습니다."],
    recommend: ["What do you recommend?", "뭘 추천하세요?", "Here’s our dinner menu.", "저녁 메뉴판입니다.", "메뉴를 못 정했을 때 직원에게 추천을 부탁하는 말입니다."],
    ice: ["No ice, please.", "얼음은 빼 주세요.", "How much ice would you like?", "얼음을 얼마나 넣어 드릴까요?", "조금만 넣어 달라고 할 때는 Just a little ice, please라고 합니다."],
    split: ["Can we pay separately?", "각자 계산해도 될까요?", "Will you be paying together?", "같이 계산하시나요?", "각자 먹은 만큼 내고 싶다면 separately를 씁니다. 똑같이 나누려면 split it evenly라고 합니다."],
    refill: ["Could I have a refill?", "리필해 주실 수 있나요?", "Your cup is almost empty.", "커피를 거의 다 드셨네요.", "리필이 무료인지 먼저 물어보려면 Are refills free?라고 합니다."]
  }},
  { id: 'work', name: '직장 영어', tile: 3, color: '#eeeaff', rows: {
    handle: ["I'm on it.", "지금 바로 할게요.", "Can you fix the typo?", "오타 좀 고쳐 주실래요?", "부탁을 듣고 바로 맡아서 처리하겠다는 짧은 대답입니다."],
    check: ["Let me check.", "확인해 볼게요.", "Is the meeting room free?", "회의실이 비어 있나요?", "바로 답하기 어려울 때 먼저 확인하겠다는 말입니다."],
    back: ["I'll get back to you.", "확인하고 다시 연락드릴게요.", "Do we have a delivery date?", "배송 날짜가 정해졌나요?", "by Friday를 뒤에 더하면 금요일까지 답하겠다는 약속이 됩니다."],
    mute: ["You're on mute.", "마이크가 꺼져 있어요.", "Sam, we can’t hear you.", "샘, 목소리가 안 들려요.", "화상 회의에서 상대가 음소거 상태일 때 알려 주는 말입니다."],
    update: ["I'll keep you posted.", "진행 상황을 계속 알려 드릴게요.", "Any news from the client?", "고객 쪽에서 소식 있나요?", "새 소식이 생길 때마다 전하겠다는 뜻입니다."],
    file: ["Could you send me the file?", "파일을 보내 주실 수 있나요?", "The report is ready.", "보고서가 준비됐어요.", "send 다음에 받는 사람, 그 뒤에 보낼 물건을 말합니다."],
    works: ["That works for me.", "저는 그때 괜찮아요.", "How about Tuesday at two?", "화요일 2시는 어떠세요?", "제안받은 시간이나 방법이 내게 잘 맞을 때 씁니다."],
    reschedule: ["Can we move it to Friday?", "금요일로 옮길 수 있을까요?", "Are we still meeting tomorrow?", "내일 예정대로 만나나요?", "일정을 옮길 때 move 뒤에 바꿀 일정, to 뒤에 새 시간을 넣습니다."],
    runningLate: ["I'm running late.", "조금 늦을 것 같아요.", "We’re about to start the meeting.", "곧 회의를 시작할 거예요.", "얼마나 늦을지 알면 I’m running ten minutes late처럼 시간을 넣습니다."],
    through: ["Could you walk me through it?", "차근차근 설명해 주실래요?", "Here's our new booking system.", "이게 새 예약 시스템이에요.", "과정이나 사용법을 순서대로 보여 달라고 부탁할 때 씁니다."]
  }},
  { id: 'shop', name: '쇼핑', tile: 4, color: '#ffe9ef', rows: {
    browse: ["I'm just looking.", "그냥 둘러보고 있어요.", "Can I help you find something?", "찾으시는 물건이 있나요?", "직원의 도움 없이 좀 더 보고 싶을 때 뒤에 Thanks를 덧붙일 수 있습니다."],
    try: ["Can I try this on?", "이거 입어 봐도 될까요?", "This jacket is new this season.", "이번 시즌에 나온 재킷이에요.", "옷을 입어 보거나 신발을 신어 볼 때 try on을 씁니다. it은 try와 on 사이에 넣습니다."],
    size: ["Do you have a smaller size?", "더 작은 사이즈가 있나요?", "How does it fit?", "사이즈가 어떠세요?", "더 큰 걸 찾는다면 smaller 대신 larger를 씁니다."],
    cost: ["How much is this?", "이거 얼마예요?", "That scarf is on sale.", "그 목도리는 할인 중이에요.", "여러 개를 가리킬 때는 How much are these?로 바꿉니다."],
    card: ["Can I pay by card?", "카드로 결제해도 되나요?", "That'll be twelve dollars.", "12달러예요.", "카드로 낼 때는 by card, 현금으로 낼 때는 in cash라고 합니다."],
    gift: ["Could you gift-wrap it?", "선물용으로 포장해 주시겠어요?", "Is this a gift?", "선물인가요?", "gift-wrap은 물건을 선물용으로 포장한다는 동사입니다."],
    receipt: ["Could I get a receipt?", "영수증 받을 수 있을까요?", "Your payment went through.", "결제가 완료됐어요.", "receipt에서 p는 발음하지 않습니다."],
    exchange: ["I'd like to exchange this.", "이걸 교환하고 싶어요.", "Was there a problem with the shirt?", "셔츠에 문제가 있었나요?", "반품하고 싶을 때는 exchange 대신 return을 씁니다."],
    choose: ["I'll take it.", "이걸로 살게요.", "This is the last one in blue.", "파란색은 이게 마지막이에요.", "물건을 사기로 결정했을 때 take를 씁니다. 여러 개라면 I’ll take them입니다."],
    stock: ["Is it in stock?", "재고가 있나요?", "Are you looking for the black model?", "검은색 모델을 찾으세요?", "재고가 있으면 in stock, 다 떨어졌으면 out of stock입니다."]
  }},
  { id: 'study', name: '학교·공부', tile: 6, color: '#e6edff', rows: {
    repeat: ["Could you say that again?", "다시 한번 말씀해 주시겠어요?", "Please turn to page thirteen.", "13쪽을 펴 주세요.", "잘 못 들었을 때 상대가 방금 한 말을 that으로 가리킵니다."],
    due: ["When is it due?", "언제까지 내야 해요?", "Please write a short essay.", "짧은 에세이를 써 오세요.", "과제 제출 기한을 묻는 표현입니다. 답할 때는 It’s due on Monday처럼 말합니다."],
    borrow: ["Can I borrow a pen?", "펜 좀 빌려도 돼?", "Did you forget your pencil case?", "필통을 두고 왔어?", "내가 빌릴 때는 borrow, 내가 빌려줄 때는 lend를 씁니다."],
    together: ["Let's study together.", "같이 공부하자.", "I'm worried about the test.", "시험 때문에 걱정돼.", "Let’s 다음에는 동사원형을 써서 함께 할 일을 제안합니다."],
    meaning: ["What does that mean?", "그게 무슨 뜻이야?", "The teacher said it was optional.", "선생님이 꼭 할 필요는 없다고 하셨어.", "모르는 단어를 직접 말하고 싶으면 that 자리에 그 단어를 넣습니다."],
    got: ["I get it now.", "이제 이해했어.", "These two angles are equal.", "이 두 각은 같아.", "여기서 get은 이해한다는 뜻입니다. 아직 모르겠다면 I still don’t get it이라고 합니다."],
    spell: ["How do you spell that?", "철자가 어떻게 돼요?", "Today's word is rhythm.", "오늘의 단어는 리듬이에요.", "단어를 듣고 어떻게 적는지 물을 때 spell을 씁니다."],
    currentPage: ["What page are we on?", "지금 몇 쪽 읽고 있어?", "We're reading the next chapter.", "다음 장을 읽고 있어.", "책을 읽다가 어디까지 왔는지 물을 때는 page와 함께 on을 씁니다."],
    turnIn: ["Can I turn it in tomorrow?", "내일 제출해도 될까요?", "Have you finished your homework?", "숙제 다 했나요?", "숙제나 보고서를 선생님께 낼 때 turn in을 씁니다."],
    slow: ["Could you speak more slowly?", "좀 더 천천히 말씀해 주실래요?", "Am I speaking too fast?", "제가 너무 빨리 말하고 있나요?", "more slowly는 ‘지금보다 더 천천히’라는 뜻입니다."]
  }},
  { id: 'fun', name: '취미·여가', tile: 7, color: '#ffece1', rows: {
    movie: ["Let's catch a movie.", "영화 한 편 보자.", "What should we do tonight?", "오늘 저녁에 뭐 할까?", "catch a movie는 친구에게 영화를 보러 가자고 할 때 자주 쓰는 말입니다."],
    into: ["I'm into photography.", "요즘 사진 찍는 데 빠졌어.", "What do you do for fun?", "취미가 뭐야?", "be into 뒤에 좋아하는 분야나 활동을 넣습니다."],
    upForIt: ["I'm up for it.", "난 좋아, 해 보자.", "Want to try climbing?", "클라이밍 해 볼래?", "무언가를 할 마음이 있다고 말할 때 up for를 씁니다."],
    sold: ["It's sold out.", "매진됐어.", "Can we still get tickets?", "우리 아직 표 구할 수 있어?", "공연이 매진되거나 상품이 품절됐을 때 씁니다."],
    often: ["Twice a week.", "일주일에 두 번이요.", "How often do you go swimming?", "수영은 얼마나 자주 하세요?", "빈도는 once a week(주 1회), twice a week(주 2회), three times a week(주 3회)처럼 표현합니다."],
    seen: ["I've seen it before.", "그거 전에 본 적 있어.", "How about this film?", "이 영화는 어때?", "I’ve seen은 본 경험을 말합니다. 본 날짜를 말할 때는 I saw it yesterday처럼 씁니다."],
    hike: ["Let's go for a hike.", "등산하러 가자.", "It's going to be sunny tomorrow.", "내일 날씨가 맑을 거래.", "가볍게 산책하고 싶을 때는 a hike 대신 a walk를 넣습니다."],
    break: ["Let's take a break.", "잠깐 쉬자.", "We've been cycling for an hour.", "우리 벌써 한 시간째 자전거 타고 있어.", "쉬는 시간을 정하려면 a ten-minute break처럼 minute을 단수로 씁니다."],
    turn: ["It's your turn.", "네 차례야.", "Who's next?", "다음은 누구야?", "게임처럼 차례를 지키는 상황에서 씁니다. 내 차례는 my turn입니다."],
    worth: ["It's worth watching.", "볼 만해.", "How's that new series?", "새로 나온 그 시리즈 어때?", "worth 뒤에 동사를 쓸 때는 watching처럼 -ing를 붙입니다."]
  }},
  { id: 'phone', name: '전화·연락', tile: 8, color: '#dff5f5', rows: {
    hear: ["Can you hear me?", "제 목소리 들려요?", "Hello? The line is bad.", "여보세요? 통화 상태가 안 좋네요.", "목소리가 잘 들리는지 확인하고 싶다면 끝에 clearly를 더할 수 있습니다."],
    call: ["Can I call you back?", "내가 다시 전화해도 돼?", "Do you have a minute to talk?", "잠깐 통화할 시간 있어?", "나중에 상대에게 다시 전화할 때 call back을 씁니다."],
    hold: ["Hold on a second.", "잠깐만 기다려.", "Can you check the address?", "주소 좀 확인해 줄래?", "전화를 끊지 말고 잠깐만 기다려 달라는 말입니다."],
    breakingUp: ["You're breaking up.", "목소리가 끊겨서 들려요.", "I'm calling from the subway.", "지하철에서 전화하고 있어요.", "통화 중에는 신호가 약해서 말소리가 중간중간 끊긴다는 뜻입니다."],
    text: ["I'll text you.", "문자 보낼게.", "How will I know when you arrive?", "네가 도착했는지 내가 어떻게 알 수 있어?", "text를 동사로 쓰면 문자 메시지를 보낸다는 뜻입니다."],
    who: ["Who's calling, please?", "전화하신 분은 누구신가요?", "May I speak to Alex?", "알렉스와 통화할 수 있을까요?", "전화를 건 사람에게 이름을 정중하게 물을 때 씁니다."],
    message: ["Can I leave a message?", "메시지를 남겨도 될까요?", "She's away from her desk.", "지금 자리에 안 계세요.", "전화를 건 쪽에서는 leave, 메시지를 받아 적는 쪽에서는 take를 씁니다."],
    wrong: ["I think you have the wrong number.", "전화를 잘못 거신 것 같아요.", "Is this the flower shop?", "거기 꽃집인가요?", "앞에 I think를 붙이면 상대의 실수를 조금 더 부드럽게 알려 줄 수 있습니다."],
    latercall: ["I'll call you in ten minutes.", "10분 뒤에 전화할게.", "I'm about to get on the bus.", "나 지금 막 버스 타려는 참이야.", "지금부터 얼마 뒤인지 말할 때는 in 다음에 시간을 붙입니다."],
    miss: ["I missed your call.", "네 전화 못 받았어.", "Hey, I called you earlier.", "아까 너한테 전화했었어.", "전화를 놓쳤을 때 쓰는 표현입니다. missed call은 부재중 전화라는 뜻입니다."]
  }}
];

const expressions = topics.flatMap(({ id: topic, rows }) =>
  Object.entries(rows).map(([id, [en, ko, cue, translation, tip]]) =>
    ({ id, topic, en, ko, cue, translation, tip, first: id === "seat" })));
