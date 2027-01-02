# 빠른 시작

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/quick-start.html

[Quick Start](https://vuejs.org/guide/quick-start.html)는 Vue를 온라인에서 맛보는 방법, 로컬에서 SPA를 만드는 방법, CDN으로 쓰는 방법, Vue 프레임워크를 소개한다.

## 온라인에서 시도하기

- 공식 Playground에서 바로 시험할 수 있다.
- 빌드 단계 없는 HTML 설정을 원하면 문서가 가리키는 JSFiddle을 출발점으로 쓸 수 있다.
- Node.js와 빌드 도구를 이미 알면 StackBlitz에서 브라우저 안의 완전한 빌드 설정도 시험할 수 있다.
- 권장 설정의 진행은 첫 Vue 앱을 실행·편집·배포하는 Scrimba 튜토리얼로도 볼 수 있다.

## Vue 애플리케이션 만들기

사전 조건은 명령줄에 익숙할 것, Node.js 버전 `^22.18.0 || >=24.12.0`을 설치할 것이다.

이 절은 로컬 머신에 Vue SPA를 뼈대로 만드는 방법을 소개한다. 만들어진 프로젝트는 Vite 기반 빌드 설정을 쓰고, Vue 단일 파일 컴포넌트(SFC)를 쓸 수 있게 한다.

최신 Node.js가 설치되어 있고, 프로젝트를 만들 디렉터리가 현재 작업 디렉터리인지 확인한 뒤 다음을 실행한다. `$` 기호는 넣지 않는다.

```sh
npm create vue@latest
```

문서는 pnpm, yarn, bun, `vp create vue@latest` 명령도 함께 적는다. 이 명령은 공식 프로젝트 뼈대 도구 [create-vue](https://github.com/vuejs/create-vue)를 설치하고 실행한다. TypeScript, JSX, Vue Router, Pinia, Vitest, E2E 테스트(Cypress / Nightwatch / Playwright), ESLint, Prettier, Vue DevTools 7 확장(실험) 같은 선택 기능을 묻는다. 잘 모르겠으면 일단 Enter로 `No`를 고르라고 한다.

프로젝트가 만들어지면 안내대로 의존성을 설치하고 개발 서버를 시작한다.

```sh
cd <your-project-name>
npm install
npm run dev
```

생성된 프로젝트의 예제 컴포넌트는 Options API가 아니라 Composition API와 `<script setup>`으로 쓰여 있다. 추가 팁은 다음과 같다.

- 권장 IDE는 Visual Studio Code와 Vue - Official 확장이다. 다른 편집기는 IDE 지원 절을 본다.
- 백엔드 프레임워크 연동을 포함한 도구 세부는 Tooling 가이드를 본다.
- 바탕 빌드 도구 Vite는 Vite 문서를 본다.
- TypeScript를 고르면 TypeScript 사용 가이드를 본다.

운영에 올릴 준비가 되면 다음을 실행한다.

```sh
npm run build
```

이 명령은 프로젝트의 `./dist` 디렉터리에 운영용 빌드를 만든다. 배포는 Production Deployment 가이드를 본다.

## CDN으로 Vue 쓰기

스크립트 태그로 CDN에서 Vue를 바로 불러올 수 있다.

```html
<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
```

문서는 unpkg를 쓰지만, npm 패키지를 제공하는 jsDelivr나 cdnjs도 쓸 수 있다. 파일을 내려받아 직접 제공해도 된다. CDN을 쓰면 빌드 단계가 없다. 설정이 훨씬 단순하고, 정적 HTML을 보강하거나 백엔드 프레임워크와 통합할 때 맞다. 다만 단일 파일 컴포넌트 문법은 쓸 수 없다.

### 전역 빌드

위 링크는 전역 빌드를 불러온다. 모든 최상위 API가 전역 `Vue` 객체의 속성으로 노출된다.

```html
<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>

<div id="app">{{ message }}</div>

<script>
  const { createApp } = Vue

  createApp({
    data() {
      return {
        message: 'Hello Vue!'
      }
    }
  }).mount('#app')
</script>
```

Composition API로 같은 일을 하려면 `setup()`에서 `ref`를 만들고 반환한다. 가이드의 Composition API 예 중 많은 것은 빌드 도구가 필요한 `<script setup>` 문법을 쓴다. 빌드 없이 Composition API를 쓰려면 `setup()` 옵션 사용법을 보라고 한다.

### ES 모듈 빌드

문서의 나머지 부분은 주로 ES 모듈 문법을 쓴다. 대부분의 현대 브라우저는 ES 모듈을 기본 지원하므로, CDN의 ES 모듈 빌드를 다음과 같이 쓸 수 있다.

```html
<div id="app">{{ message }}</div>

<script type="module">
  import { createApp } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js'

  createApp({
    data() {
      return {
        message: 'Hello Vue!'
      }
    }
  }).mount('#app')
</script>
```

여기서는 `<script type="module">`을 쓰고, 가져온 CDN 주소는 Vue의 ES 모듈 빌드를 가리킨다.

### Import maps

문서의 나머지에서는 `import { createApp } from 'vue'`처럼 적는다. Import Maps로 브라우저에게 `vue` import의 위치를 알려 줄 수 있다.

```html
<script type="importmap">
  {
    "imports": {
      "vue": "https://unpkg.com/vue@3/dist/vue.esm-browser.js"
    }
  }
</script>
```

다른 의존성도 import map에 넣을 수 있다. 가리키는 주소는 쓰려는 라이브러리의 ES 모듈 버전이어야 한다. Import Maps는 비교적 새로운 브라우저 기능이며, 특히 Safari 16.4 이상에서만 지원된다고 문서가 적는다.

지금까지의 예는 Vue의 개발 빌드를 쓴다. 운영에서 CDN으로 Vue를 쓰려면 Production Deployment 가이드를 확인하라고 한다. 빌드 시스템 없이 Vue를 쓸 수는 있지만, 예전에 jQuery나 지금 alpine이 쓰이던 맥락에는 `petite-vue`가 더 맞을 수 있다고 Quick Start가 덧붙인다. Ways of Using Vue 페이지는 petite-vue가 더 이상 적극 유지되지 않으며 마지막 게시 버전이 Vue 3.2.27이라고 적는다. 두 페이지의 현재 문구를 그대로 기록한다.

### 모듈 나누기

가이드를 더 들어가면 코드를 여러 JavaScript 파일로 나눠 관리하기 쉽게 할 수 있다.

```html
<div id="app"></div>

<script type="module">
  import { createApp } from 'vue'
  import MyComponent from './my-component.js'

  createApp(MyComponent).mount('#app')
</script>
```

```js
export default {
  data() {
    return { count: 0 }
  },
  template: `<div>Count is: {{ count }}</div>`
}
```

위 `index.html`을 브라우저에서 직접 열면 오류가 난다. ES 모듈은 로컬 파일을 열 때 쓰는 `file://` 프로토콜에서 동작하지 않는다. 보안상 ES 모듈은 웹 페이지를 열 때 쓰는 `http://`에서만 동작한다. 로컬에서 쓰려면 로컬 HTTP 서버로 `index.html`을 제공해야 한다. Node.js가 있으면 HTML 파일이 있는 디렉터리에서 `npx serve`를 실행한다. 올바른 MIME 타입으로 정적 파일을 제공하는 다른 HTTP 서버도 쓸 수 있다.

가져온 컴포넌트의 템플릿이 JavaScript 문자열로 들어가 있는 것을 볼 수 있다. VS Code라면 es6-string-html 확장을 설치하고 문자열 앞에 `/*html*/` 주석을 붙이면 문법 강조를 받을 수 있다.

## 프레임워크

SSR 등과 다른 기능을 바로 지원하는 Vue 프레임워크로 문서는 다음을 적는다.

- Nuxt
- Vike
- Astro
- Quasar

일반 권고는 SSR이 필요할 때만 프레임워크를 쓰라는 것이다. SSR이 필요 없으면 Vite만 쓰면 되고, 앞의 “Vue 애플리케이션 만들기”가 뼈대로 만드는 것이 그 설정이다. Vue 프레임워크는 보통 내부에서 Vite를 쓰므로, SSR이 필요 없으면 Vite를 직접 쓰는 쪽이 더 단순한 설정이다. 다만 프레임워크는 UI 테마 같은 추가 기능도 제공하므로, Vite만 쓰는 대신 프레임워크를 고를 이유가 될 수도 있다.

Introduction을 건너뛰었다면, 문서의 나머지로 가기 전에 먼저 읽으라고 강하게 권한다.

## 이 노트가 펼치지 않은 것

Playground, JSFiddle, StackBlitz, Scrimba, CodePen 데모의 화면과 실행 결과. Vite, Nuxt, Vike, Astro, Quasar 자체 문서. Production Deployment와 TypeScript 가이드의 본문은 뒤 노트에서 다룬다.
