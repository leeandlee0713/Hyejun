// 이전 표현의 ID만 보존합니다. 기존 백업을 읽을 때 새 표현에 진도를 잘못 연결하지 않습니다.
const legacyIds = new Map([
  ['down','countMeIn'], ['bother','noWorries'], ['hand','turnIn'], ['cutting','breakingUp'],
  ['later','rainCheck'], ['joined','runningLate'], ['game','upForIt'], ['lost','currentPage']
]);
const retiredIds = new Set([
  'way','time','good','treat','noWorries','free','countMeIn','rainCheck','up','almost',
  'bag','station','seat','bus','drop','window','walk','transfer','checkin','photo',
  'go','order','milk','bill','table','sweet','recommend','ice','split','refill',
  'handle','check','back','mute','update','file','works','reschedule','runningLate','through',
  'browse','try','size','cost','card','gift','receipt','exchange','choose','stock',
  'repeat','due','borrow','together','meaning','got','spell','currentPage','turnIn','slow',
  'movie','into','upForIt','sold','often','seen','hike','break','turn','worth',
  'hear','call','hold','breakingUp','text','who','message','wrong','latercall','miss'
]);

// 각 대화는 학습할 표현과 번역, 상대방의 답변과 번역, 활용법 순입니다.
const topics = [
  { id: 'shop', group: '여행', name: '물건 사기', speaker: '손님', listener: '직원', tile: 4, color: '#fbd4d3', rows: {
    findCharger: ["Where can I find a phone charger?", "휴대폰 충전기는 어디에 있나요?", "In aisle five, next to the headphones.", "5번 통로의 헤드폰 옆에 있습니다.", "Where can I find 뒤에 찾는 물건을 넣습니다. aisle은 매장의 진열대 사이 통로를 뜻합니다."],
    smallSouvenir: ["I'm looking for a small souvenir.", "작은 기념품을 찾고 있어요.", "These magnets are easy to pack.", "이 자석들은 짐에 넣기 편해요.", "특정 상품을 정하지 않았을 때도 I’m looking for 뒤에 원하는 물건의 특징을 덧붙일 수 있습니다."],
    localProducts: ["Was this made locally?", "이건 이 지역에서 만든 건가요?", "Yes, a potter down the street made it.", "네, 이 근처 도예가가 만들었어요.", "locally는 지금 있는 지역에서 생산하거나 만든 물건인지 물을 때 씁니다."],
    unitPrice: ["How much is one of these?", "이건 하나에 얼마예요?", "They're four pounds each.", "하나에 4파운드예요.", "여러 개가 진열된 상품의 낱개 가격을 물을 때 one of these를 씁니다."],
    includedTax: ["Does the price include VAT?", "이 가격에 부가가치세가 포함되나요?", "Yes, that's the price you pay.", "네, 표시된 가격만 내시면 돼요.", "VAT는 부가가치세를 뜻합니다. 영국 상점의 소비자용 가격표에는 보통 부가가치세가 포함됩니다."],
    saleEnd: ["When does the sale end?", "할인 행사는 언제까지예요?", "Sunday is the last day.", "일요일이 마지막 날이에요.", "행사가 끝나는 날을 물을 때는 When does … end?를 씁니다."],
    otherColors: ["Does this come in navy blue?", "이 제품은 남색도 있나요?", "Yes, let me get one for you.", "네, 하나 가져다드릴게요.", "come in 뒤에 색상이나 크기를 넣으면 해당 제품에 어떤 선택지가 있는지 물을 수 있습니다."],
    shoeSize: ["Have you got these in a UK size eight?", "이 신발 영국 사이즈로 8 있나요?", "I'll check in the back.", "창고에 있는지 확인해 볼게요.", "신발 한 켤레를 가리킬 때 these를 씁니다. 영국 신발 사이즈는 한국과 표기 방식이 다릅니다."],
    fittingRoom: ["Where are the changing rooms?", "탈의실은 어디에 있나요?", "Just behind the mirrors.", "거울 바로 뒤에 있어요.", "옷을 입어 보는 매장 내 공간을 changing room이라고 합니다."],
    testProduct: ["Could I test this before I buy it?", "구매하기 전에 이걸 시험해 봐도 될까요?", "Sure, here's a sample.", "물론이죠. 여기 샘플이 있어요.", "화장품이나 전자제품처럼 직접 써 보고 싶은 물건에는 test를 씁니다."],
    unusedItem: ["Could I get one in an unopened box?", "개봉하지 않은 제품으로 받을 수 있을까요?", "Of course. We have a few left.", "네, 아직 몇 개 남아 있어요.", "진열품 대신 포장을 뜯지 않은 상품을 원할 때 unopened로 포장 상태를 설명합니다."],
    twoItems: ["I'll take two of these.", "이걸로 두 개 살게요.", "Would you like them in separate bags?", "봉투에 따로 담아 드릴까요?", "구매를 결정한 뒤 같은 물건을 여러 개 살 때 수량 뒤에 of these를 붙입니다."],
    checkoutLine: ["Is this the queue for the till?", "여기가 계산하는 줄인가요?", "Yes, the end of the queue is just over there.", "네, 저쪽 끝에 서시면 돼요.", "영국에서는 계산대 앞에 늘어선 줄을 queue, 계산대를 till이라고 합니다."],
    tapPayment: ["Can I tap my card here?", "여기에 카드를 대면 되나요?", "Yes, hold it near the screen.", "네, 화면 가까이에 대 주세요.", "tap은 카드나 휴대폰을 결제 단말기에 가까이 대는 동작을 가리킵니다."],
    payCash: ["Do you take cash?", "현금으로 결제할 수 있나요?", "Yes, but we haven't got change for a fifty.", "네, 다만 50파운드 지폐는 거슬러 드리기 어려워요.", "매장에서 take는 특정 결제 수단을 받는다는 뜻입니다. change for a fifty는 50파운드 지폐를 받고 내줄 거스름돈을 뜻합니다."],
    ownBag: ["I've brought my own bag.", "제가 쓸 가방을 가져왔어요.", "Great, I'll put everything in there.", "좋아요. 거기에 다 담아 드릴게요.", "my own bag은 매장에서 주는 봉투 대신 직접 가져온 가방을 뜻합니다."],
    fragileWrap: ["Could you wrap this so it won't break?", "이거 깨지지 않게 포장해 주시겠어요?", "Sure, I'll use some bubble wrap.", "네, 에어캡으로 싸 드릴게요.", "so it won’t break를 덧붙이면 포장을 부탁하는 이유가 분명해집니다."],
    paperReceipt: ["Could I have a paper receipt?", "종이 영수증을 받을 수 있을까요?", "Here you go.", "여기 있습니다.", "이메일이나 문자로 받는 전자 영수증과 구별하려면 receipt 앞에 paper를 붙입니다."],
    doubleCharge: ["I think I was charged twice for this.", "이 물건이 두 번 결제된 것 같아요.", "Let me check your receipt.", "영수증을 확인해 볼게요.", "be charged는 요금이 청구된다는 뜻입니다. twice로 같은 물건의 중복 결제를 알립니다."],
    refundPolicy: ["Can I return this if it doesn't fit?", "사이즈가 안 맞으면 반품할 수 있나요?", "Yes, just keep the tags on.", "네, 상품 태그는 떼지 마세요.", "return은 구매한 상품을 돌려주는 일입니다. if 뒤에 반품이 필요할 수 있는 상황을 덧붙입니다."]
  }},
  { id: 'directions', group: '여행', name: '길 찾기', speaker: '여행객', listener: '안내하는 사람', tile: 1, color: '#d7e8d7', rows: {
    museumRoute: ["Excuse me, how do I get to the museum?", "실례합니다. 박물관에 어떻게 가나요?", "Go straight on past the post office.", "우체국을 지나 쭉 가세요.", "낯선 사람에게 길을 물을 때 Excuse me로 말을 건 뒤 목적지까지 가는 방법을 묻습니다."],
    nearestStop: ["Where's the nearest bus stop?", "가장 가까운 버스 정류장은 어디예요?", "Right across the street.", "길 바로 건너편에 있어요.", "여러 장소 중 현재 위치에서 가장 가까운 곳을 찾을 때 the nearest를 씁니다."],
    rightDirection: ["Am I heading towards the river?", "저 지금 강 쪽으로 가고 있나요?", "Actually, the river is behind you.", "강은 지금 뒤쪽에 있어요.", "head towards는 어떤 곳을 향해 가는 중이라는 뜻입니다."],
    mapLocation: ["Could you show me where we are on this map?", "이 지도에서 지금 위치를 짚어 주시겠어요?", "We're right here by the fountain.", "여기 분수대 옆에 있어요.", "지도에서 현재 위치를 물을 때는 show me 뒤에 where we are라는 어순을 씁니다."],
    walkTime: ["How long does it take to walk there?", "거기까지 걸어서 얼마나 걸리나요?", "About fifteen minutes.", "15분 정도요.", "How long은 걸리는 시간을, How far는 거리를 묻습니다."],
    turnCorner: ["Do I turn left at the traffic lights?", "신호등에서 왼쪽으로 돌면 되나요?", "Yes, then go past the bakery.", "네, 그런 다음 빵집을 지나가세요.", "길 안내에서 the traffic lights는 신호등을 뜻합니다. at은 방향을 바꿀 지점을 나타냅니다."],
    crossStreet: ["Where can I cross the road?", "어디서 길을 건너면 되나요?", "There's a zebra crossing just round the corner.", "바로 저 모퉁이를 돌면 횡단보도가 있어요.", "길을 건너는 동작은 cross the road, 흰 줄무늬가 있는 횡단보도는 zebra crossing라고 합니다."],
    entranceSide: ["Which side of the building is the entrance on?", "건물 어느 쪽에 입구가 있나요?", "It's on the side facing the park.", "공원을 마주 보는 쪽에 있어요.", "건물의 어느 면에 입구가 있는지 물을 때 which side와 on을 함께 씁니다."],
    pastHotel: ["Have I gone past the hotel?", "제가 호텔을 벌써 지나쳤나요?", "Yes, it's just back there on your left.", "네, 조금만 돌아가시면 왼쪽에 있어요.", "go past는 어떤 장소를 지나간다는 뜻입니다. 지금 그곳을 지나친 상태인지 현재완료로 묻습니다."],
    landmark: ["What should I look for along the way?", "가는 길에 뭘 보고 찾아가면 될까요?", "Look for a big red sign.", "커다란 빨간 간판을 찾으세요.", "길을 찾는 데 도움이 되는 건물이나 표지판을 물을 때 look for를 씁니다."],
    subwayLine: ["Which Tube line goes to Oxford Circus?", "옥스퍼드 서커스역에 가려면 어느 지하철 노선을 타야 하나요?", "Take the Victoria line.", "빅토리아선을 타세요.", "런던 지하철은 흔히 the Tube라고 부릅니다. 노선을 물을 때는 which Tube line을 씁니다."],
    platformNumber: ["Which platform do I need for the airport train?", "공항행 열차는 어느 승강장에서 타나요?", "Platform three, downstairs.", "아래층 3번 승강장이에요.", "platform은 기차나 지하철을 타고 내리는 승강장을 뜻합니다."],
    trainDirection: ["Does this train go to the city centre?", "이 열차는 시내 쪽으로 가나요?", "No, take the one on the other side.", "아니요, 반대편 열차를 타세요.", "같은 노선에서 진행 방향을 확인할 때 씁니다. 영국에서는 도심을 the city centre라고 합니다."],
    directRide: ["Can I get there without changing buses?", "버스를 갈아타지 않고 갈 수 있나요?", "Yes, the number twelve goes straight there.", "네, 12번이 거기까지 바로 가요.", "without 뒤에는 동사의 -ing형을 씁니다. changing buses는 버스를 갈아타는 일입니다."],
    getOff: ["Which stop should I get off at?", "어느 정류장에서 내려야 하나요?", "Get off at Regent's Park.", "리젠츠 파크에서 내리세요.", "버스나 열차에서 내릴 때는 get off를 쓰고, 내릴 지점 앞에 at을 붙입니다."],
    stopsLeft: ["How many more stops until the zoo?", "동물원까지 몇 정거장 남았나요?", "The zoo is two stops away.", "두 정거장 더 가시면 동물원이에요.", "남은 정거장 수는 how many stops로 묻습니다. two stops away는 두 정거장 거리라는 뜻입니다."],
    stationExit: ["Which exit is closest to the market?", "어느 출구가 시장에서 가장 가까운가요?", "Take exit four.", "4번 출구로 나가세요.", "closest to 뒤에 목적지를 넣으면 여러 출구 중 어디가 가장 가까운지 물을 수 있습니다."],
    stepFree: ["Is there a way to get there without using stairs?", "계단을 이용하지 않고 갈 수 있는 길이 있나요?", "Yes, there's a lift round the corner.", "네, 모퉁이를 돌면 엘리베이터가 있어요.", "영국에서 엘리베이터는 lift라고 합니다. 계단이 없는 길을 찾을 때는 without using stairs를 덧붙입니다."],
    alternateRoute: ["This road is closed. Is there another way?", "이 길이 막혀 있는데 다른 길이 있나요?", "Yes, go through the park.", "네, 공원을 가로질러 가세요.", "공사나 행사로 길이 통제될 때 another way로 다른 경로를 묻습니다."],
    repeatDirections: ["Could you repeat the last part?", "마지막 부분을 다시 말씀해 주시겠어요?", "Sure. Turn right after the bridge.", "네. 다리를 건넌 뒤 오른쪽으로 도세요.", "길 안내 중 마지막 설명만 놓쳤다면 the last part로 다시 듣고 싶은 부분을 지정합니다."]
  }},
  { id: 'teacher', group: '학교', name: '선생님이 많이 쓰는 표현', speaker: '선생님', listener: '학생', tile: 6, color: '#ffe0c1', rows: {
    takeSeats: ["Please take your seats.", "다들 자리에 앉으세요.", "Can I sit by the window?", "창가에 앉아도 돼요?", "수업을 시작하기 전에 여러 학생에게 앉으라고 할 때는 seats를 복수로 씁니다."],
    attendance: ["Say “here” when I take the register.", "이름을 부르면 ‘네’ 하고 대답하세요.", "Should I raise my hand, too?", "손도 같이 들어야 하나요?", "영국 학교에서 출석을 확인하는 일은 take the register라고 합니다. 이름을 부르면 Here라고 답합니다."],
    desksClear: ["Please clear everything off your desks.", "책상 위에 있는 물건을 모두 치우세요.", "Should we put our pencils away, too?", "연필도 넣어야 하나요?", "시험이나 활동에 앞서 책상 위를 비우도록 안내할 때 clear … off를 씁니다."],
    openBooks: ["Open your books at page thirty.", "책 30쪽을 펴세요.", "Do we start at the top?", "맨 위부터 시작하나요?", "특정 쪽을 펴라는 지시에는 open your books at page 뒤에 쪽수를 넣습니다."],
    boardFocus: ["Look at the example on the board.", "칠판에 있는 예문을 보세요.", "Do you mean the one in blue?", "파란색으로 쓴 문장 말씀이세요?", "칠판이나 전자 칠판에 적힌 내용은 on the board로 나타냅니다."],
    listenFirst: ["Listen all the way through the first time.", "처음에는 끝까지 쭉 들어 보세요.", "Will we hear it again?", "한 번 더 들을 수 있나요?", "all the way through는 중간에 멈추지 않고 처음부터 끝까지라는 뜻입니다."],
    readAloud: ["Could you read the first paragraph aloud?", "첫 문단을 소리 내서 읽어 줄래요?", "Sure. Should I read the title, too?", "네. 제목도 읽을까요?", "aloud는 다른 사람이 들을 수 있도록 소리 내어 읽거나 말할 때 씁니다."],
    raiseHands: ["Put your hand up if you've got a question.", "질문이 있으면 손을 드세요.", "Could you explain the last step?", "마지막 단계를 설명해 주실 수 있나요?", "교실에서 질문할 때 손을 드는 동작은 put your hand up이라고 합니다."],
    findPartner: ["Find a partner for this activity.", "이번 활동을 함께 할 짝을 찾으세요.", "Can I work with Mia?", "미아랑 같이 해도 될까요?", "두 명이 한 조로 활동할 때 함께할 상대를 partner라고 합니다."],
    groupFour: ["Get into groups of four.", "네 명씩 모둠을 만드세요.", "We need one more person.", "저희 모둠은 한 명이 더 필요해요.", "groups of four는 한 모둠에 네 명씩이라는 뜻입니다. four groups는 모둠이 총 네 개라는 뜻입니다."],
    alternateReading: ["Take it in turns to read the questions.", "번갈아 가며 문제를 읽으세요.", "I'll go first.", "제가 먼저 할게요.", "take it in turns to 뒤에 동사원형을 붙이면 어떤 활동을 돌아가며 하는지 나타냅니다."],
    passHandouts: ["Please hand out these worksheets.", "이 학습지들을 나눠 주세요.", "One for each person?", "한 사람당 한 장씩인가요?", "hand out은 여기서 여러 사람에게 자료를 나눠 준다는 뜻입니다."],
    circleAnswer: ["Circle the correct answer.", "정답에 동그라미를 치세요.", "Can we choose more than one?", "두 개 이상 골라도 돼요?", "circle을 동사로 쓰면 글자나 보기 주위에 동그라미를 그린다는 뜻입니다."],
    showWork: ["Show your working for each question.", "문제마다 풀이 과정을 쓰세요.", "Can I draw a diagram?", "그림으로 나타내도 되나요?", "수학 시간에 show your working은 답을 구한 과정을 종이에 남기라는 뜻입니다."],
    explainReason: ["What makes you think that?", "어떤 점을 보고 그렇게 생각했나요?", "The picture gave me a clue.", "그림을 보고 힌트를 얻었어요.", "학생에게 생각의 근거를 물어 스스로 설명하도록 이끌 때 씁니다."],
    checkTogether: ["Compare your answers with your partner's.", "짝의 답과 자기 답을 비교해 보세요.", "We got different answers for number two.", "저희는 2번 답이 서로 달라요.", "partner’s 뒤에는 앞에 나온 answers가 생략되어 있습니다."],
    fiveLeft: ["You have five minutes left.", "5분 남았습니다.", "Can we finish this at home?", "집에서 마저 해도 되나요?", "시간 뒤에 left를 붙여 활동에 쓸 수 있는 시간이 얼마나 남았는지 알립니다."],
    submitWork: ["Hand in your papers before you leave.", "나가기 전에 답안지를 제출하세요.", "Where should we put them?", "어디에 놓으면 될까요?", "hand in은 과제나 답안지를 제출한다는 뜻입니다. 대명사를 쓰면 hand them in이 됩니다."],
    homeworkReading: ["Read chapter three for tomorrow.", "내일 수업 전까지 3장을 읽어 오세요.", "Should we take notes?", "읽으면서 필기해야 하나요?", "for tomorrow는 내일 수업을 준비하기 위해 미리 해야 하는 일을 나타냅니다."],
    lineUp: ["Line up by the door, please.", "문 옆에 줄을 서세요.", "Are we going to the sports hall?", "체육관에 가나요?", "line up은 줄을 서라는 뜻이고 by the door는 줄을 설 위치를 나타냅니다."]
  }},
  { id: 'student', group: '학교', name: '학생이 많이 쓰는 표현', speaker: '학생', listener: '선생님', tile: 0, color: '#eee1c5', rows: {
    lateArrival: ["Sorry I'm late. May I come in?", "늦어서 죄송해요. 들어가도 될까요?", "Yes, please take a seat.", "네, 자리에 앉으세요.", "교실에 늦게 도착했을 때 먼저 사과한 뒤 May I로 들어가도 되는지 정중하게 묻습니다."],
    forgotBook: ["I left my textbook at home.", "교과서를 집에 두고 왔어요.", "You can share with your partner today.", "오늘은 짝과 같이 봐도 돼요.", "leave 뒤에 물건과 장소를 차례로 말하면 어디에 두고 왔는지 설명할 수 있습니다."],
    extraSheet: ["Could I get another copy of the worksheet?", "학습지를 한 장 더 받을 수 있을까요?", "Sure, here you go.", "그럼요. 여기 있어요.", "another copy는 같은 자료를 한 부 더 달라고 할 때 쓰는 표현입니다."],
    pencilLoan: ["Could I borrow a pencil until the end of the lesson?", "수업 끝날 때까지 연필 하나 빌릴 수 있을까요?", "Of course. Bring it back before you go.", "그럼요. 가기 전에 돌려주세요.", "물건을 빌릴 때는 borrow를 쓰고 until 뒤에 언제까지 쓸지 덧붙입니다."],
    pageAgain: ["Which page should I turn to?", "몇 쪽을 펴면 될까요?", "Page forty-two.", "42쪽이에요.", "turn to는 책에서 특정 쪽을 펼 때 쓰는 표현입니다."],
    missedInstructions: ["I missed the instructions. What should I do first?", "설명을 놓쳤어요. 먼저 뭘 해야 하나요?", "Start by reading the passage.", "우선 지문부터 읽으세요.", "missed the instructions는 무엇을 하라는 안내를 듣지 못했을 때 씁니다."],
    goOverAgain: ["Could you go over that again?", "그 부분을 다시 설명해 주시겠어요?", "Sure. Let's try a different example.", "그럼요. 다른 예로 살펴봅시다.", "go over는 수업 내용을 짚어 가며 설명하거나 복습한다는 뜻입니다."],
    wordMeaning: ["What does “predict” mean?", "predict가 무슨 뜻이에요?", "It means to say what you think will happen.", "앞으로 어떤 일이 일어날지 예상해서 말한다는 뜻이에요.", "What does 뒤에 모르는 단어를 넣고 mean으로 질문을 마칩니다."],
    pronounceWord: ["How do you pronounce “knight”?", "knight는 어떻게 발음하나요?", "It sounds just like “night.”", "night와 똑같이 발음해요.", "글로 본 단어를 어떻게 소리 내어 읽는지 물을 때 pronounce를 씁니다."],
    checkAnswer: ["Did I get this one right?", "저 이 문제 맞혔나요?", "Yes, that's exactly right.", "네, 정확히 맞았어요.", "get something right는 문제의 답을 맞히거나 일을 제대로 해낸다는 뜻입니다."],
    stuckStep: ["I'm stuck on the second step.", "두 번째 단계에서 막혔어요.", "Let's look at it together.", "같이 살펴볼까요?", "be stuck on 뒤에 막힌 부분을 구체적으로 말하면 필요한 도움을 요청하기 쉽습니다."],
    speakUp: ["Could you speak a little louder?", "조금 더 크게 말씀해 주시겠어요?", "Is this better?", "이제 좀 더 잘 들리나요?", "louder는 목소리의 크기를, more slowly는 말하는 속도를 조절해 달라고 할 때 씁니다."],
    moveCloser: ["May I move closer to the board?", "칠판에 더 가까운 자리로 옮겨도 될까요?", "Sure, there's a seat in the front row.", "그럼요. 맨 앞줄에 자리가 있어요.", "move closer to 뒤에 더 가까이 가고 싶은 대상을 넣습니다."],
    restroom: ["May I go to the toilet?", "화장실에 다녀와도 될까요?", "Yes, you may.", "네, 다녀오세요.", "영국 학교에서 수업 중 화장실에 갈 허락을 구할 때 자주 쓰는 말입니다."],
    nurseOffice: ["I don't feel well. Could I go to the medical room?", "몸이 안 좋아요. 보건실에 가도 될까요?", "Of course. I'll ask someone to go with you.", "네. 다른 친구가 같이 가도록 할게요.", "영국 학교에서 몸이 아플 때 찾아가는 보건실은 medical room이라고도 합니다."],
    calculator: ["Are we allowed to use calculators?", "계산기를 사용해도 되나요?", "Only for the last two problems.", "마지막 두 문제에서만 쓸 수 있어요.", "be allowed to는 수업이나 시험 규칙상 어떤 행동이 허용되는지 물을 때 씁니다."],
    homeworkTonight: ["Do we have any homework tonight?", "오늘 저녁에 할 숙제 있나요?", "Yes, finish the questions on page ten.", "네, 10쪽에 있는 문제를 다 풀어 오세요.", "homework는 셀 수 없는 명사이므로 여러 과제를 말할 때도 보통 복수형을 쓰지 않습니다."],
    projectDeadline: ["When is the project due?", "프로젝트는 언제까지 제출해야 하나요?", "It's due next Friday.", "다음 주 금요일까지예요.", "due는 과제나 프로젝트를 제출해야 하는 기한을 나타냅니다."],
    uploadHomework: ["Where should I upload my assignment?", "과제를 어디에 올리면 되나요?", "Use the link on our class page.", "학급 페이지에 있는 링크를 이용하세요.", "온라인으로 파일을 올릴 때는 upload를 씁니다. where로 제출할 위치를 묻습니다."],
    makeUpQuiz: ["Can I take the test I missed yesterday?", "어제 못 본 시험을 따로 볼 수 있을까요?", "Yes, pop in after school.", "네, 방과 후에 들르세요.", "the test I missed는 보지 못한 시험을 가리킵니다. pop in은 잠깐 들르라는 뜻입니다."]
  }}
];

const expressions = topics.flatMap(t =>
  Object.entries(t.rows).map(([id, [en, ko, cue, translation, tip]]) =>
    ({ id, topic:t.id, group:t.group, speaker:t.speaker, listener:t.listener, en, ko, cue, translation, tip })));
