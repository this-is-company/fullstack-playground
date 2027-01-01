# 문과 선언

MDN [Statements](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements)와 reference 본문의 묶음 순서를 따른다.

목록으로 돌아가기: [00-index.md](00-index.md)

## Control flow

### `return` — 함수의 반환

함수를 끝내고 값을 돌려준다. 값이 없으면 undefined다.

**예시.**

```js
function double(n) { return n * 2; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return)

### `break` — 반복·switch 중단

현재 반복, switch, 또는 라벨 문을 끝내고 그다음 문으로 넘어간다.

**예시.**

```js
for (const n of [1, 2]) { if (n === 2) break; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/break](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/break)

### `continue` — 다음 반복으로

현재 반복의 나머지를 건너뛰고 다음 반복으로 간다.

**예시.**

```js
for (const n of [1, 2, 3]) { if (n === 2) continue; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/continue](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/continue)

### `throw` — 예외 던지기

사용자 정의 예외를 던진다. 잡지 않으면 실행이 멈춘다.

**예시.**

```js
throw new Error("실패");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/throw](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/throw)

### `if...else` — 조건 분기

조건이 참이면 한 문을 실행하고, 거짓이면 다른 문을 실행할 수 있다.

**예시.**

```js
if (n > 0) { console.log("양수"); } else { console.log("그 외"); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else)

### `switch` — 값에 따른 분기

식의 값을 case와 맞춰 해당 문을 실행한다.

**예시.**

```js
switch (kind) { case "html": break; default: break; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch)

### `try...catch` — 예외 처리

오류가 날 수 있는 구간을 표시하고, 예외가 나면 대응한다. finally도 붙일 수 있다.

**예시.**

```js
try { JSON.parse(text); } catch (e) { console.error(e); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch)

## Declaring variables

### `var` — 함수 범위 변수

변수를 선언하고 선택적으로 초기화한다. 함수 범위와 호이스팅 규칙이 let과 다르다.

**예시.**

```js
var count = 0;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var)

### `let` — 블록 범위 변수

블록 범위 변수를 선언하고 선택적으로 초기화한다.

**예시.**

```js
let count = 0;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let)

### `const` — 재할당 불가 바인딩

블록 범위 변수를 선언한다. 선언 때 초기화해야 하고, 이름에 다시 대입할 수 없다.

**예시.**

```js
const site = "MDN";
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const)

### `using` — 동기 해제 바인딩

const처럼 선언하되, 범위에서 벗어날 때 동기적으로 자원을 해제한다.

**예시.**

```js
using file = openFile();
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/using](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/using)

### `await using` — 비동기 해제 바인딩

const처럼 선언하되, 범위에서 벗어날 때 비동기적으로 자원을 해제한다.

**예시.**

```js
await using conn = openConn();
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/await_using](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/await_using)

## Functions and classes

### `function` — 함수 선언

지정한 매개변수로 함수를 선언한다.

**예시.**

```js
function greet(name) { return name; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function)

### `function*` — 생성기 함수 선언

yield로 값을 하나씩 내는 생성기 함수를 선언한다.

**예시.**

```js
function* ids() { yield 1; yield 2; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function*](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function*)

### `async function` — 비동기 함수 선언

항상 Promise를 반환하는 비동기 함수를 선언한다.

**예시.**

```js
async function load() { return 1; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)

### `async function*` — 비동기 생성기 선언

await와 yield를 함께 쓸 수 있는 비동기 생성기 함수를 선언한다.

**예시.**

```js
async function* pages() { yield 1; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function*](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function*)

### `class` — 클래스 선언

객체를 만드는 틀인 클래스를 선언한다.

**예시.**

```js
class Note { constructor(label) { this.label = label; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class)

## Iterations

### `do...while` — 후검사 반복

본문을 먼저 실행한 뒤 조건을 본다. 본문은 적어도 한 번 실행된다.

**예시.**

```js
do { n++; } while (n < 3);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/do...while](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/do...while)

### `for` — 세 부분 반복

초기화, 조건, 증감으로 반복한다. 세 식은 생략할 수 있다.

**예시.**

```js
for (let i = 0; i < 3; i++) { console.log(i); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for)

### `for...in` — 열거 속성 반복

객체의 열거 가능한 속성 이름을 순회한다.

**예시.**

```js
for (const key in obj) { console.log(key); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in)

### `for...of` — 이터러블 반복

배열, 이터레이터, 생성기처럼 이터러블한 값의 각 항목을 순회한다.

**예시.**

```js
for (const item of list) { console.log(item); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of)

### `for await...of` — 비동기 이터러블 반복

비동기 또는 동기 이터러블의 각 값을 기다렸다가 순회한다.

**예시.**

```js
for await (const item of stream) { console.log(item); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for-await...of](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for-await...of)

### `while` — 선검사 반복

조건이 참인 동안 문을 반복한다. 조건은 본문보다 먼저 본다.

**예시.**

```js
while (n < 3) { n++; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while)

## Others

### `Empty` — 빈 문

문이 필요한 자리에 아무 일도 하지 않는 문을 둔다. 세미콜론 하나로 쓴다.

**예시.**

```js
if (ready) ;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/Empty](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/Empty)

### `Block` — 블록 문

중괄호로 0개 이상의 문을 묶는다. let과 const의 범위가 된다.

**예시.**

```js
{ const n = 1; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/block](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/block)

### `Expression statement` — 식 문

식을 평가하고 결과는 버린다. 함수 호출처럼 부작용이 있는 식에 쓴다.

**예시.**

```js
console.log("ok");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/Expression_statement](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/Expression_statement)

### `debugger` — 디버거 호출

디버깅 기능이 있으면 호출한다. 없으면 아무 일도 하지 않는다.

**예시.**

```js
debugger;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger)

### `export` — 모듈 내보내기

함수나 값을 다른 모듈이 import할 수 있게 내보낸다.

**예시.**

```js
export function title() { return "MDN"; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/export](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/export)

### `import` — 모듈 가져오기

다른 모듈이 내보낸 값을 가져온다. 모듈의 최상위에서만 쓸 수 있다.

**예시.**

```js
import { title } from "./labels.js";
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import)

### `import defer` — 지연 평가 가져오기

모듈을 네임스페이스로 불러오되, 속성에 접근할 때까지 동기 평가를 미룬다.

**예시.**

```js
import defer * as ns from "./mod.js";
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import/defer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import/defer)

### `import source` — 소스 단계 가져오기

의존성을 불러오거나 평가하지 않고, 모듈의 컴파일된 소스를 나타내는 객체를 얻는다.

**예시.**

```js
import source mod from "./mod.js";
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import/source](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import/source)

### `label` — 라벨 문

문에 이름을 붙여 break나 continue가 그 문을 가리키게 한다.

**예시.**

```js
outer: for (const a of rows) { break outer; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/label](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/label)

### `with` — 스코프 확장

문의 스코프 체인에 객체를 넣는다. 폐기되었고 strict mode에서는 쓸 수 없다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/with](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/with)

## 사이드바에만 있는 관련 문서

Statements 본문 묶음에는 없지만, Statements 사이드바가 Import attributes를 따로 둔다.

### `Import attributes` — 가져오기 속성

import, export from, import()에 with 절로 모듈을 어떻게 불러올지 지정한다. JSON이나 CSS 모듈에 쓴다.

**예시.**

```js
import data from "./data.json" with { type: "json" };
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import/with](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import/with)
