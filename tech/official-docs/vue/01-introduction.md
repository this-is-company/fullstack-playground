# Vue 3 소개

확인일: 2027-01-01

공식 출처:

- https://vuejs.org/
- https://vuejs.org/guide/introduction.html
- https://vuejs.org/api/

사이트 홈은 [https://vuejs.org/](https://vuejs.org/)이다. 문서 시작은 [Introduction](https://vuejs.org/guide/introduction.html)이다. 확인 시점 문구는 “You are reading the documentation for Vue 3”이며, Vue 2 지원은 2023-12-31에 끝났다고 안내한다.

Vue는 사용자 인터페이스를 만드는 JavaScript 프레임워크다. HTML, CSS, JavaScript 위에 선언적이고 컴포넌트 기반인 프로그래밍 모델을 둔다. 문서가 보여 주는 두 핵심은 다음과 같다.

- 선언적 렌더링: 템플릿 문법으로 JavaScript 상태에 따른 HTML 출력을 적는다.
- 반응성: JavaScript 상태 변화를 추적하고 DOM을 갱신한다.

```js
import { createApp } from 'vue'

createApp({
  data() {
    return {
      count: 0
    }
  }
}).mount('#app')
```

```html
<div id="app">
  <button @click="count++">
    Count is: {{ count }}
  </button>
</div>
```

빌드 도구를 쓰는 프로젝트에서는 `*.vue` 단일 파일 컴포넌트에 로직, 템플릿, 스타일을 함께 둔다. 컴포넌트는 Options API와 Composition API 두 방식으로 쓸 수 있다. Options API는 `data`, `methods`, `mounted` 같은 옵션 객체로 논리를 나누고 함수 안의 `this`가 컴포넌트 인스턴스를 가리킨다. Composition API는 가져온 API 함수로 논리를 적으며, 단일 파일 컴포넌트에서는 보통 `<script setup>`과 함께 쓴다. 두 방식은 같은 반응성 시스템 위의 다른 인터페이스이고, Options API는 Composition API 위에 구현되어 있다고 문서가 적는다.

API 레퍼런스 입구는 [https://vuejs.org/api/](https://vuejs.org/api/)이다. 개별 API 페이지는 이 노트에서 펼치지 않았다.
