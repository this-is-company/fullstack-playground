# Quick Start에서 매일 쓰는 React 개념

확인일: 2027-01-02

공식 출처:

- https://react.dev/learn
- https://react.dev/

[Quick Start](https://react.dev/learn)는 매일 쓰는 React 개념의 약 80%를 소개한다고 적는다. 이 노트는 그 페이지의 사용법을 따른다. 문서 홈 [https://react.dev/](https://react.dev/)는 React를 웹과 네이티브 사용자 인터페이스를 위한 라이브러리로 소개한다. 화면은 `Thumbnail`, `LikeButton` 같은 컴포넌트로 나누고 다시 합친다. React는 라이브러리이므로 라우팅과 데이터 가져오기를 정해 두지 않으며, 전체 앱을 만들 때는 Next.js나 React Router 같은 프레임워크를 권한다.

## 컴포넌트 만들고 중첩하기

React 앱은 컴포넌트로 만든다. 컴포넌트는 자기 논리와 모양을 가진 UI 조각이며, 버튼처럼 작을 수도 있고 페이지처럼 클 수도 있다. React 컴포넌트는 마크업을 반환하는 JavaScript 함수다.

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

`<MyButton />`는 대문자로 시작한다. React 컴포넌트 이름은 항상 대문자로 시작하고, HTML 태그는 소문자다. `export default`는 그 파일의 주 컴포넌트를 가리킨다.

## JSX로 마크업 쓰기

위 마크업 문법은 JSX다. 선택 사항이지만, 공식 문서가 권하는 로컬 개발 도구는 JSX를 기본으로 지원한다. JSX는 HTML보다 엄격하다. `<br />`처럼 태그를 닫아야 하고, 컴포넌트는 여러 JSX 태그를 그냥 반환할 수 없다. `<div>...</div>`나 빈 `<>...</>`로 감싼다.

```jsx
function AboutPage() {
  return (
    <>
      <h1>About</h1>
      <p>Hello there.<br />How do you do?</p>
    </>
  );
}
```

## 스타일 추가하기

React에서 CSS 클래스는 `className`으로 지정한다. HTML의 `class`와 같은 일을 한다. CSS 규칙은 별도 CSS 파일에 쓴다. React는 CSS 파일을 넣는 방법을 정해 두지 않는다. 가장 단순한 경우에는 HTML에 `<link>` 태그를 넣고, 빌드 도구나 프레임워크를 쓰면 그 문서를 따른다.

## 데이터 표시하기

JSX는 JavaScript 안에 마크업을 넣을 수 있게 한다. 중괄호는 다시 JavaScript로 돌아가는 창이다. `{user.name}`은 `user.name`을 화면에 넣는다. 속성에서도 중괄호를 쓴다. `className="avatar"`는 `"avatar"` 문자열을 넘기고, `src={user.imageUrl}`은 JavaScript 변수 값을 읽는다.

```jsx
const user = {
  name: 'Hedy Lamarr',
  imageUrl: 'https://react.dev/images/docs/scientists/yXOvdOSs.jpg',
  imageSize: 90,
};

export default function Profile() {
  return (
    <>
      <h1>{user.name}</h1>
      <img
        className="avatar"
        src={user.imageUrl}
        alt={'Photo of ' + user.name}
        style={{
          width: user.imageSize,
          height: user.imageSize
        }}
      />
    </>
  );
}
```

`style={{}}`는 특별한 문법이 아니다. `style={ }` 중괄호 안에 보통의 `{}` 객체를 넣은 것이다. 스타일이 JavaScript 변수에 따라 달라질 때 `style` 속성을 쓸 수 있다.

## 조건부 렌더링

React에는 조건을 쓰는 전용 문법이 없다. 보통 JavaScript와 같은 방법을 쓴다. `if`로 JSX를 고르거나, JSX 안에서는 `?` 연산자나 `&&`를 쓸 수 있다.

```jsx
<div>
  {isLoggedIn ? (
    <AdminPanel />
  ) : (
    <LoginForm />
  )}
</div>

<div>
  {isLoggedIn && <AdminPanel />}
</div>
```

같은 방법은 속성에도 쓸 수 있다. 이 문법이 익숙하지 않으면 처음에는 항상 `if...else`를 쓰면 된다.

## 목록 렌더링

목록에는 `for` 루프나 배열 `map()`을 쓴다. 각 항목에는 형제 사이에서 유일한 `key`를 준다. 보통 데이터베이스 ID처럼 데이터에서 온 값을 쓴다. React는 나중에 항목을 넣거나 지우거나 순서를 바꿀 때 이 키로 무슨 일이 있었는지 안다.

```jsx
const products = [
  { title: 'Cabbage', isFruit: false, id: 1 },
  { title: 'Garlic', isFruit: false, id: 2 },
  { title: 'Apple', isFruit: true, id: 3 },
];

export default function ShoppingList() {
  const listItems = products.map(product =>
    <li
      key={product.id}
      style={{
        color: product.isFruit ? 'magenta' : 'darkgreen'
      }}
    >
      {product.title}
    </li>
  );

  return (
    <ul>{listItems}</ul>
  );
}
```

## 이벤트에 응답하기

컴포넌트 안에 이벤트 핸들러 함수를 선언해 이벤트에 응답한다.

```jsx
function MyButton() {
  function handleClick() {
    alert('You clicked me!');
  }

  return (
    <button onClick={handleClick}>
      Click me
    </button>
  );
}
```

`onClick={handleClick}`에는 끝에 괄호가 없다. 핸들러를 호출하지 않고 넘기기만 한다. 사용자가 버튼을 누르면 React가 그 함수를 호출한다.

## 화면 갱신하기

컴포넌트가 정보를 기억하고 보여 주려면 상태를 넣는다. 먼저 React에서 `useState`를 가져온다. `useState`는 현재 상태와, 그 상태를 바꾸는 함수를 돌려준다. 이름은 아무거나 쓸 수 있지만 관례는 `[something, setSomething]`이다.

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

처음 버튼을 보여 줄 때 `count`는 `useState(0)`에 넘긴 `0`이다. `setCount`를 호출하면 React가 컴포넌트 함수를 다시 호출한다. 이것을 리렌더라고 한다. 같은 컴포넌트를 여러 번 렌더하면 각각 자기 상태를 가진다.

## Hook 쓰기

`use`로 시작하는 함수를 Hook이라고 한다. `useState`는 React가 제공하는 내장 Hook이다. 기존 Hook을 조합해 직접 Hook을 만들 수도 있다. Hook은 다른 함수보다 제약이 있다. 컴포넌트나 다른 Hook의 맨 위에서만 호출한다. 조건이나 루프 안에서 `useState`를 쓰고 싶으면 새 컴포넌트를 뽑아 그 안에 둔다.

## 컴포넌트 사이에 데이터 공유하기

여러 컴포넌트가 같은 값을 공유하고 함께 갱신되어야 하면, 상태를 개별 버튼에서 가장 가까운 공통 부모로 올린다. Quick Start 예에서는 `MyApp`이다. 부모의 상태와 핸들러를 props로 내려 준다. 이렇게 올리는 것을 lifting state up이라고 한다.

```jsx
import { useState } from 'react';

export default function MyApp() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <div>
      <h1>Counters that update together</h1>
      <MyButton count={count} onClick={handleClick} />
      <MyButton count={count} onClick={handleClick} />
    </div>
  );
}

function MyButton({ count, onClick }) {
  return (
    <button onClick={onClick}>
      Clicked {count} times
    </button>
  );
}
```

버튼을 누르면 `onClick`이 실행되고, 그 안의 `setCount(count + 1)`이 `MyApp`의 `count`를 올린다. 새 `count`는 각 버튼에 prop으로 내려가므로 모두 같은 값을 보여 준다.

Quick Start 페이지 자체에는 챌린지가 없다. 컴포넌트, JSX, 상태, props의 챌린지는 이후 Learn 노트에 있다.

## 이 노트에서 펼치지 않은 공식 페이지

- Quick Start가 가리키는 MDN, javascript.info의 JavaScript 문법 본문. React 문서가 아닌 JavaScript 참고 문서다
- Quick Start가 연결하는 HTML to JSX 변환기 사용법. 외부 변환 도구다
- 문서 홈의 컨퍼런스 영상과 커뮤니티 소개. 학습 장과 레퍼런스 본문이 아니다
