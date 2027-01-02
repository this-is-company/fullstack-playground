# 커스텀 지시어

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/reusability/custom-directives.html

## 소개

Vue 코어가 제공하는 기본 지시어(`v-model`, `v-show` 등) 외에도, Vue는 자기만의 커스텀 지시어를 등록할 수 있게 한다.

Vue에서 코드를 재사용하는 두 형태로 컴포넌트와 composable을 소개했다. 컴포넌트는 주 빌딩 블록이고, composable은 상태가 있는 논리를 재사용하는 데 초점을 둔다. 반면 커스텀 지시어는 주로, 일반 요소에 대한 저수준 DOM 접근이 필요한 논리를 재사용하기 위한 것이다.

커스텀 지시어는 컴포넌트와 비슷한 생명주기 훅을 담은 객체로 정의한다. 훅은 지시어가 묶인 요소를 받는다. Vue가 DOM에 삽입할 때 요소에 클래스를 더하는 지시어 예는 다음과 같다.

```js
const vHighlight = {
  mounted: (el) => {
    el.classList.add('is-highlight')
  }
}
```

템플릿에서는 `<p v-highlight>This sentence is important!</p>`처럼 쓴다.

`<script setup>`에서는 `v` 접두사로 시작하는 camelCase 변수를 커스텀 지시어로 쓸 수 있다. 위 예에서 `vHighlight`는 템플릿에서 `v-highlight`로 쓸 수 있다.

`<script setup>`을 쓰지 않으면, `directives` 옵션으로 커스텀 지시어를 등록할 수 있다. 지역 등록이다.

커스텀 지시어를 앱 수준에서 전역 등록하는 것도 흔하다.

```js
const app = createApp({})

app.directive('highlight', {
  /* ... */
})
```

`vue`의 `GlobalDirectives` 인터페이스를 확장하면 전역 커스텀 지시어에 타입을 붙일 수 있다. 세부는 TypeScript 가이드의 Typing Global Custom Directives를 본다.

## 언제 커스텀 지시어를 쓰는가

커스텀 지시어는 원하는 기능이 직접 DOM 조작으로만 이뤄질 수 있을 때만 써야 한다.

흔한 예는 요소에 포커스를 주는 `v-focus` 커스텀 지시어다. `mounted`에서 `el.focus()`를 호출한다.

이 지시어는 `autofocus` 속성보다 유용하다. 페이지 로드뿐 아니라 Vue가 요소를 동적으로 삽입할 때도 동작하기 때문이다.

가능할 때는 `v-bind` 같은 내장 지시어로 선언적으로 템플릿을 쓰는 것을 권한다. 더 효율적이고 서버 렌더링에 친화적이다.

## 지시어 훅

지시어 정의 객체는 여러 훅 함수를 제공할 수 있다. 모두 선택이다.

- `created(el, binding, vnode)`: 묶인 요소의 속성이나 이벤트 리스너가 적용되기 전에 호출된다.
- `beforeMount(el, binding, vnode)`: 요소가 DOM에 삽입되기 직전에 호출된다.
- `mounted(el, binding, vnode)`: 묶인 요소의 부모 컴포넌트와 그 모든 자식이 마운트되었을 때 호출된다.
- `beforeUpdate(el, binding, vnode, prevVnode)`: 부모 컴포넌트가 갱신되기 전에 호출된다.
- `updated(el, binding, vnode, prevVnode)`: 부모 컴포넌트와 그 모든 자식이 갱신된 뒤에 호출된다.
- `beforeUnmount(el, binding, vnode)`: 부모 컴포넌트가 언마운트되기 전에 호출된다.
- `unmounted(el, binding, vnode)`: 부모 컴포넌트가 언마운트되었을 때 호출된다.

### 훅 인자

지시어 훅에는 다음 인자가 넘어온다.

- `el`: 지시어가 묶인 요소. DOM을 직접 조작하는 데 쓸 수 있다.
- `binding`: 다음 속성을 담은 객체.
  - `value`: 지시어에 넘긴 값. `v-my-directive="1 + 1"`이면 값은 `2`다.
  - `oldValue`: 이전 값. `beforeUpdate`와 `updated`에서만 쓸 수 있다. 값이 바뀌었는지와 관계없이 쓸 수 있다.
  - `arg`: 지시어에 넘긴 인자가 있으면 그 값. `v-my-directive:foo`이면 `"foo"`다.
  - `modifiers`: 수정자가 있으면 담은 객체. `v-my-directive.foo.bar`이면 `{ foo: true, bar: true }`다.
  - `instance`: 지시어를 쓰는 컴포넌트의 인스턴스.
  - `dir`: 지시어 정의 객체.
- `vnode`: 묶인 요소를 나타내는 아래쪽 VNode.
- `prevVnode`: 이전 렌더의 묶인 요소를 나타내는 VNode. `beforeUpdate`와 `updated` 훅에서만 쓸 수 있다.

`<div v-example:foo.bar="baz">`를 쓰면, `binding`은 `arg: 'foo'`, `modifiers: { bar: true }`, `value`는 `baz`의 값, `oldValue`는 이전 갱신의 `baz` 값이 된다.

내장 지시어와 마찬가지로, 커스텀 지시어 인자는 동적일 수 있다. `<div v-example:[arg]="value"></div>`이면 컴포넌트 상태의 `arg` 속성에 따라 지시어 인자가 반응적으로 갱신된다.

`el`을 제외하고, 이 인자들은 읽기 전용으로 다루고 수정하지 않는다. 훅 사이에 정보를 공유해야 하면, 요소의 `dataset`을 통해 하는 것을 권한다.

## 함수 축약

커스텀 지시어가 `mounted`와 `updated`에서 같은 동작을 하고 다른 훅이 필요 없는 경우가 흔하다. 그런 경우 지시어를 함수로 정의할 수 있다.

```js
app.directive('color', (el, binding) => {
  el.style.color = binding.value
})
```

이 함수는 `mounted`와 `updated` 모두에서 호출된다.

## 객체 리터럴

지시어에 값이 여러 개 필요하면, JavaScript 객체 리터럴을 넘길 수도 있다. 지시어는 유효한 JavaScript 식이면 무엇이든 받을 수 있다.

```html
<div v-demo="{ color: 'white', text: 'hello!' }"></div>
```

## 컴포넌트에서의 사용

커스텀 지시어를 컴포넌트에 쓰는 것은 권하지 않는다. 컴포넌트에 루트 노드가 여러 개이면 예기치 않은 동작이 날 수 있다.

컴포넌트에 쓰면, 커스텀 지시어는 Fallthrough 속성과 비슷하게 항상 컴포넌트의 루트 노드에 적용된다.

컴포넌트는 루트 노드가 하나 이상일 수 있다. 다중 루트 컴포넌트에 적용되면 지시어는 무시되고 경고가 난다. 속성과 달리, 지시어는 `v-bind="$attrs"`로 다른 요소에 넘길 수 없다.

## 이 노트가 펼치지 않은 것

TypeScript로 전역 커스텀 지시어에 타입을 붙이는 절의 전체. `dataset`에 대한 MDN 문서. 내장 지시어 API 레퍼런스.
