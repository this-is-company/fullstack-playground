# 순수한 컴포넌트와 UI 트리

확인일: 2027-01-02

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

[Your UI as a Tree](https://react.dev/learn/understanding-your-ui-as-a-tree)는 React가 컴포넌트와 모듈의 관계를 트리로 모델링한다고 설명한다. 브라우저는 HTML을 DOM 트리로, CSS를 CSSOM 트리로 다룬다. 모바일 플랫폼도 뷰 계층을 트리로 나타낸다. React도 컴포넌트 관계를 트리로 관리한다. 이 트리는 데이터 흐름과 렌더·앱 크기 최적화를 이해하는 도구다.

### 렌더 트리

컴포넌트를 중첩하면 부모와 자식이 생긴다. 앱을 렌더할 때 이 관계를 렌더 트리로 그릴 수 있다. 공식 Inspirations 예에서 루트는 `App`이고, `App`이 `FancyText`와 `InspirationGenerator`를 렌더하며, `InspirationGenerator`가 `FancyText`와 `Copyright`를 렌더한다.

렌더 트리의 노드는 React 컴포넌트다. HTML 태그는 들어 있지 않다. React는 플랫폼에 묶이지 않으며, 웹에서는 HTML을, 다른 플랫폼에서는 그 플랫폼의 UI 기본 요소를 쓸 수 있다.

렌더 트리는 한 번의 렌더를 나타낸다. 조건부 렌더링이 있으면 데이터에 따라 자식이 달라지므로, 렌더마다 트리가 달라질 수 있다. 그래도 렌더 트리는 상위 컴포넌트와 잎 컴포넌트를 찾는 데 쓰인다. 상위 컴포넌트는 루트에 가깝고, 아래 모든 컴포넌트의 렌더 성능에 영향을 주며 복잡도가 큰 경우가 많다. 잎 컴포넌트는 자식이 없고 자주 다시 렌더되는 경우가 많다.

### 모듈 의존 트리

컴포넌트와 로직을 파일로 나누면 JavaScript 모듈이 생긴다. 모듈 의존 트리의 노드는 모듈이고, 가지는 그 모듈의 `import`다. 루트는 진입점 모듈이며, 보통 루트 컴포넌트를 담는다.

같은 Inspirations 앱의 의존 트리는 렌더 트리와 비슷하지만 다르다.

- 노드는 컴포넌트가 아니라 모듈이다.
- `inspirations.js`처럼 컴포넌트가 아닌 모듈도 들어간다.
- `Copyright.js`는 `App.js`가 import하므로 의존 트리에서는 `App.js` 아래에 있다. 렌더 트리에서 `Copyright`는 `InspirationGenerator`의 자식이다. `InspirationGenerator`가 `children`으로 JSX를 받기 때문이다.

번들러는 의존 트리로 클라이언트에 보낼 모듈을 정한다. 앱이 커지면 번들도 커지기 쉽다. 큰 번들은 내려받고 실행하는 비용이 크고, UI가 그려지는 시간을 늦출 수 있다.

## 챌린지: 공식 풀이가 쓰는 방법

공식 출처: https://react.dev/learn/keeping-components-pure

- **Fix a broken clock**: DOM을 직접 고치는 부수 효과가 필요 없다. 렌더에서 `className`을 계산해 JSX에 넣는다.
- **Fix a broken profile**: `currentPerson` 같은 기존 변수에 쓰면 `Profile`, `Header`, `Avatar`가 모두 불순해진다. 그 변수를 없애고 `person`을 props로 내린다. React는 컴포넌트 실행 순서를 보장하지 않으므로, 변수로 통신하지 않는다.
- **Fix a broken story tray**: props로 받은 `stories`에 `push`하면 렌더 전에 있던 배열을 바꾼다. Strict Mode는 컴포넌트를 두 번 호출하므로 “Create Story”가 두 번 붙는 것으로 드러난다. 배열을 건드리지 않고 “Create Story”를 따로 렌더하거나, 복사한 새 배열에만 `push`한다. `push`, `pop`, `reverse`, `sort`는 원본을 바꾸고, `slice`, `filter`, `map`은 새 배열을 만든다.

Your UI as a Tree 페이지에는 챌린지가 없다.

StrictMode의 개발 전용 동작 목록은 [17-reference-components-and-apis.md](17-reference-components-and-apis.md)에 있다. Rules of React 본문은 [28-rules-of-react.md](28-rules-of-react.md)에 있다.

## 이 노트에서 펼치지 않은 공식 페이지

- Your UI as a Tree의 트리 그림 자체. 글이 아닌 다이어그램이다
- Rules of React 각 페이지의 나머지 예제. 규칙 요약은 28번 노트에 있다
