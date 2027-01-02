# 도구

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/scaling-up/tooling.html

## 온라인에서 시도하기

Vue SFC를 시험하기 위해 머신에 아무것도 설치할 필요는 없다. 브라우저에서 바로 할 수 있는 온라인 playground가 있다.

- Vue SFC Playground: 항상 최신 커밋에서 배포된다. 컴포넌트 컴파일 결과를 살피도록 설계되었다.
- Vue + Vite on StackBlitz: 브라우저에서 실제 Vite 개발 서버를 돌리는 IDE 비슷한 환경. 로컬 설정에 가장 가깝다.

버그를 보고할 때 재현 코드를 이 온라인 playground로 제공하는 것도 권한다.

## 프로젝트 뼈대

### Vite

Vite는 Vue SFC를 일급으로 지원하는 가볍고 빠른 빌드 도구다. Vue의 작성자이기도 한 Evan You가 만들었다.

Vite + Vue로 시작하려면 다음을 실행하면 된다. npm은 `npm create vue@latest`, pnpm은 `pnpm create vue@latest`, Yarn Modern(v2+)은 `yarn create vue@latest`, Yarn ^v4.11은 `yarn dlx create-vue@latest`, bun은 `bun create vue@latest`, vite+는 `vp create vue@latest`다.

이 명령은 공식 Vue 프로젝트 뼈대 도구 create-vue를 설치하고 실행한다.

Vite에 대해 더 알려면 Vite 문서를 본다. Vite 프로젝트에서 Vue 전용 동작을 설정하려면, 예를 들어 Vue 컴파일러에 옵션을 넘기려면 `@vitejs/plugin-vue` 문서를 본다.

위에서 말한 두 온라인 playground도 파일을 Vite 프로젝트로 내려받는 것을 지원한다.

### Vue CLI

Vue CLI는 Vue를 위한 공식 webpack 기반 툴체인이다. 지금은 유지보수 모드이며, webpack 전용 기능에 의존하지 않으면 새 프로젝트는 Vite로 시작하라고 권한다. 대부분의 경우 Vite가 더 나은 개발자 경험을 준다.

Vue CLI에서 Vite로의 이주에 대해서는 VueSchool.io의 이주 가이드와, 자동 이주를 돕는 Tools / Plugins를 가리킨다.

### 브라우저 안 템플릿 컴파일에 대한 참고

빌드 단계 없이 Vue를 쓰면, 컴포넌트 템플릿은 페이지 HTML에 직접 쓰이거나 인라인 JavaScript 문자열로 쓰인다. 그런 경우 Vue는 즉석 템플릿 컴파일을 하기 위해 템플릿 컴파일러를 브라우저에 실어야 한다. 반면 빌드 단계로 템플릿을 미리 컴파일하면 컴파일러는 필요 없다. 클라이언트 번들 크기를 줄이기 위해 Vue는 서로 다른 용도에 최적화된 서로 다른 “빌드”를 제공한다.

- `vue.runtime.*`로 시작하는 빌드 파일은 **runtime-only 빌드**다. 컴파일러를 포함하지 않는다. 이 빌드를 쓰면 모든 템플릿은 빌드 단계로 미리 컴파일되어야 한다.
- `.runtime`을 포함하지 않는 빌드 파일은 **full 빌드**다. 컴파일러를 포함하고 브라우저에서 템플릿을 직접 컴파일하는 것을 지원한다. 다만 payload가 약 14kb 늘어난다.

기본 도구 설정은 SFC의 모든 템플릿이 미리 컴파일되므로 runtime-only 빌드를 쓴다. 어떤 이유로 빌드 단계가 있어도 브라우저 안 템플릿 컴파일이 필요하면, 빌드 도구가 `vue`를 `vue/dist/vue.esm-bundler.js`로 alias하도록 설정하면 된다.

빌드 단계 없는 사용을 위한 더 가벼운 대안을 찾는다면 petite-vue를 본다.

## IDE 지원

- 권장 IDE 설정은 VS Code와 Vue - Official 확장(이전 이름 Volar)이다. 확장은 문법 강조, TypeScript 지원, 템플릿 식과 컴포넌트 props에 대한 intellisense를 제공한다.
- Vue - Official은 Vue 2를 위한 이전 공식 VS Code 확장인 Vetur를 대체한다. Vetur가 설치되어 있으면 Vue 3 프로젝트에서 끄도록 한다.
- WebStorm도 Vue SFC에 대한 훌륭한 내장 지원을 제공한다.
- Language Service Protocol(LSP)을 지원하는 다른 IDE도 LSP를 통해 Volar의 핵심 기능을 쓸 수 있다. Sublime Text는 LSP-Volar, vim / Neovim은 coc-volar, emacs는 lsp-mode다.

## 브라우저 Devtools

Vue 브라우저 devtools 확장은 Vue 앱의 컴포넌트 트리를 탐색하고, 개별 컴포넌트의 상태를 살피고, 상태 관리 이벤트를 추적하고, 성능을 프로파일링하게 한다. 문서, Chrome 확장, Vite 플러그인, 독립 Electron 앱이 있다.

## TypeScript

주 문서는 Using Vue with TypeScript다.

- Vue - Official 확장은 `<script lang="ts">` 블록을 쓰는 SFC에 타입 검사를 제공한다. 템플릿 식과 컴포넌트 간 props 검증이 포함된다.
- 명령줄에서 같은 타입 검사를 하거나 SFC의 `d.ts` 파일을 생성하려면 `vue-tsc`를 쓴다.

## 테스트

주 문서는 Testing Guide다.

- E2E 테스트에는 Cypress가 권장된다. Cypress Component Test Runner로 Vue SFC의 컴포넌트 테스트에도 쓸 수 있다.
- Vitest는 Vue / Vite 팀 구성원이 만든, 속도에 초점을 둔 테스트 러너다. Vite 기반 애플리케이션을 위해 특별히 설계되어, 단위 / 컴포넌트 테스트에 같은 즉시 피드백 루프를 준다.
- Jest는 vite-jest로 Vite와 동작하게 할 수 있다. 다만 Vite 기반 설정으로 옮겨야 하는 기존 Jest 기반 테스트 스위트가 있을 때만 권한다. Vitest가 비슷한 기능을 훨씬 더 효율적인 통합으로 제공하기 때문이다.

## 린팅

Vue 팀은 SFC 전용 린트 규칙을 지원하는 ESLint 플러그인 eslint-plugin-vue를 유지한다.

예전에 Vue CLI를 쓰던 사용자는 webpack loader로 린터를 설정하는 데 익숙할 수 있다. 그러나 Vite 기반 빌드 설정을 쓸 때 일반 권장은 다음과 같다.

1. `npm install -D eslint eslint-plugin-vue`를 한 뒤, eslint-plugin-vue의 설정 가이드를 따른다.
2. ESLint IDE 확장을 설정한다. 예를 들어 ESLint for VS Code. 개발 중 에디터에서 바로 린터 피드백을 받는다. 개발 서버를 시작할 때의 불필요한 린팅 비용도 피한다.
3. 프로덕션 빌드 명령의 일부로 ESLint를 실행해, 프로덕션에 배포하기 전에 전체 린터 피드백을 받는다.
4. (선택) lint-staged 같은 도구를 설정해, git commit 때 수정된 파일을 자동으로 린트한다.

## 포맷팅

- Vue - Official VS Code 확장은 기본으로 Vue SFC 포맷팅을 제공한다.
- 대안으로는 Prettier가 Vue SFC 포맷팅을 내장 지원한다.

## SFC 커스텀 블록 통합

커스텀 블록은 같은 Vue 파일에 서로 다른 request query를 붙인 import로 컴파일된다. 이 import 요청을 처리하는 것은 아래쪽 빌드 도구의 몫이다.

- Vite를 쓰면, 일치하는 커스텀 블록을 실행 가능한 JavaScript로 변환하는 커스텀 Vite 플러그인을 써야 한다.
- Vue CLI 또는 순수 webpack을 쓰면, 일치하는 블록을 변환하는 webpack loader를 설정해야 한다.

## 저수준 패키지

### `@vue/compiler-sfc`

이 패키지는 Vue 코어 모노레포의 일부이며, 항상 주 `vue` 패키지와 같은 버전으로 게시된다. 주 `vue` 패키지의 의존성으로 포함되고 `vue/compiler-sfc` 아래에 프록시되므로, 따로 설치할 필요는 없다.

패키지 자체는 Vue SFC를 처리하는 저수준 유틸리티를 제공하며, 커스텀 도구에서 Vue SFC를 지원해야 하는 도구 작성자를 위한 것이다.

항상 `vue/compiler-sfc` deep import로 이 패키지를 쓰는 것을 선호한다. Vue 런타임과 버전이 동기화되기 때문이다.

### `@vitejs/plugin-vue`

Vite에서 Vue SFC 지원을 제공하는 공식 플러그인.

### `vue-loader`

webpack에서 Vue SFC 지원을 제공하는 공식 loader. Vue CLI를 쓰면 Vue CLI에서 `vue-loader` 옵션을 수정하는 문서도 본다.

## 다른 온라인 playground

VueUse Playground, Vue + Vite on Repl.it, Vue on CodeSandbox, Vue on Codepen, Vue on WebComponents.dev.

## 백엔드 프레임워크 통합

Laravel과 함께 Vue를 쓰면, 프레임워크가 asset 번들링과 hot-module replacement를 기본으로 다루는 공식 Vite 플러그인을 실어 보낸다.

다른 백엔드는 Vite의 Backend Integration 가이드를 참고해 수동으로 연결한다.

## 이 노트가 펼치지 않은 것

Vite, Vue CLI, create-vue, `@vitejs/plugin-vue`, webpack, Vue Devtools, Cypress, Vitest, Jest, ESLint, Prettier, lint-staged, petite-vue, Laravel의 문서 본문. Devtools 스크린샷. Tooling 페이지가 가리키는 VueSchool 이주 글.
