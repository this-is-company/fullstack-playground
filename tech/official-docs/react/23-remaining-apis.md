# 나머지 React API

확인일: 2027-01-02

공식 출처:

- https://react.dev/reference/react/apis
- https://react.dev/reference/react/lazy
- https://react.dev/reference/react/memo
- https://react.dev/reference/react/startTransition
- https://react.dev/reference/react/use
- https://react.dev/reference/react/act
- https://react.dev/reference/react/addTransitionType
- https://react.dev/reference/react/cache
- https://react.dev/reference/react/cacheSignal
- https://react.dev/reference/react/captureOwnerStack
- https://react.dev/reference/react/experimental_taintObjectReference
- https://react.dev/reference/react/experimental_taintUniqueValue

`createContext`는 [17-reference-components-and-apis.md](17-reference-components-and-apis.md)에 있다. [Built-in React APIs](https://react.dev/reference/react/apis)가 적는 나머지 API의 사용법은 다음과 같다.

## lazy와 memo

[`lazy`](https://react.dev/reference/react/lazy)는 컴포넌트 코드를 처음 렌더할 때까지 불러오지 않게 한다.

```js
const MarkdownPreview = lazy(() => import('./MarkdownPreview.js'));
```

`lazy`는 컴포넌트 바깥에서 선언한다. `load`는 Promise나 thenable을 반환하는 함수다. React는 그 컴포넌트를 처음 렌더하려 할 때 `load`를 호출하고, 이행된 값의 `.default`를 컴포넌트로 렌더한다. Promise와 결과는 캐시되므로 `load`는 한 번만 호출된다. Promise가 거부되면 가장 가까운 Error Boundary가 처리하도록 거부 이유를 throw한다. 로딩 중에는 가장 가까운 `<Suspense>`의 `fallback`이 보인다.

[`memo`](https://react.dev/reference/react/memo)는 props가 같으면 컴포넌트 리렌더를 건너뛰게 한다.

```js
const MemoizedComponent = memo(SomeComponent, arePropsEqual?)
```

`arePropsEqual`은 이전 props와 다음 props를 받아, 같으면 `true`를 반환하는 선택 함수다. 기본 비교는 각 prop의 얕은 비교다. 컴포넌트가 같은 props로 다시 렌더되어도 결과가 같고, 그 리렌더가 비쌀 때 쓴다. React Compiler는 모든 컴포넌트에 `memo`와 같은 최적화를 자동으로 적용하므로, 수동 `memo`의 필요가 줄어든다고 레퍼런스가 적는다.

## startTransition과 addTransitionType

[`startTransition`](https://react.dev/reference/react/startTransition)은 UI의 일부를 백그라운드에서 렌더하게 한다. 상태 갱신을 Transition으로 표시한다.

```js
startTransition(() => {
  setTab('comments');
});
```

`startTransition`에 넘긴 함수 안의 상태 갱신은 긴급하지 않은 갱신이 된다. 입력처럼 바로 보여야 하는 갱신은 감싸지 않는다. 컴포넌트 안에서 pending 여부가 필요하면 `useTransition`을 쓴다.

[`addTransitionType`](https://react.dev/reference/react/addTransitionType)은 Transition의 원인을 지정한다. `<ViewTransition>`과 함께 쓴다.

```js
startTransition(() => {
  addTransitionType('my-transition-type');
  setState(newState);
});
```

`startTransition`이나 `useTransition`의 Action 안에서 호출한다. 같은 Transition에 여러 타입을 더할 수 있다. View Transition은 이 타입으로 다른 애니메이션을 고를 수 있다.

## use

[`use`](https://react.dev/reference/react/use)는 렌더 중에 Promise나 컨텍스트 같은 리소스를 읽게 한다.

```js
const value = use(resource);
```

컨텍스트를 넘기면 가장 가까운 제공자 값을 돌려준다. 제공자가 없으면 `createContext`의 기본값이다. `useContext`와 달리 `if`나 루프 안에서 호출할 수 있다. Server Component에서는 컨텍스트를 `use`로 읽지 않는다.

Promise를 넘기면 이행된 값을 읽고, Promise가 pending인 동안 컴포넌트는 suspend된다. 이름은 `use`이지만 Hook이 아니므로 조건과 루프에서 호출할 수 있다. Promise는 리렌더 사이에 같은 인스턴스가 재사용되도록 캐시해야 한다. 컴포넌트 안에서 매번 새 Promise를 만들면 suspend가 반복될 수 있다. `<Suspense>`로 감싸면 pending 동안 fallback이 보이고, 거부되면 가장 가까운 Error Boundary가 처리한다.

`browser()`가 돌려준 값을 `use`에 넘기면 서버 렌더 중에 그 컴포넌트를 브라우저 전용으로 표시할 수 있다.

## act, cache, cacheSignal, captureOwnerStack

[`act`](https://react.dev/reference/react/act)는 단언 전에 대기 중인 React 갱신을 적용하는 테스트 도우미다.

```js
await act(async () => {
  // render or update
});
```

렌더와 상호작용 코드를 `await act()`로 감싸면, 테스트가 브라우저에서 React가 동작하는 방식에 더 가깝게 실행된다. React Testing Library의 도우미는 `act`로 감싸져 있어 직접 쓰기보다 덜 장황하다고 페이지가 적는다.

[`cache`](https://react.dev/reference/react/cache)는 데이터 가져오기나 계산 결과를 캐시한다. React Server Components에서만 쓴다.

```js
const cachedFn = cache(fetchUser);
```

같은 인수에 대해 한 요청 동안 결과를 재사용한다. 인수는 `Object.is`로 비교한다. 캐시 수명이 끝나면 결과가 버려진다.

[`cacheSignal`](https://react.dev/reference/react/cacheSignal)은 `cache()`의 수명이 끝났는지 알게 한다.

```js
const signal = cacheSignal();
```

Server Component에서 가져오기를 취소할 때 쓴다. 캐시 수명이 끝나면 signal이 abort된다.

[`captureOwnerStack`](https://react.dev/reference/react/captureOwnerStack)은 개발 모드에서 현재 Owner Stack을 읽어 문자열로 돌려준다. 쓸 수 없으면 `null`이다. 오류 오버레이나 개발 도구가 어떤 컴포넌트가 이 코드를 렌더했는지 보여 줄 때 쓴다. 운영 빌드에서는 쓸 수 없다.

## 실험 taint API

두 API는 실험이며 안정 버전의 React에는 아직 없다고 페이지가 적는다. `react@experimental`로만 시험하고, 운영에는 쓰지 않는다. React Server Components 안에서만 쓸 수 있다.

- [`experimental_taintObjectReference`](https://react.dev/reference/react/experimental_taintObjectReference): 특정 객체 인스턴스가 Client Component로 넘어가지 않게 한다. `user` 객체처럼 민감한 필드를 담은 객체가 해당한다.
- [`experimental_taintUniqueValue`](https://react.dev/reference/react/experimental_taintUniqueValue): 비밀번호, 키, 토큰 같은 유일한 값이 Client Component로 넘어가지 않게 한다. `taintUniqueValue(errMessage, lifetime, value)` 형태이며, `lifetime`은 그 값이 묶인 객체의 수명이다.

## 이 노트에서 펼치지 않은 공식 페이지

- lazy, memo, use, cache의 Usage와 Troubleshooting 샌드박스 전체
- Suspense와 함께 쓰는 lazy의 나머지 예
- taint API의 나머지 예제
