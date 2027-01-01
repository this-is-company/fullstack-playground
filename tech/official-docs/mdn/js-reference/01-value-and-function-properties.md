# 값 속성과 함수 속성

MDN JavaScript reference의 내장 객체 묶음이다. 객체 이름과, 그 객체 페이지가 나열한 속성·메서드를 적는다.

목록으로 돌아가기: [00-index.md](00-index.md)

## `globalThis` — 전역 this

전역 this 값을 담는다. 보통 전역 객체와 같다.

**예시.**

```js
console.log(globalThis);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/globalThis](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/globalThis)

이 페이지는 속성·메서드 목록을 따로 두지 않는다. 값 자체이거나 전역 함수다.

## `Infinity` — 무한대

무한대를 나타내는 숫자 값이다.

**예시.**

```js
console.log(1 / 0 === Infinity);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Infinity](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Infinity)

이 페이지는 속성·메서드 목록을 따로 두지 않는다. 값 자체이거나 전역 함수다.

## `NaN` — 숫자가 아님

숫자가 아님(Not-A-Number)을 나타내는 값이다.

**예시.**

```js
console.log(Number("x"));
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NaN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NaN)

이 페이지는 속성·메서드 목록을 따로 두지 않는다. 값 자체이거나 전역 함수다.

## `undefined` — 정의되지 않음

원시 값 undefined를 나타낸다.

**예시.**

```js
let n; console.log(n);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/undefined](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/undefined)

이 페이지는 속성·메서드 목록을 따로 두지 않는다. 값 자체이거나 전역 함수다.

## `eval` — 문자열 실행

문자열을 JavaScript로 해석해 실행한다. 보안상 새 코드에서는 쓰지 않는 편이 좋다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/eval](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/eval)

이 페이지는 속성·메서드 목록을 따로 두지 않는다. 값 자체이거나 전역 함수다.

## `isFinite` — 유한한지 검사

값을 숫자로 바꾼 뒤 유한한지 판별한다. 강제 변환이 있으므로 Number.isFinite()가 더 분명할 때가 있다.

**예시.**

```js
isFinite(10);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/isFinite](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/isFinite)

이 페이지는 속성·메서드 목록을 따로 두지 않는다. 값 자체이거나 전역 함수다.

## `isNaN` — NaN인지 검사

값을 숫자로 바꾼 뒤 NaN인지 판별한다. Number.isNaN()이 더 분명할 때가 있다.

**예시.**

```js
isNaN("x");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/isNaN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/isNaN)

이 페이지는 속성·메서드 목록을 따로 두지 않는다. 값 자체이거나 전역 함수다.

## `parseFloat` — 실수 해석

문자열을 읽어 부동소수점 숫자를 반환한다.

**예시.**

```js
parseFloat("3.14");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseFloat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseFloat)

이 페이지는 속성·메서드 목록을 따로 두지 않는다. 값 자체이거나 전역 함수다.

## `parseInt` — 정수 해석

문자열을 지정한 진법으로 읽어 정수를 반환한다.

**예시.**

```js
parseInt("11", 2);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt)

이 페이지는 속성·메서드 목록을 따로 두지 않는다. 값 자체이거나 전역 함수다.

## `decodeURI` — URI 디코딩

encodeURI() 등으로 만든 URI를 되돌린다.

**예시.**

```js
decodeURI("https://example.com/%ED%95%9C");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/decodeURI](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/decodeURI)

이 페이지는 속성·메서드 목록을 따로 두지 않는다. 값 자체이거나 전역 함수다.

## `decodeURIComponent` — URI 구성 요소 디코딩

encodeURIComponent()로 만든 URI 조각을 되돌린다.

**예시.**

```js
decodeURIComponent("%ED%95%9C");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/decodeURIComponent](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/decodeURIComponent)

이 페이지는 속성·메서드 목록을 따로 두지 않는다. 값 자체이거나 전역 함수다.

## `encodeURI` — URI 인코딩

URI에서 특별한 문자를 UTF-8 이스케이프 시퀀스로 바꾼다. URI 구분자 일부는 남긴다.

**예시.**

```js
encodeURI("https://example.com/한");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURI](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURI)

이 페이지는 속성·메서드 목록을 따로 두지 않는다. 값 자체이거나 전역 함수다.

## `encodeURIComponent` — URI 구성 요소 인코딩

URI 조각의 특수 문자를 이스케이프한다. 구분자도 바꾼다.

**예시.**

```js
encodeURIComponent("a/b");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent)

이 페이지는 속성·메서드 목록을 따로 두지 않는다. 값 자체이거나 전역 함수다.

## `escape` — 폐기된 이스케이프

문자열을 이스케이프한다. 폐기되었고 encodeURI나 encodeURIComponent를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/escape](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/escape)

이 페이지는 속성·메서드 목록을 따로 두지 않는다. 값 자체이거나 전역 함수다.

## `unescape` — 폐기된 언이스케이프

escape()로 만든 문자열을 되돌린다. 폐기되었다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/unescape](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/unescape)

이 페이지는 속성·메서드 목록을 따로 두지 않는다. 값 자체이거나 전역 함수다.
