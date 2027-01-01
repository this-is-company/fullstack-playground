# WebStorm 시작 가이드

확인일: 2027-01-01

공식 출처:

- https://www.jetbrains.com/help/webstorm/getting-started-with-webstorm.html

[Getting started with WebStorm](https://www.jetbrains.com/help/webstorm/getting-started-with-webstorm.html)의 수정 표시는 07 December 2026이다. 설정은 Ctrl+Alt+S, 또는 오른쪽 위 톱니에서 Settings로 연다.

## 프로젝트부터 연다

설치 뒤에는 프로젝트가 있어야 작업을 시작할 수 있다. 문서는 이 project-first 방식이 작업 맥락을 이해하고 코딩 지원을 더 정확히 하게 한다고 설명한다. 시작 방법은 저장소 복제, 빈 프로젝트 또는 React·Angular·Vue 템플릿으로 새 프로젝트 만들기, 로컬 프로젝트 열기다. New Project에서 온보딩 팁이 있는 playground 프로젝트를 만들 수도 있다. 파일은 Project 도구 창에서 폴더를 오른쪽 클릭하고 New로 만든다.

## 단축키와 화면

가장 넓은 단축키는 Shift를 두 번 누르는 Search Everywhere다. 파일, 액션, 클래스, 심볼을 한곳에서 찾는다. 키맵은 Settings | Keymap에서 바꾸며, VS Code나 Sublime Text 키맵으로 전환할 수 있다. Vim 방식은 IdeaVim 플러그인으로 더한다. 확장은 WebStorm에서 플러그인이라고 부르며 Settings | Plugins에서 찾는다. Project 도구 창은 기본이 더블클릭으로 파일을 연다. Compact Mode는 도구 모음과 버튼을 줄인다.

## 자주 쓰는 작업

버전 관리는 자동으로 감지된다. 업데이트는 왼쪽 위 브랜치 이름에서 Update Project, 커밋은 Commit 도구 창에서 한다. Node.js 애플리케이션은 편집기에서 오른쪽 클릭 후 Debug로 디버그하고, 편집기 왼쪽에서 중단점을 둔다. 프런트엔드 디버그는 npm 스크립트로 앱을 띄운 뒤 Terminal 또는 Run 출력의 링크를 Ctrl+Shift+클릭해 브라우저 JavaScript 디버깅을 시작한다. 저장할 때 Prettier나 ESLint를 실행하려면 Settings | Tools | Actions on Save를 켠다. 기본으로 WebStorm은 파일 변경을 자동 저장한다. 협업은 Code With Me, 원격 작업은 File | Remote Development로 안내된다.
