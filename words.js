// Ten sets of thirty everyday, academic and football words.
const sets = [
  "첫 단어",
  "동작과 묘사",
  "집과 학교",
  "도시와 여행",
  "대화와 감정",
  "독해 필수",
  "논리와 추론",
  "사회와 과학",
  "훈련과 장비",
  "경기와 전술",
];
const words =
  `apple:사과,book:책,cat:고양이,dog:개,egg:달걀,fish:물고기,girl:여자아이,hat:모자,ice:얼음,juice:주스,key:열쇠,light:빛,milk:우유,name:이름,orange:오렌지,pen:펜,question:질문,rain:비,sun:태양,tree:나무,umbrella:우산,voice:목소리,water:물,x-ray:엑스레이,yellow:노란색,zoo:동물원,one:하나,two:둘,three:셋,four:넷
go:가다,come:오다,walk:걷다,run:달리다,sit:앉다,stand:서다,eat:먹다,drink:마시다,sleep:자다,read:읽다,write:쓰다,look:보다,listen:듣다,speak:말하다,open:열다,close:닫다,like:좋아하다,have:가지다,make:만들다,know:알다,red:빨간색,blue:파란색,green:초록색,big:큰,small:작은,fast:빠른,slow:느린,new:새로운,old:오래된,under:아래에
family:가족,friend:친구,parent:부모 중 한 사람,sister:여자 형제,brother:남자 형제,house:집,room:방,kitchen:부엌,breakfast:아침 식사,lunch:점심 식사,dinner:저녁 식사,morning:아침,evening:저녁,today:오늘,yesterday:어제,tomorrow:내일,school:학교,student:학생,teacher:선생님,class:수업,homework:숙제,subject:과목,desk:책상,bag:가방,library:도서관,lesson:수업 단원,borrow:빌리다,return:돌려주다,practice:연습,remember:기억하다
ticket:표,station:역,subway:지하철,bus:버스,airport:공항,flight:항공편,passport:여권,luggage:짐,hotel:호텔,reservation:예약,check in:체크인하다,arrive:도착하다,leave:떠나다,transfer:갈아타다,street:거리,corner:모퉁이,straight:곧장,left:왼쪽,right:오른쪽,near:가까운,across from:맞은편에,entrance:입구,exit:출구,menu:차림표,order:주문하다,bill:계산서,receipt:영수증,price:가격,change:거스름돈,to go:포장해서
hello:안녕,please:부탁할 때 쓰는 말,thanks:고마워,sorry:미안한,excuse me:실례합니다,welcome:환영하다,meet:만나다,invite:초대하다,plan:계획,agree:동의하다,prefer:더 좋아하다,choose:고르다,explain:설명하다,repeat:반복하다,ask:묻다,answer:대답하다,understand:이해하다,enjoy:즐기다,hope:바라다,worry:걱정하다,happy:행복한,tired:피곤한,hungry:배고픈,thirsty:목마른,busy:바쁜,ready:준비된,nervous:긴장한,excited:신이 난,proud:자랑스러운,relieved:안도한
analyze:분석하다,approach:접근법,assume:가정하다,benefit:이점,challenge:도전,common:흔한,compare:비교하다,complex:복잡한,concept:개념,consider:고려하다,context:맥락,contrast:대조하다,define:정의하다,describe:묘사하다,determine:결정하다,develop:발전시키다,differ:다르다,effect:효과,emphasize:강조하다,essential:필수적인,example:예시,factor:요인,focus:집중하다,identify:식별하다,indicate:나타내다,individual:개인,interpret:해석하다,involve:수반하다,issue:쟁점,method:방법
claim:주장,evidence:근거,argument:논증,reason:이유,result:결과,purpose:목적,imply:암시하다,infer:추론하다,conclude:결론을 내리다,predict:예측하다,justify:정당화하다,estimate:추정하다,assess:평가하다,demonstrate:입증하다,illustrate:예로 설명하다,distinguish:구별하다,actual:실제의,apparent:겉으로 보이는,relevant:관련된,reliable:믿을 만한,valid:타당한,whereas:반면에,although:비록 ~이지만,therefore:그러므로,however:그러나,moreover:게다가,otherwise:그렇지 않으면,despite:~에도 불구하고,instead:대신에,consequently:그 결과
adapt:적응하다,affect:영향을 미치다,alternative:대안,available:이용 가능한,behavior:행동,bias:편향,community:공동체,consequence:결과로 생긴 일,consume:소비하다,culture:문화,demand:수요,diverse:다양한,economy:경제,environment:환경,evolve:진화하다,experiment:실험,generation:세대,impact:영향,increase:증가하다,maintain:유지하다,observe:관찰하다,opportunity:기회,perception:인식,perspective:관점,phenomenon:현상,principle:원리,reduce:줄이다,resource:자원,significant:중요한,sustainable:지속 가능한
pitch:축구 경기장,ball:공,goal:골대 또는 골,net:그물,cone:훈련용 콘,bib:조끼,boots:축구화,shin guards:정강이 보호대,kit:유니폼과 장비,bench:벤치,locker room:라커룸,coach:코치,referee:심판,teammate:팀 동료,opponent:상대 선수,captain:주장,goalkeeper:골키퍼,centre-back:중앙 수비수,full-back:측면 수비수,midfielder:미드필더,winger:측면 공격수,striker:최전방 공격수,substitute:교체 선수,warm up:몸을 풀다,cool down:정리 운동을 하다,stretch:스트레칭하다,pair up:짝을 짓다,sprint:전력 질주하다,jog:가볍게 달리다,drill:반복 훈련
pass:패스하다,dribble:드리블하다,shoot:슛하다,cross:크로스를 올리다,tackle:태클하다,intercept:가로채다,clear:걷어 내다,save:선방하다,header:헤더,first touch:첫 터치,space:공간,press:압박하다,cover:뒤를 받치다,mark:상대를 맡다,overlap:바깥으로 돌아 뛰다,switch:반대편으로 전환하다,possession:공 소유,transition:공수 전환,counterattack:역습,set piece:세트피스,offside:오프사이드,free kick:프리킥,throw-in:스로인,half-time:하프타임,man on:뒤에 상대가 붙었어,time:여유 있어,turn:돌아서,drop back:뒤로 내려와,step up:라인을 올려,well played:잘했어`
    .split("\n")
    .flatMap((row, g) =>
      row.split(",").map((s) => {
        let [en, ko] = s.split(":");
        return { en, ko, g, c: g < 2 ? 0 : g < 5 ? 1 : g < 8 ? 2 : 3 };
      }),
    );
words.forEach((w, i) => (w.id = i));
if (typeof module !== "undefined") module.exports = { words, sets };
