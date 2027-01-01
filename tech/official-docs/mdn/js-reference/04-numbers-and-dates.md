# 숫자와 날짜

MDN JavaScript reference의 내장 객체 묶음이다. 객체 이름과, 그 객체 페이지가 나열한 속성·메서드를 적는다.

목록으로 돌아가기: [00-index.md](00-index.md)

## `Number` — 숫자

숫자 값을 만들고 검사하는 생성자다.

**예시.**

```js
Number("3");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number)

이 객체 페이지가 나열한 멤버: 22

#### 생성자

### `Number()` — 생성자

이 타입의 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number)

#### 정적 속성

### `Number.EPSILON` — 정적 속성

표현 가능한 두 수 사이의 가장 작은 간격이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/EPSILON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/EPSILON)

### `Number.MAX_SAFE_INTEGER` — 정적 속성

JavaScript에서 안전한 최대 정수(2^53 - 1)다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER)

### `Number.MAX_VALUE` — 정적 속성

표현 가능한 가장 큰 양수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_VALUE](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_VALUE)

### `Number.MIN_SAFE_INTEGER` — 정적 속성

JavaScript에서 안전한 최소 정수(-(2^53 - 1))다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MIN_SAFE_INTEGER](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MIN_SAFE_INTEGER)

### `Number.MIN_VALUE` — 정적 속성

0이 아닌, 0에 가장 가까운 양의 수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MIN_VALUE](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MIN_VALUE)

### `Number.NaN` — 정적 속성

숫자가 아님을 나타내는 특수 값이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/NaN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/NaN)

### `Number.NEGATIVE_INFINITY` — 정적 속성

음의 무한대를 나타낸다. 넘치면 이 값이 나온다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/NEGATIVE_INFINITY](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/NEGATIVE_INFINITY)

### `Number.POSITIVE_INFINITY` — 정적 속성

양의 무한대를 나타낸다. 넘치면 이 값이 나온다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/POSITIVE_INFINITY](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/POSITIVE_INFINITY)

#### 정적 메서드

### `Number.isFinite()` — 정적 메서드

값이 유한한 숫자인지 판별한다. 타입을 바꾸지 않는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isFinite](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isFinite)

### `Number.isInteger()` — 정적 메서드

값이 정수인지 판별한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isInteger](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isInteger)

### `Number.isNaN()` — 정적 메서드

값이 NaN인지 판별한다. 타입을 바꾸지 않는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isNaN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isNaN)

### `Number.isSafeInteger()` — 정적 메서드

값이 안전한 정수 범위 안인지 판별한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isSafeInteger](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isSafeInteger)

### `Number.parseFloat()` — 정적 메서드

전역 parseFloat()와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/parseFloat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/parseFloat)

### `Number.parseInt()` — 정적 메서드

전역 parseInt()와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/parseInt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/parseInt)

#### 인스턴스 속성

### `Number.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

#### 인스턴스 메서드

### `Number.prototype.toExponential()` — 인스턴스 메서드

지수를 쓰는 표기의 문자열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toExponential](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toExponential)

### `Number.prototype.toFixed()` — 인스턴스 메서드

소수점 아래 자릿수를 고정한 문자열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed)

### `Number.prototype.toLocaleString()` — 인스턴스 메서드

숫자를 로캘에 맞는 문자열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString)

### `Number.prototype.toPrecision()` — 인스턴스 메서드

지정한 유효 자릿수의 문자열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toPrecision](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toPrecision)

### `Number.prototype.toString()` — 인스턴스 메서드

지정한 진법으로 숫자를 문자열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toString)

### `Number.prototype.valueOf()` — 인스턴스 메서드

숫자의 원시 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/valueOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/valueOf)

## `BigInt` — 큰 정수

Number로 안전하게 담을 수 없는 큰 정수를 다룬다.

**예시.**

```js
const n = 10n;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt)

이 객체 페이지가 나열한 멤버: 8

#### 생성자

### `BigInt()` — 생성자

BigInt 원시 값을 반환한다. new와 함께 호출하면 오류가 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt/BigInt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt/BigInt)

#### 정적 메서드

### `BigInt.asIntN()` — 정적 메서드

하위 비트를 지정한 개수만큼 남기고 부호 있는 정수로 해석한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt/asIntN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt/asIntN)

### `BigInt.asUintN()` — 정적 메서드

하위 비트를 지정한 개수만큼 남기고 부호 없는 정수로 해석한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt/asUintN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt/asUintN)

#### 인스턴스 속성

### `BigInt.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `BigInt.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#bigint.prototypesymbol.tostringtag](https://developer.mozilla.org#bigint.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `BigInt.prototype.toLocaleString()` — 인스턴스 메서드

BigInt를 로캘에 맞는 문자열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt/toLocaleString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt/toLocaleString)

### `BigInt.prototype.toString()` — 인스턴스 메서드

지정한 진법으로 BigInt를 문자열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt/toString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt/toString)

### `BigInt.prototype.valueOf()` — 인스턴스 메서드

이 BigInt 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt/valueOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt/valueOf)

## `Math` — 수학

수학 상수와 함수를 모아 둔 객체다. 생성자가 아니다.

**예시.**

```js
Math.max(1, 2);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math)

이 객체 페이지가 나열한 멤버: 46

#### 정적 속성

### `Math.E` — 정적 속성

자연로그의 밑인 오일러 수. 약 2.718이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/E](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/E)

### `Math.LN10` — 정적 속성

10의 자연로그. 약 2.303이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/LN10](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/LN10)

### `Math.LN2` — 정적 속성

2의 자연로그. 약 0.693이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/LN2](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/LN2)

### `Math.LOG10E` — 정적 속성

E의 상용로그. 약 0.434이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/LOG10E](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/LOG10E)

### `Math.LOG2E` — 정적 속성

E의 밑이 2인 로그. 약 1.443이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/LOG2E](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/LOG2E)

### `Math.PI` — 정적 속성

원주율. 약 3.14159이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/PI](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/PI)

### `Math.SQRT1_2` — 정적 속성

1/2의 제곱근. 약 0.707이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/SQRT1_2](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/SQRT1_2)

### `Math.SQRT2` — 정적 속성

2의 제곱근. 약 1.414이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/SQRT2](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/SQRT2)

### `Math[Symbol.toStringTag]` — 정적 속성

Object.prototype.toString()이 쓰는 태그 문자열이다. 초기값은 "Math"다.

MDN: [https://developer.mozilla.org#mathsymbol.tostringtag](https://developer.mozilla.org#mathsymbol.tostringtag)

#### 정적 메서드

### `Math.abs()` — 정적 메서드

입력의 절댓값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/abs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/abs)

### `Math.acos()` — 정적 메서드

입력의 아크코사인을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/acos](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/acos)

### `Math.acosh()` — 정적 메서드

입력의 쌍곡아크코사인을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/acosh](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/acosh)

### `Math.asin()` — 정적 메서드

입력의 아크사인을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/asin](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/asin)

### `Math.asinh()` — 정적 메서드

입력의 쌍곡아크사인을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/asinh](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/asinh)

### `Math.atan()` — 정적 메서드

입력의 아크탄젠트를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/atan](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/atan)

### `Math.atan2()` — 정적 메서드

두 인자의 몫에 대한 아크탄젠트를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/atan2](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/atan2)

### `Math.atanh()` — 정적 메서드

입력의 쌍곡아크탄젠트를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/atanh](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/atanh)

### `Math.cbrt()` — 정적 메서드

입력의 세제곱근을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/cbrt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/cbrt)

### `Math.ceil()` — 정적 메서드

입력보다 크거나 같은 가장 작은 정수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/ceil](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/ceil)

### `Math.clz32()` — 정적 메서드

32비트 정수에서 앞에 이어지는 0비트 개수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/clz32](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/clz32)

### `Math.cos()` — 정적 메서드

입력의 코사인을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/cos](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/cos)

### `Math.cosh()` — 정적 메서드

입력의 쌍곡코사인을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/cosh](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/cosh)

### `Math.exp()` — 정적 메서드

e의 입력 거듭제곱을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/exp](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/exp)

### `Math.expm1()` — 정적 메서드

exp(x)에서 1을 뺀 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/expm1](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/expm1)

### `Math.floor()` — 정적 메서드

입력보다 작거나 같은 가장 큰 정수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/floor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/floor)

### `Math.f16round()` — 정적 메서드

입력을 가장 가까운 반정밀도 부동소수점으로 반올림한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/f16round](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/f16round)

### `Math.fround()` — 정적 메서드

입력을 가장 가까운 단정밀도 부동소수점으로 반올림한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/fround](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/fround)

### `Math.hypot()` — 정적 메서드

인자들의 제곱합의 제곱근을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/hypot](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/hypot)

### `Math.imul()` — 정적 메서드

입력을 32비트 정수로 곱한 결과를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/imul](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/imul)

### `Math.log()` — 정적 메서드

입력의 자연로그를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/log](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/log)

### `Math.log10()` — 정적 메서드

입력의 상용로그를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/log10](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/log10)

### `Math.log1p()` — 정적 메서드

1 + x의 자연로그를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/log1p](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/log1p)

### `Math.log2()` — 정적 메서드

입력의 밑이 2인 로그를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/log2](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/log2)

### `Math.max()` — 정적 메서드

여러 숫자 중 가장 큰 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/max](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/max)

### `Math.min()` — 정적 메서드

여러 숫자 중 가장 작은 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/min](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/min)

### `Math.pow()` — 정적 메서드

밑 x를 지수 y만큼 거듭제곱한 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/pow](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/pow)

### `Math.random()` — 정적 메서드

0 이상 1 미만의 의사 난수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random)

### `Math.round()` — 정적 메서드

입력을 가장 가까운 정수로 반올림한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/round](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/round)

### `Math.sign()` — 정적 메서드

입력이 양수인지, 음수인지, 0인지 나타낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/sign](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/sign)

### `Math.sin()` — 정적 메서드

입력의 사인을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/sin](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/sin)

### `Math.sinh()` — 정적 메서드

입력의 쌍곡사인을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/sinh](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/sinh)

### `Math.sqrt()` — 정적 메서드

입력의 양의 제곱근을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/sqrt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/sqrt)

### `Math.sumPrecise()` — 정적 메서드

숫자 이터러블의 합을 중간 반올림 오차를 줄여 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/sumPrecise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/sumPrecise)

### `Math.tan()` — 정적 메서드

입력의 탄젠트를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/tan](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/tan)

### `Math.tanh()` — 정적 메서드

입력의 쌍곡탄젠트를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/tanh](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/tanh)

### `Math.trunc()` — 정적 메서드

소수 부분을 버리고 정수 부분만 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/trunc](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/trunc)

## `Date` — 날짜

날짜와 시간을 다룬다. MDN은 Temporal을 Date의 대체로 설명한다.

**예시.**

```js
const d = new Date();
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)

이 객체 페이지가 나열한 멤버: 52

#### 생성자

### `Date()` — 생성자

생성자로 호출하면 새 Date 객체를 반환한다. 함수로 호출하면 현재 날짜와 시간의 문자열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/Date)

#### 정적 메서드

### `Date.now()` — 정적 메서드

1970-01-01 UTC부터 지금까지의 밀리초를 반환한다. 윤초는 무시한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/now](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/now)

### `Date.parse()` — 정적 메서드

날짜 문자열을 해석해 1970-01-01 UTC부터의 밀리초를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/parse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/parse)

### `Date.UTC()` — 정적 메서드

날짜·시간 구성 요소 1~7개를 받아 UTC 기준 밀리초를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/UTC](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/UTC)

#### 인스턴스 속성

### `Date.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다. Date 인스턴스의 초기값은 Date다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

#### 인스턴스 메서드

### `Date.prototype.getDate()` — 인스턴스 메서드

로컬 시간 기준 그 달의 일(1–31)을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getDate](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getDate)

### `Date.prototype.getDay()` — 인스턴스 메서드

로컬 시간 기준 요일(0–6)을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getDay](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getDay)

### `Date.prototype.getFullYear()` — 인스턴스 메서드

로컬 시간 기준 연도를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getFullYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getFullYear)

### `Date.prototype.getHours()` — 인스턴스 메서드

로컬 시간 기준 시(0–23)를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getHours](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getHours)

### `Date.prototype.getMilliseconds()` — 인스턴스 메서드

로컬 시간 기준 밀리초(0–999)를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getMilliseconds](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getMilliseconds)

### `Date.prototype.getMinutes()` — 인스턴스 메서드

로컬 시간 기준 분(0–59)을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getMinutes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getMinutes)

### `Date.prototype.getMonth()` — 인스턴스 메서드

로컬 시간 기준 월(0–11)을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getMonth](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getMonth)

### `Date.prototype.getSeconds()` — 인스턴스 메서드

로컬 시간 기준 초(0–59)를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getSeconds](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getSeconds)

### `Date.prototype.getTime()` — 인스턴스 메서드

1970-01-01 UTC부터의 밀리초를 반환한다. 그 이전은 음수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTime](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTime)

### `Date.prototype.getTimezoneOffset()` — 인스턴스 메서드

실행 환경 시간대의 오프셋을 분 단위로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTimezoneOffset](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTimezoneOffset)

### `Date.prototype.getUTCDate()` — 인스턴스 메서드

UTC 기준 그 달의 일(1–31)을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCDate](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCDate)

### `Date.prototype.getUTCDay()` — 인스턴스 메서드

UTC 기준 요일(0–6)을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCDay](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCDay)

### `Date.prototype.getUTCFullYear()` — 인스턴스 메서드

UTC 기준 연도를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCFullYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCFullYear)

### `Date.prototype.getUTCHours()` — 인스턴스 메서드

UTC 기준 시(0–23)를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCHours](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCHours)

### `Date.prototype.getUTCMilliseconds()` — 인스턴스 메서드

UTC 기준 밀리초(0–999)를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCMilliseconds](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCMilliseconds)

### `Date.prototype.getUTCMinutes()` — 인스턴스 메서드

UTC 기준 분(0–59)을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCMinutes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCMinutes)

### `Date.prototype.getUTCMonth()` — 인스턴스 메서드

UTC 기준 월(0–11)을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCMonth](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCMonth)

### `Date.prototype.getUTCSeconds()` — 인스턴스 메서드

UTC 기준 초(0–59)를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCSeconds](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCSeconds)

### `Date.prototype.getYear()` — 인스턴스 메서드 · 폐기

로컬 시간 기준 연도를 보통 2~3자리로 반환한다. 폐기되었고 getFullYear()를 쓴다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getYear)

### `Date.prototype.setDate()` — 인스턴스 메서드

로컬 시간 기준으로 그 달의 일을 설정한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setDate](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setDate)

### `Date.prototype.setFullYear()` — 인스턴스 메서드

로컬 시간 기준으로 연도를 설정한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setFullYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setFullYear)

### `Date.prototype.setHours()` — 인스턴스 메서드

로컬 시간 기준으로 시를 설정한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setHours](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setHours)

### `Date.prototype.setMilliseconds()` — 인스턴스 메서드

로컬 시간 기준으로 밀리초를 설정한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setMilliseconds](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setMilliseconds)

### `Date.prototype.setMinutes()` — 인스턴스 메서드

로컬 시간 기준으로 분을 설정한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setMinutes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setMinutes)

### `Date.prototype.setMonth()` — 인스턴스 메서드

로컬 시간 기준으로 월을 설정한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setMonth](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setMonth)

### `Date.prototype.setSeconds()` — 인스턴스 메서드

로컬 시간 기준으로 초를 설정한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setSeconds](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setSeconds)

### `Date.prototype.setTime()` — 인스턴스 메서드

1970-01-01 UTC부터의 밀리초로 시각을 설정한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setTime](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setTime)

### `Date.prototype.setUTCDate()` — 인스턴스 메서드

UTC 기준으로 그 달의 일을 설정한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setUTCDate](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setUTCDate)

### `Date.prototype.setUTCFullYear()` — 인스턴스 메서드

UTC 기준으로 연도를 설정한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setUTCFullYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setUTCFullYear)

### `Date.prototype.setUTCHours()` — 인스턴스 메서드

UTC 기준으로 시를 설정한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setUTCHours](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setUTCHours)

### `Date.prototype.setUTCMilliseconds()` — 인스턴스 메서드

UTC 기준으로 밀리초를 설정한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setUTCMilliseconds](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setUTCMilliseconds)

### `Date.prototype.setUTCMinutes()` — 인스턴스 메서드

UTC 기준으로 분을 설정한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setUTCMinutes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setUTCMinutes)

### `Date.prototype.setUTCMonth()` — 인스턴스 메서드

UTC 기준으로 월을 설정한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setUTCMonth](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setUTCMonth)

### `Date.prototype.setUTCSeconds()` — 인스턴스 메서드

UTC 기준으로 초를 설정한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setUTCSeconds](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setUTCSeconds)

### `Date.prototype.setYear()` — 인스턴스 메서드 · 폐기

로컬 시간 기준으로 연도를 설정한다. 폐기되었고 setFullYear()를 쓴다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setYear)

### `Date.prototype.toDateString()` — 인스턴스 메서드

날짜 부분만 사람이 읽기 쉬운 문자열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toDateString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toDateString)

### `Date.prototype.toISOString()` — 인스턴스 메서드

ISO 8601 확장 형식의 문자열로 바꾼다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString)

### `Date.prototype.toJSON()` — 인스턴스 메서드

toISOString()과 같은 문자열을 반환한다. JSON.stringify()가 호출한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toJSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toJSON)

### `Date.prototype.toLocaleDateString()` — 인스턴스 메서드

날짜 부분을 로캘에 맞는 문자열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleDateString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleDateString)

### `Date.prototype.toLocaleString()` — 인스턴스 메서드

날짜와 시간을 로캘에 맞는 문자열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleString)

### `Date.prototype.toLocaleTimeString()` — 인스턴스 메서드

시간 부분을 로캘에 맞는 문자열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleTimeString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleTimeString)

### `Date.prototype.toString()` — 인스턴스 메서드

Date 객체를 나타내는 문자열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toString)

### `Date.prototype.toTemporalInstant()` — 인스턴스 메서드

같은 타임스탬프를 가진 Temporal.Instant를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toTemporalInstant](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toTemporalInstant)

### `Date.prototype.toTimeString()` — 인스턴스 메서드

시간 부분만 사람이 읽기 쉬운 문자열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toTimeString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toTimeString)

### `Date.prototype.toUTCString()` — 인스턴스 메서드

UTC 시간대로 날짜 문자열을 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toUTCString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toUTCString)

### `Date.prototype.valueOf()` — 인스턴스 메서드

Date 객체의 원시 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/valueOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/valueOf)

### `Date.prototype[Symbol.toPrimitive]()` — 인스턴스 메서드

Date 객체를 원시 값으로 바꾼다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/Symbol.toPrimitive](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/Symbol.toPrimitive)

## `Temporal` — 날짜와 시간

시간대와 달력을 포함해 날짜와 시간을 다루는 이름공간이다. 생성자가 아니다.

**예시.**

```js
Temporal.Now.instant();
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal)

이 객체 페이지가 나열한 멤버: 10

#### 정적 속성

### `Temporal.Duration` — 정적 속성

두 시점 사이의 차이를 나타낸다. 날짜·시간 연산에 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration)

### `Temporal.Instant` — 정적 속성

시간대나 달력 없이, 역사 속의 한 시점을 나노초 정밀도로 나타낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant)

### `Temporal.Now` — 정적 속성

현재 시각을 여러 형식으로 가져오는 메서드를 제공한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Now](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Now)

### `Temporal.PlainDate` — 정적 속성

시간과 시간대가 없는 달력 날짜를 나타낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate)

### `Temporal.PlainDateTime` — 정적 속성

시간대가 없는 날짜와 벽시계 시각을 나타낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime)

### `Temporal.PlainMonthDay` — 정적 속성

연도와 시간대 없이 월과 일만 나타낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay)

### `Temporal.PlainTime` — 정적 속성

날짜와 시간대 없이 시각만 나타낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime)

### `Temporal.PlainYearMonth` — 정적 속성

일과 시간대 없이 연도와 월만 나타낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth)

### `Temporal.ZonedDateTime` — 정적 속성

시간대가 있는 날짜와 시각을 나타낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime)

### `Temporal[Symbol.toStringTag]` — 정적 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#temporalsymbol.tostringtag](https://developer.mozilla.org#temporalsymbol.tostringtag)

## Temporal 하위 객체

Temporal 페이지는 아래 이름들을 정적 속성으로 나열한다. 각 하위 페이지가 다시 속성·메서드를 나열하므로, 그 목록도 여기에 옮긴다.

## `Temporal.Duration` — 기간

두 시점 사이의 차이를 연, 월, 일, 시간 단위로 나타낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration)

이 페이지가 나열한 멤버: 28

#### 생성자

### `Temporal.Duration()` — 생성자

새 Temporal.Duration 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/Duration](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/Duration)

#### 정적 메서드

### `Temporal.Duration.compare()` — 정적 메서드

두 값을 비교해 정렬 순서를 숫자로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/compare](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/compare)

### `Temporal.Duration.from()` — 정적 메서드

다른 값에서 이 종류의 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/from](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/from)

#### 인스턴스 속성

### `Temporal.Duration.prototype.blank` — 인스턴스 속성

기간이 비어 있는지, 즉 모든 단위가 0인지 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/blank](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/blank)

### `Temporal.Duration.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Temporal.Duration.prototype.days` — 인스턴스 속성

기간의 일 수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/days](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/days)

### `Temporal.Duration.prototype.hours` — 인스턴스 속성

기간의 시간 수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/hours](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/hours)

### `Temporal.Duration.prototype.microseconds` — 인스턴스 속성

기간의 마이크로초 수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/microseconds](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/microseconds)

### `Temporal.Duration.prototype.milliseconds` — 인스턴스 속성

기간의 밀리초 수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/milliseconds](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/milliseconds)

### `Temporal.Duration.prototype.minutes` — 인스턴스 속성

기간의 분 수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/minutes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/minutes)

### `Temporal.Duration.prototype.months` — 인스턴스 속성

기간의 월 수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/months](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/months)

### `Temporal.Duration.prototype.nanoseconds` — 인스턴스 속성

기간의 나노초 수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/nanoseconds](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/nanoseconds)

### `Temporal.Duration.prototype.seconds` — 인스턴스 속성

기간의 초 수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/seconds](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/seconds)

### `Temporal.Duration.prototype.sign` — 인스턴스 속성

기간의 부호를 반환한다. 양수, 음수, 0이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/sign](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/sign)

### `Temporal.Duration.prototype.weeks` — 인스턴스 속성

기간의 주 수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/weeks](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/weeks)

### `Temporal.Duration.prototype.years` — 인스턴스 속성

기간의 연 수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/years](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/years)

### `Temporal.Duration.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#temporal.duration.prototypesymbol.tostringtag](https://developer.mozilla.org#temporal.duration.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Temporal.Duration.prototype.abs()` — 인스턴스 메서드

각 단위의 절댓값을 가진 기간을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/abs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/abs)

### `Temporal.Duration.prototype.add()` — 인스턴스 메서드

기간을 더한 같은 종류의 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/add](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/add)

### `Temporal.Duration.prototype.negated()` — 인스턴스 메서드

부호를 뒤집은 기간을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/negated](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/negated)

### `Temporal.Duration.prototype.round()` — 인스턴스 메서드

지정한 단위로 반올림한 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/round](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/round)

### `Temporal.Duration.prototype.subtract()` — 인스턴스 메서드

기간을 뺀 같은 종류의 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/subtract](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/subtract)

### `Temporal.Duration.prototype.toJSON()` — 인스턴스 메서드

JSON에 넣을 문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/toJSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/toJSON)

### `Temporal.Duration.prototype.toLocaleString()` — 인스턴스 메서드

로캘에 맞는 문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/toLocaleString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/toLocaleString)

### `Temporal.Duration.prototype.toString()` — 인스턴스 메서드

문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/toString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/toString)

### `Temporal.Duration.prototype.total()` — 인스턴스 메서드

기간을 지정한 단위 하나의 수로 환산한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/total](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/total)

### `Temporal.Duration.prototype.valueOf()` — 인스턴스 메서드

원시 변환을 시도하면 오류를 던진다. 비교에 쓰지 말라는 뜻이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/valueOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/valueOf)

### `Temporal.Duration.prototype.with()` — 인스턴스 메서드

일부 필드를 바꾼 같은 종류의 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/with](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/with)

## `Temporal.Instant` — 시점

시간대 없이 유닉스 원점부터의 나노초로 한 시점을 나타낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant)

이 페이지가 나열한 멤버: 20

#### 생성자

### `Temporal.Instant()` — 생성자

새 Temporal.Instant 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/Instant](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/Instant)

#### 정적 메서드

### `Temporal.Instant.compare()` — 정적 메서드

두 값을 비교해 정렬 순서를 숫자로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/compare](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/compare)

### `Temporal.Instant.from()` — 정적 메서드

다른 값에서 이 종류의 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/from](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/from)

### `Temporal.Instant.fromEpochMilliseconds()` — 정적 메서드

유닉스 원점부터의 밀리초로 Instant를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/fromEpochMilliseconds](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/fromEpochMilliseconds)

### `Temporal.Instant.fromEpochNanoseconds()` — 정적 메서드

유닉스 원점부터의 나노초로 Instant를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/fromEpochNanoseconds](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/fromEpochNanoseconds)

#### 인스턴스 속성

### `Temporal.Instant.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Temporal.Instant.prototype.epochMilliseconds` — 인스턴스 속성

유닉스 원점부터의 밀리초를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/epochMilliseconds](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/epochMilliseconds)

### `Temporal.Instant.prototype.epochNanoseconds` — 인스턴스 속성

유닉스 원점부터의 나노초를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/epochNanoseconds](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/epochNanoseconds)

### `Temporal.Instant.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#temporal.instant.prototypesymbol.tostringtag](https://developer.mozilla.org#temporal.instant.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Temporal.Instant.prototype.add()` — 인스턴스 메서드

기간을 더한 같은 종류의 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/add](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/add)

### `Temporal.Instant.prototype.equals()` — 인스턴스 메서드

다른 값과 같은지 비교한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/equals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/equals)

### `Temporal.Instant.prototype.round()` — 인스턴스 메서드

지정한 단위로 반올림한 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/round](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/round)

### `Temporal.Instant.prototype.since()` — 인스턴스 메서드

다른 시점부터 이 값까지의 기간을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/since](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/since)

### `Temporal.Instant.prototype.subtract()` — 인스턴스 메서드

기간을 뺀 같은 종류의 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/subtract](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/subtract)

### `Temporal.Instant.prototype.toJSON()` — 인스턴스 메서드

JSON에 넣을 문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/toJSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/toJSON)

### `Temporal.Instant.prototype.toLocaleString()` — 인스턴스 메서드

로캘에 맞는 문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/toLocaleString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/toLocaleString)

### `Temporal.Instant.prototype.toString()` — 인스턴스 메서드

문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/toString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/toString)

### `Temporal.Instant.prototype.toZonedDateTimeISO()` — 인스턴스 메서드

ISO 달력과 지정 시간대의 ZonedDateTime으로 바꾼다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/toZonedDateTimeISO](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/toZonedDateTimeISO)

### `Temporal.Instant.prototype.until()` — 인스턴스 메서드

이 값부터 다른 시점까지의 기간을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/until](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/until)

### `Temporal.Instant.prototype.valueOf()` — 인스턴스 메서드

원시 변환을 시도하면 오류를 던진다. 비교에 쓰지 말라는 뜻이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/valueOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/valueOf)

## `Temporal.Now` — 현재 시각

현재 시각을 여러 Temporal 형식으로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Now](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Now)

이 페이지가 나열한 멤버: 7

#### 정적 속성

### `Temporal.Now[Symbol.toStringTag]` — 정적 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#temporal.nowsymbol.tostringtag](https://developer.mozilla.org#temporal.nowsymbol.tostringtag)

#### 정적 메서드

### `Temporal.Now.instant()` — 정적 메서드

현재 시각을 Instant로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Now/instant](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Now/instant)

### `Temporal.Now.plainDateISO()` — 정적 메서드

지정 시간대의 현재 날짜를 PlainDate로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Now/plainDateISO](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Now/plainDateISO)

### `Temporal.Now.plainDateTimeISO()` — 정적 메서드

지정 시간대의 현재 날짜와 시각을 PlainDateTime으로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Now/plainDateTimeISO](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Now/plainDateTimeISO)

### `Temporal.Now.plainTimeISO()` — 정적 메서드

지정 시간대의 현재 시각을 PlainTime으로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Now/plainTimeISO](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Now/plainTimeISO)

### `Temporal.Now.timeZoneId()` — 정적 메서드

현재 시간대 식별자를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Now/timeZoneId](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Now/timeZoneId)

### `Temporal.Now.zonedDateTimeISO()` — 정적 메서드

지정 시간대의 현재 날짜와 시각을 ZonedDateTime으로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Now/zonedDateTimeISO](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Now/zonedDateTimeISO)

## `Temporal.PlainDate` — 달력 날짜

시간과 시간대가 없는 날짜를 나타낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate)

이 페이지가 나열한 멤버: 36

#### 생성자

### `Temporal.PlainDate()` — 생성자

새 Temporal.PlainDate 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/PlainDate](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/PlainDate)

#### 정적 메서드

### `Temporal.PlainDate.compare()` — 정적 메서드

두 값을 비교해 정렬 순서를 숫자로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/compare](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/compare)

### `Temporal.PlainDate.from()` — 정적 메서드

다른 값에서 이 종류의 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/from](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/from)

#### 인스턴스 속성

### `Temporal.PlainDate.prototype.calendarId` — 인스턴스 속성

사용 중인 달력 체계 식별자를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/calendarId](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/calendarId)

### `Temporal.PlainDate.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Temporal.PlainDate.prototype.day` — 인스턴스 속성

달력의 일을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/day](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/day)

### `Temporal.PlainDate.prototype.dayOfWeek` — 인스턴스 속성

요일을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/dayOfWeek](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/dayOfWeek)

### `Temporal.PlainDate.prototype.dayOfYear` — 인스턴스 속성

그 해의 몇 번째 날인지 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/dayOfYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/dayOfYear)

### `Temporal.PlainDate.prototype.daysInMonth` — 인스턴스 속성

그 달의 일수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/daysInMonth](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/daysInMonth)

### `Temporal.PlainDate.prototype.daysInWeek` — 인스턴스 속성

그 주의 일수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/daysInWeek](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/daysInWeek)

### `Temporal.PlainDate.prototype.daysInYear` — 인스턴스 속성

그 해의 일수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/daysInYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/daysInYear)

### `Temporal.PlainDate.prototype.era` — 인스턴스 속성

연호를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/era](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/era)

### `Temporal.PlainDate.prototype.eraYear` — 인스턴스 속성

연호 안의 연도를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/eraYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/eraYear)

### `Temporal.PlainDate.prototype.inLeapYear` — 인스턴스 속성

윤년인지 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/inLeapYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/inLeapYear)

### `Temporal.PlainDate.prototype.month` — 인스턴스 속성

달력 월 번호를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/month](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/month)

### `Temporal.PlainDate.prototype.monthCode` — 인스턴스 속성

달력 월 코드를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/monthCode](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/monthCode)

### `Temporal.PlainDate.prototype.monthsInYear` — 인스턴스 속성

그 해의 월수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/monthsInYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/monthsInYear)

### `Temporal.PlainDate.prototype.weekOfYear` — 인스턴스 속성

그 해의 몇 번째 주인지 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/weekOfYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/weekOfYear)

### `Temporal.PlainDate.prototype.year` — 인스턴스 속성

달력 연도를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/year](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/year)

### `Temporal.PlainDate.prototype.yearOfWeek` — 인스턴스 속성

주 번호가 속한 연도를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/yearOfWeek](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/yearOfWeek)

### `Temporal.PlainDate.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#temporal.plaindate.prototypesymbol.tostringtag](https://developer.mozilla.org#temporal.plaindate.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Temporal.PlainDate.prototype.add()` — 인스턴스 메서드

기간을 더한 같은 종류의 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/add](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/add)

### `Temporal.PlainDate.prototype.equals()` — 인스턴스 메서드

다른 값과 같은지 비교한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/equals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/equals)

### `Temporal.PlainDate.prototype.since()` — 인스턴스 메서드

다른 시점부터 이 값까지의 기간을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/since](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/since)

### `Temporal.PlainDate.prototype.subtract()` — 인스턴스 메서드

기간을 뺀 같은 종류의 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/subtract](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/subtract)

### `Temporal.PlainDate.prototype.toJSON()` — 인스턴스 메서드

JSON에 넣을 문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/toJSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/toJSON)

### `Temporal.PlainDate.prototype.toLocaleString()` — 인스턴스 메서드

로캘에 맞는 문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/toLocaleString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/toLocaleString)

### `Temporal.PlainDate.prototype.toPlainDateTime()` — 인스턴스 메서드

시간대 없는 날짜와 시각을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/toPlainDateTime](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/toPlainDateTime)

### `Temporal.PlainDate.prototype.toPlainMonthDay()` — 인스턴스 메서드

월과 일만 담은 PlainMonthDay를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/toPlainMonthDay](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/toPlainMonthDay)

### `Temporal.PlainDate.prototype.toPlainYearMonth()` — 인스턴스 메서드

연과 월만 담은 PlainYearMonth를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/toPlainYearMonth](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/toPlainYearMonth)

### `Temporal.PlainDate.prototype.toString()` — 인스턴스 메서드

문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/toString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/toString)

### `Temporal.PlainDate.prototype.toZonedDateTime()` — 인스턴스 메서드

시간대가 있는 날짜와 시각을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/toZonedDateTime](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/toZonedDateTime)

### `Temporal.PlainDate.prototype.until()` — 인스턴스 메서드

이 값부터 다른 시점까지의 기간을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/until](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/until)

### `Temporal.PlainDate.prototype.valueOf()` — 인스턴스 메서드

원시 변환을 시도하면 오류를 던진다. 비교에 쓰지 말라는 뜻이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/valueOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/valueOf)

### `Temporal.PlainDate.prototype.with()` — 인스턴스 메서드

일부 필드를 바꾼 같은 종류의 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/with](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/with)

### `Temporal.PlainDate.prototype.withCalendar()` — 인스턴스 메서드

달력 체계를 바꾼 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/withCalendar](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/withCalendar)

## `Temporal.PlainDateTime` — 날짜와 시각

시간대가 없는 날짜와 벽시계 시각을 나타낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime)

이 페이지가 나열한 멤버: 43

#### 생성자

### `Temporal.PlainDateTime()` — 생성자

새 Temporal.PlainDateTime 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/PlainDateTime](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/PlainDateTime)

#### 정적 메서드

### `Temporal.PlainDateTime.compare()` — 정적 메서드

두 값을 비교해 정렬 순서를 숫자로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/compare](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/compare)

### `Temporal.PlainDateTime.from()` — 정적 메서드

다른 값에서 이 종류의 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/from](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/from)

#### 인스턴스 속성

### `Temporal.PlainDateTime.prototype.calendarId` — 인스턴스 속성

사용 중인 달력 체계 식별자를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/calendarId](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/calendarId)

### `Temporal.PlainDateTime.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Temporal.PlainDateTime.prototype.day` — 인스턴스 속성

달력의 일을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/day](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/day)

### `Temporal.PlainDateTime.prototype.dayOfWeek` — 인스턴스 속성

요일을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/dayOfWeek](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/dayOfWeek)

### `Temporal.PlainDateTime.prototype.dayOfYear` — 인스턴스 속성

그 해의 몇 번째 날인지 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/dayOfYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/dayOfYear)

### `Temporal.PlainDateTime.prototype.daysInMonth` — 인스턴스 속성

그 달의 일수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/daysInMonth](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/daysInMonth)

### `Temporal.PlainDateTime.prototype.daysInWeek` — 인스턴스 속성

그 주의 일수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/daysInWeek](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/daysInWeek)

### `Temporal.PlainDateTime.prototype.daysInYear` — 인스턴스 속성

그 해의 일수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/daysInYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/daysInYear)

### `Temporal.PlainDateTime.prototype.era` — 인스턴스 속성

연호를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/era](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/era)

### `Temporal.PlainDateTime.prototype.eraYear` — 인스턴스 속성

연호 안의 연도를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/eraYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/eraYear)

### `Temporal.PlainDateTime.prototype.hour` — 인스턴스 속성

시를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/hour](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/hour)

### `Temporal.PlainDateTime.prototype.inLeapYear` — 인스턴스 속성

윤년인지 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/inLeapYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/inLeapYear)

### `Temporal.PlainDateTime.prototype.microsecond` — 인스턴스 속성

마이크로초를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/microsecond](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/microsecond)

### `Temporal.PlainDateTime.prototype.millisecond` — 인스턴스 속성

밀리초를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/millisecond](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/millisecond)

### `Temporal.PlainDateTime.prototype.minute` — 인스턴스 속성

분을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/minute](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/minute)

### `Temporal.PlainDateTime.prototype.month` — 인스턴스 속성

달력 월 번호를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/month](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/month)

### `Temporal.PlainDateTime.prototype.monthCode` — 인스턴스 속성

달력 월 코드를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/monthCode](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/monthCode)

### `Temporal.PlainDateTime.prototype.monthsInYear` — 인스턴스 속성

그 해의 월수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/monthsInYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/monthsInYear)

### `Temporal.PlainDateTime.prototype.nanosecond` — 인스턴스 속성

나노초를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/nanosecond](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/nanosecond)

### `Temporal.PlainDateTime.prototype.second` — 인스턴스 속성

초를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/second](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/second)

### `Temporal.PlainDateTime.prototype.weekOfYear` — 인스턴스 속성

그 해의 몇 번째 주인지 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/weekOfYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/weekOfYear)

### `Temporal.PlainDateTime.prototype.year` — 인스턴스 속성

달력 연도를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/year](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/year)

### `Temporal.PlainDateTime.prototype.yearOfWeek` — 인스턴스 속성

주 번호가 속한 연도를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/yearOfWeek](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/yearOfWeek)

### `Temporal.PlainDateTime.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#temporal.plaindatetime.prototypesymbol.tostringtag](https://developer.mozilla.org#temporal.plaindatetime.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Temporal.PlainDateTime.prototype.add()` — 인스턴스 메서드

기간을 더한 같은 종류의 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/add](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/add)

### `Temporal.PlainDateTime.prototype.equals()` — 인스턴스 메서드

다른 값과 같은지 비교한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/equals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/equals)

### `Temporal.PlainDateTime.prototype.round()` — 인스턴스 메서드

지정한 단위로 반올림한 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/round](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/round)

### `Temporal.PlainDateTime.prototype.since()` — 인스턴스 메서드

다른 시점부터 이 값까지의 기간을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/since](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/since)

### `Temporal.PlainDateTime.prototype.subtract()` — 인스턴스 메서드

기간을 뺀 같은 종류의 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/subtract](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/subtract)

### `Temporal.PlainDateTime.prototype.toJSON()` — 인스턴스 메서드

JSON에 넣을 문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/toJSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/toJSON)

### `Temporal.PlainDateTime.prototype.toLocaleString()` — 인스턴스 메서드

로캘에 맞는 문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/toLocaleString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/toLocaleString)

### `Temporal.PlainDateTime.prototype.toPlainDate()` — 인스턴스 메서드

날짜 부분만 담은 PlainDate를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/toPlainDate](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/toPlainDate)

### `Temporal.PlainDateTime.prototype.toPlainTime()` — 인스턴스 메서드

시각 부분만 담은 PlainTime을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/toPlainTime](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/toPlainTime)

### `Temporal.PlainDateTime.prototype.toString()` — 인스턴스 메서드

문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/toString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/toString)

### `Temporal.PlainDateTime.prototype.toZonedDateTime()` — 인스턴스 메서드

시간대가 있는 날짜와 시각을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/toZonedDateTime](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/toZonedDateTime)

### `Temporal.PlainDateTime.prototype.until()` — 인스턴스 메서드

이 값부터 다른 시점까지의 기간을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/until](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/until)

### `Temporal.PlainDateTime.prototype.valueOf()` — 인스턴스 메서드

원시 변환을 시도하면 오류를 던진다. 비교에 쓰지 말라는 뜻이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/valueOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/valueOf)

### `Temporal.PlainDateTime.prototype.with()` — 인스턴스 메서드

일부 필드를 바꾼 같은 종류의 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/with](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/with)

### `Temporal.PlainDateTime.prototype.withCalendar()` — 인스턴스 메서드

달력 체계를 바꾼 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/withCalendar](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/withCalendar)

### `Temporal.PlainDateTime.prototype.withPlainTime()` — 인스턴스 메서드

시각을 바꾼 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/withPlainTime](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/withPlainTime)

## `Temporal.PlainMonthDay` — 월과 일

해마다 반복되는 월과 일을 나타낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay)

이 페이지가 나열한 멤버: 14

#### 생성자

### `Temporal.PlainMonthDay()` — 생성자

새 Temporal.PlainMonthDay 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/PlainMonthDay](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/PlainMonthDay)

#### 정적 메서드

### `Temporal.PlainMonthDay.from()` — 정적 메서드

다른 값에서 이 종류의 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/from](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/from)

#### 인스턴스 속성

### `Temporal.PlainMonthDay.prototype.calendarId` — 인스턴스 속성

사용 중인 달력 체계 식별자를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/calendarId](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/calendarId)

### `Temporal.PlainMonthDay.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Temporal.PlainMonthDay.prototype.day` — 인스턴스 속성

달력의 일을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/day](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/day)

### `Temporal.PlainMonthDay.prototype.monthCode` — 인스턴스 속성

달력 월 코드를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/monthCode](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/monthCode)

### `Temporal.PlainMonthDay.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#temporal.plainmonthday.prototypesymbol.tostringtag](https://developer.mozilla.org#temporal.plainmonthday.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Temporal.PlainMonthDay.prototype.equals()` — 인스턴스 메서드

다른 값과 같은지 비교한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/equals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/equals)

### `Temporal.PlainMonthDay.prototype.toJSON()` — 인스턴스 메서드

JSON에 넣을 문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/toJSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/toJSON)

### `Temporal.PlainMonthDay.prototype.toLocaleString()` — 인스턴스 메서드

로캘에 맞는 문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/toLocaleString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/toLocaleString)

### `Temporal.PlainMonthDay.prototype.toPlainDate()` — 인스턴스 메서드

날짜 부분만 담은 PlainDate를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/toPlainDate](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/toPlainDate)

### `Temporal.PlainMonthDay.prototype.toString()` — 인스턴스 메서드

문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/toString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/toString)

### `Temporal.PlainMonthDay.prototype.valueOf()` — 인스턴스 메서드

원시 변환을 시도하면 오류를 던진다. 비교에 쓰지 말라는 뜻이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/valueOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/valueOf)

### `Temporal.PlainMonthDay.prototype.with()` — 인스턴스 메서드

일부 필드를 바꾼 같은 종류의 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/with](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainMonthDay/with)

## `Temporal.PlainTime` — 시각

날짜 없이 시각만 나타낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime)

이 페이지가 나열한 멤버: 22

#### 생성자

### `Temporal.PlainTime()` — 생성자

새 Temporal.PlainTime 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/PlainTime](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/PlainTime)

#### 정적 메서드

### `Temporal.PlainTime.compare()` — 정적 메서드

두 값을 비교해 정렬 순서를 숫자로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/compare](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/compare)

### `Temporal.PlainTime.from()` — 정적 메서드

다른 값에서 이 종류의 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/from](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/from)

#### 인스턴스 속성

### `Temporal.PlainTime.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Temporal.PlainTime.prototype.hour` — 인스턴스 속성

시를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/hour](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/hour)

### `Temporal.PlainTime.prototype.microsecond` — 인스턴스 속성

마이크로초를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/microsecond](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/microsecond)

### `Temporal.PlainTime.prototype.millisecond` — 인스턴스 속성

밀리초를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/millisecond](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/millisecond)

### `Temporal.PlainTime.prototype.minute` — 인스턴스 속성

분을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/minute](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/minute)

### `Temporal.PlainTime.prototype.nanosecond` — 인스턴스 속성

나노초를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/nanosecond](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/nanosecond)

### `Temporal.PlainTime.prototype.second` — 인스턴스 속성

초를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/second](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/second)

### `Temporal.PlainTime.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#temporal.plaintime.prototypesymbol.tostringtag](https://developer.mozilla.org#temporal.plaintime.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Temporal.PlainTime.prototype.add()` — 인스턴스 메서드

기간을 더한 같은 종류의 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/add](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/add)

### `Temporal.PlainTime.prototype.equals()` — 인스턴스 메서드

다른 값과 같은지 비교한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/equals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/equals)

### `Temporal.PlainTime.prototype.round()` — 인스턴스 메서드

지정한 단위로 반올림한 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/round](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/round)

### `Temporal.PlainTime.prototype.since()` — 인스턴스 메서드

다른 시점부터 이 값까지의 기간을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/since](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/since)

### `Temporal.PlainTime.prototype.subtract()` — 인스턴스 메서드

기간을 뺀 같은 종류의 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/subtract](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/subtract)

### `Temporal.PlainTime.prototype.toJSON()` — 인스턴스 메서드

JSON에 넣을 문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/toJSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/toJSON)

### `Temporal.PlainTime.prototype.toLocaleString()` — 인스턴스 메서드

로캘에 맞는 문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/toLocaleString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/toLocaleString)

### `Temporal.PlainTime.prototype.toString()` — 인스턴스 메서드

문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/toString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/toString)

### `Temporal.PlainTime.prototype.until()` — 인스턴스 메서드

이 값부터 다른 시점까지의 기간을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/until](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/until)

### `Temporal.PlainTime.prototype.valueOf()` — 인스턴스 메서드

원시 변환을 시도하면 오류를 던진다. 비교에 쓰지 말라는 뜻이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/valueOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/valueOf)

### `Temporal.PlainTime.prototype.with()` — 인스턴스 메서드

일부 필드를 바꾼 같은 종류의 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/with](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/with)

## `Temporal.PlainYearMonth` — 연과 월

하루가 아니라 한 달 전체를 가리키는 연·월을 나타낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth)

이 페이지가 나열한 멤버: 26

#### 생성자

### `Temporal.PlainYearMonth()` — 생성자

새 Temporal.PlainYearMonth 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/PlainYearMonth](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/PlainYearMonth)

#### 정적 메서드

### `Temporal.PlainYearMonth.compare()` — 정적 메서드

두 값을 비교해 정렬 순서를 숫자로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/compare](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/compare)

### `Temporal.PlainYearMonth.from()` — 정적 메서드

다른 값에서 이 종류의 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/from](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/from)

#### 인스턴스 속성

### `Temporal.PlainYearMonth.prototype.calendarId` — 인스턴스 속성

사용 중인 달력 체계 식별자를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/calendarId](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/calendarId)

### `Temporal.PlainYearMonth.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Temporal.PlainYearMonth.prototype.daysInMonth` — 인스턴스 속성

그 달의 일수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/daysInMonth](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/daysInMonth)

### `Temporal.PlainYearMonth.prototype.daysInYear` — 인스턴스 속성

그 해의 일수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/daysInYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/daysInYear)

### `Temporal.PlainYearMonth.prototype.era` — 인스턴스 속성

연호를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/era](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/era)

### `Temporal.PlainYearMonth.prototype.eraYear` — 인스턴스 속성

연호 안의 연도를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/eraYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/eraYear)

### `Temporal.PlainYearMonth.prototype.inLeapYear` — 인스턴스 속성

윤년인지 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/inLeapYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/inLeapYear)

### `Temporal.PlainYearMonth.prototype.month` — 인스턴스 속성

달력 월 번호를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/month](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/month)

### `Temporal.PlainYearMonth.prototype.monthCode` — 인스턴스 속성

달력 월 코드를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/monthCode](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/monthCode)

### `Temporal.PlainYearMonth.prototype.monthsInYear` — 인스턴스 속성

그 해의 월수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/monthsInYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/monthsInYear)

### `Temporal.PlainYearMonth.prototype.year` — 인스턴스 속성

달력 연도를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/year](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/year)

### `Temporal.PlainYearMonth.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#temporal.plainyearmonth.prototypesymbol.tostringtag](https://developer.mozilla.org#temporal.plainyearmonth.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Temporal.PlainYearMonth.prototype.add()` — 인스턴스 메서드

기간을 더한 같은 종류의 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/add](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/add)

### `Temporal.PlainYearMonth.prototype.equals()` — 인스턴스 메서드

다른 값과 같은지 비교한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/equals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/equals)

### `Temporal.PlainYearMonth.prototype.since()` — 인스턴스 메서드

다른 시점부터 이 값까지의 기간을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/since](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/since)

### `Temporal.PlainYearMonth.prototype.subtract()` — 인스턴스 메서드

기간을 뺀 같은 종류의 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/subtract](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/subtract)

### `Temporal.PlainYearMonth.prototype.toJSON()` — 인스턴스 메서드

JSON에 넣을 문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/toJSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/toJSON)

### `Temporal.PlainYearMonth.prototype.toLocaleString()` — 인스턴스 메서드

로캘에 맞는 문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/toLocaleString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/toLocaleString)

### `Temporal.PlainYearMonth.prototype.toPlainDate()` — 인스턴스 메서드

날짜 부분만 담은 PlainDate를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/toPlainDate](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/toPlainDate)

### `Temporal.PlainYearMonth.prototype.toString()` — 인스턴스 메서드

문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/toString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/toString)

### `Temporal.PlainYearMonth.prototype.until()` — 인스턴스 메서드

이 값부터 다른 시점까지의 기간을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/until](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/until)

### `Temporal.PlainYearMonth.prototype.valueOf()` — 인스턴스 메서드

원시 변환을 시도하면 오류를 던진다. 비교에 쓰지 말라는 뜻이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/valueOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/valueOf)

### `Temporal.PlainYearMonth.prototype.with()` — 인스턴스 메서드

일부 필드를 바꾼 같은 종류의 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/with](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/with)

## `Temporal.ZonedDateTime` — 시간대 있는 날짜·시각

시점, 시간대, 달력을 함께 가진 날짜와 시각을 나타낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime)

이 페이지가 나열한 멤버: 53

#### 생성자

### `Temporal.ZonedDateTime()` — 생성자

새 Temporal.ZonedDateTime 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/ZonedDateTime](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/ZonedDateTime)

#### 정적 메서드

### `Temporal.ZonedDateTime.compare()` — 정적 메서드

두 값을 비교해 정렬 순서를 숫자로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/compare](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/compare)

### `Temporal.ZonedDateTime.from()` — 정적 메서드

다른 값에서 이 종류의 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/from](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/from)

#### 인스턴스 속성

### `Temporal.ZonedDateTime.prototype.calendarId` — 인스턴스 속성

사용 중인 달력 체계 식별자를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/calendarId](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/calendarId)

### `Temporal.ZonedDateTime.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Temporal.ZonedDateTime.prototype.day` — 인스턴스 속성

달력의 일을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/day](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/day)

### `Temporal.ZonedDateTime.prototype.dayOfWeek` — 인스턴스 속성

요일을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/dayOfWeek](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/dayOfWeek)

### `Temporal.ZonedDateTime.prototype.dayOfYear` — 인스턴스 속성

그 해의 몇 번째 날인지 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/dayOfYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/dayOfYear)

### `Temporal.ZonedDateTime.prototype.daysInMonth` — 인스턴스 속성

그 달의 일수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/daysInMonth](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/daysInMonth)

### `Temporal.ZonedDateTime.prototype.daysInWeek` — 인스턴스 속성

그 주의 일수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/daysInWeek](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/daysInWeek)

### `Temporal.ZonedDateTime.prototype.daysInYear` — 인스턴스 속성

그 해의 일수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/daysInYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/daysInYear)

### `Temporal.ZonedDateTime.prototype.epochMilliseconds` — 인스턴스 속성

유닉스 원점부터의 밀리초를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/epochMilliseconds](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/epochMilliseconds)

### `Temporal.ZonedDateTime.prototype.epochNanoseconds` — 인스턴스 속성

유닉스 원점부터의 나노초를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/epochNanoseconds](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/epochNanoseconds)

### `Temporal.ZonedDateTime.prototype.era` — 인스턴스 속성

연호를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/era](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/era)

### `Temporal.ZonedDateTime.prototype.eraYear` — 인스턴스 속성

연호 안의 연도를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/eraYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/eraYear)

### `Temporal.ZonedDateTime.prototype.hour` — 인스턴스 속성

시를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/hour](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/hour)

### `Temporal.ZonedDateTime.prototype.hoursInDay` — 인스턴스 속성

그 날의 시간 수를 반환한다. 서머타임 때문에 24가 아닐 수 있다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/hoursInDay](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/hoursInDay)

### `Temporal.ZonedDateTime.prototype.inLeapYear` — 인스턴스 속성

윤년인지 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/inLeapYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/inLeapYear)

### `Temporal.ZonedDateTime.prototype.microsecond` — 인스턴스 속성

마이크로초를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/microsecond](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/microsecond)

### `Temporal.ZonedDateTime.prototype.millisecond` — 인스턴스 속성

밀리초를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/millisecond](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/millisecond)

### `Temporal.ZonedDateTime.prototype.minute` — 인스턴스 속성

분을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/minute](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/minute)

### `Temporal.ZonedDateTime.prototype.month` — 인스턴스 속성

달력 월 번호를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/month](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/month)

### `Temporal.ZonedDateTime.prototype.monthCode` — 인스턴스 속성

달력 월 코드를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/monthCode](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/monthCode)

### `Temporal.ZonedDateTime.prototype.monthsInYear` — 인스턴스 속성

그 해의 월수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/monthsInYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/monthsInYear)

### `Temporal.ZonedDateTime.prototype.nanosecond` — 인스턴스 속성

나노초를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/nanosecond](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/nanosecond)

### `Temporal.ZonedDateTime.prototype.offset` — 인스턴스 속성

UTC와의 오프셋을 문자열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/offset](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/offset)

### `Temporal.ZonedDateTime.prototype.offsetNanoseconds` — 인스턴스 속성

UTC와의 오프셋을 나노초로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/offsetNanoseconds](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/offsetNanoseconds)

### `Temporal.ZonedDateTime.prototype.second` — 인스턴스 속성

초를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/second](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/second)

### `Temporal.ZonedDateTime.prototype.timeZoneId` — 인스턴스 속성

시간대 식별자를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/timeZoneId](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/timeZoneId)

### `Temporal.ZonedDateTime.prototype.weekOfYear` — 인스턴스 속성

그 해의 몇 번째 주인지 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/weekOfYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/weekOfYear)

### `Temporal.ZonedDateTime.prototype.year` — 인스턴스 속성

달력 연도를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/year](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/year)

### `Temporal.ZonedDateTime.prototype.yearOfWeek` — 인스턴스 속성

주 번호가 속한 연도를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/yearOfWeek](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/yearOfWeek)

### `Temporal.ZonedDateTime.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#temporal.zoneddatetime.prototypesymbol.tostringtag](https://developer.mozilla.org#temporal.zoneddatetime.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Temporal.ZonedDateTime.prototype.add()` — 인스턴스 메서드

기간을 더한 같은 종류의 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/add](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/add)

### `Temporal.ZonedDateTime.prototype.equals()` — 인스턴스 메서드

다른 값과 같은지 비교한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/equals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/equals)

### `Temporal.ZonedDateTime.prototype.getTimeZoneTransition()` — 인스턴스 메서드

다음 또는 이전 시간대 전환 시각을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/getTimeZoneTransition](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/getTimeZoneTransition)

### `Temporal.ZonedDateTime.prototype.round()` — 인스턴스 메서드

지정한 단위로 반올림한 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/round](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/round)

### `Temporal.ZonedDateTime.prototype.since()` — 인스턴스 메서드

다른 시점부터 이 값까지의 기간을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/since](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/since)

### `Temporal.ZonedDateTime.prototype.startOfDay()` — 인스턴스 메서드

그 날의 시작 시각을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/startOfDay](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/startOfDay)

### `Temporal.ZonedDateTime.prototype.subtract()` — 인스턴스 메서드

기간을 뺀 같은 종류의 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/subtract](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/subtract)

### `Temporal.ZonedDateTime.prototype.toInstant()` — 인스턴스 메서드

같은 시점을 Instant로 바꾼다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/toInstant](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/toInstant)

### `Temporal.ZonedDateTime.prototype.toJSON()` — 인스턴스 메서드

JSON에 넣을 문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/toJSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/toJSON)

### `Temporal.ZonedDateTime.prototype.toLocaleString()` — 인스턴스 메서드

로캘에 맞는 문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/toLocaleString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/toLocaleString)

### `Temporal.ZonedDateTime.prototype.toPlainDate()` — 인스턴스 메서드

날짜 부분만 담은 PlainDate를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/toPlainDate](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/toPlainDate)

### `Temporal.ZonedDateTime.prototype.toPlainDateTime()` — 인스턴스 메서드

시간대 없는 날짜와 시각을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/toPlainDateTime](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/toPlainDateTime)

### `Temporal.ZonedDateTime.prototype.toPlainTime()` — 인스턴스 메서드

시각 부분만 담은 PlainTime을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/toPlainTime](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/toPlainTime)

### `Temporal.ZonedDateTime.prototype.toString()` — 인스턴스 메서드

문자열 표현을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/toString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/toString)

### `Temporal.ZonedDateTime.prototype.until()` — 인스턴스 메서드

이 값부터 다른 시점까지의 기간을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/until](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/until)

### `Temporal.ZonedDateTime.prototype.valueOf()` — 인스턴스 메서드

원시 변환을 시도하면 오류를 던진다. 비교에 쓰지 말라는 뜻이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/valueOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/valueOf)

### `Temporal.ZonedDateTime.prototype.with()` — 인스턴스 메서드

일부 필드를 바꾼 같은 종류의 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/with](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/with)

### `Temporal.ZonedDateTime.prototype.withCalendar()` — 인스턴스 메서드

달력 체계를 바꾼 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/withCalendar](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/withCalendar)

### `Temporal.ZonedDateTime.prototype.withPlainTime()` — 인스턴스 메서드

시각을 바꾼 새 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/withPlainTime](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/withPlainTime)

### `Temporal.ZonedDateTime.prototype.withTimeZone()` — 인스턴스 메서드

같은 시점을 다른 시간대로 나타낸 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/withTimeZone](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/withTimeZone)
