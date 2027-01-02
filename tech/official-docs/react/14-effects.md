# Effect로 외부 시스템과 맞추기

확인일: 2027-01-02

공식 출처:

- https://react.dev/learn/synchronizing-with-effects
- https://react.dev/learn/you-might-not-need-an-effect
- https://react.dev/learn/lifecycle-of-reactive-effects
- https://react.dev/learn/separating-events-from-effects
- https://react.dev/learn/removing-effect-dependencies
- https://react.dev/learn/escape-hatches
- https://react.dev/reference/react/useEffect
- https://react.dev/reference/react/useEffectEvent
- https://react.dev/reference/react/useLayoutEffect

## Effect란 무엇인가

[Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects)는 컴포넌트 안의 로직을 두 가지로 나눈다.

- 렌더 코드는 컴포넌트 맨 위에 있다. props와 state를 받아 변환하고, 화면에 보일 JSX를 반환한다. 렌더 코드는 순수해야 한다.
- 이벤트 핸들러는 계산이 아니라 일을 하는 중첩 함수다. 특정 사용자 동작 때문에 생긴 부수 효과를 담는다.

채팅방에 연결하는 일은 순수한 계산이 아니므로 렌더 중에 할 수 없다. 그렇다고 클릭 같은 특정 이벤트가 `ChatRoom`이 보이게 된 원인도 아니다. Effect는 특정 이벤트가 아니라 렌더 자체 때문에 생기는 부수 효과를 적게 한다. Effect는 커밋이 끝나고 화면이 갱신된 뒤에 실행된다. 이 문서는 대문자 Effect를 React의 이 정의로 쓰고, 더 넓은 개념은 side effect라고 부른다.

Effect를 급하게 넣지 않는다. Effect는 보통 React 코드 밖으로 나가 브라우저 API, 서드파티 위젯, 네트워크 같은 외부 시스템과 맞출 때 쓴다. Effect가 다른 상태에 맞춰 상태를 조정하기만 하면 Effect가 필요 없을 수 있다.

## Effect 작성 순서

1. Effect를 선언한다. 기본으로는 매 커밋 뒤에 실행된다.
2. 의존성을 지정한다. 대부분의 Effect는 필요할 때만 다시 실행되어야 한다.
3. 필요하면 정리를 넣는다. 연결에는 끊기, 구독에는 해제, 가져오기에는 취소 또는 무시가 필요하다.

```jsx
import { useEffect } from 'react';

function MyComponent() {
  useEffect(() => {
    // Code here will run after *every* render
  });

  return <div />;
}
```

브라우저 `<video>`에는 `isPlaying` prop이 없다. 제어하려면 DOM의 `play()`와 `pause()`를 호출해야 한다. 렌더 중에 호출하면 안 된다. 첫 호출 때는 DOM 노드도 아직 없다. 부수 효과를 `useEffect`로 감싸 렌더 계산 밖으로 옮긴다.

```jsx
import { useState, useRef, useEffect } from 'react';

function VideoPlayer({ src, isPlaying }) {
  const ref = useRef(null);

  useEffect(() => {
    if (isPlaying) {
      ref.current.play();
    } else {
      ref.current.pause();
    }
  }, [isPlaying]);

  return <video ref={ref} src={src} loop playsInline />;
}
```

채팅 연결 Effect는 정리 함수를 반환한다.

```jsx
useEffect(() => {
  const connection = createConnection();
  connection.connect();
  return () => connection.disconnect();
}, []);
```

개발 중에는 React가 Effect를 한 번 더 실행하고 바로 정리한다. 그래서 `"✅ Connecting..."`이 두 번 찍힐 수 있다. 정리 함수를 빠뜨리지 않았는지 확인하기 위한 동작이다.

## Effect가 필요 없는 경우

[You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect)는 Effect가 필요 없는 두 경우를 적는다.

- 렌더용 데이터를 변환하는 데 Effect가 필요 없다. 상태를 갱신하면 React는 컴포넌트를 호출하고, DOM에 커밋하고, Effect를 실행한다. Effect가 다시 상태를 갱신하면 과정이 처음부터 다시 시작된다.
- 사용자 이벤트를 다루는 데 Effect가 필요 없다. Buy 버튼 클릭 핸들러에서는 무슨 일이 있었는지 안다. Effect가 실행될 때는 어떤 버튼을 눌렀는지 모를 수 있다.

기존 props나 state로 계산할 수 있으면 상태에 두지 말고 렌더 중에 계산한다.

```jsx
function Form() {
  const [firstName, setFirstName] = useState('Taylor');
  const [lastName, setLastName] = useState('Swift');
  const fullName = firstName + ' ' + lastName;
}
```

비싼 계산을 캐시하려면 Effect 대신 `useMemo`를 쓴다. 컴포넌트 트리 전체의 상태를 재설정하려면 다른 `key`를 준다. 컴포넌트가 보여서 실행되어야 하는 코드는 Effect에, 나머지는 이벤트에 둔다. 여러 컴포넌트의 상태를 바꿔야 하면 한 이벤트에서 하는 편이 낫다. 서로 다른 컴포넌트의 상태를 맞추려 하면 상태를 올리는 방법을 본다. Effect로 데이터를 가져올 수는 있지만, 경쟁 상태를 피하려면 정리가 필요하다. 현대 프레임워크는 컴포넌트 안에 Effect를 직접 쓰는 것보다 효율적인 데이터 가져오기 방법을 제공한다.

## Effect의 생명주기

[Lifecycle of Reactive Effects](https://react.dev/learn/lifecycle-of-reactive-effects)는 Effect의 생명주기가 컴포넌트와 다르다고 설명한다. 컴포넌트는 마운트, 업데이트, 언마운트할 수 있다. Effect는 동기화를 시작하고, 나중에 멈추는 두 가지만 한다. Effect가 시간에 따라 바뀌는 props와 state에 의존하면 이 주기가 여러 번 일어날 수 있다.

```jsx
useEffect(() => {
  const connection = createConnection(serverUrl, roomId);
  connection.connect();
  return () => connection.disconnect();
}, [roomId]);
```

`roomId`가 바뀌면 Effect는 다시 동기화하고 서버에 다시 연결한다. React 린터는 Effect 의존성을 올바르게 적었는지 검사한다. 위 예에서 `roomId`를 빠뜨리면 린터가 그 버그를 찾는다.

## 이벤트와 Effect 분리하기

이벤트 핸들러는 같은 상호작용을 다시 할 때만 다시 실행된다. Effect는 읽는 값, 즉 props나 state가 지난 렌더와 다르면 다시 동기화한다. Effect 안의 코드는 모두 반응형이다. `roomId`나 `theme`이 바뀌면 채팅에 다시 연결되는 예가 있다. 다시 연결은 `roomId`가 바뀔 때만 하고, `theme`이 바뀔 때는 하지 않으려면 `theme`을 읽는 코드를 Effect Event로 옮긴다.

```jsx
const onConnected = useEffectEvent(() => {
  showNotification('Connected!', theme);
});

useEffect(() => {
  const connection = createConnection(serverUrl, roomId);
  connection.on('connected', () => {
    onConnected();
  });
  connection.connect();
  return () => connection.disconnect();
}, [roomId]);
```

[useEffectEvent](https://react.dev/reference/react/useEffectEvent)의 서명은 `const onEvent = useEffectEvent(callback)`이다. Effect Event는 최신 props와 state를 보지만 Effect를 다시 동기화하지 않으므로 Effect 의존성에서 빠진다. Effect Event는 `useEffect`, `useLayoutEffect`, `useInsertionEffect` 안이나, 같은 컴포넌트의 다른 Effect Event에서만 호출한다. 렌더 중에 호출하거나 다른 컴포넌트·Hook에 넘기지 않는다. 의존성을 숨기려고 쓰지 않는다.

## Effect 의존성 줄이기

린터는 Effect가 읽는 반응형 값을 의존성 목록에 넣었는지 확인한다. 의존성이 불필요하면 Effect가 너무 자주 실행되거나 무한 루프가 날 수 있다. 목록을 먼저 고쳐 의존성을 지우면 안 된다. 주변 코드를 바꿔 그 의존성이 필요 없게 만든다. 의존성 목록은 Effect 코드가 쓰는 반응형 값의 목록이다. 목록을 바꾸려면 코드를 바꾼다.

입력을 고칠 때마다 새로 만들어지는 `options` 객체에 Effect가 의존하면, 메시지를 입력할 때마다 채팅이 다시 연결된다. `options` 생성을 Effect 안으로 옮기면 Effect는 `roomId` 문자열에만 의존한다.

```jsx
useEffect(() => {
  const options = {
    serverUrl: serverUrl,
    roomId: roomId
  };
  const connection = createConnection(options);
  connection.connect();
  return () => connection.disconnect();
}, [roomId]);
```

## useEffect와 useLayoutEffect

[useEffect](https://react.dev/reference/react/useEffect)의 서명은 다음과 같다.

```js
useEffect(setup, dependencies?)
```

`setup`은 Effect 로직이며, 정리 함수를 반환할 수 있다. 컴포넌트가 커밋되면 React가 setup을 실행한다. 의존성이 바뀐 커밋 뒤에는 이전 값으로 정리를 먼저 실행하고, 새 값으로 setup을 실행한다. 컴포넌트가 DOM에서 빠지면 정리를 실행한다. `dependencies`를 생략하면 매 커밋 뒤에 다시 실행된다. 의존성 목록은 `[dep1, dep2, dep3]`처럼 인라인으로 쓰고, 항목 수가 일정해야 한다. 비교는 `Object.is`다.

Effect는 클라이언트에서만 실행되고, 서버 렌더 중에는 실행되지 않는다. 시각적인 일을 하며 깜빡임이 보이면 `useLayoutEffect`로 바꿀 수 있다.

[useLayoutEffect](https://react.dev/reference/react/useLayoutEffect)는 브라우저가 화면을 다시 그리기 전에 실행되는 `useEffect`다. 툴팁 높이를 재서 위치를 정하는 것처럼, 레이아웃을 잰 뒤 다시 렌더해야 할 때 쓴다. `useLayoutEffect`와 그 안의 상태 갱신은 브라우저가 화면을 다시 그리는 것을 막는다. 지나치면 앱이 느려지므로, 가능하면 `useEffect`를 쓴다. 서버에는 레이아웃 정보가 없으므로 `useLayoutEffect`는 서버에서 동작하지 않는다.

## 챌린지: 공식 풀이가 쓰는 방법

공식 출처:

- https://react.dev/learn/synchronizing-with-effects
- https://react.dev/learn/you-might-not-need-an-effect
- https://react.dev/learn/lifecycle-of-reactive-effects
- https://react.dev/learn/separating-events-from-effects
- https://react.dev/learn/removing-effect-dependencies

- **Focus a field on mount**: 렌더 중 `focus()`는 부수 효과다. Effect로 감싸고, 마운트 때만 실행하려면 의존성을 `[]`로 둔다.
- **Focus a field conditionally**: 조건 로직을 Effect 안에 두고, Effect가 읽는 `shouldFocus`를 의존성에 넣는다.
- **Fix an interval that fires twice**: Strict Mode 재마운트가 버그를 드러낸다. Effect가 시작한 간격에 정리 함수가 없다. `setInterval` ID를 저장하고 정리에서 `clearInterval`한다. 개발에서는 설정·정리·설정이 보이고, 운영에서는 한 번만 설정된다.
- **Fix fetching inside an Effect**: 느린 이전 요청이 나중에 끝나면 이전 인물의 소개가 남는다. 정리 함수에서 `ignore`를 `true`로 바꿔, 정리된 Effect의 응답을 무시한다. 마지막 사람의 Effect만 `ignore`가 `false`다.
- **Transform data without Effects**: 필요한 상태는 `todos`와 `showActive`뿐이다. 나머지 중복 상태는 렌더 중에 계산하고, `footer`도 JSX에 직접 둔다.
- **Cache a calculation without Effects**: 상태와 Effect를 빼고 `useMemo`로 `getVisibleTodos()` 결과를 캐시한다. 또는 `text`를 `NewTodo` 안으로 옮겨, 입력할 때 부모가 리렌더되지 않게 한다.
- **Reset state without Effects**: `EditContact`를 둘로 나누고, 안쪽 `EditForm`에 `savedContact.id`를 `key`로 넘겨 연락처가 바뀔 때 폼 상태를 재설정한다.
- **Submit a form without Effects**: 메시지는 “Thank you”가 보여서 보내는 것이 아니라, 사용자가 폼을 제출해서 보낸다. Effect를 지우고 `handleSubmit`에서 `sendMessage`를 호출한다.
- **Fix reconnecting on every keystroke**: 의존성 배열이 없으면 매 리렌더 뒤에 다시 동기화한다. 배열을 넣고, Effect가 읽는 반응형 값 `roomId`를 넣는다. 컴포넌트 밖의 `serverUrl`은 넣지 않아도 된다.
- **Switch synchronization on and off**: `setPosition` 호출이나 이벤트 구독 로직을 `if (canMove)`로 감싼다. 두 경우 모두 Effect가 `canMove`를 읽으므로 의존성에 넣는다.
- **Investigate a stale value bug**: 린터 억제를 먼저 없앤다. 컴포넌트 안의 `handleMove`는 반응형 값이다. 의존성을 `[]`로 속이면 Effect가 다시 동기화되지 않아, 첫 렌더의 `handleMove`가 그때의 `canMove`를 계속 본다. 린터를 속이지 않으면 오래된 값 문제가 생기지 않는다.
- **Fix a connection switch**: `createConnection`은 prop이므로 의존성이다. 인라인 함수로 넘기면 매 렌더 값이 달라질 수 있다. 대신 `isEncrypted` 불리언을 내리고, Effect 안에서 연결 함수를 고른다. 컴포넌트 밖 함수는 반응형이 아니다.
- **Populate a chain of select boxes**: 행성 목록과, 현재 `planetId`의 장소 목록은 서로 다른 동기화다. Effect를 둘로 나눈다. 반복을 줄이려면 Effect를 합치지 말고 `useSelectOptions` 같은 커스텀 Hook으로 뺀다. Effect는 코드 재사용 도구가 아니다.
- **Fix a variable that doesn't update**: 린터 억제를 없애고 `increment`를 의존성에 넣으면, 값이 바뀔 때 Effect가 간격을 다시 시작한다.
- **Fix a freezing counter**: Effect가 `increment`를 읽어 매 틱마다 간격을 지운다. `onTick` Effect Event로 틱 코드를 빼면, `increment` 변경이 Effect를 다시 실행하지 않는다.
- **Fix a non-adjustable delay**: `setInterval`은 `delay`에 반응해야 한다. `onMount`처럼 시점만 말하는 이름으로 코드를 빼지 말고, 반응형 코드를 Effect 안으로 되돌린다. Effect Event 이름은 `onTick`, `onMessage`처럼 사용자 관점의 일로 둔다.
- **Fix a delayed notification**: 지연 알림 안의 `roomId`는 호출 시점의 최신 값이라, 방을 빨리 바꾸면 두 알림이 같은 방을 가리킨다. Effect가 `onConnected(roomId)`로 연결 당시의 방을 인자로 넘긴다. 이미 예약한 알림은 Effect 정리에서 timeout을 지워 취소한다.
- **Fix a resetting interval**: Effect 안에서 `count`를 읽으면 매 틱 의존성이 바뀐다. `setCount(c => c + 1)`로 바꾸면 Effect가 `count`를 읽지 않아도 되고, 의존성을 `[]`로 둘 수 있다.
- **Fix a retriggering animation**: Effect는 최신 `duration`을 읽어야 하지만, 그 변경에 반응할 필요는 없다. 비반응형 한 줄을 Effect Event로 빼 Effect에서 호출한다.
- **Fix a reconnecting chat**: `options` 객체는 의도치 않게 다시 만들어질 수 있다. Effect 밖에서 `roomId`, `serverUrl` 같은 원시 값을 읽고 그것만 의존성으로 둔다. 가능하면 객체 prop 대신 더 구체적인 원시 prop을 받는다.
- **Fix a reconnecting chat, again**: 테마를 바꾸면 `onMessage`와 `createConnection`이 새로 만들어져 채팅이 다시 연결된다. `onMessage`는 Effect Event로 감싸 의존성에서 뺀다. `createConnection`은 방이나 암호화가 바뀌면 반응해야 하므로, 함수 대신 `roomId`와 `isEncrypted`를 내리고 Effect 안에서 연결 함수를 만든다.

`useInsertionEffect` 사용법은 [21-remaining-hooks.md](21-remaining-hooks.md)에 있다.

## 이 노트에서 펼치지 않은 공식 페이지

- Synchronizing with Effects, You Might Not Need an Effect의 나머지 샌드박스 전체. 사용 요지와 챌린지 방향은 위에 적었다
- useEffect Usage의 데이터 가져오기 Troubleshooting 샌드박스 전체. 프레임워크의 데이터 가져오기 방법을 권하는 내용은 위에 적었다
- useLayoutEffect의 서버 경고 Troubleshooting 샌드박스 전체. 서버에는 레이아웃 정보가 없다는 요지는 위에 적었다
