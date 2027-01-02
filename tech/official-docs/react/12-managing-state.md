# 상태 관리: 입력, 공유, 리듀서, 컨텍스트

확인일: 2027-01-01

공식 출처:

- https://react.dev/learn/managing-state
- https://react.dev/learn/reacting-to-input-with-state
- https://react.dev/learn/choosing-the-state-structure
- https://react.dev/learn/sharing-state-between-components
- https://react.dev/learn/preserving-and-resetting-state
- https://react.dev/learn/extracting-state-logic-into-a-reducer
- https://react.dev/learn/passing-data-deeply-with-context
- https://react.dev/learn/scaling-up-with-reducer-and-context
- https://react.dev/reference/react/useReducer
- https://react.dev/reference/react/createContext
- https://react.dev/reference/react/useContext

[Managing State](https://react.dev/learn/managing-state)는 앱이 커질수록 상태 구성과 데이터 흐름을 의식적으로 다루라고 한다. 중복되거나 겹치는 상태는 흔한 버그 원인이다.

## 입력에 상태로 반응하기

React에서는 코드로 UI를 직접 고치지 않는다. “버튼을 비활성화하라”, “성공 메시지를 보여 줘라” 같은 명령을 쓰지 않는다. 대신 컴포넌트의 시각적 상태마다 보고 싶은 UI를 적고, 사용자 입력에 맞춰 상태를 바꾼다.

공식 퀴즈 폼은 `status`로 제출 버튼을 켜고 끄며, 성공이면 다른 화면을 반환한다.

```jsx
if (status === 'success') {
  return <h1>That's right!</h1>
}
```

제출 중에는 텍스트 영역과 버튼을 `disabled`로 두고, 오류가 있으면 `{error.message}`를 보여 준다. 정답은 `'lima'`다.

## 상태 구조 고르기

상태에는 중복되거나 겹치는 정보가 없어야 한다. 불필요한 상태가 있으면 갱신을 잊기 쉽다.

```jsx
const [firstName, setFirstName] = useState('');
const [lastName, setLastName] = useState('');
const [fullName, setFullName] = useState('');
```

`fullName`은 `firstName`과 `lastName`으로 계산할 수 있으므로 렌더 중에 만든다.

```jsx
const fullName = firstName + ' ' + lastName;
```

이 변화는 작아 보이지만, 많은 React 앱 버그가 이렇게 고쳐진다고 페이지가 적는다.

## 컴포넌트 사이에 상태 공유하기

두 컴포넌트의 상태가 항상 함께 바뀌어야 하면, 양쪽에서 상태를 빼고 가장 가까운 공통 부모로 옮긴 뒤 props로 내려 준다. 이것을 lifting state up이라고 하며, React 코드를 쓸 때 가장 흔한 일 중 하나다.

공식 아코디언은 한 번에 패널 하나만 열리게 한다. 올리는 순서는 세 단계다.

1. 자식 컴포넌트에서 상태를 뺀다.
2. 공통 부모에서 하드코딩한 데이터를 넘긴다.
3. 공통 부모에 상태를 넣고, 이벤트 핸들러와 함께 내려 준다.

```jsx
export default function Accordion() {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <>
      <h2>Almaty, Kazakhstan</h2>
      <Panel
        title="About"
        isActive={activeIndex === 0}
        onShow={() => setActiveIndex(0)}
      >
        With a population of about 2 million, Almaty is Kazakhstan's largest city.
      </Panel>
      <Panel
        title="Etymology"
        isActive={activeIndex === 1}
        onShow={() => setActiveIndex(1)}
      >
        The name comes from the Kazakh word for "apple".
      </Panel>
    </>
  );
}

function Panel({ title, children, isActive, onShow }) {
  return (
    <section className="panel">
      <h3>{title}</h3>
      {isActive ? (
        <p>{children}</p>
      ) : (
        <button onClick={onShow}>
          Show
        </button>
      )}
    </section>
  );
}
```

지역 상태가 있는 컴포넌트를 uncontrolled, 중요한 정보가 props로 움직이는 컴포넌트를 controlled라고 부른다. uncontrolled는 부모에서 쓰기 쉽고, controlled는 부모가 props로 동작을 완전히 정할 수 있다. 실제 컴포넌트는 보통 지역 상태와 props를 섞어 가진다.

각 고유한 상태에는 그 상태를 소유하는 컴포넌트가 있다. 이것을 단일 진실 공급원이라고 한다. 모든 상태가 한곳에 있다는 뜻이 아니라, 상태마다 그 정보를 가진 특정 컴포넌트가 있다는 뜻이다. 공유 상태를 복제하지 말고, 공통 부모로 올려 필요한 자식에게 내린다.

## 상태 유지와 재설정

리렌더할 때 React는 트리의 어느 부분을 남기고 어느 부분을 버릴지 정한다. 기본으로는 이전에 렌더한 트리와 맞아떨어지는 부분을 유지한다.

채팅 앱에서 메시지를 입력한 뒤 수신자를 바꾸면, 기본 동작으로는 입력이 초기화되지 않는다. `<Chat key={to.email} contact={to} />`처럼 다른 `key`를 주면, React는 수신자가 다를 때 다른 `Chat`으로 보고 처음부터 다시 만든다. 같은 컴포넌트를 렌더해도 입력 필드가 초기화된다.

## 상태 로직을 리듀서로 모으기

이벤트 핸들러에 상태 갱신이 흩어져 있으면, 모든 갱신 로직을 컴포넌트 밖의 리듀서 함수 하나로 모을 수 있다. 핸들러는 사용자가 한 일, 즉 액션만 지정한다.

```jsx
const [tasks, dispatch] = useReducer(
  tasksReducer,
  initialTasks
);

function handleAddTask(text) {
  dispatch({
    type: 'added',
    id: nextId++,
    text: text,
  });
}
```

```jsx
function tasksReducer(tasks, action) {
  switch (action.type) {
    case 'added': {
      return [...tasks, {
        id: action.id,
        text: action.text,
        done: false
      }];
    }
    case 'changed': {
      return tasks.map(t => {
        if (t.id === action.task.id) {
          return action.task;
        } else {
          return t;
        }
      });
    }
    case 'deleted': {
      return tasks.filter(t => t.id !== action.id);
    }
    default: {
      throw Error('Unknown action: ' + action.type);
    }
  }
}
```

[useReducer](https://react.dev/reference/react/useReducer)의 서명은 다음과 같다.

```js
const [state, dispatch] = useReducer(reducer, initialArg, init?)
```

리듀서는 순수해야 하고, 상태와 액션을 받아 다음 상태를 반환한다. `init`이 있으면 초기 상태는 `init(initialArg)`이고, 없으면 `initialArg`다. `dispatch`는 다음 렌더의 상태만 바꾼다. 리듀서 안에서 `state.age = state.age + 1`처럼 상태를 바꾸면 안 되고, 새 객체를 반환한다.

## 컨텍스트로 깊은 곳에 데이터 전달하기

props는 부모에서 자식으로 정보를 넘기는 기본 방법이다. 중간 컴포넌트를 여러 개 지나야 하거나, 많은 컴포넌트가 같은 정보가 필요하면 불편해진다. 이것을 prop drilling이라고 한다. 컨텍스트는 부모가 아래 트리의 어떤 컴포넌트에도, 깊이와 상관없이, props를 거치지 않고 정보를 주게 한다.

컨텍스트는 세 단계로 쓴다.

1. 컨텍스트를 만든다. `export const LevelContext = createContext(1);`
2. 데이터가 필요한 컴포넌트에서 읽는다. `const level = useContext(LevelContext);`
3. 데이터를 정하는 컴포넌트가 제공한다. `<LevelContext value={level}>`

React 19부터는 `<SomeContext>`를 제공자로 렌더할 수 있다. 이전 버전에서는 `<SomeContext.Provider>`를 쓴다. `useContext`는 호출한 컴포넌트 위의 가장 가까운 제공자 값을 돌려준다. 같은 컴포넌트가 반환한 제공자는 그 컴포넌트의 `useContext`에 영향을 주지 않는다. 제공자가 없으면 `createContext`에 넘긴 기본값을 쓴다. 기본값은 바뀌지 않는다. 시간에 따라 바꾸려면 상태와 함께 쓴다.

컨텍스트를 쓰기 전에 두 가지를 먼저 본다.

1. props 전달로 시작한다. 데이터 흐름이 드러난다.
2. 컴포넌트를 추출하고 JSX를 `children`으로 넘긴다. 데이터를 쓰지 않는 중간 계층이 줄어든다.

컨텍스트의 흔한 쓰임은 테마, 현재 계정, 라우팅, 상태 관리다. 컨텍스트는 CSS 상속과 비슷하게, 중간의 제공자가 값을 덮어쓸 수 있다. 서로 다른 컨텍스트는 서로를 덮어쓰지 않는다.

## 리듀서와 컨텍스트로 키우기

리듀서는 한 컴포넌트의 상태 갱신 로직을 모은다. 컨텍스트는 정보를 깊은 곳까지 전달한다. 복잡한 화면에서는 둘을 합친다. 복잡한 상태를 가진 부모가 리듀서로 상태를 관리하고, 트리 깊은 곳의 컴포넌트는 컨텍스트로 상태를 읽고 액션을 보내 상태를 바꾼다.

```jsx
export default function TaskApp() {
  return (
    <TasksProvider>
      <h1>Day off in Kyoto</h1>
      <AddTask />
      <TaskList />
    </TasksProvider>
  );
}
```

## 이 노트에서 펼치지 않은 공식 페이지

- Reacting to Input with State, Choosing the State Structure, Preserving and Resetting State의 챌린지와 나머지 예
- Extracting State Logic into a Reducer, Scaling Up with Reducer and Context의 전체 파일 구성
- useReducer Troubleshooting의 나머지 항목
- createContext의 `SomeContext.Consumer` 레거시 읽기 방식 세부
