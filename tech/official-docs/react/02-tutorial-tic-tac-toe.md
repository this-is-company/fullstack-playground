# Tic-Tac-Toe 튜토리얼로 보는 컴포넌트, props, 상태

확인일: 2027-01-02

공식 출처:

- https://react.dev/learn/tutorial-tic-tac-toe

[Tutorial: Tic-Tac-Toe](https://react.dev/learn/tutorial-tic-tac-toe)는 작은 틱택토 게임을 만들며 React의 기본 기법을 익히는 페이지다. 기존 React 지식을 가정하지 않는다. 개념을 단계별로 읽고 싶으면 [Describing the UI](https://react.dev/learn/describing-the-ui)부터 시작하라고 안내한다. 튜토리얼은 Setup, Overview, Completing the game, Adding time travel 네 부분으로 나뉜다.

## 준비와 시작 코드

라이브 편집기에서 Fork를 누르면 CodeSandbox에서 시작 코드가 열린다. 시작 화면은 빈 칸 하나다. 로컬에서 하려면 Node.js를 설치하고, 샌드박스를 내려받아 압축을 푼 뒤 `npm install`과 `npm start`를 실행한다.

시작 코드에는 `App.js`, `styles.css`, `index.js`가 있다. `index.js`는 `createRoot`로 `#root`에 `App`을 렌더한다. CSS는 칸과 줄을 격자로 보이게 한다.

## Overview의 중간 단계

처음 `Square`는 버튼 하나만 반환한다. 버튼을 여러 개 나란히 반환하면 “Adjacent JSX elements must be wrapped in an enclosing tag” 오류가 난다. Fragment `<>...</>`로 감싼다. 아홉 칸을 한 줄로 두면 격자가 아니므로, `board-row` `div`로 세 줄로 묶고 컴포넌트 이름을 `Board`로 바꾼다.

그다음 `Square`를 재사용 컴포넌트로 뽑고, `value` prop으로 칸 내용을 넘긴다. `Square` 안에 `useState`와 클릭 핸들러를 두면 칸이 비어 있을 때만 `'X'`를 넣는다. 이 시점의 상태는 각 칸에 흩어져 있다.

## Completing the game의 중간 단계

승자를 알려면 `Board`가 아홉 칸의 상태를 알아야 한다. 부모가 각 자식에게 상태를 물어보는 방식은 이해하기 어렵고 버그가 나기 쉽다고 튜토리얼이 적는다. 공유 상태는 부모에 두고 props로 내린다.

`Board`는 `squares`를 `Array(9).fill(null)`로 두고, `Square`에 `value`와 `onSquareClick`을 넘긴다. 클릭하면 `squares.slice()`로 복사한 배열을 갱신한다. 기존 배열을 직접 바꾸지 않는 이유는 불변성이다. 불변이면 이전 상태를 버리고 새 상태로 바꾸기 쉽고, 변경을 감지하기도 쉽다.

차례는 `xIsNext` 상태로 번갈아 바꾼다. 이미 값이 있거나 승자가 있으면 클릭을 무시한다. 승자 표시는 `calculateWinner(squares)`를 렌더 중에 호출해 계산한다.

## Adding time travel의 중간 단계

이동 기록은 `history` 배열에 각 수의 `squares`를 쌓는다. 기록을 `Board`가 아니라 `Game`에 두려고 상태를 다시 올린다. `history.map`으로 이동 버튼을 만들고, 각 `<li>`에 `key`를 준다. `jumpTo`는 `currentMove`만 바꾼다. 과거로 돌아간 뒤 새 수를 두면, `history.slice(0, currentMove + 1)`로 그 이후 기록을 버린다.

이 노트는 완성된 게임의 구조와, 그 구조가 쓰는 사용법도 정리한다.

## 완성된 게임의 구성

완성된 예는 `Game`, `Board`, `Square`로 나뉜다.

- `Square`는 칸 하나의 값과 클릭 핸들러를 props로 받는다.
- `Board`는 현재 칸 배열, 다음 차례, 수를 둔 뒤의 콜백을 props로 받는다.
- `Game`은 이동 기록과 현재 수를 상태로 가진다.

```jsx
function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}
```

`Board`의 클릭 처리는 이미 승자가 있거나 칸이 차 있으면 바로 돌아간다. 배열을 바꿀 때는 기존 배열을 직접 수정하지 않고 `squares.slice()`로 복사한 뒤 새 배열을 `onPlay`로 넘긴다.

```jsx
function handleClick(i) {
  if (calculateWinner(squares) || squares[i]) {
    return;
  }
  const nextSquares = squares.slice();
  if (xIsNext) {
    nextSquares[i] = 'X';
  } else {
    nextSquares[i] = 'O';
  }
  onPlay(nextSquares);
}
```

승자와 다음 차례 문구는 렌더 중에 계산한다.

```jsx
const winner = calculateWinner(squares);
let status;
if (winner) {
  status = 'Winner: ' + winner;
} else {
  status = 'Next player: ' + (xIsNext ? 'X' : 'O');
}
```

## 상태를 부모로 올리고 시간 여행하기

튜토리얼의 Adding time travel 단계는 각 수의 칸 배열을 `history`에 쌓는다. `currentMove`가 지금 보고 있는 수를 가리킨다. `xIsNext`와 `currentSquares`는 이 두 상태에서 계산한다.

```jsx
export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }
  // ...
}
```

이동 목록은 `history.map`으로 만들고, 각 `<li>`에 `key={move}`를 준다. 튜토리얼은 이 `key`가 목록 항목을 구분하는 데 쓰인다고 설명한다.

```jsx
const moves = history.map((squares, move) => {
  let description;
  if (move > 0) {
    description = 'Go to move #' + move;
  } else {
    description = 'Go to game start';
  }
  return (
    <li key={move}>
      <button onClick={() => jumpTo(move)}>{description}</button>
    </li>
  );
});
```

`calculateWinner`는 React API가 아닌 일반 JavaScript 함수다. 가로, 세로, 대각선 세 칸이 같으면 그 기호를 돌려주고, 없으면 `null`을 돌려준다.

## 튜토리얼이 남긴 연습

공식 페이지는 난이도가 올라가는 순서로 다음을 제안한다.

1. 현재 수에 대해서만 버튼 대신 “You are at move #…”를 보여 준다.
2. `Board`가 칸을 하드코딩하지 않고 두 루프로 만들게 한다.
3. 이동 목록을 오름차순·내림차순으로 바꾸는 토글을 넣는다.
4. 승자가 있으면 이긴 세 칸을 강조하고, 승자가 없으면 무승부 문구를 보여 준다.
5. 이동 기록에 각 수의 위치를 `(row, col)` 형식으로 표시한다.

Wrapping up은 이 다섯 과제를 난이도 순으로 남긴다. 공식 페이지는 이 과제의 완성 코드와 풀이 본문을 싣지 않는다. 앞 절의 `Game`, `Board`, `history` 구조 위에서 직접 고치라는 뜻이다.

튜토리얼 Overview는 React Developer Tools로 컴포넌트의 props와 상태를 볼 수 있다고 안내한다. 설치와 Components 탭 사용은 [19-setup-editor-typescript-devtools.md](19-setup-editor-typescript-devtools.md)에 있다.

## 이 노트에서 펼치지 않은 공식 페이지

- 공식 샌드박스의 CSS 파일 전체. 스타일 시트이며 React API 설명이 아니다
- Wrapping up 개선 과제 다섯 개의 완성 코드. 공식 페이지도 풀이 본문을 싣지 않는다
- CodeSandbox에서 미리보기를 새 탭으로 여는 화면 안내. 문서 본문 설명이 아니다
