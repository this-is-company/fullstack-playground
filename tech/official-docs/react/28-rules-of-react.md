# Rules of React

확인일: 2027-01-02

공식 출처:

- https://react.dev/reference/rules
- https://react.dev/reference/rules/components-and-hooks-must-be-pure
- https://react.dev/reference/rules/react-calls-components-and-hooks
- https://react.dev/reference/rules/rules-of-hooks

[Rules of React](https://react.dev/reference/rules)는 React다운 패턴을, 이해하기 쉽고 품질 높은 앱이 나오게 표현하는 규칙이다. 가이드가 아니라 규칙인 이유는, 어기면 앱에 버그가 생기기 쉽고 코드를 이해하고 추론하기 어려워지기 때문이다. Strict Mode와 ESLint 플러그인을 함께 쓰라고 권한다.

## 컴포넌트와 Hook은 순수해야 한다

[Components and Hooks must be pure](https://react.dev/reference/rules/components-and-hooks-must-be-pure)는 순수한 함수가 계산만 하고 그 이상은 하지 않는다고 적는다. 순수하면 이해하고 디버그하기 쉽고, React가 컴포넌트와 Hook을 올바르게 자동 최적화할 수 있다.

- 컴포넌트는 멱등해야 한다. 입력인 props, state, context가 같으면 항상 같은 출력을 반환한다고 가정한다.
- 부수 효과는 렌더 밖에서 실행한다. React는 더 나은 사용자 경험을 위해 컴포넌트를 여러 번 렌더할 수 있다. 이벤트 핸들러와 Effect는 렌더 중에 실행되지 않는다.
- props와 state는 불변이다. 한 렌더에 대해 props와 state는 불변 스냅샷이다. 직접 바꾸지 않는다.
- Hook에 넘긴 인수와 Hook이 돌려준 값은 불변이다. JSX의 props처럼, Hook에 넘긴 뒤에는 그 값을 바꾸지 않는다.
- JSX에 넘긴 뒤에는 값을 바꾸지 않는다. 변경이 필요하면 JSX를 만들기 전에 한다.

렌더 중에 방금 만든 지역 변수는 바꿀 수 있다. 렌더 전에 있던 객체나 변수는 바꾸지 않는다.

## React가 컴포넌트와 Hook을 호출한다

[React calls Components and Hooks](https://react.dev/reference/rules/react-calls-components-and-hooks)는 필요할 때 컴포넌트와 Hook을 렌더하는 책임이 React에 있다고 설명한다. 선언적이라는 말은, 컴포넌트 로직에서 무엇을 그릴지 말하면 React가 어떻게 보여 줄지 정한다는 뜻이다.

컴포넌트는 JSX에서만 쓴다. 일반 함수처럼 직접 호출하지 않는다.

```js
function BlogPost() {
  return <Layout><Article /></Layout>; // JSX로만 사용
}

function BlogPost() {
  return <Layout>{Article()}</Layout>; // 직접 호출하지 않음
}
```

컴포넌트에 Hook이 있으면, 루프나 조건에서 컴포넌트를 직접 호출할 때 Rules of Hooks를 어기기 쉽다. React가 렌더를 맡으면 다음이 가능하다.

- 컴포넌트가 함수 이상이 된다. 트리에서의 정체성에 묶인 지역 상태를 Hook으로 줄 수 있다.
- 컴포넌트 타입이 재조정에 참여한다. `<Feed>`에서 `<Profile>`로 바뀌면 React가 둘을 재사용하려 하지 않는다.
- 큰 트리를 다시 그리는 동안 브라우저가 다른 일을 할 수 있다.
- 개발 도구가 컴포넌트를 검사할 수 있다.
- 다시 그릴 필요가 없는 컴포넌트를 건너뛸 수 있다.

Hook도 일반 값처럼 주고받지 않는다. Hook은 컴포넌트 안에서만 호출한다.

## Rules of Hooks

Hook 규칙의 사용법은 [15-custom-hooks.md](15-custom-hooks.md)에 있다. 요약하면 다음과 같다.

- Hook은 맨 위에서만 호출한다. 루프, 조건, 중첩 함수, 이른 `return` 뒤에서 호출하지 않는다.
- Hook은 React 함수에서만 호출한다. 일반 JavaScript 함수에서는 호출하지 않는다.

`use`는 Hook이 아니므로 조건과 루프에서 호출할 수 있다. `eslint-plugin-react-hooks`의 `rules-of-hooks`가 이 차이를 반영한다.

## 이 노트에서 펼치지 않은 공식 페이지

- Components and Hooks must be pure의 나머지 예제와 세부 설명 전체
- React calls Components and Hooks가 Hook을 값으로 넘기지 말라는 절의 나머지 예
