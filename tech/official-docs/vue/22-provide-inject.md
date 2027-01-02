# Provide / Inject

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/components/provide-inject.html

이 페이지는 Components Basics를 이미 읽었다고 가정한다.

## Prop 드릴링

부모에서 자식 컴포넌트로 데이터를 넘겨야 할 때는 보통 props를 쓴다. 그러나 큰 컴포넌트 트리가 있고, 깊게 중첩된 컴포넌트가 먼 조상 컴포넌트의 무언가를 필요로 하는 경우를 생각해 보자. props만으로는 같은 prop을 부모 체인 전체에 넘겨야 한다.

`<Footer>` 컴포넌트는 이 props에 전혀 관심이 없어도, `<DeepChild>`가 접근할 수 있게 선언하고 넘겨야 한다. 부모 체인이 더 길면 더 많은 컴포넌트가 영향을 받는다. 이것을 “props drilling”이라고 하며, 다루기 즐겁지 않다.

`provide`와 `inject`로 props drilling을 해결할 수 있다. 부모 컴포넌트는 모든 자손의 **의존성 제공자**가 될 수 있다. 자손 트리의 어떤 컴포넌트든, 얼마나 깊은지와 관계없이, 부모 체인 위쪽 컴포넌트가 제공한 의존성을 **주입**할 수 있다.

## Provide

컴포넌트의 자손에게 데이터를 제공하려면 `provide()` 함수를 쓴다.

```vue
<script setup>
import { provide } from 'vue'

provide(/* key */ 'message', /* value */ 'hello!')
</script>
```

`<script setup>`을 쓰지 않으면, `provide()`를 `setup()` 안에서 동기적으로 호출해야 한다.

`provide()` 함수는 인자 두 개를 받는다. 첫 인자는 **주입 키**이며, 문자열 또는 `Symbol`일 수 있다. 자손 컴포넌트는 주입 키로 주입할 값을 찾는다. 한 컴포넌트는 서로 다른 주입 키로 `provide()`를 여러 번 호출해 서로 다른 값을 제공할 수 있다.

둘째 인자는 제공되는 값이다. 값은 ref 같은 반응형 상태를 포함해 어떤 타입이든 될 수 있다.

```js
const count = ref(0)
provide('key', count)
```

반응형 값을 제공하면, 제공된 값을 쓰는 자손 컴포넌트가 제공자 컴포넌트와 반응형 연결을 맺을 수 있다.

Options API에서는 `provide` 옵션으로 자손에게 데이터를 제공한다.

```js
export default {
  provide: {
    message: 'hello!'
  }
}
```

`provide` 객체의 각 속성에서 키는 자식 컴포넌트가 주입할 올바른 값을 찾는 데 쓰이고, 값은 실제로 주입되는 것이다.

`data()`로 선언한 데이터처럼 인스턴스별 상태를 제공해야 하면, `provide`는 함수 값을 써야 한다.

```js
provide() {
  return {
    message: this.message
  }
}
```

다만 이것은 주입을 반응형으로 만들지 **않는다**. 반응형으로 만드는 방법은 아래에서 다룬다.

## 앱 수준 Provide

컴포넌트에서 데이터를 제공하는 것 외에, 앱 수준에서도 제공할 수 있다.

```js
const app = createApp({})
app.provide('message', 'hello!')
```

앱 수준 provide는 앱에서 그려지는 모든 컴포넌트에서 쓸 수 있다. 플러그인을 쓸 때 특히 유용하다. 플러그인은 보통 컴포넌트로 값을 제공할 수 없기 때문이다.

## Inject

조상 컴포넌트가 제공한 데이터를 주입하려면 `inject()` 함수를 쓴다.

```js
const message = inject('message')
```

여러 부모가 같은 키로 데이터를 제공하면, inject는 컴포넌트 부모 체인에서 가장 가까운 부모의 값으로 해석된다.

제공된 값이 ref이면, 그대로 주입되며 자동으로 풀리지 **않는다**. 주입하는 컴포넌트가 제공자 컴포넌트와의 반응성 연결을 유지하게 한다.

`<script setup>`을 쓰지 않으면, `inject()`는 `setup()` 안에서만 동기적으로 호출해야 한다.

Options API에서는 `inject` 옵션으로 조상이 제공한 데이터를 주입한다.

```js
export default {
  inject: ['message'],
  created() {
    console.log(this.message)
  }
}
```

주입은 컴포넌트 자신의 상태보다 **먼저** 해석되므로, `data()`에서 주입된 속성에 접근할 수 있다.

### 주입 별칭

Options API에서 `inject`에 배열 문법을 쓰면, 주입된 속성은 같은 키로 컴포넌트 인스턴스에 노출된다. 로컬 키가 주입 키와 같다.

다른 로컬 키로 속성을 주입하려면 `inject` 옵션에 객체 문법을 써야 한다.

```js
inject: {
  localMessage: {
    from: 'message'
  }
}
```

여기서 컴포넌트는 `"message"` 키로 제공된 속성을 찾은 뒤, `this.localMessage`로 노출한다.

### 주입 기본값

기본적으로 `inject`는 주입 키가 부모 체인 어딘가에서 제공된다고 가정한다. 키가 제공되지 않으면 런타임 경고가 난다.

선택적 제공자와 함께 주입 속성이 동작하게 하려면, props와 비슷하게 기본값을 선언해야 한다.

```js
const value = inject('message', 'default value')
```

경우에 따라 기본값을 함수를 호출하거나 새 클래스를 인스턴스화해 만들어야 할 수 있다. 선택적 값이 쓰이지 않을 때 불필요한 계산이나 부작용을 피하려면, 기본값을 만드는 팩토리 함수를 쓸 수 있다.

```js
const value = inject('key', () => new ExpensiveClass(), true)
```

셋째 매개변수는 기본값을 팩토리 함수로 다뤄야 함을 나타낸다.

Options API에서 주입의 기본값을 선언할 때는 객체 문법이 필요하다. 객체가 아닌 값 중 만들기 비싼 것, 또는 컴포넌트 인스턴스마다 고유해야 하는 것에는 팩토리 함수를 쓴다.

## 반응성과 함께 쓰기

반응형 provide / inject 값을 쓸 때는, 가능하면 반응형 상태의 변경을 **제공자** 안에 두는 것을 권한다. 제공된 상태와 가능한 변경이 같은 컴포넌트에 모여 있어, 나중에 유지하기 쉬워진다.

주입하는 컴포넌트에서 데이터를 갱신해야 할 때가 있을 수 있다. 그런 경우 상태 변경을 책임지는 함수를 제공하는 것을 권한다.

```js
const location = ref('North Pole')

function updateLocation() {
  location.value = 'South Pole'
}

provide('location', {
  location,
  updateLocation
})
```

주입하는 컴포넌트에서는 다음과 같이 쓴다.

```js
const { location, updateLocation } = inject('location')
```

마지막으로, `provide`로 넘긴 데이터를 주입하는 컴포넌트가 바꿀 수 없게 하려면 제공된 값을 `readonly()`로 감쌀 수 있다.

```js
provide('read-only-count', readonly(count))
```

Options API에서 주입을 제공자와 반응적으로 연결하려면, `computed()` 함수로 계산된 속성을 제공해야 한다.

```js
provide() {
  return {
    message: computed(() => this.message)
  }
}
```

`computed()` 함수는 보통 Composition API 컴포넌트에서 쓰지만, Options API의 특정 사용 사례를 보완하는 데도 쓸 수 있다.

## Symbol 키와 함께 쓰기

지금까지 예에서는 문자열 주입 키를 썼다. 의존성 제공자가 많은 큰 애플리케이션에서 일하거나, 다른 개발자가 쓸 컴포넌트를 작성한다면, 잠재적 충돌을 피하기 위해 Symbol 주입 키를 쓰는 것이 가장 좋다.

Symbol은 전용 파일에서 내보내는 것을 권한다.

```js
export const myInjectionKey = Symbol()
```

제공자에서는 `provide(myInjectionKey, { /* ... */ })`, 주입하는 쪽에서는 `inject(myInjectionKey)`를 쓴다. Options API에서는 계산된 속성 키 `[myInjectionKey]`와 `inject: { injected: { from: myInjectionKey } }`를 쓴다.

## 이 노트가 펼치지 않은 것

provide/inject 그림. Playground 실행 화면. TypeScript로 Provide / Inject에 타입을 붙이는 절.
