# ref로 값 기억하기와 DOM 다루기

확인일: 2027-01-02

공식 출처:

- https://react.dev/learn/escape-hatches
- https://react.dev/learn/referencing-values-with-refs
- https://react.dev/learn/manipulating-the-dom-with-refs
- https://react.dev/reference/react/useRef
- https://react.dev/reference/react/useImperativeHandle
- https://react.dev/reference/react-dom/flushSync

[Escape Hatches](https://react.dev/learn/escape-hatches)는 컴포넌트가 React 바깥 시스템과 맞춰야 할 때 쓰는 탈출구를 다룬다. 입력에 포커스를 주거나, React 없이 만든 비디오 플레이어를 재생·일시정지하거나, 원격 서버 메시지를 듣는 경우가 해당한다. 앱 로직과 데이터 흐름의 대부분은 이 기능에 기대지 않아야 한다.

## ref로 값 기억하기

컴포넌트가 정보를 기억해야 하지만, 그 정보가 새 렌더를 일으키면 안 될 때 ref를 쓴다.

```js
const ref = useRef(0);
```

상태처럼 ref는 리렌더 사이에 React가 유지한다. 상태를 설정하면 컴포넌트가 다시 렌더되고, ref를 바꾸면 다시 렌더되지 않는다. 현재 값은 `ref.current`로 읽는다.

```jsx
import { useRef } from 'react';

export default function Counter() {
  let ref = useRef(0);

  function handleClick() {
    ref.current = ref.current + 1;
    alert('You clicked ' + ref.current + ' times!');
  }

  return (
    <button onClick={handleClick}>
      Click me!
    </button>
  );
}
```

`useRef`는 `{ current: 초기값 }` 같은 객체를 반환한다. `current`는 읽고 쓸 수 있다. ref는 React가 추적하지 않는 컴포넌트의 비밀 주머니와 같다. 타임아웃 ID, DOM 요소, 렌더 결과에 영향이 없는 다른 객체를 둘 수 있다.

스톱워치 예는 화면에 쓰는 `startTime`, `now`는 상태에 두고, 렌더에 쓰이지 않는 interval ID는 ref에 둔다.

```jsx
const intervalRef = useRef(null);

function handleStart() {
  setStartTime(Date.now());
  setNow(Date.now());
  clearInterval(intervalRef.current);
  intervalRef.current = setInterval(() => {
    setNow(Date.now());
  }, 10);
}

function handleStop() {
  clearInterval(intervalRef.current);
}
```

렌더에 쓰는 정보는 상태에 둔다. 이벤트 핸들러만 필요하고 바꿔도 리렌더가 필요 없으면 ref가 더 맞을 수 있다.

| | ref | state |
| --- | --- | --- |
| 반환 | `useRef(initialValue)`는 `{ current: initialValue }` | `useState(initialValue)`는 현재 값과 설정 함수 |
| 변경 시 | 리렌더하지 않음 | 리렌더함 |
| 변경 방법 | `current`를 직접 수정 | 설정 함수로 리렌더를 큐에 넣음 |
| 렌더 중 읽기 | `current`를 읽거나 쓰면 안 됨 | 언제든 읽을 수 있음. 각 렌더는 자기 스냅샷을 가짐 |

화면에 `count`를 보여 줘야 하면 상태를 쓴다. ref로 구현하면 React가 다시 렌더하지 않아 버튼 글자가 바뀌지 않는다. 그래서 렌더 중에 `ref.current`를 읽으면 결과가 믿을 수 없다.

ref를 쓰는 드문 경우는 다음과 같다.

- 타임아웃 ID 저장
- DOM 요소 저장과 조작
- JSX 계산에 필요 없는 다른 객체 저장

모범 사례는 다음과 같다.

- ref를 탈출구로 다룬다. 앱 로직과 데이터 흐름의 많은 부분이 ref에 기대면 접근을 다시 본다.
- 렌더 중에 `ref.current`를 읽거나 쓰지 않는다. 예외는 첫 렌더에서 한 번만 설정하는 `if (!ref.current) ref.current = new Thing()` 같은 코드다.

ref의 `current`를 바꾸면 즉시 바뀐다. ref는 일반 JavaScript 객체이기 때문이다. 렌더에 쓰지 않는 객체라면 변경을 피할 필요도 없다.

## DOM 노드에 ref 붙이기

React는 렌더 결과에 맞게 DOM을 자동으로 갱신하므로, 컴포넌트가 DOM을 직접 다룰 일은 많지 않다. 노드에 포커스를 주거나, 스크롤하거나, 크기와 위치를 재려면 React가 관리하는 DOM에 접근해야 한다. React에는 그런 일을 하는 내장 방법이 없으므로 DOM 노드에 대한 ref가 필요하다.

```jsx
import { useRef } from 'react';

export default function Form() {
  const inputRef = useRef(null);

  function handleClick() {
    inputRef.current.focus();
  }

  return (
    <>
      <input ref={inputRef} />
      <button onClick={handleClick}>
        Focus the input
      </button>
    </>
  );
}
```

순서는 다음과 같다.

1. `useRef`로 `inputRef`를 선언한다.
2. `<input ref={inputRef}>`로 넘긴다. React가 이 `<input>`의 DOM 노드를 `inputRef.current`에 넣는다.
3. `handleClick`에서 `inputRef.current.focus()`를 호출한다.
4. 버튼에 `onClick`으로 핸들러를 넘긴다.

노드가 화면에서 사라지면 React는 `current`를 `null`로 되돌린다. 한 컴포넌트에 ref를 여러 개 둘 수 있다. 공식 캐러셀 예는 각 이미지 ref에 `scrollIntoView()`를 호출한다.

목록 항목마다 ref가 필요하면 `map()` 안에서 `useRef`를 호출할 수 없다. Hook은 컴포넌트 맨 위에서만 호출한다. `ref` 속성에 함수를 넘기는 ref 콜백을 쓸 수 있다. React는 ref를 설정할 때 DOM 노드로 콜백을 호출하고, 비울 때 콜백이 반환한 정리 함수를 호출한다.

```jsx
<li
  key={cat.id}
  ref={(node) => {
    const map = getMap();
    map.set(cat, node);
    return () => {
      map.delete(cat);
    };
  }}
>
```

다른 컴포넌트의 DOM 노드에 접근하려면, 부모가 만든 ref를 자식에 prop으로 넘긴다.

```jsx
function MyInput({ ref }) {
  return <input ref={ref} />;
}
```

직접 만든 컴포넌트는 기본적으로 안의 DOM 노드에 대한 ref를 공개하지 않는다. `ref`를 props에 넣고 내장 자식에 넘겨야 한다. 공개하는 기능을 제한하려면 `useImperativeHandle`을 쓴다. 이 API는 드물게 쓴다.

React의 모든 갱신은 렌더와 커밋 두 단계로 나뉜다. 렌더 중에는 DOM 노드가 아직 없거나 아직 갱신되지 않았으므로 `ref.current`를 읽기엔 이르다. React는 커밋 중에 `ref.current`를 설정한다. 보통 이벤트 핸들러에서 ref에 접근한다. 특정 이벤트가 없으면 Effect가 필요할 수 있다.

상태를 갱신한 직후 DOM을 읽어야 하면, 상태 갱신이 큐에 들어가므로 새 노드가 아직 없을 수 있다. 그때는 `react-dom`의 `flushSync`로 DOM을 동기적으로 갱신할 수 있다.

React가 관리하는 DOM 노드는 바꾸지 않는 편이 안전하다. 포커스, 스크롤처럼 파괴적이지 않은 동작은 문제가 적다. React가 관리하는 요소를 `remove()`로 지우면, 이후 `setState`로 다시 보여 주려 할 때 충돌할 수 있다. React가 갱신할 이유가 없는 부분, 예를 들어 JSX에서 항상 비어 있는 `<div>`의 자식은 직접 다룰 수 있다.

## useRef 레퍼런스

[useRef](https://react.dev/reference/react/useRef)의 서명은 다음과 같다.

```js
const ref = useRef(initialValue)
```

`initialValue`는 어떤 타입이든 될 수 있고, 첫 렌더 이후에는 무시된다. 다음 렌더에서도 같은 객체를 반환한다. JSX 노드의 `ref` 속성으로 넘기면 React가 `current`를 설정한다.

`new VideoPlayer()`처럼 비싼 초기값을 매 렌더 만들면 낭비다. `useRef(null)`로 두고, 첫 사용 때 `if (playerRef.current === null) { playerRef.current = new VideoPlayer(); }`처럼 초기화할 수 있다. 결과가 항상 같고 초기화 때만 실행되므로 예측 가능하다.

## 챌린지: 공식 풀이가 쓰는 방법

공식 출처:

- https://react.dev/learn/referencing-values-with-refs
- https://react.dev/learn/manipulating-the-dom-with-refs

- **Fix a broken chat input**: 리렌더마다 지역 변수가 다시 만들어진다. timeout ID는 지역 변수가 아니라 ref에 저장해 렌더 사이에 유지한다.
- **Fix a component failing to re-render**: `{isOnRef.current ? 'On' : 'Off'}`처럼 렌더 결과에 ref를 쓰면, 그 정보는 상태가 되어야 한다. ref를 빼고 상태를 쓴다.
- **Fix debouncing**: 모듈 변수의 `timeoutID`는 모든 버튼이 공유한다. 버튼마다 ref를 두면 서로 간섭하지 않는다.
- **Read the latest state**: timeout 같은 비동기 작업에서는 그 렌더의 상태 스냅샷만 보인다. 최신 입력은 ref에 두고, 렌더에도 쓰므로 상태와 ref를 함께 갱신한다.
- **Play and pause the video**: `<video>`에 ref를 붙이고, 다음 상태에 따라 `play()` 또는 `pause()`를 호출한다. 브라우저 기본 컨트롤은 `onPlay`/`onPause`에서 `setIsPlaying`을 호출해 상태를 맞춘다.
- **Focus the search field**: 입력에 ref를 붙이고 DOM 노드의 `focus()`를 호출한다.
- **Scrolling an image carousel**: 선택된 이미지에만 `selectedRef`를 넘긴다. 스크롤 전에 DOM이 갱신되어야 하므로 `flushSync`로 상태를 바로 커밋한다. 그렇지 않으면 ref가 이전에 선택된 항목을 가리킨다.
- **Focus the search field with separate components**: `SearchButton`이 클릭을 `<button>`에 넘기고, 부모는 `SearchInput`에 ref를 넘긴다. 공식 풀이는 `SearchInput`이 그 ref를 실제 `<input>`에 전달하게 한다.

`useImperativeHandle` 사용법은 [21-remaining-hooks.md](21-remaining-hooks.md)에, `flushSync`는 [25-react-dom-apis.md](25-react-dom-apis.md)에 있다.

## 이 노트에서 펼치지 않은 공식 페이지

- Manipulating the DOM 챌린지 중 ref를 자식 컴포넌트로 넘기는 세부 API. React 19 함수 컴포넌트는 `ref`를 prop으로 받을 수 있다. `forwardRef`는 레거시로 [30-legacy-apis.md](30-legacy-apis.md)에 있다
