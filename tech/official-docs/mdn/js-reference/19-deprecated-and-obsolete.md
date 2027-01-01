# 폐기 및 폐기 완료 기능

MDN [Deprecated and obsolete features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)가 나열한 항목이다. 객체 페이지에도 폐기 표시가 있는 멤버는 해당 객체 파일에도 있다.

목록으로 돌아가기: [00-index.md](00-index.md)

이 파일의 항목 수: 81

## 폐기: HTML 주석

### `<!--` — HTML 시작 주석

스크립트로 해석될 때 줄 주석처럼 동작한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `-->` — HTML 끝 주석

줄의 시작에서만 줄 주석처럼 동작한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

## 폐기: RegExp

### `$1–$9` — 괄호 일치

괄호로 잡은 부분 문자열이다. 치환 문자열에서의 사용은 이 폐기와 별개다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/n](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/n)

### `input, $_` — 마지막 입력

정규 표현식이 맞춰 본 문자열이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/input](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/input)

### `lastMatch, $&` — 마지막 일치

마지막으로 일치한 부분 문자열이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/lastMatch](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/lastMatch)

### `lastParen, $+` — 마지막 괄호 일치

마지막으로 괄호가 잡은 부분 문자열이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/lastParen](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/lastParen)

### `leftContext, $`` — 왼쪽 문맥

가장 최근 일치 앞쪽 부분 문자열이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/leftContext](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/leftContext)

### `rightContext, $'` — 오른쪽 문맥

가장 최근 일치 뒤쪽 부분 문자열이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/rightContext](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/rightContext)

### `RegExp.prototype.compile()` — 다시 컴파일

새 RegExp 인스턴스를 만드는 쪽으로 바꾸라고 MDN이 적는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/compile](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/compile)

### `Lookahead assertions can have quantifiers` — 수량자 붙은 전방 탐색

유니코드를 모르는 모드에서만 허용되고, 유니코드 모드에서는 구문 오류다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `Backreferences that do not refer to an existing capturing group` — 없는 그룹의 역참조

존재하지 않는 캡처 그룹을 가리키는 역참조는 옛 8진 이스케이프가 된다. 유니코드 모드에서는 구문 오류다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `character ranges where one boundary is a character class` — 문자 클래스 범위

범위의 한쪽이 문자 클래스이면 -가 리터럴 문자가 된다. 유니코드 모드에서는 구문 오류다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `identity escape` — 항등 이스케이프

모르는 이스케이프가 그다음 문자 자체가 된다. 유니코드 모드에서는 구문 오류다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `\cX where X is a number or _` — 제어 문자 이스케이프

문자 클래스 안의 \cX에서 X가 숫자나 _이면 글자와 같은 방식으로 해석된다. 유니코드 모드에서는 구문 오류다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `\k without named capturing groups` — 이름 없는 \k

이름 있는 캡처 그룹이 없는 정규 표현식의 \k는 항등 이스케이프가 된다. 유니코드 모드에서는 구문 오류다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `literal ], {, }` — 이스케이프 없는 괄호

문자 클래스나 수량자로 해석되지 않으면 ], {, }를 이스케이프 없이 쓸 수 있다. 유니코드 모드에서는 구문 오류다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

## 폐기: Function

### `Function.prototype.caller` — 호출한 함수

함수의 caller 속성은 폐기되었고 strict mode에서는 쓸 수 없다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/caller](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/caller)

### `arguments.callee` — 현재 함수

arguments.callee는 폐기되었고 strict mode에서는 쓸 수 없다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments/callee](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments/callee)

### `arguments as a property of a function` — 함수의 arguments 속성

함수 속성으로 arguments에 접근하는 대신, 함수 안의 arguments 객체를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/arguments](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/arguments)

## 폐기: Object

### `Object.prototype.__proto__` — 프로토타입 접근자

Object.getPrototypeOf와 Object.setPrototypeOf를 쓴다. 객체 리터럴의 __proto__ 키는 여기에 해당하지 않는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/proto](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/proto)

### `Object.prototype.__defineGetter__` — getter 정의

Object.defineProperty를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/__defineGetter__](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/__defineGetter__)

### `Object.prototype.__defineSetter__` — setter 정의

Object.defineProperty를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/__defineSetter__](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/__defineSetter__)

### `Object.prototype.__lookupGetter__` — getter 조회

Object.getOwnPropertyDescriptor를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/__lookupGetter__](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/__lookupGetter__)

### `Object.prototype.__lookupSetter__` — setter 조회

Object.getOwnPropertyDescriptor를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/__lookupSetter__](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/__lookupSetter__)

## 폐기: String

### `String HTML wrapper methods` — HTML 래퍼 메서드

fontsize, big처럼 문자열을 HTML로 감싸는 메서드다. String 페이지는 anchor, big, blink, bold, fixed, fontcolor, fontsize, italics, link, small, strike, sub, sup를 폐기 표시와 함께 나열한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String)

### `String.prototype.substr` — 부분 문자열

Annex B에 정의된 선택 기능이다. MDN은 곧 제거되지는 않을 수 있다고 적는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/substr](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/substr)

### `String.prototype.trimLeft` — 왼쪽 공백 제거

trimStart로 바꾼다. String 객체 페이지의 현재 메서드 목록에는 없다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `String.prototype.trimRight` — 오른쪽 공백 제거

trimEnd로 바꾼다. String 객체 페이지의 현재 메서드 목록에는 없다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

## 폐기: Date

### `getYear()` — 짧은 연도 읽기

2000년 문제가 있고 getFullYear가 대신한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getYear)

### `setYear()` — 짧은 연도 쓰기

setFullYear가 대신한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setYear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setYear)

### `toGMTString()` — GMT 문자열

toUTCString()을 쓴다. Date 객체 페이지의 현재 메서드 목록에는 없다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

## 폐기: 이스케이프 시퀀스

### `octal escape sequences` — 8진 이스케이프

문자열과 정규 표현식 리터럴에서 \ 뒤에 8진 숫자가 오는 형식은 폐기되었다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `escape()` — 이스케이프 함수

encodeURI() 또는 encodeURIComponent()를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/escape](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/escape)

### `unescape()` — 언이스케이프 함수

decodeURI() 또는 decodeURIComponent()를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/unescape](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/unescape)

## 폐기: 문

### `with` — with 문

폐기되었고 strict mode에서는 쓸 수 없다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/with](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/with)

### `initializer in for...in var declaration` — for-in 초기화

for...in 머리의 var 선언에 초기값을 두는 문법은 폐기되었고 strict mode에서는 구문 오류다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `var with the same name as a catch binding` — catch와 같은 이름의 var

catch 블록이 catch 바인딩과 같은 이름의 var를 둘 수 있는 확장 문법이다. 동작이 헷갈리므로 피한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

## 폐기 완료: RegExp

### `RegExp.global` — 생성자의 global

이제 생성자가 아니라 인스턴스의 속성이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `RegExp.ignoreCase` — 생성자의 ignoreCase

이제 인스턴스의 속성이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `RegExp.lastIndex` — 생성자의 lastIndex

이제 인스턴스의 속성이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `RegExp.multiline, RegExp.$*` — 생성자의 multiline

이제 인스턴스의 속성이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `RegExp.source` — 생성자의 source

이제 인스턴스의 속성이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `RegExp.prototype.valueOf()` — 전용 valueOf

RegExp 전용 valueOf는 더 이상 없고 Object.prototype.valueOf()를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

## 폐기 완료: Function

### `arity` — 인자 개수

함수의 arity 속성은 제거되었고 length를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

## 폐기 완료: Object

### `__count__` — 열거 속성 수

Object.keys()를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `__parent__` — 부모 문맥

객체의 문맥을 가리키던 속성이다. 직접 대체는 없다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `__iterator__` — 옛 이터레이터

Symbol.iterator와 새 반복 규약을 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `__noSuchMethod__` — 없는 메서드 처리

Proxy를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `Object.prototype.eval()` — 객체 문맥 eval

지정 객체 문맥에서 문자열을 실행하던 메서드다. 직접 대체는 없다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `Object.observe()` — 객체 관찰

Proxy를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `Object.unobserve()` — 관찰 해제

Proxy를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `Object.getNotifier()` — 변경 알림

Object.observe()와 함께 쓰이던 기능이다. 직접 대체는 없다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `Object.prototype.watch()` — 속성 감시

Proxy를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `Object.prototype.unwatch()` — 감시 해제

Proxy를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

## 폐기 완료: String

### `String generic methods` — 제네릭 String 메서드

String.slice(myStr, 0, 12)처럼 생성자에 붙이던 비표준 메서드다. String.prototype 메서드와 Function.call을 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `String.prototype.quote` — 따옴표 감싸기

Firefox 37에서 제거되었다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `flags parameter of search, match, replace` — flags 인자

String.prototype.search, match, replace의 비표준 flags 인자는 제거되었다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

## 폐기 완료: WeakMap

### `WeakMap.prototype.clear()` — WeakMap 비우기

Firefox 20에서 추가되고 46에서 제거되었다. WeakMap의 모든 키를 순회할 수 없다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

## 폐기 완료: Date

### `Date.prototype.toLocaleFormat()` — strftime 서식

toLocaleString() 또는 Intl.DateTimeFormat을 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

## 폐기 완료: Array

### `Array generic methods` — 제네릭 Array 메서드

Array.slice(myArr, 0, 12)처럼 생성자에 붙이던 비표준 메서드다. Array.prototype 메서드와 Function.call을 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `Array.observe()` — 배열 관찰

Proxy를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `Array.unobserve()` — 배열 관찰 해제

Proxy를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

## 폐기 완료: Number

### `Number.toInteger()` — 정수 변환

Math.floor, Math.round 등을 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

## 폐기 완료: Proxy

### `Proxy.create` — 옛 Proxy 생성

Proxy() 생성자를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `Proxy.createFunction` — 옛 함수 Proxy

Proxy() 생성자를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `hasOwn trap` — hasOwn 트랩

제거된 트랩이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `getEnumerablePropertyKeys trap` — 열거 키 트랩

제거된 트랩이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `getOwnPropertyNames trap` — 이름 트랩

제거된 트랩이다. 현재 트랩 이름은 ownKeys다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `keys trap` — keys 트랩

제거된 트랩이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

## 폐기 완료: ParallelArray

### `ParallelArray` — 병렬 배열

제거된 기능이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

## 폐기 완료: 문

### `for each...in` — 값 반복

for...of를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `let blocks and let expressions` — let 블록과 let 식

제거된 문법이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `expression closures` — 식 클로저

function () 1처럼 본문을 식으로 쓰던 문법이다. 일반 함수나 화살표 함수를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

## 폐기 완료: 소스 텍스트

### `toSource()` — 소스 복원

배열, 숫자, 문자열 등의 toSource()는 제거되었다. toString()을 쓰거나 직접 직렬화한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `uneval()` — uneval 함수

제거된 전역 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

## 폐기 완료: 옛 생성기와 이터레이터

### `legacy generator functions` — 옛 생성기 함수

본문에 yield가 있으면 function이 생성기가 되던 문법은 이제 구문 오류다. function*를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `array comprehensions` — 배열 컴프리헨션

[for (x of iterable) x] 형식은 제거되었다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `generator comprehensions` — 생성기 컴프리헨션

(for (x of iterable) x) 형식은 제거되었다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `legacy iterator protocol` — 옛 이터레이터 규약

next()가 값을 직접 반환하고 끝에서 StopIteration을 던지던 규약이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

### `StopIteration` — 반복 종료 객체

옛 이터레이터 규약의 종료 신호였다. 제거되었다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

## 폐기 완료: sharp 변수

### `sharp variables` — sharp 변수

순환 구조를 만들 때는 임시 변수를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)
