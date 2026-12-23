"use strict";
// Football course extension. Loaded after words.js and lessons.js, before app.js.
// Appends lessons only: existing lesson indexes stay the same, so saved progress is kept.
// Key words link to the football vocabulary in words.js when the headword exists there.

const tracks = [
  "훈련장",
  "경기 콜·전술",
  "드레싱룸·팀 생활",
  "몸 관리·부상",
  "영국 생활·학교",
  "인터뷰·진로",
];
// Track of the 12 original football lessons (ids 21–32).
const baseTrack = {
  21: 2,
  22: 0,
  23: 0,
  24: 0,
  25: 1,
  26: 1,
  27: 1,
  28: 1,
  29: 2,
  30: 1,
  31: 5,
  32: 1,
};

// level | track | title | dialogue (en~ko ; en~ko ...) | point | question | answer | wrong | wrong | task | model answer | key phrase~meaning | words
const footballRows = `1|0|드릴 설명 다시 묻기|Two-touch, keep it moving. Follow your pass to the next line.~투 터치로 공을 계속 돌려. 패스한 다음 그 줄로 따라가.;Sorry, coach. Can you show me once more?~죄송해요, 코치님. 한 번만 더 보여 주실 수 있어요?;Sure. Pass, follow, join the back of the line.~그래. 패스하고, 따라가서, 줄 맨 뒤에 서.;Got it. Pass and follow.~알겠어요. 패스하고 따라가기.|Can you show me once more?는 '한 번 더 보여 주세요'라는 말이에요. 못 알아들었으면 바로 물어봐도 괜찮아요. 알아들은 뒤에는 Pass and follow.처럼 짧게 따라 말하면 코치님도 바로 알아요.|코치가 원하는 동작은?|패스한 뒤 그 줄로 따라간다|패스한 뒤 제자리에 선다|두 번 터치하고 슛한다|코치님께 한 번 더 보여 달라고 부탁하고, 알아들은 내용을 한 문장으로 따라 말해 보세요.|Sorry, can you show me again? So I pass and follow to the next line.|Can you show me once more?~한 번 더 보여 주실 수 있어요?|drill|two-touch|pass
2|0|론도 규칙 확인|Five versus two in the box. Lose it and you go in the middle.~박스 안에서 5대 2. 뺏기면 가운데로 들어가.;How many touches?~터치는 몇 번이에요?;Two max. Keep it on the deck.~최대 두 번. 땅볼로 연결해.|on the deck은 공을 띄우지 말고 바닥으로 굴리라는 말이에요. Two max는 '많아야 두 번'이라는 뜻이에요. 론도는 둥글게 서서 공을 돌리고 가운데 선수가 뺏는 훈련이에요.|Keep it on the deck.의 뜻은?|땅볼로 연결해|공을 높이 띄워|공을 잡고 멈춰|터치는 몇 번까지인지, 공을 뺏기면 어떻게 하는지 동료에게 영어로 알려 주세요.|It's two touches max. If you lose it, you go in the middle.|Keep it on the deck.~땅볼로 연결해.|rondo|two-touch|possession
3|0|코치 피드백 받기|Your first touch was heavy. Take it across your body.~첫 터치가 너무 길었어. 몸을 가로질러 받아.;Like this, on my back foot?~이렇게요, 뒷발로요?;Exactly. Open your hips so you can see the whole pitch.~맞아. 몸을 옆으로 열어야 경기장 전체가 보여.|heavy는 여기서 터치가 세서 공이 멀리 튀었다는 말이에요. back foot은 공이 오는 쪽에서 먼 발이에요. 코치님 말을 들으면 Like this? 하고 몸으로 보여 주며 확인받아요.|코치가 고치라고 한 것은?|첫 터치가 몸에서 멀어졌다|패스가 너무 약했다|슛을 너무 늦게 했다|코치님께 들은 말을 몸으로 보여 주면서, 이렇게 하면 되는지 영어로 물어보세요.|Like this? Open my hips and take it on my back foot?|across your body~몸을 가로질러|first touch|pitch
4|0|훈련 후 개인 연습 요청|Could I stay behind and work on my left foot?~남아서 왼발 연습을 해도 될까요?;Of course. Grab a bag of balls and use goal two.~물론이지. 공 가방 하나 챙겨서 2번 골대를 써.;Thanks. Could someone serve crosses for me?~감사합니다. 누가 크로스를 올려 줄 수 있을까요?;I'll ask one of the lads to stay.~동료 한 명한테 남으라고 할게.|Could I ...?는 공손하게 허락을 구하는 표현이에요. stay behind는 훈련이 끝나고 남는다는 뜻이에요. 영국 코치는 스스로 더 하려는 선수를 좋게 봐요.|선수가 연습하고 싶은 것은?|왼발|헤더|골키퍼 훈련|훈련 뒤 남아서 연습하고 싶은 기술을 코치에게 공손하게 부탁해 보세요.|Could I stay behind and work on my crossing, please?|stay behind~남아서 더 하다|cross|finish
2|1|라인 조절 콜|Squeeze! Push up!~간격 좁혀! 라인 올려!;Hold it, hold the line!~그대로, 라인 유지해!;Drop, drop! Their striker's running in behind.~내려, 내려! 상대 공격수가 뒷공간으로 뛰어.|Push up과 Squeeze는 앞으로, Drop은 뒤로, Hold는 그대로 있으라는 말이에요. 한 명이 크게 두 번 외치면 수비수들이 다 같이 움직여요.|상대가 뒷공간으로 뛸 때 외칠 말은?|Drop!|Push up!|Squeeze!|상대가 공을 뒤로 돌릴 때와 우리 뒤쪽 빈 곳으로 뛸 때 뭐라고 외칠지 말해 보세요.|Push up, squeeze! ... Drop, drop!|hold the line~라인을 유지하다|hold the line|defensive line|compact|in behind
3|1|안쪽으로 몰아 수비하기|Show him inside! Your help is there.~안쪽으로 몰아! 도와줄 사람 거기 있어.;Got it. I'm showing him in.~알았어. 안으로 몰게.;Good. Don't dive in, stay on your feet.~좋아. 덤비지 말고 서서 버텨.|Show him inside!는 상대를 안쪽으로 몰아가라는 말이에요. 안쪽에 우리 편이 기다리고 있을 때 외쳐요. Don't dive in은 '급하게 발부터 뻗지 마', stay on your feet는 '넘어지지 말고 서서 막아'라는 뜻이에요.|Show him inside.를 외치는 상황은?|안쪽에 도와줄 동료가 있을 때|공을 걷어 내야 할 때|교체 선수가 들어올 때|이번에는 상대를 바깥쪽으로 몰아가라고 영어로 외쳐 보세요.|Show him outside! Don't let him cut in.|stay on your feet~넘어지지 말고 버티다|tackle|cover|block
3|1|세트피스 수비|I've got the near post.~내가 가까운 포스트 맡을게.;Who's on number nine?~9번은 누가 맡아?;Me. I'll stay tight on him.~나. 바짝 붙어 있을게.;Keeper's ball if it's in the six-yard box!~골 에어리어 안이면 키퍼가 처리해!|I've got ...은 '내가 맡을게', Who's on ...?은 '누가 맡아?'라는 말이에요. 코너킥이나 프리킥을 막을 때는 공이 오기 전에 이렇게 먼저 정해요. six-yard box는 골대 바로 앞에 있는 작은 네모예요.|Who's on number nine?에 맞는 대답은?|Me. I'll stay tight on him.|Near post.|Well played.|코너킥을 막을 때 내가 어디에 서고 동료가 누구를 맡을지 영어로 말해 보세요.|I've got the far post. You take number five.|stay tight on him~그 선수에게 바짝 붙다|near post|far post|set piece|mark
4|1|세컨드 볼과 역습 막기|Second ball! Win it!~세컨드 볼! 따내!;They're breaking, track back!~역습이야, 따라 내려와!;I'm on it. Get goal side!~내가 간다. 골대 쪽으로 서!|second ball은 헤더나 경합 뒤 떨어지는 공이에요. breaking은 상대의 빠른 역습, track back은 내 상대를 따라 내려오는 수비예요. goal side는 상대와 우리 골대 사이에 서라는 뜻이에요.|track back의 의미는?|수비로 따라 내려오다|공격으로 올라가다|공을 뒤로 패스하다|공을 뺏긴 직후 동료에게 해야 할 콜 두 가지를 말해 보세요.|Track back! Get goal side!|get goal side~상대와 골대 사이에 서다|second ball|track back|counterattack
2|1|실수 뒤 동료 격려|Unlucky, mate. Go again.~아깝다. 다시 가자.;My fault. I'll make it up.~내 실수야. 만회할게.;Heads up. Next one's ours.~고개 들어. 다음 건 우리 거야.|Unlucky!는 실수한 친구에게 '아깝다, 괜찮아' 하고 건네는 말이에요. 내가 실수했을 때는 My fault.라고 먼저 말해요. Heads up은 '고개 들어, 힘내'라는 뜻이에요.|동료가 실수했을 때 영국 선수가 흔히 하는 말은?|Unlucky!|Offside!|Man on!|패스가 끊긴 동료를 위로하는 말과 내 실수를 인정하는 말을 하나씩 해 보세요.|Unlucky, mate. Go again! / My fault, I'll make it up.|Go again.~다시 하자.|well played|teammate
5|1|하프타임 지시 듣기|They're overloading our left. Leo, tuck in when the ball's on the far side.~상대가 우리 왼쪽에 숫자를 몰고 있어. 레오, 공이 반대편에 있을 땐 안으로 좁혀.;So I stay narrow and let their winger go?~그럼 저는 좁게 서고 상대 윙어는 놔둬요?;Only if Sam's covering. Talk to each other.~샘이 커버할 때만. 서로 말해.|overload는 한쪽에 숫자 우위를 만드는 것, tuck in과 stay narrow는 안쪽으로 좁혀 서라는 뜻이에요. 지시를 들으면 조건(only if)을 다시 확인해요.|Leo가 안으로 좁혀도 되는 조건은?|샘이 뒤를 커버할 때|공이 같은 쪽에 있을 때|상대가 교체될 때|하프타임 지시를 듣고 조건을 되묻는 질문을 만들어 보세요.|So I tuck in only when the ball's on the far side, right?|tuck in~안쪽으로 좁혀 서다|overload|half-time|cover|width
0|2|드레싱룸 첫인사|Alright, mate?~잘 지내?;Alright! I'm Jae. Nice to meet you.~안녕! 나는 재야. 만나서 반가워.;Welcome. Where are you from?~환영해. 어디서 왔어?;South Korea, from Seoul.~한국, 서울에서 왔어.|영국에서 Alright?는 질문이라기보다 인사예요. 길게 대답하지 않고 Alright!나 Yeah, good, you?로 받아요. 처음 들으면 '괜찮냐고?' 하고 당황하기 쉬워요.|Alright, mate?에 가장 자연스러운 대답은?|Alright! You?|No, I'm not okay.|I'm fifteen.|드레싱룸에서 처음 만난 동료에게 인사하고 어디서 왔는지 말해 보세요.|Alright? I'm Jae, I'm from Seoul. Nice to meet you.|Alright?~안녕? (가벼운 인사)|teammate|locker room
1|2|장비 담당에게 부탁하기|Excuse me, my boots are split. Have we got any spares?~저기요, 축구화가 찢어졌어요. 여분 있을까요?;What size are you?~사이즈가 몇이야?;UK eight.~영국 사이즈 8이요.;No worries, I'll sort you out.~걱정 마, 챙겨 줄게.|Have we got any spares?는 '남는 거 있어요?'라는 말이에요. No worries는 '걱정 마', I'll sort you out은 '내가 해결해 줄게'라는 뜻이에요. 영국은 신발 치수를 다르게 세니까 내 영국 사이즈를 미리 알아 두세요.|I'll sort you out.의 뜻은?|해결해 줄게|밖으로 나가|줄을 서|장비 담당에게 정강이 보호대를 잃어버렸다고 말하고 여분을 부탁해 보세요.|Sorry, I've lost my shin pads. Have we got any spares?|I'll sort you out.~챙겨 줄게.|boots|shin guards|kit
3|2|농담 받아치기|Nice haircut. Did you do it yourself?~머리 멋지네. 직접 잘랐어?;Ha, at least I've got hair!~하, 그래도 난 머리카락은 있잖아!;Fair enough, you got me.~인정, 한 방 먹었네.|친구끼리 주고받는 가벼운 농담을 banter라고 해요. Fair enough, you got me.는 '인정, 네가 이겼어' 하고 웃어넘기는 말이에요. 기분 나쁜 말을 들으면 Not cool, mate.라고 말해도 돼요.|Fair enough, you got me.의 뜻은?|인정해, 네가 이겼어|공을 나한테 줘|나 지금 바빠|동료가 내 축구화를 놀렸을 때 가볍게 받아치는 말을 만들어 보세요.|At least my boots can score!|Fair enough.~인정해.|teammate|captain
4|2|감독과 면담 요청|Gaffer, have you got a minute?~감독님, 잠깐 시간 있으세요?;Yeah, go on.~그래, 말해 봐.;I'd like to know what I need to do to get more minutes.~더 많이 뛰려면 무엇을 해야 하는지 알고 싶어요.;Keep working on your defending and you'll get your chance.~수비를 계속 보완하면 기회가 올 거야.|영국 선수들은 감독을 gaffer나 boss라고 불러요. minutes는 경기 출전 시간이에요. 불평보다 '무엇을 하면 되는지'를 묻는 게 좋은 인상을 줘요.|선수가 감독에게 묻는 것은?|출전 시간을 늘리는 방법|원정 출발 시각|새 유니폼 사이즈|감독에게 시간을 내 달라고 하고 내가 보완할 점을 물어보세요.|Boss, have you got a minute? What should I work on to start more games?|get more minutes~출전 시간을 늘리다|coach|substitute
1|3|오늘 몸 상태 알리기|How are you feeling today?~오늘 몸은 어때?;A bit tight in my calf.~종아리가 좀 뭉쳤어요.;Okay, take it easy in the warm-up and tell me if it gets worse.~알았어. 워밍업은 살살 하고 심해지면 말해.|tight는 근육이 뭉치거나 당기는 느낌이에요. 많이 아플 때는 painful이라고 해요. 조금만 불편해도 훈련 전에 코치님께 꼭 말해요.|선수의 상태는?|종아리가 뭉쳤다|발목을 삐었다|감기에 걸렸다|허벅지 뒤가 당긴다고 코치에게 알려 보세요.|My hamstring feels a bit tight today.|take it easy~무리하지 마|warm up|stretch
3|3|물리치료사에게 통증 설명|Where does it hurt?~어디가 아파?;Here, on the outside of my ankle.~여기, 발목 바깥쪽이요.;When did it start?~언제부터 그랬어?;I rolled it in the second half. It's sore when I put weight on it.~후반에 접질렸어요. 발을 디디면 아파요.|I rolled it은 '접질렸어요', put weight on it은 '발을 딛다'라는 뜻이에요. 아플 때는 어디가, 언제부터, 어떻게 하면 아픈지 세 가지를 말해요.|통증이 시작된 때는?|후반전|워밍업|어젯밤|무릎 어디가 언제부터 아팠는지 물리치료사에게 영어로 말해 보세요.|It's on the inside of my knee. It started after training yesterday.|put weight on it~발을 딛다|tackle|substitute
4|3|재활 지시 듣기|Ice it for twenty minutes, three times a day.~하루 세 번, 20분씩 얼음찜질해.;Can I train tomorrow?~내일 훈련해도 돼요?;Not yet. We'll assess it again on Thursday.~아직 안 돼. 목요일에 다시 보자.|숫자(20분, 하루 세 번)와 요일을 정확히 들어야 해요. assess는 상태를 다시 평가한다는 뜻이에요. 들은 내용을 되풀이해 확인하세요.|다시 상태를 확인하는 날은?|목요일|내일|토요일|물리치료사의 지시를 되풀이해 확인하는 문장을 만들어 보세요.|So twenty minutes of ice, three times a day, and we'll check again on Thursday?|assess it again~다시 상태를 보다|cool down|stretch
2|3|식단과 수분 보충|What did you have for breakfast?~아침은 뭐 먹었어?;Just toast.~토스트만요.;That's not enough before a session. Add eggs and some fruit, and keep hydrating.~훈련 전엔 부족해. 달걀이랑 과일을 더하고 물을 계속 마셔.|session은 훈련 한 번, keep hydrating은 물을 계속 마시라는 말이에요. 영국 아카데미에는 먹는 것을 챙겨 주는 영양사가 있어서 아침에 뭘 먹었는지 자주 물어봐요.|영양사가 더 먹으라고 한 것은?|달걀과 과일|토스트와 잼|탄산음료|어제 먹은 저녁을 영어로 설명하고 더 먹을 음식을 하나 말해 보세요.|I had rice and chicken. I should add more vegetables.|keep hydrating~물을 계속 마시다|warm up|cool down
1|4|홈스테이 첫날|Make yourself at home. Do you need anything?~편하게 지내. 필요한 거 있어?;Could I have the Wi-Fi password, please?~와이파이 비밀번호 알려 주실 수 있어요?;Of course. Tea's at six, is that okay?~물론이지. 저녁은 6시인데 괜찮아?;That's perfect, thank you.~딱 좋아요, 감사합니다.|영국 일부 지역에서는 저녁 식사를 tea라고 불러요. Make yourself at home.은 '편하게 지내'라는 환영 인사예요. 부탁할 땐 Could I ...?로 공손하게 말해요.|Tea's at six.에서 tea의 뜻은?|저녁 식사|홍차 한 잔|간식 시간|홈스테이 가족에게 수건을 어디서 찾을 수 있는지 물어보세요.|Sorry, where can I find a towel?|Make yourself at home.~편하게 지내.|teammate
1|4|버스 타고 훈련장 가기|Does this bus go to the training ground?~이 버스 훈련장 가요?;Yes, but tap your card on the reader first.~네, 근데 먼저 단말기에 카드를 찍어요.;Oh, sorry. Thanks!~아, 죄송해요. 고마워요!|Does this bus go to ...?는 '이 버스 ~에 가요?' 하고 묻는 말이에요. tap your card는 단말기에 카드를 찍으라는 뜻이에요. 내릴 때는 기사님께 Cheers!(고마워요)라고 인사해요.|버스를 탈 때 먼저 해야 할 일은?|단말기에 카드 찍기|기사에게 현금 주기|뒷문으로 타기|버스 기사에게 경기장 앞에서 내릴 수 있는지 물어보세요.|Excuse me, do you stop near the stadium?|tap your card~카드를 찍다|coach|kit
2|4|못 알아들었을 때|You alright? Fancy a cuppa?~괜찮아? 차 한잔할래?;Sorry, I didn't catch that.~죄송해요, 잘 못 들었어요.;Do you want a cup of tea?~차 한 잔 마실래?;Oh, yes please. Cheers.~아, 네 주세요. 고마워요.|I didn't catch that.은 '잘 못 들었어요'라는 말이에요. 이렇게 말하면 한 번 더 말해 줘요. cuppa는 a cup of tea를 줄인 말이고, Fancy ...?는 '~할래?' 하고 권하는 말이에요.|Fancy a cuppa?의 뜻은?|차 한잔할래?|컵 좀 빌려줄래?|경기 볼래?|동료의 말을 못 알아들었을 때 다시 말해 달라고 부탁해 보세요.|Sorry, I didn't catch that. Could you say it again?|I didn't catch that.~잘 못 들었어요.|teammate|coach
3|4|동네 의사(GP) 예약|I'd like to make an appointment, please.~진료 예약하고 싶어요.;Are you registered with us?~저희 병원에 등록돼 있나요?;Yes, I registered last week. I've had a sore throat for three days.~네, 지난주에 등록했어요. 사흘째 목이 아파요.|make an appointment는 '진료를 예약하다'라는 뜻이에요. 며칠째 아픈지는 I've had a sore throat for three days.처럼 말해요. 영국에서는 동네 병원(GP)에 먼저 등록해야 진료를 받을 수 있어요.|진료를 받으려면 먼저 해야 하는 것은?|GP에 등록|약국에서 약 사기|구단에 메일 보내기|열이 이틀째 난다고 GP 접수처에 말해 보세요.|I've had a fever for two days. Can I see a doctor today?|make an appointment~진료를 예약하다|substitute
3|4|학교 수업 따라가기|Sorry, could you explain the homework again?~죄송한데 숙제를 다시 설명해 주실 수 있어요?;Read chapter four and write a short summary.~4장을 읽고 짧은 요약을 써 와.;When is it due?~언제까지예요?;Next Monday, before registration.~다음 주 월요일 출석 체크 전까지.|When is it due?는 '언제까지 내요?'라는 말이에요. registration은 아침에 출석을 부르는 시간이에요. 숙제를 잘 못 들었으면 Could you explain it again?이라고 바로 물어봐요.|숙제 제출 기한은?|다음 주 월요일|오늘 오후|금요일 밤|훈련 때문에 수업을 빠졌다고 말하고 놓친 내용을 물어보세요.|I missed the lesson because of training. What did I miss?|When is it due?~언제까지 내요?|drill
2|5|트라이얼 자기소개|Tell us a bit about yourself.~자기소개를 해 봐.;I'm sixteen. I'm a left-footed centre-back from Korea.~열여섯 살이고, 한국에서 온 왼발 센터백이에요.;What are your strengths?~강점이 뭐야?;I'm good in the air and I like playing out from the back.~공중볼에 강하고, 뒤에서부터 패스로 풀어 가는 걸 좋아해요.|good in the air는 '높은 공을 잘 따낸다', play out from the back은 '뒤에서부터 패스로 풀어 간다'는 말이에요. 나이, 포지션, 잘 쓰는 발, 잘하는 것 순서로 말하면 쉬워요.|선수가 말한 강점은?|공중볼과 빌드업|스피드와 드리블|프리킥|나이, 포지션, 잘 쓰는 발, 잘하는 것을 넣어 30초 동안 자기소개를 해 보세요.|I'm fifteen. I'm a right-footed winger. I'm quick and I like taking players on.|good in the air~공중볼에 강한|centre-back|build-up|header
3|5|클럽 미디어 인터뷰|How are you settling in?~적응은 잘하고 있어?;Really well. The lads have been brilliant.~정말 잘하고 있어요. 동료들이 정말 잘해 줘요.;What do you miss about home?~고향에서 그리운 건?;My family and Korean food, but I'm loving it here.~가족과 한국 음식이요. 그래도 여기 생활이 정말 좋아요.|settle in은 새로운 곳에 익숙해진다는 말이에요. The lads have been brilliant.처럼 동료 칭찬을 먼저 하고, 좋은 점을 하나 붙이면 멋진 답이 돼요.|How are you settling in?이 묻는 것은?|새 환경 적응|오늘 경기 결과|이적 계획|구단 방송에서 잘 지내고 있는지, 무엇이 가장 좋은지 영어로 말해 보세요.|It's going well. The training is tough, but the coaches have been brilliant.|settle in~적응하다|teammate|coach
5|5|장학생 계약 제안|The club wants to offer you a scholarship.~구단이 장학생 계약을 제안하고 싶어 해.;What does that include?~무엇이 포함돼요?;Two years of full-time training and education.~2년간 전일제 훈련과 교육이야.;That sounds great. I'll talk to my parents and my agent first.~좋네요. 먼저 부모님, 에이전트와 상의할게요.|영국 아카데미의 scholarship은 보통 16세부터 훈련과 학업을 함께하는 계약이에요. 바로 결정하지 말고 부모님, 에이전트와 상의하겠다고 말하는 게 일반적이에요.|선수가 대답 전에 하겠다고 한 일은?|부모님, 에이전트와 상의|바로 서명|다른 구단 트라이얼|계약 제안을 받고 고맙다고 말한 뒤 상의할 시간을 요청해 보세요.|Thank you so much. Could I have a few days to talk to my family?|What does that include?~무엇이 포함돼요?|coach|captain`;

const footballPlacement = `Where are the cones? 알맞은 대답은?|By the goal.|I'm Jae.|Two touches.
Man on!의 뜻은?|뒤에 상대가 붙었어|여유 있어|슛해
코치가 Pair up.이라고 하면?|두 명씩 짝을 짓는다|한 줄로 선다|물을 마신다
수비수가 Squeeze!라고 외치는 이유는?|간격을 좁히라고|공을 걷어 내라고|교체하라고
Show him inside.의 뜻은?|상대를 안쪽으로 몰아|상대를 바깥으로 몰아|상대에게 패스해
물리치료사가 Where does it hurt?라고 물으면?|Here, on my ankle.|Yes, I do.|At six o'clock.
Sorry, I didn't catch that.의 뜻은?|잘 못 알아들었어요|공을 못 잡았어요|버스를 놓쳤어요
Keep it on the deck.의 뜻은?|땅볼로 연결해|공을 높이 차|그 자리에 멈춰
We could overlap, provided someone covers. provided의 뜻은?|~라는 조건이라면|그러나|왜냐하면
The club wants to offer you a scholarship. 구단의 제안은?|훈련과 학업을 함께하는 아카데미 계약|1군 프로 계약|입단 테스트 불합격`
  .split("\n")
  .map((s) => s.split("|"));

// Append lessons (course 3).
for (const id in baseTrack) units[id].track = baseTrack[id];
for (const row of footballRows.split("\n")) {
  const [lv, track, t, dialogue, n, q, y, x, z, task, ex, key, ...vocab] =
    row.split("|");
  const lines = dialogue.split(";").map((s) => s.split("~"));
  const [term, termKo] = key.split("~");
  units.push({
    id: units.length,
    l: +lv,
    c: 3,
    track: +track,
    t,
    a: lines[0][0],
    ak: lines[0][1],
    b: lines[1][0],
    bk: lines[1][1],
    more: lines.slice(2),
    n,
    q,
    y,
    x,
    z,
    task,
    model: ex,
    vocab: [
      term,
      termKo,
      vocab
        .map((en) => words.find((w) => w.c === 3 && w.en === en)?.id)
        .filter((id) => id != null),
    ],
  });
}
// Football lessons in study order: by track, then by level.
const footballOrder = units
  .filter((u) => u.c === 3)
  .sort((a, b) => a.track - b.track || a.l - b.l || a.id - b.id);
