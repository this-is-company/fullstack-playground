# 인덱스 모음

MDN JavaScript reference의 내장 객체 묶음이다. 객체 이름과, 그 객체 페이지가 나열한 속성·메서드를 적는다.

목록으로 돌아가기: [00-index.md](00-index.md)

## `Array` — 배열

순서가 있는 값의 목록을 다룬다.

**예시.**

```js
const a = [1, 2];
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)

이 객체 페이지가 나열한 멤버: 48

#### 생성자

### `Array()` — 생성자

새 Array 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/Array)

#### 정적 속성

### `Array[Symbol.species]` — 정적 속성

파생 배열을 만들 때 쓰는 생성자다. 기본값은 Array다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/Symbol.species](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/Symbol.species)

#### 정적 메서드

### `Array.from()` — 정적 메서드

이터러블이나 유사 배열에서 새 배열을 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/from](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/from)

### `Array.fromAsync()` — 정적 메서드

비동기 이터러블, 이터러블, 유사 배열에서 새 배열을 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fromAsync](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fromAsync)

### `Array.isArray()` — 정적 메서드

인자가 배열이면 true, 아니면 false를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray)

### `Array.of()` — 정적 메서드

인자의 개수나 타입과 상관없이, 받은 인자들로 새 배열을 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/of](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/of)

#### 인스턴스 속성

### `Array.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다. Array 인스턴스의 초기값은 Array다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Array.prototype[Symbol.unscopables]` — 인스턴스 속성

ES2015 이전에 없던 속성 이름을 담아, with 문에서 그 이름이 가려지지 않게 한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/Symbol.unscopables](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/Symbol.unscopables)

### `length` — 인스턴스 속성

배열에 들어 있는 요소 개수를 나타낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length)

#### 인스턴스 메서드

### `Array.prototype.at()` — 인스턴스 메서드

지정한 인덱스의 요소를 반환한다. 음수는 끝에서부터 센다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/at](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/at)

### `Array.prototype.concat()` — 인스턴스 메서드

호출한 배열에 다른 배열이나 값을 이어 붙인 새 배열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/concat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/concat)

### `Array.prototype.copyWithin()` — 인스턴스 메서드

배열 안의 요소 구간을 같은 배열의 다른 위치로 복사한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/copyWithin](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/copyWithin)

### `Array.prototype.entries()` — 인스턴스 메서드

각 인덱스의 키/값 쌍을 담은 배열 이터레이터를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/entries](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/entries)

### `Array.prototype.every()` — 인스턴스 메서드

모든 요소가 검사 함수를 통과하면 true, 하나라도 실패하면 false다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every)

### `Array.prototype.fill()` — 인스턴스 메서드

시작 인덱스부터 끝 인덱스 전까지를 같은 값으로 채운다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill)

### `Array.prototype.filter()` — 인스턴스 메서드

검사 함수가 true를 반환한 요소만 모은 새 배열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)

### `Array.prototype.find()` — 인스턴스 메서드

검사 함수를 통과한 첫 요소의 값을 반환한다. 없으면 undefined다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find)

### `Array.prototype.findIndex()` — 인스턴스 메서드

검사 함수를 통과한 첫 요소의 인덱스를 반환한다. 없으면 -1이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/findIndex](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/findIndex)

### `Array.prototype.findLast()` — 인스턴스 메서드

검사 함수를 통과한 마지막 요소의 값을 반환한다. 없으면 undefined다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/findLast](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/findLast)

### `Array.prototype.findLastIndex()` — 인스턴스 메서드

검사 함수를 통과한 마지막 요소의 인덱스를 반환한다. 없으면 -1이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/findLastIndex](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/findLastIndex)

### `Array.prototype.flat()` — 인스턴스 메서드

중첩 배열을 지정한 깊이까지 펼친 새 배열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flat)

### `Array.prototype.flatMap()` — 인스턴스 메서드

각 요소에 콜백을 적용한 뒤 결과를 한 단계 펼친 새 배열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flatMap](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flatMap)

### `Array.prototype.forEach()` — 인스턴스 메서드

배열의 각 요소마다 함수를 호출한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach)

### `Array.prototype.includes()` — 인스턴스 메서드

배열이 어떤 값을 포함하는지 true 또는 false로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes)

### `Array.prototype.indexOf()` — 인스턴스 메서드

주어진 요소가 처음 나타나는 인덱스를 반환한다. 없으면 -1이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/indexOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/indexOf)

### `Array.prototype.join()` — 인스턴스 메서드

모든 요소를 쉼표나 지정한 구분자로 이어 붙인 문자열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/join](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/join)

### `Array.prototype.keys()` — 인스턴스 메서드

각 인덱스를 담은 배열 이터레이터를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/keys](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/keys)

### `Array.prototype.lastIndexOf()` — 인스턴스 메서드

주어진 요소가 마지막으로 나타나는 인덱스를 반환한다. 없으면 -1이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/lastIndexOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/lastIndexOf)

### `Array.prototype.map()` — 인스턴스 메서드

각 요소에 함수를 적용한 결과로 새 배열을 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map)

### `Array.prototype.pop()` — 인스턴스 메서드

마지막 요소를 제거하고 그 요소를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/pop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/pop)

### `Array.prototype.push()` — 인스턴스 메서드

끝에 요소를 하나 이상 추가하고, 바뀐 길이를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push)

### `Array.prototype.reduce()` — 인스턴스 메서드

왼쪽에서 오른쪽으로 누적 함수를 적용해 하나의 값으로 줄인다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce)

### `Array.prototype.reduceRight()` — 인스턴스 메서드

오른쪽에서 왼쪽으로 누적 함수를 적용해 하나의 값으로 줄인다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduceRight](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduceRight)

### `Array.prototype.reverse()` — 인스턴스 메서드

요소 순서를 제자리에서 뒤집는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reverse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reverse)

### `Array.prototype.shift()` — 인스턴스 메서드

첫 요소를 제거하고 그 요소를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/shift](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/shift)

### `Array.prototype.slice()` — 인스턴스 메서드

배열의 한 구간을 잘라 새 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice)

### `Array.prototype.some()` — 인스턴스 메서드

검사 함수를 통과하는 요소가 하나라도 있으면 true다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/some](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/some)

### `Array.prototype.sort()` — 인스턴스 메서드

요소를 제자리에서 정렬하고 그 배열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)

### `Array.prototype.splice()` — 인스턴스 메서드

지정한 위치에서 요소를 지우거나 넣는다. 원본이 바뀐다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice)

### `Array.prototype.toLocaleString()` — 인스턴스 메서드

배열과 요소를 로캘에 맞는 문자열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toLocaleString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toLocaleString)

### `Array.prototype.toReversed()` — 인스턴스 메서드

원본을 바꾸지 않고, 순서를 뒤집은 새 배열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toReversed](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toReversed)

### `Array.prototype.toSorted()` — 인스턴스 메서드

원본을 바꾸지 않고, 정렬한 새 배열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted)

### `Array.prototype.toSpliced()` — 인스턴스 메서드

원본을 바꾸지 않고, 일부를 지우거나 바꾼 새 배열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSpliced](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSpliced)

### `Array.prototype.toString()` — 인스턴스 메서드

배열과 요소를 나타내는 문자열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toString)

### `Array.prototype.unshift()` — 인스턴스 메서드

앞에 요소를 하나 이상 추가하고, 바뀐 길이를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/unshift](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/unshift)

### `Array.prototype.values()` — 인스턴스 메서드

각 인덱스의 값을 담은 배열 이터레이터를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/values](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/values)

### `Array.prototype.with()` — 인스턴스 메서드

원본을 바꾸지 않고, 지정 인덱스의 요소만 바꾼 새 배열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/with](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/with)

### `Array.prototype[Symbol.iterator]()` — 인스턴스 메서드

기본값으로는 values()와 같은 이터레이터를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/Symbol.iterator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/Symbol.iterator)

## `TypedArray` — 형식화 배열

이진 버퍼를 정해진 요소 타입으로 보는 뷰의 공통 상위 개념이다. 전역 이름 TypedArray는 없다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray)

이 객체 페이지가 나열한 멤버: 49

#### 생성자

### `typedArray` — 생성자

다른 형식화 배열을 복사해 새 형식화 배열을 만든다.

MDN: [https://developer.mozilla.org#typedarray](https://developer.mozilla.org#typedarray)

### `object` — 생성자

형식화 배열이 아닌 객체에서 TypedArray.from()과 같은 방식으로 만든다.

MDN: [https://developer.mozilla.org#object](https://developer.mozilla.org#object)

### `length` — 생성자 · 선택

숫자를 길이로 보고, 0으로 채운 새 형식화 배열을 만든다. MDN 표시: 선택.

MDN: [https://developer.mozilla.org#length](https://developer.mozilla.org#length)

### `buffer, byteOffset Optional, length` — 생성자 · 선택

ArrayBuffer나 SharedArrayBuffer의 일부 구간을 보는 뷰를 만든다. MDN 표시: 선택.

MDN: [https://developer.mozilla.org#buffer](https://developer.mozilla.org#buffer)

### `TypeError` — 생성자

bigint 여부가 맞지 않거나, 버퍼가 분리된 경우 등에 던져진다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypeError](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypeError)

### `RangeError` — 생성자

길이, 오프셋, 범위가 요소 크기나 버퍼 경계와 맞지 않을 때 던져진다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RangeError](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RangeError)

#### 정적 속성

### `TypedArray[Symbol.species]` — 정적 속성

파생 형식화 배열을 만들 때 쓰는 생성자다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/Symbol.species](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/Symbol.species)

### `TypedArray.BYTES_PER_ELEMENT` — 정적 속성

요소 하나의 크기(바이트)를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

#### 정적 메서드

### `TypedArray.from()` — 정적 메서드

유사 배열이나 이터러블에서 새 형식화 배열을 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/from](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/from)

### `TypedArray.of()` — 정적 메서드

받은 인자들로 새 형식화 배열을 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/of](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/of)

#### 인스턴스 속성

### `TypedArray.prototype.buffer` — 인스턴스 속성

형식화 배열이 보는 ArrayBuffer를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/buffer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/buffer)

### `TypedArray.prototype.byteLength` — 인스턴스 속성

형식화 배열의 길이(바이트)를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/byteLength](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/byteLength)

### `TypedArray.prototype.byteOffset` — 인스턴스 속성

ArrayBuffer 시작점부터의 오프셋(바이트)을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/byteOffset](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/byteOffset)

### `TypedArray.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `TypedArray.prototype.length` — 인스턴스 속성

형식화 배열의 요소 개수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/length](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/length)

### `TypedArray.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#typedarray.prototypesymbol.tostringtag](https://developer.mozilla.org#typedarray.prototypesymbol.tostringtag)

### `TypedArray.prototype.BYTES_PER_ELEMENT` — 인스턴스 속성

요소 하나의 크기(바이트)를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

#### 인스턴스 메서드

### `TypedArray.prototype.at()` — 인스턴스 메서드

지정 인덱스의 요소를 반환한다. 음수는 끝에서부터 센다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/at](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/at)

### `TypedArray.prototype.copyWithin()` — 인스턴스 메서드

형식화 배열에서 copyWithin() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/copyWithin](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/copyWithin)

### `TypedArray.prototype.entries()` — 인스턴스 메서드

형식화 배열에서 entries() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/entries](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/entries)

### `TypedArray.prototype.every()` — 인스턴스 메서드

형식화 배열에서 every() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/every](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/every)

### `TypedArray.prototype.fill()` — 인스턴스 메서드

형식화 배열에서 fill() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/fill](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/fill)

### `TypedArray.prototype.filter()` — 인스턴스 메서드

형식화 배열에서 filter() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/filter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/filter)

### `TypedArray.prototype.find()` — 인스턴스 메서드

형식화 배열에서 find() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/find](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/find)

### `TypedArray.prototype.findIndex()` — 인스턴스 메서드

형식화 배열에서 findIndex() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/findIndex](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/findIndex)

### `TypedArray.prototype.findLast()` — 인스턴스 메서드

형식화 배열에서 findLast() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/findLast](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/findLast)

### `TypedArray.prototype.findLastIndex()` — 인스턴스 메서드

형식화 배열에서 findLastIndex() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/findLastIndex](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/findLastIndex)

### `TypedArray.prototype.forEach()` — 인스턴스 메서드

형식화 배열에서 forEach() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/forEach](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/forEach)

### `TypedArray.prototype.includes()` — 인스턴스 메서드

형식화 배열에서 includes() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/includes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/includes)

### `TypedArray.prototype.indexOf()` — 인스턴스 메서드

형식화 배열에서 indexOf() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/indexOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/indexOf)

### `TypedArray.prototype.join()` — 인스턴스 메서드

형식화 배열에서 join() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/join](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/join)

### `TypedArray.prototype.keys()` — 인스턴스 메서드

형식화 배열에서 keys() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/keys](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/keys)

### `TypedArray.prototype.lastIndexOf()` — 인스턴스 메서드

형식화 배열에서 lastIndexOf() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/lastIndexOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/lastIndexOf)

### `TypedArray.prototype.map()` — 인스턴스 메서드

형식화 배열에서 map() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/map)

### `TypedArray.prototype.reduce()` — 인스턴스 메서드

형식화 배열에서 reduce() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/reduce](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/reduce)

### `TypedArray.prototype.reduceRight()` — 인스턴스 메서드

형식화 배열에서 reduceRight() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/reduceRight](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/reduceRight)

### `TypedArray.prototype.reverse()` — 인스턴스 메서드

형식화 배열에서 reverse() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/reverse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/reverse)

### `TypedArray.prototype.set()` — 인스턴스 메서드

다른 배열의 값을 형식화 배열에 저장한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/set)

### `TypedArray.prototype.slice()` — 인스턴스 메서드

형식화 배열에서 slice() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/slice](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/slice)

### `TypedArray.prototype.some()` — 인스턴스 메서드

형식화 배열에서 some() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/some](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/some)

### `TypedArray.prototype.sort()` — 인스턴스 메서드

형식화 배열에서 sort() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/sort)

### `TypedArray.prototype.subarray()` — 인스턴스 메서드

시작·끝 인덱스로 같은 버퍼를 보는 새 형식화 배열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/subarray](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/subarray)

### `TypedArray.prototype.toLocaleString()` — 인스턴스 메서드

형식화 배열에서 toLocaleString() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/toLocaleString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/toLocaleString)

### `TypedArray.prototype.toReversed()` — 인스턴스 메서드

원본을 바꾸지 않고 순서를 뒤집은 새 형식화 배열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/toReversed](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/toReversed)

### `TypedArray.prototype.toSorted()` — 인스턴스 메서드

원본을 바꾸지 않고 정렬한 새 형식화 배열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/toSorted](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/toSorted)

### `TypedArray.prototype.toString()` — 인스턴스 메서드

형식화 배열에서 toString() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/toString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/toString)

### `TypedArray.prototype.values()` — 인스턴스 메서드

형식화 배열에서 values() 와 같은 일을 한다. 자세한 동작은 배열의 같은 이름 메서드와 같다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/values](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/values)

### `TypedArray.prototype.with()` — 인스턴스 메서드

원본을 바꾸지 않고 한 요소만 바꾼 새 형식화 배열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/with](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/with)

### `TypedArray.prototype[Symbol.iterator]()` — 인스턴스 메서드

기본 이터레이터를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/Symbol.iterator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/Symbol.iterator)

## `Int8Array` — 8비트 정수 배열

부호 있는 8비트 정수 형식화 배열이다.

**예시.**

```js
new Int8Array([1, -1]);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int8Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int8Array)

이 객체 페이지가 나열한 멤버: 4

#### 생성자

### `Int8Array()` — 생성자

새 Int8Array 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int8Array/Int8Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int8Array/Int8Array)

#### 정적 속성

### `Int8Array.BYTES_PER_ELEMENT` — 정적 속성

요소 하나의 크기(바이트)다. Int8Array에서는 1이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

#### 인스턴스 속성

### `Int8Array.prototype.BYTES_PER_ELEMENT` — 인스턴스 속성

요소 하나의 크기(바이트)다. Int8Array에서는 1이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

### `Int8Array.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

공통 인스턴스 메서드와 속성은 이 생성자 페이지가 아니라 TypedArray 페이지에 있다. 이 파일의 TypedArray 절을 본다.

## `Uint8Array` — 8비트 부호 없는 배열

부호 없는 8비트 정수 형식화 배열이다. base64와 16진 변환 메서드가 있다.

**예시.**

```js
new Uint8Array([1, 2]);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)

이 객체 페이지가 나열한 멤버: 10

#### 생성자

### `Uint8Array()` — 생성자

새 Uint8Array 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/Uint8Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/Uint8Array)

#### 정적 속성

### `Uint8Array.BYTES_PER_ELEMENT` — 정적 속성

요소 하나의 크기(바이트)다. Uint8Array에서는 1이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

#### 정적 메서드

### `Uint8Array.fromBase64()` — 정적 메서드

base64 문자열에서 새 Uint8Array를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/fromBase64](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/fromBase64)

### `Uint8Array.fromHex()` — 정적 메서드

16진 문자열에서 새 Uint8Array를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/fromHex](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/fromHex)

#### 인스턴스 속성

### `Uint8Array.prototype.BYTES_PER_ELEMENT` — 인스턴스 속성

요소 하나의 크기(바이트)다. Uint8Array에서는 1이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

### `Uint8Array.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

#### 인스턴스 메서드

### `Uint8Array.prototype.setFromBase64()` — 인스턴스 메서드

base64 문자열의 바이트로 이 배열을 채우고, 읽고 쓴 바이트 수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/setFromBase64](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/setFromBase64)

### `Uint8Array.prototype.setFromHex()` — 인스턴스 메서드

16진 문자열의 바이트로 이 배열을 채우고, 읽고 쓴 바이트 수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/setFromHex](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/setFromHex)

### `Uint8Array.prototype.toBase64()` — 인스턴스 메서드

배열 데이터를 base64 문자열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/toBase64](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/toBase64)

### `Uint8Array.prototype.toHex()` — 인스턴스 메서드

배열 데이터를 16진 문자열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/toHex](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/toHex)

공통 인스턴스 메서드와 속성은 이 생성자 페이지가 아니라 TypedArray 페이지에 있다. 이 파일의 TypedArray 절을 본다.

## `Uint8ClampedArray` — 클램프 8비트 배열

0~255로 잘라 넣는 부호 없는 8비트 배열이다.

**예시.**

```js
new Uint8ClampedArray([300]);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8ClampedArray](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8ClampedArray)

이 객체 페이지가 나열한 멤버: 4

#### 생성자

### `Uint8ClampedArray()` — 생성자

새 Uint8ClampedArray 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8ClampedArray/Uint8ClampedArray](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8ClampedArray/Uint8ClampedArray)

#### 정적 속성

### `Uint8ClampedArray.BYTES_PER_ELEMENT` — 정적 속성

요소 하나의 크기(바이트)다. Uint8ClampedArray에서는 1이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

#### 인스턴스 속성

### `Uint8ClampedArray.prototype.BYTES_PER_ELEMENT` — 인스턴스 속성

요소 하나의 크기(바이트)다. Uint8ClampedArray에서는 1이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

### `Uint8ClampedArray.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

공통 인스턴스 메서드와 속성은 이 생성자 페이지가 아니라 TypedArray 페이지에 있다. 이 파일의 TypedArray 절을 본다.

## `Int16Array` — 16비트 정수 배열

부호 있는 16비트 정수 형식화 배열이다.

**예시.**

```js
new Int16Array([1]);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int16Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int16Array)

이 객체 페이지가 나열한 멤버: 4

#### 생성자

### `Int16Array()` — 생성자

새 Int16Array 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int16Array/Int16Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int16Array/Int16Array)

#### 정적 속성

### `Int16Array.BYTES_PER_ELEMENT` — 정적 속성

요소 하나의 크기(바이트)다. Int16Array에서는 2이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

#### 인스턴스 속성

### `Int16Array.prototype.BYTES_PER_ELEMENT` — 인스턴스 속성

요소 하나의 크기(바이트)다. Int16Array에서는 2이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

### `Int16Array.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

공통 인스턴스 메서드와 속성은 이 생성자 페이지가 아니라 TypedArray 페이지에 있다. 이 파일의 TypedArray 절을 본다.

## `Uint16Array` — 16비트 부호 없는 배열

부호 없는 16비트 정수 형식화 배열이다.

**예시.**

```js
new Uint16Array([1]);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint16Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint16Array)

이 객체 페이지가 나열한 멤버: 4

#### 생성자

### `Uint16Array()` — 생성자

새 Uint16Array 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint16Array/Uint16Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint16Array/Uint16Array)

#### 정적 속성

### `Uint16Array.BYTES_PER_ELEMENT` — 정적 속성

요소 하나의 크기(바이트)다. Uint16Array에서는 2이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

#### 인스턴스 속성

### `Uint16Array.prototype.BYTES_PER_ELEMENT` — 인스턴스 속성

요소 하나의 크기(바이트)다. Uint16Array에서는 2이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

### `Uint16Array.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

공통 인스턴스 메서드와 속성은 이 생성자 페이지가 아니라 TypedArray 페이지에 있다. 이 파일의 TypedArray 절을 본다.

## `Int32Array` — 32비트 정수 배열

부호 있는 32비트 정수 형식화 배열이다.

**예시.**

```js
new Int32Array([1]);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int32Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int32Array)

이 객체 페이지가 나열한 멤버: 4

#### 생성자

### `Int32Array()` — 생성자

새 Int32Array 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int32Array/Int32Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int32Array/Int32Array)

#### 정적 속성

### `Int32Array.BYTES_PER_ELEMENT` — 정적 속성

요소 하나의 크기(바이트)다. Int32Array에서는 4이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

#### 인스턴스 속성

### `Int32Array.prototype.BYTES_PER_ELEMENT` — 인스턴스 속성

요소 하나의 크기(바이트)다. Int32Array에서는 4이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

### `Int32Array.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

공통 인스턴스 메서드와 속성은 이 생성자 페이지가 아니라 TypedArray 페이지에 있다. 이 파일의 TypedArray 절을 본다.

## `Uint32Array` — 32비트 부호 없는 배열

부호 없는 32비트 정수 형식화 배열이다.

**예시.**

```js
new Uint32Array([1]);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array)

이 객체 페이지가 나열한 멤버: 4

#### 생성자

### `Uint32Array()` — 생성자

새 Uint32Array 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array/Uint32Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array/Uint32Array)

#### 정적 속성

### `Uint32Array.BYTES_PER_ELEMENT` — 정적 속성

요소 하나의 크기(바이트)다. Uint32Array에서는 4이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

#### 인스턴스 속성

### `Uint32Array.prototype.BYTES_PER_ELEMENT` — 인스턴스 속성

요소 하나의 크기(바이트)다. Uint32Array에서는 4이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

### `Uint32Array.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

공통 인스턴스 메서드와 속성은 이 생성자 페이지가 아니라 TypedArray 페이지에 있다. 이 파일의 TypedArray 절을 본다.

## `BigInt64Array` — 64비트 BigInt 배열

부호 있는 64비트 BigInt 형식화 배열이다.

**예시.**

```js
new BigInt64Array([1n]);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt64Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt64Array)

이 객체 페이지가 나열한 멤버: 4

#### 생성자

### `BigInt64Array()` — 생성자

새 BigInt64Array 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt64Array/BigInt64Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt64Array/BigInt64Array)

#### 정적 속성

### `BigInt64Array.BYTES_PER_ELEMENT` — 정적 속성

요소 하나의 크기(바이트)다. BigInt64Array에서는 8이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

#### 인스턴스 속성

### `BigInt64Array.prototype.BYTES_PER_ELEMENT` — 인스턴스 속성

요소 하나의 크기(바이트)다. BigInt64Array에서는 8이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

### `BigInt64Array.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

공통 인스턴스 메서드와 속성은 이 생성자 페이지가 아니라 TypedArray 페이지에 있다. 이 파일의 TypedArray 절을 본다.

## `BigUint64Array` — 64비트 부호 없는 BigInt 배열

부호 없는 64비트 BigInt 형식화 배열이다.

**예시.**

```js
new BigUint64Array([1n]);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigUint64Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigUint64Array)

이 객체 페이지가 나열한 멤버: 4

#### 생성자

### `BigUint64Array()` — 생성자

새 BigUint64Array 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigUint64Array/BigUint64Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigUint64Array/BigUint64Array)

#### 정적 속성

### `BigUint64Array.BYTES_PER_ELEMENT` — 정적 속성

요소 하나의 크기(바이트)다. BigUint64Array에서는 8이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

#### 인스턴스 속성

### `BigUint64Array.prototype.BYTES_PER_ELEMENT` — 인스턴스 속성

요소 하나의 크기(바이트)다. BigUint64Array에서는 8이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

### `BigUint64Array.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

공통 인스턴스 메서드와 속성은 이 생성자 페이지가 아니라 TypedArray 페이지에 있다. 이 파일의 TypedArray 절을 본다.

## `Float16Array` — 16비트 실수 배열

16비트 부동소수점 형식화 배열이다.

**예시.**

```js
new Float16Array([1.5]);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float16Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float16Array)

이 객체 페이지가 나열한 멤버: 4

#### 생성자

### `Float16Array()` — 생성자

새 Float16Array 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float16Array/Float16Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float16Array/Float16Array)

#### 정적 속성

### `Float16Array.BYTES_PER_ELEMENT` — 정적 속성

요소 하나의 크기(바이트)다. Float16Array에서는 2이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

#### 인스턴스 속성

### `Float16Array.prototype.BYTES_PER_ELEMENT` — 인스턴스 속성

요소 하나의 크기(바이트)다. Float16Array에서는 2이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

### `Float16Array.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

공통 인스턴스 메서드와 속성은 이 생성자 페이지가 아니라 TypedArray 페이지에 있다. 이 파일의 TypedArray 절을 본다.

## `Float32Array` — 32비트 실수 배열

32비트 부동소수점 형식화 배열이다.

**예시.**

```js
new Float32Array([1.5]);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float32Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float32Array)

이 객체 페이지가 나열한 멤버: 4

#### 생성자

### `Float32Array()` — 생성자

새 Float32Array 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float32Array/Float32Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float32Array/Float32Array)

#### 정적 속성

### `Float32Array.BYTES_PER_ELEMENT` — 정적 속성

요소 하나의 크기(바이트)다. Float32Array에서는 4이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

#### 인스턴스 속성

### `Float32Array.prototype.BYTES_PER_ELEMENT` — 인스턴스 속성

요소 하나의 크기(바이트)다. Float32Array에서는 4이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

### `Float32Array.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

공통 인스턴스 메서드와 속성은 이 생성자 페이지가 아니라 TypedArray 페이지에 있다. 이 파일의 TypedArray 절을 본다.

## `Float64Array` — 64비트 실수 배열

64비트 부동소수점 형식화 배열이다.

**예시.**

```js
new Float64Array([1.5]);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float64Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float64Array)

이 객체 페이지가 나열한 멤버: 4

#### 생성자

### `Float64Array()` — 생성자

새 Float64Array 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float64Array/Float64Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float64Array/Float64Array)

#### 정적 속성

### `Float64Array.BYTES_PER_ELEMENT` — 정적 속성

요소 하나의 크기(바이트)다. Float64Array에서는 8이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

#### 인스턴스 속성

### `Float64Array.prototype.BYTES_PER_ELEMENT` — 인스턴스 속성

요소 하나의 크기(바이트)다. Float64Array에서는 8이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/BYTES_PER_ELEMENT)

### `Float64Array.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

공통 인스턴스 메서드와 속성은 이 생성자 페이지가 아니라 TypedArray 페이지에 있다. 이 파일의 TypedArray 절을 본다.
