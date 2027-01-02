# 상태: 컴포넌트의 기억

확인일: 2027-01-02

공식 출처:

- https://react.dev/learn/state-a-components-memory
- https://react.dev/learn/adding-interactivity
- https://react.dev/learn/choosing-the-state-structure
- https://react.dev/reference/react/useState

[State: A Component's Memory](https://react.dev/learn/state-a-components-memory)는 상호작용 결과로 화면이 바뀌어야 할 때 컴포넌트가 정보를 기억해야 한다고 설명한다. React에서 이 컴포넌트별 기억을 상태라고 한다.

## 일반 변수로는 부족한 이유

조각상 갤러리에서 Next를 누르면 다음 조각상을 보여 줘야 한다. 지역 변수 `index`를 올려도 화면은 바뀌지 않는다.

```jsx
let index = 0;

function handleClick() {
  index = index + 1;
}
```

이유는 두 가지다.

1. 지역 변수는 렌더 사이에 남지 않는다. React가 컴포넌트를 다시 렌더하면 처음부터 다시 그린다.
2. 지역 변수를 바꿔도 렌더가 일어나지 않는다.

새 데이터로 컴포넌트를 갱신하려면 두 가지가 필요하다. 렌더 사이에 데이터를 남기고, React가 새 데이터로 다시 렌더하게 해야 한다. `useState`가 이 둘을 준다. 상태 변수는 렌더 사이에 데이터를 남기고, 상태 설정 함수는 변수를 바꾸고 다시 렌더하게 한다.

## 상태 변수 추가하기

파일 맨 위에서 `useState`를 가져오고, `let index = 0`을 `const [index, setIndex] = useState(0)`로 바꾼다.

```jsx
import { useState } from 'react';
import { sculptureList } from './data.js';

export default function Gallery() {
  const [index, setIndex] = useState(0);

  function handleClick() {
    setIndex(index + 1);
  }

  let sculpture = sculptureList[index];
  return (
    <>
      <button onClick={handleClick}>
        Next
      </button>
      <h2>
        <i>{sculpture.name} </i>
        by {sculpture.artist}
      </h2>
      <h3>
        ({index + 1} of {sculptureList.length})
      </h3>
      <img
        src={sculpture.url}
        alt={sculpture.alt}
      />
      <p>
        {sculpture.description}
      </p>
    </>
  );
}
```

`[`와 `]` 문법은 배열 구조 분해다. `useState`가 반환하는 배열은 항상 항목이 두 개다.

`useState`를 비롯해 `use`로 시작하는 함수를 Hook이라고 한다. Hook은 React가 렌더하는 동안에만 쓸 수 있는 특별한 함수다. Hook은 컴포넌트나 직접 만든 Hook의 맨 위에서만 호출한다. 조건, 루프, 다른 중첩 함수 안에서는 호출할 수 없다. Hook을 조건이나 루프에서 써야 하면 새 컴포넌트를 뽑아 그 안에 상태를 옮긴다.

이름은 `[something, setSomething]` 관례를 따른다. `useState`의 유일한 인수는 초기값이다. 렌더할 때마다 `useState`는 저장해 둔 현재 상태와, 상태를 바꾸고 다시 렌더하게 하는 설정 함수를 준다.

1. 첫 렌더: `useState(0)`이므로 `[0, setIndex]`를 반환한다.
2. 버튼을 누르면 `setIndex(index + 1)`이 `setIndex(1)`이 되고, React가 다시 렌더한다.
3. 두 번째 렌더: `useState(0)`이 남아 있어도 React는 `index`가 `1`임을 기억하므로 `[1, setIndex]`를 반환한다.

React는 상태 변수를 호출 순서로 구분한다. `useState`에 식별자를 넘기지 않는다. 맨 위에서만 호출하면 매 렌더마다 호출 순서가 같다. 린터 플러그인이 대부분의 실수를 잡는다.

## 상태 변수를 여러 개 두기

한 컴포넌트에 원하는 타입의 상태 변수를 얼마든지 둘 수 있다.

```jsx
const [index, setIndex] = useState(0);
const [showMore, setShowMore] = useState(false);
```

서로 관계없는 상태, 예를 들어 `index`와 `showMore`는 변수를 나누는 편이 좋다. 두 상태를 자주 함께 바꾸면 하나로 합치는 편이 쉬울 수 있다. 필드가 많은 폼은 필드마다 상태를 두기보다 객체 하나를 두는 편이 편하다. 자세한 내용은 [Choosing the State Structure](https://react.dev/learn/choosing-the-state-structure)에 있다.

## 상태는 고립되고 비공개다

상태는 화면의 컴포넌트 인스턴스에 로컬이다. 같은 컴포넌트를 두 번 렌더하면 각 복사본의 상태는 완전히 따로다. 하나를 바꿔도 다른 하나는 바뀌지 않는다. 모듈 맨 위의 일반 변수와 다르다. 상태는 코드의 특정 호출이 아니라 화면의 특정 자리에 묶인다.

부모는 자식의 상태를 바꾸지 못한다. props와 달리 상태는 선언한 컴포넌트에 완전히 비공개다. 그래서 다른 컴포넌트에 영향을 주지 않고 상태를 넣거나 뺄 수 있다. 두 갤러리의 상태를 맞추려면 자식에서 상태를 빼고 가장 가까운 공통 부모에 둔다. 이 내용은 [Sharing State Between Components](https://react.dev/learn/sharing-state-between-components)에서 다시 다룬다.

## useState 레퍼런스에서 쓰는 방법

[useState](https://react.dev/reference/react/useState)의 서명은 다음과 같다.

```js
const [state, setState] = useState(initialState)
```

`initialState`는 어떤 타입이든 될 수 있다. 함수를 넘기면 초기화 함수로 다룬다. 초기화 함수는 순수해야 하고, 인수를 받지 않으며, 초기 상태를 반환한다. 이 인수는 첫 렌더 이후에는 무시된다.

`set` 함수에는 다음 상태를 직접 넘기거나, 이전 상태에서 계산하는 함수를 넘길 수 있다.

```js
setName('Taylor');
setAge(a => a + 1);
```

주의할 점은 다음과 같다.

- `set` 함수는 다음 렌더의 상태만 바꾼다. 호출한 뒤 상태 변수를 읽으면 화면에 있던 이전 값이 그대로다.
- 새 값이 현재 상태와 `Object.is`로 같으면 React는 컴포넌트와 자식의 리렌더를 건너뛴다.
- React는 상태 갱신을 묶는다. 이벤트 핸들러가 모두 실행되고 `set` 함수를 호출한 뒤에 화면을 갱신한다. DOM에 바로 접근해야 하는 드문 경우에는 `flushSync`를 쓸 수 있다.
- 초기화 함수나 업데이터 함수에 함수를 상태로 저장하려면, 함수가 호출되지 않도록 업데이터 형태로 넘겨야 한다. 레퍼런스 Troubleshooting이 이 경우를 다룬다.

상태를 바꿨는데 로그에 이전 값이 나오는 이유는, 상태가 그 렌더의 스냅샷이기 때문이다. 다음 값이 필요하면 `set`에 넘기기 전에 변수에 저장한다. 화면이 안 바뀌는 흔한 이유는 객체나 배열을 직접 바꾼 뒤 같은 참조를 다시 설정한 경우다. “Too many re-renders”는 렌더 중에 조건 없이 상태를 설정할 때 난다. 이벤트 핸들러를 `onClick={handleClick()}`처럼 호출한 경우가 대표적이다. Strict Mode에서는 초기화 함수와 업데이터 함수가 두 번 실행될 수 있다.

## 이전 렌더 정보를 상태에 두기

[useState](https://react.dev/reference/react/useState) Usage는, props나 상태로 계산할 수 있으면 중복 상태를 없애고, 트리 전체를 재설정하려면 `key`를 바꾸고, 가능하면 이벤트에서 상태를 갱신하라고 한다. 그 방법이 모두 맞지 않는 드문 경우에만, 렌더 중에 조건부로 `set`을 호출해 이전 렌더 정보를 상태에 둘 수 있다.

```jsx
export default function CountLabel({ count }) {
  const [prevCount, setPrevCount] = useState(count);
  const [trend, setTrend] = useState(null);
  if (prevCount !== count) {
    setPrevCount(count);
    setTrend(count > prevCount ? 'increasing' : 'decreasing');
  }
  return (
    <>
      <h1>{count}</h1>
      {trend && <p>The count is {trend}</p>}
    </>
  );
}
```

렌더 중 `set`은 `prevCount !== count`처럼 조건 안에 있어야 하고, 그 안에서 `setPrevCount(count)`처럼 상태를 맞춰야 한다. 그렇지 않으면 무한 렌더가 난다. 지금 렌더 중인 컴포넌트 자신의 상태만 갱신할 수 있다. 객체와 배열은 변경하지 않고 바꾼다. 이 패턴은 이해하기 어렵고 보통 피하는 편이 낫지만, Effect에서 상태를 갱신하는 것보다는 낫다고 레퍼런스가 적는다. React는 `return` 직후, 자식을 렌더하기 전에 그 컴포넌트를 다시 렌더한다.

Choosing the State Structure의 원칙과 챌린지는 [12-managing-state.md](12-managing-state.md)에 있다.

## 챌린지: 공식 풀이가 쓰는 방법

공식 출처: https://react.dev/learn/state-a-components-memory

- **Complete the gallery**: 다음·이전 칸이 없을 때 핸들러 안에서 보호 조건을 두고, 필요하면 버튼을 비활성화한다. 핸들러는 그 렌더의 변수를 닫으므로, JSX와 핸들러가 같은 `hasPrev`/`hasNext`를 쓸 수 있다.
- **Fix stuck form inputs**: `firstName`, `lastName`을 `useState`로 바꾸고, 대입을 `setFirstName`/`setLastName`으로 바꾼다. `handleReset`도 같이 고친다.
- **Fix a crash**: Hook은 컴포넌트 맨 위에서만 호출한다. 조건 안에 둔 `useState`를 바깥으로 옮긴다. 조건 없는 호출과 항상 같은 순서가 필요하다. 모든 Hook 호출은 첫 `return`보다 앞에 둔다.
- **Remove unnecessary state**: 리렌더 사이에 기억할 필요가 없는 값은 일반 변수로 둔다. 한 이벤트 핸들러 안에서는 일반 변수로 충분하다.

## 이 노트에서 펼치지 않은 공식 페이지

- useState Usage의 나머지 샌드박스 전체. 서명과 Troubleshooting 요지는 위에 적었다
