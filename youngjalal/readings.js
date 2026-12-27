'use strict';

// 각 문단의 어느 부분이 해석의 근거인지 먼저 찾고, 해설을 읽고 자기 문장으로 바꿉니다.
const readings = [
  {
    id:'finding', course:'grad', title:'논문 초록에서 결론의 범위 읽기', source:'연구 방법론 · 초록 발췌 연습',
    lines:[
      ['We compared the dissertation marks of 48 taught postgraduate students at one university.', '한 대학의 수업 중심 대학원 과정을 이수 중인 학생 48명의 학위 논문 점수를 비교했습니다.', 'taught postgraduate는 수업 중심의 대학원 과정을 가리킵니다. at one university가 어디에서 표본을 뽑았는지 밝힙니다.'],
      ['Students who attended the writing workshops received higher marks on average.', '글쓰기 워크숍에 참석한 학생들의 평균 점수가 더 높았습니다.', 'who attended가 비교할 집단을 한정합니다. on average는 모든 참석자의 점수가 더 높았다는 뜻이 아닙니다.'],
      ['As attendance was voluntary, the difference may reflect prior motivation.', '참여가 자율적이었던 만큼, 점수 차이는 학생들이 원래 지니고 있던 학습 동기에서 비롯됐을 수도 있습니다.', 'As는 이유를 제시합니다. may reflect는 다른 설명이 가능하다는 점을 드러냅니다.']
    ],
    question:'워크숍 때문에 성적이 올랐다고 단정하기 어려운 이유를 직접 제시한 문장은 무엇입니까?', answer:2,
    note:'두 집단의 차이를 먼저 보고한 뒤 단정할 수 없는 이유를 영어로 덧붙이십시오.',
    sample:'Workshop attendees achieved higher mean marks, but self-selection may account for the difference.',
    next:['edit/consistent','결과 해석 교정하기']
  },
  {
    id:'seminar', course:'grad', title:'세미나에서 전제에 이의 제기하기', source:'대학원 세미나 · 토론 발언',
    lines:[
      ['I take your point about the small sample.', '표본 크기가 작다는 지적에 일리가 있습니다.', 'I take your point는 상대의 논거를 인정합니다. 결론 전체에 동의한다는 뜻은 아닙니다.'],
      ['I wonder, though, whether the issue is who was invited to take part.', '다만 누구에게 참여를 요청했는지가 더 중요한 문제일 수도 있겠다는 생각이 듭니다.', '삽입된 though가 논의의 방향을 바꿉니다. whether 뒤에는 간접 의문문의 어순을 씁니다.'],
      ['Would the findings hold if we included part-time students?', '시간제로 공부하는 학생도 포함한다면 같은 연구 결과가 나올까요?', 'Would와 과거형 included가 아직 실행하지 않은 조건을 설정합니다. hold는 여기서 여전히 타당하다는 뜻입니다.']
    ],
    question:'연구 결과를 다른 집단에도 적용할 수 있는지 구체적으로 묻는 문장은 무엇입니까?', answer:2,
    note:'상대의 지적을 인정하고, 유학생을 추가로 조사할 경우를 가정해 질문하십시오.',
    sample:'I take your point about sample size. Would the results hold if we included international students?',
    next:['study/syntax','범위를 나타내는 표현 복습하기']
  },
  {
    id:'supervision', course:'grad', title:'지도교수에게 피드백 요청하기', source:'학위 논문 지도 · 이메일 본문',
    lines:[
      ['I have revised the literature review in light of our last supervision meeting.', '지난 지도 면담 내용을 반영해 선행 연구 검토 부분을 수정했습니다.', 'in light of는 무엇을 고려해 수정했는지 밝힙니다. 현재완료는 지금 확인할 수 있는 수정 결과를 강조합니다.'],
      ['Could you comment on whether the final paragraph makes the research gap clear?', '마지막 문단에서 기존 연구가 다루지 않은 부분이 분명히 드러나는지 의견을 주실 수 있을까요?', 'comment on 뒤의 whether절이 검토할 기준입니다. the final paragraph로 분량도 좁혔습니다.'],
      ['If possible, I would be grateful for your feedback by 15 July.', '가능하시다면 7월 15일까지 의견을 주시면 감사하겠습니다.', 'If possible로 일정을 조율할 여지를 둡니다. by는 15일을 포함한 기한입니다.']
    ],
    question:'지도교수가 확인할 구체적인 부분과 판단 기준을 함께 밝힌 문장은 무엇입니까?', answer:1,
    note:'연구 방법을 선택한 이유가 분명한지 검토해 달라고 요청하고, 7월 18일을 희망 기한으로 제시하십시오.',
    sample:'Could you comment on whether I have justified my choice of method? I would be grateful for any feedback by 18 July.',
    next:['edit/move','일정 변경 문장 고쳐 쓰기']
  },
  {
    id:'reign', course:'bbc', title:'부고에서 동격과 기간 읽기', source:'BBC News · 8 September 2022',
    url:'https://www.bbc.com/news/uk-61585886', headline:'Queen Elizabeth II has died',
    lead:'영국의 군주가 서거했다는 소식에 현재완료를 썼습니다. 아래에서 처음 소식을 전하는 시제와 과거의 재위 기간을 설명하는 시제를 비교합니다.',
    lines:[
      ['Buckingham Palace has announced the death of Queen Elizabeth II.', '버킹엄궁이 엘리자베스 2세 여왕의 서거를 발표했습니다.', '발표 주체를 주어로 제시합니다. has announced는 발표가 현재 갖는 의미에 주목합니다.'],
      ['The Queen, Britain’s longest-reigning monarch, was 96.', '영국 역사상 가장 오래 재위한 군주인 여왕은 향년 96세였습니다.', '쉼표 사이의 명사구는 주어와 같은 인물을 가리킵니다. 이 부분을 빼면 나이를 알리는 문장만 남습니다.'],
      ['Her reign began in 1952 and lasted for more than seven decades.', '여왕의 재위는 1952년에 시작해 70년 넘게 이어졌습니다.', '구체적인 과거 시점에는 in을, 지속 기간에는 for를 썼습니다. 두 동사 모두 과거형입니다.']
    ],
    question:'두 개의 쉼표 사이에 주어를 설명하는 명사구를 삽입한 문장은 무엇입니까?', answer:1,
    note:'향년과 재위 기간을 구별해 동격 표현이 들어간 문장 하나로 요약하십시오.',
    sample:'Elizabeth II, Britain’s monarch for over 70 years, died aged 96.'
  },
  {
    id:'vote', course:'bbc', title:'국민투표 기사에서 수치와 해석 구분하기', source:'BBC News · 24 June 2016',
    url:'https://www.bbc.com/news/world-europe-36615879', headline:'Brexit: UK votes to leave EU in historic referendum',
    lead:'제목의 votes는 이미 끝난 사건을 현재형으로 전달합니다. to leave가 가리키는 결정과 실제 탈퇴 시점을 구분해 읽습니다.',
    lines:[
      ['Voters in the UK backed leaving the European Union in a referendum.', '영국 유권자들이 국민투표에서 유럽연합 탈퇴를 지지했습니다.', 'backed 뒤의 동명사 leaving은 투표로 지지한 내용을 나타냅니다. 이 문장만으로 실제 탈퇴 날짜를 알 수는 없습니다.'],
      ['Leave won 51.9% of valid votes, while Remain secured 48.1%.', '유효표 가운데 탈퇴가 51.9%, 잔류가 48.1%를 얻었습니다.', 'while로 대조한 두 비율의 기준은 모두 유효표입니다. 전체 유권자 수와 구별합니다.'],
      ['The national result, however, could mask differences between regions.', '그러나 전국 집계 결과만 보면 지역별 차이가 가려질 수 있습니다.', 'however로 관점을 전환한 뒤 could로 해석의 강도를 낮춥니다.']
    ],
    question:'확정된 결과에서 한 걸음 더 나아가 해석할 때 주의할 점을 제시하는 문장은 무엇입니까?', answer:2,
    note:'두 비율의 차이를 퍼센트포인트로 나타내고 전국 집계의 한계를 덧붙이십시오.',
    sample:'Leave led by 3.8 percentage points, but the national figures could conceal regional differences.'
  },
  {
    id:'pride', course:'read', title:'오만과 편견', original:'Pride and Prejudice', source:'Jane Austen · 1813 · Chapter I',
    url:'https://www.gutenberg.org/ebooks/1342', motif:'보편적인 진실이라고 말하는 사람은 누구입니까?',
    lines:[
      ['It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.', '재산이 넉넉한 독신 남성이라면 틀림없이 아내를 원할 것이라는 게 세상 누구나 인정하는 진리입니다.', 'It이 먼저 나오고 that절이 ‘진리’의 내용을 밝힙니다. universally와 must를 함께 쓰면서 확신을 과장합니다.'],
      ['However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered the rightful property of some one or other of their daughters.', '그런 남자가 처음 동네에 이사 오면 그가 어떤 마음이고 무슨 생각을 하는지 이웃들은 거의 알지 못합니다. 그래도 이 진리를 어찌나 굳게 믿는지, 저마다 그를 자기 딸 중 하나의 당연한 몫으로 여깁니다.', 'However little known은 양보를 나타냅니다. 정작 당사자의 뜻은 모르면서 이웃들이 그를 딸들의 소유물처럼 여긴다는 대목에서 첫 문장의 반어가 드러납니다.']
    ],
    question:'당사자가 무엇을 원하는지 이웃들이 모를 수도 있음을 인정하는 문장은 무엇입니까?', answer:1,
    note:'universally라는 단어가 왜 우스운지 이웃들의 관점과 연결해 영어로 설명하십시오.',
    sample:'“Universally” sounds ironic because the families have decided what the stranger wants before they know him.'
  },
  {
    id:'alice', course:'read', title:'이상한 나라의 앨리스', original:'Alice’s Adventures in Wonderland', source:'Lewis Carroll · 1865 · Chapter I',
    url:'https://www.gutenberg.org/ebooks/11', motif:'그림이 없는 책은 누구에게 지루합니까?',
    lines:[
      ['Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do:', '앨리스는 강둑에서 언니 곁에 앉아 아무 할 일 없이 있는 게 슬슬 지겨워지기 시작했습니다.', 'get tired of 뒤로 sitting과 having이 나란히 이어집니다. 콜론 다음에는 이 무료함을 보여 주는 행동이 나옵니다.'],
      ['once or twice she had peeped into the book her sister was reading, but it had no pictures or conversations in it,', '앨리스는 언니가 읽는 책을 한두 번 슬쩍 들여다봤지만, 그 안에는 그림도 대화도 없었습니다.', 'had peeped는 앞서 한 행동을 나타냅니다. the book 뒤에는 목적격 관계대명사가 생략됐습니다.'],
      ['“and what is the use of a book,” thought Alice “without pictures or conversations?”', '앨리스는 그림이나 대화가 없는 책이 무슨 소용이냐고 생각했습니다.', 'thought Alice가 질문 한가운데 끼어듭니다. 이 질문은 앨리스의 속마음이므로 언니도 같은 생각이라고 단정하기는 어렵습니다.']
    ],
    question:'서술자가 앨리스의 생각을 질문의 형태로 직접 들려주는 부분은 어디입니까?', answer:2,
    note:'앨리스와 언니가 책을 다르게 볼 가능성을 한 문장으로 쓰십시오.',
    sample:'Alice wants pictures and dialogue, whereas her sister might enjoy the words alone.'
  },
  {
    id:'holmes', course:'read', title:'셜록 홈스의 모험', original:'The Adventures of Sherlock Holmes', source:'Arthur Conan Doyle · 1892 · A Scandal in Bohemia',
    url:'https://www.gutenberg.org/ebooks/1661', motif:'익숙한 것을 얼마나 자세히 관찰합니까?',
    lines:[
      ['“You see, but you do not observe. The distinction is clear. For example, you have frequently seen the steps which lead up from the hall to this room.”', '“자네는 보기는 하지만 관찰하지는 않네. 그 차이는 분명해. 예컨대 자네는 현관에서 이 방으로 올라오는 계단을 자주 봤지.”', 'but을 경계로 see와 observe가 대조됩니다. which절은 어느 계단을 말하는지 구체적으로 밝힙니다.'],
      ['“Frequently.” “How often?” “Well, some hundreds of times.”', '“자주 봤지.” “얼마나 자주?” “글쎄, 수백 번은 됐을걸.”', '왓슨과 홈스가 한마디씩 주고받습니다. some은 정확한 횟수를 밝히지 않고 대략적인 양을 나타냅니다.'],
      ['“Then how many are there?” “How many? I don’t know.”', '“그렇다면 계단은 몇 개지?” “몇 개냐고? 모르겠는데.”', 'how often에서 how many로 바꿔 묻습니다. 홈스가 관찰의 기준으로 무엇을 삼는지 짐작할 수 있습니다.'],
      ['“Quite so! You have not observed. And yet you have seen. That is just my point. Now, I know that there are seventeen steps, because I have both seen and observed.”', '“바로 그거야! 자네는 보긴 했어도 관찰하지는 않았어. 그게 바로 내 말일세. 나는 보기도 하고 관찰도 했으니 계단이 열일곱 개라는 걸 알고 있지.”', 'And yet은 예상과 다른 사실을 강조합니다. both A and B는 두 행동을 나란히 놓고 홈스가 왓슨과 어떻게 다른지 보여 줍니다.']
    ],
    question:'왓슨이 계단 수를 모른다고 직접 인정하는 대목은 어디입니까?', answer:2,
    note:'계단 수를 모른다는 사실만으로 왓슨의 관찰력을 판단할 수 있는지 영어로 논하십시오.',
    sample:'Watson may have noticed the worn carpet without ever counting the steps.'
  }
];
