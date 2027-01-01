# 제어 추상 객체

MDN JavaScript reference의 내장 객체 묶음이다. 객체 이름과, 그 객체 페이지가 나열한 속성·메서드를 적는다.

목록으로 돌아가기: [00-index.md](00-index.md)

## `Iterator` — 이터레이터

값을 하나씩 내는 이터레이터의 공통 도우미를 제공한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator)

이 객체 페이지가 나열한 멤버: 24

#### 생성자

### `Iterator()` — 생성자

다른 이터레이터 클래스가 상속하도록 되어 있다. 혼자 생성하면 오류가 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/Iterator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/Iterator)

#### 정적 메서드

### `Iterator.concat()` — 정적 메서드

여러 이터러블을 이어 하나의 이터레이터로 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/concat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/concat)

### `Iterator.from()` — 정적 메서드

이터레이터나 이터러블에서 새 Iterator를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/from](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/from)

### `Iterator.zip()` — 정적 메서드

여러 이터러블의 같은 위치 요소를 배열로 묶어 낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/zip](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/zip)

### `Iterator.zipKeyed()` — 정적 메서드

여러 이터러블의 같은 위치 요소를, 입력 키를 가진 객체로 묶어 낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/zipKeyed](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/zipKeyed)

#### 인스턴스 속성

### `Iterator.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Iterator.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#iterator.prototypesymbol.tostringtag](https://developer.mozilla.org#iterator.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Iterator.prototype.chunks()` — 인스턴스 메서드

요소를 지정한 개수씩 배열로 묶어 내는 도우미 이터레이터를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/chunks](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/chunks)

### `Iterator.prototype.drop()` — 인스턴스 메서드

앞쪽 요소를 지정한 개수만큼 건너뛴 도우미 이터레이터를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/drop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/drop)

### `Iterator.prototype.every()` — 인스턴스 메서드

모든 요소가 검사 함수를 통과하면 true다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/every](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/every)

### `Iterator.prototype.filter()` — 인스턴스 메서드

검사 함수가 true인 요소만 내는 도우미 이터레이터를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/filter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/filter)

### `Iterator.prototype.find()` — 인스턴스 메서드

검사 함수를 통과한 첫 요소를 반환한다. 없으면 undefined다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/find](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/find)

### `Iterator.prototype.flatMap()` — 인스턴스 메서드

각 요소를 매핑한 뒤, 그 결과 이터러블의 요소를 이어서 낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/flatMap](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/flatMap)

### `Iterator.prototype.forEach()` — 인스턴스 메서드

이터레이터가 내는 각 요소마다 함수를 실행한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/forEach](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/forEach)

### `Iterator.prototype.includes()` — 인스턴스 메서드

지정한 값과 같은 요소가 나오면 true다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/includes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/includes)

### `Iterator.prototype.join()` — 인스턴스 메서드

모든 요소를 구분자로 이어 붙인 문자열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/join](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/join)

### `Iterator.prototype.map()` — 인스턴스 메서드

각 요소를 바꾼 값을 내는 도우미 이터레이터를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/map)

### `Iterator.prototype.reduce()` — 인스턴스 메서드

요소를 왼쪽부터 누적해 하나의 값으로 줄인다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/reduce](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/reduce)

### `Iterator.prototype.some()` — 인스턴스 메서드

검사 함수를 통과하는 요소가 있으면 true다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/some](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/some)

### `Iterator.prototype.take()` — 인스턴스 메서드

앞에서부터 지정한 개수만 내는 도우미 이터레이터를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/take](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/take)

### `Iterator.prototype.toArray()` — 인스턴스 메서드

이터레이터가 낸 요소로 새 배열을 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/toArray](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/toArray)

### `Iterator.prototype.windows()` — 인스턴스 메서드

연속된 요소의 미끄러지는 창을 배열로 낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/windows](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/windows)

### `Iterator.prototype[Symbol.dispose]()` — 인스턴스 메서드

return()이 있으면 호출한다. using에서 해제할 때 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/Symbol.dispose](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/Symbol.dispose)

### `Iterator.prototype[Symbol.iterator]()` — 인스턴스 메서드

기본 이터레이터를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/Symbol.iterator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/Symbol.iterator)

## `AsyncIterator` — 비동기 이터레이터

비동기 이터레이터의 공통 동작을 제공한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator)

이 객체 페이지가 나열한 멤버: 2

#### 인스턴스 메서드

### `AsyncIterator.prototype[Symbol.asyncDispose]()` — 인스턴스 메서드

return()이 있으면 호출하고 기다린다. await using에서 해제할 때 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator/Symbol.asyncDispose](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator/Symbol.asyncDispose)

### `AsyncIterator.prototype[Symbol.asyncIterator]()` — 인스턴스 메서드

비동기 이터레이터 자신을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator/Symbol.asyncIterator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator/Symbol.asyncIterator)

## `Promise` — 프로미스

나중에 끝나거나 실패할 비동기 작업과 그 결과 값을 나타낸다.

**예시.**

```js
Promise.resolve(1);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)

이 객체 페이지가 나열한 멤버: 17

#### 생성자

### `Promise()` — 생성자

새 Promise 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/Promise)

#### 정적 속성

### `Promise[Symbol.species]` — 정적 속성

Promise 메서드가 반환값을 만들 때 쓰는 생성자다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/Symbol.species](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/Symbol.species)

#### 정적 메서드

### `Promise.all()` — 정적 메서드

모든 입력이 이행되면 결과 배열로 이행한다. 하나라도 거부되면 그 이유로 거부된다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all)

### `Promise.allKeyed()` — 정적 메서드 · 실험

Promise.all()과 같지만, 객체로 받은 Promise를 같은 모양의 객체 결과로 모은다. MDN 표시: 실험.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allKeyed](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allKeyed)

### `Promise.allSettled()` — 정적 메서드

모든 입력이 끝날 때까지 기다린 뒤, 각각의 결과를 배열로 이행한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled)

### `Promise.allSettledKeyed()` — 정적 메서드 · 실험

Promise.allSettled()와 같지만, 객체 키로 결과를 모은다. MDN 표시: 실험.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettledKeyed](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettledKeyed)

### `Promise.any()` — 정적 메서드

하나라도 이행되면 그 값으로 이행한다. 모두 거부되면 AggregateError로 거부된다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/any](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/any)

### `Promise.race()` — 정적 메서드

가장 먼저 끝나는 Promise의 결과를 따른다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/race](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/race)

### `Promise.reject()` — 정적 메서드

주어진 이유로 거부된 Promise를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/reject](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/reject)

### `Promise.resolve()` — 정적 메서드

주어진 값으로 이행된 Promise를 반환한다. thenable이면 그 상태를 따른다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/resolve](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/resolve)

### `Promise.try()` — 정적 메서드

콜백의 반환값이나 오류를 Promise로 감싼다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/try](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/try)

### `Promise.withResolvers()` — 정적 메서드

새 Promise와, 그것을 이행·거부하는 함수를 함께 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/withResolvers](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/withResolvers)

#### 인스턴스 속성

### `Promise.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Promise.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#promise.prototypesymbol.tostringtag](https://developer.mozilla.org#promise.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Promise.prototype.catch()` — 인스턴스 메서드

거부 처리기를 붙이고 새 Promise를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch)

### `Promise.prototype.finally()` — 인스턴스 메서드

이행이든 거부든 끝난 뒤 실행할 처리기를 붙인다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally)

### `Promise.prototype.then()` — 인스턴스 메서드

이행·거부 처리기를 붙이고 새 Promise를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/then](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/then)

## `GeneratorFunction` — 생성기 함수 생성자

생성기 함수 객체의 생성자다. 전역에는 직접 노출되지 않는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/GeneratorFunction](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/GeneratorFunction)

이 객체 페이지가 나열한 멤버: 5

#### 생성자

### `GeneratorFunction()` — 생성자

새 GeneratorFunction 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/GeneratorFunction/GeneratorFunction](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/GeneratorFunction/GeneratorFunction)

#### 인스턴스 속성

### `GeneratorFunction.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `GeneratorFunction.prototype.prototype` — 인스턴스 속성

생성기 함수가 만드는 객체의 프로토타입이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/GeneratorFunction/prototype](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/GeneratorFunction/prototype)

### `GeneratorFunction.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#generatorfunction.prototypesymbol.tostringtag](https://developer.mozilla.org#generatorfunction.prototypesymbol.tostringtag)

### `prototype` — 인스턴스 속성

이 함수를 생성자로 쓸 때 새 객체의 프로토타입이 된다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/GeneratorFunction/prototype](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/GeneratorFunction/prototype)

## `AsyncGeneratorFunction` — 비동기 생성기 함수 생성자

비동기 생성기 함수 객체의 생성자다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGeneratorFunction](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGeneratorFunction)

이 객체 페이지가 나열한 멤버: 5

#### 생성자

### `AsyncGeneratorFunction()` — 생성자

새 AsyncGeneratorFunction 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGeneratorFunction/AsyncGeneratorFunction](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGeneratorFunction/AsyncGeneratorFunction)

#### 인스턴스 속성

### `AsyncGeneratorFunction.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `AsyncGeneratorFunction.prototype.prototype` — 인스턴스 속성

비동기 생성기 함수가 만드는 객체의 프로토타입이다.

MDN: [https://developer.mozilla.org#asyncgeneratorfunction.prototype.prototype](https://developer.mozilla.org#asyncgeneratorfunction.prototype.prototype)

### `AsyncGeneratorFunction.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#asyncgeneratorfunction.prototypesymbol.tostringtag](https://developer.mozilla.org#asyncgeneratorfunction.prototypesymbol.tostringtag)

### `prototype` — 인스턴스 속성

이 함수를 생성자로 쓸 때 새 객체의 프로토타입이 된다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGeneratorFunction/prototype](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGeneratorFunction/prototype)

## `Generator` — 생성기

생성기 함수가 반환하는 객체다. next()로 값을 받는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Generator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Generator)

이 객체 페이지가 나열한 멤버: 5

#### 인스턴스 속성

### `Generator.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Generator.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#generator.prototypesymbol.tostringtag](https://developer.mozilla.org#generator.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Generator.prototype.next()` — 인스턴스 메서드

yield가 넘긴 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Generator/next](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Generator/next)

### `Generator.prototype.return()` — 인스턴스 메서드

현재 멈춘 위치에 return을 넣은 것처럼 생성기를 끝낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Generator/return](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Generator/return)

### `Generator.prototype.throw()` — 인스턴스 메서드

현재 멈춘 위치에 throw를 넣은 것처럼 오류를 전달한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Generator/throw](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Generator/throw)

## `AsyncGenerator` — 비동기 생성기

비동기 생성기 함수가 반환하는 객체다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator)

이 객체 페이지가 나열한 멤버: 5

#### 인스턴스 속성

### `AsyncGenerator.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `AsyncGenerator.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#asyncgenerator.prototypesymbol.tostringtag](https://developer.mozilla.org#asyncgenerator.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `AsyncGenerator.prototype.next()` — 인스턴스 메서드

yield가 넘긴 값으로 이행되는 Promise를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator/next](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator/next)

### `AsyncGenerator.prototype.return()` — 인스턴스 메서드

현재 멈춘 위치에 return을 넣은 것처럼 생성기를 끝낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator/return](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator/return)

### `AsyncGenerator.prototype.throw()` — 인스턴스 메서드

현재 멈춘 위치에 throw를 넣은 것처럼 오류를 전달한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator/throw](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator/throw)

## `AsyncFunction` — 비동기 함수 생성자

비동기 함수 객체의 생성자다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncFunction](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncFunction)

이 객체 페이지가 나열한 멤버: 3

#### 생성자

### `AsyncFunction()` — 생성자

새 AsyncFunction 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncFunction/AsyncFunction](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncFunction/AsyncFunction)

#### 인스턴스 속성

### `AsyncFunction.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `AsyncFunction.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#asyncfunction.prototypesymbol.tostringtag](https://developer.mozilla.org#asyncfunction.prototypesymbol.tostringtag)

## `DisposableStack` — 동기 해제 스택

using과 함께 쓸 해제 작업을 쌓아 두었다가 한 번에 해제한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DisposableStack](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DisposableStack)

이 객체 페이지가 나열한 멤버: 10

#### 생성자

### `DisposableStack()` — 생성자

새 DisposableStack 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DisposableStack/DisposableStack](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DisposableStack/DisposableStack)

#### 인스턴스 속성

### `DisposableStack.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `DisposableStack.prototype.disposed` — 인스턴스 속성

스택이 이미 해제되었으면 true다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DisposableStack/disposed](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DisposableStack/disposed)

### `DisposableStack.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#disposablestack.prototypesymbol.tostringtag](https://developer.mozilla.org#disposablestack.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `DisposableStack.prototype.adopt()` — 인스턴스 메서드

해제 규약이 없는 값에 사용자 해제 함수를 붙여 등록한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DisposableStack/adopt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DisposableStack/adopt)

### `DisposableStack.prototype.defer()` — 인스턴스 메서드

스택을 해제할 때 호출할 콜백을 등록한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DisposableStack/defer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DisposableStack/defer)

### `DisposableStack.prototype.dispose()` — 인스턴스 메서드

등록한 해제 함수를 등록의 역순으로 호출한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DisposableStack/dispose](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DisposableStack/dispose)

### `DisposableStack.prototype.move()` — 인스턴스 메서드

해제 함수를 새 스택으로 옮기고, 이 스택은 해제된 것으로 표시한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DisposableStack/move](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DisposableStack/move)

### `DisposableStack.prototype.use()` — 인스턴스 메서드

해제 규약을 구현한 값을 스택에 등록한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DisposableStack/use](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DisposableStack/use)

### `DisposableStack.prototype[Symbol.dispose]` — 인스턴스 메서드

dispose()와 같은 동작이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DisposableStack/Symbol.dispose](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DisposableStack/Symbol.dispose)

## `AsyncDisposableStack` — 비동기 해제 스택

await using과 함께 쓸 비동기 해제 작업을 쌓는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncDisposableStack](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncDisposableStack)

이 객체 페이지가 나열한 멤버: 10

#### 생성자

### `AsyncDisposableStack()` — 생성자

새 AsyncDisposableStack 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncDisposableStack/AsyncDisposableStack](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncDisposableStack/AsyncDisposableStack)

#### 인스턴스 속성

### `AsyncDisposableStack.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `AsyncDisposableStack.prototype.disposed` — 인스턴스 속성

스택이 이미 해제되었으면 true다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncDisposableStack/disposed](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncDisposableStack/disposed)

### `AsyncDisposableStack.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#asyncdisposablestack.prototypesymbol.tostringtag](https://developer.mozilla.org#asyncdisposablestack.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `AsyncDisposableStack.prototype.adopt()` — 인스턴스 메서드

비동기 해제 규약이 없는 값에 사용자 해제 함수를 붙여 등록한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncDisposableStack/adopt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncDisposableStack/adopt)

### `AsyncDisposableStack.prototype.disposeAsync()` — 인스턴스 메서드

등록한 해제 함수를 등록의 역순으로 호출한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncDisposableStack/disposeAsync](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncDisposableStack/disposeAsync)

### `AsyncDisposableStack.prototype.defer()` — 인스턴스 메서드

스택을 해제할 때 호출할 콜백을 등록한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncDisposableStack/defer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncDisposableStack/defer)

### `AsyncDisposableStack.prototype.move()` — 인스턴스 메서드

해제 함수를 새 스택으로 옮기고, 이 스택은 해제된 것으로 표시한다. 해제 함수는 호출하지 않는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncDisposableStack/move](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncDisposableStack/move)

### `AsyncDisposableStack.prototype.use()` — 인스턴스 메서드

비동기 해제 규약을 구현한 값을 스택에 등록한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncDisposableStack/use](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncDisposableStack/use)

### `AsyncDisposableStack.prototype[Symbol.asyncDispose]` — 인스턴스 메서드

disposeAsync()와 같은 동작이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncDisposableStack/Symbol.asyncDispose](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncDisposableStack/Symbol.asyncDispose)
