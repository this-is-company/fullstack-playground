# React 내장 Hook 사용법

확인일: 2027-01-02

공식 출처:

- https://react.dev/reference/react/hooks
- https://react.dev/reference/react/useState
- https://react.dev/reference/react/useReducer
- https://react.dev/reference/react/useContext
- https://react.dev/reference/react/useRef
- https://react.dev/reference/react/useEffect
- https://react.dev/reference/react/useEffectEvent
- https://react.dev/reference/react/useLayoutEffect
- https://react.dev/reference/react/useMemo
- https://react.dev/reference/react/useCallback
- https://react.dev/reference/react/useId
- https://react.dev/reference/react/useTransition
- https://react.dev/reference/react/useDeferredValue
- https://react.dev/reference/react/useActionState

[Built-in React Hooks](https://react.dev/reference/react/hooks)는 Hook이 컴포넌트에서 여러 React 기능을 쓰게 한다고 설명한다. 내장 Hook을 쓰거나, 조합해 직접 만들 수 있다. 직접 만든 Hook도 JavaScript 함수로 정의한다.

학습자가 자주 쓰는 Hook의 사용법을 공식 레퍼런스 순서에 맞춰 적는다. 상태, 이벤트, ref, Effect, 컨텍스트의 학습 문서 설명은 앞 노트에 있다.

## 상태 Hook

- `useState`는 직접 갱신할 수 있는 상태 변수를 선언한다.
- `useReducer`는 갱신 로직이 리듀서 함수 안에 있는 상태 변수를 선언한다.
- `useOptimistic`은 비동기 액션이 진행 중일 때 다른 상태를 보여 주게 한다.

```jsx
function ImageGallery() {
  const [index, setIndex] = useState(0);
  // ...
}
```

`useState`와 `useReducer`의 서명과 주의점은 [10-state.md](10-state.md), [12-managing-state.md](12-managing-state.md)에 있다.

[useActionState](https://react.dev/reference/react/useActionState)는 Action으로 부수 효과와 함께 상태를 갱신하게 한다.

```js
const [state, dispatchAction, isPending] = useActionState(reducerAction, initialState, permalink?);
```

`reducerAction`은 이전 상태와 `dispatchAction`에 넘긴 payload를 받는다. 반환값은 현재 상태, `dispatchAction`, 진행 중인지 알려 주는 `isPending`이다. `permalink`는 Server Components가 있는 페이지의 점진적 향상에 쓰인다.

## 컨텍스트 Hook

컨텍스트는 먼 부모의 정보를 props 없이 받게 한다. `useContext`는 컨텍스트를 읽고 구독한다.

```jsx
function Button() {
  const theme = useContext(ThemeContext);
  // ...
}
```

자세한 사용법은 [12-managing-state.md](12-managing-state.md)에 있다.

## Ref Hook

ref는 렌더에 쓰이지 않는 정보, 예를 들어 DOM 노드나 타임아웃 ID를 담는다. ref를 갱신해도 컴포넌트는 다시 렌더되지 않는다.

- `useRef`는 ref를 선언한다. 어떤 값이든 담을 수 있지만, 가장 자주 DOM 노드를 담는다.
- `useImperativeHandle`은 컴포넌트가 공개하는 ref를 맞춤 설정한다. 드물게 쓴다.

```js
const inputRef = useRef(null);
```

사용법은 [13-refs.md](13-refs.md)에 있다.

## Effect Hook

Effect는 네트워크, 브라우저 DOM, 애니메이션, 다른 UI 라이브러리 위젯처럼 외부 시스템과 맞추게 한다. 앱의 데이터 흐름을 Effect로 조율하지 않는다. 외부 시스템과 상호작용하지 않으면 Effect가 필요 없을 수 있다.

- `useEffect`는 컴포넌트를 외부 시스템에 연결한다.
- `useLayoutEffect`는 브라우저가 화면을 다시 그리기 전에 실행된다. 여기서 레이아웃을 잴 수 있다. 성능에 해가 될 수 있으므로 가능하면 `useEffect`를 쓴다.
- `useInsertionEffect`는 React가 DOM을 바꾸기 전에 실행된다. 라이브러리가 동적 CSS를 넣을 때 쓴다.
- `useEffectEvent`는 어떤 Effect Hook에서든 호출할 수 있는, 반응형이 아닌 이벤트를 만든다.

```jsx
function ChatRoom({ roomId }) {
  useEffect(() => {
    const connection = createConnection(roomId);
    connection.connect();
    return () => connection.disconnect();
  }, [roomId]);
}
```

자세한 사용법은 [14-effects.md](14-effects.md)에 있다.

## 성능 Hook

불필요한 작업을 건너뛰는 방법이 있다.

- `useMemo`는 비싼 계산 결과를 캐시한다.
- `useCallback`은 최적화된 컴포넌트에 넘기기 전에 함수 정의를 캐시한다.

```jsx
const visibleTodos = useMemo(() => filterTodos(todos, tab), [todos, tab]);
```

[useMemo](https://react.dev/reference/react/useMemo)의 서명은 `const cachedValue = useMemo(calculateValue, dependencies)`다. `calculateValue`는 순수해야 하고 인수를 받지 않는다. 의존성이 바뀌지 않으면 이전 값을 다시 돌려준다. React Compiler는 값과 함수를 자동으로 메모이제이션하므로, 수동 `useMemo` 호출이 줄어들 수 있다고 레퍼런스가 적는다. `useMemo`는 성능 최적화로만 기대해야 한다. 캐시가 버려져도 괜찮은 경우에만 쓴다.

[useCallback](https://react.dev/reference/react/useCallback)의 서명은 `const cachedFn = useCallback(fn, dependencies)`다. React는 함수를 호출하지 않고 돌려준다. 언제 호출할지는 호출한 쪽이 정한다. Compiler가 있으면 수동 `useCallback`도 줄어들 수 있다.

화면이 실제로 바뀌어야 해서 리렌더를 건너뛸 수 없을 때는, 입력처럼 동기여야 하는 갱신과 차트처럼 기다릴 수 있는 갱신을 나눌 수 있다.

- `useTransition`은 상태 전환을 막지 않는 갱신으로 표시하고, 다른 갱신이 끼어들게 한다.
- `useDeferredValue`는 중요하지 않은 UI 부분의 갱신을 미루고, 다른 부분을 먼저 갱신하게 한다.

[useTransition](https://react.dev/reference/react/useTransition)의 서명은 다음과 같다.

```js
const [isPending, startTransition] = useTransition()
```

인수는 없다. `startTransition`으로 감싼 상태 갱신은 Transition이 된다.

[useDeferredValue](https://react.dev/reference/react/useDeferredValue)의 서명은 다음과 같다.

```js
const deferredValue = useDeferredValue(value)
```

선택 인수 `initialValue`가 있으면 첫 렌더에 그 값을 쓴다. 갱신 중에는 이전 값으로 먼저 렌더하고, 새 값으로는 백그라운드에서 다시 렌더한다. 느린 목록의 리렌더를 미룰 때는 그 목록을 `memo`로 감싸야 최적화가 동작한다. `useDeferredValue`는 네트워크 요청 자체를 줄이지 않는다.

## 그 밖의 Hook

이 Hook들은 주로 라이브러리 작성자에게 유용하고, 애플리케이션 코드에서는 흔하지 않다고 레퍼런스가 적는다.

- `useDebugValue`는 커스텀 Hook에 대해 React DevTools가 보여 주는 라벨을 맞춤 설정한다.
- `useId`는 컴포넌트가 자기와 연결할 유일한 ID를 만들게 한다. 보통 접근성 API와 함께 쓴다.
- `useSyncExternalStore`는 외부 스토어를 구독하게 한다.
- `useActionState`는 Action의 상태를 관리하게 한다. 위 상태 Hook 절에 서명을 적었다.

[useId](https://react.dev/reference/react/useId)는 인수가 없고, 그 컴포넌트의 그 `useId` 호출에 묶인 유일한 ID 문자열을 반환한다. 같은 컴포넌트가 페이지에 여러 번 나와도 ID가 겹치지 않게 `aria-describedby` 같은 속성에 쓴다. 목록의 `key`나 `use()`의 캐시 키로는 쓰지 않는다. 키와 캐시 키는 데이터에서 만든다. 서버 렌더에서는 서버와 클라이언트의 컴포넌트 트리가 같아야 ID가 맞는다. 관련 요소 여러 개에는 `useId` 하나를 접두어로 쓰고 `id + '-firstName'`처럼 붙일 수 있다.

나머지 내장 Hook의 사용법은 [21-remaining-hooks.md](21-remaining-hooks.md)에 있다.

- `useOptimistic`, `useImperativeHandle`, `useInsertionEffect`, `useDebugValue`, `useSyncExternalStore`
- react-dom Hook `useFormStatus`

useState Troubleshooting과 이전 렌더 정보 저장 패턴은 [10-state.md](10-state.md)에, useReducer Troubleshooting은 [12-managing-state.md](12-managing-state.md)에 있다. useEffect Troubleshooting은 [14-effects.md](14-effects.md)와 연결된다.

## 이 노트에서 펼치지 않은 공식 페이지

- useMemo, useCallback, useTransition, useDeferredValue, useActionState의 Troubleshooting 샌드박스 전체. 각 Hook의 서명과 사용 요지는 위에 적었다
- useId Usage의 나머지 샌드박스
