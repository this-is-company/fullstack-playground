# 함수

MDN reference 본문의 Functions 목록이다.

목록으로 돌아가기: [00-index.md](00-index.md)

## `Arrow Functions` — 화살표 함수

짧은 함수 식이다. 자기 this, arguments, super를 만들지 않고 생성자로 쓸 수 없다.

**예시.**

```js
const double = (n) => n * 2;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)

## `Default parameters` — 기본 매개변수

인자가 없거나 undefined이면 쓸 기본값을 매개변수에 둔다.

**예시.**

```js
function open(name = "HTML") { return name; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters)

## `Rest parameters` — 나머지 매개변수

남는 인자를 배열 하나로 받는다.

**예시.**

```js
function sum(...nums) { return nums.length; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters)

## `arguments` — arguments 객체

함수 안에서 전달된 인자를 담는 유사 배열 객체다. 화살표 함수에는 없다.

**예시.**

```js
function f() { return arguments.length; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments)

## `Method definitions` — 메서드 정의

객체 리터럴이나 클래스에서 함수 속성을 짧게 정의한다.

**예시.**

```js
const obj = { greet() { return "hi"; } };
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Method_definitions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Method_definitions)

## `getter` — getter

속성을 읽을 때 호출되는 함수를 연결한다. 객체 리터럴과 클래스에서 쓸 수 있다.

**예시.**

```js
const obj = { get label() { return "JS"; } };
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/get](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/get)

## `setter` — setter

속성에 값을 넣을 때 호출되는 함수를 연결한다.

**예시.**

```js
const obj = { set label(v) { this._label = v; } };
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/set)

## 관련해서 더 나열된 문서

Functions 사이드바가 arguments 아래에 따로 두는 항목이다.

## `arguments.length` — 인자 개수

함수에 실제로 전달된 인자 개수를 담는다.

**예시.**

```js
function f() { return arguments.length; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments/length](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments/length)

## `arguments.callee` — 현재 함수

지금 실행 중인 함수를 가리킨다. 폐기되었고 strict mode에서는 쓸 수 없다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments/callee](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments/callee)

## `arguments[Symbol.iterator]()` — arguments 순회

arguments를 이터러블로 순회하게 한다.

**예시.**

```js
function f() { return [...arguments]; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments/Symbol.iterator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments/Symbol.iterator)
