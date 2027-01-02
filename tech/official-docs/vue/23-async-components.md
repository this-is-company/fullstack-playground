# 비동기 컴포넌트

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/components/async.html

## 기본 사용

큰 애플리케이션에서는 앱을 더 작은 덩어리로 나누고, 필요할 때만 서버에서 컴포넌트를 불러와야 할 수 있다. 이를 위해 Vue에는 `defineAsyncComponent` 함수가 있다.

```js
import { defineAsyncComponent } from 'vue'

const AsyncComp = defineAsyncComponent(() => {
  return new Promise((resolve, reject) => {
    // 서버에서 컴포넌트를 불러온다
    resolve(/* 불러온 컴포넌트 */)
  })
})
```

`defineAsyncComponent`는 Promise를 반환하는 로더 함수를 받는다. 서버에서 컴포넌트 정의를 가져오면 Promise의 `resolve` 콜백을 호출해야 한다. 불러오기가 실패했음을 나타내려고 `reject(reason)`을 호출할 수도 있다.

ES 모듈 동적 import도 Promise를 반환하므로, 대부분의 경우 `defineAsyncComponent`와 함께 쓴다. Vite와 webpack 같은 번들러도 이 문법을 지원하고 번들 분할 지점으로 쓰므로, Vue SFC를 가져오는 데 쓸 수 있다.

```js
const AsyncComp = defineAsyncComponent(() =>
  import('./components/MyComponent.vue')
)
```

결과 `AsyncComp`는 페이지에 실제로 그려질 때만 로더 함수를 호출하는 감싸개 컴포넌트다. 또한 안쪽 컴포넌트에 props와 슬롯을 그대로 전달하므로, 지연 로딩을 이루면서 원래 컴포넌트를 매끄럽게 대체하는 데 비동기 감싸개를 쓸 수 있다.

일반 컴포넌트와 마찬가지로, 비동기 컴포넌트는 `app.component()`로 전역 등록할 수 있다. 지역 등록할 때도 `defineAsyncComponent`를 쓸 수 있다. `<script setup>`에서는 부모 컴포넌트 안에서 직접 정의할 수도 있다.

```js
const AdminPage = defineAsyncComponent(() =>
  import('./components/AdminPageComponent.vue')
)
```

## 로딩과 오류 상태

비동기 연산에는 로딩과 오류 상태가 필연적으로 따른다. `defineAsyncComponent()`는 고급 옵션으로 이 상태를 다루는 것을 지원한다.

```js
const AsyncComp = defineAsyncComponent({
  loader: () => import('./Foo.vue'),
  loadingComponent: LoadingComponent,
  delay: 200,
  errorComponent: ErrorComponent,
  timeout: 3000
})
```

로딩 컴포넌트가 제공되면, 안쪽 컴포넌트를 불러오는 동안 먼저 표시된다. 로딩 컴포넌트가 보이기 전 기본 지연은 200ms다. 빠른 네트워크에서는 즉시 로딩 상태가 너무 빨리 바뀌어 깜빡임처럼 보일 수 있기 때문이다.

오류 컴포넌트가 제공되면, 로더 함수가 반환한 Promise가 거부될 때 표시된다. 요청이 너무 오래 걸릴 때 오류 컴포넌트를 보여 주도록 timeout을 지정할 수도 있다. timeout의 기본값은 Infinity다.

## 지연 하이드레이션

이 절은 서버 사이드 렌더링을 쓸 때만 해당한다.

Vue 3.5 이상에서 비동기 컴포넌트는 하이드레이션 전략을 제공해 언제 하이드레이션할지 제어할 수 있다.

- Vue는 여러 내장 하이드레이션 전략을 제공한다. 쓰지 않으면 트리 셰이킹되도록, 이 내장 전략은 각각 가져와야 한다.
- 설계는 유연성을 위해 의도적으로 저수준이다. 컴파일러 문법 설탕은 나중에 코어나 Vue 프레임워크 같은 상위 솔루션 위에 만들어질 수 있다.

### 유휴 시 하이드레이션

`requestIdleCallback`으로 하이드레이션한다.

```js
import { defineAsyncComponent, hydrateOnIdle } from 'vue'

const AsyncComp = defineAsyncComponent({
  loader: () => import('./Comp.vue'),
  hydrate: hydrateOnIdle(/* 선택적으로 최대 timeout */)
})
```

### 보일 때 하이드레이션

`IntersectionObserver`로 요소가 보일 때 하이드레이션한다.

```js
hydrate: hydrateOnVisible()
```

observer용 옵션 객체를 선택적으로 넘길 수 있다. 예: `hydrateOnVisible({ rootMargin: '100px' })`.

### 미디어 쿼리 시 하이드레이션

지정한 미디어 쿼리가 맞을 때 하이드레이션한다.

```js
hydrate: hydrateOnMediaQuery('(max-width:500px)')
```

### 상호작용 시 하이드레이션

컴포넌트 요소에서 지정한 이벤트가 발생할 때 하이드레이션한다. 하이드레이션을 일으킨 이벤트는 하이드레이션이 끝난 뒤에도 다시 재생된다.

```js
hydrate: hydrateOnInteraction('click')
```

여러 이벤트 타입의 목록일 수도 있다. 예: `hydrateOnInteraction(['wheel', 'mouseover'])`.

### 커스텀 전략

커스텀 전략은 `HydrationStrategy` 타입의 함수다. `hydrate`와 `forEachElement`를 받는다. `forEachElement`는 컴포넌트의 하이드레이션되지 않은 DOM의 모든 루트 요소를 순회하는 헬퍼다. 루트가 단일 요소가 아니라 fragment일 수 있기 때문이다. 준비되면 `hydrate`를 호출한다. 필요하면 teardown 함수를 반환할 수 있다.

## Suspense와 함께 쓰기

비동기 컴포넌트는 `<Suspense>` 내장 컴포넌트와 함께 쓸 수 있다. `<Suspense>`와 비동기 컴포넌트의 상호작용은 `<Suspense>` 전용 장에 문서화되어 있다.

## 이 노트가 펼치지 않은 것

`defineAsyncComponent` API 레퍼런스의 서명 전체. SSR 가이드의 하이드레이션 세부.
