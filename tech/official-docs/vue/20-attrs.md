# Fallthrough 속성

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/components/attrs.html

이 페이지는 Components Basics를 이미 읽었다고 가정한다.

## 속성 상속

“fallthrough 속성”은 컴포넌트에 전달되었지만, 받는 컴포넌트의 props나 emits에 명시적으로 선언되지 않은 속성 또는 `v-on` 이벤트 리스너다. 흔한 예는 `class`, `style`, `id` 속성이다.

컴포넌트가 루트 요소 하나를 그리면, fallthrough 속성은 루트 요소의 속성에 자동으로 더해진다. 예를 들어 `<MyButton>`의 템플릿이 다음과 같다고 하자.

```html
<button>Click Me</button>
```

부모가 이 컴포넌트를 다음과 같이 쓴다.

```html
<MyButton class="large" />
```

최종 렌더 DOM은 다음과 같다.

```html
<button class="large">Click Me</button>
```

여기서 `<MyButton>`은 `class`를 받는 prop으로 선언하지 않았다. 그래서 `class`는 fallthrough 속성으로 취급되어 `<MyButton>`의 루트 요소에 자동으로 더해진다.

### `class`와 `style` 병합

자식 컴포넌트의 루트 요소에 이미 `class`나 `style` 속성이 있으면, 부모에서 상속한 `class`와 `style` 값과 합쳐진다. 앞 예의 `<MyButton>` 템플릿을 다음과 같이 바꾸면,

```html
<button class="btn">Click Me</button>
```

최종 렌더 DOM은 `<button class="btn large">Click Me</button>`가 된다.

### `v-on` 리스너 상속

같은 규칙이 `v-on` 이벤트 리스너에도 적용된다.

```html
<MyButton @click="onClick" />
```

`click` 리스너는 `<MyButton>`의 루트 요소, 즉 네이티브 `<button>` 요소에 더해진다. 네이티브 `<button>`이 클릭되면 부모 컴포넌트의 `onClick` 메서드가 일어난다. 네이티브 `<button>`에 이미 `v-on`으로 묶인 `click` 리스너가 있으면, 두 리스너가 모두 일어난다.

### 중첩 컴포넌트 상속

컴포넌트가 다른 컴포넌트를 루트 노드로 그리면, 예를 들어 `<MyButton>`을 루트로 `<BaseButton>`을 그리도록 바꾸면, `<MyButton>`이 받은 fallthrough 속성은 `<BaseButton>`으로 자동 전달된다.

유의할 점:

1. 전달되는 속성에는 `<MyButton>`이 props로 선언한 속성, 또는 선언한 이벤트의 `v-on` 리스너는 포함되지 않는다. 선언한 props와 리스너는 `<MyButton>`이 “소비”한 것이다.
2. 전달된 속성은 `<BaseButton>`이 선언했다면 props로 받아들여질 수 있다.

## 속성 상속 끄기

컴포넌트가 속성을 자동으로 상속하지 않게 하려면, 컴포넌트 옵션에 `inheritAttrs: false`를 설정할 수 있다.

3.3부터는 `<script setup>`에서 `defineOptions`를 직접 쓸 수도 있다.

```vue
<script setup>
defineOptions({
  inheritAttrs: false
})
</script>
```

속성 상속을 끄는 흔한 경우는, 속성을 루트 노드가 아닌 다른 요소에 적용해야 할 때다. `inheritAttrs` 옵션을 `false`로 두면 fallthrough 속성을 어디에 적용할지 완전히 제어할 수 있다.

이 fallthrough 속성은 템플릿 식에서 `$attrs`로 직접 접근할 수 있다.

```html
<span>Fallthrough attributes: {{ $attrs }}</span>
```

`$attrs` 객체는 컴포넌트의 `props`나 `emits` 옵션이 선언하지 않은 모든 속성을 포함한다. 예를 들어 `class`, `style`, `v-on` 리스너 등이다.

몇 가지 참고:

- props와 달리, fallthrough 속성은 JavaScript에서 원래 대소문자를 유지한다. `foo-bar` 같은 속성은 `$attrs['foo-bar']`로 접근해야 한다.
- `@click` 같은 `v-on` 이벤트 리스너는 `$attrs.onClick` 아래의 함수로 객체에 노출된다.

앞 절의 `<MyButton>` 예에서, 스타일 목적으로 실제 `<button>` 요소를 추가 `<div>`로 감싸야 할 때가 있다.

```html
<div class="btn-wrapper">
  <button class="btn">Click Me</button>
</div>
```

`class`와 `v-on` 리스너 같은 모든 fallthrough 속성을 바깥 `<div>`가 아니라 안쪽 `<button>`에 적용하고 싶다. `inheritAttrs: false`와 `v-bind="$attrs"`로 이를 이룰 수 있다.

```html
<div class="btn-wrapper">
  <button class="btn" v-bind="$attrs">Click Me</button>
</div>
```

인자 없는 `v-bind`는 객체의 모든 속성을 대상 요소의 속성으로 묶는다는 점을 기억한다.

## 여러 루트 노드의 속성 상속

루트 노드가 하나인 컴포넌트와 달리, 루트 노드가 여러 개인 컴포넌트는 자동 속성 fallthrough 동작이 없다. `$attrs`를 명시적으로 묶지 않으면 런타임 경고가 난다.

```html
<CustomLayout id="custom-layout" @click="changeValue" />
```

`<CustomLayout>`에 다음과 같은 다중 루트 템플릿이 있으면, Vue가 fallthrough 속성을 어디에 적용할지 확신할 수 없어 경고가 난다.

```html
<header>...</header>
<main>...</main>
<footer>...</footer>
```

`$attrs`를 명시적으로 묶으면 경고가 억제된다.

```html
<header>...</header>
<main v-bind="$attrs">...</main>
<footer>...</footer>
```

## JavaScript에서 fallthrough 속성 접근

필요하면 `<script setup>`에서 `useAttrs()` API로 컴포넌트의 fallthrough 속성에 접근할 수 있다.

```js
import { useAttrs } from 'vue'

const attrs = useAttrs()
```

`<script setup>`을 쓰지 않으면, `attrs`는 `setup()` 컨텍스트의 속성으로 노출된다.

여기의 `attrs` 객체는 항상 최신 fallthrough 속성을 반영하지만, 성능상의 이유로 반응형이 아니다. 감시자로 변화를 관찰할 수 없다. 반응성이 필요하면 prop을 쓴다. 대안으로, 각 갱신에서 최신 `attrs`로 부작용을 수행하려면 `onUpdated()`를 쓸 수 있다.

Options API에서는 `$attrs` 인스턴스 속성으로 컴포넌트의 fallthrough 속성에 접근할 수 있다.

## 이 노트가 펼치지 않은 것

없음. 이 페이지의 사용 범위를 적었다.
