# 컴포넌트에 props 넘기기

확인일: 2027-01-02

공식 출처:

- https://react.dev/learn/passing-props-to-a-component

[Passing Props to a Component](https://react.dev/learn/passing-props-to-a-component)는 컴포넌트가 props로 서로 통신한다고 설명한다. 부모는 자식에게 props를 주어 정보를 넘긴다. props는 HTML 속성을 떠올리게 하지만, 객체, 배열, 함수를 포함한 어떤 JavaScript 값도 넘길 수 있다.

## 익숙한 props

props는 JSX 태그에 넘기는 정보다. `<img>`에는 `className`, `src`, `alt`, `width`, `height`를 줄 수 있다. `<img>`에 줄 수 있는 props는 정해져 있고, React DOM은 HTML 표준을 따른다. 직접 만든 `<Avatar>`에는 원하는 props를 넘겨 모양을 맞출 수 있다.

```jsx
function Avatar() {
  return (
    <img
      className="avatar"
      src="https://react.dev/images/docs/scientists/1bX5QH6.jpg"
      alt="Lin Lanying"
      width={100}
      height={100}
    />
  );
}
```

## 넘기고 읽기

props를 넘기는 순서는 두 단계다.

1. 자식 태그에 props를 붙인다.
2. 자식 함수에서 props를 읽는다.

```jsx
import { getImageUrl } from './utils.js';

function Avatar({ person, size }) {
  return (
    <img
      className="avatar"
      src={getImageUrl(person)}
      alt={person.name}
      width={size}
      height={size}
    />
  );
}

export default function Profile() {
  return (
    <div>
      <Avatar
        size={100}
        person={{
          name: 'Katsuko Saruhashi',
          imageId: 'YfeOqp2'
        }}
      />
      <Avatar
        size={80}
        person={{
          name: 'Aklilu Lemma',
          imageId: 'OKS67lh'
        }}
      />
    </div>
  );
}
```

`person={{ ... }}`의 이중 중괄호는 JSX 중괄호 안의 객체다. 자식은 `function Avatar({ person, size })`처럼 이름을 나열해 읽는다. 이 문법은 구조 분해이며, `function Avatar(props)`에서 `props.person`을 읽는 것과 같다. 선언할 때 `(`와 `)` 안의 `{`와 `}`를 빠뜨리면 안 된다.

props는 함수의 인수와 같은 역할을 한다. React 컴포넌트 함수는 `props` 객체 하나를 받는다. 보통 전체 객체가 필요 없으므로 개별 props로 구조 분해한다.

props는 부모와 자식을 따로 생각하게 한다. `Profile`에서 `person`이나 `size`를 바꿔도 `Avatar`가 그 값을 어떻게 쓰는지 몰라도 된다. 반대로 `Avatar`의 쓰임을 바꿔도 `Profile`을 보지 않아도 된다.

## 기본값

props가 없을 때 쓸 기본값은 구조 분해에서 `=`로 준다.

```jsx
function Avatar({ person, size = 100 }) {
  // ...
}
```

`<Avatar person={...} />`처럼 `size`가 없거나 `size={undefined}`이면 `100`이 된다. `size={null}`이나 `size={0}`이면 기본값을 쓰지 않는다.

## 스프레드로 props 전달하기

컴포넌트가 받은 props를 자식에게 그대로 넘길 때는 스프레드를 쓸 수 있다.

```jsx
function Profile(props) {
  return (
    <div className="card">
      <Avatar {...props} />
    </div>
  );
}
```

스프레드는 절제해서 쓴다. 거의 모든 컴포넌트에서 쓴다면, 컴포넌트를 나누고 `children`으로 JSX를 넘기는 편이 나을 수 있다.

## children으로 JSX 넘기기

JSX 태그 안에 내용을 중첩하면, 부모 컴포넌트는 그 내용을 `children` prop으로 받는다.

```jsx
import Avatar from './Avatar.js';

function Card({ children }) {
  return (
    <div className="card">
      {children}
    </div>
  );
}

export default function Profile() {
  return (
    <Card>
      <Avatar
        size={100}
        person={{
          name: 'Katsuko Saruhashi',
          imageId: 'YfeOqp2'
        }}
      />
    </Card>
  );
}
```

`Card`는 안에 무엇이 렌더되는지 몰라도 감쌀 수 있다. `children`이 있는 컴포넌트는 부모가 임의의 JSX로 채울 수 있는 구멍처럼 동작한다. 패널, 그리드 같은 시각적 래퍼에 자주 쓴다.

## 시간에 따라 바뀌는 props

컴포넌트는 시간에 따라 다른 props를 받을 수 있다. 공식 예의 `Clock`은 부모에게서 `color`와 `time`을 받는다. `time`은 매초 바뀌고, `color`는 선택을 바꿀 때 바뀐다. props는 시작 때만의 값이 아니라, 그 시점의 데이터를 반영한다.

props는 불변이다. 컴포넌트가 props를 바꿔야 하면 부모에게 다른 props를 달라고 해야 한다. 예전 props 객체는 버려진다. props를 직접 바꾸려 하지 않는다. 사용자 입력에 응답하려면 상태를 설정한다. 상태는 [State: A Component's Memory](https://react.dev/learn/state-a-components-memory)에서 다룬다.

## 챌린지: 공식 풀이가 쓰는 방법

공식 출처: https://react.dev/learn/passing-props-to-a-component

- **Extract a component**: `Profile`이 `imageId`, `name`, `profession`, `awards`, `discovery`, `imageSize`를 props로 받게 한다. `imageSize`에는 기본값을 줄 수 있다. `awards`가 배열이면 `awards.length`로 개수를 셀 수 있다. 사람 정보를 객체 하나 prop으로 넘겨도 된다.
- **Adjust the image size based on a prop**: `Avatar` 안에서 `size`에 맞춰 `width`/`height`와 이미지 URL을 정한다. 고해상도 화면은 `window.devicePixelRatio`를 볼 수 있다. 이미지 요청 방식은 `Avatar` 안에 숨긴다.
- **Passing JSX in a `children` prop**: `Card`가 `children`을 받아 두 자리에서 같은 래퍼로 쓴다. 모든 카드에 제목이 필요하면 `title`을 별도 prop으로 둘 수 있다.

## 이 노트에서 펼치지 않은 공식 페이지

- 예제가 쓰는 `getImageUrl` 유틸리티 구현 전체. 학습 페이지의 보조 함수다
