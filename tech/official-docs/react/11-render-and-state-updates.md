# 렌더와 커밋, 상태 스냅샷, 객체와 배열 갱신

확인일: 2027-01-01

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

## 이 노트에서 펼치지 않은 공식 페이지

- Render and Commit 본문의 단계별 그림과 세부 설명
- State as a Snapshot, Queueing a Series of State Updates의 챌린지와 나머지 예
- Updating Objects in State, Updating Arrays in State의 Immer 샌드박스 전체와 챌린지 정답
