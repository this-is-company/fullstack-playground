# 조건부 렌더링

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/essentials/conditional.html

## `v-if`

`v-if` 지시어는 블록을 조건부로 그린다. 지시어의 식이 참 같은 값을 반환할 때만 블록이 그려진다.

```html
<h1 v-if="awesome">Vue is awesome!</h1>
```

## `v-else`

`v-else` 지시어로 `v-if`의 “else 블록”을 나타낼 수 있다.

```html
<button @click="awesome = !awesome">Toggle</button>

<h1 v-if="awesome">Vue is awesome!</h1>
<h1 v-else>Oh no 😢</h1>
```

`v-else` 요소는 `v-if` 또는 `v-else-if` 요소 바로 다음에 와야 한다. 그렇지 않으면 인식되지 않는다.

## `v-else-if`

`v-else-if`는 이름처럼 `v-if`의 “else if 블록”이다. 여러 번 이어 쓸 수도 있다.

```html
<div v-if="type === 'A'">
  A
</div>
<div v-else-if="type === 'B'">
  B
</div>
<div v-else-if="type === 'C'">
  C
</div>
<div v-else>
  Not A/B/C
</div>
```

`v-else`와 마찬가지로, `v-else-if` 요소는 `v-if` 또는 `v-else-if` 요소 바로 다음에 와야 한다.

## `<template>`의 `v-if`

`v-if`는 지시어이므로 하나의 요소에 붙여야 한다. 요소를 둘 이상 켜고 끄려면 `<template>` 요소에 `v-if`를 쓸 수 있다. `<template>`은 보이지 않는 감싸개 역할을 한다. 최종 렌더 결과에는 `<template>` 요소가 포함되지 않는다.

```html
<template v-if="ok">
  <h1>Title</h1>
  <p>Paragraph 1</p>
  <p>Paragraph 2</p>
</template>
```

`v-else`와 `v-else-if`도 `<template>`에 쓸 수 있다.

## `v-show`

요소를 조건부로 보여 주는 다른 방법은 `v-show` 지시어다. 사용법은 대체로 같다.

```html
<h1 v-show="ok">Hello!</h1>
```

차이는 `v-show`가 있는 요소는 항상 그려져 DOM에 남는다는 점이다. `v-show`는 요소의 CSS `display` 속성만 바꾼다.

`v-show`는 `<template>` 요소를 지원하지 않으며, `v-else`와도 동작하지 않는다.

## `v-if`와 `v-show`

`v-if`는 “진짜” 조건부 렌더링이다. 토글하는 동안 조건부 블록 안의 이벤트 리스너와 자식 컴포넌트가 제대로 파괴되고 다시 만들어지도록 보장한다.

`v-if`는 게으르기도 하다. 초기 렌더에서 조건이 거짓이면 아무 일도 하지 않는다. 조건이 처음 참이 되기 전까지 조건부 블록은 그려지지 않는다.

비교하면 `v-show`는 훨씬 단순하다. 초기 조건과 관계없이 요소는 항상 그려지고, CSS로 토글한다.

일반적으로 `v-if`는 토글 비용이 더 높고, `v-show`는 초기 렌더 비용이 더 높다. 무언가를 매우 자주 토글해야 하면 `v-show`를, 실행 중에 조건이 바뀔 가능성이 낮으면 `v-if`를 권한다.

## `v-for`와 함께 쓰는 `v-if`

같은 요소에 `v-if`와 `v-for`를 함께 쓰면 `v-if`가 먼저 평가된다. 자세한 내용은 목록 렌더링 가이드를 본다.

암시적 우선순위 때문에 같은 요소에 `v-if`와 `v-for`를 함께 쓰는 것은 권하지 않는다.

## 이 노트가 펼치지 않은 것

Playground 실행 화면. 목록 렌더링 가이드의 `v-for`와 `v-if` 세부.
