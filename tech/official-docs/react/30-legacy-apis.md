# Legacy React API

확인일: 2027-01-02

공식 출처:

- https://react.dev/reference/react/legacy
- https://react.dev/reference/react/Children
- https://react.dev/reference/react/cloneElement
- https://react.dev/reference/react/Component
- https://react.dev/reference/react/createElement
- https://react.dev/reference/react/createRef
- https://react.dev/reference/react/forwardRef
- https://react.dev/reference/react/isValidElement
- https://react.dev/reference/react/PureComponent

[Legacy React APIs](https://react.dev/reference/react/legacy)는 `react` 패키지에서 내보내지만, 새로 쓰는 코드에는 권하지 않는 API다. 각 페이지가 대안을 적는다.

## Children

[`Children`](https://react.dev/reference/react/Children)은 `children` prop으로 받은 JSX를 다루고 변환한다. 사용이 흔하지 않고 깨지기 쉬운 코드를 만들 수 있다고 페이지가 경고한다.

```js
const mappedChildren = Children.map(children, child =>
  <div className="Row">
    {child}
  </div>
);
```

메서드는 `Children.map`, `Children.forEach`, `Children.count`, `Children.only`, `Children.toArray`다. `Children` 메서드는 자식으로 넘긴 커스텀 컴포넌트의 **렌더 결과**가 아니라, 넘겨진 요소 자체를 본다.

대안은 다음과 같다.

- 여러 컴포넌트를 따로 내보낸다.
- 객체 배열을 prop으로 받는다.
- 렌더를 맞춤 설정하는 render prop을 호출한다.

## cloneElement와 isValidElement

[`cloneElement`](https://react.dev/reference/react/cloneElement)는 다른 요소를 출발점으로 새 React 요소를 만든다.

```js
const clonedElement = cloneElement(element, props, ...children)
```

사용이 흔하지 않고 깨지기 쉬운 코드를 만들 수 있다. 보통은 JSX로 요소를 직접 쓰거나, 필요한 값을 props로 넘긴다.

[`isValidElement`](https://react.dev/reference/react/isValidElement)는 값이 React 요소인지 검사한다. 보통 `cloneElement`와 함께 쓰였다.

```js
const isElement = isValidElement(value)
```

## Component와 PureComponent

[`Component`](https://react.dev/reference/react/Component)는 JavaScript 클래스로 React 컴포넌트를 정의하는 기반 클래스다. 클래스 컴포넌트는 여전히 지원되지만, 새 코드에는 권하지 않는다.

```js
class Greeting extends Component {
  render() {
    return <h1>Hello, {this.props.name}!</h1>;
  }
}
```

함수 컴포넌트와 Hook으로 옮기라고 안내한다. 클래스의 `this.props`, `this.state`, `this.setState`, 생명주기 메서드는 함수 컴포넌트의 props, `useState`, Effect에 대응한다.

[`PureComponent`](https://react.dev/reference/react/PureComponent)는 `Component`와 비슷하지만, props와 state가 같으면 리렌더를 건너뛴다. 함수 컴포넌트에서는 `memo`가 같은 역할을 한다. React Compiler는 컴포넌트 메모이제이션을 자동으로 적용할 수 있다.

## createElement, createRef, forwardRef

[`createElement`](https://react.dev/reference/react/createElement)는 React 요소를 만든다. JSX 대신 쓸 수 있다.

```js
const element = createElement(type, props, ...children)
```

보통은 JSX를 쓴다. JSX는 `createElement` 호출로 바뀐다.

[`createRef`](https://react.dev/reference/react/createRef)는 임의의 값을 담을 수 있는 ref 객체를 만든다. 주로 클래스 컴포넌트에서 쓴다. 함수 컴포넌트는 `useRef`를 쓴다.

```js
class MyInput extends Component {
  inputRef = createRef();
}
```

[`forwardRef`](https://react.dev/reference/react/forwardRef)는 컴포넌트가 부모에게 DOM 노드를 ref로 공개하게 한다.

```js
const SomeComponent = forwardRef(render)
```

React 19에서는 `forwardRef`가 필요 없다. `ref`를 prop으로 넘긴다. `forwardRef`는 이후 릴리스에서 deprecated될 예정이라고 페이지가 적는다. 사용법은 [13-refs.md](13-refs.md)의 “다른 컴포넌트의 DOM 노드에 접근하기”에 있다.

```jsx
function MyInput({ ref }) {
  return <input ref={ref} />;
}
```

## React 19에서 제거된 API

- `createFactory`: JSX를 쓴다.
- 클래스 컴포넌트의 `static contextTypes`, `static childContextTypes`: `static contextType`을 쓴다.
- 클래스 컴포넌트의 `static getChildContext`: Context를 쓴다.
- 클래스 컴포넌트의 `static propTypes`: TypeScript 같은 타입 시스템을 쓴다.
- 클래스 컴포넌트의 `this.refs`: `createRef`를 쓴다.

## 이 노트에서 펼치지 않은 공식 페이지

- Component 페이지의 생명주기 메서드, `setState`, Error Boundary 세부 전체. 새 코드는 함수 컴포넌트를 권한다
- Children, cloneElement, forwardRef의 Usage와 Troubleshooting 샌드박스 전체
- React 18 문서에만 있는 제거된 API 페이지 본문
