// 문법 심화 단계의 예시문제. 형식은 g0.js 맨 위에 적어 두었다
(window.GRAM ??= {})[3] = {
  // 주어와 동사의 수 일치
  24: {
    daily: [
      ["Is the milk OK?\nNo, one of these bottles ____ open.", "우유 괜찮아요?\n아니요, 이 병들 가운데 하나가 열려 있어요.", "is", ["are", "be"], "one of 뒤에 여럿이 와도 주어는 one 하나예요.", 2],
      ["How much money do we need?\nTen pounds ____ enough.", "돈이 얼마나 필요해요?\n10파운드면 충분해요.", "is", ["are", "be"], "돈의 양은 하나로 봐요.", 7],
      ["Is anyone at home?\nNo. Neither my parents nor my sister ____.", "집에 누가 있어요?\n아니요. 부모님도 언니도 없어요.", "is", ["are", "be"], "neither A nor B는 뒤에 있는 my sister에 맞춰요.", 6],
      ["What's in that room?\nThere ____ two old pianos.", "저 방에 뭐가 있어요?\n낡은 피아노가 두 대 있어요.", "are", ["is", "be"], "There 뒤에서는 뒤에 오는 two old pianos에 맞춰요.", 8],
      ["What do you do to relax?\nListening to old songs ____ me.", "쉴 때 뭐 해요?\n옛 노래를 들으면 마음이 편해져요.", "relaxes", ["relax", "relaxing"], "주어는 songs가 아니라 listening이에요. 동명사는 하나로 봐요.", 4],
    ],
    foot: [
      ["How are the new players?\nEvery one of them ____ hard.", "새 선수들은 어때요?\n한 명 한 명 다 열심히 해요.", "works", ["work", "working"], "every one of them은 하나로 봐서 s를 붙여요.", 2],
      ["Is the squad fit?\nYes, most of the players ____ ready.", "선수들 몸 상태는 괜찮아요?\n네, 대부분 준비됐어요.", "are", ["is", "be"], "most of는 of 뒤의 the players에 맞춰요.", 5],
      ["What's that noise?\nThe players on the bus ____ singing.", "저 소리는 뭐예요?\n버스에 탄 선수들이 노래하고 있어요.", "are", ["is", "be"], "on the bus를 걷어 내면 주어는 the players예요.", 1],
      ["How many fans came?\nThe number of fans ____ about 300.", "팬이 얼마나 왔어요?\n팬의 수는 300명쯤이었어요.", "was", ["were", "have"], "the number of는 ‘~의 수’라 하나로 봐요.", 3],
      ["What do we need to win?\nWhat the players need ____ more rest.", "이기려면 무엇이 필요해요?\n선수들에게 필요한 것은 더 많은 휴식이에요.", "is", ["are", "be"], "what이 이끄는 덩어리는 하나로 봐요. 덩어리 속의 players에 끌려가지 않아요.", 4],
    ],
    exam: [
      ["The colors of a butterfly's wings ____ from tiny scales.", "나비 날개의 색은 아주 작은 비늘에서 나와요.", "come", ["comes", "coming", "to come"], "of 뒤를 걷어 내면 주어는 the colors예요. 여럿이라 s를 붙이지 않아요.", 1],
      ["A number of studies ____ that laughing is good for the heart.", "여러 연구가 웃음이 심장에 좋다는 것을 보여 줘요.", "show", ["shows", "showing", "to show"], "a number of는 ‘여러’라는 뜻이라 여럿으로 봐요.", 3],
      ["About seventy percent of the Earth's surface ____ covered with water.", "지구 표면의 70퍼센트쯤은 물로 덮여 있어요.", "is", ["are", "be", "being"], "percent of는 of 뒤의 surface 하나에 맞춰요.", 5],
      ["The ability [to read] other people's feelings [are] one of the [skills] that [help] us live together.", "남의 마음을 읽는 능력은 함께 살도록 도와주는 기술 가운데 하나예요.", "are", ["is"], "주어는 feelings가 아니라 the ability 하나예요.", 1],
      ["Not only the leaves but also the root of this plant [are] [used] as medicine, [which] [makes] it valuable.", "이 식물은 잎뿐 아니라 뿌리도 약으로 쓰여서 귀해요.", "are", ["is"], "not only A but also B는 뒤에 있는 the root 하나에 맞춰요.", 6],
    ],
    toeic: [
      ["The list of new products ____ on our website.", "새 제품 목록은 저희 홈페이지에 있어요.", "is", ["are", "be", "being"], "주어는 products가 아니라 the list 하나예요.", 1],
      ["Each of the applicants ____ required to take a short test.", "지원자는 저마다 짧은 시험을 봐야 해요.", "is", ["are", "be", "were"], "each of 뒤에 여럿이 와도 하나로 봐요.", 2],
      ["The number of online orders ____ every year.", "온라인 주문 수가 해마다 늘어요.", "increases", ["increase", "increasing", "to increase"], "주어는 orders가 아니라 the number 하나예요.", 3],
      ["Both the manager and the assistant ____ at the meeting yesterday.", "어제 회의에 관리자와 비서가 둘 다 있었어요.", "were", ["was", "is", "be"], "both A and B는 여럿으로 보고, yesterday가 있으니 were예요.", 6],
      ["On the second floor ____ two meeting rooms and a café.", "2층에는 회의실 두 개와 카페가 있어요.", "are", ["is", "be", "being"], "장소가 앞에 오면 동사 뒤에 있는 주어에 맞춰요.", 8],
    ],
  },
  // 분사구문
  25: {
    daily: [
      ["How did you hurt your hand?\n____ dinner, I cut my finger.", "손은 어쩌다 다쳤어요?\n저녁을 하다가 손가락을 베었어요.", "Cooking", ["Cooked", "Cook"], "요리한 사람이 나라서 하는 쪽 ing를 써요.", 1],
      ["Why didn't you say hello?\nNot ____ who she was, I just smiled.", "왜 인사 안 했어요?\n누군지 몰라서 그냥 웃었어요.", "knowing", ["known", "knew"], "‘~하지 않아서’는 not 뒤에 ing를 써요.", 4],
      ["Is he angry?\nMaybe. He's standing there with his arms ____.", "화가 났어요?\n그런 것 같아요. 팔짱을 끼고 서 있어요.", "folded", ["folding", "fold"], "팔은 접히는 쪽이라 with 뒤에 과거분사를 써요.", 6],
      ["Is he tall?\nYes. ____ his age, he's very tall.", "그 애는 키가 커요?\n네. 나이를 생각하면 아주 커요.", "Considering", ["Considered", "Consider"], "‘~을 생각하면’은 considering으로 굳은 말이에요.", 8],
      ["How do I stay safe here?\nWhen ____ the road, look right first.", "여기서는 어떻게 해야 안전해요?\n길을 건널 때 오른쪽을 먼저 보세요.", "crossing", ["crossed", "crosses"], "when을 남겨 둔 모양이에요. 건너는 사람이 하는 쪽이라 ing예요.", 5],
    ],
    foot: [
      ["What happened to him?\n____ by a hard tackle, he couldn't play on.", "그 선수 왜 그래요?\n거친 태클에 다쳐서 계속 뛸 수 없었어요.", "Injured", ["Injuring", "Injure"], "그 선수는 다친 쪽이라 과거분사로 시작해요.", 2],
      ["How did she score?\nShe ran through the middle, ____ two defenders.", "그 선수가 어떻게 골을 넣었어요?\n가운데로 뛰어들면서 수비수 둘을 제쳤어요.", "beating", ["beaten", "beats"], "그 선수가 제친 쪽이라 ing예요. 접속사가 없어서 beats는 쓰지 못해요.", 3],
      ["Why did you borrow boots?\n____ my own, I had no choice.", "왜 축구화를 빌렸어요?\n제 것을 잃어버려서 어쩔 수 없었어요.", "Having lost", ["Lost", "Lose"], "먼저 잃어버렸고, 내가 잃어버린 쪽이라 having lost예요.", 4],
      ["Was the match fun?\nYes, with all our friends ____ us.", "경기 재미있었어요?\n네, 친구들이 다 우리를 지켜봤거든요.", "watching", ["watched", "watch"], "친구들이 보는 쪽이라 with 뒤에 ing를 써요.", 6],
      ["Did you train outside?\nYes. The weather ____ nice, we trained on the grass.", "밖에서 훈련했어요?\n네. 날씨가 좋아서 잔디에서 훈련했어요.", "being", ["is", "was"], "접속사 없이 쉼표로 이었으니 동사 대신 being을 써요. 주어가 달라서 the weather를 남겨요.", 7],
    ],
    exam: [
      ["____ from space, the Earth looks like a blue ball.", "우주에서 보면 지구는 파란 공처럼 보여요.", "Seen", ["Seeing", "See", "Saw"], "지구는 보이는 쪽이라 과거분사로 시작해요.", 2],
      ["The volcano erupted, ____ the whole village with ash.", "화산이 폭발해서 온 마을을 재로 덮었어요.", "covering", ["covered", "covers", "cover"], "화산이 덮은 쪽이고 뒤에 ‘무엇을’이 있으니 ing예요. 접속사가 없어서 covered는 쓰지 못해요.", 3],
      ["____ his work, the painter finally took a rest.", "일을 마친 화가는 마침내 쉬었어요.", "Having finished", ["Finished", "Finish", "Having been finished"], "먼저 끝낸 일이고 화가가 끝낸 쪽이라 having finished예요.", 4],
      ["[Surrounding] by the sea on three sides, the country [has] a long [history] of [fishing].", "삼면이 바다로 둘러싸인 그 나라는 고기잡이의 역사가 길어요.", "Surrounding", ["Surrounded"], "나라는 둘러싸인 쪽이고 뒤에 by가 있으니 과거분사예요.", 2],
      ["When [comparing] with other animals, humans [spend] a [long] time [raising] their young.", "다른 동물과 비교하면 사람은 자식을 기르는 데 긴 시간을 써요.", "comparing", ["compared"], "사람은 비교되는 쪽이라 when 뒤에 과거분사를 써요.", 5],
    ],
    toeic: [
      ["____ the report, Mr. Allen noticed several mistakes.", "보고서를 검토하다가 앨런 씨는 실수를 몇 개 찾았어요.", "Reviewing", ["Reviewed", "Reviews", "Review"], "앨런 씨가 검토한 쪽이고 뒤에 ‘무엇을’이 있으니 ing예요.", 1],
      ["If ____, we can send a technician to your home.", "필요하시면 댁으로 기술자를 보내 드릴 수 있어요.", "needed", ["needing", "need", "needs"], "if it is needed에서 it is를 뺀 모양이에요. if needed로 외워 두면 좋아요.", 5],
      ["____ on customer feedback, we changed the design.", "고객 의견을 바탕으로 저희는 디자인을 바꿨어요.", "Based", ["Basing", "Base", "Bases"], "‘~을 바탕으로’는 based on으로 굳은 말이에요.", 8],
      ["The company closed two stores, ____ its costs by ten percent.", "그 회사는 매장 두 곳을 닫아 비용을 10퍼센트 줄였어요.", "reducing", ["reduced", "reduces", "reduce"], "앞 문장의 결과를 덧붙여요. 회사가 줄인 쪽이라 ing예요.", 3],
      ["____ in 1985, the museum has more than a million visitors a year.", "1985년에 세워진 그 박물관에는 해마다 백만 명이 넘게 찾아와요.", "Founded", ["Founding", "Found", "Founds"], "박물관은 세워진 쪽이라 과거분사예요. found(세우다)의 과거분사는 founded예요.", 2],
    ],
  },
  // 과거완료와 완료진행
  26: {
    daily: [
      ["Why didn't you have lunch with us?\nI ____ already eaten.", "왜 같이 점심 안 먹었어요?\n이미 먹었거든요.", "had", ["was", "did"], "점심때보다 먼저 먹은 일이라 ‘had + 과거분사’예요.", 1],
      ["You look tired.\nI ____ been studying all night.", "피곤해 보여요.\n밤새 공부했거든요.", "have", ["am", "was"], "지금까지 계속한 일이라 have been -ing예요.", 4],
      ["Can I call you at nine tonight?\nYes, I ____ dinner by then.", "오늘 밤 아홉 시에 전화해도 돼요?\n네, 그때쯤이면 저녁을 다 먹었을 거예요.", "will have finished", ["have finished", "finished"], "by then이 앞으로의 그때라서 ‘will have + 과거분사’예요.", 6],
      ["Did you know her before the party?\nNo, I ____ met her before.", "파티 전에 그 사람을 알았어요?\n아니요, 그 전에는 만난 적이 없었어요.", "hadn't", ["wasn't", "don't"], "뒤에 과거분사 met이 있고 과거의 그때까지의 일이라 hadn't예요.", 3],
      ["How long have you known Ben?\nI ____ him since primary school.", "벤을 얼마나 알고 지냈어요?\n초등학교 때부터요.", "have known", ["have been knowing", "am knowing"], "know는 상태를 말하는 동사라 been -ing로 쓰지 않아요.", 4],
    ],
    foot: [
      ["Did you see the first goal?\nNo. When we got there, they ____ already scored.", "첫 골 봤어요?\n아니요. 도착했을 때 이미 골이 들어간 뒤였어요.", "had", ["have", "did"], "도착한 것보다 골이 먼저라 ‘had + 과거분사’예요.", 1],
      ["Why was he so tired?\nHe ____ for two hours before the match.", "그 선수는 왜 그렇게 지쳐 있었어요?\n경기 전에 두 시간이나 뛰고 있었거든요.", "had been running", ["has been running", "runs"], "지쳐 있던 과거의 그때까지 계속한 일이라 had been -ing예요.", 5],
      ["Is the pitch ready?\nBy the time you arrive, we ____ the nets up.", "경기장은 준비됐어요?\n도착하실 때쯤이면 골망을 다 달아 놓았을 거예요.", "will have put", ["had put", "put"], "by the time 뒤가 현재형 arrive라 앞으로의 일이에요. 그래서 will have예요.", 7],
      ["How long has she been ____?\nSince two o'clock.", "그 선수는 얼마나 오래 훈련하고 있어요?\n두 시부터요.", "training", ["train", "trains"], "has been 뒤에 ing를 붙여 지금까지 계속하는 일을 말해요.", 4],
      ["Did he start last season?\nYes, he ____ every match until he got hurt.", "그 선수는 지난 시즌에 선발이었어요?\n네, 다치기 전까지 모든 경기를 뛰었어요.", "had played", ["has played", "plays"], "다친 과거의 그때까지 이어진 일이라 ‘had + 과거분사’예요.", 2],
    ],
    exam: [
      ["The doctor found that the patient ____ his arm years before.", "의사는 그 환자가 여러 해 전에 팔이 부러졌었다는 것을 알아냈어요.", "had broken", ["has broken", "breaks", "was broken"], "알아낸 것보다 부러진 것이 먼저라 had broken이에요.", 1],
      ["By 2050, the world's population ____ nine billion.", "2050년쯤이면 세계 인구는 90억을 넘었을 거예요.", "will have passed", ["has passed", "had passed", "passed"], "앞으로의 어느 때까지 끝날 일이라 ‘will have + 과거분사’예요.", 6],
      ["When the explorers reached the island, the people ____ there for centuries.", "탐험가들이 섬에 닿았을 때 그곳 사람들은 이미 몇백 년째 살고 있었어요.", "had lived", ["have lived", "live", "are living"], "닿은 과거의 그때까지 이어진 일이라 ‘had + 과거분사’예요.", 2],
      ["[By] the time the firefighters arrived, the fire [has] already [destroyed] most of [the] building.", "소방관들이 도착했을 때쯤 불은 이미 건물을 대부분 태운 뒤였어요.", "has", ["had"], "by the time 뒤가 과거형 arrived라 had를 써요.", 7],
      ["Since the museum [opened] in 1990, it [had] [attracted] visitors from [all] over the world.", "그 박물관은 1990년에 문을 연 뒤로 전 세계에서 방문객을 모아 왔어요.", "had", ["has"], "연 때부터 지금까지 이어지는 일이라 has를 써요.", 8],
    ],
    toeic: [
      ["Mr. Yoon ____ the office before the package arrived.", "윤 씨는 소포가 도착하기 전에 사무실을 떠났어요.", "had left", ["has left", "leaves", "will leave"], "소포가 온 것보다 떠난 것이 먼저라 had left를 써요.", 1],
      ["We ____ working on this project since March.", "우리는 3월부터 이 일을 해 오고 있어요.", "have been", ["are", "were", "will be"], "since March부터 지금까지 계속하는 일이라 have been -ing예요.", 4],
      ["By next Friday, the team ____ the new website.", "다음 주 금요일쯤이면 그 팀은 새 웹사이트를 다 만들었을 거예요.", "will have completed", ["completed", "has completed", "had completed"], "by next Friday는 앞으로의 어느 때라 will have를 써요.", 6],
      ["By the time the meeting began, all the seats ____.", "회의가 시작할 때쯤에는 자리가 다 차 있었어요.", "had been taken", ["have been taken", "will be taken", "are taken"], "by the time 뒤가 과거형 began이라 had를 써요. 자리는 채워지는 쪽이라 been이 들어가요.", 7],
      ["Ms. Baker ____ here for ten years when she became a director.", "베이커 씨는 이사가 되었을 때 여기서 10년째 일한 상태였어요.", "had worked", ["has worked", "works", "is working"], "이사가 된 과거의 그때까지 이어진 일이라 ‘had + 과거분사’예요.", 2],
    ],
  },
  // 지난 일을 짐작하는 조동사
  27: {
    daily: [
      ["I feel sick.\nYou ____ eaten so much.", "속이 안 좋아요.\n그렇게 많이 먹지 말았어야죠.", "shouldn't have", ["shouldn't", "can't have"], "이미 한 일을 나무라니 shouldn't have 뒤에 과거분사예요.", 1],
      ["The street is wet.\nIt must have ____ last night.", "길이 젖었어요.\n어젯밤에 비가 온 게 틀림없어요.", "rained", ["rain", "raining"], "must have 뒤에는 과거분사를 써요.", 2],
      ["Where are my keys?\nTry the car. You ____ left them there, but I'm not sure.", "제 열쇠 어디 있죠?\n차에서 찾아보세요. 확실하지는 않지만 거기 두었을지도 몰라요.", "may have", ["must have", "can't have"], "확실하지 않다고 했으니 ‘했을지도 모른다’는 may have예요.", 4],
      ["I brought some food.\nOh, you ____ have. We have plenty.", "음식을 좀 가져왔어요.\n아, 안 그러셔도 됐는데요. 많이 있어요.", "needn't", ["can't", "must"], "이미 가져왔지만 필요 없었던 일이라 needn't have예요.", 6],
      ["Is Dad angry?\nNo. He must ____ tired after work.", "아빠 화나셨어요?\n아니요. 일하고 와서 피곤하신 걸 거예요.", "be", ["have", "been"], "지금 상태를 짐작하니 must 뒤에 원래 모양 be를 써요.", 7],
    ],
    foot: [
      ["We lost again.\nI ____ that chance.", "또 졌어요.\n제가 그 기회를 살렸어야 했어요.", "should have taken", ["should take", "must have taken"], "하지 못한 일을 아쉬워하니 ‘should have + 과거분사’예요.", 1],
      ["Did the ref see the handball?\nHe ____ seen it. He was looking the other way.", "심판이 핸드볼을 봤을까요?\n봤을 리 없어요. 다른 쪽을 보고 있었거든요.", "can't have", ["must have", "should"], "다른 쪽을 봤다는 증거가 있으니 ‘했을 리 없다’예요.", 3],
      ["How was the final?\nWe ____ won, but we missed two penalties.", "결승전 어땠어요?\n이길 수도 있었는데 페널티킥을 두 번 놓쳤어요.", "could have", ["can have", "must have"], "할 수 있었지만 하지 못한 일이라 could have예요.", 5],
      ["Why didn't she come on?\nShe ____ been injured, or maybe just tired.", "그 선수는 왜 안 나왔어요?\n다쳤을지도 모르고, 그냥 지쳤을지도 몰라요.", "might have", ["can't have", "should have"], "잘 모르는 지난 일을 짐작하니 might have예요.", 4],
      ["Where's my shirt?\nIt must have ____ with the others.", "제 유니폼 어디 있어요?\n다른 옷과 같이 세탁된 게 틀림없어요.", "been washed", ["washed", "washing"], "유니폼은 세탁되는 쪽이라 have been 뒤에 과거분사예요.", 8],
    ],
    exam: [
      ["The ancient people ____ the stars to find their way, because they had no maps.", "옛사람들은 지도가 없었으니 별을 보고 길을 찾은 게 틀림없어요.", "must have used", ["must use", "should use", "can use"], "지난 일을 확신하니 ‘must have + 과거분사’예요.", 2],
      ["The bridge could ____ by the flood, but no one knows for sure.", "그 다리는 홍수로 무너졌을 수도 있지만 확실히 아는 사람은 없어요.", "have been destroyed", ["have destroyed", "destroy", "been destroyed"], "다리는 무너지는 쪽이고 지난 일이라 have been 뒤에 과거분사예요.", 8],
      ["The letter ____ written by the king, because he died ten years before its date.", "그 편지는 왕이 썼을 리 없어요. 편지 날짜보다 10년 먼저 죽었거든요.", "can't have been", ["must have been", "should have been", "can be"], "그럴 수 없다는 증거가 있으니 ‘했을 리 없다’는 can't have예요.", 3],
      ["The boy [feels] sorry now and [thinks] that he should [listen] to his [mother's] warning yesterday.", "소년은 지금 미안해하며, 어제 어머니 말씀을 들었어야 했다고 생각해요.", "listen", ["have listened"], "yesterday의 일을 아쉬워하니 should 뒤에 have listened를 써요.", 1],
      ["The footprints [show] [that] a large animal must [pass] here last night while everyone [was] asleep.", "그 발자국은 어젯밤 모두 자는 동안 큰 동물이 여기를 지나간 게 틀림없다는 것을 보여 줘요.", "pass", ["have passed"], "last night의 지난 일이라 must 뒤에 have passed를 써요.", 7],
    ],
    toeic: [
      ["The client ____ the wrong address, because the package came back.", "소포가 되돌아온 걸 보니 고객이 주소를 잘못 쓴 게 틀림없어요.", "must have written", ["must write", "should write", "can write"], "되돌아온 소포가 증거라서 지난 일을 확신하는 must have예요.", 2],
      ["We should have ____ the tickets earlier, because they are sold out now.", "표가 이제 다 팔렸으니 더 일찍 예매했어야 했어요.", "booked", ["book", "booking", "to book"], "should have 뒤에는 과거분사를 써요.", 1],
      ["Ms. Reed ____ have left already, since her computer is still on.", "리드 씨 컴퓨터가 아직 켜져 있으니 벌써 퇴근했을 리 없어요.", "can't", ["must", "will", "would"], "아직 있다는 증거가 있으니 ‘했을 리 없다’는 can't have예요.", 3],
      ["The files may have ____ by mistake.", "그 파일들은 실수로 지워졌을지도 몰라요.", "been deleted", ["deleted", "deleting", "delete"], "파일은 지워지는 쪽이라 have been 뒤에 과거분사예요.", 8],
      ["You ____ have printed the file, because we can all read it on the screen.", "모두 화면으로 볼 수 있으니 파일을 인쇄하지 않아도 됐는데요.", "needn't", ["can't", "must", "may"], "이미 인쇄했지만 필요 없었던 일이라 needn't have예요.", 6],
    ],
  },
  // 지난 일을 상상하는 가정법
  28: {
    daily: [
      ["Why didn't you tell me?\nIf I ____ about it yesterday, I would have told you.", "왜 말 안 했어요?\n어제 알았다면 말했을 거예요.", "had known", ["knew", "have known"], "yesterday와 would have가 있는 지난 일 상상이라 had known이에요.", 1],
      ["How was the concert last night?\nAmazing. I wish you ____ there.", "어젯밤 공연 어땠어요?\n굉장했어요. 같이 있었더라면 좋았을 텐데요.", "had been", ["are", "have been"], "어젯밤 일을 아쉬워하니 I wish 뒤에 had been을 써요.", 6],
      ["Did you miss the train?\nNo, but ____ your call, I would have.", "기차 놓쳤어요?\n아니요, 그런데 전화를 안 주셨다면 놓쳤을 거예요.", "without", ["unless", "if"], "뒤에 명사 your call만 오고 ‘~이 없었다면’이라는 뜻이라 without이에요.", 5],
      ["Are you hungry?\nYes. If I had eaten breakfast, I ____ hungry now.", "배고파요?\n네. 아침을 먹었다면 지금 배고프지 않을 거예요.", "wouldn't be", ["wouldn't have been", "won't be"], "뒤에 now가 있으니 ‘would + 동사’로 지금 이야기를 해요.", 3],
      ["Did you drive here?\nYes, it was late. Otherwise, I ____ the bus.", "여기까지 운전해서 왔어요?\n네, 늦은 시간이라서요. 안 그랬다면 버스를 탔을 거예요.", "would have taken", ["will take", "took"], "otherwise 뒤에서 지난 일을 반대로 상상하니 would have예요.", 7],
    ],
    foot: [
      ["What a chance!\nIf he ____ first time, he would have scored.", "정말 좋은 기회였어요!\n바로 슛했다면 골을 넣었을 거예요.", "had shot", ["shot", "has shot"], "뒤에 would have가 있으니 if 뒤에는 had shot이에요.", 1],
      ["You were so close.\nIf I had been taller, I ____ it.", "정말 아까웠어요.\n키가 더 컸다면 닿을 수 있었을 거예요.", "could have reached", ["can reach", "could reach"], "if 뒤가 had been이니 뒤 문장은 could have 뒤에 과거분사예요.", 2],
      ["Are you still injured?\nYes. If I ____ carefully, I would be playing now.", "아직도 다친 상태예요?\n네. 몸을 잘 풀었다면 지금 뛰고 있을 거예요.", "had warmed up", ["warm up", "have warmed up"], "뒤 문장은 지금 이야기지만 몸을 푼 것은 지난 일이라 had를 써요.", 3],
      ["____ we scored early, we would have won.\nI agree.", "일찍 골을 넣었다면 우리가 이겼을 거예요.\n저도 그렇게 생각해요.", "Had", ["Have", "Did"], "if를 빼면 had가 주어 앞으로 나와요. 뒤의 scored는 과거분사예요.", 4],
      ["Does he talk about that match?\nYes, as if he ____ the winning goal himself.", "그 선수는 그 경기 이야기를 해요?\n네, 마치 자기가 결승골을 넣은 것처럼요.", "had scored", ["scoring", "score"], "이미 끝난 경기를 사실과 다르게 말하니 as if 뒤에 had를 써요.", 6],
    ],
    exam: [
      ["If the ship ____ the ice earlier, it might have turned in time.", "그 배가 얼음을 더 일찍 봤다면 제때 방향을 틀었을지도 몰라요.", "had seen", ["saw", "sees", "has seen"], "뒤 문장이 might have turned라서 if 뒤에는 had seen이에요.", 2],
      ["____ it not been for the discovery of fire, human history would have been very different.", "불의 발견이 없었다면 인류의 역사는 아주 달랐을 거예요.", "Had", ["If", "Were", "Has"], "if it had not been for에서 if를 빼면 Had가 맨 앞에 와요. 뒤의 been이 단서예요.", 5],
      ["If our ancestors had not learned to farm, we ____ still hunting for food today.", "조상들이 농사짓는 법을 배우지 않았다면 우리는 오늘도 먹을 것을 사냥하고 있을 거예요.", "would be", ["would have been", "will be", "are"], "today가 있어서 뒤 문장은 지금 이야기예요. 그래서 ‘would + 동사’예요.", 3],
      ["If the workers [had] [wear] helmets that day, [fewer] people would have [been] hurt.", "그날 작업자들이 안전모를 썼다면 다친 사람이 더 적었을 거예요.", "wear", ["worn"], "if 뒤의 had 다음에는 과거분사 worn을 써요.", 1],
      ["The king acted as if nothing [has happened], [although] he [had] just [lost] a war.", "왕은 방금 전쟁에서 졌는데도 아무 일 없었던 것처럼 행동했어요.", "has happened", ["had happened"], "행동하던 과거보다 앞선 일을 사실과 다르게 말하니 had happened예요.", 6],
    ],
    toeic: [
      ["If you had called earlier yesterday, we ____ your order before it was shipped.", "어제 더 일찍 전화하셨다면 물건을 보내기 전에 주문을 바꿔 드릴 수 있었을 거예요.", "could have changed", ["can change", "will change", "change"], "if 뒤가 had called이니 뒤 문장은 could have 뒤에 과거분사예요.", 2],
      ["____ the flight been on time, we would have attended the opening.", "비행기가 제시간에 왔다면 우리는 개업식에 참석했을 거예요.", "Had", ["If", "Were", "Did"], "if를 빼면 had가 주어 앞으로 나와요. 뒤에 been이 남아 있는 것이 단서예요.", 4],
      ["The sales team worked all weekend. Otherwise, they ____ the deadline.", "영업팀은 주말 내내 일했어요. 그러지 않았다면 마감일을 놓쳤을 거예요.", "would have missed", ["will miss", "missed", "have missed"], "otherwise 뒤에서 지난 일을 반대로 상상하니 would have예요.", 7],
      ["If Ms. Song ____ free yesterday, she would have joined us.", "송 씨가 어제 시간이 있었다면 우리와 함께했을 거예요.", "had been", ["is", "has been", "will be"], "yesterday와 would have가 지난 일이라고 알려 주니 had been이에요.", 8],
      ["____ your support, we would not have finished the project last month.", "도와주시지 않았다면 저희는 지난달에 그 일을 끝내지 못했을 거예요.", "Without", ["Unless", "If", "Because"], "뒤에 명사만 오고 ‘~이 없었다면’이라는 뜻이라 without이에요.", 5],
    ],
  },
  // 짝 맞추기와 비교 구문
  29: {
    daily: [
      ["What do you do on Sundays?\nI clean my room and ____ my bike.", "일요일마다 뭐 해요?\n방을 치우고 자전거를 타요.", "ride", ["riding", "to ride"], "and 앞의 clean과 모양을 맞춰요.", 1],
      ["Do you like fish?\nI like neither fish ____ meat.", "생선 좋아해요?\n생선도 고기도 안 좋아해요.", "nor", ["or", "and"], "neither와 짝이 되는 말은 nor예요.", 2],
      ["How's your new house?\nThe kitchen is bigger than ____ of our old house.", "새집은 어때요?\n부엌이 예전 집 부엌보다 커요.", "that", ["it", "those"], "kitchen 하나를 대신하고 뒤에 of가 이어지니 that을 써요.", 4],
      ["Are you a good cook?\nMy sister cooks better than I ____.", "요리 잘해요?\n언니가 저보다 잘해요.", "do", ["am", "have"], "앞의 일반동사 cooks를 대신하니 do로 받아요.", 6],
      ["When should we leave?\nThe sooner, the ____.", "언제 출발할까요?\n빠를수록 좋아요.", "better", ["best", "good"], "‘~할수록 더’는 the 뒤에 비교급을 두 번 써요.", 7],
    ],
    foot: [
      ["What should I work on?\nPassing and ____.", "뭘 연습해야 해요?\n패스와 슛이요.", "shooting", ["shoot", "to shoot"], "and 앞의 passing과 모양을 맞춰 ing를 써요.", 1],
      ["Why do you like him?\nHe not only passes well but also ____ hard.", "그 선수가 왜 좋아요?\n패스를 잘할 뿐 아니라 열심히 뛰거든요.", "works", ["working", "to work"], "not only 뒤의 passes와 모양을 맞춰요.", 2],
      ["Tell me about the new girl.\nShe's quick as well as ____.", "새로 온 선수는 어때요?\n힘이 셀 뿐 아니라 빨라요.", "strong", ["strongly", "strength"], "as well as 앞의 형용사 quick과 모양을 맞춰요.", 3],
      ["How can I get fitter?\nThe more you run, the ____ you'll get.", "어떻게 하면 체력이 좋아져요?\n많이 뛸수록 더 좋아질 거예요.", "fitter", ["fit", "fittest"], "‘~할수록 더’는 the 뒤에 비교급을 써요.", 7],
      ["Is watching as fun as playing?\nNo, playing is more fun than ____.", "보는 것도 직접 뛰는 것만큼 재미있어요?\n아니요, 직접 뛰는 게 보는 것보다 재미있어요.", "watching", ["watch", "to watch"], "than 앞의 playing과 모양을 맞춰 ing를 써요.", 5],
    ],
    exam: [
      ["The skin of a shark is much rougher than ____ of other fish.", "상어의 피부는 다른 물고기의 피부보다 훨씬 거칠어요.", "that", ["those", "it", "one"], "the skin 하나를 대신하고 뒤에 of가 이어지니 that이에요. it 뒤에는 of가 붙지 않고, one은 ‘어떤 하나’라는 뜻이라 맞지 않아요.", 4],
      ["Good leaders listen carefully, think deeply, and ____ quickly.", "좋은 지도자는 잘 듣고, 깊이 생각하고, 빠르게 움직여요.", "act", ["acting", "to act", "acts"], "listen, think와 셋이 나란히 이어지니 act예요.", 1],
      ["The harder a question is, the ____ we have to think.", "문제가 어려울수록 더 신중하게 생각해야 해요.", "more carefully", ["more careful", "most carefully", "carefully"], "뒤 문장의 동사 think를 꾸미니 부사의 비교급을 써요.", 7],
      ["Some birds [use] tools [to find] food just as [humans] [are], and a few even teach their young.", "어떤 새는 사람이 그러듯 도구로 먹이를 찾고, 몇몇은 새끼에게 가르치기도 해요.", "are", ["do"], "앞의 일반동사 use를 대신하니 are가 아니라 do예요.", 6],
      ["Happiness [comes] not [from] [having] many things but from [enjoy] what we have.", "행복은 많이 가지는 데서 오는 것이 아니라 가진 것을 즐기는 데서 와요.", "enjoy", ["enjoying"], "not from having과 짝이 되니 but from 뒤도 ing로 맞춰요.", 2],
    ],
    toeic: [
      ["The job requires either a degree ____ three years of experience.", "그 일을 하려면 학위나 3년의 경력이 있어야 해요.", "or", ["and", "nor", "but"], "either와 짝이 되는 말은 or예요.", 2],
      ["The new printer is fast, quiet, and ____.", "새 프린터는 빠르고 조용하고 믿을 만해요.", "reliable", ["rely", "reliably", "reliability"], "fast, quiet과 나란히 이어지는 형용사 자리예요.", 1],
      ["Our prices are lower than ____ of our competitors.", "저희 가격은 경쟁 회사의 가격보다 낮아요.", "those", ["that", "them", "it"], "prices가 여럿이라 those로 대신해요.", 4],
      ["It is cheaper to repair the machine than ____ a new one.", "새것을 사는 것보다 기계를 고치는 것이 싸요.", "to buy", ["bought", "buys", "buyer"], "than 앞의 to repair와 모양을 맞춰 to buy를 써요.", 5],
      ["Ms. Hall is responsible for hiring new staff as well as ____ them.", "홀 씨는 새 직원을 교육할 뿐 아니라 뽑는 일도 맡고 있어요.", "training", ["train", "trains", "trained"], "as well as 앞의 hiring과 모양을 맞춰 ing를 써요.", 3],
    ],
  },
  // 도치와 강조
  30: {
    daily: [
      ["I love this song.\nSo ____ I.", "이 노래 정말 좋아요.\n저도요.", "do", ["am", "have"], "앞말의 일반동사 love를 받으니 do를 써요.", 5],
      ["Where's the bus?\nLook! Here it ____.", "버스 어디 있어요?\n보세요! 저기 와요.", "comes", ["come", "coming"], "주어가 대명사 it이라 순서를 바꾸지 않아요. it에 맞춰 s를 붙여요.", 4],
      ["You didn't call me.\nI ____ call you, but you didn't answer.", "저한테 전화 안 했잖아요.\n정말 전화했는데 안 받았어요.", "did", ["do", "was"], "지난 일을 강조할 때는 did 뒤에 동사의 원래 모양을 써요.", 7],
      ["Was the show good?\nYes! Never ____ so much.", "공연 좋았어요?\n네! 그렇게 많이 웃은 적이 없어요.", "have I laughed", ["I have laughed", "I laughed"], "never가 맨 앞에 오면 have가 주어 앞으로 나와요.", 1],
      ["Who broke the cup?\nIt was the cat ____ broke it.", "누가 컵을 깼어요?\n컵을 깬 건 바로 고양이였어요.", "that", ["what", "whose"], "It was … that 사이에 the cat을 넣어 강조해요.", 6],
    ],
    foot: [
      ["Is he quick?\nYes. Rarely ____ such a fast player.", "그 선수는 빨라요?\n네. 그렇게 빠른 선수는 좀처럼 본 적이 없어요.", "have I seen", ["I have seen", "I saw"], "‘좀처럼 ~않다’라는 rarely가 맨 앞에 오면 have가 주어 앞으로 나와요.", 1],
      ["I can't play tomorrow.\nNeither ____ I.", "저는 내일 못 뛰어요.\n저도 못 뛰어요.", "can", ["do", "am"], "앞말의 can't를 받으니 can을 써요. neither에 이미 아니라는 뜻이 있어요.", 5],
      ["Did he play well?\nNot only ____ twice, but he also set up a goal.", "그 선수 잘 뛰었어요?\n두 골을 넣었을 뿐 아니라 도움도 하나 했어요.", "did he score", ["he scored", "he did score"], "not only로 시작하면 did가 주어 앞에 와요.", 3],
      ["When can I play again?\nOnly after the doctor says yes ____ play.", "언제 다시 뛸 수 있어요?\n의사 선생님이 괜찮다고 해야 뛸 수 있어요.", "can you", ["you can", "you do"], "only after 뒤의 문장이 끝난 다음에 순서를 바꿔요.", 2],
      ["Did you win because of luck?\nNo. It was hard work ____ won the game.", "운이 좋아서 이겼어요?\n아니요. 경기를 이긴 건 바로 노력 덕분이에요.", "that", ["what", "it"], "It was … that 사이에 hard work를 넣어 강조해요.", 6],
    ],
    exam: [
      ["Little ____ that his small idea would change the world.", "그 사람은 자기의 작은 생각이 세상을 바꿀 줄은 전혀 몰랐어요.", "did he know", ["he knew", "he did know", "knew he"], "little이 맨 앞에 오면 did가 주어 앞에 오고 동사는 원래 모양이에요.", 1],
      ["In the center of the old town ____ a clock tower.", "옛 시가지 한가운데에 시계탑이 서 있어요.", "stands", ["stand", "does stand", "standing"], "장소가 앞에 오면 do 없이 동사가 바로 와요. 뒤의 주어 a clock tower가 하나라서 s를 붙여요.", 4],
      ["It was not until the nineteenth century ____ people understood how germs spread.", "19세기가 되어서야 사람들은 세균이 어떻게 퍼지는지 알게 됐어요.", "that", ["then", "which", "what"], "‘~해서야 비로소’는 It was not until … that으로 짝이에요.", 6],
      ["Only when we [lose] our health [we do] realize [how] [important] it is.", "건강을 잃고 나서야 우리는 그것이 얼마나 중요한지 깨달아요.", "we do", ["do we"], "only when으로 시작했으니 뒤 문장에서 do가 주어 앞에 와요.", 2],
      ["So [strongly] was the wind [that] many [trees] [fell] down.", "바람이 너무 세서 나무가 많이 쓰러졌어요.", "strongly", ["strong"], "원래 문장은 the wind was so strong이에요. was와 짝이라 형용사를 써요.", 8],
    ],
    toeic: [
      ["____ is a copy of your receipt.", "영수증 사본을 첨부해 드려요.", "Attached", ["Attaching", "Attach", "Attachment"], "a copy가 첨부된 쪽이라 과거분사가 앞으로 나온 모양이에요. Attached is로 외워요.", 8],
      ["No sooner had the store opened ____ customers rushed in.", "가게가 문을 열자마자 손님들이 몰려들었어요.", "than", ["when", "that", "then"], "no sooner와 짝이 되는 말은 than이에요. when은 hardly와 짝이에요.", 3],
      ["Under no circumstances ____ their passwords.", "직원은 어떤 경우에도 비밀번호를 알려 주면 안 돼요.", "should employees share", ["employees should share", "employees share", "sharing employees"], "부정하는 말이 앞에 오니 조동사 should가 주어 앞으로 나와요.", 1],
      ["Only after the payment is received ____ the order be shipped.", "돈이 들어온 다음에야 주문한 물건을 보내 드려요.", "will", ["does", "has", "is"], "뒤에 be shipped가 원래 모양으로 남아 있으니 주어 앞에 will이 와요.", 2],
      ["The manager ____ want to help, but she has no time.", "관리자는 정말 돕고 싶어 하지만 시간이 없어요.", "does", ["do", "is", "has"], "동사 want를 강조하고 주어가 하나라서 does를 써요.", 7],
    ],
  },
  // 접속사와 전치사 구별
  31: {
    daily: [
      ["Why is the road closed?\n____ the heavy snow.", "도로가 왜 통제됐어요?\n눈이 많이 와서요.", "Because of", ["Because", "So"], "뒤에 명사만 오니 because of를 써요.", 2],
      ["Should I take a coat?\nYes, take one ____ it gets cold.", "외투를 가져갈까요?\n네, 추워질 수도 있으니 가져가세요.", "in case", ["in case of", "despite"], "뒤에 주어와 동사가 있으니 in case예요. in case of 뒤에는 명사가 와요.", 4],
      ["Did you go out last night?\nNo. I was tired, ____ I stayed in.", "어젯밤에 나갔어요?\n아니요. 피곤해서 집에 있었어요.", "so", ["therefore", "however"], "쉼표로 두 문장을 이으니 접속사 so예요. therefore는 두 문장을 잇지 못해요.", 7],
      ["When did you move here?\nI've lived here ____ I was five.", "여기로 언제 이사 왔어요?\n다섯 살 때부터 여기 살았어요.", "since", ["for", "during"], "시작한 때를 말하고 뒤에 문장이 오니 since예요.", 3],
      ["Did you sleep well?\nNo, it was ____ noisy that I woke up twice.", "잘 잤어요?\n아니요, 너무 시끄러워서 두 번 깼어요.", "so", ["such", "too"], "뒤에 형용사와 that이 있으니 so를 써요. such 뒤에는 명사가 와요.", 6],
    ],
    foot: [
      ["Did you play?\nYes, ____ the rain.", "경기했어요?\n네, 비가 왔는데도요.", "despite", ["although", "because"], "뒤에 명사만 오고 ‘~인데도’라는 뜻이라 despite예요.", 2],
      ["When can we drink?\n____ the break.", "물은 언제 마실 수 있어요?\n쉬는 시간에요.", "During", ["While", "When"], "뒤에 명사만 오니 전치사 during을 써요.", 1],
      ["Why are you wearing tape?\n____ I don't hurt my ankle again.", "왜 테이프를 감았어요?\n발목을 또 다치지 않으려고요.", "So that", ["Such that", "Because of"], "‘~하도록’이라는 뜻이고 뒤에 문장이 오니 so that이에요.", 6],
      ["Can I still play?\nYes, ____ you feel no pain.", "그래도 뛸 수 있어요?\n네, 아프지 않다면요.", "as long as", ["as well as", "because of"], "‘~하는 한’이라는 조건이고 뒤에 문장이 오니 as long as예요.", 4],
      ["What do we do after a goal?\nGet back quickly ____ celebrating for too long.", "골을 넣은 다음에는 어떻게 해요?\n너무 오래 기뻐하는 대신 빨리 돌아오세요.", "instead of", ["instead", "unless"], "뒤에 ing가 오니 전치사 instead of예요. instead는 혼자 쓰는 부사예요.", 5],
    ],
    exam: [
      ["____ their small size, ants can carry very heavy things.", "개미는 몸집이 작은데도 아주 무거운 것을 나를 수 있어요.", "Despite", ["Although", "Because", "While"], "뒤에 명사 size만 오니 전치사 despite를 써요.", 1],
      ["The forest was ____ dark that no one could see the path.", "숲이 너무 어두워서 아무도 길을 볼 수 없었어요.", "so", ["such", "very", "too"], "형용사 앞에서 that과 짝이 되는 말은 so예요.", 6],
      ["____ our brains slow down with age, we can learn a language at any time of life.", "우리 뇌는 나이가 들면서 느려지지만, 언어는 언제라도 배울 수 있어요.", "Although", ["Despite", "Due to", "During"], "뒤에 주어와 동사가 있고 두 문장을 이으니 although예요.", 2],
      ["Many people [drink] coffee [because of] it [helps] [them] stay awake.", "많은 사람이 깨어 있는 데 도움이 되어서 커피를 마셔요.", "because of", ["because"], "뒤에 주어 it과 동사 helps가 있으니 of를 빼야 해요.", 1],
      ["[The] old theory [was] simple [and] popular, [however] it could not explain why the planets moved.", "그 옛 이론은 단순하고 인기 있었지만 행성이 왜 움직이는지는 설명하지 못했어요.", "however", ["but"], "쉼표로 두 문장을 이으려면 접속사 but이 필요해요.", 7],
    ],
    toeic: [
      ["The flight was delayed ____ bad weather.", "나쁜 날씨 때문에 비행기가 늦어졌어요.", "due to", ["because", "since", "while"], "뒤에 명사만 오니 due to를 써요.", 2],
      ["____ the contract is signed, work will begin immediately.", "계약서에 서명하면 바로 일을 시작할 거예요.", "Once", ["During", "Prior to", "Despite"], "뒤에 주어와 동사가 있으니 접속사 once예요. 나머지는 명사 앞에 써요.", 4],
      ["All guests must register, ____ their age.", "모든 손님은 나이에 상관없이 등록해야 해요.", "regardless of", ["even if", "although", "as long as"], "뒤에 명사 their age만 오니 regardless of예요. 나머지는 뒤에 문장이 와야 해요.", 5],
      ["____ the report, sales rose by five percent last year.", "보고서에 따르면 작년에 판매가 5퍼센트 늘었어요.", "According to", ["Because", "Although", "Unless"], "뒤에 명사만 오고 ‘~에 따르면’이라는 뜻이라 according to예요.", 5],
      ["Please finish the work ____ the end of the month.", "이달 말이 되기 전에 일을 끝내 주세요.", "before", ["while", "because", "once"], "before는 뒤에 명사가 와도 돼요. 나머지는 뒤에 문장이 와야 해요.", 3],
    ],
  },
};
