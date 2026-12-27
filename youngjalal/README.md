# 영잘알

[영잘알 홈](https://leeandlee0713.github.io/Hyejun/youngjalal/) · [심화 학습](https://leeandlee0713.github.io/Hyejun/youngjalal/#study) · [영문 교정](https://leeandlee0713.github.io/Hyejun/youngjalal/#edit) · [실전 퀴즈](https://leeandlee0713.github.io/Hyejun/youngjalal/#quiz) · [일상 회화](https://leeandlee0713.github.io/Hyejun/youngjalal/#phrases) · [캐릭터 대화 연습](https://leeandlee0713.github.io/Hyejun/youngjalal/#roleplay)

번역과 편집, 수업 준비에 쓸 수 있는 한국어 기반 영어 학습 사이트입니다. 예문과 문제 속 인물, 수치, 연구 결과는 연습을 위해 구성했습니다.

- 심화 수업 30개에서 두 예문을 비교하고 해석의 한계를 확인합니다. 문법과 어휘는 [English Grammar Today](https://dictionary.cambridge.org/grammar/british-grammar/)와 [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/), 학술 문체는 맨체스터대 [Academic Phrasebank](https://www.phrasebank.manchester.ac.uk/)의 관련 페이지에 연결했습니다.
- 문단 4개와 문장 10개를 직접 고칩니다. 문단 과제에서는 두 독자층을 위한 예시와 편집 근거를 읽습니다. 문구의 일치 여부로 채점하지 않고 두 가지 기준으로 직접 확인합니다.
- 심화 종합 퀴즈는 문법과 구문, 담화와 논리, 학술 영어, 비즈니스 영어에서 한 문제씩 총 4문제를 출제합니다. 어휘와 뉘앙스는 심화 학습에서만 다룹니다. 보관함에서 저장한 항목이나 오답만 골라 다시 풀 수 있습니다. 오답은 다음에 맞히면 목록에서 빠집니다.
- 일상 회화는 여행(물건 사기, 길 찾기)과 학교(선생님이 많이 쓰는 표현, 학생이 많이 쓰는 표현)로 나눕니다. 주제마다 대화 20개가 있으며 퀴즈는 전체 또는 주제별로 풀 수 있습니다. 이 80문장의 듣기는 브라우저의 영어 음성 합성 기능을 사용합니다.

## 캐릭터 대화 연습

1. 일상 회화에서 **대화 시작하기**를 누릅니다. 하나(물건 사기), 벤(길 찾기), 리 선생님(수업 진행), 맥스(발표 준비) 중 한 역할을 고릅니다.
2. 인사와 예시를 듣고 질문 순서대로 길게 답할지, 순서를 바꿔 짧게 답할지 정합니다. 캐릭터마다 세 장면이 이어집니다.
3. 상대의 질문을 듣고 먼저 소리 내어 답합니다. 선택지를 열어 역할과 형식이 모두 맞는 대사를 고릅니다. 질문은 느리게 듣거나 영어 원문과 한국어 해석을 확인할 수 있습니다.
4. 두 문답을 마치면 과제 한 개를 완료합니다. 보기 없이 다시 연기하거나 같은 장면을 다른 형식으로 연습할 수 있습니다.

마이크를 사용하지 않으며 선택한 대사를 채점합니다. 과제별로 각 방식에서 첫 시도에 맞힌 문답 수의 최고 기록을 저장합니다. 두 방식으로 같은 과제를 끝내도 전체 진도에는 한 번만 반영합니다. 이 기록은 기존 JSON 백업과 함께 복원됩니다.

## 실행과 관리

저장소 루트에서 다음 명령을 실행하고 [로컬 사이트](http://127.0.0.1:8000/youngjalal/)를 엽니다. 설치나 빌드 과정은 없습니다.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

```sh
node --test youngjalal/site.test.cjs
```

이 폴더와 상위의 `assets/pretendard.woff2` 글꼴([라이선스](../assets/licenses/pretendard.txt))을 사용합니다. 기존 앱의 스크립트와 서비스 워커 캐시 목록은 수정하지 않습니다. GitHub Pages의 main 브랜치에서 이 폴더를 그대로 제공합니다.

- `advanced.js`에 심화 수업, 문맥 문제, 교정 과제를 작성합니다. 새 과제에는 연결할 수업의 키를 사용하고 기존 과제와 키가 겹치지 않게 합니다.
- `phrases.js`에 대화와 해석, 활용법을 작성합니다. 기존 학습 기록을 보존하기 위해 삭제한 회화 키는 retiredIds에 남기고 새 표현에 재사용하지 않습니다.
- `app.js`는 화면 이동과 퀴즈, 브라우저 저장을 담당합니다. 학습 기록과 교정 초안은 현재 브라우저의 `localStorage`에 `youngjalal.v1` 키로 저장합니다. 별도 서버와 동기화하지 않으며 사이트 데이터를 지우면 함께 삭제됩니다.
- `dialogues.js`에 캐릭터와 문답을, `roleplay.js`에 연습 순서와 채점 방식을 정의합니다. `cast.svg`에는 네 캐릭터의 초상이 있습니다.
- `voices/`에 인사와 예시 16개, 질문 24개, 모범 답변 48개를 담았습니다. 음성은 [Kokoro ONNX v1.0](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0)으로 미리 합성한 미국 영어입니다. 브라우저에서 음성 모델을 불러오지 않습니다. 파일은 `캐릭터ID-1-종류.mp3` 또는 `과제ID-문답번호-종류.mp3`로 저장합니다. 종류는 인사(hello), 질문(q), 긴 답변(same), 짧은 답변(reverse)입니다.
