// 유치부 40일: [제목, 그림 단어 2개, 몸으로 하기, 부모님과 한마디]
(window.LEVELS ??= {}).K = {
  level: "K",
  weeks: [
    ["공이랑 인사해요", [
      ["공이 데굴데굴", ["⚽", "ball", "공", "I see a ball.", "공이 보여요."], ["🦶", "foot", "발", "This is my foot.", "이건 내 발이에요."], ["Kick the ball!", "공을 차요!", "공이 없으면 양말을 동그랗게 말아서 차 보세요."], ["What is this?", "이게 뭐예요?", "It's a ball.", "공이에요."]],
      ["골대를 향해", ["🥅", "goal", "골대", "Look at the goal!", "골대를 봐요!"], ["🏃", "run", "달리다", "I can run.", "나는 달릴 수 있어요."], ["Run, run, run!", "달려요, 달려요!", "제자리에서 열까지 세며 달려요."], ["Can you run?", "달릴 수 있어요?", "Yes, I can!", "네, 할 수 있어요!"]],
      ["신발을 신어요", ["👟", "shoes", "신발", "Put on your shoes.", "신발을 신어요."], ["🧦", "socks", "양말", "These are my socks.", "이건 내 양말이에요."], ["Touch your shoes!", "신발을 만져요!", "신발을 벗었다면 발을 만져도 좋아요."], ["Where are your socks?", "양말이 어디 있어요?", "Here they are!", "여기 있어요!"]],
      ["내 유니폼", ["👕", "shirt", "셔츠", "My shirt is green.", "내 셔츠는 초록색이에요."], ["🧢", "cap", "모자", "I like my cap.", "나는 내 모자가 좋아요."], ["Put on your cap!", "모자를 써요!", "두 손을 머리 위에 올려 모자를 만들어도 좋아요."], ["What color is your shirt?", "셔츠가 무슨 색이에요?", "It's green.", "초록색이에요."]],
      ["물 마시고 박수", ["💧", "water", "물", "I drink water.", "나는 물을 마셔요."], ["👏", "clap", "손뼉을 치다", "Clap your hands!", "손뼉을 쳐요!"], ["Clap three times!", "손뼉을 세 번 쳐요!", "one, two, three 하고 함께 세어요."], ["Do you want some water?", "물 마실래요?", "Yes, please.", "네, 주세요."]],
    ]],
    ["색깔이랑 숫자 놀이", [
      ["빨간 팀 파란 팀", ["🔴", "red", "빨간색", "The ball is red.", "공이 빨간색이에요."], ["🔵", "blue", "파란색", "My cup is blue.", "내 컵은 파란색이에요."], ["Touch something red!", "빨간 것을 만져요!", "방에서 빨간 물건을 찾아 달려가요."], ["Red or blue?", "빨간색이에요, 파란색이에요?", "Blue, please!", "파란색이요!"]],
      ["초록 잔디 노란 해", ["🟢", "green", "초록색", "The grass is green.", "잔디는 초록색이에요."], ["🟡", "yellow", "노란색", "The sun is yellow.", "해는 노란색이에요."], ["Find something green!", "초록색을 찾아요!", "찾으면 Green! 하고 외쳐요."], ["What color do you like?", "무슨 색을 좋아해요?", "I like green.", "초록색을 좋아해요."]],
      ["하나 둘 패스", ["1️⃣", "one", "하나", "I have one ball.", "나는 공이 하나 있어요."], ["2️⃣", "two", "둘", "I have two hands.", "나는 손이 두 개예요."], ["Jump two times!", "두 번 뛰어요!", "뛸 때마다 one, two 하고 세어요."], ["How many balls?", "공이 몇 개예요?", "One ball!", "한 개요!"]],
      ["셋 넷 걸음", ["3️⃣", "three", "셋", "I see three cats.", "고양이 세 마리가 보여요."], ["4️⃣", "four", "넷", "A dog has four legs.", "개는 다리가 네 개예요."], ["Take four steps!", "네 걸음 걸어요!", "한 걸음마다 one, two, three, four 하고 세어요."], ["How many legs?", "다리가 몇 개예요?", "Four legs!", "네 개요!"]],
      ["별 다섯 개", ["5️⃣", "five", "다섯", "Give me five!", "손바닥을 마주쳐요!"], ["⭐", "star", "별", "Look at the star!", "별을 봐요!"], ["High five!", "하이파이브!", "손바닥을 마주치고 큰 소리로 말해요."], ["How old are you?", "몇 살이에요?", "I'm five.", "다섯 살이에요."]],
    ]],
    ["동물 친구 팀", [
      ["야옹이와 멍멍이", ["🐱", "cat", "고양이", "The cat is small.", "고양이는 작아요."], ["🐶", "dog", "개", "The dog can run.", "개는 달릴 수 있어요."], ["Walk like a cat!", "고양이처럼 걸어요!", "발소리가 나지 않게 살금살금 걸어요."], ["Do you like dogs?", "개를 좋아해요?", "Yes, I do!", "네, 좋아해요!"]],
      ["토끼와 거북이", ["🐰", "rabbit", "토끼", "The rabbit is fast.", "토끼는 빨라요."], ["🐢", "turtle", "거북이", "The turtle is slow.", "거북이는 느려요."], ["Hop like a rabbit!", "토끼처럼 깡충 뛰어요!", "두 발을 모으고 뛰어요."], ["Is a turtle fast?", "거북이는 빨라요?", "No, it's slow.", "아니요, 느려요."]],
      ["사자와 호랑이", ["🦁", "lion", "사자", "The lion is strong.", "사자는 힘이 세요."], ["🐯", "tiger", "호랑이", "I see a tiger.", "호랑이가 보여요."], ["Roar like a lion!", "사자처럼 어흥 해요!", "손을 발톱처럼 만들어요."], ["What does a lion say?", "사자는 뭐라고 해요?", "Roar!", "어흥!"]],
      ["원숭이와 코끼리", ["🐵", "monkey", "원숭이", "The monkey eats a banana.", "원숭이가 바나나를 먹어요."], ["🐘", "elephant", "코끼리", "The elephant is big.", "코끼리는 커요."], ["Make a long nose!", "긴 코를 만들어요!", "팔을 코 앞에 대고 흔들어요."], ["Is an elephant small?", "코끼리는 작아요?", "No, it's big!", "아니요, 커요!"]],
      ["새처럼 물고기처럼", ["🐦", "bird", "새", "The bird can fly.", "새는 날 수 있어요."], ["🐟", "fish", "물고기", "The fish can swim.", "물고기는 헤엄칠 수 있어요."], ["Fly like a bird!", "새처럼 날아요!", "팔을 크게 저으며 방을 한 바퀴 돌아요."], ["Can a fish fly?", "물고기가 날 수 있어요?", "No, it can't.", "아니요, 못 날아요."]],
    ]],
    ["몸으로 하는 워밍업", [
      ["손을 흔들어요", ["✋", "hand", "손", "Wave your hand.", "손을 흔들어요."], ["👂", "ear", "귀", "Touch your ear.", "귀를 만져요."], ["Touch your ears!", "두 귀를 만져요!", "점점 빠르게 세 번 해요."], ["Where is your ear?", "귀가 어디 있어요?", "Here!", "여기요!"]],
      ["눈과 코", ["👀", "eyes", "눈", "Close your eyes.", "눈을 감아요."], ["👃", "nose", "코", "This is my nose.", "이건 내 코예요."], ["Close your eyes!", "눈을 감아요!", "셋까지 센 다음 떠요."], ["What is this?", "이게 뭐예요?", "It's my nose.", "내 코예요."]],
      ["위로 아래로", ["⬆️", "up", "위로", "The ball goes up.", "공이 위로 올라가요."], ["⬇️", "down", "아래로", "The ball comes down.", "공이 아래로 내려와요."], ["Hands up! Hands down!", "손 위로! 손 아래로!", "말을 바꿔 가며 점점 빠르게 해요."], ["Up or down?", "위예요, 아래예요?", "Up!", "위요!"]],
      ["왼쪽 오른쪽", ["⬅️", "left", "왼쪽", "Turn left.", "왼쪽으로 돌아요."], ["➡️", "right", "오른쪽", "Turn right.", "오른쪽으로 돌아요."], ["Step left! Step right!", "왼쪽으로! 오른쪽으로!", "아이와 같은 쪽을 보고 서서 해요."], ["Which way?", "어느 쪽이에요?", "That way!", "저쪽이요!"]],
      ["멈췄다가 점프", ["🛑", "stop", "멈추다", "Stop the ball!", "공을 멈춰요!"], ["🦘", "jump", "뛰다", "I can jump high.", "나는 높이 뛸 수 있어요."], ["Go, go, go! Stop!", "가요, 가요! 멈춰요!", "달리다가 Stop! 소리에 얼음처럼 멈춰요."], ["Can you jump?", "뛸 수 있어요?", "Yes, look!", "네, 보세요!"]],
    ]],
    ["힘이 나는 간식", [
      ["사과와 바나나", ["🍎", "apple", "사과", "I want an apple.", "사과가 먹고 싶어요."], ["🍌", "banana", "바나나", "The banana is yellow.", "바나나는 노란색이에요."], ["Eat an apple!", "사과를 먹어요!", "사과를 든 척하며 크게 베어 물어요."], ["What do you want?", "뭐 먹고 싶어요?", "An apple, please.", "사과 주세요."]],
      ["우유와 빵", ["🥛", "milk", "우유", "I drink milk.", "나는 우유를 마셔요."], ["🍞", "bread", "빵", "The bread is soft.", "빵이 폭신해요."], ["Drink your milk!", "우유를 마셔요!", "컵을 들고 꿀꺽꿀꺽 소리를 내요."], ["Are you hungry?", "배고파요?", "Yes, I am.", "네, 배고파요."]],
      ["달걀과 당근", ["🥚", "egg", "달걀", "This is an egg.", "이건 달걀이에요."], ["🥕", "carrot", "당근", "The rabbit eats a carrot.", "토끼가 당근을 먹어요."], ["Roll like an egg!", "달걀처럼 굴러요!", "이불 위에서 천천히 굴러요."], ["Do you like carrots?", "당근 좋아해요?", "Yes, a little!", "네, 조금요!"]],
      ["오렌지와 포도", ["🍊", "orange", "오렌지", "The orange is sweet.", "오렌지가 달아요."], ["🍇", "grapes", "포도", "I like grapes.", "나는 포도를 좋아해요."], ["Pass the orange!", "오렌지를 넘겨줘요!", "공이나 과일을 손으로 주고받아요."], ["One more?", "하나 더 줄까요?", "Yes, please!", "네, 주세요!"]],
      ["딸기 케이크", ["🍓", "strawberry", "딸기", "The strawberry is red.", "딸기는 빨간색이에요."], ["🍰", "cake", "케이크", "Let's eat some cake.", "우리 케이크 먹어요."], ["Blow out the candle!", "촛불을 꺼요!", "손가락을 초처럼 세우고 후 불어요."], ["Is it yummy?", "맛있어요?", "It's yummy!", "맛있어요!"]],
    ]],
    ["비가 와도 신나요", [
      ["해와 비", ["☀️", "sun", "해", "The sun is hot.", "해가 뜨거워요."], ["🌧️", "rain", "비", "I hear the rain.", "빗소리가 들려요."], ["Make some rain!", "비를 내려요!", "손가락으로 책상을 톡톡 두드려요."], ["How's the weather?", "날씨가 어때요?", "It's sunny!", "해가 났어요!"]],
      ["더워요 추워요", ["🥵", "hot", "더운", "I'm hot after the game.", "경기를 했더니 더워요."], ["🥶", "cold", "추운", "It's cold today.", "오늘은 추워요."], ["Brrr! It's cold!", "부르르! 추워요!", "몸을 떨다가 Hot! 하면 부채질을 해요."], ["Are you cold?", "추워요?", "No, I'm hot!", "아니요, 더워요!"]],
      ["눈 오는 날", ["❄️", "snow", "눈", "The snow is white.", "눈은 하얀색이에요."], ["☂️", "umbrella", "우산", "Open your umbrella.", "우산을 펴요."], ["Throw a snowball!", "눈 뭉치를 던져요!", "양말을 뭉쳐 바구니에 던져요."], ["Do you like snow?", "눈을 좋아해요?", "I love snow!", "눈이 정말 좋아요!"]],
      ["달님 안녕", ["🌙", "moon", "달", "Good night, moon.", "잘 자요, 달님."], ["🌳", "tree", "나무", "The tree is tall.", "나무가 키가 커요."], ["Stand like a tree!", "나무처럼 서요!", "한 발로 서서 셋까지 세어요."], ["What do you see?", "뭐가 보여요?", "I see the moon.", "달이 보여요."]],
      ["코 잘 시간", ["😴", "sleepy", "졸린", "I'm sleepy.", "나는 졸려요."], ["🛏️", "bed", "침대", "It's time for bed.", "잘 시간이에요."], ["Go to sleep! Wake up!", "자요! 일어나요!", "누웠다가 Wake up! 소리에 벌떡 일어나요."], ["Are you sleepy?", "졸려요?", "Not yet!", "아직요!"]],
    ]],
    ["경기하러 출발", [
      ["버스와 자동차", ["🚌", "bus", "버스", "Get on the bus.", "버스에 타요."], ["🚗", "car", "자동차", "The car is fast.", "자동차가 빨라요."], ["Drive the car!", "자동차를 운전해요!", "접시를 운전대처럼 잡고 방을 돌아요."], ["Where are we going?", "우리 어디 가요?", "To the match!", "경기하러 가요!"]],
      ["가방과 장갑", ["🎒", "bag", "가방", "Open your bag.", "가방을 열어요."], ["🧤", "gloves", "장갑", "Put on your gloves.", "장갑을 껴요."], ["Catch the ball!", "공을 잡아요!", "부드러운 공을 살살 던져 주세요."], ["What's in your bag?", "가방에 뭐가 있어요?", "My shoes!", "내 신발이요!"]],
      ["기차와 비행기", ["🚆", "train", "기차", "The train is long.", "기차는 길어요."], ["✈️", "plane", "비행기", "The plane is in the sky.", "비행기가 하늘에 있어요."], ["Choo-choo! Let's go!", "칙칙폭폭! 출발해요!", "뒤에서 어깨를 잡고 기차를 만들어요."], ["Bus or train?", "버스예요, 기차예요?", "Train!", "기차요!"]],
      ["응원하는 가족", ["👩", "mom", "엄마", "I love my mom.", "나는 엄마가 정말 좋아요."], ["👨", "dad", "아빠", "My dad is here.", "우리 아빠가 왔어요."], ["Give me a hug!", "꼭 안아 줘요!", "달려와 안기면 꼭 안아 주세요. 함께 사는 가족으로 바꿔 말해도 좋아요."], ["Who is this?", "이 사람은 누구예요?", "It's my dad.", "우리 아빠예요."]],
      ["친구야 같이 놀자", ["👫", "friend", "친구", "You are my friend.", "너는 내 친구야."], ["🚩", "flag", "깃발", "Wave the flag!", "깃발을 흔들어요!"], ["Pass to your friend!", "친구에게 패스해요!", "발로 살살 밀어 주고받아요."], ["Let's play together!", "우리 같이 놀자!", "Okay!", "좋아!"]],
    ]],
    ["오늘은 결승전", [
      ["기뻐요 슬퍼요", ["😀", "happy", "기쁜", "I'm happy today.", "나는 오늘 기뻐요."], ["😢", "sad", "슬픈", "Don't be sad.", "슬퍼하지 말아요."], ["Show me a happy face!", "기쁜 얼굴을 보여 줘요!", "서로 표정을 따라 해요."], ["How are you today?", "오늘 기분이 어때요?", "I'm happy!", "기뻐요!"]],
      ["빠르게 느리게", ["⚡", "fast", "빠른", "You are so fast!", "정말 빨라요!"], ["🐌", "slow", "느린", "The snail is slow.", "달팽이는 느려요."], ["Fast! Slow! Fast!", "빠르게! 느리게! 빠르게!", "말에 맞춰 걷는 속도를 바꿔요."], ["Fast or slow?", "빨라요, 느려요?", "Very fast!", "아주 빨라요!"]],
      ["둥둥 응원가", ["🥁", "drum", "북", "Play the drum!", "북을 쳐요!"], ["🎵", "music", "음악", "I hear music.", "음악이 들려요."], ["Boom, boom, boom!", "둥둥둥!", "상자를 손으로 두드리며 응원해요."], ["Can you sing?", "노래할 수 있어요?", "Yes! La, la, la!", "네! 랄랄라!"]],
      ["찰칵 기념사진", ["🏅", "medal", "메달", "This is my medal.", "이건 내 메달이에요."], ["📷", "camera", "카메라", "Look at the camera.", "카메라를 봐요."], ["Say cheese!", "치즈 해요!", "함께 사진을 한 장 찍어요."], ["Are you ready?", "준비됐어요?", "I'm ready!", "준비됐어요!"]],
      ["우리가 이겼어요", ["🏆", "trophy", "트로피", "We have a trophy!", "우리에게 트로피가 있어요!"], ["🎁", "gift", "선물", "This gift is for you.", "이 선물은 네 거예요."], ["Lift the trophy!", "트로피를 들어 올려요!", "컵을 트로피처럼 들고 소리쳐요."], ["Did you have fun?", "재미있었어요?", "Yes! Let's play again!", "네! 또 해요!"]],
    ]],
  ].map(([t, days]) => ({
    t,
    days: days.map(([t, a, b, act, say]) => ({
      t,
      w: [a, b].map(([e, en, ko, s, k]) => ({ e, en, ko, s, k })),
      act: { s: act[0], k: act[1], tip: act[2] },
      say: { q: say[0], qk: say[1], a: say[2], ak: say[3] },
    })),
  })),
};
