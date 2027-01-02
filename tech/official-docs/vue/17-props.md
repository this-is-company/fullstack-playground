# Props

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/components/props.html

이 페이지는 Components Basics를 이미 읽었다고 가정한다.

## Props 선언

Vue 컴포넌트는 props를 명시적으로 선언해야 한다. Vue가 컴포넌트에 전달된 외부 props 중 무엇을 fallthrough 속성으로 다룰지 알기 위해서다. fallthrough 속성은 전용 절에서 다룬다.

`<script setup>`을 쓰는 SFC에서는 `defineProps()` 매크로로 props를 선언할 수 있다.

```js
const props = defineProps(['foo'])
console.log(props.foo)
```

`<script setup>`이 아닌 컴포넌트에서는 `props` 옵션으로 props를 선언한다. `setup()`은 props를 첫 인자로 받는다. Options API에서는 props가 `this`에 노출된다.

`defineProps()`에 넘기는 인자는 `props` 옵션에 주는 값과 같다. 두 선언 스타일은 같은 props 옵션 API를 공유한다.

문자열 배열로 props를 선언하는 것 외에 객체 문법도 쓸 수 있다.

```js
defineProps({
  title: String,
  likes: Number
})
```

객체 선언 문법에서 각 속성의 키는 prop 이름이고, 값은 기대 타입의 생성자 함수여야 한다. 이것은 컴포넌트를 문서화할 뿐 아니라, 다른 개발자가 잘못된 타입을 넘기면 브라우저 콘솔에서 경고한다.

TypeScript와 `<script setup>`을 쓰면 순수 타입 주석으로 props를 선언할 수도 있다.

```ts
defineProps<{
  title?: string
  likes?: number
}>()
```

## 반응형 props 구조 분해

Vue의 반응성 시스템은 속성 접근을 바탕으로 상태 사용을 추적한다. 예를 들어 계산된 getter나 감시자에서 `props.foo`에 접근하면, `foo` prop이 의존성으로 추적된다.

```js
const { foo } = defineProps(['foo'])

watchEffect(() => {
  // 3.5 이전에는 한 번만 실행
  // 3.5 이상에서는 "foo" prop이 바뀔 때 다시 실행
  console.log(foo)
})
```

3.4 이하 버전에서 `foo`는 실제 상수이며 절대 바뀌지 않는다. 3.5 이상에서는 같은 `<script setup>` 블록의 코드가 `defineProps`에서 구조 분해한 변수에 접근하면, Vue 컴파일러가 `props.`를 자동으로 앞에 붙인다. 따라서 위 코드는 `props.foo`에 접근하는 것과 같다.

또한 JavaScript의 네이티브 기본값 문법으로 props의 기본값을 선언할 수 있다. 타입 기반 props 선언을 쓸 때 특히 유용하다.

```ts
const { foo = 'hello' } = defineProps<{ foo?: string }>()
```

IDE에서 구조 분해한 props와 일반 변수를 시각적으로 더 구분하고 싶다면, Vue VS Code 확장이 구조 분해한 props의 인레이 힌트를 켜는 설정을 제공한다.

### 구조 분해한 props를 함수에 넘기기

구조 분해한 prop을 함수에 넘기면, 예를 들어 `watch(foo, ...)`는 기대한 대로 동작하지 않는다. `watch(props.foo, ...)`와 같아서, 반응형 데이터 소스 대신 값을 `watch`에 넘기기 때문이다. Vue 컴파일러는 이런 경우를 잡아 경고를 낸다.

일반 prop을 `watch(() => props.foo, ...)`로 감시하듯, 구조 분해한 prop도 getter로 감싸 감시할 수 있다.

```js
watch(() => foo, /* ... */)
```

반응성을 유지한 채 구조 분해한 prop을 외부 함수에 넘겨야 할 때도 이 방법을 권한다.

```js
useComposable(() => foo)
```

외부 함수는 제공된 prop의 변화를 추적해야 할 때, 예를 들어 계산된 속성이나 감시자 getter에서, getter를 호출하거나 `toValue`로 정규화할 수 있다.

## Prop 전달 세부

### Prop 이름 대소문자

긴 prop 이름은 camelCase로 선언한다. 속성 키로 쓸 때 따옴표가 필요 없고, 유효한 JavaScript 식별자라서 템플릿 식에서 바로 참조할 수 있기 때문이다.

자식 컴포넌트에 props를 넘길 때도 기술적으로는 camelCase를 쓸 수 있다. DOM 안의 템플릿은 예외다. 다만 관례는 HTML 속성에 맞춰 모든 경우에 kebab-case를 쓰는 것이다.

```html
<MyComponent greeting-message="hello" />
```

컴포넌트 태그에는 가능하면 PascalCase를 쓴다. Vue 컴포넌트를 네이티브 요소와 구별해 템플릿 가독성을 높이기 때문이다. props를 넘길 때 camelCase를 쓸 실질적 이득은 그만큼 크지 않으므로, 각 언어의 관례를 따른다.

### 정적 prop과 동적 prop

지금까지는 props를 정적 값으로 넘기는 예를 보았다.

```html
<BlogPost title="My journey with Vue" />
```

`v-bind` 또는 `:` 단축형으로 동적으로 할당하는 예도 보았다.

```html
<BlogPost :title="post.title" />
<BlogPost :title="post.title + ' by ' + post.author.name" />
```

### 여러 값 타입 전달

위 두 예는 문자열 값을 넘기지만, prop에는 어떤 타입의 값이든 넘길 수 있다.

숫자, 불리언, 배열, 객체는 정적이어도 `v-bind`가 필요하다. Vue에게 이것이 문자열이 아니라 JavaScript 식이라고 알려 주기 위해서다.

```html
<BlogPost :likes="42" />
<BlogPost :is-published="false" />
<BlogPost :comment-ids="[234, 266, 273]" />
<BlogPost :author="{ name: 'Veronica', company: 'Veridian Dynamics' }" />
```

값 없이 prop을 포함하면 `true`를 뜻한다.

```html
<BlogPost is-published />
```

### 객체로 여러 속성 바인딩

객체의 모든 속성을 props로 넘기려면, 인자 없는 `v-bind`(`:prop-name`이 아니라 `v-bind`)를 쓸 수 있다.

```html
<BlogPost v-bind="post" />
```

이는 다음과 같다.

```html
<BlogPost :id="post.id" :title="post.title" />
```

### 바인딩을 합칠 때의 병합 동작

같은 컴포넌트에서 `v-bind`를 명시적 바인딩과 함께 쓰면, Vue는 내부에서 `mergeProps()`를 호출해 합친다. 병합 전략은 키 타입에 따라 다르다.

- 일반 props — 마지막 값이 이긴다. `<BlogPost title="foo" v-bind="{ title: 'bar' }" />`에서 `title`은 `'bar'`다.
- 이벤트 리스너 — `v-bind` 객체로 리스너를 넘길 때는 `onEventName` 키 관례를 쓴다. 같은 이벤트의 모든 핸들러가 호출된다.
- `class`와 `style`은 비슷한 병합 전략을 따른다.

전체 병합 규칙은 `mergeProps()` API 레퍼런스에 있다.

## 단방향 데이터 흐름

모든 props는 자식 속성과 부모 속성 사이에 아래로만 가는 단방향 바인딩을 만든다. 부모 속성이 갱신되면 자식으로 내려가지만, 반대 방향은 아니다. 자식 컴포넌트가 부모 상태를 실수로 바꾸는 일을 막아, 앱의 데이터 흐름을 이해하기 어렵게 만들지 않는다.

또한 부모 컴포넌트가 갱신될 때마다 자식 컴포넌트의 모든 props가 최신 값으로 새로 고쳐진다. 자식 컴포넌트 안에서 prop을 바꾸려 하면 안 된다. 바꾸면 Vue가 콘솔에 경고한다.

```js
const props = defineProps(['foo'])
props.foo = 'bar' // 경고, props는 읽기 전용
```

prop을 바꾸고 싶어지는 경우는 보통 두 가지다.

1. prop이 초기 값을 넘기는 데 쓰이고, 자식 컴포넌트는 이후 그 값을 지역 데이터 속성으로 쓰고 싶다. 이 경우 prop을 초기 값으로 쓰는 지역 데이터 속성을 정의하는 것이 가장 좋다. 이후의 prop 갱신과는 연결이 끊긴다.

```js
const props = defineProps(['initialCounter'])
const counter = ref(props.initialCounter)
```

2. prop이 변환이 필요한 원시 값으로 전달된다. 이 경우 prop 값을 쓰는 계산된 속성을 정의하는 것이 가장 좋다.

```js
const normalizedSize = computed(() => props.size.trim().toLowerCase())
```

### 객체 / 배열 prop 변경

객체와 배열이 props로 전달되면, 자식 컴포넌트는 prop 바인딩을 바꿀 수 없지만 객체나 배열의 중첩 속성은 바꿀 수 있다. JavaScript에서 객체와 배열은 참조로 전달되고, Vue가 그런 변경을 막는 것은 비합리적으로 비싸기 때문이다.

이런 변경의 주된 단점은, 자식 컴포넌트가 부모에게 분명하지 않은 방식으로 부모 상태에 영향을 줄 수 있어 나중에 데이터 흐름을 추론하기 어려워질 수 있다는 점이다. 부모와 자식이 설계상 강하게 결합된 경우가 아니면 이런 변경을 피하는 것이 모범 사례다. 대부분의 경우 자식은 이벤트를 발생시켜 부모가 변경을 수행하게 해야 한다.

## Prop 검증

컴포넌트는 이미 본 타입처럼 props에 대한 요구 사항을 지정할 수 있다. 요구 사항이 맞지 않으면 Vue가 브라우저의 JavaScript 콘솔에 경고한다. 다른 사람이 쓰도록 만든 컴포넌트를 개발할 때 특히 유용하다.

prop 검증을 지정하려면, 문자열 배열 대신 검증 요구 사항이 있는 객체를 `defineProps()` 매크로 또는 `props` 옵션에 줄 수 있다.

```js
defineProps({
  propA: Number,
  propB: [String, Number],
  propC: {
    type: String,
    required: true
  },
  propD: {
    type: [String, null],
    required: true
  },
  propE: {
    type: Number,
    default: 100
  },
  propF: {
    type: Object,
    default(rawProps) {
      return { message: 'hello' }
    }
  },
  propG: {
    validator(value, props) {
      return ['success', 'warning', 'danger'].includes(value)
    }
  },
  propH: {
    type: Function,
    default() {
      return 'Default function'
    }
  }
})
```

추가 세부:

- `required: true`가 지정되지 않으면 모든 props는 기본적으로 선택이다.
- `Boolean`이 아닌 선택 prop이 없으면 값은 `undefined`다.
- 없는 `Boolean` prop은 `false`로 캐스팅된다. `default`를 지정해 바꿀 수 있다. 예를 들어 `default: undefined`로 두면 Boolean이 아닌 prop처럼 동작한다.
- `default` 값이 지정되면, 해석된 prop 값이 `undefined`일 때 쓰인다. prop이 없는 경우와 명시적 `undefined` 값이 전달된 경우를 모두 포함한다.

prop 검증이 실패하면, 개발 빌드를 쓸 때 Vue가 콘솔 경고를 낸다.

타입 기반 props 선언을 쓰면, Vue는 타입 주석을 동등한 런타임 prop 선언으로 최대한 컴파일한다. 예를 들어 `defineProps<{ msg: string }>()`는 `{ msg: { type: String, required: true } }`로 컴파일된다.

props는 컴포넌트 인스턴스가 만들어지기 전에 검증되므로, `default`나 `validator` 함수 안에서는 `data`, `computed` 같은 인스턴스 속성을 쓸 수 없다.

`defineProps()` 인자 안의 코드는 `<script setup>`에서 선언한 다른 변수에 접근할 수 없다. 컴파일될 때 식 전체가 바깥 함수 범위로 옮겨지기 때문이다.

객체나 배열의 기본값은 팩토리 함수에서 반환해야 한다. 함수는 컴포넌트가 받은 원시 props를 인자로 받는다. Function 타입의 기본값은 팩토리가 아니라, 기본값으로 쓰일 함수다. 커스텀 validator의 둘째 인자로 전체 props가 전달되는 것은 3.4 이상이다.

### 런타임 타입 검사

`type`은 다음 네이티브 생성자 중 하나일 수 있다.

- `String`
- `Number`
- `Boolean`
- `Array`
- `Object`
- `Date`
- `Function`
- `Symbol`
- `Error`

또한 `type`은 커스텀 클래스나 생성자 함수일 수도 있으며, 단언은 `instanceof` 검사로 이뤄진다.

### Nullable 타입

타입이 필수이지만 null을 허용하면, `null`을 포함한 배열 문법을 쓸 수 있다.

```js
defineProps({
  id: {
    type: [String, null],
    required: true
  }
})
```

배열 문법 없이 `type`이 그냥 `null`이면 어떤 타입이든 허용한다.

## 불리언 캐스팅

`Boolean` 타입의 props는 네이티브 불리언 속성의 동작을 흉내 내는 특별한 캐스팅 규칙을 가진다. `disabled`를 `Boolean`으로 선언한 컴포넌트는 다음과 같이 쓸 수 있다.

```html
<!-- :disabled="true"를 넘기는 것과 같다 -->
<MyComponent disabled />

<!-- :disabled="false"를 넘기는 것과 같다 -->
<MyComponent />
```

prop이 여러 타입을 허용하도록 선언되면, `Boolean`의 캐스팅 규칙도 적용된다. 다만 `String`과 `Boolean`이 모두 허용될 때 예외가 있다. Boolean 캐스팅 규칙은 Boolean이 String보다 앞에 올 때만 적용된다.

```js
// disabled는 true로 캐스팅된다
defineProps({ disabled: [Boolean, Number] })
defineProps({ disabled: [Boolean, String] })
defineProps({ disabled: [Number, Boolean] })

// disabled는 빈 문자열(disabled="")로 해석된다
defineProps({ disabled: [String, Boolean] })
```

## 이 노트가 펼치지 않은 것

TypeScript로 컴포넌트 props에 타입을 붙이는 절의 전체. `mergeProps()` API 레퍼런스.
