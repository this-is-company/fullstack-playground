# 컴포넌트 등록

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/components/registration.html

이 페이지는 Components Basics를 이미 읽었다고 가정한다.

Vue 컴포넌트는 템플릿에서 마주쳤을 때 Vue가 구현을 어디서 찾을지 알도록 “등록”되어야 한다. 등록 방법은 전역과 지역 두 가지다.

## 전역 등록

`.component()` 메서드로 현재 Vue 애플리케이션에서 컴포넌트를 전역으로 쓸 수 있게 할 수 있다.

```js
import { createApp } from 'vue'

const app = createApp({})

app.component(
  'MyComponent',
  {
    /* ... */
  }
)
```

SFC를 쓰면 가져온 `.vue` 파일을 등록한다.

```js
import MyComponent from './App.vue'

app.component('MyComponent', MyComponent)
```

`.component()` 메서드는 연쇄할 수 있다.

전역 등록된 컴포넌트는 이 애플리케이션 안의 어떤 컴포넌트 템플릿에서든 쓸 수 있다. 모든 하위 컴포넌트에도 적용되므로, 세 컴포넌트는 서로의 안에서도 쓸 수 있다.

## 지역 등록

편리하지만 전역 등록에는 단점이 있다.

1. 전역 등록은 빌드 시스템이 쓰지 않는 컴포넌트를 제거하는 일, 즉 “트리 셰이킹”을 막는다. 컴포넌트를 전역 등록했지만 앱 어디에서도 쓰지 않으면, 최종 번들에 그대로 포함된다.
2. 전역 등록은 큰 애플리케이션에서 의존 관계를 덜 명시적으로 만든다. 부모 컴포넌트가 쓰는 자식 컴포넌트의 구현을 찾기 어렵게 한다. 전역 변수를 너무 많이 쓰는 것과 비슷하게 장기 유지보수에 영향을 줄 수 있다.

지역 등록은 등록된 컴포넌트의 사용 가능 범위를 현재 컴포넌트로만 한정한다. 의존 관계를 더 명시적으로 만들고, 트리 셰이킹에 더 친화적이다.

SFC와 `<script setup>`을 쓰면, 가져온 컴포넌트는 등록 없이 지역으로 쓸 수 있다.

```vue
<script setup>
import ComponentA from './ComponentA.vue'
</script>

<template>
  <ComponentA />
</template>
```

`<script setup>`이 아니면 `components` 옵션을 써야 한다.

```js
import ComponentA from './ComponentA.js'

export default {
  components: {
    ComponentA
  }
}
```

Options API의 지역 등록도 `components` 옵션으로 한다. `components` 객체의 각 속성에서 키는 컴포넌트의 등록 이름이고, 값은 컴포넌트 구현이다. 위 예는 ES2015 속성 축약을 쓰며, `ComponentA: ComponentA`와 같다.

지역 등록된 컴포넌트는 자손 컴포넌트에서는 쓸 수 없다. 이 경우 `ComponentA`는 현재 컴포넌트에서만 쓸 수 있고, 자식이나 자손 컴포넌트에서는 쓸 수 없다.

## 컴포넌트 이름 대소문자

가이드 전체에서 컴포넌트를 등록할 때 PascalCase 이름을 쓴다. 이유는 다음과 같다.

1. PascalCase 이름은 유효한 JavaScript 식별자다. JavaScript에서 컴포넌트를 가져오고 등록하기 쉽다. IDE의 자동 완성에도 도움이 된다.
2. `<PascalCase />`는 템플릿에서 이것이 네이티브 HTML 요소가 아니라 Vue 컴포넌트임을 더 분명히 한다. Vue 컴포넌트를 커스텀 요소(웹 컴포넌트)와도 구별한다.

SFC나 문자열 템플릿을 쓸 때 권장 스타일이다. 다만 DOM 안의 템플릿 파싱 주의점에서 다룬 것처럼, DOM 안의 템플릿에서는 PascalCase 태그를 쓸 수 없다.

다행히 Vue는 kebab-case 태그를 PascalCase로 등록된 컴포넌트로 해석하는 것을 지원한다. `MyComponent`로 등록된 컴포넌트는 Vue 템플릿(또는 Vue가 그린 HTML 요소) 안에서 `<MyComponent>`와 `<my-component>` 둘 다로 참조할 수 있다. 이렇게 하면 템플릿 소스와 관계없이 같은 JavaScript 컴포넌트 등록 코드를 쓸 수 있다.

## 이 노트가 펼치지 않은 것

없음. 이 페이지의 사용 범위를 적었다.
