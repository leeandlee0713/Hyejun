"use strict";
// Football English reading: ten original practice articles.
// Clubs, players and events are fictional. The structure follows the way British outlets
// write match reports, tactical analysis, transfer and injury news, so learners meet the
// real conventions (headline, standfirst, quotes, scorelines, stats) without copied text.
// paragraphs: [English, Korean]; key: [expression, meaning]; quiz: [question, answer, wrong, wrong]
const news = [
  {
    cat: "경기 결과",
    level: "중급",
    art: "news1",
    title: "Late Seo winner sends Harbourside top of the table",
    deck: "The 17-year-old came off the bench to settle a tense derby against Northgate United.",
    paragraphs: [
      [
        "Harbourside FC moved to the top of the table after Min-jun Seo scored a stoppage-time winner to beat Northgate United 2-1 on Saturday afternoon.",
        "하버사이드 FC가 토요일 오후 노스게이트 유나이티드를 2-1로 꺾고 리그 선두에 올랐다. 서민준이 추가 시간에 결승골을 넣었다.",
      ],
      [
        "The visitors took the lead in the 23rd minute when striker Callum Reid headed in a corner at the near post. Harbourside dominated possession but struggled to create clear chances before the break.",
        "원정 팀은 전반 23분 스트라이커 캘럼 리드가 코너킥을 가까운 포스트에서 헤더로 넣어 앞서 나갔다. 하버사이드는 점유율을 압도했지만 전반에는 확실한 기회를 만들지 못했다.",
      ],
      [
        "The home side equalised just after half-time. Left-back Jamie Cole overlapped down the wing and pulled the ball back for Tomás Silva, who finished first time from 12 yards.",
        "홈 팀은 후반 시작 직후 동점을 만들었다. 왼쪽 수비수 제이미 콜이 측면으로 오버래핑해 공을 뒤로 내줬고, 토마스 실바가 12야드 거리에서 원터치로 마무리했다.",
      ],
      [
        "Seo replaced the tired Silva with 15 minutes left. In the 92nd minute he picked up a loose ball on the edge of the box, cut inside onto his left foot and curled a shot into the far corner.",
        "서민준은 종료 15분 전 지친 실바와 교체돼 들어왔다. 후반 92분 그는 페널티 박스 가장자리에서 흐른 공을 잡아 왼발로 안쪽으로 꺾은 뒤 먼 쪽 구석으로 감아 찼다.",
      ],
      [
        "\"He's been knocking on the door in training for weeks,\" said Harbourside manager Helen Ward. \"Today he showed everyone what he can do.\"",
        "\"훈련에서 몇 주째 기회를 달라고 문을 두드려 왔어요.\" 하버사이드의 헬렌 워드 감독이 말했다. \"오늘 모두에게 자기 실력을 보여 줬죠.\"",
      ],
    ],
    key: [
      ["stoppage-time winner", "추가 시간 결승골"],
      ["take the lead", "앞서 나가다"],
      ["equalise", "동점을 만들다"],
      ["come off the bench", "교체로 들어오다"],
      ["finish first time", "원터치로 마무리하다"],
      ["knock on the door", "(출전) 기회를 강하게 요구하다"],
    ],
    quiz: [
      ["Who scored Northgate's goal?", "Callum Reid", "Jamie Cole", "Tomás Silva"],
      ["When did Seo score?", "In stoppage time", "Just after half-time", "In the 23rd minute"],
      ["What does 'come off the bench' mean?", "교체로 들어오다", "벤치에서 쉬다", "경기에서 빠지다"],
    ],
  },
  {
    cat: "경기 결과",
    level: "초급",
    art: "news2",
    title: "Ten-man Riverton hold Kingsford to goalless draw",
    deck: "An early red card could not stop the hosts from earning a hard-fought point.",
    paragraphs: [
      [
        "Riverton Rovers played for more than an hour with ten men but still held Kingsford Albion to a 0-0 draw at Mill Lane.",
        "리버턴 로버스가 한 시간 넘게 10명으로 싸우고도 밀 레인에서 킹스퍼드 알비온과 0-0으로 비겼다.",
      ],
      [
        "Centre-back Owen Price was sent off in the 28th minute for a late tackle. The referee showed a yellow card at first, but changed it to red after checking the pitch-side monitor.",
        "중앙 수비수 오언 프라이스가 전반 28분 늦은 태클로 퇴장당했다. 심판은 처음에 옐로카드를 꺼냈지만 경기장 옆 모니터를 확인한 뒤 레드카드로 바꿨다.",
      ],
      [
        "After that, Riverton defended deep in two compact lines. Goalkeeper Sam Hughes made five saves, including a brilliant stop from a free kick in the second half.",
        "그 뒤 리버턴은 촘촘한 두 줄로 깊게 내려서 수비했다. 골키퍼 샘 휴스는 후반 프리킥을 막아 낸 멋진 선방을 포함해 다섯 번의 세이브를 기록했다.",
      ],
      [
        "Kingsford had 71 per cent of the ball but only three shots on target. \"We needed more quality in the final third,\" admitted their coach.",
        "킹스퍼드는 공 점유율 71퍼센트를 기록했지만 유효 슈팅은 세 개뿐이었다. \"마지막 3분의 1 지역에서 더 좋은 플레이가 필요했다\"고 감독은 인정했다.",
      ],
    ],
    key: [
      ["ten men", "10명(한 명이 퇴장당한 상태)"],
      ["be sent off", "퇴장당하다"],
      ["goalless draw", "0-0 무승부"],
      ["defend deep", "깊게 내려서 수비하다"],
      ["shot on target", "유효 슈팅"],
      ["final third", "공격 지역(경기장의 마지막 3분의 1)"],
    ],
    quiz: [
      ["Why was Owen Price sent off?", "For a late tackle", "For a handball", "For arguing"],
      ["How many saves did Sam Hughes make?", "Five", "Three", "Seven"],
      ["What was the final score?", "0-0", "1-0", "1-1"],
    ],
  },
  {
    cat: "전술 분석",
    level: "상급",
    art: "news3",
    title: "Analysis: how Kingsford's high press smothered the leaders",
    deck: "A bold plan without the ball turned the league's best passing side into a team of nervous long balls.",
    paragraphs: [
      [
        "Kingsford Albion's 2-0 win over Harbourside was not built on possession. It was built on what they did when they did not have the ball.",
        "킹스퍼드 알비온이 하버사이드를 2-0으로 이긴 바탕은 점유율이 아니었다. 공이 없을 때 무엇을 했느냐였다.",
      ],
      [
        "Harbourside like to build up from the back through their centre-backs and a holding midfielder. Kingsford's two strikers stood close to that midfielder, cutting the passing lane, and waited for a pass out wide.",
        "하버사이드는 중앙 수비수와 수비형 미드필더를 거쳐 후방부터 빌드업하는 것을 좋아한다. 킹스퍼드의 두 스트라이커는 그 미드필더 가까이에 서서 패스 길을 끊고 측면으로 패스가 나가기를 기다렸다.",
      ],
      [
        "That pass was the trigger. As soon as the ball reached the full-back, the nearest winger sprinted to close him down while the midfield stepped up behind. The touchline acted as an extra defender.",
        "그 패스가 신호였다. 공이 측면 수비수에게 닿는 순간 가장 가까운 윙어가 달려가 압박했고, 미드필드는 그 뒤에서 라인을 끌어올렸다. 터치라인이 수비수 한 명 역할을 했다.",
      ],
      [
        "The numbers tell the story. Harbourside, who usually complete around 600 passes a game, managed just 384. Their goalkeeper played 19 long balls, more than in any league match this season.",
        "숫자가 그 사실을 보여 준다. 평소 경기당 약 600개의 패스를 성공하는 하버사이드는 384개에 그쳤다. 골키퍼는 이번 시즌 어떤 리그 경기보다 많은 19개의 롱볼을 찼다.",
      ],
      [
        "Both goals came from turnovers inside the Harbourside half. Pressing this high is exhausting, and Kingsford dropped into a mid-block after an hour. But by then the damage was done.",
        "두 골 모두 하버사이드 진영 안에서 공을 빼앗은 장면에서 나왔다. 이렇게 높이 압박하면 체력 소모가 크기 때문에 킹스퍼드는 한 시간이 지나자 중간 블록으로 내려섰다. 하지만 그때는 이미 승부가 기운 뒤였다.",
      ],
    ],
    key: [
      ["high press", "높은 지역부터의 압박"],
      ["build up from the back", "후방부터 빌드업하다"],
      ["cut the passing lane", "패스 길을 끊다"],
      ["pressing trigger", "압박을 시작하는 신호"],
      ["close someone down", "상대에게 달려가 압박하다"],
      ["turnover", "공을 빼앗는 것·턴오버"],
      ["mid-block", "중간 높이 수비 블록"],
    ],
    quiz: [
      ["What was Kingsford's pressing trigger?", "A pass to the full-back", "A back pass to the keeper", "A corner kick"],
      ["How many passes did Harbourside complete?", "384", "600", "19"],
      ["Why did Kingsford drop into a mid-block after an hour?", "Pressing high is exhausting", "They were losing", "A player was sent off"],
    ],
  },
  {
    cat: "선수 이적",
    level: "중급",
    art: "news4",
    title: "Westvale complete £12m move for winger Lucas Moreira",
    deck: "The 21-year-old Brazilian has signed a five-year contract after passing his medical.",
    paragraphs: [
      [
        "Westvale Town have completed the signing of winger Lucas Moreira from Portuguese side Costa Verde for a fee of £12 million, which could rise to £15 million with add-ons.",
        "웨스트베일 타운이 포르투갈 팀 코스타 베르데에서 윙어 루카스 모레이라를 이적료 1,200만 파운드에 영입했다. 옵션을 포함하면 1,500만 파운드까지 오를 수 있다.",
      ],
      [
        "Moreira, 21, passed his medical on Tuesday and has signed a five-year deal. He becomes the club's record signing.",
        "21세 모레이라는 화요일 메디컬 테스트를 통과했고 5년 계약에 서명했다. 그는 구단 역대 최고 이적료 선수가 된다.",
      ],
      [
        "The left-footed winger scored nine goals and provided eleven assists last season. He is known for his pace and his ability to beat defenders one against one.",
        "왼발잡이 윙어인 그는 지난 시즌 9골 11도움을 기록했다. 스피드와 1대1로 수비수를 제치는 능력으로 유명하다.",
      ],
      [
        "\"I've watched the club's games and I love the way they attack,\" Moreira said. \"I can't wait to meet the fans.\" He will wear the number 11 shirt and could make his debut against Eastmoor City next weekend.",
        "\"구단 경기를 봤는데 공격하는 방식이 정말 좋아요.\" 모레이라가 말했다. \"빨리 팬들을 만나고 싶어요.\" 그는 등번호 11번을 달고 다음 주말 이스트무어 시티전에서 데뷔할 수 있다.",
      ],
    ],
    key: [
      ["complete the signing of", "~의 영입을 마무리하다"],
      ["fee", "이적료"],
      ["add-ons", "옵션(성과에 따른 추가 금액)"],
      ["pass a medical", "메디컬 테스트를 통과하다"],
      ["record signing", "구단 역대 최고 이적료 영입"],
      ["make one's debut", "데뷔하다"],
    ],
    quiz: [
      ["How much could the fee rise to?", "£15 million", "£12 million", "£11 million"],
      ["How long is Moreira's contract?", "Five years", "Two years", "Eleven years"],
      ["What does 'add-ons' mean?", "성과에 따른 추가 금액", "선수의 연봉", "계약 해지 조항"],
    ],
  },
  {
    cat: "임대 이적",
    level: "초급",
    art: "news5",
    title: "Teenage midfielder Kai Brennan joins Eastmoor on loan",
    deck: "The academy graduate will spend the season in the second tier to get regular first-team football.",
    paragraphs: [
      [
        "Northgate United midfielder Kai Brennan has joined Eastmoor City on a season-long loan.",
        "노스게이트 유나이티드의 미드필더 카이 브레넌이 이스트무어 시티로 한 시즌 임대 이적했다.",
      ],
      [
        "Brennan, 19, came through the Northgate academy and made four first-team appearances last season. He signed a new three-year contract before leaving.",
        "19세인 브레넌은 노스게이트 아카데미 출신으로 지난 시즌 1군에서 네 경기에 출전했다. 그는 떠나기 전 3년 재계약에 서명했다.",
      ],
      [
        "\"Kai needs to play every week,\" said Northgate's head of player development. \"A loan in a competitive league is the best next step for him.\"",
        "\"카이는 매주 경기에 뛰어야 합니다.\" 노스게이트의 선수 육성 책임자가 말했다. \"경쟁이 치열한 리그로 가는 임대가 그에게 가장 좋은 다음 단계예요.\"",
      ],
      [
        "Northgate can recall the player in January if he does not get enough minutes.",
        "노스게이트는 그가 충분한 출전 시간을 얻지 못하면 1월에 선수를 복귀시킬 수 있다.",
      ],
    ],
    key: [
      ["season-long loan", "한 시즌 임대"],
      ["come through the academy", "아카데미를 거쳐 성장하다"],
      ["first-team appearance", "1군 출전"],
      ["recall", "(임대 보낸 선수를) 복귀시키다"],
      ["minutes", "출전 시간"],
    ],
    quiz: [
      ["Where did Brennan go on loan?", "Eastmoor City", "Harbourside FC", "Westvale Town"],
      ["How many first-team games did he play last season?", "Four", "Three", "Nineteen"],
      ["When can Northgate recall him?", "In January", "Next summer", "Any time"],
    ],
  },
  {
    cat: "부상 소식",
    level: "중급",
    art: "news6",
    title: "Captain Daniel Okafor out for six weeks with hamstring injury",
    deck: "Riverton's leader faces a race to be fit for the cup quarter-final.",
    paragraphs: [
      [
        "Riverton Rovers captain Daniel Okafor will miss around six weeks after tearing his hamstring in Saturday's win.",
        "리버턴 로버스의 주장 대니얼 오카포가 토요일 승리 경기에서 햄스트링이 찢어져 약 6주간 결장한다.",
      ],
      [
        "The midfielder pulled up while chasing a long ball in the 60th minute and was immediately replaced. A scan on Monday confirmed a grade two tear.",
        "미드필더인 그는 후반 15분 롱볼을 쫓다가 갑자기 멈췄고 곧바로 교체됐다. 월요일 검사에서 2등급 파열이 확인됐다.",
      ],
      [
        "\"It's frustrating for Daniel, but he's already started his rehab with the medical team,\" said the club's head physio. \"We won't rush him back.\"",
        "\"대니얼에게는 답답한 일이지만 이미 의료진과 재활을 시작했어요.\" 구단 수석 물리치료사가 말했다. \"서둘러 복귀시키지는 않을 겁니다.\"",
      ],
      [
        "Okafor has started every league game this season. He now faces a race against time to be fit for the cup quarter-final on 2 February.",
        "오카포는 이번 시즌 모든 리그 경기에 선발 출전했다. 이제 2월 2일 컵 8강전에 맞춰 몸을 만들 수 있을지 시간과의 싸움을 벌인다.",
      ],
    ],
    key: [
      ["tear one's hamstring", "햄스트링이 찢어지다"],
      ["pull up", "(부상으로) 달리다가 멈추다"],
      ["scan", "(MRI 등) 정밀 검사"],
      ["rehab", "재활"],
      ["rush someone back", "서둘러 복귀시키다"],
      ["a race against time", "시간과의 싸움"],
    ],
    quiz: [
      ["How long will Okafor be out?", "About six weeks", "Two weeks", "The whole season"],
      ["What did the scan confirm?", "A grade two tear", "A broken ankle", "No injury"],
      ["What does 'pull up' mean here?", "달리다가 부상으로 멈추다", "공을 위로 차다", "라인을 올리다"],
    ],
  },
  {
    cat: "유소년",
    level: "초급",
    art: "news7",
    title: "Harbourside U18s reach Youth Cup final with academy stars",
    deck: "Three goals in the second half sent the young side through in front of a record crowd.",
    paragraphs: [
      [
        "Harbourside's under-18s are into the Youth Cup final after a 3-1 win over Westvale Town on Wednesday night.",
        "하버사이드 18세 이하 팀이 수요일 밤 웨스트베일 타운을 3-1로 꺾고 유스컵 결승에 올랐다.",
      ],
      [
        "Westvale scored first, but Harbourside came back strongly after the break. Winger Leo Grant scored twice and captain Aisha Bello sealed the win with a header from a corner.",
        "웨스트베일이 먼저 골을 넣었지만 하버사이드는 후반에 강하게 반격했다. 윙어 레오 그랜트가 두 골을 넣었고, 주장 아이샤 벨로가 코너킥 헤더로 승리를 확정했다.",
      ],
      [
        "A crowd of 6,400 watched the match, a record for the club's academy. Several first-team players sat in the stands to support the youngsters.",
        "6,400명의 관중이 경기를 지켜봤는데, 구단 아카데미 역대 최다 기록이다. 1군 선수 여럿도 관중석에서 어린 선수들을 응원했다.",
      ],
      [
        "\"I'm so proud of the lads,\" said academy coach Mark Turner. \"They kept going and never stopped believing.\"",
        "\"선수들이 정말 자랑스러워요.\" 아카데미 코치 마크 터너가 말했다. \"끝까지 뛰었고 한 번도 포기하지 않았어요.\"",
      ],
    ],
    key: [
      ["under-18s", "18세 이하 팀"],
      ["come back", "역전하다·반격하다"],
      ["seal the win", "승리를 확정하다"],
      ["record crowd", "역대 최다 관중"],
      ["keep going", "멈추지 않고 계속하다"],
    ],
    quiz: [
      ["Who scored twice?", "Leo Grant", "Aisha Bello", "Mark Turner"],
      ["How many people watched?", "6,400", "3,100", "1,800"],
      ["What does 'seal the win' mean?", "승리를 확정하다", "경기를 포기하다", "동점을 만들다"],
    ],
  },
  {
    cat: "기자회견",
    level: "중급",
    art: "news8",
    title: "'We go again': Ward calls for calm after cup exit",
    deck: "The Harbourside manager defended her young squad after a penalty shoot-out defeat.",
    paragraphs: [
      [
        "Harbourside manager Helen Ward insisted there was no need to panic after her side were knocked out of the cup on penalties by Eastmoor City.",
        "하버사이드의 헬렌 워드 감독은 팀이 이스트무어 시티에 승부차기로 져 컵 대회에서 탈락한 뒤 당황할 필요가 없다고 강조했다.",
      ],
      [
        "The match finished 1-1 after extra time. Harbourside missed two of their five penalties, including one from top scorer Tomás Silva.",
        "경기는 연장전까지 1-1로 끝났다. 하버사이드는 승부차기 다섯 개 중 두 개를 놓쳤는데, 그중 하나는 팀 득점 1위 토마스 실바의 킥이었다.",
      ],
      [
        "\"Penalties are cruel, but nobody hides in this dressing room,\" Ward told reporters. \"We're still top of the league. We'll recover, learn from it and go again on Saturday.\"",
        "\"승부차기는 잔인하지만 우리 드레싱룸에는 숨는 선수가 없어요.\" 워드 감독이 기자들에게 말했다. \"우리는 여전히 리그 선두입니다. 회복하고, 배우고, 토요일에 다시 나설 겁니다.\"",
      ],
      [
        "Asked about Silva, she added: \"He has scored fourteen goals for us this season. One miss doesn't change what I think of him.\"",
        "실바에 대한 질문에 그녀는 덧붙였다. \"이번 시즌 우리를 위해 14골을 넣은 선수예요. 한 번 실축했다고 그에 대한 제 생각이 바뀌지는 않습니다.\"",
      ],
    ],
    key: [
      ["be knocked out", "탈락하다"],
      ["on penalties", "승부차기로"],
      ["extra time", "연장전"],
      ["top scorer", "팀 득점 1위"],
      ["go again", "다시 도전하다"],
      ["nobody hides", "아무도 책임을 피하지 않는다"],
    ],
    quiz: [
      ["How did Harbourside go out of the cup?", "On penalties", "In normal time", "After a red card"],
      ["How many penalties did Harbourside miss?", "Two", "One", "Five"],
      ["How many goals has Silva scored this season?", "Fourteen", "Five", "Eleven"],
    ],
  },
  {
    cat: "기록 분석",
    level: "상급",
    art: "news9",
    title: "By the numbers: the league's most creative midfielder",
    deck: "Eastmoor's Rafael Costa is not the fastest or the strongest, but the data show why coaches love him.",
    paragraphs: [
      [
        "Rafael Costa rarely appears in highlight reels, yet the Eastmoor City playmaker leads the league in almost every creative category.",
        "하이라이트 영상에는 잘 나오지 않지만, 이스트무어 시티의 플레이메이커 하파엘 코스타는 창의성 관련 거의 모든 부문에서 리그 1위다.",
      ],
      [
        "After 18 matches, Costa has created 54 chances, 12 more than anyone else. His expected assists figure of 6.8 suggests his teammates have been unlucky to convert only five of those chances into assists.",
        "18경기를 치른 현재 코스타는 기회 창출 54회로 2위보다 12회 많다. 기대 도움 수치 6.8은 동료들이 그 기회 중 다섯 번만 도움으로 연결한 것이 운이 나빴다는 뜻이다.",
      ],
      [
        "His most valuable skill may be progressive passing. He plays 9.1 passes a game that move the ball at least ten metres towards goal, often breaking the lines between midfield and defence.",
        "그의 가장 값진 능력은 전진 패스일지도 모른다. 그는 경기당 골대 방향으로 공을 최소 10미터 이상 옮기는 패스를 9.1회 기록하며, 종종 미드필드와 수비 사이의 라인을 깬다.",
      ],
      [
        "Costa also scans constantly. Before receiving the ball he checks over his shoulder far more than the league average, which explains why he is so rarely caught in possession.",
        "코스타는 또한 끊임없이 주변을 살핀다. 공을 받기 전 어깨 너머를 확인하는 횟수가 리그 평균보다 훨씬 많아 공을 가진 채 압박에 걸리는 일이 드물다.",
      ],
      [
        "Statistics never tell the whole story, but in Costa's case they explain what the eye can easily miss.",
        "통계가 모든 것을 말해 주지는 않지만, 코스타의 경우에는 눈으로 놓치기 쉬운 것을 설명해 준다.",
      ],
    ],
    key: [
      ["playmaker", "플레이메이커(공격 조율자)"],
      ["create a chance", "득점 기회를 만들다"],
      ["expected assists (xA)", "기대 도움"],
      ["progressive pass", "전진 패스"],
      ["break the lines", "상대 수비 라인을 깨다"],
      ["scan", "(공 받기 전) 주변을 살피다"],
      ["be caught in possession", "공을 가진 채 빼앗기다"],
    ],
    quiz: [
      ["How many chances has Costa created?", "54", "42", "18"],
      ["What is a progressive pass in this article?", "A pass that moves the ball at least ten metres towards goal", "A backwards pass", "A long ball from the keeper"],
      ["Why is Costa rarely caught in possession?", "He scans before receiving", "He is the fastest player", "He never receives the ball"],
    ],
  },
  {
    cat: "감독 선임",
    level: "중급",
    art: "news10",
    title: "Northgate Women appoint former captain Grace Lee as head coach",
    deck: "The club legend returns after three years leading the national under-19 team.",
    paragraphs: [
      [
        "Northgate United Women have appointed their former captain Grace Lee as head coach on a three-year contract.",
        "노스게이트 유나이티드 위민이 전 주장 그레이스 리를 3년 계약으로 감독에 선임했다.",
      ],
      [
        "Lee, 38, made more than 200 appearances for the club and won two league titles as a player. For the last three years she has coached the national under-19 team.",
        "38세인 리는 선수로서 구단에서 200경기 넘게 뛰었고 리그 우승을 두 번 차지했다. 지난 3년 동안은 19세 이하 국가대표팀을 지도했다.",
      ],
      [
        "She replaces Martin Hale, who left by mutual consent last month with the team sixth in the table.",
        "그녀는 지난달 팀이 리그 6위인 상황에서 상호 합의로 떠난 마틴 헤일의 뒤를 잇는다.",
      ],
      [
        "\"This club is my home,\" Lee said. \"I want us to be brave with the ball and to give young players a real pathway into the first team.\" Her first game in charge is at home to Riverton on Sunday.",
        "\"이 구단은 제 집이에요.\" 리가 말했다. \"공을 가졌을 때 과감한 팀, 그리고 어린 선수들이 1군으로 올라갈 진짜 길이 있는 팀을 만들고 싶어요.\" 그녀의 첫 지휘 경기는 일요일 리버턴과의 홈 경기다.",
      ],
    ],
    key: [
      ["appoint", "임명하다·선임하다"],
      ["head coach", "감독"],
      ["by mutual consent", "상호 합의로"],
      ["in charge", "지휘하는·책임을 맡은"],
      ["pathway", "(유망주의) 성장 경로"],
    ],
    quiz: [
      ["What did Lee do for the last three years?", "Coached the national under-19 team", "Played for Riverton", "Worked as a TV pundit"],
      ["Why did Martin Hale leave?", "By mutual consent", "He was sacked after one game", "He retired as a player"],
      ["Who is Lee's first opponent?", "Riverton", "Eastmoor", "Kingsford"],
    ],
  },
];
if (typeof module !== "undefined") module.exports = { news };
