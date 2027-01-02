# 컴포넌트와 JSX

확인일: 2027-01-02

공식 출처:

- https://react.dev/learn/describing-the-ui
- https://react.dev/learn/your-first-component
- https://react.dev/learn/importing-and-exporting-components
- https://react.dev/learn/writing-markup-with-jsx
- https://react.dev/learn/javascript-in-jsx-with-curly-braces

[Describing the UI](https://react.dev/learn/describing-the-ui)는 React를 UI를 렌더하는 JavaScript 라이브러리로 소개한다. UI는 버튼, 글, 이미지 같은 작은 단위로 만들고, React는 이를 재사용하고 중첩할 수 있는 컴포넌트로 합치게 한다.

## 첫 컴포넌트

React 컴포넌트는 마크업을 섞을 수 있는 JavaScript 함수다. HTML 태그처럼 컴포넌트를 조합하고, 순서를 바꾸고, 중첩해 페이지를 만든다.

```jsx
export default function Profile() {
  return (
    <img
      src="https://react.dev/images/docs/scientists/MK3eW3As.jpg"
      alt="Katherine Johnson"
    />
  )
}
```

만드는 순서는 세 단계다.

1. `export default`로 파일의 주 함수를 표시한다. 이것은 React 전용이 아닌 JavaScript 문법이다.
2. `function Profile() { }`로 함수를 정의한다. 이름은 대문자로 시작해야 한다.
3. 마크업을 반환한다. 이 문법이 JSX다.

`return`과 마크업이 다른 줄에 있으면 괄호로 감싼다. 괄호가 없으면 `return` 다음 줄의 코드는 무시된다.

정의한 컴포넌트는 다른 컴포넌트 안에 중첩한다.

```jsx
function Profile() {
  return (
    <img
      src="https://react.dev/images/docs/scientists/MK3eW3As.jpg"
      alt="Katherine Johnson"
    />
  );
}

export default function Gallery() {
  return (
    <section>
      <h1>Amazing scientists</h1>
      <Profile />
      <Profile />
      <Profile />
    </section>
  );
}
```

`<section>`은 소문자라서 HTML 태그이고, `<Profile />`는 대문자 `P`로 시작하므로 컴포넌트다. 브라우저는 결국 HTML을 본다. `Gallery`는 부모, 각 `Profile`은 자식이다. 컴포넌트는 한 번 정의하고 여러 곳에서 여러 번 쓸 수 있다.

컴포넌트는 다른 컴포넌트를 렌더할 수 있지만, 정의를 중첩하면 안 된다. 자식이 부모 데이터가 필요하면 정의를 중첩하지 말고 props로 넘긴다.

앱은 루트 컴포넌트에서 시작한다. 대부분의 React 앱은 버튼뿐 아니라 사이드바, 목록, 페이지까지 컴포넌트로 만든다. 기존 HTML에 상호작용만 더하는 사이트는 루트가 여러 개일 수 있다.

## 가져오기와 내보내기

한 파일에 여러 컴포넌트를 둘 수 있지만, 파일이 커지면 나누는 편이 낫다. 컴포넌트를 옮기는 순서는 세 단계다.

1. 컴포넌트를 둘 새 JS 파일을 만든다.
2. 그 파일에서 함수 컴포넌트를 내보낸다. 기본 내보내기나 이름 있는 내보내기를 쓴다.
3. 쓸 파일에서 같은 방식으로 가져온다.

```jsx
import Gallery from './Gallery.js';

export default function App() {
  return (
    <Gallery />
  );
}
```

루트 컴포넌트 파일은 예제에서 `App.js`다. 파일 기반 라우팅을 쓰는 프레임워크에서는 페이지마다 루트가 다를 수 있다. `'./Gallery.js'`와 `'./Gallery'`는 모두 동작하지만, 앞쪽이 네이티브 ES 모듈에 더 가깝다.

기본 내보내기는 파일에 하나뿐이다. 이름 있는 내보내기는 여러 개 둘 수 있다.

| 방식 | 내보내기 | 가져오기 |
| --- | --- | --- |
| Default | `export default function Button() {}` | `import Button from './Button.js';` |
| Named | `export function Button() {}` | `import { Button } from './Button.js';` |

기본 가져오기는 `import` 뒤 이름을 마음대로 쓸 수 있다. 이름 있는 가져오기는 양쪽 이름이 같아야 한다. 파일이 컴포넌트 하나만 내보내면 기본 내보내기를, 여러 값을 내보내면 이름 있는 내보내기를 쓰는 경우가 많다. `export default () => {}`처럼 이름 없는 컴포넌트는 디버그가 어려워 권하지 않는다.

## JSX 규칙

JSX는 JavaScript 파일 안에 HTML처럼 보이는 마크업을 쓰는 문법 확장이다. JSX와 React는 별개다. JSX는 문법 확장이고, React는 JavaScript 라이브러리다.

HTML을 그대로 붙이면 동작하지 않는 경우가 있다. JSX는 HTML보다 규칙이 많다.

1. 루트 요소는 하나여야 한다. 여러 요소를 반환하려면 `<div>`나 `<>...</>`로 감싼다. 빈 태그는 Fragment이며, 브라우저 HTML 트리에 흔적을 남기지 않는다.
2. 태그를 모두 닫는다. `<img>`는 `<img />`, `<li>oranges`는 `<li>oranges</li>`다.
3. 대부분의 속성은 camelCase다. `stroke-width`는 `strokeWidth`, `class`는 `className`이다. 역사적인 이유로 `aria-*`와 `data-*`는 HTML처럼 대시를 쓴다.

```jsx
export default function TodoList() {
  return (
    <>
      <h1>Hedy Lamarr's Todos</h1>
      <img
        src="https://react.dev/images/docs/scientists/yXOvdOSs.jpg"
        alt="Hedy Lamarr"
        className="photo"
      />
      <ul>
        <li>Invent new traffic lights</li>
        <li>Rehearse a movie scene</li>
        <li>Improve the spectrum technology</li>
      </ul>
    </>
  );
}
```

JSX는 내부에서 일반 JavaScript 객체로 바뀐다. 함수가 객체 두 개를 감싸지 않고 반환할 수 없듯이, JSX 태그 두 개도 다른 태그나 Fragment로 감싸야 한다. 기존 HTML·SVG를 옮길 때는 변환기를 쓸 수 있다. 속성을 틀리면 React가 콘솔에 고칠 후보를 보여 준다.

## 중괄호로 JavaScript 쓰기

문자열 속성은 따옴표로 넘긴다. 값을 동적으로 쓰려면 따옴표를 중괄호로 바꾼다.

```jsx
export default function Avatar() {
  const avatar = 'https://react.dev/images/docs/scientists/7vQD0fPs.jpg';
  const description = 'Gregorio Y. Zara';
  return (
    <img
      className="avatar"
      src={avatar}
      alt={description}
    />
  );
}
```

`className="avatar"`는 `"avatar"` 문자열을 넘기고, `src={avatar}`는 `avatar` 변수 값을 읽는다. 중괄호 안에는 `formatDate(today)` 같은 함수 호출을 포함한 어떤 JavaScript 식도 넣을 수 있다.

중괄호는 두 곳에서만 쓴다.

1. JSX 태그 안의 텍스트: `<h1>{name}'s To Do List</h1>`
2. 속성에서 `=` 바로 뒤: `src={avatar}`. `src="{avatar}"`는 `"{avatar}"` 문자열을 넘긴다.

`<{tag}>`처럼 태그 이름에는 중괄호를 쓸 수 없다.

객체를 넘기려면 중괄호를 한 번 더 쓴다. `person={{ name: "Hedy Lamarr", inventions: 5 }}`다. 인라인 CSS도 객체이므로 `style={{ backgroundColor: 'black', color: 'pink' }}`처럼 쓴다. 인라인 `style` 속성도 camelCase다. React는 인라인 스타일을 요구하지 않으며, 대부분의 경우 CSS 클래스로 충분하다.

## 챌린지: 공식 풀이가 쓰는 방법

공식 출처:

- https://react.dev/learn/your-first-component
- https://react.dev/learn/importing-and-exporting-components
- https://react.dev/learn/writing-markup-with-jsx
- https://react.dev/learn/javascript-in-jsx-with-curly-braces

- **Export the component**: 루트 컴포넌트에 `export default`를 붙인다. `export`만으로는 이 예의 기본 내보내기가 되지 않는다.
- **Fix the return statement**: `return`과 JSX를 한 줄에 두거나, `return (` 바로 뒤에서 괄호를 연다. 닫는 괄호 뒤에 세미콜론을 둔다.
- **Spot the mistake**: 컴포넌트 이름은 대문자로 시작한다. `profile`을 `Profile`로 바꾸고 사용하는 곳도 맞춘다.
- **Your own component**: 유효한 이름의 컴포넌트를 만들고 마크업을 반환한 뒤 내보낸다. 공식 예는 `Congratulations`가 `<h1>Good job!</h1>`를 반환한다.
- **Split the components further**: `Profile`, `Gallery` 등을 파일로 나누고, 이름 있는 내보내기나 기본 내보내기로 가져온다.
- **Convert some HTML to JSX**: 루트 요소 하나로 감싸고, `class`를 `className`으로, `<br>`를 `<br />`로 바꾸고, 태그를 올바르게 닫고 중첩한다.
- **Fix the mistake**: `{person}`은 객체 전체를 그리려 해서 오류가 난다. `{person.name}`처럼 문자열 필드를 읽는다.
- **Extract information into an object**: 이미지 URL을 `person.imageUrl`에 두고 중괄호로 읽는다.
- **Write an expression inside JSX curly braces**: `src={baseUrl + person.imageId + person.imageSize + '.jpg'}`처럼 식을 넣거나, `getImageUrl` 함수로 뺀다.

## 이 노트에서 펼치지 않은 공식 페이지

- DOM 공통 props의 전체 목록: [24-react-dom-components.md](24-react-dom-components.md)에 사용법을 정리했다. Common 페이지의 이벤트 전체 목록은 그 노트에서도 펼치지 않았다
- HTML to JSX 온라인 변환기 사용법
