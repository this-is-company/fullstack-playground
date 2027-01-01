# HTML 요소: Web Components

MDN [HTML elements reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)의 **Web Components** 묶음이다. Web Components는 사용자 정의 요소를 보통 HTML처럼 만들고 쓰게 하는 HTML 관련 기술이다. 표준 HTML 요소의 사용자 정의 버전도 만들 수 있다.

이 파일의 요소 수: 2

목록으로 돌아가기: [00-index.md](00-index.md)

## `<slot>` — 웹 컴포넌트의 끼워 넣는 자리

Web Components 기술의 일부다. 웹 컴포넌트 안에서 작성자가 넣은 마크업으로 채울 수 있는 자리 표시자다. 서로 다른 DOM 트리를 만들어 함께 보여 주게 한다.

**속성.** 슬롯 이름은 요소의 `name`으로 정하고, 채워 넣을 쪽은 전역 속성 `slot`으로 맞춘다. 목록 페이지 설명은 자리 표시자라는 역할만 적는다.

**예시.**

```html
<!-- 섀도 트리 안 -->
<slot name="title"></slot>
<!-- 쓰는 쪽 -->
<span slot="title">상품명</span>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/slot](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/slot)

## `<template>` — 바로 그리지 않는 HTML 보관

페이지를 불러올 때 바로 그리지 않고, 나중에 실행 중에 JavaScript로 만들어 쓸 HTML을 담는 장치다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<template id="row">
  <li>항목</li>
</template>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/template](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/template)
