# HTML 요소: Scripting

MDN [HTML elements reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)의 **Scripting** 묶음이다. 동적 콘텐츠와 웹 앱을 만들기 위해 HTML은 스크립트 언어를 지원한다. 가장 널리 쓰이는 언어는 JavaScript다.

이 파일의 요소 수: 3

목록으로 돌아가기: [00-index.md](00-index.md)

## `<canvas>` — 스크립트로 그리는 그림판

Canvas scripting API 또는 WebGL API로 그래픽과 애니메이션을 그리는 컨테이너다.

**속성.** 그림판 크기는 `width`와 `height`다. 속성 목록이 `<canvas>`를 두 속성의 적용 요소로 적는다.

**예시.**

```html
<canvas id="chart" width="300" height="150"></canvas>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/canvas](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/canvas)

## `<noscript>` — 스크립트를 쓸 수 없을 때 넣을 HTML

페이지의 스크립트 종류를 지원하지 않거나 브라우저에서 스크립트가 꺼져 있을 때 넣을 HTML 구역을 정의한다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<noscript>이 페이지는 스크립트가 필요합니다.</noscript>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/noscript](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/noscript)

## `<script>` — 실행 코드 또는 데이터

실행할 코드나 데이터를 넣는다. 보통 JavaScript를 넣거나 가리킬 때 쓴다. WebGL의 GLSL, JSON 같은 다른 언어에도 쓸 수 있다.

**속성.** 외부 파일은 `src`다. 비동기 실행은 `async`, 파싱이 끝난 뒤 실행은 `defer`다. 모듈 여부는 `type`, 교차 출처는 `crossorigin`, 무결성 해시는 `integrity`, 가져오기 우선순위는 `fetchpriority`, 리퍼러 정책은 `referrerpolicy`다. 오래된 `language`는 스크립트 언어를 적던 속성이다.

**예시.**

```html
<script src="/app.js" defer></script>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script)
