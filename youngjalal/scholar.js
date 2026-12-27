'use strict';

// 표제어 | 핵심 뜻 | 형태와 관련어 | 문맥에서의 구별 | 영국 영어 예문 | 해석
const challengeWords=[];
function addField(group,rows) {
  rows.trim().split('\n').forEach(row=>{
    const [en,ko,family,tip,example,translation]=row.split('|');
    const start=example.toLowerCase().indexOf(en);
    const answer=example.slice(start,start+en.length);
    challengeWords.push({id:en,en,ko,group,level:'master',family,tip,example,translation,
      answer,before:example.slice(0,start),after:example.slice(start+en.length)});
  });
}

addField('논증과 인식',`
defeasible|반증이나 예외로 효력을 잃을 수 있는|defeas-에 가능성을 나타내는 -ible이 붙습니다. 명사형은 defeasibility입니다.|defeasible presumption은 반대 증거가 나오기 전까지 유효한 추정입니다. 처음부터 근거가 빈약하다는 뜻과 구별합니다.|The presumption of consent is defeasible if the patient has previously refused treatment.|환자가 이전에 치료를 거부했다면 동의한 것으로 보는 추정은 뒤집힐 수 있습니다.
incommensurable|공통의 척도로 비교할 수 없는|in-은 부정, commensur-는 공통 척도, -able은 가능성을 나타냅니다. 명사형은 incommensurability입니다.|incompatible은 양립 여부를, incommensurable은 같은 기준으로 가치를 잴 수 있는지를 다룹니다.|The committee treated dignity and financial gain as incommensurable values.|위원회는 존엄과 금전적 이익을 하나의 척도로 비교할 수 없는 가치로 봤습니다.
underdetermination|증거만으로 이론을 하나로 확정할 수 없는 상태|under-는 부족함을 나타냅니다. determine에서 determination으로 파생됩니다.|증거가 여러 경쟁 이론에 똑같이 들어맞을 때 씁니다. 관측값 자체가 부정확하다는 뜻과 구별합니다.|Two rival theories fit every observation, illustrating the problem of underdetermination.|두 경쟁 이론이 모든 관측 결과에 부합해 증거만으로는 어느 이론이 맞는지 결정하기 어려웠습니다.
apodictic|필연적으로 참이라고 단정하는|그리스어에서 증명을 뜻하는 apodeixis와 관련됩니다. 부사형은 apodictically입니다.|철학에서 apodictic certainty는 다른 가능성을 배제하는 필연적 확실성을 가리킵니다.|The philosopher distinguishes apodictic certainty from a high degree of probability.|그 철학자는 필연적 확실성과 높은 개연성을 구별합니다.
epiphenomenal|다른 과정에 딸려 생기며 독자적인 인과적 역할이 없는|epi-는 덧붙음을 나타냅니다. epiphenomenon은 부수 현상이며 복수형은 epiphenomena입니다.|단순히 중요도가 낮다는 말보다 인과관계에 관해 강한 주장을 담습니다.|On this account, conscious intention is epiphenomenal and plays no part in initiating movement.|이 설명에 따르면 의식적인 의도는 부수 현상으로, 움직임을 시작하는 데 관여하지 않습니다.
supererogatory|의무로 요구되는 범위를 넘어서는|super-는 초과를 뜻합니다. 명사 supererogation은 의무 이상의 선행을 가리킵니다.|윤리학에서 칭찬할 만하지만 하지 않았다고 비난하기는 어려운 행동을 다룹니다.|The essay asks whether donating a kidney to a stranger is morally obligatory or supererogatory.|이 글은 낯선 사람에게 신장을 기증하는 것이 도덕적 의무인지, 의무 이상의 선행인지 묻습니다.
reification|추상적 개념을 독립된 실체로 취급하는 일|reify는 실체화하다, -ification은 그 과정을 나타냅니다. 여기서 re-를 ‘다시’로 풀지 않습니다.|추상적 분류를 실제로 존재하는 자연적 경계처럼 다룬다는 비판에 씁니다.|Treating a test score as intelligence itself invites the reification of a statistical construct.|시험 점수를 지능 그 자체로 보면 통계적 구성 개념을 실체로 여길 위험이 있습니다.
equivocation|말의 뜻을 바꾸거나 모호하게 해 논점을 흐리는 일|equivocate에서 끝의 e를 빼고 -ion을 붙입니다. 형용사 equivocal은 여러 해석이 가능하다는 뜻입니다.|논리학에서는 같은 단어를 논증 도중 다른 뜻으로 쓰는 오류를 가리킵니다. 일상에서는 얼버무리기를 뜻하기도 합니다.|The argument turns on an equivocation between two senses of the word natural.|그 논증은 natural이라는 단어의 두 가지 뜻을 뒤섞는 데 기대고 있습니다.
tautological|같은 내용을 되풀이해 설명이 되지 않는|tautology에 형용사형 -ical이 결합한 형태입니다. tauto-는 같음을 나타냅니다.|논리학에서는 언제나 참인 식을 뜻합니다. 설명을 비판할 때는 결론을 말만 바꿔 되풀이했다는 의미입니다.|Defining success as whatever successful people achieve makes the claim tautological.|성공한 사람이 이루는 것은 무엇이든 성공이라고 정의하면 그 주장은 동어반복이 됩니다.
incontrovertible|반박의 여지가 없는|in-은 부정, controvert는 반박하다, -ible은 가능성을 나타냅니다.|incontrovertible proof는 compelling evidence보다 훨씬 강한 확신을 나타냅니다.|The signature is incontrovertible proof that she saw the letter, but says nothing about her motives.|서명은 그가 편지를 봤다는 명백한 증거이지만 동기는 전혀 알려 주지 않습니다.
specious|그럴듯하지만 이치에 맞지 않는|형용사 specious에 -ness를 붙이면 겉으로만 그럴듯한 성질을 뜻하는 speciousness가 됩니다.|plausible과 달리 specious argument라고 부르면 화자는 그 주장의 타당성을 이미 부정합니다.|The apparently neat distinction between public and private speech proved specious.|공적 발언과 사적 발언의 구분은 겉으로는 명쾌했지만 따져 보니 허점이 있었습니다.
tendentious|특정 결론으로 유도하는 편향된|tendency와 어원을 공유합니다. 부사형 tendentiously는 편향된 방식으로라는 뜻입니다.|tendentious account는 특정 입장에 유리하도록 사실을 골라 설명했다는 비판입니다.|The reviewer called the biography tendentious because it omitted every dissenting voice.|서평자는 그 전기가 반대 의견을 모조리 빠뜨렸다는 점에서 편향됐다고 평했습니다.
cogent|논리와 근거가 탄탄해 설득력 있는|명사 cogency는 논증의 설득력입니다. 부사형은 cogently입니다.|a cogent argument는 논리적 힘을 강조합니다. 웅변의 유창함을 강조할 때는 eloquent를 씁니다.|She makes a cogent case for treating silence as a form of political participation.|그는 침묵을 정치 참여의 한 형태로 봐야 한다는 설득력 있는 논거를 제시합니다.
vitiate|타당성이나 효력을 훼손하다|동사 vitiate에서 명사 vitiation이 파생됩니다. 형용사처럼 쓰는 과거분사는 vitiated입니다.|vitiate consent는 강압이나 기만 때문에 동의의 효력이 손상된다는 뜻입니다.|A serious conflict of interest could vitiate the panel’s decision.|중대한 이해 충돌이 있으면 위원회 결정의 효력이 훼손될 수 있습니다.
adduce|논거로 내세우다|ad-는 어떤 쪽으로, duc-는 이끌다는 뜻입니다. deduce는 결론을 이끌어 낸다는 뜻입니다.|adduce evidence in support of a claim처럼 주장을 뒷받침하기 위해 증거를 제시할 때 씁니다.|The authors adduce three letters in support of their interpretation.|저자들은 자신들의 해석을 뒷받침하는 근거로 편지 세 통을 제시합니다.
gainsay|사실이나 주장을 부정하다|옛 영어의 반대를 뜻하는 gain-과 say가 결합했습니다. 과거형은 gainsaid입니다.|격식 있는 글에서 few would gainsay처럼 부정이나 준부정 표현과 흔히 결합합니다.|Few would gainsay the importance of public trust in the courts.|법원에 대한 대중의 신뢰가 중요하다는 사실을 부인할 사람은 거의 없습니다.
conflate|구별해야 할 것들을 하나로 뭉뚱그리다|con-은 함께라는 뜻입니다. 명사 conflation은 서로 다른 개념의 혼동을 뜻합니다.|conflate A with B는 두 개념을 잘못 동일시했다는 비판에 적합합니다.|It is easy to conflate a lack of recorded complaints with genuine satisfaction.|기록된 불만이 없다는 사실을 실제 만족과 동일시하기 쉽습니다.
untenable|논리적으로 옹호하기 어려운|un-은 부정, ten-은 유지하다, -able은 가능성을 나타냅니다. 반대말은 tenable입니다.|an untenable position은 논증에서 방어가 어려운 입장, 현실에서는 유지가 어려운 처지를 뜻합니다.|The discovery of an earlier manuscript made the proposed chronology untenable.|더 오래된 필사본이 발견되면서 기존에 제시한 연대기를 옹호하기 어려워졌습니다.
parsimonious|최소한의 가정으로 현상을 설명하는|명사 parsimony는 절약 또는 간결성입니다. 형용사형은 parsimonious입니다.|모형을 평가할 때는 간결하다는 장점이지만 사람을 두고 쓰면 인색하다는 비판이 될 수 있습니다.|A single mechanism offers a more parsimonious explanation of both findings.|하나의 작동 원리로 두 결과를 모두 설명하면 더 적은 가정으로도 충분합니다.
corollary|앞선 명제에서 따라 나오는 귀결|corollary는 명사로 쓰이며 a corollary of와 as a corollary가 자주 쓰입니다.|논증에서는 논리적 귀결을 뜻합니다. 두 현상이 함께 나타난다는 correlation과 구별합니다.|A right to refuse is a necessary corollary of voluntary participation.|자발적 참여라는 원칙에는 거부할 권리가 필연적으로 따릅니다.
`);

// 표제어 | 뜻 | 예문 속 연습 부분 | 해석 | 쓰임 | 바꿔 말할 상황
function addTrack(anchor,rows) {
  rows.trim().split('\n').forEach(row=>{
    const [en,ko,line,translation,tip,cue]=row.split('|');
    const [before,answer,after]=line.split(/[\[\]]/);
    const id=en.replace(/[’']/g,'').replaceAll(' ','-');
    challengeWords.push({id,en,ko,anchor,level:'focus',example:before+answer+after,translation,tip,cue,before,answer,after});
  });
}

addTrack('hindsight',`
outcome bias|결과 편향|The board showed [outcome bias] when it praised a reckless gamble simply because it paid off.|이사회는 무모한 도박이 성공했다는 이유만으로 그 결정을 칭찬하는 결과 편향을 보였습니다.|결과를 이미 예상했다고 믿는 것은 hindsight bias입니다. 결과만으로 당시 결정의 질까지 평가하면 outcome bias입니다.|무리한 슛이 들어갔다는 이유로 좋은 판단이었다고 평가한 장면을 설명하십시오.
rosy retrospection|과거를 실제보다 좋게 기억하는 경향|My old diaries suggest that [rosy retrospection] has softened my memories of boarding school.|옛 일기를 보니 기숙학교 시절을 실제보다 좋게 기억하고 있었던 것 같습니다.|추억을 그리워하는 nostalgia와 달리, 당시의 평가보다 나중의 평가가 더 긍정적이라는 데 초점을 둡니다.|여행 당시 남긴 불평과 지금의 행복한 기억을 비교하십시오.
recall bias|회상 편향|Parents in one group kept diaries, raising concerns about [recall bias] when both groups were interviewed a year later.|한 집단의 부모들만 일기를 썼기 때문에 1년 뒤 두 집단을 면담했을 때 회상 편향이 우려됐습니다.|과거 경험을 기억해 보고하는 정확도가 집단이나 상황에 따라 체계적으로 달라질 때 씁니다.|운동 기록을 남긴 사람과 기억에 의존한 사람을 비교할 때 생길 문제를 설명하십시오.
misinformation effect|사후 오정보 효과|The [misinformation effect] became apparent when witnesses recalled broken glass mentioned only in a leading question.|목격자들이 유도 질문에만 등장한 깨진 유리를 봤다고 기억하면서 사후 오정보 효과가 드러났습니다.|사건 뒤에 접한 잘못된 정보가 그 사건에 대한 기억에 영향을 미치는 현상입니다.|친구가 잘못 전한 이야기 때문에 영화의 한 장면을 다르게 기억한 상황을 설명하십시오.
source amnesia|정보 출처를 기억하지 못하는 현상|I remembered the claim but attributed it to no particular speaker, a possible case of [source amnesia].|주장은 기억나지만 누가 한 말인지는 떠오르지 않았습니다. 정보의 출처를 잊은 경우일 수 있습니다.|내용 자체는 기억하면서도 어디에서 그 내용을 접했는지 모를 때 씁니다.|통계 수치는 기억하지만 어느 논문에서 봤는지 떠오르지 않는다고 말하십시오.
telescoping effect|사건이 일어난 시점을 실제보다 가깝거나 멀게 기억하는 현상|A [telescoping effect] may explain why respondents dated last winter’s floods to this spring.|응답자들이 지난겨울의 홍수를 올봄에 일어난 일로 기억한 것은 사건 시점을 실제보다 가깝게 기억하는 현상으로 설명할 수 있습니다.|최근 일처럼 기억하면 forward telescoping, 더 오래된 일로 기억하면 backward telescoping이라고 합니다.|2년 전 졸업식을 지난해 일처럼 기억한 경험을 설명하십시오.
peak-end rule|절정과 마지막 순간이 전체 평가에 큰 영향을 주는 경향|The [peak-end rule] may explain why one superb scene and a moving finale shaped my view of the entire play.|유난히 뛰어난 장면 하나와 감동적인 결말이 연극 전체에 대한 제 인상을 좌우한 것은 절정과 마지막 순간의 영향일 수 있습니다.|경험의 가장 강렬한 순간과 끝부분이 나중의 평가에서 큰 비중을 차지할 수 있다는 개념입니다.|호텔에서 가장 즐거웠던 순간과 퇴실 경험이 전체 평가에 어떤 영향을 줬는지 말하십시오.
choice-supportive bias|자신이 고른 쪽에 유리하게 기억하는 편향|After buying the cheaper laptop, I remembered it as faster than it was, a possible sign of [choice-supportive bias].|저렴한 노트북을 사고 나서 실제보다 속도가 빨랐다고 기억했습니다. 제 선택에 유리하게 기억이 바뀐 것일 수 있습니다.|선택한 대안의 장점은 부풀리고 포기한 대안의 장점은 축소해 기억할 때 씁니다.|대학을 고른 뒤 선택한 학교의 장학 조건을 실제보다 좋게 기억한 사례를 설명하십시오.
consistency bias|과거의 태도가 지금과 비슷했다고 기억하는 편향|Her early letters reveal a [consistency bias] in her claim that she had always opposed the scheme.|그는 줄곧 그 계획에 반대했다고 말했습니다. 하지만 초기에 쓴 편지를 보면 과거에도 지금과 같은 생각이었다고 잘못 기억한 듯합니다.|현재의 관점으로 과거의 생각을 재구성하는 경향입니다. 행동에 일관성이 있다는 칭찬과 구별합니다.|지금 좋아하는 작가를 예전부터 좋아했다고 믿다가 옛 서평을 발견한 일을 설명하십시오.
reconstructive memory|경험을 다시 구성하는 기억의 특성|The children filled gaps in the story with familiar details, illustrating [reconstructive memory].|아이들은 이야기에서 기억나지 않는 부분을 익숙한 내용으로 채웠습니다. 기억이 재구성되는 모습을 보여 줍니다.|기억을 떠올릴 때 기존 지식과 추론이 개입한다는 개념입니다. 모든 기억이 틀렸다는 뜻은 아닙니다.|어린 시절의 생일을 떠올릴 때 사진과 가족의 이야기가 어떻게 섞이는지 설명하십시오.
counterfactual thinking|실제와 다른 결과를 상상하는 사고|Wondering how life might have changed had I stayed in Leeds is a form of [counterfactual thinking].|리즈에 남았다면 인생이 어떻게 달라졌을지 떠올리는 것은 반사실적 사고의 한 예입니다.|실제로 일어난 일과 다른 가능성을 상상합니다. 후회뿐 아니라 안도감을 낳을 수도 있습니다.|다른 전공을 택했다면 지금 무엇을 하고 있을지 말하십시오.
planning fallacy|경험이 있어도 필요한 시간과 비용을 과소평가하는 경향|Despite three missed deadlines, we allowed ourselves just a week again, a textbook example of the [planning fallacy].|마감을 세 번이나 놓치고도 이번에 또 일주일만 잡았습니다. 계획 오류의 전형적인 사례입니다.|이전 과제에 실제로 얼마나 걸렸는지 무시하고 이번에는 일이 순조롭게 풀리리라 기대할 때 씁니다.|지난 논문을 쓰는 데 한 달이 걸렸는데 이번에는 일주일이면 된다고 믿는 상황을 설명하십시오.
impact bias|미래의 감정 변화를 과대평가하는 경향|I expected the rejection to ruin my whole term, but the disappointment soon faded, suggesting [impact bias].|거절당하면 학기 내내 괴로울 줄 알았지만 실망감은 금세 가셨습니다. 감정의 여파를 과대평가했던 것 같습니다.|미래 사건에 따른 감정의 강도나 지속 시간을 실제보다 크게 예측할 때 씁니다.|합격하면 1년 내내 행복할 것이라고 예상했던 경험을 말하십시오.
affective forecasting|미래의 감정 예측|Our study of [affective forecasting] compared expected happiness before a move with reported happiness afterwards.|미래의 감정 예측을 다룬 이 연구에서는 이사 전에 예상한 행복감과 이사 후에 보고한 행복감을 비교했습니다.|감정의 미래를 예측하는 과정 전체를 뜻합니다. 예측에서 흔히 나타나는 오류 중 하나가 impact bias입니다.|유학 전 예상했던 기분과 현지에서 실제로 느낀 기분을 비교하십시오.
curse of knowledge|이미 아는 사람이 초보자의 관점을 떠올리기 어려운 현상|The lecturer blamed the [curse of knowledge] for her assumption that everyone understood the notation.|강사는 모두가 그 표기법을 이해한다고 여긴 이유를 자신이 이미 아는 내용을 초보자도 안다고 착각한 탓으로 돌렸습니다.|알기 전의 상태를 상상하기 어려워 타인의 지식을 과대평가하는 경향입니다.|교사가 기본 용어의 설명을 건너뛴 이유를 설명하십시오.
illusory truth effect|반복해서 접한 말을 더 참되게 느끼는 현상|Repeated slogans seemed more credible even without fresh evidence, consistent with the [illusory truth effect].|새로운 증거가 없는데도 반복된 구호가 더 믿을 만하게 들렸습니다. 반복하면 더 사실처럼 느껴지는 현상과 맞아떨어집니다.|친숙함이 진실성 판단에 작용합니다. 단순히 호감이 커지는 mere exposure effect와 구별합니다.|근거 없는 건강 정보를 여러 번 읽고 사실이라고 믿게 된 사례를 설명하십시오.
fluency illusion|쉽게 읽히면 완전히 익혔다고 착각하는 현상|I mistook effortless rereading for mastery until a closed-book test exposed the [fluency illusion].|반복해서 읽기가 수월해지자 완전히 익힌 줄 알았지만 책을 덮고 시험을 보니 착각이었다는 걸 알았습니다.|학습 맥락에서는 처리의 수월함을 스스로 기억해 내는 능력과 혼동하는 경우를 가리킵니다.|영어 문장을 읽을 때는 알지만 직접 말하려니 떠오르지 않았던 경험을 설명하십시오.
retrieval practice|기억에서 직접 꺼내 보는 연습|Writing a summary with the book closed is a simple form of [retrieval practice].|책을 덮고 요약문을 쓰는 것은 간단한 인출 연습입니다.|힌트 없이 떠올리거나 질문에 답하면서 기억을 되살리는 활동입니다. 스스로 정답을 확인하는 과정과 함께 활용할 수 있습니다.|새 표현을 익힌 다음 날 인출 연습을 어떻게 할지 설명하십시오.
spacing effect|시간 간격을 두고 공부할 때 나타나는 기억상의 이점|The [spacing effect] may account for the advantage of four short sessions over a single long one of equal total length.|공부한 총시간이 같아도 한 번에 길게 공부하는 것보다 네 번에 나눠 짧게 공부하는 편이 유리한 이유를 간격 효과로 설명할 수 있습니다.|학습을 시간적으로 분산했을 때 나타나는 효과입니다. 기억에서 답을 꺼내는 행위 자체는 retrieval practice입니다.|하루에 몰아서 외우는 방식과 며칠에 걸쳐 복습하는 방식을 비교하십시오.
reminiscence bump|중장년기에 청소년기와 성인 초기의 일을 유독 많이 떠올리는 현상|The interviews showed a [reminiscence bump], with unusually many memories dating from the participants’ teens and twenties.|면담 참여자들은 10대와 20대의 경험을 유난히 많이 떠올렸습니다. 특정 시기의 기억이 두드러지는 회상 절정 현상입니다.|과거를 긍정적으로 기억하는지와 별개로 어느 시절의 기억이 많이 떠오르는지를 다룹니다.|가족 어른들이 자주 이야기하는 시기를 예로 들어 이 현상을 설명하십시오.
`);

addTrack('bias',`
motivated reasoning|원하는 결론에 맞춰 추론하는 경향|Our loyalty to the club may have encouraged [motivated reasoning] when we assessed the referee’s decision.|구단에 대한 애정이 심판 판정을 평가할 때 우리에게 유리한 쪽으로 추론하게 했을 수 있습니다.|confirmation bias는 기존 믿음과 정보의 관계에, motivated reasoning은 판단을 이끄는 욕구나 동기에 초점을 둡니다.|응원하는 팀에 따라 같은 판정이 달리 보이는 이유를 설명하십시오.
belief perseverance|근거가 무너진 뒤에도 믿음을 고수하는 현상|The allegation was withdrawn, yet suspicion lingered, a possible instance of [belief perseverance].|의혹 제기는 철회됐지만 의심은 남았습니다. 근거가 사라져도 믿음이 지속되는 사례일 수 있습니다.|믿음의 근거가 틀렸다고 밝혀진 뒤에도 그 믿음이 유지된다는 점이 핵심입니다.|정정 기사를 읽고도 첫 보도를 계속 믿는 상황을 설명하십시오.
selective exposure|자기 입장과 맞는 정보에 주로 노출되도록 선택하는 경향|Subscribing only to commentators who share my views is a form of [selective exposure].|제 생각과 같은 논평가만 구독하는 것은 선택적 노출의 한 형태입니다.|정보를 접하기 전 무엇을 골라 보는지에 주목합니다. 접한 정보를 어떻게 해석하는지와 구별합니다.|뉴스 구독 목록을 예로 들어 자신의 정보 선택 습관을 말하십시오.
cherry-picking|유리한 자료만 골라 쓰기|Reporting the two favourable trials and ignoring the other eight amounts to [cherry-picking].|유리한 시험 두 건만 보고하고 나머지 여덟 건을 무시하는 것은 입맛에 맞는 자료만 골라 쓰는 셈입니다.|자료를 선택적으로 제시하는 행위를 비판합니다. 동사로는 cherry-pick evidence라고 합니다.|좋은 후기 세 개만 광고에 내건 호텔을 비판하십시오.
survivorship bias|생존자 편향|Interviewing only firms still in business introduces [survivorship bias] into the study of start-ups.|영업 중인 기업만 면담하면 창업 연구에 생존자 편향이 생깁니다.|탈락하거나 사라진 사례가 분석에서 빠져 결론이 한쪽으로 기우는 현상입니다.|합격생의 공부법만 조사할 때 놓치는 점을 말하십시오.
availability heuristic|쉽게 떠오르는 사례로 빈도나 확률을 판단하는 방식|The [availability heuristic] may lead us to overestimate risks that feature heavily in the news.|우리는 쉽게 떠오르는 사례를 기준으로 판단하다가 뉴스에 자주 나오는 위험을 과대평가할 수 있습니다.|heuristic은 판단을 간소화하는 방법입니다. 언제나 잘못된 결론으로 이어지는 것은 아닙니다.|여행 직전에 사고 뉴스를 보고 위험을 크게 느끼는 이유를 설명하십시오.
base rate neglect|기저율 무시|Focusing on a vivid description while ignoring how rare the occupation is illustrates [base rate neglect].|생생한 인물 묘사에만 집중하고 그 직업이 얼마나 드문지 무시하는 것은 기저율 무시의 한 예입니다.|개별 단서에 치우쳐 집단 전체에서 해당 사건이 얼마나 흔한지 충분히 고려하지 않을 때 씁니다.|지원자 한 명의 인상적인 이력만 보고 전체 합격률을 무시한 판단을 설명하십시오.
framing effect|제시 방식에 따라 판단이 달라지는 현상|The [framing effect] emerged when shoppers preferred yoghurt labelled ninety per cent fat-free to identical yoghurt labelled ten per cent fat.|소비자들은 같은 요구르트라도 지방이 10%라고 쓴 제품보다 지방을 제외한 성분이 90%라고 쓴 제품을 더 선호했습니다. 정보를 제시하는 방식이 선택에 영향을 준 사례입니다.|같은 정보나 선택지를 어떤 관점에서 표현하느냐에 따라 반응이 달라지는 현상입니다.|성공률 90%와 실패율 10%가 다르게 들리는 이유를 설명하십시오.
sunk cost fallacy|매몰 비용의 오류|Staying through a dreadful film solely because I had paid for the ticket was an example of the [sunk cost fallacy].|이미 표를 샀다는 이유만으로 형편없는 영화를 끝까지 본 것은 매몰 비용의 오류에 해당합니다.|되돌릴 수 없는 과거 투자가 앞으로의 결정을 좌우할 때 씁니다.|이미 낸 수강료 때문에 맞지 않는 강좌를 계속 듣는 상황을 설명하십시오.
status quo bias|현상 유지 편향|The committee’s preference for the existing rules may reflect [status quo bias].|위원회가 현행 규정을 선호하는 데에는 현상 유지 편향이 작용했을 수 있습니다.|변경에 실제로 드는 비용과 구분해, 지금 상태라는 이유 자체로 더 선호할 때 씁니다.|더 나은 요금제가 있는데도 기존 요금제를 유지하는 이유를 말하십시오.
halo effect|후광 효과|A confident delivery may have created a [halo effect], making the evidence seem stronger than it was.|자신감 있는 발표 태도가 후광 효과를 일으켜 근거까지 실제보다 탄탄해 보였을 수 있습니다.|한 가지 두드러진 특성이 다른 특성에 대한 평가까지 물들이는 현상입니다.|발음이 좋은 발표자의 논리까지 높이 평가한 사례를 말하십시오.
fundamental attribution error|타인의 행동을 상황보다 성향 탓으로 돌리는 오류|Calling the late student lazy without considering the rail strike risks the [fundamental attribution error].|철도 파업을 고려하지 않고 지각한 학생을 게으르다고 하면 기본적 귀인 오류를 범할 수 있습니다.|타인의 행동을 설명할 때 상황적 제약을 과소평가하는 경향입니다.|무뚝뚝한 점원에게 무슨 사정이 있었을지 생각해 설명하십시오.
self-serving bias|자기에게 유리하게 원인을 해석하는 경향|Taking credit for every win and blaming the weather for every defeat suggests [self-serving bias].|이기면 매번 자기 공으로 돌리고 지면 늘 날씨 탓을 하는 데서 자기에게 유리하게 원인을 해석하는 경향이 엿보입니다.|성공은 내 능력에, 실패는 외부 사정에 돌리는 식의 설명을 가리킵니다.|성적이 좋을 때와 나쁠 때 시험 결과를 다르게 설명한 사례를 말하십시오.
false consensus effect|자신의 의견에 동의하는 사람의 비율을 과대평가하는 현상|I assumed most colleagues shared my dislike of open-plan offices, an example of the [false consensus effect].|저는 동료 대부분이 저처럼 개방형 사무실을 싫어한다고 생각했습니다. 허위 합의 효과의 한 예입니다.|자신의 생각이나 행동이 얼마나 보편적인지 실제보다 크게 추정할 때 씁니다.|친구들이 모두 자신과 같은 후보를 지지할 것으로 짐작한 상황을 설명하십시오.
pluralistic ignorance|다들 속으로는 반대하면서 남들은 찬성한다고 믿는 현상|Each student privately disliked the rule but assumed the others approved, a case of [pluralistic ignorance].|학생들은 저마다 그 규칙을 싫어하면서도 자신을 뺀 나머지는 찬성한다고 생각했습니다. 다원적 무지의 사례입니다.|집단 구성원들이 다른 사람들의 실제 태도를 함께 잘못 짐작하는 현상입니다.|다들 설명을 이해하지 못했는데 아무도 질문하지 않는 교실을 묘사하십시오.
negativity bias|부정적인 정보에 더 큰 비중을 두는 경향|One critical remark outweighed ten compliments in my mind, possibly because of [negativity bias].|칭찬 열 마디보다 비판 한마디가 더 크게 남은 데에는 부정성 편향이 작용했을 수 있습니다.|비슷한 강도의 긍정적 정보보다 부정적 정보에 더 큰 영향을 받는 경향입니다.|수업 평가에서 나쁜 의견만 오래 기억한 경험을 말하십시오.
illusory correlation|실제로 없거나 약한 관계를 강하게 지각하는 현상|The supposed link between my lucky scarf and the team’s victories was an [illusory correlation].|행운의 목도리와 팀의 승리가 관련 있다고 생각했지만 실제로는 착각이었습니다.|두 사건이 함께 일어나는 정도를 실제보다 크게 보는 현상입니다. 인과관계의 방향과는 별개의 문제입니다.|비가 오는 날에만 버스를 놓친다는 믿음을 검토하십시오.
mere exposure effect|반복해서 접할수록 호감이 커지는 현상|The [mere exposure effect] may explain why the tune grew on me after several plays.|그 곡을 여러 번 듣고 점점 좋아하게 된 이유를 단순 노출 효과로 설명할 수 있습니다.|좋아하게 되는 현상과 사실이라고 믿게 되는 illusory truth effect를 구별합니다.|처음에는 낯설었던 로고에 차츰 호감이 생긴 일을 말하십시오.
omission bias|같은 피해라도 가만히 있어서 생긴 피해를 덜 부정적으로 보는 편향|Judging harmful inaction more leniently than an equally harmful intervention can reflect [omission bias].|아무것도 하지 않아 생긴 피해를 직접 행동해서 생긴 같은 정도의 피해보다 관대하게 평가한다면 부작위 편향이 작용했을 수 있습니다.|행동과 부작위가 비슷한 결과를 낳았을 때 책임을 다르게 평가하는 경향입니다.|실수로 파일을 지운 경우와 백업을 하지 않아 잃은 경우를 비교하십시오.
overconfidence effect|자신의 판단이 맞을 가능성을 과대평가하는 현상|The gap between the forecasters’ confidence and their accuracy suggested an [overconfidence effect].|예측자들의 확신과 실제 정확도의 차이는 과신 효과를 시사했습니다.|확신의 정도가 실제 정확도보다 높다는 점에 주목합니다. 단순히 자신감이 있다는 뜻과 구별합니다.|정답률보다 자신의 예상 점수가 훨씬 높았던 상황을 설명하십시오.
`);

addTrack('torn',`
be in two minds about|할지 말지 마음이 갈리다|I [am in two minds about] taking a year out before my master’s.|석사 과정 전에 1년을 쉴지 말지 고민 중이에요.|영국에서 흔히 쓰는 말입니다. about 뒤에 명사나 동명사를 붙여 한 가지 선택을 두고 망설일 때 씁니다.|주말에 독서 모임에 갈지 망설이는 이유를 말하십시오.
have qualms about|꺼림칙하거나 양심에 걸리다|I [have qualms about] using a private letter in my article.|개인 편지를 제 글에 쓰려니 좀 마음에 걸려요.|도덕적 우려나 거리낌이 있을 때 씁니다. no qualms about은 전혀 거리낌이 없다는 뜻입니다.|친구의 실수를 발표 사례로 써도 될지 걱정되는 마음을 표현하십시오.
sit uneasily with|신념이나 원칙과 잘 맞지 않아 불편하게 느껴지다|These restrictions [sit uneasily with] our commitment to open debate.|이런 제한은 자유로운 토론을 지향하는 우리 원칙과 잘 맞지 않아요.|주어로 규정이나 행동을 두고 with 뒤에 충돌하는 가치나 사람을 놓습니다.|학교가 창의성을 강조하면서 정답만 요구하는 상황을 지적하십시오.
be loath to|무언가를 하기가 몹시 내키지 않다|I [am loath to] leave a team that has backed me all year.|일 년 내내 저를 밀어 준 팀을 떠나기가 영 내키지 않아요.|loath는 형용사로 뒤에 to부정사가 옵니다. 동사 loathe는 몹시 싫어한다는 뜻입니다.|오랜 기간 준비한 계획을 접기가 내키지 않는다고 말하십시오.
baulk at|부담이나 거부감을 느껴 주저하다|Even keen collectors might [baulk at] paying that much for a first edition.|아무리 열성적인 수집가라도 초판에 그만한 돈을 쓰기는 망설여질 거예요.|영국식 철자 baulk를 썼습니다. at 뒤에 비용이나 받아들이기 어려운 조건을 둡니다.|월세 외에 보증금을 더 내야 한다는 말에 망설이는 상황을 연기하십시오.
be caught between a rock and a hard place|어느 쪽을 택해도 곤란하다|I [was caught between a rock and a hard place] when both departments demanded an answer by noon.|두 부서 모두 정오까지 답을 달라고 해서 이러지도 저러지도 못했어요.|둘 다 끌릴 수 있는 feel torn between과 달리, 여기서는 어느 쪽도 좋은 선택이 아닙니다.|친구와의 약속을 어기거나 중요한 회의에 빠져야 하는 상황을 말하십시오.
be in a quandary|어떻게 해야 할지 몰라 난처하다|We [were in a quandary] over whether to tell her before the exam.|시험 전에 그 얘기를 해 줘야 할지 몰라 난감했어요.|over whether to와 함께 쓰면 판단하기 어려운 행동을 구체적으로 밝힐 수 있습니다.|발표 직전에 발견한 오류를 바로 알릴지 고민하는 상황을 묘사하십시오.
agonise over|결정을 두고 오래 애태우다|I [agonised over] the wording of that email for most of the evening.|저녁 내내 그 이메일 문구를 놓고 끙끙댔어요.|영국식 철자 agonise를 씁니다. weigh up보다 감정적으로 힘든 고민을 강조합니다.|학교 두 곳 중 하나를 고르느라 오래 고민한 일을 말하십시오.
weigh up|장단점을 저울질하다|We need to [weigh up] the benefits of moving against the cost of a longer commute.|이사해서 얻는 이점과 출퇴근 시간이 길어지는 부담을 비교해 봐야 해요.|weigh up A against B로 비교 대상을 명확히 제시합니다.|연봉 인상과 여가 시간 감소를 비교하십시오.
err on the side of caution|확실하지 않을 때 안전한 쪽을 택하다|We decided to [err on the side of caution] and book an earlier train.|혹시 모르니 좀 더 이른 기차를 예약하기로 했어요.|이 표현에서 err는 실수를 인정하기보다 신중한 판단 쪽으로 기운다는 뜻입니다.|마감일보다 이틀 일찍 과제를 내기로 한 이유를 말하십시오.
hedge my bets|위험을 분산하려고 여러 가능성을 열어 두다|I decided to [hedge my bets] by applying for both fellowships.|혹시 모르니 두 연구 장학금에 모두 지원하기로 했어요.|실패에 대비해 대안을 마련할 때 씁니다. 주어에 따라 my를 your나 our 등으로 바꿉니다.|면접 결과를 기다리며 다른 회사에도 지원한 일을 말하십시오.
keep my options open|나중에 고를 수 있도록 선택지를 남겨 두다|I want to [keep my options open] until the funding decision comes through.|지원금 결과가 나올 때까지는 가능성을 열어 두고 싶어요.|여러 선택지 중 하나로 확정하지 않겠다는 뜻입니다. 위험을 줄이겠다는 의도는 없어도 됩니다.|전공을 정하기 전에 다양한 수업을 듣고 싶은 이유를 말하십시오.
take the plunge|망설이다가 과감히 결단하다|After months of hesitation, I finally decided to [take the plunge] and go freelance.|몇 달을 망설이다가 마침내 큰맘 먹고 프리랜서로 일하기로 했어요.|준비나 망설임이 길었던 큰 결정에 자연스럽습니다. 뒤에 and와 동사를 붙여 행동을 설명합니다.|영국 대학원에 지원하기로 결심한 장면을 연기하십시오.
have cold feet|큰일을 앞두고 갑자기 겁이 나다|I [had cold feet] the night before we were due to sign the lease.|임대차 계약서에 서명하기로 한 전날 밤 갑자기 겁이 났어요.|마음이 바뀌기 시작하는 순간에는 get cold feet도 자주 씁니다.|해외 이주를 앞두고 갑자기 자신이 없어진 마음을 말하십시오.
go back and forth|두 생각 사이를 오가며 결정을 못 내리다|I [went back and forth] for days over whether to accept the offer.|제안을 받아들일지 며칠 동안 마음이 오락가락했어요.|over whether to로 고민의 내용을 덧붙입니다. 대화 맥락에서는 의견을 여러 차례 주고받는다는 뜻도 있습니다.|두 논문 주제를 놓고 계속 마음이 바뀌는 상황을 말하십시오.
be swayed by|다른 사람이나 정보에 마음이 기울다|I [was swayed by] a colleague’s account of the working conditions.|동료에게 근무 여건 이야기를 듣고 마음이 기울었어요.|누구의 어떤 말이 결정에 영향을 줬는지 by 뒤에 밝힙니다.|기숙사에 대한 선배의 후기가 결정에 어떤 영향을 줬는지 말하십시오.
stick to my guns|반대에도 자신의 입장을 지키다|Despite the criticism, I decided to [stick to my guns] and keep the original ending.|비판에도 제 뜻을 굽히지 않고 원래 결말을 유지하기로 했어요.|다른 사람이 반대하거나 압박하는 상황에서 쓰는 구어체입니다.|동료들이 제목을 바꾸자고 해도 원안을 고수한 이유를 말하십시오.
meet someone halfway|서로 조금씩 양보해 타협하다|If you can shorten the report, I can [meet you halfway] on the deadline.|보고서를 줄여 주시면 저도 마감일을 어느 정도 조정해 드릴게요.|meet와 halfway 사이에 양보의 상대를 넣고 on 뒤에 협상할 사안을 붙입니다.|팀원과 발표 분량을 조정하는 대화를 연기하십시오.
draw the line at|여기까지는 받아들일 수 없다고 선을 긋다|I can work late occasionally, but I [draw the line at] answering emails on holiday.|가끔 야근은 할 수 있어도 휴가 중에 이메일에 답하는 것까지는 못 해요.|허용하는 범위를 먼저 말하고 at 뒤에 명사나 동명사로 한계를 제시합니다.|여행 경비를 아끼더라도 포기할 수 없는 한 가지를 말하십시오.
reconcile myself to|달갑지 않은 현실을 받아들이다|It took me months to [reconcile myself to] the idea of starting again.|처음부터 다시 시작해야 한다는 사실을 받아들이는 데 몇 달이 걸렸어요.|여기서 to는 전치사입니다. reconcile A with B는 서로 다른 두 가지를 조화시킨다는 뜻입니다.|원하던 도시로 갈 수 없다는 사실을 받아들이는 과정을 말하십시오.
`);

addTrack('chuffed',`
be thrilled to bits|너무나 기쁘다|My gran [was thrilled to bits] when I rang to tell her the news.|소식을 전하려고 전화했더니 할머니가 정말 기뻐하셨어요.|영국 구어체에서 to bits는 기쁨을 한층 강조합니다. thrilled to bits with the result처럼 쓸 수 있습니다.|가족에게 합격 소식을 전했을 때 어떤 반응이었는지 말하십시오.
be made up|정말 기쁘고 신이 나다|I [am made up] for you, especially after all those setbacks.|그렇게 고생하다가 잘됐다니 제가 다 기뻐요.|영국 북부 등에서 들을 수 있는 구어체입니다. made up for someone은 그 사람의 좋은 일을 함께 기뻐한다는 뜻입니다.|친구가 원하던 직장에 들어갔을 때 축하해 주십시오.
be quietly pleased with|겉으로 티 내지 않지만 은근히 만족하다|I [was quietly pleased with] how well the discussion went.|토론이 꽤 잘 풀려서 내심 뿌듯했어요.|chuffed보다 감정 표현을 절제합니다. 조용한 목소리로 말했다는 뜻은 아닙니다.|예상보다 발표를 잘 마쳐 내심 뿌듯했다고 말하십시오.
be tickled pink|재미있거나 기특해서 무척 기쁘다|Dad [was tickled pink] to find his name in the acknowledgements.|아버지는 감사의 글에 본인 이름이 실린 걸 보고 무척 흐뭇해하셨어요.|다소 익살스럽고 정감 있는 구어체입니다. 뜻밖의 일에 즐거워하는 모습과 잘 어울립니다.|초등학생이 쓴 감사 편지를 받은 선생님의 반응을 묘사하십시오.
be on a high|기쁜 일의 여운으로 한껏 들떠 있다|I [was on a high] for days after my first public reading.|첫 공개 낭독회를 마치고 며칠 동안 들떠 있었어요.|on a high after나 on a high from 뒤에 기분이 고조된 계기를 붙입니다.|대회에서 좋은 성적을 거둔 뒤 며칠간 어떤 기분이었는지 말하십시오.
feel vindicated|자기 판단이 옳았음이 드러나 후련하다|I [felt vindicated] when the independent review backed my original findings.|독립적인 검토에서 제가 처음 내린 결론을 지지해 줘서 속이 후련했어요.|단순히 기쁘기보다 의심이나 비판을 받던 주장이 옳았다고 인정된 맥락에서 씁니다.|모두가 반대한 계획이 성공한 뒤의 심정을 표현하십시오.
take heart from|무언가를 보고 힘을 얻다|We can [take heart from] the progress we have made this term.|이번 학기에 이만큼 발전했다는 사실에 힘을 얻어도 좋겠어요.|좋은 조짐을 보고 용기를 얻는다는 뜻입니다. take something to heart는 말을 깊이 받아들인다는 의미입니다.|시험을 망친 친구에게 지난달보다 나아진 부분을 짚어 주십시오.
be bowled over by|예상을 뛰어넘어 크게 감동하거나 놀라다|I [was bowled over by] the kindness of people I had only just met.|막 만난 분들이 너무 친절해서 정말 감동했어요.|감탄을 자아낸 사람이나 사물을 by 뒤에 붙입니다. 감동의 크기를 강조하는 구어체입니다.|낯선 도시에서 받은 도움에 감동한 경험을 들려주십시오.
be gobsmacked|입이 떡 벌어질 만큼 놀라다|I [was gobsmacked] when the author remembered my question from last year.|작가가 작년에 제가 한 질문을 기억해서 입이 떡 벌어졌어요.|영국의 비격식 표현입니다. 좋은 일과 황당한 일에 모두 쓸 수 있어 문맥이 중요합니다.|학교 동창과 외국에서 우연히 마주친 순간을 연기하십시오.
be taken aback|뜻밖의 일로 당황하다|I [was taken aback] by how blunt the feedback was.|평가가 워낙 직설적이라 순간 당황했어요.|예상하지 못한 말이나 반응에 잠시 어쩔 줄 모르는 느낌을 나타냅니다.|면접관이 예상 밖의 사적인 질문을 했을 때의 기분을 설명하십시오.
be put out|기분이 상하거나 언짢다|She [was put out] that nobody had told her about the change of venue.|그분은 장소가 바뀌었다는 얘기를 아무도 해 주지 않아서 기분이 상했어요.|be put out by는 불편을 겪거나 서운해서 언짢은 상태입니다. put someone out은 누군가에게 폐를 끼친다는 뜻도 있습니다.|친구들이 상의도 없이 여행 날짜를 바꿔 서운하다고 말하십시오.
be miffed|조금 토라지거나 언짢다|I [was a bit miffed] when they spelt my name wrong again.|또 제 이름을 잘못 써서 좀 언짢았어요.|a bit miffed는 화가 났다는 말을 가볍게 누그러뜨리는 구어체입니다.|모임에서 혼자만 사진에 빠진 상황을 말하십시오.
feel hard done by|부당한 대우를 받아 억울하다|I [felt hard done by] when the whole group got credit for my work.|제가 한 일인데 모둠 전체의 공이 돼 버려서 억울했어요.|영국에서 흔히 쓰는 말입니다. hard done by 전체가 억울함을 나타내며 by 뒤에 대상을 넣을 필요가 없습니다.|팀에서 혼자만 추가 근무를 맡아 억울했던 일을 말하십시오.
take umbrage at|말이나 행동을 모욕으로 받아들여 발끈하다|He [took umbrage at] the suggestion that he had copied the design.|그는 디자인을 베꼈다는 암시에 발끈했어요.|be miffed보다 강하고 격식 있는 표현입니다. at 뒤에 불쾌하게 받아들인 말을 둡니다.|자기 실력을 의심하는 말을 들은 동료의 반응을 묘사하십시오.
be crestfallen|기대가 꺾여 풀이 죽다|The children [were crestfallen] when the trip was called off.|소풍이 취소되자 아이들이 풀이 죽었어요.|기대하던 일이 무산돼 겉으로도 의기소침해 보일 때 씁니다. look crestfallen도 자연스럽습니다.|발표 기회를 놓친 친구의 표정을 묘사하십시오.
be mortified|쥐구멍에라도 숨고 싶을 만큼 창피하다|I [was mortified] when I realised I had sent the message to the whole department.|학과 전체에 메시지를 보냈다는 걸 깨닫고 너무 창피했어요.|embarrassed보다 훨씬 강한 수치심을 나타냅니다. 일상에서는 과장해서 쓰기도 합니다.|수업 중에 마이크가 켜진 줄 모르고 혼잣말을 한 상황을 말하십시오.
be on tenterhooks|결과를 기다리며 초조해하다|We [were on tenterhooks] all morning waiting for the call from the estate agent.|부동산 중개인에게서 전화가 오기를 기다리며 오전 내내 마음을 졸였어요.|아직 결과를 몰라 긴장한 채 기다리는 상황입니다. waiting for와 잘 어울립니다.|장학금 결과 발표를 기다린 하루를 이야기하십시오.
be in a flap|당황해서 허둥대다|I [was in a flap] because I could not find my passport.|여권을 못 찾아서 어쩔 줄 모르고 허둥댔어요.|영국 구어체에서 긴장 때문에 부산하게 움직이는 상태를 묘사합니다. get in a flap은 그런 상태가 되는 과정입니다.|수업을 시작하기 직전에 발표 파일이 열리지 않았던 상황을 말하십시오.
feel out of sorts|평소와 달리 몸이나 기분이 개운하지 않다|I [feel out of sorts] today, though I cannot put my finger on why.|오늘은 이유를 딱 짚을 수는 없는데 몸도 마음도 영 개운하지 않아요.|통증이나 감정을 정확히 특정하기 어려울 때 씁니다. 기분이 가라앉거나 몸 상태가 좋지 않을 수 있습니다.|친구에게 오늘은 일찍 집에 가고 싶다고 이유를 설명하십시오.
be at a loose end|할 일이 없어 어쩔 줄 모르다|I [was at a loose end] after my last exam, so I wandered round town.|마지막 시험이 끝나니 딱히 할 일이 없어서 시내를 돌아다녔어요.|영국에서 주로 쓰는 표현입니다. 시간이 비어 무엇을 할지 정하지 못한 상태를 가리킵니다.|약속이 취소돼 시간이 뜬 친구에게 함께 할 일을 제안하십시오.
`);

// 같은 장면에서 초점을 바꿔 보는 네 쌍입니다. 기존 표현의 ID와 복습 이력을 그대로 씁니다.
const focusPaths=[
  {id:'hindsight',label:'기억과 예측',peer:'outcome-bias',
    cue:'팀의 역전승을 본 뒤 처음부터 이길 줄 알았다고 말하는 친구를 묘사하십시오.',
    scene:'종료 직전의 무리한 슛이 결승골이 됐습니다.',
    cases:[['I knew all along that the shot would go in.','결과를 알고 나서 처음부터 예상했다고 믿습니다.'],
           ['It went in, so shooting was the right decision.','성공했다는 사실만으로 좋은 결정이었다고 평가합니다.']]},
  {id:'bias',label:'판단과 편향',peer:'motivated-reasoning',
    cue:'자신의 가설을 지지하는 논문만 찾아 읽는 연구자의 행동을 설명하십시오.',
    scene:'응원하는 팀에 불리한 판정이 나왔습니다.',
    cases:[['I only watched replays that backed up my view.','기존 생각에 맞는 증거를 골라 봅니다.'],
           ['I wanted us to win, so I found excuses for the tackle.','바라는 결과에 맞춰 논리를 구성합니다. 두 경향이 함께 나타날 수도 있습니다.']]},
  {id:'torn',label:'선택과 망설임',peer:'be-in-two-minds-about',
    cue:'런던에서 공부하는 것과 지금의 직장에 남는 것 사이에서 갈등한다고 말하십시오.',
    scene:'런던에서 일할 기회가 생겼습니다.',
    cases:[['I feel torn between taking the job and staying near my family.','일자리와 가족 곁에 남는 일, 두 대안이 모두 마음에 걸립니다.'],
           ['I’m in two minds about taking the job.','제안을 받아들일지 말지 한 가지 결정을 두고 망설입니다.']]},
  {id:'chuffed',label:'영국식 감정 표현',peer:'be-quietly-pleased-with',
    cue:'영어로 첫 발표를 마치고 질의응답을 잘 해내서 뿌듯했다고 친구에게 말하십시오.',
    scene:'첫 학기 성적표를 받았습니다.',
    cases:[['I’m really chuffed with my marks.','무척 기쁜 마음을 친구에게 솔직하게 드러냅니다.'],
           ['I’m quietly pleased with my marks.','티를 많이 내지는 않지만 내심 흡족합니다.']]}
];
const startingWords=focusPaths.map(path=>{
  const word=vocabulary.get(path.id);
  word.anchor=path.id;
  word.cue=path.cue;
  return word;
});
for (const word of challengeWords) {
  if (word.anchor) word.group=focusPaths.find(p=>p.id===word.anchor).label;
  lexicon.push(word);
  vocabulary.set(word.id,word);
}
const focusWords=[...startingWords,...challengeWords.filter(v=>v.anchor)];
const focusPathFor=v=>focusPaths.find(path=>path.id===v.anchor);
