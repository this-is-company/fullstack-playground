# 리플렉션

MDN JavaScript reference의 내장 객체 묶음이다. 객체 이름과, 그 객체 페이지가 나열한 속성·메서드를 적는다.

목록으로 돌아가기: [00-index.md](00-index.md)

## `AbstractModuleSource` — 모듈 소스 추상

모듈 소스 객체의 추상 상위다. 직접 생성하지 않는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AbstractModuleSource](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AbstractModuleSource)

이 객체 페이지가 나열한 멤버: 2

#### 인스턴스 속성

### `AbstractModuleSource.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `AbstractModuleSource.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#abstractmodulesource.prototypesymbol.tostringtag](https://developer.mozilla.org#abstractmodulesource.prototypesymbol.tostringtag)

## `Reflect` — 리플렉트

객체 연산을 함수로 제공하는 이름공간이다.

**예시.**

```js
Reflect.has({}, "a");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect)

이 객체 페이지가 나열한 멤버: 14

#### 정적 속성

### `Reflect[Symbol.toStringTag]` — 정적 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#reflectsymbol.tostringtag](https://developer.mozilla.org#reflectsymbol.tostringtag)

#### 정적 메서드

### `Reflect.apply()` — 정적 메서드

대상 함수를 지정한 인자 목록으로 호출한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/apply](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/apply)

### `Reflect.construct()` — 정적 메서드

new 연산을 함수로 부른 것과 같다. 다른 프로토타입도 지정할 수 있다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/construct](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/construct)

### `Reflect.defineProperty()` — 정적 메서드

Object.defineProperty()와 비슷하며, 성공 여부를 불리언으로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/defineProperty](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/defineProperty)

### `Reflect.deleteProperty()` — 정적 메서드

delete 연산을 함수로 부른 것과 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/deleteProperty](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/deleteProperty)

### `Reflect.get()` — 정적 메서드

속성의 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/get](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/get)

### `Reflect.getOwnPropertyDescriptor()` — 정적 메서드

자기 속성의 서술자를 반환한다. 없으면 undefined다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/getOwnPropertyDescriptor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/getOwnPropertyDescriptor)

### `Reflect.getPrototypeOf()` — 정적 메서드

Object.getPrototypeOf()와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/getPrototypeOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/getPrototypeOf)

### `Reflect.has()` — 정적 메서드

대상이 그 속성을 가졌는지 반환한다. in 연산을 함수로 부른 것과 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/has](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/has)

### `Reflect.isExtensible()` — 정적 메서드

대상에 속성을 더할 수 있는지 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/isExtensible](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/isExtensible)

### `Reflect.ownKeys()` — 정적 메서드

대상의 자기 속성 키를 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/ownKeys](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/ownKeys)

### `Reflect.preventExtensions()` — 정적 메서드

속성 추가를 막고, 성공 여부를 불리언으로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/preventExtensions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/preventExtensions)

### `Reflect.set()` — 정적 메서드

속성에 값을 넣고, 성공 여부를 불리언으로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/set)

### `Reflect.setPrototypeOf()` — 정적 메서드

프로토타입을 바꾸고, 성공 여부를 불리언으로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/setPrototypeOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/setPrototypeOf)

## `Proxy` — 프록시

다른 객체의 기본 연산을 가로채는 대리 객체다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy)

이 객체 페이지가 나열한 멤버: 2

#### 생성자

### `Proxy()` — 생성자

새 Proxy 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy)

#### 정적 메서드

### `Proxy.revocable()` — 정적 메서드

나중에 취소할 수 있는 Proxy를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/revocable](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/revocable)

## Proxy 핸들러 트랩

Proxy 객체 페이지는 생성자와 `Proxy.revocable()`만 나열한다. 트랩 목록은 [Proxy()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy) 페이지의 Handler functions에 있다.

### `handler.apply()` — 핸들러 트랩

함수 호출을 가로챈다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/apply](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/apply)

### `handler.construct()` — 핸들러 트랩

new 연산을 가로챈다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/construct](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/construct)

### `handler.defineProperty()` — 핸들러 트랩

Object.defineProperty 호출을 가로챈다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/defineProperty](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/defineProperty)

### `handler.deleteProperty()` — 핸들러 트랩

delete 연산을 가로챈다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/deleteProperty](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/deleteProperty)

### `handler.get()` — 핸들러 트랩

속성 값 읽기를 가로챈다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/get](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/get)

### `handler.getOwnPropertyDescriptor()` — 핸들러 트랩

Object.getOwnPropertyDescriptor 호출을 가로챈다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/getOwnPropertyDescriptor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/getOwnPropertyDescriptor)

### `handler.getPrototypeOf()` — 핸들러 트랩

Object.getPrototypeOf 호출을 가로챈다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/getPrototypeOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/getPrototypeOf)

### `handler.has()` — 핸들러 트랩

in 연산을 가로챈다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/has](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/has)

### `handler.isExtensible()` — 핸들러 트랩

Object.isExtensible 호출을 가로챈다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/isExtensible](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/isExtensible)

### `handler.ownKeys()` — 핸들러 트랩

Object.getOwnPropertyNames와 Object.getOwnPropertySymbols 호출을 가로챈다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/ownKeys](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/ownKeys)

### `handler.preventExtensions()` — 핸들러 트랩

Object.preventExtensions 호출을 가로챈다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/preventExtensions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/preventExtensions)

### `handler.set()` — 핸들러 트랩

속성 값 쓰기를 가로챈다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/set)

### `handler.setPrototypeOf()` — 핸들러 트랩

Object.setPrototypeOf 호출을 가로챈다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/setPrototypeOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/setPrototypeOf)
