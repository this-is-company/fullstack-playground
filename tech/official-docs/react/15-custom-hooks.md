# 커스텀 Hook으로 로직 재사용하기

확인일: 2027-01-01

공식 출처:

- https://react.dev/learn/reusing-logic-with-custom-hooks
- https://react.dev/learn/escape-hatches
- https://react.dev/reference/rules/rules-of-hooks
- https://react.dev/reference/react/hooks

[Reusing Logic with Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)는 React에 `useState`, `useContext`, `useEffect` 같은 내장 Hook이 있다고 적는다. 데이터를 가져오거나, 사용자가 온라인인지 추적하거나, 채팅방에 연결하는 것처럼 더 구체적인 목적이 있으면 앱에 맞는 Hook을 직접 만들 수 있다.

## 컴포넌트 사이에 로직 공유하기

네트워크가 끊기면 알려 주는 `StatusBar`는 온라인 여부를 상태로 두고, `online`과 `offline` 이벤트를 구독하는 Effect로 그 상태를 갱신한다.

```jsx
import { useState, useEffect } from 'react';

export default function StatusBar() {
  const [isOnline, setIsOnline] = useState(true);
  useEffect(() => {
    function handleOnline() {
      setIsOnline(true);
    }
    function handleOffline() {
      setIsOnline(false);
    }
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return <h1>{isOnline ? '✅ Online' : '❌ Disconnected'}</h1>;
}
```

같은 로직을 `SaveButton`에도 복사할 수 있지만, 모양은 달라도 로직은 같다. 내장 `useOnlineStatus`가 있다면 두 컴포넌트는 그 Hook만 호출하면 된다. 그런 내장 Hook은 없으므로 직접 만든다.

```jsx
function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    function handleOnline() {
      setIsOnline(true);
    }

    function handleOffline() {
      setIsOnline(false);
    }

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}
```

```jsx
import { useOnlineStatus } from './useOnlineStatus.js';

function StatusBar() {
  const isOnline = useOnlineStatus();
  return <h1>{isOnline ? '✅ Online' : '❌ Disconnected'}</h1>;
}

function SaveButton() {
  const isOnline = useOnlineStatus();

  function handleSaveClick() {
    console.log('✅ Progress saved');
  }

  return (
    <button disabled={!isOnline} onClick={handleSaveClick}>
      {isOnline ? 'Save progress' : 'Reconnecting...'}
    </button>
  );
}
```

Escape Hatches 장의 예는 `usePointerPosition`으로 커서 위치를 추적하고, `useDelayedValue`로 일정 밀리초만큼 늦게 따라오는 값을 돌려준다. 커스텀 Hook은 만들고, 서로 조합하고, 데이터를 넘기고, 컴포넌트 사이에서 재사용할 수 있다. 앱이 커지면 이미 만든 커스텀 Hook을 재사용하므로 Effect를 직접 적는 일이 줄어든다.

## Hook 규칙

[Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks)는 이름이 `use`로 시작하는 함수를 Hook이라고 한다.

맨 위에서만 호출한다. 루프, 조건, 중첩 함수, `try`/`catch`/`finally` 안에서는 호출하지 않는다. 이른 `return`보다 앞에서, React 함수의 맨 위에서 호출한다. 함수 컴포넌트와 커스텀 Hook의 본문 맨 위에서는 호출할 수 있다.

다음 위치에서는 호출하지 않는다.

- 조건이나 루프 안
- 조건부 `return` 뒤
- 이벤트 핸들러 안
- 클래스 컴포넌트 안
- `useMemo`, `useReducer`, `useEffect`에 넘긴 함수 안
- `try`/`catch`/`finally` 블록 안

일반 JavaScript 함수에서는 Hook을 호출하지 않는다. React 함수 컴포넌트와 커스텀 Hook에서만 호출한다. 커스텀 Hook은 다른 Hook을 호출할 수 있다. 이 규칙을 지키면 컴포넌트의 상태 로직이 소스에서 분명히 보인다. `eslint-plugin-react-hooks`로 이 실수를 잡을 수 있다.

## 커스텀 Hook을 쓸 때 기억할 점

공식 Recap이 적는 내용은 다음과 같다.

- 커스텀 Hook은 컴포넌트 사이에 로직을 공유하게 한다.
- 이름은 `use` 뒤에 대문자로 시작해야 한다.
- 커스텀 Hook은 상태 로직만 공유하고, 상태 자체는 공유하지 않는다.
- 한 Hook에서 다른 Hook으로 반응형 값을 넘기면 최신 상태로 유지된다.
- 모든 Hook은 컴포넌트가 다시 렌더될 때마다 다시 실행된다.
- 커스텀 Hook의 코드는 컴포넌트 코드처럼 순수해야 한다.
- 커스텀 Hook이 받는 이벤트 핸들러는 Effect Event로 감싼다.
- `useMount`처럼 목적이 넓은 Hook을 만들지 말고, 목적을 구체적으로 둔다.
- 코드의 경계를 어디에 둘지는 직접 정한다.

이 페이지의 fade-in 예는 Effect로 외부 애니메이션을 시작·중지한다. Effect끼리의 조율이 많아지면 그 로직을 Effect와 Hook 밖으로 빼는 편이 낫다. 그러면 빼낸 코드가 외부 시스템이 되고, Effect는 그 시스템에 메시지를 보내기만 하면 된다. 같은 fade-in은 평범한 CSS 애니메이션으로 더 단순하고 효율적으로 만들 수도 있다. 때로는 Hook이 필요 없다.

## 이 노트에서 펼치지 않은 공식 페이지

- Reusing Logic with Custom Hooks의 챌린지 정답과 나머지 예
- https://react.dev/reference/eslint-plugin-react-hooks 린트별 본문
- Rules of React의 Components and Hooks must be pure, React calls Components and Hooks 본문
