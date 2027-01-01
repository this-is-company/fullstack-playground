# HTML DOM API

MDN: [https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API)

## 목적

각 HTML 요소의 기능을 정의하는 인터페이스와, 그 요소들이 기대는 보조 타입·인터페이스로 이루어진다. 문서가 드는 기능 영역은 다음과 같다.

- DOM을 통한 HTML 요소 접근과 제어
- 폼 데이터 접근과 조작
- 2D 이미지와 `<canvas>` 맥락과의 상호작용
- `<audio>`, `<video>`에 연결된 미디어 관리
- 웹 페이지에서의 드래그 앤 드롭
- 브라우저 탐색 기록 접근
- Web Components, Web Storage, Web Workers, WebSocket, Server-sent events 같은 다른 API를 잇는 인터페이스

이 문서 자체는 HTML 요소와 맞닿는 부분에 초점을 둔다. 드래그 앤 드롭, WebSocket, Web Storage 같은 영역은 해당 API 문서에서 다룬다고 밝힌다. HTML DOM 기능은 웹 개발에서 가장 자주 쓰는 API에 속하며, 아주 단순한 앱이 아니면 일부를 쓴다고 적혀 있다.

## 주요 용어

- **Document**: 문서를 나타내는 인터페이스. HTML 명세가 쿠키, 로드 위치, 포커스, 문서 이벤트 같은 브라우저용 정보를 더한다.
- **Node**: 문서 안의 기본 기록. 요소나 텍스트 노드가 여기에 속한다. 노드를 만들고 지우고 정리하는 속성과 메서드를 제공한다.
- **Element**: 화면에 보일 수 있는 내용을 나타내는 노드. HTML 또는 SVG 같은 XML 어휘의 요소 하나를 나타낸다.
- **HTMLElement**: HTML 요소에 맞게 Element를 넓힌 인터페이스. `hidden`, `innerText` 같은 HTML 공통 기능을 더한다. 모든 구체 요소 클래스가 여기서 갈라진다.
- **HTMLCanvasElement**: `<canvas>`를 나타낸다. `height`, `getContext()`처럼 캔버스 전용 기능을 더한다.
- **HTMLMediaElement**: `<audio>`와 `<video>`가 공유하는 미디어 기능. `HTMLAudioElement`와 `HTMLVideoElement`의 공통 기반이다.
- **EventTarget**: 클릭 같은 이벤트를 받고 처리하는 능력. 요소는 이 인터페이스를 상속한다.
- 대부분의 인터페이스는 HTML 요소 하나, 또는 비슷한 요소 묶음과 거의 일대일로 대응한다. 창과 브라우저 상태를 다루는 `Window`, `Navigator`, `BarProp`도 이 문서의 관련 인터페이스에 나온다.

상속의 한 예로, `<a>`는 `HTMLAnchorElement`이고, 그 위에 `HTMLElement`, `Element`, `Node`, `EventTarget`의 속성과 메서드도 함께 가진다.

## 짧은 예시

버튼 요소는 `HTMLButtonElement`다. 아래는 문서가 설명한 “요소를 DOM에서 찾아 그 요소의 기능을 쓴다”는 흐름의 짧은 형태다.

```js
const button = document.querySelector("button");
if (button) {
  button.disabled = true;
}
```

`querySelector`는 맞는 요소가 없으면 `null`을 돌려주므로, 바로 속성을 쓰기 전에 확인한다.
