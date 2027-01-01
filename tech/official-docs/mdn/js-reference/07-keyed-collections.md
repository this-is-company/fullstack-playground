# 키 모음

MDN JavaScript reference의 내장 객체 묶음이다. 객체 이름과, 그 객체 페이지가 나열한 속성·메서드를 적는다.

목록으로 돌아가기: [00-index.md](00-index.md)

## `Map` — 맵

키로 값을 찾는 모음이다. 키 타입에 제한이 적고 삽입 순서를 유지한다.

**예시.**

```js
const m = new Map([["a", 1]]);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)

이 객체 페이지가 나열한 멤버: 18

#### 생성자

### `Map()` — 생성자

새 Map 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/Map)

#### 정적 속성

### `Map[Symbol.species]` — 정적 속성

파생 Map을 만들 때 쓰는 생성자다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/Symbol.species](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/Symbol.species)

#### 정적 메서드

### `Map.groupBy()` — 정적 메서드

콜백이 반환한 값으로 이터러블 요소를 묶은 Map을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/groupBy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/groupBy)

#### 인스턴스 속성

### `Map.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Map.prototype.size` — 인스턴스 속성

Map에 들어 있는 키/값 쌍의 개수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/size](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/size)

### `Map.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#map.prototypesymbol.tostringtag](https://developer.mozilla.org#map.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Map.prototype.clear()` — 인스턴스 메서드

모든 키/값 쌍을 제거한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/clear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/clear)

### `Map.prototype.delete()` — 인스턴스 메서드

지정한 키의 항목을 제거한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/delete](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/delete)

### `Map.prototype.entries()` — 인스턴스 메서드

삽입 순서대로 [키, 값]을 내는 이터레이터를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/entries](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/entries)

### `Map.prototype.forEach()` — 인스턴스 메서드

삽입 순서대로 각 키/값 쌍에 콜백을 호출한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/forEach](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/forEach)

### `Map.prototype.get()` — 인스턴스 메서드

키에 해당하는 값을 반환한다. 없으면 undefined다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/get](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/get)

### `Map.prototype.getOrInsert()` — 인스턴스 메서드

키가 있으면 그 값을 반환하고, 없으면 기본값을 넣은 뒤 그 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/getOrInsert](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/getOrInsert)

### `Map.prototype.getOrInsertComputed()` — 인스턴스 메서드

키가 없으면 콜백으로 기본값을 계산해 넣은 뒤 그 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/getOrInsertComputed](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/getOrInsertComputed)

### `Map.prototype.has()` — 인스턴스 메서드

지정한 키가 있으면 true다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/has](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/has)

### `Map.prototype.keys()` — 인스턴스 메서드

삽입 순서대로 키를 내는 이터레이터를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/keys](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/keys)

### `Map.prototype.set()` — 인스턴스 메서드

키와 값을 넣거나, 이미 있으면 값을 바꾼다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/set)

### `Map.prototype.values()` — 인스턴스 메서드

삽입 순서대로 값을 내는 이터레이터를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/values](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/values)

### `Map.prototype[Symbol.iterator]()` — 인스턴스 메서드

기본 이터레이터를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/Symbol.iterator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/Symbol.iterator)

## `Set` — 집합

중복 없는 값의 모음이다.

**예시.**

```js
const s = new Set([1, 1, 2]);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)

이 객체 페이지가 나열한 멤버: 21

#### 생성자

### `Set()` — 생성자

새 Set 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/Set)

#### 정적 속성

### `Set[Symbol.species]` — 정적 속성

파생 Set을 만들 때 쓰는 생성자다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/Symbol.species](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/Symbol.species)

#### 인스턴스 속성

### `Set.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Set.prototype.size` — 인스턴스 속성

Set에 들어 있는 값의 개수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/size](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/size)

### `Set.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#set.prototypesymbol.tostringtag](https://developer.mozilla.org#set.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Set.prototype.add()` — 인스턴스 메서드

값이 아직 없으면 넣는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/add](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/add)

### `Set.prototype.clear()` — 인스턴스 메서드

모든 값을 제거한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/clear](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/clear)

### `Set.prototype.delete()` — 인스턴스 메서드

지정한 값이 있으면 제거한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/delete](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/delete)

### `Set.prototype.difference()` — 인스턴스 메서드

이 Set에는 있고 다른 Set에는 없는 값으로 새 Set을 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/difference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/difference)

### `Set.prototype.entries()` — 인스턴스 메서드

삽입 순서대로 [값, 값]을 내는 이터레이터를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/entries](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/entries)

### `Set.prototype.forEach()` — 인스턴스 메서드

삽입 순서대로 각 값에 콜백을 호출한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/forEach](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/forEach)

### `Set.prototype.has()` — 인스턴스 메서드

지정한 값이 있으면 true다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/has](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/has)

### `Set.prototype.intersection()` — 인스턴스 메서드

두 Set에 모두 있는 값으로 새 Set을 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/intersection](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/intersection)

### `Set.prototype.isDisjointFrom()` — 인스턴스 메서드

공통 값이 하나도 없으면 true다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/isDisjointFrom](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/isDisjointFrom)

### `Set.prototype.isSubsetOf()` — 인스턴스 메서드

이 Set의 모든 값이 다른 Set에 있으면 true다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/isSubsetOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/isSubsetOf)

### `Set.prototype.isSupersetOf()` — 인스턴스 메서드

다른 Set의 모든 값이 이 Set에 있으면 true다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/isSupersetOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/isSupersetOf)

### `Set.prototype.keys()` — 인스턴스 메서드

values()와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/keys](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/keys)

### `Set.prototype.symmetricDifference()` — 인스턴스 메서드

한쪽에만 있는 값으로 새 Set을 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/symmetricDifference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/symmetricDifference)

### `Set.prototype.union()` — 인스턴스 메서드

어느 한쪽에라도 있는 값으로 새 Set을 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/union](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/union)

### `Set.prototype.values()` — 인스턴스 메서드

삽입 순서대로 값을 내는 이터레이터를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/values](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/values)

### `Set.prototype[Symbol.iterator]()` — 인스턴스 메서드

기본 이터레이터를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/Symbol.iterator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/Symbol.iterator)

## `WeakMap` — 약한 맵

키를 약하게 붙잡는 맵이다. 키는 객체이거나 등록되지 않은 심벌이어야 하고, 전체를 순회할 수 없다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap)

이 객체 페이지가 나열한 멤버: 9

#### 생성자

### `WeakMap()` — 생성자

새 WeakMap 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/WeakMap](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/WeakMap)

#### 인스턴스 속성

### `WeakMap.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `WeakMap.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#weakmap.prototypesymbol.tostringtag](https://developer.mozilla.org#weakmap.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `WeakMap.prototype.delete()` — 인스턴스 메서드

지정한 키의 항목을 제거한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/delete](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/delete)

### `WeakMap.prototype.get()` — 인스턴스 메서드

키에 해당하는 값을 반환한다. 없으면 undefined다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/get](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/get)

### `WeakMap.prototype.getOrInsert()` — 인스턴스 메서드

키가 있으면 그 값을, 없으면 기본값을 넣은 뒤 그 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/getOrInsert](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/getOrInsert)

### `WeakMap.prototype.getOrInsertComputed()` — 인스턴스 메서드

키가 없으면 콜백으로 기본값을 계산해 넣은 뒤 그 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/getOrInsertComputed](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/getOrInsertComputed)

### `WeakMap.prototype.has()` — 인스턴스 메서드

지정한 키가 있으면 true다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/has](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/has)

### `WeakMap.prototype.set()` — 인스턴스 메서드

키와 값을 넣거나, 이미 있으면 값을 바꾼다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/set)

## `WeakSet` — 약한 집합

값을 약하게 붙잡는 집합이다. 전체를 순회할 수 없다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet)

이 객체 페이지가 나열한 멤버: 6

#### 생성자

### `WeakSet()` — 생성자

새 WeakSet 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet/WeakSet](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet/WeakSet)

#### 인스턴스 속성

### `WeakSet.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `WeakSet.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#weakset.prototypesymbol.tostringtag](https://developer.mozilla.org#weakset.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `WeakSet.prototype.add()` — 인스턴스 메서드

값이 아직 없으면 넣는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet/add](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet/add)

### `WeakSet.prototype.delete()` — 인스턴스 메서드

지정한 값이 있으면 제거한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet/delete](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet/delete)

### `WeakSet.prototype.has()` — 인스턴스 메서드

지정한 값이 있으면 true다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet/has](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet/has)
