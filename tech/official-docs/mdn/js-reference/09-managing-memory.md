# 메모리 관리

MDN JavaScript reference의 내장 객체 묶음이다. 객체 이름과, 그 객체 페이지가 나열한 속성·메서드를 적는다.

목록으로 돌아가기: [00-index.md](00-index.md)

## `WeakRef` — 약한 참조

객체를 약하게 가리킨다. 대상이 수거되면 undefined가 된다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakRef](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakRef)

이 객체 페이지가 나열한 멤버: 4

#### 생성자

### `WeakRef()` — 생성자

새 WeakRef 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakRef/WeakRef](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakRef/WeakRef)

#### 인스턴스 속성

### `WeakRef.prototype.constructor` — 인스턴스 속성 · 선택

인스턴스를 만든 생성자 함수다. MDN 표시: 선택.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `WeakRef.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#weakref.prototypesymbol.tostringtag](https://developer.mozilla.org#weakref.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `WeakRef.prototype.deref()` — 인스턴스 메서드

대상 객체를 반환한다. 이미 수거되었으면 undefined다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakRef/deref](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakRef/deref)

## `FinalizationRegistry` — 해제 콜백 등록

객체가 가비지 컬렉션된 뒤 정리 콜백을 받게 등록한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/FinalizationRegistry](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/FinalizationRegistry)

이 객체 페이지가 나열한 멤버: 5

#### 생성자

### `FinalizationRegistry()` — 생성자

새 FinalizationRegistry 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/FinalizationRegistry/FinalizationRegistry](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/FinalizationRegistry/FinalizationRegistry)

#### 인스턴스 속성

### `FinalizationRegistry.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `FinalizationRegistry.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#finalizationregistry.prototypesymbol.tostringtag](https://developer.mozilla.org#finalizationregistry.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `FinalizationRegistry.prototype.register()` — 인스턴스 메서드

객체가 가비지 컬렉션되면 정리 콜백을 받도록 등록한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/FinalizationRegistry/register](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/FinalizationRegistry/register)

### `FinalizationRegistry.prototype.unregister()` — 인스턴스 메서드

등록을 해제한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/FinalizationRegistry/unregister](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/FinalizationRegistry/unregister)
