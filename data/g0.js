/* 문법 기초 단계의 예시문제. 단원마다 네 분야, 분야마다 다섯 문제다
   [문장, 해석, 정답, 오답, 해설, 근거가 되는 핵심의 번호]. 번호는 grammar.js의 c에서 1부터 센다
   대화는 \n으로 줄을 나눈다. 빈칸은 ____ 하나다
   [ ]로 묶은 곳이 있으면 틀린 곳을 찾는 문제다. 정답 칸에는 틀린 말, 오답 칸에는 고친 말을 적는다 */
(window.GRAM ??= {})[0] = {
  // be동사
  0: {
    daily: [
      ["Where are you from?\nI ____ from Korea.", "어디에서 왔어요?\n한국에서 왔어요.", "am", ["is", "are"], "주어가 I면 am을 써요.", 1],
      ["Where are my keys?\nThey ____ on the kitchen table.", "제 열쇠 어디 있어요?\n부엌 식탁 위에 있어요.", "are", ["is", "am"], "they는 여럿이라 are를 써요. 뒤에 장소가 오면 ‘~에 있다’는 뜻이에요.", 2],
      ["____ this seat free?\nYes, it is.", "이 자리 비었어요?\n네, 비었어요.", "Is", ["Are", "Does"], "free는 동사가 아니라서 Does로 묻지 않아요. this seat은 하나라서 Is예요.", 4],
      ["____ there a pharmacy near here?\nYes, there's one on Park Street.", "이 근처에 약국이 있나요?\n네, 파크 스트리트에 하나 있어요.", "Is", ["Are", "Does"], "There is를 묻는 말로 바꾸면 Is there예요. 약국 하나를 물으니 Is를 써요.", 5],
      ["The floor is wet. ____ careful.\nOh, thank you.", "바닥이 젖었어요. 조심하세요.\n아, 고마워요.", "Be", ["Are", "Is"], "careful은 동사가 아니라서 시키는 말을 be로 시작해요.", 7],
    ],
    foot: [
      ["Are you OK to play?\nNo, my ankle ____ sore.", "뛸 수 있겠어요?\n아니요, 발목이 아파요.", "is", ["are", "am"], "my ankle은 하나라서 is를 써요.", 1],
      ["How many subs do we have?\nThere ____ five players on the bench.", "교체 선수가 몇 명이에요?\n벤치에 다섯 명 있어요.", "are", ["is", "am"], "뒤에 오는 five players가 여럿이라 are를 써요.", 5],
      ["You look tired.\nI ____ tired. I can still run.", "지쳐 보여요.\n안 지쳤어요. 아직 뛸 수 있어요.", "am not", ["don't", "not am"], "tired는 동사가 아니라서 don't를 쓰지 않아요. be동사 뒤에 not을 붙여요.", 3],
      ["What do you think of the new kit?\nI ____ it.", "새 유니폼 어때요?\n마음에 들어요.", "like", ["am like", "be like"], "like가 동사라서 be동사를 함께 쓰지 않아요.", 6],
      ["Is Saturday's game an easy one?\nNo, it will ____ hard. They are strong.", "토요일 경기는 쉬울까요?\n아니요, 힘들 거예요. 상대가 강해요.", "be", ["is", "are"], "will 뒤에는 be를 그대로 써요.", 7],
    ],
    exam: [
      ["The brain ____ a small part of the body, but it uses a lot of energy.", "뇌는 몸의 작은 부분이지만 에너지를 많이 써요.", "is", ["are", "be", "being"], "주어 the brain은 하나라서 is를 써요. be나 being만으로는 문장의 동사가 될 수 없어요.", 1],
      ["There ____ many reasons why people move to cities.", "사람들이 도시로 옮겨 가는 데에는 여러 이유가 있어요.", "are", ["is", "be", "has"], "뒤에 오는 many reasons가 여럿이라 are를 써요. ‘있다’라고 옮겨도 has는 쓰지 않아요.", 5],
      ["Good habits can ____ hard to build but easy to lose.", "좋은 습관은 만들기는 어렵고 잃기는 쉬울 수 있어요.", "be", ["are", "is", "being"], "조동사 can 뒤에는 be를 그대로 써요.", 7],
      ["Most desert plants [are live] for [many] years, and [their] roots [are] very long.", "사막 식물은 대부분 여러 해를 살고 뿌리가 아주 길어요.", "are live", ["live"], "live가 이미 동사라서 앞의 are를 빼야 해요.", 6],
      ["Some birds [are not] able to fly, but [they] [is] very fast [on] the ground.", "어떤 새는 날지 못하지만 땅에서 아주 빨라요.", "is", ["are"], "they는 여럿이라 are를 써요.", 1],
    ],
    toeic: [
      ["The meeting room ____ on the third floor.", "회의실은 3층에 있어요.", "is", ["are", "be", "being"], "the meeting room은 하나라서 is예요. 뒤에 장소가 오면 ‘~에 있다’는 뜻이에요.", 2],
      ["Our new products ____ available online now.", "저희 새 제품을 지금 온라인에서 살 수 있어요.", "are", ["is", "be", "being"], "products는 여럿이라 are를 써요.", 1],
      ["There ____ a problem with your order, so please call us.", "주문에 문제가 있으니 전화해 주세요.", "is", ["are", "be", "have"], "뒤에 오는 a problem이 하나라서 is예요.", 5],
      ["Please ____ ready to show your ID at the front desk.", "안내 데스크에서 신분증을 보여 줄 준비를 해 주세요.", "be", ["are", "is", "being"], "Please로 시작하는 시키는 말이라 be를 그대로 써요.", 7],
      ["The parking lot ____ available on weekends, so please park on the street.", "주차장은 주말에 쓸 수 없으니 길가에 주차해 주세요.", "isn't", ["aren't", "doesn't", "don't"], "available은 동사가 아니라서 doesn't를 쓰지 않아요. the parking lot은 하나라서 isn't예요.", 3],
    ],
  },
  // 일반동사 현재형
  1: {
    daily: [
      ["What time do you usually get up?\nI ____ up at six.", "보통 몇 시에 일어나요?\n여섯 시에 일어나요.", "get", ["gets", "getting"], "늘 하는 일이라 현재형이에요. 주어가 I면 동사를 그대로 써요.", 1],
      ["Where does your sister work?\nShe ____ at a hospital.", "언니는 어디에서 일해요?\n병원에서 일해요.", "works", ["work", "working"], "she 뒤에는 동사에 s를 붙여요.", 3],
      ["When is the next train to London?\nIt ____ at 9:40.", "런던으로 가는 다음 기차가 언제예요?\n9시 40분에 떠나요.", "leaves", ["leave", "leaving"], "정해진 시간표는 현재형으로 말해요. it이 주어라 s를 붙여요.", 6],
      ["Is your dad home?\nNot yet. He ____ work at six.", "아빠 집에 계세요?\n아직이요. 여섯 시에 일이 끝나요.", "finishes", ["finish", "finishs"], "-sh로 끝나는 동사에는 es를 붙여요.", 5],
      ["Do people here like tea?\nYes, everyone ____ tea.", "여기 사람들은 차를 좋아해요?\n네, 모두 차를 마셔요.", "drinks", ["drink", "drinking"], "everyone은 하나로 봐서 s를 붙여요.", 4],
    ],
    foot: [
      ["Who takes the corners?\nMina ____ them.", "코너킥은 누가 차요?\n미나가 차요.", "takes", ["take", "taking"], "Mina는 한 사람이라 s를 붙여요.", 3],
      ["What do you do before training?\nWe always ____ for ten minutes.", "훈련 전에 뭘 해요?\n늘 10분 동안 스트레칭해요.", "stretch", ["stretches", "stretching"], "늘 하는 일이라 현재형이고, we는 여럿이라 그대로 써요.", 1],
      ["Does he shoot a lot?\nYes, he ____ to score every time.", "그 선수는 슛을 많이 해요?\n네, 매번 골을 넣으려고 해요.", "tries", ["trys", "try"], "try는 ‘자음 + y’로 끝나서 y를 ies로 바꿔요.", 5],
      ["Do the new players speak Korean?\nYes, both of them ____ a little.", "새로 온 선수들은 한국어를 해요?\n네, 둘 다 조금 해요.", "speak", ["speaks", "speaking"], "both of them은 두 사람이라 s를 붙이지 않아요.", 4],
      ["What time is the match tomorrow?\nIt ____ at three.", "내일 경기 몇 시예요?\n세 시에 시작해요.", "starts", ["start", "starting"], "내일 일이어도 정해진 시간표라 현재형이에요. it이 주어라 s를 붙여요.", 6],
    ],
    exam: [
      ["The Earth ____ around the Sun once a year.", "지구는 1년에 한 번 태양 주위를 돌아요.", "moves", ["move", "moving", "to move"], "변하지 않는 사실이라 현재형이에요. the Earth는 하나라서 s를 붙여요.", 2],
      ["Everyone ____ sleep, but some people need more than others.", "누구나 잠이 필요하지만 어떤 사람은 남보다 더 자야 해요.", "needs", ["need", "needing", "to need"], "everyone은 뜻으로는 여럿 같아도 하나로 봐요.", 4],
      ["A mother bird ____ food to her babies many times a day.", "어미 새는 하루에도 여러 번 새끼에게 먹이를 날라요.", "carries", ["carry", "carrys", "carrying"], "carry는 ‘자음 + y’로 끝나서 carries가 돼요.", 5],
      ["Bees [visit] [many] flowers, and [each] bee [carry] a little pollen back to its home.", "벌은 많은 꽃을 찾아가고, 저마다 꽃가루를 조금씩 집으로 날라요.", "carry", ["carries"], "each bee는 하나로 봐서 carries예요.", 4],
      ["Plants [need] light, so [they] [grows] toward the window when a room [is] dark.", "식물은 빛이 필요해서 방이 어두우면 창문 쪽으로 자라요.", "grows", ["grow"], "주어 they가 여럿이라 s를 붙이지 않아요.", 4],
    ],
    toeic: [
      ["The store ____ at 9 a.m. every day except Sunday.", "그 가게는 일요일만 빼고 매일 오전 9시에 열어요.", "opens", ["open", "opening", "to open"], "매일 되풀이되는 일이라 현재형이에요. the store는 하나라서 s를 붙여요.", 1],
      ["Mr. Baek ____ office furniture to schools and hospitals.", "백 씨는 학교와 병원에 사무용 가구를 팔아요.", "sells", ["sell", "selling", "to sell"], "Mr. Baek은 한 사람이라 s를 붙여요.", 3],
      ["The shuttle bus to the airport ____ every thirty minutes.", "공항으로 가는 셔틀버스는 30분마다 떠나요.", "leaves", ["leave", "leaving", "to leave"], "정해진 시간표는 현재형으로 말해요. 주어 the shuttle bus는 하나예요.", 6],
      ["Ms. Lopez ____ to all customer emails within one day.", "로페즈 씨는 고객 메일에 모두 하루 안에 답해요.", "replies", ["reply", "replys", "replying"], "reply는 ‘자음 + y’로 끝나서 replies가 돼요.", 5],
      ["All employees ____ a free lunch on Fridays.", "모든 직원은 금요일마다 무료 점심을 먹어요.", "get", ["gets", "getting", "to get"], "all employees는 여럿이라 s를 붙이지 않아요.", 4],
    ],
  },
  // 부정문과 의문문
  2: {
    daily: [
      ["Do you eat meat?\nNo, I ____.", "고기를 드세요?\n아니요, 안 먹어요.", "don't", ["am not", "doesn't"], "Do로 물었으니 do로 답해요. 주어가 I라서 don't예요.", 2],
      ["____ your brother live in London?\nYes, he does.", "형이 런던에 살아요?\n네, 살아요.", "Does", ["Do", "Is"], "동사 live가 있고 주어가 한 사람이라 Does로 물어요.", 2],
      ["____ you hungry?\nYes, I am. Let's eat.", "배고파요?\n네, 배고파요. 먹어요.", "Are", ["Do", "Does"], "hungry는 동사가 아니라서 be동사로 물어요.", 4],
      ["It's a nice day, ____?\nYes, it is.", "날씨가 좋네요, 그렇죠?\n네, 좋네요.", "isn't it", ["doesn't it", "wasn't it"], "앞이 is로 된 긍정문이라 isn't it을 붙여요.", 6],
      ["Don't you like spicy food?\n____. I eat it every day.", "매운 음식 안 좋아해요?\n아니요, 좋아해요. 매일 먹어요.", "Yes, I do", ["No, I don't", "Yes, I don't"], "좋아하는 것이 사실이니 Yes로 답해요. Yes 뒤에는 긍정이 와요.", 7],
    ],
    foot: [
      ["Where's Leo today?\nHe ____ train with us on Fridays.", "레오 오늘 어디 있어요?\n금요일에는 우리와 훈련하지 않아요.", "doesn't", ["don't", "isn't"], "동사 train이 있고 주어가 he라서 doesn't를 써요.", 1],
      ["Does your coach ____ a lot?\nYes, very loudly.", "코치님이 소리를 많이 지르세요?\n네, 아주 크게요.", "shout", ["shouts", "shouting"], "앞에 does가 있으니 동사는 원래 모양이에요.", 3],
      ["____ argue with the referee.\nSorry, coach.", "심판과 말다툼하지 마세요.\n죄송해요, 코치님.", "Don't", ["Doesn't", "Not"], "하지 말라고 할 때는 Don't로 시작해요.", 5],
      ["You play on the right, ____?\nYes, I do.", "오른쪽에서 뛰죠, 그렇죠?\n네, 맞아요.", "don't you", ["aren't you", "didn't you"], "앞에 일반동사 play가 있는 긍정문이라 don't you를 붙여요.", 6],
      ["Let's ____ a short corner.\nGood idea.", "짧은 코너킥을 해 봐요.\n좋은 생각이에요.", "try", ["trying", "to try"], "Let's 뒤에는 동사의 원래 모양을 써요.", 5],
    ],
    exam: [
      ["Snakes ____ have ears on the outside, but they can feel sounds through the ground.", "뱀은 겉으로 드러난 귀가 없지만 땅으로 소리를 느낄 수 있어요.", "don't", ["doesn't", "aren't", "isn't"], "동사 have가 있고 snakes가 여럿이라 don't를 써요.", 1],
      ["A healthy diet does not ____ that you can never eat sweets.", "건강한 식사가 단것을 절대 먹을 수 없다는 뜻은 아니에요.", "mean", ["means", "meaning", "meant"], "does not 뒤에는 동사의 원래 모양을 써요.", 3],
      ["Success ____ always about talent; it is also about time and effort.", "성공이 늘 재능만의 문제는 아니에요. 시간과 노력의 문제이기도 해요.", "isn't", ["doesn't", "don't", "aren't"], "뒤에 동사가 없어서 be동사로 말해요. success는 하나라서 isn't예요.", 4],
      ["Owls [hunt] at night, but [they] don't [flies] very [far] from home.", "올빼미는 밤에 사냥하지만 집에서 아주 멀리 날아가지는 않아요.", "flies", ["fly"], "don't 뒤에는 동사의 원래 모양을 써요.", 3],
      ["Oil [is] lighter [than] water and [isn't] mix with it, so it [stays] on top.", "기름은 물보다 가볍고 물과 섞이지 않아요. 그래서 물 위에 떠 있어요.", "isn't", ["doesn't"], "동사 mix가 있으니 be동사가 아니라 doesn't를 써요.", 4],
    ],
    toeic: [
      ["The office ____ accept cash payments.", "그 사무실은 현금을 받지 않아요.", "doesn't", ["don't", "isn't", "not"], "동사 accept가 있고 the office는 하나라서 doesn't를 써요.", 1],
      ["____ the hotel provide free breakfast?", "그 호텔은 무료 아침 식사를 주나요?", "Does", ["Do", "Is", "Are"], "동사 provide가 있고 the hotel은 하나라서 Does로 물어요.", 2],
      ["Please do not ____ your seat until the bus stops.", "버스가 멈출 때까지 자리에서 일어나지 마세요.", "leave", ["leaves", "leaving", "left"], "‘~하지 마세요’는 do not 뒤에 동사의 원래 모양을 써요.", 5],
      ["This printer does not ____ color copies.", "이 프린터로는 컬러 복사를 할 수 없어요.", "make", ["makes", "making", "made"], "does not 뒤에는 동사의 원래 모양을 써요.", 3],
      ["The staff meeting is on Thursday, ____?", "직원회의가 목요일이죠, 그렇죠?", "isn't it", ["doesn't it", "isn't he", "aren't they"], "앞이 is로 된 긍정문이고 주어가 하나라서 isn't it을 붙여요.", 6],
    ],
  },
  // 명사와 관사
  3: {
    daily: [
      ["Can I help you?\nYes, I'd like ____ umbrella, please.", "도와드릴까요?\n네, 우산을 하나 사고 싶어요.", "an", ["a", "two"], "umbrella는 모음 소리로 시작해서 an을 써요.", 1],
      ["Do you have any ____?\nYes, two bags.", "짐 있으세요?\n네, 가방 두 개요.", "luggage", ["luggages", "a luggage"], "luggage는 세지 않는 말이라 a나 s를 붙이지 않아요.", 3],
      ["How do you get to school?\nI go ____.", "학교에 어떻게 가요?\n버스로 가요.", "by bus", ["by a bus", "by the bus"], "by 뒤에 타는 것을 말할 때는 a나 the를 쓰지 않아요.", 5],
      ["Is there any milk?\nYes, but only ____.", "우유 있어요?\n네, 그런데 조금뿐이에요.", "a little", ["a few", "many"], "우유는 세지 않는 말이라 a little을 써요.", 6],
      ["Who's that girl?\nShe's ____.", "저 여자아이는 누구예요?\n제 친구예요.", "a friend of mine", ["a my friend", "my a friend"], "a와 my는 겹쳐 쓰지 않아요. ‘내 친구 한 명’은 a friend of mine이에요.", 8],
    ],
    foot: [
      ["What do you need?\nI need ____ ice for my knee.", "뭐가 필요해요?\n무릎에 댈 얼음이 좀 필요해요.", "some", ["an", "many"], "ice는 세지 않는 말이라 an이나 many를 쓰지 않아요. ‘조금’은 some이에요.", 7],
      ["How many ____ did he miss?\nTwo, I think.", "그 선수가 몇 경기를 빠졌어요?\n두 경기인 것 같아요.", "matches", ["matchs", "match"], "-ch로 끝나는 말은 여럿일 때 es를 붙여요.", 2],
      ["Where's ____ ball we used yesterday?\nIt's in the shed.", "어제 쓴 공 어디 있어요?\n창고에 있어요.", "the", ["a", "an"], "어제 쓴 공이라고 뒤에서 알려 주니 the를 써요.", 4],
      ["____ player needs a water bottle.\nOK, coach.", "모든 선수에게 물병이 필요해요.\n네, 코치님.", "Every", ["All", "Many"], "뒤에 player 하나가 왔으니 every를 써요. all과 many 뒤에는 players가 와요.", 7],
      ["Is there time for one more drill?\nYes, we have ____ minutes left.", "훈련을 하나 더 할 시간이 있어요?\n네, 몇 분 남았어요.", "a few", ["a little", "much"], "minutes는 셀 수 있는 말이라 a few를 써요.", 6],
    ],
    exam: [
      ["The teacher gave the class useful ____ about the history of the city.", "선생님은 반 학생들에게 그 도시의 역사에 대한 유용한 정보를 알려 주셨어요.", "information", ["informations", "informative", "inform"], "information은 세지 않는 말이라 s를 붙이지 않아요. useful이 꾸미니 명사 자리예요.", 3],
      ["____ people know the answer because the question is so difficult.", "문제가 너무 어려워서 답을 아는 사람이 거의 없어요.", "Few", ["Little", "Much", "Every"], "people은 셀 수 있는 여럿이라 few를 써요. few는 ‘거의 없는’이라는 뜻이에요.", 6],
      ["When spring comes, the ____ on the trees turn green.", "봄이 오면 나뭇잎이 푸르게 변해요.", "leaves", ["leafs", "leaf", "leave"], "leaf가 여럿이면 leaves예요. 동사 turn에 s가 없으니 주어가 여럿이에요.", 2],
      ["[Every] student has [a] different way of learning, and [many] student [learns] at a different speed.", "학생마다 배우는 방법이 다르고, 배우는 속도도 저마다 달라요.", "many", ["each"], "뒤에 student 하나가 오니 many가 아니라 each를 써요. many 뒤에는 students가 와요.", 7],
      ["[The] Amazon is [a] longest river in South America, and [many] animals live in [it].", "아마존강은 남아메리카에서 가장 긴 강이고, 많은 동물이 거기 살아요.", "a", ["the"], "가장 긴 강은 하나뿐이라 the를 써요.", 4],
    ],
    toeic: [
      ["Dr. Kim is ____ university professor from Seoul.", "김 박사는 서울에서 온 대학교수예요.", "a", ["an", "much", "many"], "university는 u로 시작해도 ‘유’ 소리가 나서 a를 써요.", 1],
      ["We bought new ____ for the meeting room.", "우리는 회의실에 놓을 새 가구를 샀어요.", "furniture", ["furnitures", "furnished", "furnish"], "furniture는 세지 않는 말이라 s를 붙이지 않아요.", 3],
      ["Please sign ____ last page of the contract.", "계약서 마지막 쪽에 서명해 주세요.", "the", ["a", "an", "some"], "마지막 쪽은 하나뿐이라 the를 써요.", 4],
      ["There isn't ____ paper left in the copier.", "복사기에 종이가 하나도 없어요.", "any", ["many", "every", "few"], "아닐 때는 any를 써요. 여기서 paper는 세지 않는 말이에요.", 7],
      ["____ report must be checked by two managers.", "모든 보고서는 관리자 두 사람이 확인해야 해요.", "Each", ["All", "Most", "Several"], "뒤에 report 하나가 왔으니 each를 써요.", 7],
    ],
  },
  // 대명사
  4: {
    daily: [
      ["Is this your jacket?\nNo, it's ____.", "이 재킷 본인 거예요?\n아니요, 그 애 거예요.", "hers", ["her", "she"], "뒤에 물건 이름이 없으니 ‘그 애의 것’이라는 hers를 써요.", 3],
      ["Can you tell ____ the way to the station?\nSure. Go straight.", "역으로 가는 길 좀 알려 주실래요?\n그럼요. 쭉 가세요.", "me", ["I", "my"], "동사 tell 뒤에서 동작을 받는 자리라 me를 써요.", 2],
      ["What time is it?\n____ ten past four.", "몇 시예요?\n네 시 십 분이에요.", "It's", ["This is", "There's"], "시간을 말할 때는 뜻 없는 주어 it을 써요.", 6],
      ["This cup is dirty.\nI'll get you a clean ____.", "이 컵이 더러워요.\n깨끗한 걸로 가져다드릴게요.", "one", ["it", "other"], "같은 종류의 다른 컵 하나를 말하니 one을 써요. it은 바로 그 컵이에요.", 7],
      ["Did your dad fix the bike?\nNo, I fixed it ____.", "아빠가 자전거를 고쳐 주셨어요?\n아니요, 제가 직접 고쳤어요.", "myself", ["mine", "me"], "‘직접’이라고 강조할 때는 myself를 써요.", 5],
    ],
    foot: [
      ["Who scored the goal?\n____ did.", "누가 골을 넣었어요?\n그 선수가 넣었어요.", "She", ["Her", "Hers"], "did 앞의 주어 자리라 she를 써요.", 1],
      ["Is Leo OK?\nNo, he hurt ____ when he fell.", "레오 괜찮아요?\n아니요, 넘어지면서 다쳤어요.", "himself", ["him", "his"], "다친 사람도 레오 자신이라 himself를 써요. him이면 다른 사람을 다치게 한 거예요.", 5],
      ["Where are the cones?\n____ are behind the goal.", "콘 어디 있어요?\n골대 뒤에 있어요.", "They", ["It", "Them"], "cones가 여럿이고 주어 자리라 they로 받아요.", 4],
      ["I have two bottles.\nGood. Keep one and give me ____.", "물병이 두 개 있어요.\n좋아요. 하나는 갖고 나머지 하나는 저를 주세요.", "the other", ["another", "other"], "둘 가운데 남은 하나는 the other예요.", 7],
      ["____ gloves are too small for me.\nHere, try mine.", "저 장갑은 저한테 너무 작아요.\n여기요, 제 걸 껴 보세요.", "Those", ["That", "This"], "gloves가 여럿이라 those를 써요.", 8],
    ],
    exam: [
      ["The heart never rests because ____ has to move blood all day.", "심장은 온종일 피를 보내야 해서 절대 쉬지 않아요.", "it", ["they", "its", "them"], "앞의 the heart 하나를 받고, has의 주어 자리라 it을 써요.", 4],
      ["Children learn to control ____ by playing with others.", "아이들은 다른 아이와 놀면서 스스로를 다스리는 법을 배워요.", "themselves", ["them", "their", "they"], "다스리는 사람도, 다스려지는 사람도 아이들이라 themselves를 써요.", 5],
      ["Some people enjoy being alone, while ____ feel happy in a crowd.", "어떤 사람은 혼자 있기를 즐기고, 또 어떤 사람은 여럿이 모인 곳에서 행복해해요.", "others", ["other", "another", "the other"], "some과 짝이 되어 ‘또 다른 사람들’을 뜻하는 말은 others예요.", 7],
      ["The company [changed] [its] logo because many people could not remember [them] and often mixed it up with [another] one.", "그 회사는 로고를 바꿨어요. 많은 사람이 그것을 기억하지 못하고 다른 로고와 자주 헷갈렸거든요.", "them", ["it"], "가리키는 말이 its logo 하나라서 it으로 받아요.", 4],
      ["Everything [in] nature [are] connected, so [when] one thing changes, [others] change too.", "자연의 모든 것은 이어져 있어서 하나가 바뀌면 다른 것도 바뀌어요.", "are", ["is"], "everything은 하나로 봐서 is를 써요.", 8],
    ],
    toeic: [
      ["Mr. Park finished the report by ____ because his team was away.", "팀원들이 자리를 비워서 박 씨는 보고서를 혼자 마쳤어요.", "himself", ["he", "him", "his"], "‘혼자서’는 by himself예요.", 5],
      ["Please send ____ your new address as soon as possible.", "새 주소를 되도록 빨리 저희에게 보내 주세요.", "us", ["we", "our", "ours"], "동사 send 뒤에서 받는 사람 자리라 us를 써요.", 2],
      ["Ms. Chen said that the blue suitcase was ____.", "첸 씨는 파란 여행 가방이 자기 것이라고 말했어요.", "hers", ["her", "she", "herself"], "뒤에 물건 이름이 없으니 ‘그 사람의 것’이라는 hers를 써요.", 3],
      ["All visitors must show ____ passes at the gate.", "모든 방문객은 정문에서 출입증을 보여 줘야 해요.", "their", ["they", "them", "theirs"], "뒤에 passes라는 물건 이름이 와서 their를 써요.", 3],
      ["The first sample was too dark, so we asked for ____.", "첫 번째 견본이 너무 어두워서 다른 것을 하나 더 달라고 했어요.", "another", ["other", "each other", "one another"], "정해지지 않은 또 하나를 뜻하니 another예요. other는 혼자 쓰지 않아요.", 7],
    ],
  },
  // 현재진행형
  5: {
    daily: [
      ["Where's Mom?\nShe ____ to Grandma on the phone right now.", "엄마 어디 계세요?\n지금 할머니와 통화하고 계세요.", "is talking", ["talking", "are talking"], "지금 하는 일이라 ‘be동사 + ing’예요. she에는 is를 써요.", 1],
      ["What ____ you doing?\nI'm making a sandwich.", "뭐 하고 있어요?\n샌드위치를 만들고 있어요.", "are", ["do", "is"], "진행형은 be동사로 물어요. you와 짝이 되는 말은 are예요.", 3],
      ["Can I turn off the TV?\nNo, I ____ it now.", "텔레비전 꺼도 돼요?\n아니요, 지금 보고 있어요.", "am watching", ["watch", "watching"], "now가 있고 지금 하는 일이라 진행형을 써요.", 4],
      ["Which one do you want?\nI ____ the blue one.", "어느 것을 원하세요?\n파란 걸로 주세요.", "want", ["am wanting", "wanting"], "want는 마음을 말하는 동사라 진행형으로 쓰지 않아요.", 5],
      ["Are you free tonight?\nSorry, I ____ my aunt for dinner.", "오늘 저녁에 시간 있어요?\n미안해요, 이모와 저녁 약속이 있어요.", "am meeting", ["meeting", "meets"], "이미 잡아 둔 약속은 진행형으로 말해요.", 6],
    ],
    foot: [
      ["Why is Leo on the grass?\nHe's ____ down because his leg hurts.", "레오가 왜 잔디에 있어요?\n다리가 아파서 누워 있어요.", "lying", ["lieing", "liing"], "lie는 ie를 y로 바꾸고 ing를 붙여요.", 2],
      ["____ the referee looking?\nNo, he isn't.", "심판이 보고 있어요?\n아니요, 안 보고 있어요.", "Is", ["Does", "Do"], "looking이 있는 진행형이라 be동사로 물어요.", 3],
      ["Look! Their goalkeeper ____ forward.\nShoot now!", "보세요! 상대 골키퍼가 앞으로 나오고 있어요.\n지금 슛하세요!", "is coming", ["coming", "are coming"], "진행형에는 be동사와 ing가 둘 다 있어야 해요. 한 사람이라 is예요.", 1],
      ["Where's the physio?\nShe ____ lunch.", "물리치료사 선생님은 어디 계세요?\n점심을 드시고 계세요.", "is having", ["having", "is haveing"], "have가 ‘먹다’라는 뜻이면 진행형으로 쓸 수 있어요. e를 빼고 ing를 붙여요.", 5],
      ["What are you working on these days?\nI ____ my weak foot.", "요즘 뭘 연습해요?\n잘 안 쓰는 발을 훈련하고 있어요.", "am training", ["training", "trains"], "요즘 이어지는 일도 진행형으로 말해요.", 6],
    ],
    exam: [
      ["The climate ____ these days, and the ice at the North Pole is melting.", "요즘 기후가 바뀌고 있고, 북극의 얼음이 녹고 있어요.", "is changing", ["change", "changing", "are changing"], "these days처럼 요즘 이어지는 일이라 진행형을 써요. the climate는 하나예요.", 6],
      ["Scientists ____ that sleep helps the brain remember things.", "과학자들은 잠이 뇌가 기억하는 것을 돕는다고 믿어요.", "believe", ["are believing", "believing", "believes"], "believe는 생각을 말하는 동사라 진행형으로 쓰지 않아요. scientists는 여럿이라 s를 붙이지 않아요.", 5],
      ["At this very moment, thousands of planes ____ above us.", "바로 지금, 비행기 수천 대가 우리 위를 날고 있어요.", "are flying", ["flying", "is flying", "flies"], "at this very moment는 지금이라 진행형이에요. planes가 여럿이라 are를 써요.", 1],
      ["[Look] [at] the picture. A boy [is] [siting] under a tree, and two dogs are running around him.", "그림을 보세요. 한 소년이 나무 아래에 앉아 있고, 개 두 마리가 그 주위를 뛰고 있어요.", "siting", ["sitting"], "sit처럼 짧은 동사는 t를 한 번 더 쓰고 ing를 붙여요.", 2],
      ["Many cities [are] [becoming] warmer, and people [are needing] more trees in [their] streets.", "많은 도시가 더워지고 있고, 사람들은 거리에 더 많은 나무가 필요해요.", "are needing", ["need"], "need는 진행형으로 쓰지 않아요.", 5],
    ],
    toeic: [
      ["The technician is currently ____ the printer on the second floor.", "기술자가 지금 2층에서 프린터를 고치고 있어요.", "repairing", ["repair", "repairs", "repaired"], "currently는 ‘지금’이에요. is 뒤에 ing를 붙여 진행형을 만들어요.", 1],
      ["Mr. Lee is not ____ in his office today because he is on a business trip.", "이 씨는 출장 중이라 오늘 사무실에서 일하고 있지 않아요.", "working", ["work", "works", "worked"], "is not 뒤에 ing를 붙이면 ‘~하고 있지 않다’예요.", 3],
      ["Ms. Oh ____ to Tokyo next Monday for a conference.", "오 씨는 회의 때문에 다음 주 월요일에 도쿄로 가요.", "is flying", ["flying", "fly", "are flying"], "이미 정해 둔 앞으로의 일은 진행형으로 말할 수 있어요.", 6],
      ["The restaurant is ____ its hours because of the holiday.", "그 식당은 연휴라서 영업시간을 바꾸고 있어요.", "changing", ["changeing", "changes", "change"], "change는 e를 빼고 ing를 붙여요.", 2],
      ["Ms. Jung ____ three restaurants in Busan.", "정 씨는 부산에 식당이 세 곳 있어요.", "owns", ["is owning", "owning", "own"], "own은 가지고 있는 상태라 진행형으로 쓰지 않아요. Ms. Jung은 한 사람이라 s를 붙여요.", 5],
    ],
  },
  // 과거 시제
  6: {
    daily: [
      ["How was your weekend?\nGreat. I ____ my cousins in York.", "주말 어땠어요?\n아주 좋았어요. 요크에 사는 사촌들을 찾아갔어요.", "visited", ["visit", "visits"], "지난 주말 일이라 ed를 붙여요.", 1],
      ["Did you ____ your phone?\nYes, it was under the sofa.", "휴대폰 찾았어요?\n네, 소파 밑에 있었어요.", "find", ["found", "finds"], "did 뒤에는 동사의 원래 모양을 써요.", 4],
      ["Where ____ you last night?\nI was at home.", "어젯밤에 어디 있었어요?\n집에 있었어요.", "were", ["was", "did"], "뒤에 동사가 없으니 be동사로 물어요. you와 짝이 되는 과거형은 were예요.", 3],
      ["Why didn't you answer?\nSorry, I ____ a shower.", "왜 전화를 안 받았어요?\n미안해요, 샤워하고 있었어요.", "was taking", ["am taking", "take"], "전화가 온 그때 하고 있던 일이라 was -ing를 써요.", 6],
      ["Do you still play the piano?\nNo, but I ____ every day.", "아직도 피아노를 쳐요?\n아니요, 예전에는 매일 쳤어요.", "used to play", ["am used to play", "use to play"], "지금은 아닌 옛 습관은 used to 뒤에 원래 모양을 써요.", 7],
    ],
    foot: [
      ["Did we win?\nYes, we ____ in the last minute.", "우리가 이겼어요?\n네, 마지막 순간에 이겼어요.", "won", ["winned", "win"], "win의 과거형은 won이에요.", 2],
      ["What happened to your foot?\nA defender ____ on it.", "발이 왜 그래요?\n수비수가 밟았어요.", "stepped", ["steped", "steps"], "step처럼 짧은 동사는 p를 한 번 더 쓰고 ed를 붙여요.", 1],
      ["When did you join the club?\nI ____ it two years ago.", "언제 팀에 들어왔어요?\n2년 전에 들어왔어요.", "joined", ["join", "have joined"], "two years ago처럼 끝난 때를 말하면 과거형을 써요.", 5],
      ["Did the keeper ____ the ball?\nNo, he dropped it.", "골키퍼가 공을 잡았어요?\n아니요, 놓쳤어요.", "catch", ["caught", "catches"], "did 뒤에는 동사의 원래 모양을 써요.", 4],
      ["How did they score?\nWe ____ when they took the free kick.", "상대가 어떻게 골을 넣었어요?\n프리킥을 찰 때 우리가 안 보고 있었어요.", "weren't looking", ["aren't looking", "didn't looking"], "그때 하고 있지 않던 일이라 weren't -ing를 써요.", 6],
    ],
    exam: [
      ["The Korean War ____ in 1950 and lasted about three years.", "한국 전쟁은 1950년에 시작되어 3년쯤 이어졌어요.", "began", ["begin", "begins", "begun"], "1950년은 끝난 때라 과거형을 써요. begin의 과거형은 began이에요.", 5],
      ["People ____ that the Earth was flat, but now they know better.", "사람들은 예전에 지구가 평평하다고 믿었지만 이제는 그렇지 않다는 것을 알아요.", "used to believe", ["used to believing", "are used to believe", "use to believe"], "지금은 아닌 옛일은 ‘used to + 원래 모양’으로 말해요.", 7],
      ["While Newton was sitting in a garden, an apple ____ from a tree.", "뉴턴이 정원에 앉아 있을 때 나무에서 사과가 떨어졌어요.", "fell", ["falls", "falling", "fallen"], "하던 중에 일어난 일은 과거형으로 말해요. fall의 과거형은 fell이에요.", 6],
      ["[In] [the] past, [most] people didn't [traveled] far, so they knew little about other countries.", "옛날에는 사람들이 대부분 멀리 다니지 않아서 다른 나라에 대해 거의 몰랐어요.", "traveled", ["travel"], "didn't 뒤에는 동사의 원래 모양을 써요.", 4],
      ["When the rain [stopped], farmers [went] out and [putted] new plants [in] the ground.", "비가 그치자 농부들은 나가서 땅에 새 모종을 심었어요.", "putted", ["put"], "put은 과거에도 모양이 그대로예요.", 2],
    ],
    toeic: [
      ["We ____ your order yesterday, and it should arrive on Friday.", "주문하신 물건을 어제 보냈고 금요일에 도착할 거예요.", "shipped", ["ship", "shiped", "shipping"], "yesterday가 있으니 과거형이에요. ship은 p를 한 번 더 써요.", 1],
      ["The seminar ____ too long, so many people left early.", "세미나가 너무 길어서 많은 사람이 일찍 나갔어요.", "was", ["were", "did", "be"], "뒤에 동사가 없으니 be동사를 쓰고, the seminar는 하나라서 was예요.", 3],
      ["Mr. Han ____ the company three years ago and is now a manager.", "한 씨는 3년 전에 회사에 들어와 지금은 관리자예요.", "joined", ["joins", "has joined", "joining"], "three years ago는 끝난 때라 과거형을 써요. 현재완료는 쓰지 않아요.", 5],
      ["The clients did not ____ the contract last week.", "고객들은 지난주에 계약서에 서명하지 않았어요.", "sign", ["signed", "signs", "signing"], "did not 뒤에는 동사의 원래 모양을 써요.", 4],
      ["The manager ____ with a client when the fire alarm rang.", "화재 경보가 울렸을 때 관리자는 고객과 이야기하고 있었어요.", "was speaking", ["speaks", "is speaking", "speak"], "경보가 울린 그때 하고 있던 일이라 was -ing를 써요.", 6],
    ],
  },
  // 미래 표현
  7: {
    daily: [
      ["The phone is ringing.\nI ____ it.", "전화가 울려요.\n제가 받을게요.", "will get", ["am get", "getting"], "말하는 지금 정한 일이라 ‘will + 원래 모양’을 써요.", 1],
      ["Look at those dark clouds.\nYes, it ____.", "저 먹구름 좀 보세요.\n네, 비가 오겠네요.", "is going to rain", ["is going rain", "will rains"], "지금 보이는 구름으로 짐작하니 be going to를 써요. to를 빠뜨리지 않아요.", 2],
      ["____ we eat out tonight?\nGood idea.", "오늘 저녁에 밖에서 먹을까요?\n좋은 생각이에요.", "Shall", ["Are", "Does"], "‘우리 ~할까요?’ 하고 권할 때는 Shall we로 물어요.", 4],
      ["When can you call me?\nI'll call you when I ____ home.", "언제 전화할 수 있어요?\n집에 도착하면 전화할게요.", "get", ["will get", "got"], "‘~할 때’라는 뜻의 when 뒤에서는 앞으로의 일도 현재형으로 써요.", 6],
      ["Can I call you at eight?\nNo, I ____ dinner then.", "여덟 시에 전화해도 돼요?\n아니요, 그때는 저녁을 먹고 있을 거예요.", "will be having", ["will having", "be having"], "앞으로의 그때 하고 있을 일은 ‘will be + ing’예요.", 7],
    ],
    foot: [
      ["Are you going to ____ on Saturday?\nYes, I feel much better.", "토요일에 뛸 거예요?\n네, 훨씬 나아졌어요.", "play", ["playing", "played"], "be going to 뒤에는 동사의 원래 모양을 써요.", 2],
      ["We're losing.\nDon't worry. We ____ give up.", "우리가 지고 있어요.\n걱정 마세요. 우리는 포기하지 않을 거예요.", "won't", ["aren't", "willn't"], "will not은 won't로 줄여요. give가 원래 모양이라 aren't는 맞지 않아요.", 3],
      ["When is the next match?\nWe ____ Leeds on Sunday.", "다음 경기가 언제예요?\n일요일에 리즈와 경기해요.", "are playing", ["playing", "plays"], "이미 잡힌 경기는 진행형으로도 말해요.", 5],
      ["What if we draw?\nIf we ____, there will be extra time.", "비기면 어떻게 돼요?\n비기면 연장전이 있을 거예요.", "draw", ["will draw", "drew"], "‘~하면’이라는 뜻의 if 뒤에서는 앞으로의 일도 현재형으로 써요.", 6],
      ["____ you pass me that bib?\nSure.", "그 조끼 좀 건네줄래요?\n그럼요.", "Will", ["Shall", "Are"], "부탁할 때는 Will you로 물어요.", 4],
    ],
    exam: [
      ["In the future, robots ____ many of the jobs that people do today.", "앞으로 로봇이 지금 사람이 하는 일을 많이 하게 될 거예요.", "will do", ["will doing", "will be do", "are do"], "앞으로의 예상은 will 뒤에 원래 모양을 써요.", 1],
      ["If the temperature ____ by two degrees, many islands will disappear.", "기온이 2도 오르면 많은 섬이 사라질 거예요.", "rises", ["will rise", "rise", "rising"], "if 뒤에서는 앞으로의 일도 현재형으로 써요. the temperature는 하나라서 s를 붙여요.", 6],
      ["By the middle of this century, more people ____ in cities than ever before.", "이번 세기 중반에는 그 어느 때보다 많은 사람이 도시에 살고 있을 거예요.", "will be living", ["will living", "will be live", "be living"], "앞으로의 어느 때에 한창 이어질 일은 ‘will be + ing’예요.", 7],
      ["[Some] experts [say] [that] computers will [thinks] like people one day, but others do not agree.", "어떤 전문가는 언젠가 컴퓨터가 사람처럼 생각할 거라고 말하지만, 다른 전문가는 그렇게 보지 않아요.", "thinks", ["think"], "will 뒤에는 동사의 원래 모양을 써요.", 1],
      ["Before the sun [will set], the animals [look for] a safe place [where] they [can] sleep.", "해가 지기 전에 동물들은 안전하게 잘 곳을 찾아요.", "will set", ["sets"], "때를 말하는 before 뒤에는 will을 쓰지 않고 현재형을 써요.", 6],
    ],
    toeic: [
      ["The new branch ____ next month.", "새 지점은 다음 달에 문을 열 거예요.", "will open", ["opened", "open", "opening"], "next month는 아직 오지 않은 때라 ‘will + 원래 모양’을 써요.", 1],
      ["Our team is ____ a new product at the trade show in May.", "저희 팀은 5월 박람회에서 새 제품을 선보일 예정이에요.", "going to present", ["go to present", "will present", "going present"], "정해 둔 계획은 ‘be going to + 원래 모양’이에요.", 2],
      ["The train to Busan ____ at 7:15 tomorrow morning.", "부산행 기차는 내일 아침 7시 15분에 떠나요.", "departs", ["depart", "departing", "departed"], "시간표에 정해진 일은 앞으로의 일이어도 현재형이에요. the train은 하나라서 s를 붙여요.", 5],
      ["Please wait in the lobby until your guide ____.", "안내원이 도착할 때까지 로비에서 기다려 주세요.", "arrives", ["will arrive", "arrived", "arriving"], "때를 말하는 until 뒤에서는 앞으로의 일도 현재형으로 써요.", 6],
      ["The elevator ____ be available on Friday because of repairs.", "금요일에는 수리 때문에 엘리베이터를 쓸 수 없을 거예요.", "will not", ["is not", "does not", "not"], "뒤에 be가 원래 모양으로 왔으니 앞에는 will not이 와요.", 3],
    ],
  },
};
