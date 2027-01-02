# 컴포넌트 이벤트

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/components/events.html

이 페이지는 Components Basics를 이미 읽었다고 가정한다.

## 이벤트 발생과 듣기

컴포넌트는 템플릿 식에서, 예를 들어 `v-on` 핸들러에서, 내장 `$emit` 메서드로 커스텀 이벤트를 직접 발생시킬 수 있다.

```html
<button @click="$emit('someEvent')">Click Me</button>
```

`$emit()` 메서드는 컴포넌트 인스턴스에서도 `this.$emit()`으로 쓸 수 있다.

부모는 `v-on`으로 들을 수 있다.

```html
<MyComponent @some-event="callback" />
```

컴포넌트 이벤트 리스너에도 `.once` 수정자가 지원된다.

컴포넌트와 props처럼, 이벤트 이름도 자동 대소문자 변환을 제공한다. camelCase 이벤트를 발생시켜도, 부모에서는 kebab-case 리스너로 들을 수 있다. props 대소문자와 마찬가지로, 템플릿에서는 kebab-case 이벤트 리스너를 권한다.

네이티브 DOM 이벤트와 달리, 컴포넌트가 발생시킨 이벤트는 버블링하지 않는다. 직접적인 자식 컴포넌트가 발생시킨 이벤트만 들을 수 있다. 형제나 깊게 중첩된 컴포넌트 사이에 통신이 필요하면, 외부 이벤트 버스나 전역 상태 관리 솔루션을 쓴다.

## 이벤트 인자

이벤트와 함께 특정 값을 발생시키는 것이 유용할 때가 있다. 예를 들어 글자를 얼마나 키울지 `<MyButton>` 컴포넌트가 맡게 하고 싶을 수 있다. 그런 경우 `$emit`에 추가 인자를 넘겨 이 값을 제공할 수 있다.

```html
<button @click="$emit('increaseBy', 1)">
  Increase by 1
</button>
```

부모에서 이벤트를 들을 때는 인라인 화살표 함수를 리스너로 써서 이벤트 인자에 접근할 수 있다.

```html
<MyButton @increase-by="(n) => count += n" />
```

이벤트 핸들러가 메서드이면, 값은 그 메서드의 첫 매개변수로 전달된다.

```js
function increaseCount(n) {
  count.value += n
}
```

이벤트 이름 뒤에 `$emit()`에 넘긴 모든 추가 인자는 리스너로 전달된다. 예를 들어 `$emit('foo', 1, 2, 3)`이면 리스너 함수는 인자 세 개를 받는다.

## 발생 이벤트 선언

컴포넌트는 `defineEmits()` 매크로 또는 `emits` 옵션으로 발생시킬 이벤트를 명시적으로 선언할 수 있다.

```vue
<script setup>
defineEmits(['inFocus', 'submit'])
</script>
```

템플릿에서 쓰던 `$emit` 메서드는 컴포넌트의 `<script setup>` 절 안에서는 접근할 수 없지만, `defineEmits()`는 대신 쓸 수 있는 동등한 함수를 반환한다.

```js
const emit = defineEmits(['inFocus', 'submit'])

function buttonClick() {
  emit('submit')
}
```

`defineEmits()` 매크로는 함수 안에서 쓸 수 없고, 위 예처럼 `<script setup>` 안에 바로 두어야 한다.

`<script setup>` 대신 명시적 `setup` 함수를 쓰면, 이벤트는 `emits` 옵션으로 선언해야 하며, `emit` 함수는 `setup()` 컨텍스트에 노출된다. setup 컨텍스트의 다른 속성과 마찬가지로 `emit`은 안전하게 구조 분해할 수 있다.

`emits` 옵션과 `defineEmits()` 매크로는 객체 문법도 지원한다. TypeScript를 쓰면 인자에 타입을 붙일 수 있고, 발생시킨 이벤트의 페이로드를 런타임에 검증할 수 있다.

TypeScript와 `<script setup>`을 쓰면 순수 타입 주석으로 발생 이벤트를 선언할 수도 있다.

선택 사항이지만, 컴포넌트가 어떻게 동작해야 하는지 더 잘 문서화하려면 발생시키는 모든 이벤트를 정의하는 것을 권한다. 또한 Vue가 알려진 리스너를 fallthrough 속성에서 제외하게 해, 서드파티 코드가 수동으로 보낸 DOM 이벤트로 생기는 예외 경우를 피한다.

네이티브 이벤트(예: `click`)가 `emits` 옵션에 정의되면, 리스너는 이제 컴포넌트가 발생시킨 `click` 이벤트만 듣고, 네이티브 `click` 이벤트에는 더 이상 반응하지 않는다.

## 이벤트 검증

prop 타입 검증과 비슷하게, 발생 이벤트는 배열 문법 대신 객체 문법으로 정의하면 검증할 수 있다.

검증을 더하려면, 이벤트에 `$emit` / `emit` 호출에 전달된 인자를 받아 이벤트가 유효한지 나타내는 불리언을 반환하는 함수를 할당한다.

```js
const emit = defineEmits({
  click: null,

  submit: ({ email, password }) => {
    if (email && password) {
      return true
    } else {
      console.warn('Invalid submit event payload!')
      return false
    }
  }
})
```

## 이 노트가 펼치지 않은 것

TypeScript로 컴포넌트 emits에 타입을 붙이는 절의 전체.
