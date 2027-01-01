# AI Assistant란 무엇인가

확인일: 2027-01-01

공식 출처:

- https://www.jetbrains.com/help/ai-assistant/

[About AI Assistant](https://www.jetbrains.com/help/ai-assistant/)의 수정 표시는 05 August 2026이다. AI Assistant는 JetBrains IDE에 들어 있는 AI 기능과 코딩 에이전트의 모음이다. AI Chat, 편집기 안, 여러 단계의 개발 작업을 처리하는 코딩 에이전트로 코드를 다룬다.

문서가 적는 주요 기능은 다음과 같다.

- 맥락을 아는 AI Chat: 코드에 대해 묻고, 프로젝트 구조를 찾고, 현재 맥락에 맞는 설명을 받는다.
- 코딩 에이전트: 여러 파일에 걸친 큰 변경을 에이전트에 맡긴다.
- 편집기 안 지원: 자연어로 코드를 만들거나 고치고, 인라인 완성과 다음 편집 제안을 받는다.
- 코드 이해: 설명, 개선 제안, 리팩터링 지원, 잠재 문제 확인.
- 반복 작업: 문서, 단위 테스트, 커밋 메시지, pull request 요약 생성.

설정은 JetBrains AI 구독, 직접 넣은 API 키, 제공자 계정으로 에이전트 인증, 외부 코딩 에이전트 설치로 나뉜다. 기능을 쓰면 요청과 관련 맥락이 AI 모델로 가고, 결과가 IDE에 제안이나 설명으로 돌아온다.

이 문서가 다루는 IDE는 CLion, DataGrip, DataSpell, GoLand, IntelliJ IDEA, PhpStorm, PyCharm, Rider, RubyMine, RustRover, WebStorm이다. Android Studio와 ReSharper에서도 쓸 수 있지만, 그 사용법은 각 제품 문서를 보라고 한다.

지원 종료와 이전은 [02-switch-to-air.md](02-switch-to-air.md)에 있다.
