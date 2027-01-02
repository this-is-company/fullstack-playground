# 목록 렌더링

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/essentials/list.html

## `v-for`

`v-for` 지시어로 배열을 바탕으로 항목 목록을 그릴 수 있다. `v-for`는 `item in items` 형태의 특수 문법이 필요하다. `items`는 원본 데이터 배열이고, `item`은 순회 중인 배열 원소의 별칭이다.

```html
<li v-for="item in items">
  {{ item.message }}
</li>
```

`v-for` 범위 안에서 템플릿 식은 부모 범위의 모든 속성에 접근할 수 있다. `v-for`는 현재 항목의 인덱스를 위한 선택적 두 번째 별칭도 지원한다.

```html
<li v-for="(item, index) in items">
  {{ parentMessage }} - {{ index }} - {{ item.message }}
</li>
```

`v-for`의 변수 범위는 다음 JavaScript와 비슷하다.

```js
items.forEach((item, index) => {
  console.log(parentMessage, item.message, index)
})
```

`v-for` 값이 `forEach` 콜백의 함수 서명과 맞는 것을 볼 수 있다. 함수 인자를 구조 분해하듯, `v-for`의 항목 별칭도 구조 분해할 수 있다.

```html
<li v-for="{ message } in items">
  {{ message }}
</li>

<li v-for="({ message }, index) in items">
  {{ message }} {{ index }}
</li>
```

중첩 `v-for`의 범위도 중첩 함수와 비슷하다. 각 `v-for` 범위는 부모 범위에 접근할 수 있다.

`in` 대신 `of`를 구분자로 써서 JavaScript의 이터레이터 문법에 더 가깝게 쓸 수도 있다.

```html
<div v-for="item of items"></div>
```

## 객체와 함께 쓰는 `v-for`

`v-for`로 객체의 속성을 순회할 수도 있다. 순회 순서는 객체에 `Object.values()`를 호출한 결과를 따른다.

```html
<li v-for="value in myObject">
  {{ value }}
</li>
```

속성 이름(키)을 위한 두 번째 별칭도 줄 수 있다. 인덱스용 세 번째 별칭도 줄 수 있다.

```html
<li v-for="(value, key) in myObject">
  {{ key }}: {{ value }}
</li>

<li v-for="(value, key, index) in myObject">
  {{ index }}. {{ key }}: {{ value }}
</li>
```

## 범위와 함께 쓰는 `v-for`

`v-for`는 정수도 받을 수 있다. 이 경우 `1...n` 범위를 바탕으로 템플릿을 그 횟수만큼 반복한다.

```html
<span v-for="n in 10">{{ n }}</span>
```

여기서 `n`은 `0`이 아니라 `1`에서 시작한다.

## `<template>`의 `v-for`

템플릿 `v-if`와 비슷하게, `<template>` 태그에 `v-for`를 써서 여러 요소의 블록을 그릴 수 있다.

```html
<ul>
  <template v-for="item in items">
    <li>{{ item.msg }}</li>
    <li class="divider" role="presentation"></li>
  </template>
</ul>
```

## `v-if`와 함께 쓰는 `v-for`

같은 노드에 있으면 `v-if`가 `v-for`보다 우선순위가 높다. 그래서 `v-if` 조건은 `v-for` 범위의 변수에 접근하지 못한다.

```html
<!-- 인스턴스에 "todo" 속성이 없어 오류가 난다 -->
<li v-for="todo in todos" v-if="!todo.isComplete">
  {{ todo.name }}
</li>
```

`v-for`를 감싸는 `<template>` 태그로 옮기면 해결된다. 더 명시적이기도 하다.

```html
<template v-for="todo in todos">
  <li v-if="!todo.isComplete">
    {{ todo.name }}
  </li>
</template>
```

암시적 우선순위 때문에 같은 요소에 `v-if`와 `v-for`를 함께 쓰는 것은 권하지 않는다. 이렇게 쓰고 싶어지는 흔한 경우는 두 가지다.

- 목록의 항목을 거를 때. 이 경우 `users`를 걸러진 목록을 반환하는 계산된 속성(예: `activeUsers`)으로 바꾼다.
- 목록을 숨겨야 할 때 그리지 않으려 할 때. 이 경우 `v-if`를 컨테이너 요소(`ul`, `ol`)로 옮긴다.

## `key`로 상태 유지

Vue가 `v-for`로 그린 요소 목록을 갱신할 때, 기본은 “제자리 패치” 전략이다. 데이터 항목의 순서가 바뀌면, 항목 순서에 맞게 DOM 요소를 옮기는 대신 각 요소를 제자리에서 패치해 그 인덱스에 그려져야 할 내용을 반영한다.

이 기본 모드는 효율적이지만, 목록 렌더 출력이 자식 컴포넌트 상태나 임시 DOM 상태(예: 폼 입력 값)에 의존하지 않을 때만 맞다.

Vue가 각 노드의 정체를 추적하고, 기존 요소를 재사용하고 재정렬할 수 있게 힌트를 주려면, 각 항목에 고유한 `key` 속성을 줘야 한다.

```html
<div v-for="item in items" :key="item.id">
  <!-- content -->
</div>
```

`<template v-for>`를 쓸 때는 `key`를 `<template>` 컨테이너에 둔다.

```html
<template v-for="todo in todos" :key="todo.name">
  <li>{{ todo.name }}</li>
</template>
```

여기서 `key`는 `v-bind`로 묶는 특수 속성이다. 객체와 함께 `v-for`를 쓸 때의 속성 키 변수와 혼동하지 말아야 한다.

순회하는 DOM 내용이 단순하거나(컴포넌트나 상태를 가진 DOM 요소가 없음), 성능 이득을 위해 기본 동작에 의도적으로 기대는 경우가 아니면, 가능하면 `v-for`에 `key` 속성을 주라고 권한다.

`key` 바인딩은 원시 값, 즉 문자열과 숫자를 기대한다. 객체를 `v-for` 키로 쓰지 않는다. `key` 속성의 자세한 사용은 `key` API 문서를 본다.

## 컴포넌트와 함께 쓰는 `v-for`

이 절은 컴포넌트 지식을 가정한다.

일반 요소처럼 컴포넌트에 `v-for`를 직접 쓸 수 있다. `key`를 빼먹지 않는다.

```html
<MyComponent v-for="item in items" :key="item.id" />
```

다만 컴포넌트는 자기만의 격리된 범위를 가지므로, 이것만으로는 컴포넌트에 데이터가 자동으로 넘어가지 않는다. 순회한 데이터를 컴포넌트에 넘기려면 props도 써야 한다.

```html
<MyComponent
  v-for="(item, index) in items"
  :item="item"
  :index="index"
  :key="item.id"
/>
```

`item`을 컴포넌트에 자동으로 넣지 않는 이유는, 그렇게 하면 컴포넌트가 `v-for` 동작 방식에 강하게 묶이기 때문이다. 데이터가 어디서 오는지 명시하면 컴포넌트를 다른 상황에서도 재사용할 수 있다.

## 배열 변경 감지

### 변경 메서드

Vue는 반응형 배열의 변경 메서드가 호출되는 것을 감지하고 필요한 갱신을 일으킬 수 있다. 변경 메서드는 다음과 같다.

- `push()`
- `pop()`
- `shift()`
- `unshift()`
- `splice()`
- `sort()`
- `reverse()`

### 배열 교체

변경 메서드는 이름처럼 호출된 원래 배열을 바꾼다. 비교하면 `filter()`, `concat()`, `slice()` 같은 비변경 메서드는 원래 배열을 바꾸지 않고 항상 새 배열을 반환한다. 비변경 메서드를 쓸 때는 옛 배열을 새 배열로 교체해야 한다.

```js
items.value = items.value.filter((item) => item.message.match(/Foo/))
```

이렇게 하면 Vue가 기존 DOM을 버리고 목록 전체를 다시 그릴 것이라고 생각할 수 있지만, 그렇지 않다. Vue는 DOM 요소 재사용을 최대화하는 휴리스틱을 구현하므로, 겹치는 객체를 담은 다른 배열로 교체하는 일은 매우 효율적인 연산이다.

## 걸러지거나 정렬된 결과 표시

원래 데이터를 바꾸거나 재설정하지 않고, 배열의 걸러지거나 정렬된 버전을 보여 주고 싶을 때가 있다. 이 경우 걸러지거나 정렬된 배열을 반환하는 계산된 속성을 만들 수 있다.

```js
const evenNumbers = computed(() => {
  return numbers.value.filter((n) => n % 2 === 0)
})
```

```html
<li v-for="n in evenNumbers">{{ n }}</li>
```

계산된 속성이 불가능한 상황, 예를 들어 중첩 `v-for` 루프 안에서는 메서드를 쓸 수 있다.

계산된 속성 안에서 `reverse()`와 `sort()`를 쓸 때는 주의해야 한다. 이 두 메서드는 원래 배열을 바꾸므로, 계산된 getter에서 피해야 한다. 이 메서드를 호출하기 전에 원래 배열의 복사본을 만든다.

```js
return [...numbers].reverse()
```

## 이 노트가 펼치지 않은 것

Playground와 할 일 목록 예제의 실행 화면. `key` API 문서의 세부.
