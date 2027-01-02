# 이벤트에 응답하기

확인일: 2027-01-02

공식 출처:

- https://react.dev/learn/responding-to-events
- https://react.dev/learn/adding-interactivity

[Responding to Events](https://react.dev/learn/responding-to-events)는 JSX에 이벤트 핸들러를 붙이는 방법을 다룬다. 핸들러는 클릭, 호버, 폼 입력 포커스 같은 상호작용에 반응하는 함수다.

## 핸들러 추가하기

먼저 함수를 정의하고, 알맞은 JSX 태그에 prop으로 넘긴다.

```jsx
export default function Button() {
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

이벤트 핸들러 함수는 보통 컴포넌트 안에 정의하고, 이름은 `handle` 뒤에 이벤트 이름을 붙인다. `onClick={handleClick}`, `onMouseEnter={handleMouseEnter}`처럼 쓴다.

JSX 안에 인라인으로 쓸 수도 있다.

```jsx
<button onClick={() => {
  alert('You clicked me!');
}}>
```

이 방식들은 같다. 짧은 함수에는 인라인이 편하다.

핸들러에는 함수를 넘겨야 하며, 호출하면 안 된다.

| 함수를 넘김 | 함수를 호출함 |
| --- | --- |
| `<button onClick={handleClick}>` | `<button onClick={handleClick()}>` |
| `<button onClick={() => alert('...')}>` | `<button onClick={alert('...')}>` |

`handleClick()`처럼 괄호를 붙이면 렌더 중에 바로 실행된다. JSX의 `{`와 `}` 안 JavaScript는 즉시 실행되기 때문이다. 클릭 때 실행하려면 나중에 호출될 함수를 넘긴다.

## props 읽기와 핸들러 전달

핸들러는 컴포넌트 안에 있으므로 props에 접근할 수 있다.

```jsx
function AlertButton({ message, children }) {
  return (
    <button onClick={() => alert(message)}>
      {children}
    </button>
  );
}
```

자식의 이벤트 핸들러를 부모가 정하는 경우도 많다. 같은 `Button`이라도 어떤 곳은 영화를 재생하고, 어떤 곳은 이미지를 올릴 수 있다.

```jsx
function Button({ onClick, children }) {
  return (
    <button onClick={onClick}>
      {children}
    </button>
  );
}

function PlayButton({ movieName }) {
  function handlePlayClick() {
    alert(`Playing ${movieName}!`);
  }

  return (
    <Button onClick={handlePlayClick}>
      Play "{movieName}"
    </Button>
  );
}
```

디자인 시스템에서는 버튼이 스타일만 담고, `PlayButton`이나 `UploadButton`이 핸들러를 내려 주는 구성이 흔하다.

내장 `<button>`과 `<div>`는 `onClick` 같은 브라우저 이벤트 이름만 지원한다. 직접 만든 컴포넌트의 핸들러 prop 이름은 자유롭게 지을 수 있다. 관례는 `on` 뒤에 대문자다. `<button onClick={onSmash}>`처럼, 브라우저 버튼은 여전히 `onClick`이 필요하고, 커스텀 `Button`이 받는 이름은 `onSmash`여도 된다.

상호작용이 여러 개면 앱 개념에 맞는 이름을 쓴다. `Toolbar`는 `onPlayMovie`와 `onUploadImage`를 받을 수 있다. `App`은 `Toolbar`가 그 props를 어떻게 쓰는지 몰라도 된다. 나중에 키보드 단축키로 바꿀 여유도 남는다.

클릭을 다루려면 `<div onClick={handleClick}>` 대신 `<button onClick={handleClick}>`를 쓴다. 실제 브라우저 `<button>`은 키보드 탐색 같은 기본 동작을 준다. 기본 모양이 싫으면 CSS로 바꾼다.

## 이벤트 전파

핸들러는 자식에서 일어난 이벤트도 받는다. 이벤트는 발생한 곳에서 시작해 트리 위로 올라간다. 이것을 버블링 또는 전파라고 한다.

```jsx
export default function Toolbar() {
  return (
    <div className="Toolbar" onClick={() => {
      alert('You clicked on the toolbar!');
    }}>
      <button onClick={() => alert('Playing!')}>
        Play Movie
      </button>
      <button onClick={() => alert('Uploading!')}>
        Upload Image
      </button>
    </div>
  );
}
```

버튼을 누르면 버튼의 `onClick`이 먼저 실행되고, 이어서 부모 `<div>`의 `onClick`이 실행된다. 툴바 자체를 누르면 부모만 실행된다. React에서 모든 이벤트는 전파되지만, `onScroll`은 붙인 JSX 태그에서만 동작한다.

핸들러는 이벤트 객체를 유일한 인수로 받는다. 관례상 `e`라고 부른다. 전파를 막으려면 `e.stopPropagation()`을 호출한다.

```jsx
function Button({ onClick, children }) {
  return (
    <button onClick={e => {
      e.stopPropagation();
      onClick();
    }}>
      {children}
    </button>
  );
}
```

드물게 전파가 멈춰도 모든 클릭을 잡아야 하면 이벤트 이름 끝에 `Capture`를 붙인다. `<div onClickCapture={...}>`. 이벤트는 세 단계로 전파된다. 내려가며 `onClickCapture`를 호출하고, 클릭된 요소의 `onClick`을 실행하고, 올라가며 `onClick`을 호출한다. 캡처 이벤트는 라우터나 분석 코드에 쓰이며, 앱 코드에서는 거의 쓰지 않는다.

자식 핸들러에서 부모의 `onClick` prop을 직접 호출하는 방법도 있다. 전파와 달리 자동은 아니지만, 이벤트 때문에 실행되는 코드 전체를 따라가기 쉽다.

## 기본 동작 막기

어떤 브라우저 이벤트에는 기본 동작이 있다. `<form>` 안의 버튼을 누르면 기본적으로 페이지 전체가 새로고침된다.

```jsx
export default function Signup() {
  return (
    <form onSubmit={e => {
      e.preventDefault();
      alert('Submitting!');
    }}>
      <input />
      <button>Send</button>
    </form>
  );
}
```

`e.stopPropagation()`과 `e.preventDefault()`는 서로 다른 일을 한다.

- `e.stopPropagation()`은 위쪽 태그에 붙은 핸들러가 실행되지 않게 한다.
- `e.preventDefault()`는 기본 동작이 있는 몇몇 이벤트의 브라우저 기본 동작을 막는다.

## 이벤트 핸들러와 부수 효과

이벤트 핸들러는 부수 효과를 두기에 가장 좋은 곳이다. 렌더 함수와 달리 순수할 필요가 없다. 입력 값을 바꾸거나, 버튼에 맞춰 목록을 바꿀 수 있다. 정보를 바꾸려면 먼저 저장할 곳이 필요하다. React에서는 컴포넌트의 기억인 상태를 쓴다.

## 챌린지: 공식 풀이가 쓰는 방법

공식 출처: https://react.dev/learn/responding-to-events

- **Fix an event handler**: 렌더 중에 `handleClick()`을 호출하면 핸들러가 전달되지 않는다. `onClick={handleClick}`처럼 함수를 넘기거나, `onClick={() => handleClick()}`처럼 다른 함수로 감싼다.
- **Wire up the events**: 색 바꾸기 버튼에 핸들러를 붙인다. 클릭이 위로 전파되어 카운터가 오르면 `e.stopPropagation()`으로 막고, `onChangeColor`는 그대로 호출한다.

## 이 노트에서 펼치지 않은 공식 페이지

- 화살표 함수에 대한 페이지가 연결하는 JavaScript 참고 문서. React 문서가 아닌 JavaScript 참고다
