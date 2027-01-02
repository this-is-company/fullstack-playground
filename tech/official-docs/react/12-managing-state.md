# 상태 관리: 입력, 공유, 리듀서, 컨텍스트

확인일: 2027-01-02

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

[Choosing the State Structure](https://react.dev/learn/choosing-the-state-structure)는 상태를 잘 짜면 고치고 디버그하기 쉬운 컴포넌트가 된다고 적는다. 원칙은 다음과 같다.

1. 관련 상태를 묶는다. 두 상태 변수를 항상 함께 갱신하면 하나로 합친다. 커서를 따라가는 점은 `x`, `y`를 `{ x, y }` 하나로 둔다.
2. 모순되는 상태를 피한다. `isSending`과 `isSent`가 동시에 참이 될 수 있으면 실수가 생긴다. `status`처럼 한 값으로 둔다.
3. 중복 상태를 피한다. props나 기존 상태로 렌더 중에 계산할 수 있으면 상태에 두지 않는다. `fullName`이 그 예다.
4. 상태가 같은 데이터를 여러 곳에 두지 않는다. 목록 전체와 선택된 항목 객체를 같이 두면 동기화가 깨진다. 선택된 `id`만 둔다.
5. 깊게 중첩된 상태를 피한다. 여행 계획처럼 계층이 깊으면 갱신이 어렵다. 가능하면 평평하게 둔다.

목표는 실수 없이 상태를 갱신하기 쉽게 만드는 것이다. 데이터베이스 정규화와 비슷하다. 페이지는 상태를 가능한 한 단순하게, 그보다 더 단순하지는 않게 만들라고 적는다.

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

useReducer Troubleshooting이 적는 내용은 useState와 비슷하다. `dispatch` 직후 로그에는 이전 상태가 남는다. 다음 상태가 `Object.is`로 같으면 화면이 안 바뀐다. 리듀서가 상태를 바꾸지 않고 반환을 빼먹으면 상태 일부나 전체가 `undefined`가 된다. 렌더 중에 조건 없이 `dispatch`하면 “Too many re-renders”가 난다. Strict Mode에서는 리듀서와 초기화 함수가 두 번 실행될 수 있으므로 순수해야 한다. 매 렌더 `createInitialTodos()`처럼 비싼 초기 상태를 다시 만들지 않으려면 `useReducer(reducer, null, createInitialTodos)`처럼 초기화 함수를 넘긴다.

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

## 챌린지: 공식 풀이가 쓰는 방법

공식 출처:

- https://react.dev/learn/reacting-to-input-with-state
- https://react.dev/learn/choosing-the-state-structure
- https://react.dev/learn/sharing-state-between-components
- https://react.dev/learn/preserving-and-resetting-state
- https://react.dev/learn/extracting-state-logic-into-a-reducer
- https://react.dev/learn/passing-data-deeply-with-context

- **Add and remove a CSS class**: 이미지가 활성인지 불리언 상태 하나로 기억하고, 그 상태로 두 요소의 `className`을 계산한다. 이미지 클릭이 배경 클릭으로 잡히지 않게 전파를 막는다. 두 JSX 조각이 같은 트리를 그리면 중첩이 맞아야 상태가 유지된다.
- **Profile editor**: 입력 값용 `firstName`, `lastName`과 편집 여부 `isEditing`을 둔다. `fullName`은 계산한다. `isEditing`에 따라 입력을 조건부 렌더한다.
- **Refactor the imperative solution without React**: 입력과 내용의 표시를 토글하고 라벨을 갱신하는 일을, 상태를 바꾸면 React가 DOM을 맞추는 선언적 코드로 옮긴다. React는 이전과 바뀌지 않은 속성은 건드리지 않는다.
- **Fix a component that's not updating**: `color` prop의 첫 값으로 상태를 초기화하면 prop이 바뀌어도 상태가 따라가지 않는다. 상태를 없애고 `color` prop을 그대로 쓴다.
- **Fix a broken packing list**: `total`, `packed`를 상태에 두지 말고 `items`에서 렌더 중에 계산한다. 핸들러는 `setItems`만 한다.
- **Fix the disappearing selection**: 선택된 편지 객체 대신 `highlightedId`를 둔다. 배열을 갱신해 객체가 바뀌어도 `letter.id === highlightedId`로 강조가 유지된다.
- **Implement multiple selection**: `selectedId` 대신 `selectedIds` 배열을 둔다. 항목이 많으면 `includes`가 느려지므로 `Set`을 상태에 두고 `has`로 확인한다. `Set`도 변경하지 않고 복사한 뒤 갱신한다.
- **Synced inputs**: `text` 상태와 `handleChange`를 부모로 올리고, 두 `Input`에 props로 내린다.
- **Filtering a list**: `query`를 `FilterableList`로 올리고, `filterItems(foods, query)` 결과를 `List`에 내린다.
- **Fix disappearing input text**: `if`/`else`에서 `Form`의 위치가 달라 컴포넌트 타입이 바뀌며 상태가 재설정된다. 두 분기에서 `Form`이 같은 위치에 나오게 합친다. `else` 앞에 `null`을 두는 방법도 있지만 알아보기 어렵다.
- **Swap two form fields**: 두 분기 모두에 `key`를 주어, 순서가 바뀌어도 React가 상태를 맞게 연결하게 한다.
- **Reset a detail form**: `EditContact`에 `key={selectedId}`를 주어, 연락처가 바뀌면 폼이 재설정되게 한다.
- **Clear an image while it's loading**: `<img>`에 `key`를 주면 `key`가 바뀔 때 DOM을 새로 만든다. 이미지마다 쓰면 깜빡이므로, 이미지와 글이 항상 맞게 할 때만 쓴다.
- **Fix misplaced state in the list**: 인덱스를 `key`로 쓰면 상태가 자리 순서에 묶인다. 연락처 ID를 `key`로 쓴다. `key`는 순서가 아니라 이름 있는 위치를 정한다.
- **Dispatch actions from event handlers**: 리듀서가 받는 액션 형태에 맞춰 핸들러에서 `dispatch`한다.
- **Clear the input on sending a message**: 알림은 이벤트 핸들러에서 보여 주고, 입력은 `edited_message` 또는 새 `sent_message` 액션으로 비운다. 액션 타입은 상태를 어떻게 바꿀지보다 사용자가 한 일을 적는 편이 낫다. 리듀서 안에 `alert`를 두지 않는다. 리듀서는 다음 상태만 계산하는 순수 함수다. Strict Mode는 리듀서를 여러 번 호출하므로, 리듀서의 알림이 두 번 뜬다.
- **Restore input values when switching between tabs**: 리듀서가 연락처마다 초안을 저장하게 바꾸고, `Messenger`는 현재 연락처의 메시지를 읽는다. 이벤트 핸들러는 바꾸지 않아도 된다.
- **Implement `useReducer` from scratch**: `dispatch`는 현재 상태와 액션으로 리듀서를 호출하고, 결과를 다음 상태로 저장한다. 액션은 다음 렌더까지 큐에 쌓이므로, 업데이터 함수와 비슷하다.
- **Replace prop drilling with context**: 중간 컴포넌트의 `imageSize`를 빼고, `ImageSizeContext`를 만들어 목록을 제공자로 감싼 뒤 `PlaceImage`에서 `useContext`로 읽는다.

Scaling Up with Reducer and Context와 Managing State 장 소개 페이지에는 챌린지가 없다. Scaling Up의 태스크 앱은 `TasksProvider`가 리듀서 상태를 컨텍스트로 내리고, `AddTask`와 `TaskList`가 그 값을 읽는다.

## 이 노트에서 펼치지 않은 공식 페이지

- createContext의 `SomeContext.Consumer` 레거시 읽기 방식 세부. 함수 컴포넌트는 `useContext`를 쓴다. 레거시 읽기는 [30-legacy-apis.md](30-legacy-apis.md)와 겹친다
- useReducer Usage의 나머지 샌드박스 전체. Troubleshooting 요지는 위에 적었다
- Choosing the State Structure의 Immer로 깊게 중첩된 상태를 갱신하는 샌드박스 전체
