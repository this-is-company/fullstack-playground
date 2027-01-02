# Composables

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/reusability/composables.html

이 절은 Composition API의 기본 지식을 가정한다. Options API로만 Vue를 배워 왔다면, Composition API 기준의 Reactivity Fundamentals와 Lifecycle Hooks 장을 다시 읽는다.

## “Composable”이란

Vue 애플리케이션에서 “composable”은 Vue의 Composition API를 활용해 **상태가 있는 논리**를 캡슐화하고 재사용하는 함수다.

프론트엔드 애플리케이션을 만들 때는 흔한 작업을 위한 논리를 재사용해야 할 때가 많다. 예를 들어 여러 곳에서 날짜를 형식화해야 하므로, 그 일을 위한 재사용 함수를 추출한다. 이 형식화 함수는 **상태가 없는 논리**를 캡슐화한다. 입력을 받아 기대 출력을 즉시 반환한다. 상태가 없는 논리를 재사용하는 라이브러리는 많다. 예를 들어 lodash와 date-fns가 있다.

반대로 상태가 있는 논리는 시간에 따라 변하는 상태를 관리하는 일을 포함한다. 단순한 예는 페이지에서 현재 마우스 위치를 추적하는 것이다. 실제 시나리오에서는 터치 제스처나 데이터베이스 연결 상태처럼 더 복잡한 논리일 수도 있다.

## 마우스 추적 예

마우스 추적 기능을 Composition API로 컴포넌트 안에 직접 구현하면 다음과 같다. `ref`로 `x`, `y`를 두고, `mousemove`에서 `pageX`와 `pageY`를 갱신하며, `onMounted`에서 리스너를 붙이고 `onUnmounted`에서 떼어낸다.

```js
const x = ref(0)
const y = ref(0)

function update(event) {
  x.value = event.pageX
  y.value = event.pageY
}

onMounted(() => window.addEventListener('mousemove', update))
onUnmounted(() => window.removeEventListener('mousemove', update))
```

같은 논리를 여러 컴포넌트에서 재사용하려면, 논리를 외부 파일의 composable 함수로 추출할 수 있다.

```js
import { ref, onMounted, onUnmounted } from 'vue'

export function useMouse() {
  const x = ref(0)
  const y = ref(0)

  function update(event) {
    x.value = event.pageX
    y.value = event.pageY
  }

  onMounted(() => window.addEventListener('mousemove', update))
  onUnmounted(() => window.removeEventListener('mousemove', update))

  return { x, y }
}
```

컴포넌트에서는 `const { x, y } = useMouse()`로 쓴다. 관례상 composable 함수 이름은 `use`로 시작한다.

핵심 논리는 그대로이며, 외부 함수로 옮기고 노출할 상태를 반환하면 된다. 컴포넌트 안에서와 마찬가지로, composable에서도 Composition API 함수 전부를 쓸 수 있다. 같은 `useMouse()` 기능을 이제 어떤 컴포넌트에서든 쓸 수 있다.

composable의 더 흥미로운 부분은 중첩할 수 있다는 점이다. 한 composable 함수가 하나 이상의 다른 composable 함수를 호출할 수 있다. 컴포넌트로 애플리케이션 전체를 구성하듯, 작고 고립된 단위로 복잡한 논리를 구성할 수 있다. 이 패턴을 가능하게 하는 API 묶음을 Composition API라고 부른 이유이기도 하다.

DOM 이벤트 리스너를 붙이고 떼는 논리를 자체 composable로 추출할 수 있다.

```js
export function useEventListener(target, event, callback) {
  onMounted(() => target.addEventListener(event, callback))
  onUnmounted(() => target.removeEventListener(event, callback))
}
```

그러면 `useMouse()`는 `useEventListener(window, 'mousemove', ...)`를 쓰도록 단순화할 수 있다.

`useMouse()`를 호출하는 각 컴포넌트 인스턴스는 `x`와 `y` 상태의 자기 복사본을 만들므로 서로 간섭하지 않는다. 컴포넌트 사이에 공유 상태를 관리하려면 State Management 장을 본다.

## 비동기 상태 예

`useMouse()` composable은 인자를 받지 않는다. 인자를 쓰는 다른 예로, 비동기 데이터 가져오기를 본다. 보통 loading, success, error 상태를 다뤄야 한다. `data`와 `error` ref를 두고 fetch한 뒤, 템플릿에서 오류, 데이터, 로딩을 분기한다.

이 패턴을 데이터가 필요한 컴포넌트마다 반복하는 것은 번거롭다. composable로 추출한다.

```js
export function useFetch(url) {
  const data = ref(null)
  const error = ref(null)

  fetch(url)
    .then((res) => res.json())
    .then((json) => (data.value = json))
    .catch((err) => (error.value = err))

  return { data, error }
}
```

### 반응형 상태 받기

`useFetch()`는 정적인 URL 문자열을 입력으로 받아, fetch를 한 번만 하고 끝난다. URL이 바뀔 때마다 다시 가져오려면, 반응형 상태를 composable 함수에 넘기고, composable이 넘긴 상태를 쓰는 감시자를 만들게 해야 한다.

예를 들어 `useFetch()`는 ref를 받을 수 있어야 한다. getter 함수를 받을 수도 있다. props.id가 바뀔 때 다시 가져오려면 `useFetch(() => \`/posts/${props.id}\`)`처럼 쓴다.

기존 구현은 `watchEffect()`와 `toValue()` API로 고칠 수 있다.

```js
export function useFetch(url) {
  const data = ref(null)
  const error = ref(null)

  const fetchData = () => {
    data.value = null
    error.value = null

    fetch(toValue(url))
      .then((res) => res.json())
      .then((json) => (data.value = json))
      .catch((err) => (error.value = err))
  }

  watchEffect(() => {
    fetchData()
  })

  return { data, error }
}
```

`toValue()`는 3.3에서 추가된 API다. ref나 getter를 값으로 정규화하도록 설계되었다. 인자가 ref이면 ref의 값을 반환하고, 함수이면 함수를 호출해 반환값을 반환한다. 그 외에는 인자를 그대로 반환한다. `unref()`와 비슷하지만 함수를 특별히 다룬다.

`toValue(url)`는 `watchEffect` 콜백 **안에서** 호출한다. `toValue()` 정규화 중에 접근한 반응형 의존성이 감시자에 추적되도록 하기 위해서다.

이 버전의 `useFetch()`는 정적 URL 문자열, ref, getter를 받아 훨씬 유연해진다. watch effect는 즉시 실행되며, `toValue(url)` 동안 접근한 의존성을 추적한다. 추적된 의존성이 없으면(url이 이미 문자열인 경우) effect는 한 번만 실행되고, 추적된 의존성이 바뀌면 다시 실행된다.

## 관례와 모범 사례

### 이름

composable 함수는 `use`로 시작하는 camelCase 이름으로 짓는 것이 관례다.

### 입력 인자

composable은 반응성에 의존하지 않더라도 ref나 getter 인자를 받을 수 있다. 다른 개발자가 쓸 composable을 작성한다면, 입력 인자가 원시 값이 아니라 ref나 getter인 경우를 처리하는 것이 좋다. `toValue()` 유틸리티 함수가 이 목적에 도움이 된다.

입력이 ref나 getter일 때 composable이 반응형 effect를 만든다면, `watch()`로 ref / getter를 명시적으로 감시하거나, `watchEffect()` 안에서 `toValue()`를 호출해 제대로 추적되게 한다. 앞에서 다룬 `useFetch()` 구현이 ref, getter, 일반 값을 입력으로 받는 composable의 구체적인 예다.

### 반환값

composable에서 `reactive()`가 아니라 `ref()`만 써 온 것을 눈치챘을 것이다. 권하는 관례는 composable이 항상 여러 ref를 담은 일반, 비반응형 객체를 반환하는 것이다. 그러면 컴포넌트에서 구조 분해해도 반응성이 유지된다.

```js
const { x, y } = useMouse()
```

composable에서 반응형 객체를 반환하면, 그런 구조 분해는 composable 안의 상태와의 반응성 연결을 잃는다. ref는 그 연결을 유지한다.

composable에서 반환한 상태를 객체 속성으로 쓰고 싶으면, 반환 객체를 `reactive()`로 감싸 ref가 풀리게 할 수 있다. 템플릿에서는 `mouse.x`처럼 쓴다.

### 부작용

composable에서 DOM 이벤트 리스너 추가나 데이터 가져오기 같은 부작용을 수행하는 것은 괜찮지만, 다음 규칙을 주의한다.

- Server-Side Rendering(SSR)을 쓰는 애플리케이션이라면, DOM에 특화된 부작용은 `onMounted()`처럼 마운트 이후 생명주기 훅에서 수행한다. 이 훅은 브라우저에서만 호출되므로, 안쪽 코드가 DOM에 접근할 수 있음을 확신할 수 있다.
- 부작용은 `onUnmounted()`에서 정리한다. composable이 DOM 이벤트 리스너를 설정하면, `useMouse()` 예에서 본 것처럼 `onUnmounted()`에서 그 리스너를 제거해야 한다. `useEventListener()` 예처럼 이를 자동으로 해 주는 composable을 쓰는 것이 좋을 수 있다.

### 사용 제한

Composable은 `<script setup>` 또는 `setup()` 훅에서만 호출해야 한다. 이 맥락에서는 **동기적으로** 호출해야 한다. 경우에 따라 `onMounted()` 같은 생명주기 훅에서도 호출할 수 있다.

이 제한이 중요한 이유는, Vue가 현재 활성 컴포넌트 인스턴스를 판별할 수 있는 맥락이기 때문이다. 활성 컴포넌트 인스턴스에 접근해야 하는 이유는 다음과 같다.

1. 생명주기 훅을 그 인스턴스에 등록할 수 있다.
2. 감시자를 그 인스턴스에 연결해, 인스턴스가 언마운트될 때 해제해 메모리 누수를 막을 수 있다.

`<script setup>`은 `await`를 쓴 **뒤에도** composable을 호출할 수 있는 유일한 장소다. 컴파일러가 비동기 연산 뒤에 활성 인스턴스 컨텍스트를 자동으로 복원한다.

## 코드 구성을 위한 composable 추출

Composable은 재사용만이 아니라 코드 구성을 위해서도 추출할 수 있다. 컴포넌트의 복잡도가 커지면, 탐색하고 이해하기에 너무 큰 컴포넌트가 생길 수 있다. Composition API는 논리적 관심사에 따라 컴포넌트 코드를 더 작은 함수로 정리할 완전한 유연성을 준다.

어느 정도, 추출한 composable을 서로 이야기할 수 있는 컴포넌트 범위 서비스로 생각할 수 있다.

## Options API에서 composable 쓰기

Options API를 쓰면 composable은 `setup()` 안에서 호출해야 하고, 반환된 바인딩은 `this`와 템플릿에 노출되도록 `setup()`에서 반환해야 한다. `setup()`이 노출한 속성은 `mounted()` 등에서 `this`로 접근할 수 있다.

## 다른 기법과 비교

### Mixins와 비교

Vue 2에서 온 사용자는 컴포넌트 논리를 재사용 가능한 단위로 추출하는 `mixins` 옵션을 알 수 있다. mixins에는 세 가지 주요 단점이 있다.

1. **속성의 출처가 불분명하다.** 많은 mixin을 쓰면 어느 인스턴스 속성을 어느 mixin이 주입했는지 알기 어려워, 구현을 추적하고 컴포넌트 동작을 이해하기 어렵다. composable에 refs + 구조 분해 패턴을 권하는 이유도 이것이다. 소비하는 컴포넌트에서 속성의 출처가 분명해진다.
2. **네임스페이스 충돌.** 서로 다른 작성자의 여러 mixin이 같은 속성 키를 등록할 수 있어 네임스페이스 충돌이 날 수 있다. composable에서는 서로 다른 composable에서 키가 충돌하면 구조 분해한 변수의 이름을 바꿀 수 있다.
3. **암시적인 mixin 간 통신.** 서로 상호작용해야 하는 여러 mixin은 공유 속성 키에 의존해야 해서 암시적으로 결합된다. composable에서는 한 composable이 반환한 값을 다른 composable에 인자로 넘길 수 있다. 일반 함수와 같다.

위 이유로 Vue 3에서는 mixin 사용을 더 이상 권하지 않는다. 기능은 마이그레이션과 익숙함을 위해서만 유지된다.

### 렌더리스 컴포넌트와 비교

component slots 장에서 범위 있는 슬롯을 바탕으로 한 렌더리스 컴포넌트 패턴을 다뤘다. 같은 마우스 추적 데모를 렌더리스 컴포넌트로도 구현했다.

렌더리스 컴포넌트에 대한 composable의 주된 이점은, composable이 추가 컴포넌트 인스턴스 오버헤드를 일으키지 않는다는 점이다. 애플리케이션 전체에서 쓰면, 렌더리스 컴포넌트 패턴이 만드는 추가 컴포넌트 인스턴스 양이 눈에 띄는 성능 오버헤드가 될 수 있다.

순수한 논리를 재사용할 때는 composable을, 논리와 시각 레이아웃을 함께 재사용할 때는 컴포넌트를 쓰라고 권한다.

### React Hooks와 비교

React 경험이 있으면 커스텀 React hook과 매우 비슷해 보일 수 있다. Composition API는 부분적으로 React hook에서 영감을 받았고, Vue composable은 논리 구성 능력 면에서 React hook과 실제로 비슷하다. 그러나 Vue composable은 Vue의 세밀한 반응성 시스템을 바탕으로 하며, React hook의 실행 모델과는 근본적으로 다르다. 자세한 비교는 Composition API FAQ에서 다룬다.

## 이 노트가 펼치지 않은 것

Playground 링크. VueUse 라이브러리의 개별 composable. lodash, date-fns 문서. `mixins` API 레퍼런스 페이지.
