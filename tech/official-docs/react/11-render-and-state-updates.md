# 렌더와 커밋, 상태 스냅샷, 객체와 배열 갱신

확인일: 2027-01-02

공식 출처:

- https://react.dev/learn/adding-interactivity
- https://react.dev/learn/render-and-commit
- https://react.dev/learn/state-as-a-snapshot
- https://react.dev/learn/queueing-a-series-of-state-updates
- https://react.dev/learn/updating-objects-in-state
- https://react.dev/learn/updating-arrays-in-state

[Adding Interactivity](https://react.dev/learn/adding-interactivity)는 시간에 따라 바뀌는 데이터를 상태라고 부른다. 어떤 컴포넌트에도 상태를 넣고 필요할 때 갱신할 수 있다.

## 렌더와 커밋

[Render and Commit](https://react.dev/learn/render-and-commit)은 컴포넌트가 화면에 나오기 전에 React가 렌더한다고 설명한다. UI를 요청하고 제공하는 과정은 세 단계다.

1. 렌더를 촉발한다.
2. 컴포넌트를 렌더한다.
3. DOM에 커밋한다.

장은 이 과정을 요리와 서빙에 비유한다. 컴포넌트는 재료로 요리를 만드는 주방이고, React는 주문을 받아 손님에게 가져가는 웨이터다.

렌더가 일어나는 이유는 두 가지다. 앱이 시작될 때의 첫 렌더와, 그 컴포넌트나 조상의 상태가 갱신된 뒤의 리렌더다. 첫 렌더는 대상 DOM 노드로 `createRoot`를 호출한 뒤 `root.render`에 컴포넌트를 넘겨 촉발한다. `set` 함수로 상태를 갱신하면 렌더가 큐에 들어간다.

렌더는 React가 컴포넌트를 호출하는 일이다. 첫 렌더에서는 루트 컴포넌트를 호출하고, 이후에는 상태 갱신이 촉발한 함수 컴포넌트를 호출한다. 중첩된 컴포넌트를 재귀로 호출해, 화면에 무엇을 그릴지 정한다. 첫 렌더에서는 DOM 노드를 만들고, 리렌더에서는 이전 렌더와 달라진 속성을 계산한다. 그 정보는 커밋 단계까지 쓰지 않는다. 렌더는 항상 순수해야 한다. 같은 입력이면 같은 JSX를 반환하고, 렌더 전에 있던 객체와 변수를 바꾸지 않는다. 개발 중 Strict Mode는 각 컴포넌트 함수를 두 번 호출해 불순한 실수를 드러낸다.

커밋 단계에서는 React가 DOM을 바꾼다. 첫 렌더에서는 `appendChild()`로 만든 노드를 화면에 넣고, 리렌더에서는 렌더 중에 계산한 최소 연산만 적용한다. 이전과 결과가 같으면 DOM을 건드리지 않는다. 공식 `Clock` 예에서 부모가 1초마다 다른 `time`을 넘겨도, `<input>`의 값은 유지된다. `<input>`이 이전과 같은 자리에 있으면 React는 그 입력과 `value`를 건드리지 않기 때문이다.

커밋이 끝나면 브라우저가 화면을 다시 그린다. 문서에서는 렌더와 헷갈리지 않도록 이 과정을 painting이라고 부른다. 갱신된 컴포넌트 아래를 전부 다시 렌더하는 기본 동작이 성능 문제가 되면, 문서의 Performance 절에 적힌 선택적 방법을 쓴다. 미리 최적화하지 말라고 안내한다.

## 상태는 스냅샷이다

[State as a Snapshot](https://react.dev/learn/state-as-a-snapshot)은 일반 JavaScript 변수와 달리 React 상태가 스냅샷처럼 동작한다고 설명한다. 상태를 설정해도 이미 가진 상태 변수는 바뀌지 않고, 리렌더가 촉발된다.

```js
console.log(count); // 0
setCount(count + 1); // Request a re-render with 1
console.log(count); // Still 0!
```

공식 채팅 예는 Send를 누른 뒤 수신자를 Bob으로 바꿔도, 5초 뒤 `alert`에는 Send를 누른 순간의 `message`와 `to`가 남는다고 보여 준다.

```jsx
function handleSubmit(e) {
  e.preventDefault();
  setTimeout(() => {
    alert(`You said ${message} to ${to}`);
  }, 5000);
}
```

## 여러 상태 갱신을 큐에 넣기

[Queueing a Series of State Updates](https://react.dev/learn/queueing-a-series-of-state-updates)의 `+3` 버튼은 `increment()`를 세 번 호출해도 점수가 한 번만 오른다. `setScore(score + 1)`은 이미 실행 중인 코드의 `score`를 바꾸지 않기 때문이다.

```js
setScore(score + 1); // setScore(0 + 1)
```

상태를 설정할 때 업데이터 함수를 넘기면 여러 갱신을 큐에 넣을 수 있다.

```jsx
function increment() {
  setScore(s => s + 1);
}
```

`setScore(s => s + 1)`로 바꾸면 `+3` 버튼이 점수를 세 번 올린다.

## 상태의 객체 갱신하기

상태에는 객체를 포함한 어떤 JavaScript 값이든 넣을 수 있다. 다만 상태에 둔 객체와 배열을 직접 바꾸면 안 된다. 갱신할 때는 새 객체를 만들거나 기존 객체를 복사한 뒤, 그 복사본으로 상태를 설정한다. 보통 `...` 스프레드로 복사한다.

```jsx
function handleNameChange(e) {
  setPerson({
    ...person,
    name: e.target.value
  });
}

function handleTitleChange(e) {
  setPerson({
    ...person,
    artwork: {
      ...person.artwork,
      title: e.target.value
    }
  });
}
```

중첩 객체를 바꿀 때는 바깥 객체와 안쪽 객체를 모두 복사한다. 복사가 번거로우면 Immer 같은 라이브러리를 쓸 수 있다고 공식 페이지가 안내한다. Adding Interactivity 장의 예는 `use-immer`를 함께 보여 준다.

## 상태의 배열 갱신하기

[Updating Arrays in State](https://react.dev/learn/updating-arrays-in-state)는 배열도 JavaScript에서는 변경 가능하지만, 상태에 둘 때는 불변으로 다루라고 한다. `arr[0] = 'bird'`처럼 항목을 다시 대입하거나, `push()`, `pop()`처럼 배열을 바꾸는 메서드를 쓰지 않는다. 갱신할 때마다 상태 설정 함수에 새 배열을 넘긴다. `filter()`, `map()`처럼 배열을 바꾸지 않는 메서드로 새 배열을 만든다.

| 작업 | 피할 것(배열을 바꿈) | 쓸 것(새 배열을 반환) |
| --- | --- | --- |
| 추가 | `push`, `unshift` | `concat`, `[...arr]` |
| 제거 | `pop`, `shift`, `splice` | `filter`, `slice` |
| 교체 | `splice`, `arr[i] = ...` | `map` |
| 정렬 | `reverse`, `sort` | 먼저 배열을 복사 |

`slice`는 배열이나 일부를 복사하고, `splice`는 배열을 바꾼다. React에서는 상태에 둔 배열을 바꾸지 않으려고 `slice`를 더 자주 쓴다.

항목을 켜고 끄는 예는 `map`으로 새 배열을 만든다.

```jsx
function handleToggle(artworkId, nextSeen) {
  setList(list.map(artwork => {
    if (artwork.id === artworkId) {
      return { ...artwork, seen: nextSeen };
    } else {
      return artwork;
    }
  }));
}
```

배열 복사가 번거로우면 Immer를 쓸 수 있다.

## 챌린지: 공식 풀이가 쓰는 방법

공식 출처:

- https://react.dev/learn/state-as-a-snapshot
- https://react.dev/learn/queueing-a-series-of-state-updates
- https://react.dev/learn/updating-objects-in-state
- https://react.dev/learn/updating-arrays-in-state

- **Implement a traffic light**: `walk`는 그 렌더의 값이다. `setWalk`는 다음 렌더만 바꾼다. `alert`를 `setWalk` 앞이나 뒤에 두어도 그 핸들러의 `walk`는 그대로다. `walk`가 참이면 “Stop is next”처럼 그 렌더의 값을 읽는다.
- **Fix a request counter**: 클릭 시점의 `pending`으로 `setPending(pending - 1)`하면 틀린 값이 된다. 올리거나 내리려면 `setPending(p => p - 1)`처럼 업데이터 함수를 넘겨, 클릭 당시 값이 아니라 최신 상태를 기준으로 바꾼다.
- **Implement the state queue yourself**: 페이지가 설명한 대로, 큐에 쌓인 갱신을 앞에서부터 적용해 최종 상태를 계산한다.
- **Fix incorrect state updates**: `player`를 직접 바꾸지 않고 새 객체로 설정한다. 성만 바꿀 때도 `...player`로 기존 필드를 복사해 점수가 사라지지 않게 한다.
- **Find and fix the mutation**: `shape.position`을 바꾸면 `initialPosition`과 같은 객체를 바꾼다. `handleMove`에서 변경을 없애고 스프레드로 도형을 복사한다. `+=`는 변경이므로 `+`로 다시 쓴다.
- **Update an object with Immer**: Immer로 다시 쓰면 핸들러가 변경처럼 보여도, Immer가 기존 객체를 바꾸지 않아 버그가 나지 않는다.
- **Update an item in the shopping cart**: `map`으로 새 배열을 만들고, 바꿀 항목만 스프레드로 복사한다.
- **Remove an item from the shopping cart**: `map`으로 수량을 바꾼 뒤, `count`가 `0`인 항목을 `filter`로 뺀다.
- **Fix the mutations using non-mutative methods**: 추가는 배열 스프레드, 변경은 `map`, 삭제는 `filter`로 새 배열을 만든다.
- **Fix the mutations using Immer**: Immer가 준 `draft`만 바꾼다. 경우에 따라 변경 방식과 `map`/`filter`를 섞어도 된다.

Render and Commit 페이지에는 챌린지가 없다.

## 이 노트에서 펼치지 않은 공식 페이지

- Render and Commit의 단계별 그림 자체. 글이 아닌 다이어그램이다
- Immer 예제 샌드박스의 전체 파일. 라이브러리 사용 샌드박스이며, 상태에 쓰는 요지는 위에 적었다
- 구버전 React 성능 문서(optimizing-performance)의 나머지 기법. Render and Commit이 연결하는 이전 문서다
