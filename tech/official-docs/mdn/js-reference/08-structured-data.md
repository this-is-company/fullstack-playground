# 구조화 데이터

MDN JavaScript reference의 내장 객체 묶음이다. 객체 이름과, 그 객체 페이지가 나열한 속성·메서드를 적는다.

목록으로 돌아가기: [00-index.md](00-index.md)

## `ArrayBuffer` — 배열 버퍼

고정 길이 이진 데이터의 원시 버퍼다.

**예시.**

```js
const buf = new ArrayBuffer(8);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer)

이 객체 페이지가 나열한 멤버: 13

#### 생성자

### `ArrayBuffer()` — 생성자

새 ArrayBuffer 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/ArrayBuffer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/ArrayBuffer)

#### 정적 속성

### `ArrayBuffer[Symbol.species]` — 정적 속성

파생 버퍼를 만들 때 쓰는 생성자다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/Symbol.species](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/Symbol.species)

#### 정적 메서드

### `ArrayBuffer.isView()` — 정적 메서드

인자가 형식화 배열이나 DataView처럼 ArrayBuffer 뷰이면 true다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/isView](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/isView)

#### 인스턴스 속성

### `ArrayBuffer.prototype.byteLength` — 인스턴스 속성

버퍼의 크기(바이트)다. 크기 조절이 가능하면 resize()로만 바뀐다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/byteLength](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/byteLength)

### `ArrayBuffer.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `ArrayBuffer.prototype.detached` — 인스턴스 속성

버퍼가 분리(전송)되었으면 true다. 읽기 전용이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/detached](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/detached)

### `ArrayBuffer.prototype.maxByteLength` — 인스턴스 속성

버퍼를 늘릴 수 있는 최대 크기(바이트)다. 읽기 전용이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/maxByteLength](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/maxByteLength)

### `ArrayBuffer.prototype.resizable` — 인스턴스 속성

버퍼 크기를 바꿀 수 있으면 true다. 읽기 전용이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/resizable](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/resizable)

### `ArrayBuffer.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#arraybuffer.prototypesymbol.tostringtag](https://developer.mozilla.org#arraybuffer.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `ArrayBuffer.prototype.resize()` — 인스턴스 메서드

버퍼 크기를 지정한 바이트 수로 바꾼다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/resize](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/resize)

### `ArrayBuffer.prototype.slice()` — 인스턴스 메서드

지정 구간의 바이트를 복사한 새 ArrayBuffer를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/slice](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/slice)

### `ArrayBuffer.prototype.transfer()` — 인스턴스 메서드

같은 내용의 새 버퍼를 만들고, 원래 버퍼는 분리한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/transfer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/transfer)

### `ArrayBuffer.prototype.transferToFixedLength()` — 인스턴스 메서드

같은 내용의 크기 고정 버퍼를 만들고, 원래 버퍼는 분리한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/transferToFixedLength](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/transferToFixedLength)

## `SharedArrayBuffer` — 공유 버퍼

여러 에이전트가 함께 볼 수 있는 이진 버퍼다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer)

이 객체 페이지가 나열한 멤버: 9

#### 생성자

### `SharedArrayBuffer()` — 생성자

새 SharedArrayBuffer 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer/SharedArrayBuffer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer/SharedArrayBuffer)

#### 정적 속성

### `SharedArrayBuffer[Symbol.species]` — 정적 속성

메서드가 반환값을 만들 때 쓰는 생성자다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer/Symbol.species](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer/Symbol.species)

#### 인스턴스 속성

### `SharedArrayBuffer.prototype.byteLength` — 인스턴스 속성

버퍼의 크기(바이트)다. 늘릴 수 있으면 grow()로만 바뀐다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer/byteLength](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer/byteLength)

### `SharedArrayBuffer.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `SharedArrayBuffer.prototype.growable` — 인스턴스 속성

버퍼를 늘릴 수 있으면 true다. 읽기 전용이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer/growable](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer/growable)

### `SharedArrayBuffer.prototype.maxByteLength` — 인스턴스 속성

늘릴 수 있는 최대 크기(바이트)다. 읽기 전용이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer/maxByteLength](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer/maxByteLength)

### `SharedArrayBuffer.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#sharedarraybuffer.prototypesymbol.tostringtag](https://developer.mozilla.org#sharedarraybuffer.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `SharedArrayBuffer.prototype.grow()` — 인스턴스 메서드

버퍼를 지정한 바이트 크기로 늘린다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer/grow](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer/grow)

### `SharedArrayBuffer.prototype.slice()` — 인스턴스 메서드

지정 구간의 바이트를 복사한 새 SharedArrayBuffer를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer/slice](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer/slice)

## `DataView` — 데이터 뷰

ArrayBuffer의 바이트를 여러 숫자 타입으로 읽고 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView)

이 객체 페이지가 나열한 멤버: 28

#### 생성자

### `DataView()` — 생성자

새 DataView 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/DataView](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/DataView)

#### 인스턴스 속성

### `DataView.prototype.buffer` — 인스턴스 속성

이 DataView가 보는 ArrayBuffer를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/buffer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/buffer)

### `DataView.prototype.byteLength` — 인스턴스 속성

DataView의 길이(바이트)를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/byteLength](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/byteLength)

### `DataView.prototype.byteOffset` — 인스턴스 속성

ArrayBuffer 시작점부터의 오프셋(바이트)을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/byteOffset](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/byteOffset)

### `DataView.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `DataView.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#dataview.prototypesymbol.tostringtag](https://developer.mozilla.org#dataview.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `DataView.prototype.getBigInt64()` — 인스턴스 메서드

지정한 바이트 위치에서 BigInt64 값을 읽는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getBigInt64](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getBigInt64)

### `DataView.prototype.getBigUint64()` — 인스턴스 메서드

지정한 바이트 위치에서 BigUint64 값을 읽는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getBigUint64](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getBigUint64)

### `DataView.prototype.getFloat16()` — 인스턴스 메서드

지정한 바이트 위치에서 Float16 값을 읽는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getFloat16](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getFloat16)

### `DataView.prototype.getFloat32()` — 인스턴스 메서드

지정한 바이트 위치에서 Float32 값을 읽는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getFloat32](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getFloat32)

### `DataView.prototype.getFloat64()` — 인스턴스 메서드

지정한 바이트 위치에서 Float64 값을 읽는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getFloat64](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getFloat64)

### `DataView.prototype.getInt16()` — 인스턴스 메서드

지정한 바이트 위치에서 Int16 값을 읽는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getInt16](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getInt16)

### `DataView.prototype.getInt32()` — 인스턴스 메서드

지정한 바이트 위치에서 Int32 값을 읽는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getInt32](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getInt32)

### `DataView.prototype.getInt8()` — 인스턴스 메서드

지정한 바이트 위치에서 Int8 값을 읽는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getInt8](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getInt8)

### `DataView.prototype.getUint16()` — 인스턴스 메서드

지정한 바이트 위치에서 Uint16 값을 읽는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getUint16](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getUint16)

### `DataView.prototype.getUint32()` — 인스턴스 메서드

지정한 바이트 위치에서 Uint32 값을 읽는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getUint32](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getUint32)

### `DataView.prototype.getUint8()` — 인스턴스 메서드

지정한 바이트 위치에서 Uint8 값을 읽는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getUint8](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getUint8)

### `DataView.prototype.setBigInt64()` — 인스턴스 메서드

지정한 바이트 위치에 BigInt64 값을 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setBigInt64](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setBigInt64)

### `DataView.prototype.setBigUint64()` — 인스턴스 메서드

지정한 바이트 위치에 BigUint64 값을 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setBigUint64](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setBigUint64)

### `DataView.prototype.setFloat16()` — 인스턴스 메서드

지정한 바이트 위치에 Float16 값을 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setFloat16](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setFloat16)

### `DataView.prototype.setFloat32()` — 인스턴스 메서드

지정한 바이트 위치에 Float32 값을 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setFloat32](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setFloat32)

### `DataView.prototype.setFloat64()` — 인스턴스 메서드

지정한 바이트 위치에 Float64 값을 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setFloat64](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setFloat64)

### `DataView.prototype.setInt16()` — 인스턴스 메서드

지정한 바이트 위치에 Int16 값을 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setInt16](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setInt16)

### `DataView.prototype.setInt32()` — 인스턴스 메서드

지정한 바이트 위치에 Int32 값을 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setInt32](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setInt32)

### `DataView.prototype.setInt8()` — 인스턴스 메서드

지정한 바이트 위치에 Int8 값을 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setInt8](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setInt8)

### `DataView.prototype.setUint16()` — 인스턴스 메서드

지정한 바이트 위치에 Uint16 값을 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setUint16](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setUint16)

### `DataView.prototype.setUint32()` — 인스턴스 메서드

지정한 바이트 위치에 Uint32 값을 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setUint32](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setUint32)

### `DataView.prototype.setUint8()` — 인스턴스 메서드

지정한 바이트 위치에 Uint8 값을 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setUint8](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setUint8)

## `Atomics` — 원자 연산

공유 메모리에서 원자 연산과 대기를 제공한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics)

이 객체 페이지가 나열한 멤버: 15

#### 정적 속성

### `Atomics[Symbol.toStringTag]` — 정적 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#atomicssymbol.tostringtag](https://developer.mozilla.org#atomicssymbol.tostringtag)

#### 정적 메서드

### `Atomics.add()` — 정적 메서드

지정 인덱스의 값에 값을 더하고, 이전 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/add](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/add)

### `Atomics.and()` — 정적 메서드

지정 인덱스의 값과 비트 AND를 하고, 이전 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/and](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/and)

### `Atomics.compareExchange()` — 정적 메서드

현재 값이 기대값과 같을 때만 새 값을 저장하고, 이전 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/compareExchange](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/compareExchange)

### `Atomics.exchange()` — 정적 메서드

지정 인덱스에 값을 저장하고, 이전 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/exchange](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/exchange)

### `Atomics.isLockFree()` — 정적 메서드

해당 요소 크기의 원자 연산이 잠금 없이 처리되는지 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/isLockFree](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/isLockFree)

### `Atomics.load()` — 정적 메서드

지정 인덱스의 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/load](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/load)

### `Atomics.notify()` — 정적 메서드

지정 인덱스에서 기다리는 에이전트를 깨우고, 깨운 수를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/notify](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/notify)

### `Atomics.or()` — 정적 메서드

지정 인덱스의 값과 비트 OR를 하고, 이전 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/or](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/or)

### `Atomics.pause()` — 정적 메서드

공유 자원을 기다리며 도는 동안 CPU에 짧은 대기를 알린다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/pause](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/pause)

### `Atomics.store()` — 정적 메서드

지정 인덱스에 값을 저장하고, 그 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/store](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/store)

### `Atomics.sub()` — 정적 메서드

지정 인덱스의 값에서 값을 빼고, 이전 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/sub](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/sub)

### `Atomics.wait()` — 정적 메서드

값이 그대로인지 확인한 뒤 기다리거나 시간 초과한다. 결과는 ok, not-equal, timed-out이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/wait](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/wait)

### `Atomics.waitAsync()` — 정적 메서드

공유 메모리를 막지 않고 기다리며, 결과를 나타내는 객체를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/waitAsync](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/waitAsync)

### `Atomics.xor()` — 정적 메서드

지정 인덱스의 값과 비트 XOR를 하고, 이전 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/xor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/xor)

## `JSON` — JSON

JSON 텍스트와 JavaScript 값을 서로 바꾼다.

**예시.**

```js
JSON.parse("{}");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON)

이 객체 페이지가 나열한 멤버: 5

#### 정적 속성

### `JSON[Symbol.toStringTag]` — 정적 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#jsonsymbol.tostringtag](https://developer.mozilla.org#jsonsymbol.tostringtag)

#### 정적 메서드

### `JSON.isRawJSON()` — 정적 메서드

값이 JSON.rawJSON()이 만든 객체인지 검사한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/isRawJSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/isRawJSON)

### `JSON.parse()` — 정적 메서드

JSON 문자열을 값으로 해석한다. 필요하면 값을 변환할 수 있다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse)

### `JSON.rawJSON()` — 정적 메서드

JSON 텍스트를 담은 raw JSON 객체를 만든다. 텍스트는 올바른 JSON이어야 한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/rawJSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/rawJSON)

### `JSON.stringify()` — 정적 메서드

값을 JSON 문자열로 바꾼다. 일부 속성만 넣거나 값을 바꿀 수 있다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify)
