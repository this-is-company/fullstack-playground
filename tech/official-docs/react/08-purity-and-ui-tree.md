# 순수한 컴포넌트와 UI 트리

확인일: 2027-01-01

공식 출처:

- https://react.dev/learn/keeping-components-pure
- https://react.dev/learn/understanding-your-ui-as-a-tree
- https://react.dev/learn/describing-the-ui
- https://react.dev/reference/react/StrictMode
- https://react.dev/reference/rules/components-and-hooks-must-be-pure

## 순수 함수로서의 컴포넌트

[Keeping Components Pure](https://react.dev/learn/keeping-components-pure)는 순수한 함수의 두 가지를 적는다.

- 자기 일만 한다. 호출 전에 있던 객체나 변수를 바꾸지 않는다.
- 같은 입력에는 같은 출력을 낸다.

`y = 2x`에서 `x = 3`이면 `y`는 항상 `6`이다. React는 모든 컴포넌트가 순수 함수라고 가정한다. 같은 입력이면 항상 같은 JSX를 반환해야 한다.

```jsx
function Recipe({ drinkers }) {
  return (
    <ol>
      <li>Boil {drinkers} cups of water.</li>
      <li>Add {drinkers} spoons of tea and {0.5 * drinkers} spoons of spice.</li>
      <li>Add {0.5 * drinkers} cups of milk to boil and sugar to taste.</li>
    </ol>
  );
}
```

`drinkers={2}`이면 JSX에 `2 cups of water`가 들어 있다. 항상 그렇다.

렌더 과정은 항상 순수해야 한다. 컴포넌트는 JSX만 반환하고, 렌더 전에 있던 객체나 변수를 바꾸면 안 된다.

```jsx
let guest = 0;

function Cup() {
  // Bad: changing a preexisting variable!
  guest = guest + 1;
  return <h2>Tea cup for guest #{guest}</h2>;
}
```

이 컴포넌트는 바깥의 `guest`를 읽고 쓴다. 여러 번 호출하면 다른 JSX가 나온다. `guest`를 prop으로 넘기면 순수해진다.

```jsx
function Cup({ guest }) {
  return <h2>Tea cup for guest #{guest}</h2>;
}

export default function TeaSet() {
  return (
    <>
      <Cup guest={1} />
      <Cup guest={2} />
      <Cup guest={3} />
    </>
  );
}
```

컴포넌트가 특정 순서로 렌더된다고 기대하면 안 된다. 렌더는 시험처럼, 각 컴포넌트가 혼자 JSX를 계산해야 한다.

렌더 중에 읽을 수 있는 입력은 props, state, context다. 이 입력은 읽기 전용으로 다룬다. 사용자 입력에 맞춰 무언가를 바꾸려면 변수에 쓰지 말고 상태를 설정한다.

Strict Mode는 개발 중에 각 컴포넌트 함수를 두 번 호출한다. 불순한 컴포넌트는 두 번 호출하면 결과가 달라진다. 순수한 컴포넌트는 두 번 호출해도 결과가 같다. Strict Mode는 운영에 영향이 없다. 루트를 `<React.StrictMode>`로 감싸면 켤 수 있다. 일부 프레임워크는 기본으로 켠다.

렌더 중에 방금 만든 변수와 객체는 바꿔도 된다. 이것을 지역 변경(local mutation)이라고 한다.

```jsx
function TeaGathering() {
  const cups = [];
  for (let i = 1; i <= 12; i++) {
    cups.push(<Cup key={i} guest={i} />);
  }
  return cups;
}
```

`cups`와 `[]`를 `TeaGathering` 안에서 같은 렌더 중에 만들었으므로, 바깥 코드는 이 일을 모른다.

화면 갱신, 애니메이션 시작, 데이터 변경처럼 렌더 밖에서 일어나는 일을 부수 효과라고 한다. React에서 부수 효과는 보통 이벤트 핸들러에 둔다. 핸들러는 컴포넌트 안에 정의되지만 렌더 중에는 실행되지 않으므로 순수할 필요가 없다. 맞는 핸들러를 찾지 못했을 때 마지막 수단으로 `useEffect`를 쓴다. 가능하면 로직을 렌더만으로 표현한다.

순수성을 지키면 같은 입력이 같은 결과를 내므로 서버 같은 다른 환경에서도 컴포넌트를 실행할 수 있고, 입력이 바뀌지 않은 컴포넌트의 렌더를 건너뛸 수 있으며, 깊은 트리 렌더 도중에 데이터가 바뀌면 오래된 렌더를 다시 시작할 수 있다.

## UI를 트리로 보기

[Your UI as a Tree](https://react.dev/learn/understanding-your-ui-as-a-tree)는 React가 컴포넌트와 모듈의 관계를 트리로 모델링한다고 설명한다. Describing the UI 장 소개도 같은 내용을 요약한다.

- 렌더 트리는 컴포넌트의 부모·자식 관계를 나타낸다. 루트에 가까운 컴포넌트는 상위 컴포넌트, 자식이 없는 컴포넌트는 잎 컴포넌트다. 이 구분은 데이터 흐름과 렌더 성능을 이해하는 데 쓰인다.
- 모듈 의존 트리는 JavaScript 모듈 관계를 나타낸다. 빌드 도구는 이 트리로 클라이언트가 받을 JavaScript를 묶는다. 번들이 크면 사용자 경험이 나빠진다. 의존 트리를 이해하면 그런 문제를 디버그하기 쉽다.

## 이 노트에서 펼치지 않은 공식 페이지

- Keeping Components Pure의 챌린지 정답
- https://react.dev/learn/understanding-your-ui-as-a-tree 본문의 트리 그림과 세부 설명
- https://react.dev/reference/rules 의 나머지 규칙 본문
- StrictMode가 켜는 개발 전용 동작의 나머지 목록
