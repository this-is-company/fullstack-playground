# 반응성 기초

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/essentials/reactivity-fundamentals.html

이 페이지와 가이드의 많은 뒤 장은 Options API와 Composition API의 내용이 다르다. 공식 사이트에서는 왼쪽 사이드바 위쪽의 API Preference로 전환한다. 이 노트는 두 스타일을 함께 적는다.

## 반응형 상태 선언

### Options API: `data`

Options API에서는 `data` 옵션으로 컴포넌트의 반응형 상태를 선언한다. 옵션 값은 객체를 반환하는 함수여야 한다. Vue는 새 컴포넌트 인스턴스를 만들 때 이 함수를 호출하고, 반환된 객체를 반응성 시스템으로 감싼다. 이 객체의 최상위 속성은 컴포넌트 인스턴스에 프록시된다. 메서드와 생명주기 훅 안의 `this`가 그 인스턴스다.

```js
export default {
  data() {
    return {
      count: 1
    }
  },
  mounted() {
    console.log(this.count) // => 1
    this.count = 2
  }
}
```

이 인스턴스 속성은 인스턴스가 처음 만들어질 때만 추가되므로, `data` 함수가 반환하는 객체에 모두 들어 있어야 한다. 원하는 값이 아직 없으면 `null`, `undefined` 또는 다른 자리 표시 값을 쓴다.

`data`에 넣지 않고 `this`에 새 속성을 직접 더할 수는 있다. 다만 이렇게 더한 속성은 반응형 갱신을 일으키지 못한다.

Vue는 컴포넌트 인스턴스로 자체 내장 API를 노출할 때 `$` 접두사를 쓴다. 내부 속성에는 `_` 접두사를 예약한다. 최상위 `data` 속성 이름에 이 두 문자로 시작하는 이름을 쓰지 말아야 한다.

Vue 3에서 데이터는 JavaScript Proxy로 반응형이 된다. Vue 2에서 온 사용자는 다음 경우를 알아야 한다.

```js
export default {
  data() {
    return {
      someObject: {}
    }
  },
  mounted() {
    const newObject = {}
    this.someObject = newObject

    console.log(newObject === this.someObject) // false
  }
}
```

할당한 뒤 `this.someObject`에 접근하면, 값은 원래 `newObject`의 반응형 프록시다. Vue 2와 달리 원래 `newObject`는 그대로 남고 반응형이 되지 않는다. 반응형 상태는 항상 `this`의 속성으로 접근해야 한다.

### Composition API: `ref()`

Composition API에서 반응형 상태를 선언하는 권장 방법은 `ref()` 함수다.

```js
import { ref } from 'vue'

const count = ref(0)
```

`ref()`는 인자를 받아 `.value` 속성이 있는 ref 객체로 감싸 반환한다.

```js
const count = ref(0)

console.log(count) // { value: 0 }
console.log(count.value) // 0

count.value++
console.log(count.value) // 1
```

컴포넌트 템플릿에서 ref를 쓰려면, 컴포넌트의 `setup()` 함수에서 선언하고 반환한다.

```js
import { ref } from 'vue'

export default {
  setup() {
    const count = ref(0)
    return {
      count
    }
  }
}
```

```html
<div>{{ count }}</div>
```

템플릿에서 ref를 쓸 때 `.value`를 붙일 필요는 없다. 편의를 위해 템플릿 안에서는 ref가 자동으로 풀린다. 몇 가지 예외가 있다.

이벤트 핸들러에서 ref를 바로 바꿀 수도 있다.

```html
<button @click="count++">
  {{ count }}
</button>
```

더 복잡한 논리는 같은 범위에 ref를 바꾸는 함수를 선언하고, 상태와 함께 메서드로 노출한다. JavaScript에서는 `.value`가 필요하다.

노출한 메서드는 이벤트 핸들러로 쓸 수 있다.

### `<script setup>`

`setup()`으로 상태와 메서드를 수동으로 노출하는 일은 장황할 수 있다. 단일 파일 컴포넌트를 쓰면 `<script setup>`으로 단순화할 수 있다.

```vue
<script setup>
import { ref } from 'vue'

const count = ref(0)

function increment() {
  count.value++
}
</script>

<template>
  <button @click="increment">
    {{ count }}
  </button>
</template>
```

`<script setup>`에서 선언한 최상위 import, 변수, 함수는 같은 컴포넌트의 템플릿에서 자동으로 쓸 수 있다. 템플릿을 같은 범위에 선언된 JavaScript 함수처럼 생각하면 된다.

가이드의 나머지는 Composition API 코드 예에 주로 SFC와 `<script setup>` 문법을 쓴다. SFC를 쓰지 않으면 `setup()` 옵션으로 Composition API를 쓸 수 있다.

### 왜 ref인가

일반 변수 대신 `.value`가 있는 ref가 필요한 이유는 Vue 반응성 시스템의 동작과 관련 있다. 템플릿에서 ref를 쓰고 나중에 값을 바꾸면, Vue가 변화를 감지하고 DOM을 갱신한다. 이것은 의존성 추적 기반 반응성 시스템으로 가능하다. 컴포넌트가 처음 그려질 때 Vue는 렌더 중에 쓰인 모든 ref를 추적한다. 나중에 ref가 바뀌면, 그것을 추적하던 컴포넌트의 다시 그리기를 일으킨다.

표준 JavaScript에서는 일반 변수의 접근이나 변경을 감지할 방법이 없다. 그러나 getter와 setter로 객체 속성의 get과 set을 가로챌 수는 있다. `.value` 속성은 ref가 접근되거나 바뀌었을 때 Vue가 감지할 기회를 준다. 내부에서 Vue는 getter에서 추적을, setter에서 알림을 한다. 개념적으로 ref는 다음과 같은 객체로 생각할 수 있다.

```js
// 의사 코드이며 실제 구현이 아니다
const myRef = {
  _value: 0,
  get value() {
    track()
    return this._value
  },
  set value(newValue) {
    this._value = newValue
    trigger()
  }
}
```

ref의 또 다른 좋은 점은, 일반 변수와 달리 함수에 ref를 넘겨도 최신 값과 반응성 연결을 유지한다는 것이다. 복잡한 논리를 재사용 가능한 코드로 옮길 때 특히 유용하다. 반응성 시스템은 Reactivity in Depth 절에서 더 다룬다.

## 메서드 선언

Options API에서 컴포넌트 인스턴스에 메서드를 더하려면 `methods` 옵션을 쓴다. 원하는 메서드를 담은 객체여야 한다.

```js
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
    this.increment()
  }
}
```

Vue는 `methods`의 `this` 값을 자동으로 묶어 항상 컴포넌트 인스턴스를 가리키게 한다. 메서드가 이벤트 리스너나 콜백으로 쓰여도 올바른 `this`를 유지한다. `methods`를 정의할 때 화살표 함수를 쓰지 말아야 한다. Vue가 적절한 `this`를 묶지 못하기 때문이다.

컴포넌트 인스턴스의 다른 속성과 마찬가지로, `methods`는 템플릿에서 접근할 수 있다. 템플릿에서는 주로 이벤트 리스너로 쓴다.

## 깊은 반응성

Vue에서 상태는 기본적으로 깊게 반응형이다. 중첩 객체나 배열을 바꿔도 변화가 감지된다.

```js
this.obj.nested.count++
this.obj.arr.push('baz')
```

ref는 깊게 중첩된 객체, 배열, `Map` 같은 JavaScript 내장 자료구조를 포함해 어떤 값이든 담을 수 있다. ref는 값을 깊게 반응형으로 만든다.

```js
const obj = ref({
  nested: { count: 0 },
  arr: ['foo', 'bar']
})

function mutateDeeply() {
  obj.value.nested.count++
  obj.value.arr.push('baz')
}
```

원시 값이 아닌 값은 `reactive()`로 반응형 프록시가 된다. 얕은 ref로 깊은 반응성을 끌 수도 있다. 얕은 ref에서는 `.value` 접근만 반응성으로 추적된다. 큰 객체의 관찰 비용을 피하거나, 내부 상태를 외부 라이브러리가 관리하는 경우에 성능 최적화로 쓸 수 있다.

## DOM 갱신 시점

반응형 상태를 바꾸면 DOM이 자동으로 갱신된다. 다만 DOM 갱신은 동기적으로 적용되지 않는다. Vue는 갱신 주기의 “다음 틱”까지 버퍼링해, 상태 변경이 몇 번이든 각 컴포넌트가 한 번만 갱신되게 한다.

상태 변경 뒤 DOM 갱신이 끝나기를 기다리려면 전역 API `nextTick()`을 쓴다.

```js
import { nextTick } from 'vue'

async function increment() {
  count.value++
  await nextTick()
  // 이제 DOM이 갱신되었다
}
```

## `reactive()`

반응형 상태를 선언하는 다른 방법은 `reactive()` API다. 내부 값을 특수 객체로 감싸는 ref와 달리, `reactive()`는 객체 자체를 반응형으로 만든다.

```js
import { reactive } from 'vue'

const state = reactive({ count: 0 })
```

```html
<button @click="state.count++">
  {{ state.count }}
</button>
```

반응형 객체는 JavaScript Proxy이며 일반 객체처럼 동작한다. 차이는 Vue가 반응형 객체의 모든 속성 접근과 변경을 가로채 반응성 추적과 알림을 할 수 있다는 점이다.

`reactive()`는 객체를 깊게 변환한다. 중첩 객체도 접근할 때 `reactive()`로 감싸진다. ref 값이 객체일 때 `ref()` 내부에서도 호출된다. 얕은 ref와 비슷하게, 깊은 반응성을 끄는 `shallowReactive()` API도 있다.

### 반응형 프록시와 원본

`reactive()`가 반환하는 값은 원본 객체의 Proxy이며, 원본 객체와 같지 않다.

```js
const raw = {}
const proxy = reactive(raw)

console.log(proxy === raw) // false
```

반응형인 것은 프록시뿐이다. 원본 객체를 바꿔도 갱신이 일어나지 않는다. Vue 반응성 시스템을 다룰 때는 상태의 프록시 버전만 쓰는 것이 모범 사례다.

프록시에 일관되게 접근하도록, 같은 객체에 `reactive()`를 호출하면 항상 같은 프록시를 반환하고, 기존 프록시에 `reactive()`를 호출하면 그 프록시 자체를 반환한다. 이 규칙은 중첩 객체에도 적용된다. 깊은 반응성 때문에 반응형 객체 안의 중첩 객체도 프록시다.

### `reactive()`의 한계

1. 값 타입이 제한된다. 객체 타입(객체, 배열, `Map`, `Set` 같은 컬렉션 타입)에만 동작한다. `string`, `number`, `boolean` 같은 원시 타입은 담을 수 없다.
2. 객체 전체를 바꿀 수 없다. Vue의 반응성 추적은 속성 접근으로 동작하므로, 반응형 객체에 대한 같은 참조를 항상 유지해야 한다. 첫 참조와의 반응성 연결이 끊어지므로 반응형 객체를 쉽게 “교체”할 수 없다.
3. 구조 분해에 친화적이지 않다. 반응형 객체의 원시 타입 속성을 지역 변수로 구조 분해하거나, 그 속성을 함수에 넘기면 반응성 연결이 끊긴다. 반응성을 유지하려면 객체 전체를 넘겨야 한다.

이런 한계 때문에, 반응형 상태를 선언하는 기본 API로는 `ref()`를 권한다.

## ref 풀기의 추가 세부

### 반응형 객체의 속성으로

ref는 반응형 객체의 속성으로 접근하거나 바꿀 때 자동으로 풀린다. 일반 속성처럼 동작한다.

```js
const count = ref(0)
const state = reactive({
  count
})

console.log(state.count) // 0

state.count = 1
console.log(count.value) // 1
```

기존 ref에 연결된 속성에 새 ref를 할당하면 이전 ref를 대체한다. ref 풀기는 깊은 반응형 객체 안에 중첩되었을 때만 일어난다. 얕은 반응형 객체의 속성으로 접근할 때는 적용되지 않는다.

### 배열과 컬렉션의 예외

반응형 객체와 달리, 반응형 배열의 원소나 `Map` 같은 네이티브 컬렉션 타입의 원소로 ref에 접근할 때는 풀기가 없다. `books[0].value`, `map.get('count').value`처럼 `.value`가 필요하다.

### 템플릿에서 풀 때의 예외

템플릿에서 ref 풀기는, 그 ref가 템플릿 렌더 컨텍스트의 최상위 속성일 때만 적용된다. `count`와 `object`는 최상위이지만 `object.id`는 아니다.

```js
const count = ref(0)
const object = { id: ref(1) }
```

`{{ count + 1 }}`은 기대한 대로 동작하지만, `{{ object.id + 1 }}`은 그렇지 않다. 식을 평가할 때 `object.id`가 풀리지 않고 ref 객체로 남아, 결과는 `[object Object]1`이 된다. 고치려면 `id`를 최상위 속성으로 구조 분해한다.

텍스트 보간(`{{ }}`)의 최종 평가 값이 ref이면 풀린다. `{{ object.id }}`는 `1`을 그린다. 이것은 텍스트 보간의 편의 기능이며 `{{ object.id.value }}`와 같다.

## 상태를 가진 메서드

Options API에서 이벤트 핸들러를 디바운스하는 등, 메서드 함수를 동적으로 만들어야 할 때가 있다. 디바운스된 함수는 경과 시간에 대한 내부 상태를 유지하므로 상태를 가진다. 여러 컴포넌트 인스턴스가 같은 디바운스 함수를 공유하면 서로 간섭한다.

각 인스턴스의 디바운스 함수를 독립시키려면, `created` 생명주기 훅에서 디바운스 버전을 만든다. 컴포넌트가 제거될 때 `unmounted`에서 타이머를 취소하는 것도 좋다.

## 이 노트가 펼치지 않은 것

Playground와 CodePen 실행 화면. `nextTick`, `shallowRef`, `shallowReactive`의 API 레퍼런스 세부. Reactivity in Depth의 저수준 설명은 추가 주제 노트에서 다룬다.
