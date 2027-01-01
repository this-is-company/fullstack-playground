# JavaScript 학습 노트

MDN JavaScript reference에 나온 항목 전체 목록은 [js-reference/00-index.md](js-reference/00-index.md)에 있다.

상단 메뉴 **JavaScript**(좁은 화면에서는 **JS**)는 언어 자체를 다루는 입구다. 허브는 [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)이고, 순서대로 읽는 책은 [JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide), 찾아보는 사전은 [JavaScript reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference)다. 드롭다운 패널 제목은 **JavaScript: Scripting language**이다.

MDN은 이 섹션이 언어를 다루며, 웹 페이지에만 있는 API는 [Web APIs](https://developer.mozilla.org/en-US/docs/Web/API)를 보라고 분명히 나눈다. `Array`, `Promise`, `async`는 언어다. `document.querySelector`, `fetch`, `localStorage`는 브라우저가 제공하는 Web API다. 브라우저 콘솔에서는 둘이 한 화면에 섞여 보이지만, 출처가 다르다. Node.js에서도 JavaScript는 돌아가지만 DOM은 Node의 기본 API가 아니다.

표준 이름은 **ECMAScript**이고 명세는 ECMA-262이다. 국제화 API는 ECMA-402이며 `Intl`이 여기에 해당한다. Java와 JavaScript는 이름만 비슷하고 다른 언어다. 용어 소개는 [Glossary: JavaScript](https://developer.mozilla.org/en-US/docs/Glossary/JavaScript)에도 있다.

## 값, 변수, 비교

프로그램은 값을 저장하고 계산한다. JavaScript의 기본 값에는 문자열, 숫자, 불리언, `null`, `undefined`, bigint, symbol이 있다. 그 밖의 대부분은 객체다. 자세한 분류는 가이드의 Grammar and types와 reference의 Data types 문서에 있다.

변수는 값에 붙인 이름이다. 새 코드에서는 다시 대입할 이름에 `let`, 바꾸지 않을 이름에 `const`를 쓴다. `var`는 오래된 선언 방식이고, 함수 범위와 호이스팅 규칙이 `let`/`const`와 달라 초보 단계에서 혼동을 만든다.

```js
const site = "MDN"; // 다시 대입하지 않을 이름
let count = 0; // 나중에 바뀔 수 있는 이름
count = count + 1;

console.log(site, count);
```

`const`는 “상자 안의 값이 영원히 고정”이라는 뜻이 아니다. 객체나 배열을 `const`에 담아도, 그 안의 속성과 항목은 바꿀 수 있다. 바꿀 수 없는 것은 변수 이름과 값의 연결이다.

```js
const tabs = ["HTML", "CSS"];
tabs.push("JS"); // 가능: 배열 내용이 바뀐다
// tabs = [];    // 불가능: const 이름에 다른 값을 대입
```

비교는 `===`를 기본으로 한다. `===`는 타입까지 같아야 참이다. `==`는 비교 전에 타입을 바꿀 수 있어서 `"0" == 0`이 참이 되는 식으로 결과가 덜 직관적이다. MDN의 Equality comparisons 가이드가 이 차이를 다룬다.

```js
console.log(0 === "0"); // false: 숫자와 문자열
console.log(0 == "0"); // true: == 가 타입을 맞춘 뒤 비교
```

`null`과 `undefined`를 함께 걸러 낼 때는 `??`가 편하다. `||`는 `0`이나 `""`도 비어 있다고 보고 오른쪽 값으로 넘어간다.

```js
const saved = 0;
console.log(saved || 10); // 10: 0이 falsy라서
console.log(saved ?? 10); // 0: null 또는 undefined일 때만 대체
```

## 함수: 동작을 이름으로 묶기

함수는 입력을 받아 일을 하고 값을 돌려주는 묶음이다. 같은 절차를 여러 번 적을 필요가 없어지고, 이름만 보고 의도를 읽을 수 있다. 가이드의 Functions 장과 reference의 Functions 문서가 이 내용을 나눈다.

```js
// 선언식: 이름을 가진 함수
function makeLabel(menu, section) {
  return `${menu}: ${section}`;
}

// 화살표 함수: 짧은 콜백에 자주 쓴다
const shout = (text) => text.toUpperCase();

console.log(makeLabel("HTML", "Reference"));
console.log(shout("css"));
```

함수는 호출하기 전까지 실행되지 않는다. `makeLabel`은 함수 자체이고, `makeLabel("HTML", "Reference")`가 호출이다. 괄호를 빼먹으면 결과 문자열 대신 함수가 전달된다. 이벤트 처리에서 이 실수가 자주 나온다.

매개변수에 기본값을 줄 수 있다. 인자가 빠지거나 `undefined`이면 기본값이 쓰인다.

```js
function openMenu(name = "HTML") {
  return `${name} 메뉴를 연다`;
}

console.log(openMenu()); // HTML 메뉴를 연다
```

함수 안에서 선언한 `let`/`const`는 그 함수 밖에서 보이지 않는다. 이 범위를 **scope**라고 한다. 안쪽 함수가 바깥 함수의 변수를 계속 기억하는 성질이 **closure**이다. 가이드와 허브의 Closures 문서가 이 개념을 설명한다. 버튼을 누를 때마다 그때의 메뉴 이름을 기억하게 만들 때 closure가 쓰인다.

## 조건과 반복

조건에 따라 다른 코드를 실행할 때는 `if`/`else`를 쓴다. 여러 값 중 하나를 고를 때는 `switch`도 있다. 오류가 날 수 있는 구간은 `try`/`catch`로 감싼다. 가이드의 Control flow and error handling 장이 여기에 해당한다.

```js
function describeStatus(status) {
  if (status >= 200 && status < 300) {
    return "성공";
  }
  if (status === 404) {
    return "없음";
  }
  return "기타";
}
```

목록을 처음부터 끝까지 처리할 때는 반복이 필요하다. 배열을 다룰 때는 인덱스 `for`보다 `for...of`가 읽기 쉬운 경우가 많다.

```js
const menus = ["HTML", "CSS", "JavaScript"];

for (const menu of menus) {
  console.log(menu);
}
```

`for...in`은 객체의 키를 도는 쪽에 가깝고, 배열에 쓰면 기대와 다른 키가 섞일 수 있다. 배열 값 자체는 `for...of`나 배열 메서드로 다루는 편이 안전하다.

## 객체와 배열

객체는 이름 붙은 값의 모음이다. 메뉴 하나의 이름, 주소, 공부 여부를 한 덩어리로 들고 다닐 때 쓴다.

```js
const htmlMenu = {
  label: "HTML",
  href: "https://developer.mozilla.org/en-US/docs/Web/HTML",
  studied: false,
};

console.log(htmlMenu.label); // 점 표기
console.log(htmlMenu["href"]); // 대괄호 표기. 키를 변수로 받을 때 필요
htmlMenu.studied = true;
```

배열은 순서가 있는 목록이다. `map`은 각 항목을 바꿔 새 배열을 만들고, `filter`는 조건에 맞는 항목만 남기며, `find`는 처음 맞는 항목 하나를 찾는다. 원본을 직접 바꾸는 `push`, `splice`와, 새 배열을 만드는 `map`, `filter`를 구분해야 한다.

```js
const menus = [
  { label: "HTML", kind: "docs" },
  { label: "Blog", kind: "news" },
  { label: "CSS", kind: "docs" },
];

const docMenus = menus.filter((menu) => menu.kind === "docs");
const labels = docMenus.map((menu) => menu.label);

console.log(labels); // ["HTML", "CSS"]
console.log(menus.length); // 3: filter는 원본을 줄이지 않는다
```

구조 분해는 객체나 배열에서 값을 꺼내 변수에 담는 문법이다. React나 Vue 코드를 읽을 때도 계속 나온다.

```js
const { label, kind } = menus[0];
const [first, second] = labels;
console.log(label, kind, first, second);
```

키로 값을 찾고 순서가 중요하면 `Map`, 중복 없는 값 모음이면 `Set`이 배열보다 의도가 분명할 때가 있다. 가이드의 Keyed collections 장을 본다.

## 오류

실행 중 문제가 생기면 예외가 던져지고, 잡지 않으면 그 이후 코드가 멈춘다. `throw`로 직접 실패를 알릴 수도 있다. `catch`는 실패를 삼키고 끝내기보다, 무엇이 실패했는지 남기고 사용자에게 알리는 자리로 쓰는 편이 좋다.

```js
function parseCount(text) {
  const value = Number(text);
  if (Number.isNaN(value)) {
    throw new Error(`숫자가 아님: ${text}`);
  }
  return value;
}

try {
  console.log(parseCount("3"));
  console.log(parseCount("세 개"));
} catch (error) {
  console.error(error.message);
}
```

## 비동기: 기다렸다가 이어서 하기

어떤 일은 바로 끝나지 않는다. 서버 응답, 타이머, 파일 읽기가 그렇다. JavaScript는 기다리는 동안 화면이 멈추지 않게 하고, 결과가 오면 이어서 실행한다. 그 미래의 결과를 나타내는 언어 객체가 **Promise**이다. Promise는 pending, fulfilled, rejected 상태를 가진다. [Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)

`fetch`가 Promise를 돌려주는 이유는, 응답이 언제 올지 호출한 순간에는 모르기 때문이다. `fetch` 자체는 Web API이고, 그 결과를 다루는 Promise는 언어다.

```js
function wait(ms) {
  // 지정한 시간 뒤에 fulfilled 되는 Promise
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

wait(300).then(() => {
  console.log("0.3초 뒤");
});
```

`async` 함수는 항상 Promise를 반환한다. 함수 안의 `await`는 Promise가 끝날 때까지 그 함수의 진행만 멈춘다. 브라우저 전체가 멈추지는 않는다.

```js
async function showLater() {
  console.log("시작");
  await wait(300);
  console.log("기다린 뒤");
}

showLater();
console.log("showLater를 호출한 직후");
// 출력 순서: 시작 → 호출한 직후 → 기다린 뒤
```

`await`한 Promise가 reject되면 `async` 함수도 실패한다. `try`/`catch`로 받는다. 흔한 실수는 `async` 함수를 호출만 하고 실패를 처리하지 않는 것이다. 콘솔에 처리되지 않은 Promise 오류가 남는다.

```js
async function loadTitle() {
  try {
    const response = await fetch("/api/title");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    return data.title;
  } catch (error) {
    console.error("제목을 불러오지 못함", error);
    return null;
  }
}
```

`fetch`가 `404`를 받아도 Promise는 fulfilled 된다. 그래서 위 예제는 `response.ok`를 직접 확인한다. 이 규칙은 [Window: fetch()](https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch)에 있다. 네트워크 코드의 나머지는 [04-web-apis.md](./04-web-apis.md)에서 다룬다.

## 모듈

코드가 길어지면 파일로 나눈다. `export`로 내보내고 `import`로 가져온다. 브라우저에서 모듈을 쓰려면 `<script type="module">`이 필요하다. 가이드의 JavaScript modules 장이 기본 export, 이름 있는 export, 동적 `import()`를 설명한다.

```js
// labels.js
export function menuTitle(label) {
  return `메뉴 ${label}`;
}
```

```js
// app.js
import { menuTitle } from "./labels.js";

console.log(menuTitle("CSS"));
```

모듈 파일은 기본적으로 strict mode이다. 선언하지 않은 변수에 값을 넣는 느슨한 동작이 막힌다.

## 클래스

`class`는 같은 모양의 객체를 여러 개 만들 때 쓰는 문법이다. 내부적으로는 prototype chain 위에 올라가 있다. 가이드의 Using classes와 허브의 prototype 문서를 이어서 보면 된다.

```js
class MenuNote {
  constructor(label) {
    this.label = label;
    this.studied = false;
  }

  markStudied() {
    this.studied = true;
  }
}

const note = new MenuNote("Web APIs");
note.markStudied();
console.log(note.studied); // true
```

## 언어 노트에서 자주 막히는 지점

문자열과 숫자를 더하면 숫자가 문자열로 바뀔 수 있다. 입력창에서 읽은 값은 보통 문자열이므로, 계산 전에 `Number()`로 바꾼다.

```js
const fromInput = "2";
console.log(fromInput + 1); // "21"
console.log(Number(fromInput) + 1); // 3
```

`this`는 함수를 **어떻게 호출했는지**에 따라 달라진다. 화살표 함수는 자기만의 `this`를 만들지 않고 바깥의 `this`를 쓴다. 메서드를 콜백으로 넘길 때 이 차이가 드러난다. 자세한 규칙은 reference의 `this`와 함수 문서를 본다.

JSON은 데이터를 주고받는 텍스트 형식이다. 문자열을 객체로 바꿀 때는 `JSON.parse`, 객체를 문자열로 바꿀 때는 `JSON.stringify`를 쓴다. `localStorage`는 문자열만 저장하므로 이 변환이 필요하다. [Storage: setItem()](https://developer.mozilla.org/en-US/docs/Web/API/Storage/setItem)

## 공부 순서

1. 문법이 흔들리면 [JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)를 Introduction부터 Promises까지 읽는다. 레퍼런스는 사전이다.
2. 이 노트의 함수, 객체, 배열, `async` 예제를 콘솔이나 Tools 메뉴의 Playground에서 실행한다.
3. 메서드 이름이나 `Promise`의 정확한 동작이 궁금하면 [JavaScript reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference)에서 찾는다.
4. `document`, `fetch`, `localStorage`가 나오면 언어 레퍼런스가 아니라 Web APIs로 간다.
5. 허브의 Client-side web APIs와 Asynchronous JavaScript는 언어 다음 단계로 Web APIs와 이어진다.

JavaScript 메뉴만 끝내면 “문법은 아는데 페이지를 못 만지는” 상태가 된다. 언어 노트에서 함수와 Promise를 익힌 뒤, Web APIs 노트에서 그 함수가 문서와 네트워크를 만지게 하면 된다.
