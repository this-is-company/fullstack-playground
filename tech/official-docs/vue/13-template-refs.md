# 템플릿 ref

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/essentials/template-refs.html

Vue의 선언적 렌더링 모델은 직접적인 DOM 조작의 대부분을 대신 처리하지만, 바탕 DOM 요소에 직접 접근해야 하는 경우가 남을 수 있다. 이를 위해 특수 `ref` 속성을 쓸 수 있다.

```html
<input ref="input">
```

`ref`는 `v-for` 장에서 다룬 `key` 속성과 비슷한 특수 속성이다. 특정 DOM 요소나 자식 컴포넌트 인스턴스가 마운트된 뒤 직접 참조를 얻게 한다. 컴포넌트 마운트 시 입력에 프로그램적으로 포커스를 주거나, 요소에 서드파티 라이브러리를 초기화할 때 유용할 수 있다.

## ref에 접근하기

Composition API에서 참조를 얻으려면 `useTemplateRef()` 헬퍼를 쓸 수 있다.

```vue
<script setup>
import { useTemplateRef, onMounted } from 'vue'

const input = useTemplateRef('my-input')

onMounted(() => {
  input.value.focus()
})
</script>

<template>
  <input ref="my-input" />
</template>
```

첫 인자는 템플릿의 ref 값과 일치해야 한다. TypeScript를 쓸 때, Vue의 IDE 지원과 `vue-tsc`는 맞는 `ref` 속성이 쓰인 요소나 컴포넌트를 바탕으로 `input.value`의 타입을 자동으로 추론한다.

`useTemplateRef()`가 도입되기 전인 3.5 이전 버전에서는, 템플릿 ref 속성 값과 이름이 일치하는 ref를 선언해야 했다.

```js
const input = ref(null)
```

`<script setup>`을 쓰지 않으면, `setup()`에서 ref를 반환해야 한다.

Options API에서는 결과 ref가 `this.$refs`에 노출된다.

```js
mounted() {
  this.$refs.input.focus()
}
```

ref는 컴포넌트가 마운트된 뒤에만 접근할 수 있다. 템플릿 식에서 접근하려 하면 첫 렌더에서 `undefined`(Composition API) 또는 `null`(Options API 안내)이다. 요소는 첫 렌더 이후에야 존재하기 때문이다.

템플릿 ref의 변화를 감시하려면, ref가 `null` 값을 가진 경우를 고려해야 한다.

```js
watchEffect(() => {
  if (input.value) {
    input.value.focus()
  } else {
    // 아직 마운트되지 않았거나, 요소가 언마운트되었다 (예: v-if)
  }
})
```

## 컴포넌트의 ref

이 절은 컴포넌트 지식을 가정한다.

`ref`는 자식 컴포넌트에도 쓸 수 있다. 이 경우 참조는 컴포넌트 인스턴스다.

```vue
<template>
  <Child ref="child" />
</template>
```

자식 컴포넌트가 Options API를 쓰거나 `<script setup>`을 쓰지 않으면, 참조된 인스턴스는 자식 컴포넌트의 `this`와 같다. 부모 컴포넌트는 자식 컴포넌트의 모든 속성과 메서드에 완전히 접근할 수 있다. 부모와 자식 사이에 강하게 결합된 구현 세부를 만들기 쉬우므로, 컴포넌트 ref는 꼭 필요할 때만 써야 한다. 대부분의 경우 표준 props와 emit 인터페이스로 부모/자식 상호작용을 먼저 구현하려고 해야 한다.

예외는 `<script setup>`을 쓰는 컴포넌트다. 기본적으로 비공개다. 템플릿 ref로 자식 컴포넌트를 참조하는 부모는, 자식이 `defineExpose` 매크로로 공개 인터페이스를 노출하지 않는 한 아무것도 접근할 수 없다.

```vue
<script setup>
import { ref } from 'vue'

const a = 1
const b = ref(2)

defineExpose({
  a,
  b
})
</script>
```

부모가 템플릿 ref로 이 컴포넌트의 인스턴스를 얻으면, 가져온 인스턴스의 모양은 `{ a: number, b: number }`다. ref는 일반 인스턴스에서처럼 자동으로 풀린다.

`defineExpose`는 어떤 await 연산보다 먼저 호출해야 한다. 그렇지 않으면 await 연산 뒤에 노출한 속성과 메서드에 접근할 수 없다.

Options API에서는 `expose` 옵션으로 자식 인스턴스에 대한 접근을 제한할 수 있다.

```js
export default {
  expose: ['publicData', 'publicMethod'],
  // ...
}
```

위 예에서 템플릿 ref로 이 컴포넌트를 참조하는 부모는 `publicData`와 `publicMethod`에만 접근할 수 있다.

## `v-for` 안의 ref

Vue 3.5 이상이 필요하다.

`v-for` 안에서 `ref`를 쓰면, 해당 ref는 배열 값을 담아야 하며, 마운트 뒤에 요소들로 채워진다.

```vue
<script setup>
import { useTemplateRef, onMounted } from 'vue'

const itemRefs = useTemplateRef('items')

onMounted(() => console.log(itemRefs.value))
</script>

<template>
  <ul>
    <li v-for="item in list" ref="items">
      {{ item }}
    </li>
  </ul>
</template>
```

3.5 이전에는 템플릿 ref 속성 값과 이름이 일치하는 ref를 선언해야 했고, 그 ref도 배열 값을 담아야 했다. Options API에서는 `this.$refs.items`로 배열에 접근한다.

ref 배열이 원본 배열과 같은 순서를 보장하지는 않는다는 점에 유의해야 한다.

## 함수 ref

문자열 키 대신, `ref` 속성을 함수에 바인딩할 수도 있다. 함수는 컴포넌트가 갱신될 때마다 호출되며, 요소 참조를 어디에 저장할지 완전한 자유를 준다. 함수는 첫 인자로 요소 참조를 받는다.

```html
<input :ref="(el) => { /* el을 속성이나 ref에 할당 */ }">
```

ref 이름 문자열 대신 함수를 넘기려면 동적 `:ref` 바인딩을 쓴다. 요소가 언마운트되면 인자는 `null`이 된다. 인라인 함수 대신 메서드를 쓸 수도 있다.

## 이 노트가 펼치지 않은 것

TypeScript로 템플릿 ref와 컴포넌트 템플릿 ref에 타입을 붙이는 절. 해당 내용은 TypeScript 노트에서 요약한다.
