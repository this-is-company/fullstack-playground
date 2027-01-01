# Quick Start와 UI 서술

확인일: 2027-01-01

공식 출처:

- https://react.dev/learn
- https://react.dev/learn/describing-the-ui

## 컴포넌트와 JSX

React 앱은 컴포넌트로 만든다. 컴포넌트는 마크업을 반환하는 JavaScript 함수다. 이름은 대문자로 시작해야 하고, HTML 태그는 소문자다.

```jsx
function MyButton() {
  return (
    <button>
      I'm a button
    </button>
  );
}

export default function MyApp() {
  return (
    <div>
      <h1>Welcome to my app</h1>
      <MyButton />
    </div>
  );
}
```

마크업 문법은 JSX다. HTML보다 엄격해서 `<br />`처럼 태그를 닫아야 하고, 여러 태그를 반환하려면 `<div>`나 `<>...</>`로 감싼다. CSS 클래스는 `className`으로 적는다. 중괄호 안에서는 JavaScript 값을 화면에 넣는다.

## 목록, 이벤트, 상태

목록은 `map()`으로 만들고, 각 항목에는 형제 사이에서 유일한 `key`를 준다. 보통 데이터베이스 ID를 쓴다.

```jsx
const listItems = products.map(product =>
  <li key={product.id}>
    {product.title}
  </li>
);
```

이벤트 핸들러는 `onClick={handleClick}`처럼 함수를 넘긴다. 끝에 괄호를 붙여 호출하면 안 된다. 화면이 기억할 값은 `useState`로 둔다. `use`로 시작하는 함수를 Hook이라고 하며, 컴포넌트나 다른 Hook의 맨 위에서만 호출한다.

```jsx
import { useState } from 'react';

function MyButton() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <button onClick={handleClick}>
      Clicked {count} times
    </button>
  );
}
```

여러 컴포넌트가 같은 값을 공유해야 하면 상태를 가장 가까운 공통 부모로 올리고 props로 내려 준다. 이것을 lifting state up이라고 한다.

## 순수한 컴포넌트

[Describing the UI](https://react.dev/learn/describing-the-ui)는 컴포넌트를 순수한 함수로 쓰라고 한다. 순수한 함수는 호출 전에 있던 객체나 변수를 바꾸지 않고, 같은 입력에 같은 출력을 돌려준다. 렌더 중에 바깥 변수를 증가시키는 컴포넌트는 불순한 예로 나온다. React는 부모와 자식 관계를 렌더 트리로, 모듈 관계를 모듈 의존 트리로 본다.
