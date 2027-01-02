# 컴포넌트 v-model

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/components/v-model.html

## 기본 사용

`v-model`은 컴포넌트에 써서 양방향 바인딩을 구현할 수 있다.

Vue 3.4부터 이를 이루는 권장 방법은 `defineModel()` 매크로다.

```vue
<script setup>
const model = defineModel()

function update() {
  model.value++
}
</script>

<template>
  <div>Parent bound v-model is: {{ model }}</div>
  <button @click="update">Increment</button>
</template>
```

부모는 `v-model`로 값을 묶을 수 있다.

```html
<Child v-model="countModel" />
```

`defineModel()`이 반환하는 값은 ref다. 다른 ref처럼 접근하고 바꿀 수 있지만, 부모 값과 지역 값 사이의 양방향 바인딩으로 동작한다는 점이 다르다.

- `.value`는 부모가 `v-model`로 묶은 값과 맞춰진다.
- 자식이 바꾸면 부모가 묶은 값도 갱신된다.

이 ref를 네이티브 input 요소에 `v-model`로 묶을 수도 있어, 같은 `v-model` 사용을 제공하면서 네이티브 input 요소를 감싸기가 단순하다.

```vue
<script setup>
const model = defineModel()
</script>

<template>
  <input v-model="model" />
</template>
```

### 내부 동작

`defineModel`은 편의 매크로다. 컴파일러는 다음으로 확장한다.

- 지역 ref의 값이 맞춰지는, 이름이 `modelValue`인 prop
- 지역 ref의 값이 바뀔 때 발생시키는, 이름이 `update:modelValue`인 이벤트

3.4 이전에는 같은 자식 컴포넌트를 다음과 같이 구현했다.

```vue
<script setup>
const props = defineProps(['modelValue'])
const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <input
    :value="props.modelValue"
    @input="emit('update:modelValue', $event.target.value)"
  />
</template>
```

부모 컴포넌트의 `v-model="foo"`는 다음으로 컴파일된다.

```html
<Child
  :modelValue="foo"
  @update:modelValue="$event => (foo = $event)"
/>
```

훨씬 장황하지만, 내부에서 무슨 일이 일어나는지 이해하는 데 도움이 된다.

`defineModel`은 prop을 선언하므로, `defineModel`에 넘겨 바탕 prop의 옵션을 선언할 수 있다.

```js
const model = defineModel({ required: true })
const model = defineModel({ default: 0 })
```

`defineModel` prop에 `default` 값이 있고 부모 컴포넌트가 이 prop에 값을 주지 않으면, 부모와 자식 컴포넌트 사이에 어긋남이 생길 수 있다. 아래 예에서 부모의 `myRef`는 undefined이지만, 자식의 `model`은 1이다.

또한 `defineProps`와 `withDefaults`를 쓸 때처럼, 배열이나 객체 같은 변경 가능한 참조 타입의 기본값은 우연한 변경과 외부 부작용을 피하기 위해 `defineModel`에서도 함수로 감싸야 한다.

네이티브 요소에서 `v-model`이 어떻게 쓰이는지 다시 보면, `<input v-model="searchText" />`는 템플릿 컴파일러가 `:value`와 `@input`으로 확장한다.

컴포넌트에 쓰이면 `v-model`은 다음으로 확장된다.

```html
<CustomInput
  :model-value="searchText"
  @update:model-value="newValue => searchText = newValue"
/>
```

이것이 실제로 동작하려면 `<CustomInput>` 컴포넌트가 두 가지를 해야 한다.

1. 네이티브 `<input>` 요소의 `value` 속성을 `modelValue` prop에 묶는다.
2. 네이티브 `input` 이벤트가 발생하면 새 값으로 `update:modelValue` 커스텀 이벤트를 발생시킨다.

Options API에서는 `props: ['modelValue']`, `emits: ['update:modelValue']`를 두고, 템플릿에서 `:value="modelValue"`와 `@input="$emit('update:modelValue', $event.target.value)"`를 쓴다.

이 컴포넌트 안에서 `v-model`을 구현하는 다른 방법은 getter와 setter가 있는 쓰기 가능한 계산된 속성을 쓰는 것이다. `get`은 `modelValue` 속성을 반환하고, `set`은 해당 이벤트를 발생시켜야 한다.

## `v-model` 인자

컴포넌트의 `v-model`은 인자도 받을 수 있다.

```html
<MyComponent v-model:title="bookTitle" />
```

자식 컴포넌트에서는 `defineModel()`의 첫 인자로 문자열을 넘겨 해당 인자를 지원할 수 있다.

```js
const title = defineModel('title')
```

prop 옵션도 필요하면 모델 이름 뒤에 넘겨야 한다.

```js
const title = defineModel('title', { required: true })
```

이 경우 기본 `modelValue` prop과 `update:modelValue` 이벤트 대신, 자식 컴포넌트는 `title` prop을 기대하고 부모 값을 갱신하려면 `update:title` 이벤트를 발생시켜야 한다.

## 여러 `v-model` 바인딩

앞에서 배운 대로 특정 prop과 이벤트를 대상으로 하는 능력을 활용하면, 하나의 컴포넌트 인스턴스에 여러 `v-model` 바인딩을 만들 수 있다.

각 `v-model`은 컴포넌트에 추가 옵션 없이 서로 다른 prop과 맞춰진다.

```html
<UserName
  v-model:first-name="first"
  v-model:last-name="last"
/>
```

```js
const firstName = defineModel('firstName')
const lastName = defineModel('lastName')
```

## `v-model` 수정자 다루기

폼 입력 바인딩을 배울 때 `v-model`에 `.trim`, `.number`, `.lazy` 내장 수정자가 있다는 것을 보았다. 경우에 따라 커스텀 입력 컴포넌트의 `v-model`도 커스텀 수정자를 지원하게 하고 싶을 수 있다.

`v-model` 바인딩이 제공한 문자열의 첫 글자를 대문자로 만드는 커스텀 수정자 `capitalize`를 예로 만든다.

```html
<MyComponent v-model.capitalize="myText" />
```

컴포넌트 `v-model`에 붙은 수정자는 자식 컴포넌트에서 `defineModel()` 반환값을 다음과 같이 구조 분해해 접근할 수 있다.

```js
const [model, modifiers] = defineModel()
console.log(modifiers) // { capitalize: true }
```

수정자에 따라 값을 읽고 쓰는 방식을 조건부로 바꾸려면, `defineModel()`에 `get`과 `set` 옵션을 넘길 수 있다. 이 두 옵션은 모델 ref의 get / set에서 값을 받고, 변환된 값을 반환해야 한다.

```js
const [model, modifiers] = defineModel({
  set(value) {
    if (modifiers.capitalize) {
      return value.charAt(0).toUpperCase() + value.slice(1)
    }
    return value
  }
})
```

3.4 이전 또는 Options API에서는, 컴포넌트 `v-model`에 붙은 수정자가 `modelModifiers` prop으로 컴포넌트에 제공된다. 기본값은 빈 객체다. `v-model.capitalize="myText"`이면 `modelModifiers`는 `{ capitalize: true }`다. `modelModifiers` 객체의 키를 확인하고, 발생시키는 값을 바꾸는 핸들러를 작성할 수 있다.

### 인자가 있는 `v-model`의 수정자

인자와 수정자가 모두 있는 `v-model` 바인딩에서는, 생성되는 prop 이름이 `arg + "Modifiers"`다.

```html
<MyComponent v-model:title.capitalize="myText" />
```

해당하는 선언은 `props: ['title', 'titleModifiers']`, `emits: ['update:title']`이다.

여러 `v-model`에 서로 다른 인자와 수정자를 쓰는 예도 있다.

```html
<UserName
  v-model:first-name.capitalize="first"
  v-model:last-name.uppercase="last"
/>
```

```js
const [firstName, firstNameModifiers] = defineModel('firstName')
const [lastName, lastNameModifiers] = defineModel('lastName')
```

## 이 노트가 펼치지 않은 것

Playground 실행 화면.
