# WebAssembly

목적지: [https://developer.mozilla.org/en-US/docs/WebAssembly](https://developer.mozilla.org/en-US/docs/WebAssembly)  
All 드롭다운 라벨: **WebAssembly** (Technologies)

## 이 주제는 무엇인가

WebAssembly(Wasm)는 웹에 가까운 네이티브 성능을 가져오는 저수준 어셈블리형 언어다. C/C++, C#, Rust 같은 언어의 컴파일 대상이 되어, 고성능 코드가 브라우저에서 돌아가게 한다.

JavaScript를 대체하지 않는다. WebAssembly JavaScript API로 모듈을 불러와 두 쪽이 기능을 나눈다. 보통 손으로 Wasm을 쓰지 않고, 컴파일된 모듈을 JavaScript에서 호출한다. docs/Web 허브는 C, C++, Rust, Swift, C#, Go 등에서 작성한 프로그램을 웹에서 실행한다고 적는다.

## 주요 용어

- **Module**: 브라우저가 실행 가능한 코드로 컴파일한 WebAssembly 바이너리. 상태가 없다.
- **Memory**: Wasm이 읽고 쓰는 선형 바이트 버퍼.
- **Table**: 함수 참조처럼 Memory에 날바이트로 둘 수 없는 참조의 배열.
- **Instance**: Module과 실행 중 상태(Memory, Table, import)를 묶은 것.
- **Export**: JavaScript가 호출할 수 있게 모듈이 내보내는 함수.
- **WAT**: 사람이 읽고 고칠 수 있는 Wasm 텍스트 형식. 바이너리와 1:1로 대응한다.
- **Emscripten**: C/C++를 Wasm으로 옮길 때 쓰는 툴체인. 필요한 JavaScript 접착 코드도 만든다.

## MDN이 보여 주는 하위 구역

도착 페이지는 **Guides**, **API reference**, **Examples**이다.

### Guides

허브는 가이드가 고수준 개념, 언어별 컴파일, 텍스트 형식, 실행 방법을 다룬다고만 적는다. [WebAssembly guides](https://developer.mozilla.org/en-US/docs/WebAssembly/Guides)가 실제로 나열한 항목은 다음과 같다.

- WebAssembly concepts

#### Compiling WebAssembly

- Compiling a new C/C++ module to WebAssembly
- Compiling an existing C module to WebAssembly
- Compiling from Rust to WebAssembly

#### WebAssembly language guide

- Understanding WebAssembly text format
- Converting WebAssembly text format to binary
- Exported WebAssembly functions
- WebAssembly JavaScript builtins
- WebAssembly Imported global string constants

#### JavaScript API guide

- Using the WebAssembly JavaScript API
- Loading and running WebAssembly code

### API reference

허브가 나눈 네 구역:

- WebAssembly JavaScript API
- WebAssembly value types
- WebAssembly definitions
- WebAssembly instructions

[WebAssembly reference](https://developer.mozilla.org/en-US/docs/WebAssembly/Reference)는 Instructions를 더 나눈다.

- WebAssembly control flow instructions
- WebAssembly memory instructions
- WebAssembly numeric instructions
- WebAssembly reference instructions
- WebAssembly SIMD instructions
- WebAssembly table instructions
- WebAssembly variable instructions

JavaScript 쪽 입구는 `WebAssembly` 네임스페이스다. 모듈을 불러오는 대표 함수가 `WebAssembly.instantiate()`와 `WebAssembly.instantiateStreaming()`이다.

### Examples

레퍼런스의 라이브 예와 webassembly-examples 저장소를 가리킨다.

## 짧은 예

`.wasm`을 받아 인스턴스화한 뒤, 내보낸 함수를 호출한다. [WebAssembly](https://developer.mozilla.org/en-US/docs/WebAssembly/Reference/JavaScript_interface)

```js
const importObject = {
  my_namespace: { imported_func: (arg) => console.log(arg) },
};

WebAssembly.instantiateStreaming(fetch("simple.wasm"), importObject).then(
  (obj) => obj.instance.exports.exported_func(),
);
```

JavaScript가 다운로드와 컴파일을 맡고, Wasm은 내보낸 함수로 계산을 한다.
