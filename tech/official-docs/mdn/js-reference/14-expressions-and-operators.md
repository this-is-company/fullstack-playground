# 식과 연산자

MDN [Expressions and operators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators)와 reference 본문의 묶음 순서를 따른다.

목록으로 돌아가기: [00-index.md](00-index.md)

## Primary expressions

### `this` — 실행 문맥의 this

실행 문맥의 특별한 this 값을 가리킨다. 호출 방식에 따라 달라진다.

**예시.**

```js
console.log(this);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this)

### `Literals` — 리터럴

null, 불리언, 숫자, 문자열처럼 코드에 직접 적은 값이다.

**예시.**

```js
const n = null;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#literals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#literals)

### `[]` — 배열 리터럴

배열을 만드는 초기화 문법이다.

**예시.**

```js
const menus = ["HTML", "CSS"];
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Array_initializer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Array_initializer)

### `{}` — 객체 리터럴

객체를 만드는 초기화 문법이다.

**예시.**

```js
const note = { label: "JS" };
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer)

### `function` — 함수 식

함수 값을 만드는 식이다. 선언과 달리 이름이 선택이다.

**예시.**

```js
const add = function (a, b) { return a + b; };
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/function)

### `class` — 클래스 식

클래스 값을 만드는 식이다.

**예시.**

```js
const Note = class { };
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/class](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/class)

### `function*` — 생성기 함수 식

생성기 함수 값을 만드는 식이다.

**예시.**

```js
const ids = function* () { yield 1; };
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/function*](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/function*)

### `async function` — 비동기 함수 식

비동기 함수 값을 만드는 식이다.

**예시.**

```js
const load = async function () { return 1; };
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/async_function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/async_function)

### `async function*` — 비동기 생성기 식

비동기 생성기 함수 값을 만드는 식이다.

**예시.**

```js
const pages = async function* () { yield 1; };
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/async_function*](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/async_function*)

### `/ab+c/i` — 정규 표현식 리터럴

슬래시로 감싼 정규 표현식 리터럴이다. reference 목록은 이 항목을 RegExp 문서로 연결한다.

**예시.**

```js
const re = /ab+c/i;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp)

### ``string`` — 템플릿 리터럴

백틱으로 감싼 문자열이다. 여러 줄과 ${} 보간을 쓸 수 있다.

**예시.**

```js
const s = `메뉴 ${name}`;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals)

### `( )` — 묶음 연산

식의 계산 순서를 바꾼다.

**예시.**

```js
const n = (1 + 2) * 3;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Grouping](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Grouping)

## Left-hand-side expressions

### `Property accessors` — 속성 접근

점 표기나 대괄호로 객체의 속성이나 메서드에 접근한다.

**예시.**

```js
note.label; note["label"];
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors)

### `?.` — 옵셔널 체이닝

참조가 null 또는 undefined이면 오류 대신 undefined를 반환한다.

**예시.**

```js
note?.label;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)

### `Function call` — 함수 호출

인자를 넘겨 함수 본문을 실행하고 결과를 받는다.

**예시.**

```js
greet("MDN");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Function_call](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Function_call)

### `new` — 인스턴스 생성

생성자를 호출해 인스턴스를 만든다.

**예시.**

```js
const d = new Date();
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new)

### `new.target` — new 호출 여부

생성자 안에서, new로 호출된 생성자를 가리킨다. 일반 호출이면 undefined다.

**예시.**

```js
function F() { console.log(new.target); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new.target](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new.target)

### `import.meta` — 모듈 메타데이터

모듈에 환경별 메타데이터를 노출하는 객체다.

**예시.**

```js
console.log(import.meta.url);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import.meta](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import.meta)

### `super` — 부모 접근

부모 생성자를 호출하거나 부모 객체이 속성에 접근한다.

**예시.**

```js
super();
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/super](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/super)

### `import()` — 동적 가져오기

모듈이 아닌 환경에서도 모듈을 비동기로 불러온다. Promise를 반환한다.

**예시.**

```js
const mod = await import("./labels.js");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import)

### `import.defer()` — 지연 동적 가져오기

모듈을 동적으로 불러오되, 네임스페이스 속성에 접근할 때까지 평가를 미룬다.

**예시.**

```js
const ns = await import.defer("./mod.js");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import/defer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import/defer)

### `import.source()` — 소스 동적 가져오기

의존성을 평가하지 않고 모듈 소스를 나타내는 객체를 동적으로 얻는다.

**예시.**

```js
const src = await import.source("./mod.js");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import/source](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import/source)

## Increment and decrement

### `A++` — 후위 증가

값을 돌려준 뒤 1 증가시킨다.

**예시.**

```js
let n = 1; n++;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Increment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Increment)

### `A--` — 후위 감소

값을 돌려준 뒤 1 감소시킨다.

**예시.**

```js
let n = 1; n--;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Decrement](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Decrement)

### `++A` — 전위 증가

1 증가시킨 뒤 그 값을 돌려준다.

**예시.**

```js
let n = 1; ++n;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Increment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Increment)

### `--A` — 전위 감소

1 감소시킨 뒤 그 값을 돌려준다.

**예시.**

```js
let n = 1; --n;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Decrement](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Decrement)

## Unary operators

### `delete` — 속성 삭제

객체에서 속성을 삭제한다.

**예시.**

```js
delete note.label;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/delete](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/delete)

### `void` — 값 버리기

식을 평가하고 반환값은 undefined로 버린다.

**예시.**

```js
void 0;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/void](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/void)

### `typeof` — 타입 확인

값의 타입을 문자열로 반환한다.

**예시.**

```js
typeof "MDN"; // "string"
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof)

### `+` — 단항 플러스

피연산자를 Number로 바꾼다.

**예시.**

```js
+"3"; // 3
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unary_plus](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unary_plus)

### `-` — 단항 부정

피연산자를 숫자로 바꾼 뒤 부호를 뒤집는다.

**예시.**

```js
-3;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unary_negation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unary_negation)

### `~` — 비트 NOT

비트 단위로 0과 1을 뒤집는다.

**예시.**

```js
~0;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_NOT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_NOT)

### `!` — 논리 NOT

참이면 false, 거짓이면 true를 반환한다.

**예시.**

```js
!false;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_NOT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_NOT)

### `await` — Promise 대기

비동기 함수를 멈추고 Promise가 이행되거나 거부될 때까지 기다린다.

**예시.**

```js
const n = await Promise.resolve(1);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await)

## Arithmetic operators

### `**` — 거듭제곱

왼쪽 값을 오른쪽 지수만큼 거듭제곱한다.

**예시.**

```js
2 ** 3; // 8
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Exponentiation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Exponentiation)

### `*` — 곱셈

두 값을 곱한다.

**예시.**

```js
2 * 3;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Multiplication](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Multiplication)

### `/` — 나눗셈

왼쪽 값을 오른쪽 값으로 나눈다.

**예시.**

```js
6 / 3;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Division](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Division)

### `%` — 나머지

나눗셈의 나머지를 반환한다.

**예시.**

```js
5 % 2;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder)

### `+ (Plus)` — 덧셈

숫자를 더하거나 문자열을 이어 붙인다.

**예시.**

```js
1 + 2; "a" + "b";
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Addition](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Addition)

### `-` — 뺄셈

왼쪽 값에서 오른쪽 값을 뺀다.

**예시.**

```js
5 - 2;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Subtraction](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Subtraction)

## Relational operators

### `<` — 작다

왼쪽이 오른쪽보다 작으면 true다.

**예시.**

```js
1 < 2;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Less_than](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Less_than)

### `>` — 크다

왼쪽이 오른쪽보다 크면 true다.

**예시.**

```js
2 > 1;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Greater_than](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Greater_than)

### `<=` — 작거나 같다

왼쪽이 오른쪽보다 작거나 같으면 true다.

**예시.**

```js
2 <= 2;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Less_than_or_equal](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Less_than_or_equal)

### `>=` — 크거나 같다

왼쪽이 오른쪽보다 크거나 같으면 true다.

**예시.**

```js
2 >= 2;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Greater_than_or_equal](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Greater_than_or_equal)

### `instanceof` — 인스턴스 확인

객체가 다른 생성자의 인스턴스인지 판별한다.

**예시.**

```js
[] instanceof Array;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/instanceof](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/instanceof)

### `in` — 속성 존재

객체에 지정한 속성이 있는지 판별한다. 상속 속성도 본다.

**예시.**

```js
"label" in note;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/in](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/in)

## Equality operators

### `==` — 느슨한 동등

타입을 맞춘 뒤 같은지 비교한다.

**예시.**

```js
0 == "0"; // true
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Equality](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Equality)

### `!=` — 느슨한 부등

타입을 맞춘 뒤 다른지 비교한다.

**예시.**

```js
0 != "1";
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Inequality](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Inequality)

### `===` — 엄격한 동등

타입까지 같아야 true다.

**예시.**

```js
0 === 0;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality)

### `!==` — 엄격한 부등

타입까지 포함해 다른지 비교한다.

**예시.**

```js
0 !== "0";
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_inequality](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_inequality)

## Bitwise shift operators

### `<<` — 왼쪽 시프트

비트를 왼쪽으로 민다.

**예시.**

```js
1 << 3;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Left_shift](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Left_shift)

### `>>` — 오른쪽 시프트

부호를 유지하며 비트를 오른쪽으로 민다.

**예시.**

```js
-8 >> 1;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Right_shift](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Right_shift)

### `>>>` — 부호 없는 오른쪽 시프트

왼쪽을 0으로 채우며 비트를 오른쪽으로 민다.

**예시.**

```js
-8 >>> 1;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unsigned_right_shift](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unsigned_right_shift)

## Binary bitwise operators

### `&` — 비트 AND

두 피연산자의 비트를 AND한다.

**예시.**

```js
5 & 3;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_AND](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_AND)

### `|` — 비트 OR

두 피연산자의 비트를 OR한다.

**예시.**

```js
5 | 3;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_OR](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_OR)

### `^` — 비트 XOR

두 피연산자의 비트를 XOR한다.

**예시.**

```js
5 ^ 3;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_XOR](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_XOR)

## Binary logical operators

### `&&` — 논리 AND

왼쪽이 거짓이면 왼쪽을, 아니면 오른쪽을 반환한다.

**예시.**

```js
ready && start();
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND)

### `||` — 논리 OR

왼쪽이 참이면 왼쪽을, 아니면 오른쪽을 반환한다.

**예시.**

```js
name || "익명";
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR)

### `??` — 널 병합

왼쪽이 null 또는 undefined일 때만 오른쪽을 반환한다.

**예시.**

```js
saved ?? 10;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)

## Conditional (ternary) operator

### `(condition ? ifTrue : ifFalse)` — 삼항 조건

조건이 참이면 가운데 값을, 거짓이면 오른쪽 값을 반환한다.

**예시.**

```js
const label = ok ? "성공" : "실패";
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_operator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_operator)

## Assignment operators

### `=` — 대입

오른쪽 값을 왼쪽 대상에 넣는다.

**예시.**

```js
count = 1;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Assignment)

### `*=` — 곱셈 대입

곱한 결과를 다시 대입한다.

**예시.**

```js
n *= 2;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Multiplication_assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Multiplication_assignment)

### `/=` — 나눗셈 대입

나눈 결과를 다시 대입한다.

**예시.**

```js
n /= 2;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Division_assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Division_assignment)

### `%=` — 나머지 대입

나머지 결과를 다시 대입한다.

**예시.**

```js
n %= 2;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder_assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder_assignment)

### `+=` — 덧셈 대입

더한 결과를 다시 대입한다.

**예시.**

```js
n += 1;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Addition_assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Addition_assignment)

### `-=` — 뺄셈 대입

뺀 결과를 다시 대입한다.

**예시.**

```js
n -= 1;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Subtraction_assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Subtraction_assignment)

### `<<=` — 왼쪽 시프트 대입

왼쪽 시프트 결과를 다시 대입한다.

**예시.**

```js
n <<= 1;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Left_shift_assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Left_shift_assignment)

### `>>=` — 오른쪽 시프트 대입

오른쪽 시프트 결과를 다시 대입한다.

**예시.**

```js
n >>= 1;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Right_shift_assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Right_shift_assignment)

### `>>>=` — 부호 없는 시프트 대입

부호 없는 오른쪽 시프트 결과를 다시 대입한다.

**예시.**

```js
n >>>= 1;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unsigned_right_shift_assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unsigned_right_shift_assignment)

### `&=` — 비트 AND 대입

비트 AND 결과를 다시 대입한다.

**예시.**

```js
n &= 3;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_AND_assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_AND_assignment)

### `^=` — 비트 XOR 대입

비트 XOR 결과를 다시 대입한다.

**예시.**

```js
n ^= 3;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_XOR_assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_XOR_assignment)

### `|=` — 비트 OR 대입

비트 OR 결과를 다시 대입한다.

**예시.**

```js
n |= 3;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_OR_assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_OR_assignment)

### `**=` — 거듭제곱 대입

거듭제곱 결과를 다시 대입한다.

**예시.**

```js
n **= 2;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Exponentiation_assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Exponentiation_assignment)

### `&&=` — 논리 AND 대입

왼쪽이 참일 때만 오른쪽을 대입한다.

**예시.**

```js
ready &&= start();
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND_assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND_assignment)

### `||=` — 논리 OR 대입

왼쪽이 거짓일 때만 오른쪽을 대입한다.

**예시.**

```js
name ||= "익명";
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR_assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR_assignment)

### `??=` — 널 병합 대입

왼쪽이 null 또는 undefined일 때만 오른쪽을 대입한다.

**예시.**

```js
saved ??= 10;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing_assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing_assignment)

### `[a, b] = arr, { a, b } = obj` — 구조 분해 대입

배열이나 객체의 값을 변수에 나눠 담는다.

**예시.**

```js
const [first] = menus; const { label } = note;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring)

## Yield operators

### `yield` — 생성기 일시 중지

생성기 함수를 멈추고 값을 내보낸 뒤, 다시 호출되면 이어서 실행한다.

**예시.**

```js
function* ids() { yield 1; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/yield](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/yield)

### `yield*` — 다른 이터러블에 위임

다른 생성기나 이터러블의 값을 그대로 이어서 낸다.

**예시.**

```js
function* all() { yield* ids(); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/yield*](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/yield*)

## Spread syntax

### `...obj` — 펼침 문법

이터러블을 인자나 배열 요소로 펼치거나, 객체 속성을 다른 객체에 복사한다.

**예시.**

```js
const copy = [...menus];
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax)

## Comma operator

### `,` — 쉼표 연산

여러 식을 차례로 평가하고 마지막 식의 값을 반환한다.

**예시.**

```js
let n = (1, 2); // 2
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Comma_operator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Comma_operator)

## 사이드바에만 있는 관련 문서

연산자 본문 묶음에는 없지만, 사이드바가 따로 두는 문서다.

### `null` — null 리터럴

값이 없음을 나타내는 원시 값이다. 연산자 목록의 Literals에 포함되는 값이다.

**예시.**

```js
const empty = null;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null)

### `import.meta.resolve()` — 모듈 지정자 해석

현재 모듈 URL을 기준으로 모듈 지정자를 URL로 해석한다.

**예시.**

```js
import.meta.resolve("./labels.js");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import.meta/resolve](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import.meta/resolve)

### `Operator precedence` — 연산자 우선순위

여러 연산자가 한 식에 있을 때 어느 쪽이 먼저 계산되는지 정한다.

**예시.**

```js
1 + 2 * 3; // 7
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence)
