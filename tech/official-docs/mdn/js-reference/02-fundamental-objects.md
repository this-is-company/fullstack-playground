# 기본 객체

MDN JavaScript reference의 내장 객체 묶음이다. 객체 이름과, 그 객체 페이지가 나열한 속성·메서드를 적는다.

목록으로 돌아가기: [00-index.md](00-index.md)

## `Object` — 객체

키와 값의 모음인 객체를 만들고 다루는 생성자다.

**예시.**

```js
const note = { label: "JS" };
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object)

이 객체 페이지가 나열한 멤버: 36

#### 생성자

### `Object()` — 생성자

입력을 객체로 바꾼다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/Object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/Object)

#### 정적 메서드

### `Object.assign()` — 정적 메서드

원본 객체들의 열거 가능한 자기 속성을 대상 객체에 복사한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/assign](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/assign)

### `Object.create()` — 정적 메서드

지정한 프로토타입과 속성으로 새 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/create](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/create)

### `Object.defineProperties()` — 정적 메서드

서술자로 적은 여러 속성을 객체에 추가한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperties](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperties)

### `Object.defineProperty()` — 정적 메서드

서술자로 적은 속성 하나를 객체에 추가한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty)

### `Object.entries()` — 정적 메서드

자기 소유의 열거 가능한 문자열 키와 값을 [키, 값] 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries)

### `Object.freeze()` — 정적 메서드

객체를 동결한다. 이후에는 속성을 지우거나 바꿀 수 없다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze)

### `Object.fromEntries()` — 정적 메서드

[키, 값] 쌍의 이터러블에서 새 객체를 만든다. Object.entries()의 반대다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries)

### `Object.getOwnPropertyDescriptor()` — 정적 메서드

객체에 직접 있는 속성 하나의 서술자를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptor)

### `Object.getOwnPropertyDescriptors()` — 정적 메서드

객체의 모든 자기 속성 서술자를 객체로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptors](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptors)

### `Object.getOwnPropertyNames()` — 정적 메서드

열거 여부와 상관없이 자기 소유 문자열 속성 이름을 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyNames](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyNames)

### `Object.getOwnPropertySymbols()` — 정적 메서드

객체에 직접 있는 심벌 속성을 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertySymbols](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertySymbols)

### `Object.getPrototypeOf()` — 정적 메서드

객체의 프로토타입을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getPrototypeOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getPrototypeOf)

### `Object.groupBy()` — 정적 메서드

콜백이 반환한 문자열에 따라 이터러블 요소를 묶은 객체를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/groupBy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/groupBy)

### `Object.hasOwn()` — 정적 메서드

속성이 객체 자신의 것이면 true다. 상속되었거나 없으면 false다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn)

### `Object.is()` — 정적 메서드

두 값이 같은 값인지 비교한다. NaN끼리도 같다고 본다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/is](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/is)

### `Object.isExtensible()` — 정적 메서드

객체에 속성을 더 추가할 수 있는지 판별한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/isExtensible](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/isExtensible)

### `Object.isFrozen()` — 정적 메서드

객체가 동결되었는지 판별한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/isFrozen](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/isFrozen)

### `Object.isSealed()` — 정적 메서드

객체가 밀봉되었는지 판별한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/isSealed](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/isSealed)

### `Object.keys()` — 정적 메서드

자기 소유의 열거 가능한 문자열 속성 이름을 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys)

### `Object.preventExtensions()` — 정적 메서드

객체에 새 속성을 추가하지 못하게 한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/preventExtensions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/preventExtensions)

### `Object.seal()` — 정적 메서드

속성 삭제를 막고, 기존 속성의 설정만 남긴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/seal](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/seal)

### `Object.setPrototypeOf()` — 정적 메서드

객체의 프로토타입을 바꾼다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/setPrototypeOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/setPrototypeOf)

### `Object.values()` — 정적 메서드

자기 소유의 열거 가능한 문자열 속성 값을 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/values](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/values)

#### 인스턴스 속성

### `Object.prototype.__proto__` — 인스턴스 속성 · 폐기

객체를 만들 때 프로토타입으로 쓰인 객체를 가리킨다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/proto](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/proto)

### `Object.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

#### 인스턴스 메서드

### `Object.prototype.__defineGetter__()` — 인스턴스 메서드 · 폐기

속성을 읽을 때 실행할 함수를 연결한다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/__defineGetter__](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/__defineGetter__)

### `Object.prototype.__defineSetter__()` — 인스턴스 메서드 · 폐기

속성을 쓸 때 실행할 함수를 연결한다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/__defineSetter__](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/__defineSetter__)

### `Object.prototype.__lookupGetter__()` — 인스턴스 메서드 · 폐기

속성에 연결된 getter 함수를 반환한다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/__lookupGetter__](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/__lookupGetter__)

### `Object.prototype.__lookupSetter__()` — 인스턴스 메서드 · 폐기

속성에 연결된 setter 함수를 반환한다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/__lookupSetter__](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/__lookupSetter__)

### `Object.prototype.hasOwnProperty()` — 인스턴스 메서드

속성이 상속이 아니라 객체 자신에 있는지 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwnProperty](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwnProperty)

### `Object.prototype.isPrototypeOf()` — 인스턴스 메서드

이 객체가 다른 객체의 프로토타입 사슬에 있는지 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/isPrototypeOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/isPrototypeOf)

### `Object.prototype.propertyIsEnumerable()` — 인스턴스 메서드

속성이 자기 소유이면서 열거 가능한지 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/propertyIsEnumerable](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/propertyIsEnumerable)

### `Object.prototype.toLocaleString()` — 인스턴스 메서드

toString()을 호출한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/toLocaleString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/toLocaleString)

### `Object.prototype.toString()` — 인스턴스 메서드

객체를 나타내는 문자열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/toString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/toString)

### `Object.prototype.valueOf()` — 인스턴스 메서드

객체의 원시 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/valueOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/valueOf)

## `Function` — 함수

호출할 수 있는 함수 객체의 생성자다.

**예시.**

```js
function hi() { return 1; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function)

이 객체 페이지가 나열한 멤버: 13

#### 생성자

### `Function()` — 생성자

새 Function 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/Function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/Function)

#### 인스턴스 속성

### `Function.prototype.arguments` — 인스턴스 속성 · 폐기, 비표준

이 함수에 전달된 인자를 나타낸다. 폐기되었고 비표준이다. MDN 표시: 폐기, 비표준.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/arguments](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/arguments)

### `Function.prototype.caller` — 인스턴스 속성 · 폐기, 비표준

이 함수를 호출한 함수를 나타낸다. 폐기되었고 비표준이다. MDN 표시: 폐기, 비표준.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/caller](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/caller)

### `Function.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `displayName` — 인스턴스 속성 · 비표준, 선택

함수의 표시 이름이다. 비표준이고 선택 사항이다. MDN 표시: 비표준, 선택.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/displayName](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/displayName)

### `length` — 인스턴스 속성

함수가 기대하는 인자 개수를 나타낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/length](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/length)

### `name` — 인스턴스 속성

함수의 이름이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/name](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/name)

### `prototype` — 인스턴스 속성

함수를 new로 생성자로 쓸 때 새 객체의 프로토타입이 된다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/prototype](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/prototype)

#### 인스턴스 메서드

### `Function.prototype.apply()` — 인스턴스 메서드

지정한 this와 배열(또는 유사 배열) 인자로 함수를 호출한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/apply](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/apply)

### `Function.prototype.bind()` — 인스턴스 메서드

this가 고정된 새 함수를 만든다. 앞쪽 인자도 미리 넣을 수 있다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/bind](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/bind)

### `Function.prototype.call()` — 인스턴스 메서드

지정한 this와 인자로 함수를 호출한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/call](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/call)

### `Function.prototype.toString()` — 인스턴스 메서드

함수의 소스 코드를 나타내는 문자열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/toString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/toString)

### `Function.prototype[Symbol.hasInstance]()` — 인스턴스 메서드

instanceof가 인스턴스 여부를 판단할 때 쓰는 기본 절차다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/Symbol.hasInstance](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/Symbol.hasInstance)

## `Boolean` — 불리언

true와 false를 감싸는 객체다. 함수로 호출하면 원시 불리언을 반환한다.

**예시.**

```js
Boolean(1);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean)

이 객체 페이지가 나열한 멤버: 4

#### 생성자

### `Boolean()` — 생성자

이 타입의 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean/Boolean](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean/Boolean)

#### 인스턴스 속성

### `Boolean.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

#### 인스턴스 메서드

### `Boolean.prototype.toString()` — 인스턴스 메서드

값에 따라 "true" 또는 "false"를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean/toString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean/toString)

### `Boolean.prototype.valueOf()` — 인스턴스 메서드

Boolean 객체의 원시 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean/valueOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean/valueOf)

## `Symbol` — 심벌

고유한 원시 심벌 값을 만든다. 속성 키로 쓸 수 있다.

**예시.**

```js
const id = Symbol("id");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol)

이 객체 페이지가 나열한 멤버: 24

#### 생성자

### `Symbol()` — 생성자

Symbol 원시 값을 반환한다. new와 함께 호출하면 오류가 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/Symbol](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/Symbol)

#### 정적 속성

### `Symbol.asyncDispose` — 정적 속성

범위에서 벗어날 때 비동기로 자원을 해제하는 메서드다. await using이 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/asyncDispose](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/asyncDispose)

### `Symbol.asyncIterator` — 정적 속성

기본 비동기 이터레이터를 반환하는 메서드다. for await...of가 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/asyncIterator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/asyncIterator)

### `Symbol.dispose` — 정적 속성

범위에서 벗어날 때 자원을 해제하는 메서드다. using이 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/dispose](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/dispose)

### `Symbol.hasInstance` — 정적 속성

생성자가 어떤 객체를 자기 인스턴스로 볼지 정하는 메서드다. instanceof가 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/hasInstance](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/hasInstance)

### `Symbol.isConcatSpreadable` — 정적 속성

concat()이 객체를 배열 요소로 펼칠지 나타내는 값이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/isConcatSpreadable](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/isConcatSpreadable)

### `Symbol.iterator` — 정적 속성

기본 이터레이터를 반환하는 메서드다. for...of가 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/iterator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/iterator)

### `Symbol.match` — 정적 속성

문자열과 맞추는 메서드다. String.prototype.match()가 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/match](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/match)

### `Symbol.matchAll` — 정적 속성

모든 일치를 내는 이터레이터를 반환하는 메서드다. matchAll()이 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/matchAll](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/matchAll)

### `Symbol.replace` — 정적 속성

일치한 부분을 바꾸는 메서드다. replace()가 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/replace](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/replace)

### `Symbol.search` — 정적 속성

일치 인덱스를 반환하는 메서드다. search()가 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/search](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/search)

### `Symbol.species` — 정적 속성

파생 객체를 만들 때 쓰는 생성자다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/species](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/species)

### `Symbol.split` — 정적 속성

일치 위치에서 문자열을 나누는 메서드다. split()이 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/split](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/split)

### `Symbol.toPrimitive` — 정적 속성

객체를 원시 값으로 바꾸는 메서드다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toPrimitive](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toPrimitive)

### `Symbol.toStringTag` — 정적 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toStringTag](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toStringTag)

### `Symbol.unscopables` — 정적 속성

with 문에서 가리지 않을 속성 이름을 담는 객체다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/unscopables](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/unscopables)

#### 정적 메서드

### `Symbol.for()` — 정적 메서드

전역 심벌 레지스트리에서 키로 찾고, 없으면 만들어 등록한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/for](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/for)

### `Symbol.keyFor()` — 정적 메서드

전역 레지스트리에 등록된 심벌의 키를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/keyFor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/keyFor)

#### 인스턴스 속성

### `Symbol.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Symbol.prototype.description` — 인스턴스 속성

심벌의 설명을 담은 읽기 전용 문자열이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/description](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/description)

### `Symbol.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#symbol.prototypesymbol.tostringtag](https://developer.mozilla.org#symbol.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Symbol.prototype.toString()` — 인스턴스 메서드

심벌의 설명을 담은 문자열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toString)

### `Symbol.prototype.valueOf()` — 인스턴스 메서드

심벌 자신을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/valueOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/valueOf)

### `Symbol.prototype[Symbol.toPrimitive]()` — 인스턴스 메서드

객체를 원시 값으로 바꾼다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/Symbol.toPrimitive](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/Symbol.toPrimitive)
