# 영잘알

[홈](https://leeandlee0713.github.io/Hyejun/youngjalal/) · [학술영어](https://leeandlee0713.github.io/Hyejun/youngjalal/#academic) · [실용영어](https://leeandlee0713.github.io/Hyejun/youngjalal/#practical) · [책 토론](https://leeandlee0713.github.io/Hyejun/youngjalal/#club) · [캐릭터 대화](https://leeandlee0713.github.io/Hyejun/youngjalal/#roleplay) · [실전 퀴즈](https://leeandlee0713.github.io/Hyejun/youngjalal/#quiz)

한국어로 배우는 영국식 영어 학습 앱입니다. 로그인이나 서버 설치 없이 정적 파일로 실행합니다.

## 학술영어

- **영국 대학원 영어**에서 초록, 세미나 발언, 지도교수에게 보내는 이메일을 읽습니다. 해석의 근거를 고른 다음 자신의 문장을 쓰고 예시와 비교합니다.
- **BBC 영문 기사**에서 기사 제목과 원문 링크를 제공합니다. 연습문과 해설은 영잘알에서 작성했습니다. 기사 일부를 직접 붙여 넣으면 브라우저에서 문장별로 출처, 가능성, 수치, 대조 표현의 후보를 찾습니다. 붙여 넣은 본문은 저장하지 않습니다.
- **영어 원서 분석**에서는 저작권 보호 기간이 만료된 고전을 읽습니다. [오만과 편견](https://www.gutenberg.org/ebooks/1342), [이상한 나라의 앨리스](https://www.gutenberg.org/ebooks/11), [셜록 홈스의 모험](https://www.gutenberg.org/ebooks/1661)에서 발췌했습니다. 원서 분석에서 쓴 메모는 책 토론에서도 볼 수 있습니다.
- 심화 학습 30개와 영문 교정 14개를 제공합니다. 문단 교정 4개는 독자에 따라 달라지는 두 예시를 비교합니다. 실전 퀴즈는 어휘와 뉘앙스를 제외한 심화 문제 24개와 회화 문제 80개를 사용합니다.

## 실용영어

| 캐릭터 | 말하는 방식 | 생활 주제 |
|---|---|---|
| ♌ 레오 · Leo | 결론을 밝히고 행동을 제안합니다. | 학교에서 모둠을 이끄는 선생님 |
| ♍ 버고 · Virgo | 사실과 수치를 확인하고 근거를 짚습니다. | 여행 중 물건 사기 |
| ♊ 제미니 · Gemini | 질문을 던지고 다른 가능성을 비교합니다. | 발표를 준비하는 학생 |
| ♓ 파이시스 · Pisces | 장면을 그리고 인물의 감정에 집중합니다. | 여행 중 길 찾기 |

여행과 학교의 네 가지 주제에 각 20개씩 표현이 있습니다. 생활 대화 12편과 독서 모임 대화 3편에서는 같은 순서로 길게 답하거나 순서를 바꿔 짧게 답합니다. 한 장면은 대사 고르기, 어순 맞추기, 빈칸 채우기, 대사 떠올리기 순으로 진행합니다. 정해진 대사를 기준으로 채점하며 영어 음성은 마이크 없이 들을 수 있습니다.

책 토론은 세 작품에서 네 역할을 모두 맡을 수 있습니다. Opinion(의견), Reason(이유), Example(구체적인 사례), Qualification(반대 관점이나 예외), Conclusion(결론)의 순서로 자기 답변을 씁니다. 예시를 듣고 각 단계의 기준을 스스로 확인합니다. 완성한 문단을 가리고 소리 내어 말하거나 개별 단계를 수정할 수 있습니다.

하루 목표는 4개, 8개, 12개 중 선택하며 기본값은 8개입니다. 같은 날 같은 대사·토론 단계는 한 번만 셉니다. 정해진 대사와 표현을 틀리거나 힌트를 사용하면 당일 복습하며, 이후 맞히면 복습 간격이 1일, 3일, 7일, 14일, 30일로 늘어납니다.

## 실행과 검증

저장소 루트에서 다음 명령을 실행하고 [로컬 사이트](http://127.0.0.1:8000/youngjalal/)를 엽니다.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

```sh
node --test youngjalal/site.test.cjs
```

- `app.js`에서 라우팅, 교정, 퀴즈, 검색, 보관함과 백업을 관리합니다. `youngjalal.v1` 키로 현재 브라우저의 localStorage에 기록합니다. 내 학습에서 JSON을 내보내거나 복원할 수 있습니다. 복원하면 초안과 필기를 포함한 기존 기록을 교체합니다.
- `advanced.js`, `phrases.js`, `readings.js`에 수업 지문과 문제를, `courses.js`에 과정별 화면과 기사 분석을 정의합니다. 삭제한 회화의 키는 기존 백업을 읽을 때만 사용합니다.
- `dialogues.js`는 역할과 대화, `roleplay.js`는 말하기 연습, `training.js`는 복습 일정과 하루 목표, `discussion.js`는 작품과 역할별 토론 예시 및 작성 단계를 담당합니다.
- `voices/`에 [Kokoro ONNX v1.0](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0)으로 미리 합성한 영국 영어 음성 458개가 있습니다. 생활 표현과 응답 160개, 역할별 인사·예시와 대화 223개, 토론 질문과 역할별 답변 75개입니다. 심화 학습의 예문 듣기는 브라우저의 en-GB 음성 합성을 사용합니다.
- 본문은 [Pretendard](../assets/licenses/pretendard.txt), 제목은 [고운바탕](gowun-batang-license.txt)의 부분 글꼴을 사용합니다. 글꼴, 삽화, 음성을 모두 로컬 파일로 제공합니다.
