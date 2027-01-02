# 템플릿 문법

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/essentials/template-syntax.html

Vue는 HTML 기반 템플릿 문법으로, 그려진 DOM을 컴포넌트 인스턴스의 데이터에 선언적으로 묶는다. 모든 Vue 템플릿은 명세를 지키는 브라우저와 HTML 파서가 해석할 수 있는, 문법적으로 유효한 HTML이다.

내부에서 Vue는 템플릿을 고도로 최적화된 JavaScript 코드로 컴파일한다. 반응성 시스템과 함께, 앱 상태가 바뀌면 다시 그릴 컴포넌트의 최소 개수와 DOM 조작의 최소량을 판단한다.

Virtual DOM 개념을 알고 JavaScript의 힘을 직접 쓰고 싶다면 템플릿 대신 렌더 함수를 쓸 수 있고, JSX도 선택적으로 지원한다. 다만 템플릿과 같은 수준의 컴파일 시점 최적화는 누리지 못한다고 문서가 적는다.

## 텍스트 보간

가장 기본적인 데이터 바인딩은 “Mustache” 문법, 즉 이중 중괄호를 쓰는 텍스트 보간이다.

```html
<span>Message: {{ msg }}</span>
```

mustache 태그는 해당 컴포넌트 인스턴스의 `msg` 속성 값으로 바뀐다. `msg` 속성이 바뀔 때마다 함께 갱신된다.

## 원시 HTML

이중 중괄호는 데이터를 HTML이 아니라 일반 텍스트로 해석한다. 실제 HTML을 출력하려면 `v-html` 지시어를 쓴다.

```html
<p>Using text interpolation: {{ rawHtml }}</p>
<p>Using v-html directive: <span v-html="rawHtml"></span></p>
```

`v-`로 시작하는 속성을 지시어라고 한다. Vue가 제공하는 특별한 속성이며, 그려진 DOM에 특별한 반응형 동작을 적용한다. `v-html`은 이 요소의 inner HTML을 현재 인스턴스의 `rawHtml` 속성과 맞추라는 뜻이다.

`span`의 내용은 `rawHtml` 속성 값으로 바뀌고, 일반 HTML로 해석된다. 데이터 바인딩은 무시된다. Vue는 문자열 기반 템플릿 엔진이 아니므로, `v-html`로 템플릿 조각을 조합할 수는 없다. UI 재사용과 조합의 기본 단위로는 컴포넌트를 권한다.

웹사이트에서 임의의 HTML을 동적으로 그리는 일은 XSS 취약점으로 이어지기 쉬워 매우 위험하다. `v-html`은 신뢰할 수 있는 내용에만 쓰고, 사용자가 준 내용에는 쓰지 말라고 문서가 경고한다.

## 속성 바인딩

mustache는 HTML 속성 안에서 쓸 수 없다. 대신 `v-bind` 지시어를 쓴다.

```html
<div v-bind:id="dynamicId"></div>
```

`v-bind`는 요소의 `id` 속성을 컴포넌트의 `dynamicId` 속성과 맞추라고 지시한다. 바인딩된 값이 `null` 또는 `undefined`이면, 그려진 요소에서 그 속성이 제거된다.

### 축약형

`v-bind`는 매우 자주 쓰이므로 전용 축약 문법이 있다.

```html
<div :id="dynamicId"></div>
```

`:`로 시작하는 속성은 일반 HTML과 달라 보일 수 있지만, 속성 이름에 유효한 문자이며 Vue가 지원하는 모든 브라우저가 올바르게 해석한다. 최종 렌더 마크업에는 나타나지 않는다. 축약형은 선택이지만, 뒤에서 쓰임을 더 알면 고마워하게 된다고 문서가 적는다. 가이드의 나머지 코드 예는 축약형을 쓴다.

### 같은 이름 축약

이 문법은 Vue 3.4 이상에서만 지원된다.

바인딩하는 JavaScript 값의 변수 이름과 속성 이름이 같으면, 속성 값을 생략해 더 줄일 수 있다.

```html
<!-- same as :id="id" -->
<div :id></div>

<!-- this also works -->
<div v-bind:id></div>
```

JavaScript에서 객체를 선언할 때의 속성 축약과 비슷하다.

### 불리언 속성

불리언 속성은 요소에 있는지로 참/거짓을 나타내는 속성이다. `disabled`가 가장 흔히 쓰이는 예다.

```html
<button :disabled="isButtonDisabled">Button</button>
```

`isButtonDisabled`가 참 같은 값이면 `disabled` 속성이 포함된다. 값이 빈 문자열이어도 `<button disabled="">`와 일관되게 포함된다. 그 밖의 거짓 같은 값이면 속성이 빠진다.

### 여러 속성 동적 바인딩

여러 속성을 나타내는 JavaScript 객체가 있으면, 인자 없는 `v-bind`로 한 요소에 묶을 수 있다.

```js
const objectOfAttrs = {
  id: 'container',
  class: 'wrapper',
  style: 'background-color:green'
}
```

```html
<div v-bind="objectOfAttrs"></div>
```

## JavaScript 식 사용

지금까지는 템플릿에서 단순한 속성 키만 묶었다. Vue는 모든 데이터 바인딩 안에서 JavaScript 식의 힘을 전부 지원한다.

```html
{{ number + 1 }}

{{ ok ? 'YES' : 'NO' }}

{{ message.split('').reverse().join('') }}

<div :id="`list-${id}`"></div>
```

이 식들은 현재 컴포넌트 인스턴스의 데이터 범위에서 JavaScript로 평가된다. Vue 템플릿에서 JavaScript 식을 쓸 수 있는 위치는 다음이다.

- 텍스트 보간(mustache) 안
- `v-`로 시작하는 특수 속성인 Vue 지시어의 속성 값

### 식만 가능

각 바인딩에는 식 하나만 넣을 수 있다. 식은 값으로 평가될 수 있는 코드 조각이다. 간단한 확인은 `return` 뒤에 쓸 수 있는지 보는 것이다. 다음는 동작하지 않는다.

```html
<!-- this is a statement, not an expression: -->
{{ var a = 1 }}

<!-- flow control won't work either, use ternary expressions -->
{{ if (ok) { return message } }}
```

### 함수 호출

바인딩 식 안에서 컴포넌트가 노출한 메서드를 호출할 수 있다.

```html
<time :title="toTitleDate(date)" :datetime="date">
  {{ formatDate(date) }}
</time>
```

바인딩 식 안에서 호출한 함수는 컴포넌트가 갱신될 때마다 호출되므로, 데이터를 바꾸거나 비동기 작업을 일으키는 등의 부작용이 없어야 한다.

### 제한된 전역 접근

템플릿 식은 샌드박스되어 있고, 제한된 전역 목록에만 접근한다. 목록은 `Math`, `Date`처럼 흔히 쓰는 내장 전역을 노출한다.

목록에 명시되지 않은 전역, 예를 들어 `window`에 사용자가 붙인 속성은 템플릿 식에서 접근할 수 없다. 다만 `app.config.globalProperties`에 추가하면 모든 Vue 식에 전역을 명시적으로 정의할 수 있다.

## 지시어

지시어는 `v-` 접두사가 붙은 특수 속성이다. Vue는 앞에서 소개한 `v-html`, `v-bind`를 포함해 여러 내장 지시어를 제공한다.

지시어 속성 값은 하나의 JavaScript 식이어야 한다. 예외는 `v-for`, `v-on`, `v-slot`이며, 각각 해당 절에서 다룬다. 지시어의 일은 식의 값이 바뀔 때 DOM에 반응적으로 갱신을 적용하는 것이다. `v-if`가 예다.

```html
<p v-if="seen">Now you see me</p>
```

`v-if`는 식 `seen`의 참거짓에 따라 `<p>` 요소를 넣거나 뺀다.

### 인자

일부 지시어는 지시어 이름 뒤의 콜론으로 표시하는 “인자”를 받을 수 있다. `v-bind`는 HTML 속성을 반응적으로 갱신한다.

```html
<a v-bind:href="url"> ... </a>

<!-- shorthand -->
<a :href="url"> ... </a>
```

여기서 `href`가 인자이며, `v-bind`에게 요소의 `href` 속성을 식 `url`의 값에 묶으라고 알려 준다. 축약형에서는 인자 앞의 부분, 즉 `v-bind:`가 `:` 한 글자로 줄어든다.

또 다른 예는 DOM 이벤트를 듣는 `v-on`이다.

```html
<a v-on:click="doSomething"> ... </a>

<!-- shorthand -->
<a @click="doSomething"> ... </a>
```

여기서 인자는 들을 이벤트 이름 `click`이다. `v-on`의 축약형은 `@`다.

### 동적 인자

JavaScript 식을 대괄호로 감싸 지시어 인자에 쓸 수도 있다.

```html
<a v-bind:[attributeName]="url"> ... </a>

<!-- shorthand -->
<a :[attributeName]="url"> ... </a>
```

`attributeName`은 JavaScript 식으로 동적으로 평가되고, 평가된 값이 최종 인자로 쓰인다. 컴포넌트 인스턴스에 값이 `"href"`인 데이터 속성 `attributeName`이 있으면, 이 바인딩은 `v-bind:href`와 같다.

마찬가지로 동적 인자로 동적 이벤트 이름에 핸들러를 묶을 수 있다.

```html
<a v-on:[eventName]="doSomething"> ... </a>

<!-- shorthand -->
<a @[eventName]="doSomething"> ... </a>
```

`eventName`의 값이 `"focus"`이면 `v-on:[eventName]`은 `v-on:focus`와 같다.

동적 인자는 `null`을 제외하고 문자열로 평가되어야 한다. 특수 값 `null`은 바인딩을 명시적으로 제거하는 데 쓸 수 있다. 그 밖의 문자열이 아닌 값은 경고를 일으킨다.

동적 인자 식에는 문법 제약이 있다. 공백과 따옴표 같은 문자는 HTML 속성 이름 안에서 유효하지 않기 때문이다. 다음은 유효하지 않다.

```html
<!-- This will trigger a compiler warning. -->
<a :['foo' + bar]="value"> ... </a>
```

복잡한 동적 인자가 필요하면 계산된 속성을 쓰는 편이 낫다.

DOM 안의 템플릿, 즉 HTML 파일에 직접 적은 템플릿을 쓸 때는 키 이름에 대문자를 쓰지 말아야 한다. 브라우저가 속성 이름을 소문자로 바꾸기 때문이다.

```html
<a :[someAttr]="value"> ... </a>
```

위는 DOM 안의 템플릿에서 `:[someattr]`로 바뀐다. 컴포넌트에 `someattr`이 아니라 `someAttr` 속성이 있으면 코드가 동작하지 않는다. 단일 파일 컴포넌트 안의 템플릿은 이 제약의 대상이 아니다.

### 수정자

수정자는 점으로 표시하는 특수 접미사로, 지시어를 특별한 방식으로 묶어야 함을 나타낸다. 예를 들어 `.prevent` 수정자는 발생한 이벤트에서 `event.preventDefault()`를 호출하라고 `v-on`에게 알린다.

```html
<form @submit.prevent="onSubmit">...</form>
```

`v-on`과 `v-model`의 다른 수정자 예는 해당 기능을 다룰 때 나온다.

## 이 노트가 펼치지 않은 것

지시어 전체 문법 그림. 내장 지시어 API 레퍼런스의 개별 페이지. 렌더 함수와 JSX의 본문.
