# 나머지 내장 Hook과 useFormStatus

확인일: 2027-01-02

공식 출처:

- https://react.dev/reference/react/hooks
- https://react.dev/reference/react/useOptimistic
- https://react.dev/reference/react/useImperativeHandle
- https://react.dev/reference/react/useInsertionEffect
- https://react.dev/reference/react/useDebugValue
- https://react.dev/reference/react/useSyncExternalStore
- https://react.dev/reference/react-dom/hooks
- https://react.dev/reference/react-dom/hooks/useFormStatus

학습자가 자주 쓰는 Hook은 [16-reference-hooks.md](16-reference-hooks.md)에 있다. 이 노트는 그 노트가 본문을 펼치지 않은 Hook을 공식 레퍼런스 사용법으로 정리한다.

## useOptimistic

[useOptimistic](https://react.dev/reference/react/useOptimistic)은 UI를 낙관적으로 갱신하게 한다.

```js
const [optimisticState, setOptimistic] = useOptimistic(value, reducer?);
```

`value`는 진행 중인 Action이 없을 때 돌려주는 값이다. 선택 인수 `reducer`는 현재 상태와 액션을 받아 다음 낙관적 상태를 반환하는 순수 함수다. 반환값은 `[optimisticState, setOptimistic]`이다. Action이 없으면 `optimisticState`는 `value`와 같고, Action이 진행 중이면 `reducer`가 돌려준 상태이거나, reducer가 없으면 `setOptimistic`에 넘긴 값이다.

```js
const [optimisticLike, setOptimisticLike] = useOptimistic(false);

function handleClick() {
  startTransition(async () => {
    setOptimisticLike(true);
    await saveChanges();
  });
}
```

`setOptimistic`은 Action 안에서 호출한다. Action 밖에서 호출하면 React가 경고하고, 낙관적 상태가 잠시만 그려진다. Action이 끝나면 낙관적 상태는 원래 `value`로 돌아간다.

## useImperativeHandle

[useImperativeHandle](https://react.dev/reference/react/useImperativeHandle)은 컴포넌트가 ref로 공개하는 핸들을 맞춤 설정한다. 드물게 쓴다.

```js
useImperativeHandle(ref, createHandle, dependencies?)
```

부모가 `<MyInput ref={inputRef} />`로 넘긴 ref를 자식이 받아, `createHandle`이 돌려주는 객체만 `inputRef.current`에 넣게 할 수 있다. 예를 들어 DOM 노드 전체를 공개하지 않고 `focus`만 공개한다. `dependencies`는 `createHandle`이 읽는 반응형 값이다. 의존성이 바뀌면 핸들을 다시 만든다.

## useInsertionEffect

[useInsertionEffect](https://react.dev/reference/react/useInsertionEffect)는 레이아웃 Effect가 실행되기 전에 DOM에 요소를 넣게 한다. CSS-in-JS 라이브러리 작성자를 위한 Hook이다. 애플리케이션 코드에서는 `useEffect`나 `useLayoutEffect`를 쓰라고 레퍼런스가 적는다.

```js
useInsertionEffect(setup, dependencies?)
```

서명은 `useEffect`와 같다. setup은 정리 함수를 반환할 수 있다. 이 Hook 안에서는 상태를 갱신하지 않고, ref를 읽지 않는 편이 낫다. 스타일을 넣는 시점이 레이아웃을 재기 전이어야 할 때 쓴다.

## useDebugValue

[useDebugValue](https://react.dev/reference/react/useDebugValue)는 커스텀 Hook에 대해 React DevTools가 보여 주는 라벨을 붙인다.

```js
useDebugValue(value, format?)
```

커스텀 Hook 맨 위에서 호출한다. `format`은 선택 함수이며, DevTools가 그 Hook을 검사할 때만 호출된다. 모든 커스텀 Hook에 붙일 필요는 없고, 공유 라이브러리처럼 검사 가치가 큰 Hook에 쓴다.

## useSyncExternalStore

[useSyncExternalStore](https://react.dev/reference/react/useSyncExternalStore)는 외부 스토어를 구독하게 한다.

```js
const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot?)
```

```jsx
function TodosApp() {
  const todos = useSyncExternalStore(todosStore.subscribe, todosStore.getSnapshot);
  // ...
}
```

- `subscribe`는 스토어가 바뀔 때 호출할 콜백을 등록하고, 구독을 해제하는 함수를 반환한다.
- `getSnapshot`은 스토어의 현재 값을 반환한다. 스토어가 바뀌지 않았으면 같은 값을 돌려줘야 한다. 매번 새 객체를 만들면 무한 루프가 날 수 있다.
- `getServerSnapshot`은 서버 렌더와 하이드레이션 때 쓰는 초기 스냅샷이다. 서버 렌더를 쓰면 넘겨야 한다.

브라우저 API를 구독할 때도 쓴다. 예를 들어 `navigator.onLine`을 읽고 `online`/`offline` 이벤트를 구독하는 식이다. React 바깥 스토어가 아니면 `useState`나 컨텍스트가 더 맞다.

## useFormStatus

[useFormStatus](https://react.dev/reference/react-dom/hooks/useFormStatus)는 마지막 폼 제출의 상태를 준다. `react-dom`에서 가져온다.

```js
const { pending, data, method, action } = useFormStatus();
```

```jsx
import { useFormStatus } from "react-dom";

function Submit() {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending}>Submit</button>;
}

export default function App() {
  return (
    <form action={submitForm}>
      <Submit />
    </form>
  );
}
```

인수는 없다. `pending`은 부모 `<form>`이 Action을 제출 중이거나 `onSubmit`에서 Transition을 실행 중이면 `true`다. `data`는 제출 중인 `FormData`이고, 제출이 없거나 부모 폼이 없으면 `null`이다. `method`는 `'get'` 또는 `'post'`다. `action`은 부모 폼의 `action` prop에 넘긴 함수다. URI를 넘겼거나 `action`이 없으면 `null`이다.

주의할 점은 다음과 같다.

- `<form>` 안에서 렌더되는 컴포넌트에서 호출한다.
- 같은 컴포넌트나 자식이 렌더하는 폼이 아니라, **부모** 폼의 상태만 돌려준다.

제출 버튼을 비활성화하거나, 제출 중인 값을 보여 줄 때 이 Hook을 그 버튼 컴포넌트에 둔다.

## 이 노트에서 펼치지 않은 공식 페이지

- useOptimistic Usage의 나머지 샌드박스와 Troubleshooting 전체
- useImperativeHandle Usage의 나머지 예
- useSyncExternalStore Usage의 나머지 예와 Troubleshooting
- useFormStatus Usage의 나머지 예
- useState, useReducer, useEffect, useMemo, useCallback, useTransition, useDeferredValue, useActionState의 Troubleshooting 전체
