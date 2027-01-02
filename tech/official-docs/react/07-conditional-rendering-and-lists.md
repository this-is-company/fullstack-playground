# 조건부 렌더링과 목록

확인일: 2027-01-02

공식 출처:

- https://react.dev/learn/conditional-rendering
- https://react.dev/learn/rendering-lists

## 조건부 렌더링

[Conditional Rendering](https://react.dev/learn/conditional-rendering)은 React에 조건 전용 문법이 없다고 적는다. `if`, `&&`, `? :` 같은 JavaScript 문법으로 JSX를 조건에 따라 렌더한다.

### 조건에 따라 다른 JSX 반환하기

포장 목록의 `Item`은 `isPacked`가 참이면 체크 표시를 붙인다.

```jsx
function Item({ name, isPacked }) {
  if (isPacked) {
    return <li className="item">{name} ✅</li>;
  }
  return <li className="item">{name}</li>;
}
```

아무것도 렌더하지 않으려면 `null`을 반환한다. 컴포넌트는 무언가를 반환해야 하므로, 빈 결과를 원할 때 `null`을 쓴다.

```jsx
function Item({ name, isPacked }) {
  if (isPacked) {
    return null;
  }
  return <li className="item">{name}</li>;
}
```

실제로 컴포넌트가 `null`을 반환하는 일은 흔하지 않다. 더 자주 쓰는 방법은 부모 JSX에서 그 컴포넌트를 넣거나 빼는 것이다.

### JSX 일부만 조건부로 넣기

두 갈래가 같은 `<li>`를 반복하면 유지보수가 어려워진다. 작은 JSX만 조건부로 넣을 수 있다.

삼항 연산자는 JSX 안에서 쓸 수 있다.

```jsx
return (
  <li className="item">
    {isPacked ? (
      <del>
        {name + ' ✅'}
      </del>
    ) : (
      name
    )}
  </li>
);
```

`{cond ? <A /> : <B />}`는 `cond`가 참이면 `<A />`, 아니면 `<B />`를 렌더한다는 뜻이다. JSX 요소는 내부 상태를 가진 인스턴스가 아니므로, 두 갈래가 같은 `<li>`를 반환하는 것과 결과가 같다. 중첩이 많아지면 자식 컴포넌트로 나눈다.

논리 AND(`&&`)는 조건이 참일 때만 JSX를 렌더할 때 쓴다.

```jsx
return (
  <li className="item">
    {name} {isPacked && '✅'}
  </li>
);
```

왼쪽이 참이면 오른쪽 값을 돌려주고, 거짓이면 식 전체가 `false`가 된다. React는 `false`를 `null`, `undefined`와 같이 JSX 트리의 빈 자리로 보고 아무것도 그리지 않는다.

`&&` 왼쪽에 숫자를 두면 안 된다. 왼쪽이 `0`이면 식 전체가 `0`이 되고, React는 `0`을 그린다. `messageCount && <p>New messages</p>`는 `messageCount`가 `0`일 때 화면 없이 끝나는 것이 아니라 `0`을 보여 준다. 왼쪽을 불리언으로 만든다. `messageCount > 0 && <p>New messages</p>`.

단축 문법이 코드를 흐리면 `if`와 변수를 쓴다.

```jsx
function Item({ name, isPacked }) {
  let itemContent = name;
  if (isPacked) {
    itemContent = name + " ✅";
  }
  return (
    <li className="item">
      {itemContent}
    </li>
  );
}
```

이 방식은 가장 길지만 가장 유연하다. 텍스트뿐 아니라 임의의 JSX에도 쓸 수 있다. 처음에는 편한 하나를 고르고, 다른 방식을 잊으면 이 페이지를 다시 보면 된다.

## 목록 렌더링

[Rendering Lists](https://react.dev/learn/rendering-lists)는 비슷한 컴포넌트를 데이터 모음에서 여러 개 보여 줄 때 `filter()`와 `map()`을 쓰라고 안내한다. 각 배열 항목에는 `key`가 필요하다. 보통 데이터베이스 ID를 `key`로 쓴다.

### 배열에서 데이터 렌더하기

목록 항목의 차이는 내용, 즉 데이터다. 데이터를 배열에 두고 `map()`으로 컴포넌트 배열을 만든다.

1. 데이터를 배열로 옮긴다.
2. `people.map(person => <li>{person}</li>)`로 JSX 노드 배열을 만든다.
3. `<ul>{listItems}</ul>`로 감싸 반환한다.

```jsx
const people = [
  'Creola Katherine Johnson: mathematician',
  'Mario José Molina-Pasquel Henríquez: chemist',
  'Mohammad Abdus Salam: physicist',
  'Percy Lavon Julian: chemist',
  'Subrahmanyan Chandrasekhar: astrophysicist'
];

export default function List() {
  const listItems = people.map(person =>
    <li>{person}</li>
  );
  return <ul>{listItems}</ul>;
}
```

키가 없으면 콘솔에 `Each child in a list should have a unique "key" prop.` 경고가 나온다.

### 배열 거르기

직업이 `'chemist'`인 사람만 보여 주려면 `filter()`로 새 배열을 만든 뒤 `map()`한다.

```jsx
const chemists = people.filter(person =>
  person.profession === 'chemist'
);
const listItems = chemists.map(person =>
  <li key={person.id}>
    <img
      src={getImageUrl(person)}
      alt={person.name}
    />
    <p>
      <b>{person.name}:</b>
      {' ' + person.profession + ' '}
      known for {person.accomplishment}
    </p>
  </li>
);
```

화살표 함수는 `=>` 바로 뒤의 식을 암시적으로 반환한다. `=> {`로 블록을 열면 `return`을 직접 써야 한다. 빠뜨리면 아무것도 반환되지 않는다.

### key로 목록 항목의 자리 지키기

`map()` 안의 JSX 요소에는 항상 키가 필요하다. 키는 그 배열의 다른 항목과 구분되는 문자열이나 숫자다. `<li key={person.id}>`. 항목이 움직이거나, 끼워지거나, 지워질 때 React가 각 컴포넌트가 어떤 항목에 해당하는지 맞춘다. 키는 렌더 중에 만들지 말고 데이터에 넣는 편이 낫다.

항목 하나가 DOM 노드 여러 개를 그려야 할 때, 짧은 `<>...</>`에는 키를 줄 수 없다. `<div>`로 감싸거나 `<Fragment key={person.id}>`를 쓴다. Fragment는 DOM에서 사라지므로 `<h1>`, `<p>`가 평평한 목록이 된다.

키를 어디서 가져오는지는 데이터 출처에 따라 다르다.

- 데이터베이스 데이터: 데이터베이스 키나 ID
- 로컬에서 만들고 저장하는 데이터: 증가 카운터, `crypto.randomUUID()`, 또는 `uuid` 같은 패키지

키의 규칙은 다음과 같다.

- 키는 형제 사이에서 유일해야 한다. 다른 배열의 JSX 노드에는 같은 키를 써도 된다.
- 키는 바뀌면 안 된다. 렌더 중에 만들지 않는다.

배열 인덱스를 키로 쓰면, 항목을 넣거나 지우거나 순서를 바꿀 때 인덱스가 바뀌어 헷갈리는 버그가 난다. 키를 빼면 React가 인덱스를 쓴다. `key={Math.random()}`처럼 렌더 중에 키를 만들면 매 렌더마다 키가 맞지 않아 컴포넌트와 DOM이 다시 만들어지고, 목록 안의 사용자 입력이 사라진다. 데이터에 기반한 안정적인 ID를 쓴다.

컴포넌트는 `key`를 prop으로 받지 않는다. 키는 React만의 힌트다. 컴포넌트에 ID가 필요하면 별도 prop으로 넘긴다. `<Profile key={id} userId={id} />`.

## 챌린지: 공식 풀이가 쓰는 방법

공식 출처:

- https://react.dev/learn/conditional-rendering
- https://react.dev/learn/rendering-lists

- **Show an icon for incomplete items with `? :`**: `isPacked`에 따라 체크 표시나 다른 아이콘을 삼항 연산자로 고른다.
- **Show the item importance with `&&`**: `importance > 0 && ...`로 쓴다. `importance &&`는 `0`일 때 `0`을 그린다. 이름과 라벨 사이 공백은 Fragment나 문자열로 넣는다.
- **Refactor a series of `? :` to `if` and variables**: 음료마다 정보를 변수에 모은 뒤 JSX에 넣는다. 조건을 없애고 객체에 정보를 옮겨도 된다.
- **Splitting a list in two**: `filter()`를 두 번 써서 두 배열을 만들고 각각 `map`한다. 반복되는 목록은 컴포넌트로 뺄 수 있다. `people`이 바뀌지 않으면 컴포넌트 밖에서 배열을 만들어도 된다.
- **Nested lists in one component**: 바깥 목록의 `key`는 레시피 `id`를 쓴다. 재료에 ID가 없고 한 레시피 안에서 이름이 겹치지 않으면 이름을 `key`로 쓸 수 있다. 순서를 바꿀 수 있으면 인덱스는 안전하지 않다.
- **Extracting a list item component**: `map` 안의 JSX를 `Recipe`로 옮기고 props로 넘긴다. `{...recipe}`로 펼칠 수 있다. `key`는 `Recipe` 안이 아니라 배열 안의 `<Recipe>`에 남긴다.
- **List with a separator**: 수동 루프로 `<hr />`와 글을 결과 배열에 넣는다. 인덱스가 겹치면 `key={i + '-text'}`처럼 접미사를 준다. 키가 필요하면 `<>...</>` 대신 `<Fragment key={...}>`를 쓴다.

## 이 노트에서 펼치지 않은 공식 페이지

- Rendering Lists 예제의 `data.js`, `utils.js` 전체. 예제 데이터와 보조 함수다
