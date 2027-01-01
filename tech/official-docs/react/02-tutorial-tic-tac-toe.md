# Tic-Tac-Toe 튜토리얼로 보는 컴포넌트, props, 상태

확인일: 2027-01-01

공식 출처:

- https://react.dev/learn/tutorial-tic-tac-toe

[Tutorial: Tic-Tac-Toe](https://react.dev/learn/tutorial-tic-tac-toe)는 작은 틱택토 게임을 만들며 React의 기본 기법을 익히는 페이지다. 기존 React 지식을 가정하지 않는다. 개념을 단계별로 읽고 싶으면 [Describing the UI](https://react.dev/learn/describing-the-ui)부터 시작하라고 안내한다. 튜토리얼은 Setup, Overview, Completing the game, Adding time travel 네 부분으로 나뉜다.

이 노트는 완성된 게임의 구조와, 그 구조가 쓰는 사용법을 정리한다. 튜토리얼의 중간 리팩터링 단계는 공식 페이지에서 순서대로 따라 할 수 있다.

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

## 이 노트에서 펼치지 않은 공식 페이지

- 튜토리얼 Setup의 로컬 개발 환경 준비 단계
- Overview, Completing the game의 중간 코드 단계별 설명
- 공식 샌드박스의 CSS 파일 내용
