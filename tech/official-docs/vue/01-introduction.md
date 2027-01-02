# Vue 3 소개

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/
- https://vuejs.org/guide/introduction.html

사이트 홈 [https://vuejs.org/](https://vuejs.org/)는 Vue를 “점진적인 JavaScript 프레임워크”로 소개한다. 소개 문구는 접근하기 쉽고, 성능이 좋으며, 웹 사용자 인터페이스를 만드는 데 다재다능하다고 적는다. 문서 시작은 [Introduction](https://vuejs.org/guide/introduction.html)이다. 확인 시점 안내 문구는 “You are reading the documentation for Vue 3”이며, Vue 2 지원은 2023-12-31에 끝났고 Vue 2에서 올릴 때는 마이그레이션 가이드를 보라고 한다. 홈의 저작권 표기는 2014–2026 Evan You, 라이선스는 MIT다.

## Vue란 무엇인가

Vue(발음 /vjuː/, view와 같음)는 사용자 인터페이스를 만드는 JavaScript 프레임워크다. 표준 HTML, CSS, JavaScript 위에 선언적이고 컴포넌트 기반인 프로그래밍 모델을 두어, 복잡도와 무관하게 UI를 효율적으로 만들게 한다.

문서의 최소 예는 Options API와 Composition API를 나란히 보여 준다.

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

```js
import { createApp, ref } from 'vue'

createApp({
  setup() {
    return {
      count: ref(0)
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

이 예가 보여 주는 두 핵심은 다음과 같다.

- 선언적 렌더링: 템플릿 문법으로 JavaScript 상태에 따른 HTML 출력을 적는다.
- 반응성: JavaScript 상태 변화를 자동으로 추적하고, 변화가 있으면 DOM을 효율적으로 갱신한다.

나머지 문서는 HTML, CSS, JavaScript의 기본을 안다고 가정한다. 프론트엔드가 처음이면 프레임워크보다 기초를 먼저 익히라고 안내한다. 다른 프레임워크 경험은 도움이 되지만 필수는 아니다.

## 점진적 프레임워크

Vue는 프론트엔드 개발에 흔히 필요한 기능을 다루는 프레임워크이자 생태계다. 웹이 매우 다양하므로, Vue는 유연하고 점진적으로 도입할 수 있게 설계되었다. 용도에 따라 다음과 같이 쓸 수 있다.

- 빌드 단계 없이 정적 HTML을 보강한다.
- 어떤 페이지에도 Web Components로 넣는다.
- 단일 페이지 애플리케이션(SPA)을 만든다.
- 풀스택 / 서버 사이드 렌더링(SSR)을 한다.
- Jamstack / 정적 사이트 생성(SSG)을 한다.
- 데스크톱, 모바일, WebGL, 터미널을 대상으로 한다.

튜토리얼과 가이드는 기본 HTML과 JavaScript 지식만 있으면 따라갈 수 있다고 한다. 스택에 어떻게 넣을지는 [Ways of Using Vue](https://vuejs.org/guide/extras/ways-of-using-vue)에서 더 다룬다. 사용 방식이 달라도 Vue가 동작하는 핵심 지식은 같다. 그래서 Vue를 “The Progressive Framework”라고 부른다. 프레임워크가 사용자와 함께 자라고 필요에 맞춰 적응한다는 뜻이다.

## 단일 파일 컴포넌트

빌드 도구를 쓰는 대부분의 Vue 프로젝트에서는 HTML과 비슷한 `*.vue` 파일, 즉 단일 파일 컴포넌트(SFC)로 컴포넌트를 작성한다. SFC는 논리(JavaScript), 템플릿(HTML), 스타일(CSS)을 한 파일에 담는다.

```vue
<script setup>
import { ref } from 'vue'
const count = ref(0)
</script>

<template>
  <button @click="count++">Count is: {{ count }}</button>
</template>

<style scoped>
button {
  font-weight: bold;
}
</style>
```

SFC는 Vue를 규정하는 기능이며, 빌드 설정이 맞는 경우에는 권장 작성 방식이다. 빌드 도구 설정은 Vue가 처리해 준다고 소개 페이지가 적는다. 자세한 이유와 동작은 단일 파일 컴포넌트 장에서 다룬다.

## API 스타일

컴포넌트는 Options API와 Composition API 두 방식으로 작성할 수 있다.

### Options API

`data`, `methods`, `mounted` 같은 옵션 객체로 논리를 나눈다. 옵션으로 정의한 속성은 함수 안의 `this`에 노출되며, `this`는 컴포넌트 인스턴스를 가리킨다.

```vue
<script>
export default {
  data() {
    return {
      count: 0
    }
  },
  methods: {
    increment() {
      this.count++
    }
  },
  mounted() {
    console.log(`The initial count is ${this.count}.`)
  }
}
</script>

<template>
  <button @click="increment">Count is: {{ count }}</button>
</template>
```

`data()`가 반환한 속성은 반응형 상태가 되고 `this`에 노출된다. 메서드는 상태를 바꾸고 갱신을 일으키며, 템플릿에서 이벤트 핸들러로 연결할 수 있다. 생명주기 훅은 컴포넌트 생명주기의 여러 단계에서 호출된다. `mounted`는 컴포넌트가 마운트되었을 때 실행된다.

### Composition API

가져온 API 함수로 논리를 적는다. SFC에서는 보통 `<script setup>`과 함께 쓴다. `setup` 속성은 Vue가 컴파일 시점에 변환해 Composition API를 더 적은 반복 코드로 쓰게 하는 힌트다. `<script setup>`에서 선언한 import와 최상위 변수·함수는 템플릿에서 바로 쓸 수 있다.

```vue
<script setup>
import { ref, onMounted } from 'vue'

const count = ref(0)

function increment() {
  count.value++
}

onMounted(() => {
  console.log(`The initial count is ${count.value}.`)
})
</script>

<template>
  <button @click="increment">Count is: {{ count }}</button>
</template>
```

### 어느 쪽을 고를까

두 스타일은 모두 흔한 사용 사례를 다룰 수 있다. 같은 기반 시스템 위의 다른 인터페이스다. Options API는 Composition API 위에 구현되어 있다. Vue의 기본 개념과 지식은 두 스타일에 공유된다.

Options API는 “컴포넌트 인스턴스”(`this`)를 중심으로 한다. 객체 지향 언어에서 온 사용자에게 클래스 기반 사고와 잘 맞고, 반응성 세부를 가리며 옵션 그룹으로 코드 구성을 강제해 입문자에게 더 친절하다.

Composition API는 함수 범위 안에 반응형 상태 변수를 직접 선언하고, 여러 함수의 상태를 조합해 복잡도를 다룬다. 더 자유롭고, 효과적으로 쓰려면 Vue의 반응성을 이해해야 한다. 대신 논리를 구성하고 재사용하는 더 강한 패턴이 가능하다. 비교와 Composition API의 이점은 Composition API FAQ에서 다룬다.

처음 배우는 사람에게 문서가 주는 일반 권고는 다음과 같다.

- 학습할 때는 이해하기 쉬운 스타일을 고른다. 핵심 개념의 대부분은 공유되므로, 나중에 다른 스타일을 익혀도 된다.
- 운영에서는, 빌드 도구를 쓰지 않거나 Vue를 주로 점진적 향상처럼 낮은 복잡도 상황에 쓰려면 Options API를 고른다. Vue로 전체 애플리케이션을 만들 계획이면 Composition API와 단일 파일 컴포넌트를 고른다.

학습 단계에서 한 스타일에만 묶일 필요는 없다. 문서의 나머지 부분은 해당되는 곳에서 두 스타일의 코드 예를 제공하며, 왼쪽 사이드바 위쪽의 API Preference로 언제든 바꿀 수 있다.

질문이 남으면 FAQ를 보라고 한다. 학습 경로는 개발자마다 다르므로 자신에게 맞는 길을 고르되, 가능하면 전체 내용을 보라고 권한다.

## 이 노트가 펼치지 않은 것

Vue 2 EOL 상세, 마이그레이션 가이드, FAQ 본문, 학습 경로의 튜토리얼 본문은 소개 페이지가 가리키는 주소만 확인하고 펼치지 않았다.
