# Vue 애플리케이션과 템플릿

확인일: 2027-01-01

공식 출처:

- https://vuejs.org/guide/essentials/application.html
- https://vuejs.org/guide/essentials/template-syntax.html

## 애플리케이션 인스턴스

모든 Vue 애플리케이션은 `createApp`으로 시작한다. `createApp`에 넘기는 객체는 루트 컴포넌트다. 단일 파일 컴포넌트를 쓰면 루트 컴포넌트를 다른 파일에서 가져온다.

```js
import { createApp } from 'vue'
import App from './App.vue'

const app = createApp(App)
```

인스턴스는 `.mount()`를 호출하기 전까지 아무것도 그리지 않는다. 인자는 DOM 요소나 선택자 문자열이다.

```js
app.mount('#app')
```

`.mount()`는 앱 설정과 자산 등록이 끝난 뒤에 호출한다. 반환값은 애플리케이션 인스턴스가 아니라 루트 컴포넌트 인스턴스다. 루트 컴포넌트에 `template`이 없으면 컨테이너의 `innerHTML`을 템플릿으로 쓴다. 설정은 `app.config`에 두고, `app.component()`로 앱 전역 컴포넌트를 등록할 수 있다. 한 페이지에 여러 애플리케이션 인스턴스를 둘 수도 있다.

## 템플릿 문법

가장 기본적인 바인딩은 이중 중괄호의 텍스트 보간이다.

```html
<span>Message: {{ msg }}</span>
```

이중 중괄호는 데이터를 일반 텍스트로 해석한다. 실제 HTML을 넣으려면 `v-html`을 쓴다. 문서는 임의의 HTML을 동적으로 그리는 일이 XSS로 이어질 수 있다고 경고하고, 신뢰할 수 있는 내용에만 쓰며 사용자가 준 내용에는 쓰지 말라고 한다.

속성 바인딩은 `v-bind` 또는 축약형 `:`를 쓴다. 이벤트는 `v-on` 또는 `@`를 쓴다.

```html
<div v-bind:id="dynamicId"></div>
<div :id="dynamicId"></div>
<a v-on:click="doSomething"> ... </a>
<a @click="doSomething"> ... </a>
```

이름이 같은 값을 바인딩할 때 `:id`처럼 값을 생략하는 문법은 Vue 3.4 이상에서만 지원된다. `v-`로 시작하는 속성을 지시어라고 하며, `v-if`는 식의 참거짓에 따라 요소를 넣거나 뺀다. `.prevent` 같은 수정자는 `event.preventDefault()`를 호출하게 한다.
