# Using web workers

드롭다운 표기는 Using web workers다. 가이드 문서 제목은 Using Web Workers다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers)

API 개요: [Web Workers API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API)

## 목적

웹 콘텐츠가 백그라운드 스레드에서 스크립트를 실행하는 간단한 수단이다. 워커 스레드는 사용자 인터페이스를 방해하지 않고 작업을 할 수 있다. `fetch()`나 `XMLHttpRequest`로 네트워크 요청도 할 수 있다. 만들어진 워커는 메시지 이벤트로 자신을 만든 JavaScript와 메시지를 주고받는다.

워커는 `Worker()` 같은 생성자로 만들며, 워커 스레드에서 실행할 JavaScript 파일을 지정한다. 워커는 현재 window와 다른 전역 맥락에서 돈다. 워커 안에서 `window`로 현재 전역을 가리키면 오류가 나고, 대신 `self`를 쓴다.

전용 워커의 맥락은 `DedicatedWorkerGlobalScope`다. 전용 워커는 처음 만든 스크립트만 접근할 수 있고, 공유 워커는 여러 스크립트가 접근할 수 있다. 공유 워커의 전역은 `SharedWorkerGlobalScope`다.

워커 안에서는 DOM을 직접 조작할 수 없고, `window`의 일부 기본 메서드와 속성도 쓸 수 없다. 그래도 WebSocket, IndexedDB처럼 window 아래에 있는 많은 기능은 쓸 수 있다. 데이터는 `postMessage()`로 보내고 `onmessage`로 받는다. 메시지는 공유되지 않고 복사된다. 워커는 부모 페이지와 같은 origin에 있는 새 워커를 다시 만들 수 있다.

## 주요 용어

- **Worker()**: 전용 워커를 만든다. 번들러를 쓸 때는 `new URL("worker.js", import.meta.url)`처럼 현재 스크립트 기준 URL을 넘기라고 가이드가 안내한다.
- **postMessage()**: 메인 스레드와 워커가 메시지를 보낸다. 메인 스크립트에서는 Worker 객체에 달고, 워커 안에서는 전역이 워커이므로 바로 호출한다.
- **onmessage**: 메시지를 받았을 때 실행된다. 내용은 이벤트 객체의 `data`에 있다.
- **terminate()**: 메인 스레드에서 실행 중인 워커를 즉시 끝낸다.
- **기능 감지**: `window.Worker`가 있는지 확인한 뒤 워커를 만든다.
- **SharedWorker**: 여러 탐색 맥락에서 접근하는 워커. 가이드의 다른 절에서 다룬다.
- 서비스 워커는 웹 워커의 한 종류이지만, 이 가이드는 전용 워커와 공유 워커를 중심으로 소개한다.

## 짧은 예시

가이드의 기본 전용 워커 예시는 두 수를 워커로 보내 곱한 결과를 돌려받는다. 아래는 그 메시지 흐름만 짧게 줄인 것이다.

메인 스크립트:

```js
const myWorker = new Worker("worker.js");
myWorker.postMessage([2, 3]);
myWorker.onmessage = (event) => {
  console.log(event.data);
};
```

`worker.js`:

```js
onmessage = (event) => {
  postMessage(event.data[0] * event.data[1]);
};
```

워커 스크립트 경로는 HTML 페이지 기준이다. 번들러를 쓰면 가이드가 안내한 `import.meta.url` 방식을 확인한다.
