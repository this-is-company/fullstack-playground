# HTML 속성 목록

출처는 MDN [HTML attribute reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes)다. 2027-01-01에 연 페이지의 속성 표에 있는 이름을 빠짐없이 옮겼다. 표의 행은 **126**개이고, 이름도 126개다.

각 항목의 적용 요소는 그 표의 Elements 칸을 따른다. 전역 속성으로 표시된 이름은 [global-attributes.md](global-attributes.md)에도 있다. 전역 속성 페이지에만 있고 이 표에는 없는 이름은 전역 속성 파일에만 적는다.

표의 설명 칸이 비어 있던 이름은 `dirname`, `itemprop`, `shape`, `sizes`, `span`, `srcdoc`, `srclang`, `step`, `summary`, `usemap`이다. 이 열 개는 목록이 가리키는 문서를 열어 요지를 적었다. 그중 `shape`, `sizes`, `span`, `usemap`의 개별 속성 문서는 작성되지 않아 404였다.

목록으로 돌아가기: [00-index.md](00-index.md)

## 속성 표에 나온 126개

## `accept`

**적용 요소.** <form>, <input>

서버가 받는 형식의 목록이다. 보통 파일 형식을 적는다.

**예시.**

```html
<input type="file" accept="image/png,image/jpeg">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/accept](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/accept)

## `accept-charset`

**적용 요소.** <form>

폼 제출에 쓸 문자 집합이다. 값을 적는다면 반드시 `UTF-8`이어야 한다.

**예시.**

```html
<form accept-charset="UTF-8"></form>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form#accept-charset](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form#accept-charset)

## `accesskey`

**적용 요소.** Global attribute

요소를 활성화하거나 초점을 옮기는 키보드 단축키다. 전역 속성이다.

**예시.**

```html
<button accesskey="s">저장</button>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/accesskey](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/accesskey)

## `action`

**적용 요소.** <form>

폼으로 제출한 정보를 처리하는 프로그램의 URI다.

**예시.**

```html
<form action="/orders" method="post"></form>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form#action](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form#action)

## `align`

**적용 요소.** <caption>, <col>, <colgroup>, <hr>, <iframe>, <img>, <table>, <tbody>, <td>, <tfoot>, <th>, <thead>, <tr>

요소의 가로 정렬을 지정한다. 목록 행에 폐기 표시가 있다.

속성 목록 행에 개별 문서 링크가 없다. `/Attributes/align`은 404였다.

이 행에는 MDN의 폐기 표시가 있다.

속성 표의 이 행에는 문서 링크가 없다.

**예시.**

```html
<img src="a.png" alt="" align="left">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes)

## `allow`

**적용 요소.** <iframe>

iframe에 적용할 기능 정책을 지정한다.

**예시.**

```html
<iframe src="/map" allow="fullscreen" title="지도"></iframe>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe#allow](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe#allow)

## `alpha`

**적용 요소.** <input>

`type="color"` 입력에서 색의 불투명도까지 고르게 한다.

**예시.**

```html
<input type="color" alpha>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/color#alpha](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/color#alpha)

## `alt`

**적용 요소.** <area>, <img>, <input>

이미지를 표시할 수 없을 때 보여 줄 대체 텍스트다.

목록의 링크는 아직 작성되지 않은 문서로 표시되어 있고, 해당 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<img src="logo.png" alt="상점 로고">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/alt](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/alt)

## `aria-*`

**적용 요소.** All elements

접근성 트리에서 요소의 상태나 속성을 바꾼다. 어떤 요소에 쓸 수 있는지는 개별 ARIA 속성에 따라 다르다. 목록은 모든 요소에 해당한다고 적는다.

개별 `aria-*` 이름은 이 속성 목록에 하나씩 올라 있지 않다. 전체 이름은 ARIA 속성 레퍼런스에 있다.

**예시.**

```html
<div role="status" aria-live="polite">저장됨</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes)

## `as`

**적용 요소.** <link>

link가 불러오는 내용의 종류를 지정한다.

**예시.**

```html
<link rel="preload" href="/app.js" as="script">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/link#as](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/link#as)

## `async`

**적용 요소.** <script>

스크립트를 비동기로 실행한다.

**예시.**

```html
<script src="/ads.js" async></script>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script#async](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script#async)

## `autocapitalize`

**적용 요소.** Global attribute

사용자가 입력한 글을 자동으로 대문자로 바꿀지 정한다. 전역 속성이다.

**예시.**

```html
<input autocapitalize="words" name="name">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/autocapitalize](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/autocapitalize)

## `autocomplete`

**적용 요소.** <form>, <input>, <select>, <textarea>

이 폼의 컨트롤 값을 브라우저가 기본적으로 자동 완성해도 되는지 나타낸다.

**예시.**

```html
<input name="email" autocomplete="email">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete)

## `autoplay`

**적용 요소.** <audio>, <video>

오디오나 비디오를 가능한 한 바로 재생한다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<video src="clip.mp4" autoplay muted></video>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autoplay](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autoplay)

## `background`

**적용 요소.** <body>, <table>, <td>, <th>

이미지 파일의 URL을 지정한다. MDN은 브라우저와 메일 클라이언트가 아직 지원할 수 있어도 폐기된 속성이며, CSS `background-image`를 쓰라고 적는다.

속성 목록 행에 개별 문서 링크가 없다. `/Attributes/background`는 404였다.

속성 표의 이 행에는 문서 링크가 없다.

**예시.**

```html
<body background="bg.png">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes)

## `bgcolor`

**적용 요소.** <body>, <col>, <colgroup>, <marquee>, <table>, <tbody>, <tfoot>, <td>, <th>, <tr>

요소의 배경색이다. MDN은 레거시 속성이며 CSS `background-color`를 쓰라고 적는다.

속성 목록 행에 개별 문서 링크가 없다. `/Attributes/bgcolor`는 404였다.

속성 표의 이 행에는 문서 링크가 없다.

**예시.**

```html
<table bgcolor="#ffffff"></table>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes)

## `border`

**적용 요소.** <img>, <object>, <table>

테두리 너비다. MDN은 레거시 속성이며 CSS `border`를 쓰라고 적는다.

속성 목록 행에 개별 문서 링크가 없다. `/Attributes/border`는 404였다.

속성 표의 이 행에는 문서 링크가 없다.

**예시.**

```html
<img src="a.png" alt="" border="0">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes)

## `capture`

**적용 요소.** <input>

Media Capture 명세에서 온 속성으로, 새 파일을 촬영해 받을 수 있음을 지정한다.

**예시.**

```html
<input type="file" accept="image/*" capture>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/capture](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/capture)

## `charset`

**적용 요소.** <meta>

페이지 또는 스크립트의 문자 인코딩을 선언한다.

**예시.**

```html
<meta charset="utf-8">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta#charset](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta#charset)

## `checked`

**적용 요소.** <input>

페이지를 불러올 때 요소가 선택된 상태여야 하는지 나타낸다.

**예시.**

```html
<input type="checkbox" checked>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#checked](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#checked)

## `cite`

**적용 요소.** <blockquote>, <del>, <ins>, <q>

인용이나 변경의 출처를 가리키는 URI를 담는다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<blockquote cite="https://example.com/a"><p>인용</p></blockquote>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/cite](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/cite)

## `class`

**적용 요소.** Global attribute

공통 속성을 가진 요소를 CSS로 꾸밀 때 자주 쓴다. 전역 속성이다.

**예시.**

```html
<p class="note">안내</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/class](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/class)

## `color`

**적용 요소.** <font>, <hr>

이름 있는 색 또는 `#RRGGBB` 형식의 색으로 글자 색을 정한다. MDN은 레거시 속성이며 CSS `color`를 쓰라고 적는다.

속성 목록 행에 개별 문서 링크가 없다. `/Attributes/color`는 404였다.

속성 표의 이 행에는 문서 링크가 없다.

**예시.**

```html
<font color="#333333">글</font>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes)

## `colorspace`

**적용 요소.** <input>

`type="color"` 입력이 쓰는 색 공간을 정의한다.

**예시.**

```html
<input type="color" colorspace="display-p3">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/color#colorspace](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/color#colorspace)

## `cols`

**적용 요소.** <textarea>

textarea의 칸 수를 정의한다.

**예시.**

```html
<textarea cols="40" rows="4"></textarea>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/textarea#cols](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/textarea#cols)

## `colspan`

**적용 요소.** <td>, <th>

칸이 가로로 몇 열을 차지하는지 정의한다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<td colspan="2">합계</td>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/colspan](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/colspan)

## `content`

**적용 요소.** <meta>

문맥에 따라 `http-equiv` 또는 `name`과 짝을 이루는 값이다.

**예시.**

```html
<meta name="description" content="주문 안내">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/content](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/content)

## `contenteditable`

**적용 요소.** Global attribute

요소의 내용을 편집할 수 있는지 나타낸다. 전역 속성이다.

**예시.**

```html
<p contenteditable="true">고쳐 보세요</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/contenteditable](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/contenteditable)

## `controls`

**적용 요소.** <audio>, <video>

브라우저가 사용자에게 재생 컨트롤을 보여 줄지 나타낸다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<audio src="a.mp3" controls></audio>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/controls](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/controls)

## `coords`

**적용 요소.** <area>

핫스팟 영역의 좌표를 지정하는 값의 집합이다.

**예시.**

```html
<area shape="rect" coords="0,0,40,20" href="/a" alt="A">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/area#coords](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/area#coords)

## `crossorigin`

**적용 요소.** <audio>, <img>, <link>, <script>, <video>

요소가 교차 출처 요청을 어떻게 다루는지 정한다.

**예시.**

```html
<img src="https://cdn.example/a.png" alt="" crossorigin="anonymous">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/crossorigin](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/crossorigin)

## `csp`

**적용 요소.** <iframe>

삽입된 문서가 스스로 지키기로 해야 하는 Content Security Policy를 지정한다.

목록의 링크는 HTML 요소 페이지가 아니라 `HTMLIFrameElement.csp` API 문서로 간다.

**예시.**

```html
<iframe src="/app" csp="default-src 'self'" title="앱"></iframe>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/API/HTMLIFrameElement/csp](https://developer.mozilla.org/en-US/docs/Web/API/HTMLIFrameElement/csp)

## `data`

**적용 요소.** <object>

자원의 URL을 지정한다.

**예시.**

```html
<object data="chart.svg" type="image/svg+xml"></object>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/object#data](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/object#data)

## `data-*`

**적용 요소.** Global attribute

HTML 요소에 사용자 정의 속성을 붙이게 한다. 전역 속성이다.

**예시.**

```html
<li data-sku="A-1">연필</li>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/data-*](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/data-*)

## `datetime`

**적용 요소.** <del>, <ins>, <time>

요소와 관련된 날짜와 시각을 나타낸다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<time datetime="2027-01-01">1월 1일</time>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/datetime](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/datetime)

## `decoding`

**적용 요소.** <img>

이미지를 디코딩하는 선호 방식을 나타낸다.

**예시.**

```html
<img src="a.png" alt="" decoding="async">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img#decoding](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img#decoding)

## `default`

**적용 요소.** <track>

사용자 설정이 다른 것을 가리키지 않으면 그 트랙을 켜야 함을 나타낸다.

**예시.**

```html
<track kind="subtitles" srclang="ko" src="ko.vtt" default>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/track#default](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/track#default)

## `defer`

**적용 요소.** <script>

페이지 파싱이 끝난 뒤 스크립트를 실행해야 함을 나타낸다.

**예시.**

```html
<script src="app.js" defer></script>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script#defer](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script#defer)

## `dir`

**적용 요소.** Global attribute

글 방향을 정의한다. 속성 목록은 허용 값을 `ltr`(왼쪽에서 오른쪽)과 `rtl`(오른쪽에서 왼쪽)로 적는다. 전역 속성 페이지는 `auto`도 적는다.

**예시.**

```html
<p dir="rtl">مرحبا</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/dir](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/dir)

## `dirname`

**적용 요소.** <input>, <textarea>

속성 목록의 설명 칸이 비어 있다. 개별 문서는 `<textarea>`와 여러 `<input>` 종류에 쓸 수 있고, 폼을 제출할 때 입력 글의 방향을 함께 보낸다고 설명한다.

설명은 목록이 아니라 개별 속성 문서에서 확인했다.

**예시.**

```html
<textarea name="comment" dirname="comment.dir"></textarea>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/dirname](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/dirname)

## `disabled`

**적용 요소.** <button>, <fieldset>, <input>, <optgroup>, <option>, <select>, <textarea>

사용자가 요소와 상호작용할 수 있는지 나타낸다.

**예시.**

```html
<button disabled>제출</button>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/disabled](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/disabled)

## `download`

**적용 요소.** <a>, <area>

하이퍼링크를 자원 내려받기에 쓴다는 것을 나타낸다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<a href="report.pdf" download>보고서</a>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/download](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/download)

## `draggable`

**적용 요소.** Global attribute

요소를 끌 수 있는지 정의한다. 전역 속성이다.

**예시.**

```html
<img src="a.png" alt="끌어 옮길 사진" draggable="true">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/draggable](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/draggable)

## `enctype`

**적용 요소.** <form>

`method`가 POST일 때 폼 데이터의 콘텐츠 형식을 정의한다.

**예시.**

```html
<form method="post" enctype="multipart/form-data"></form>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form#enctype](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form#enctype)

## `enterkeyhint`

**적용 요소.** <textarea>, contenteditable

가상 키보드의 Enter 키에 보여 줄 동작 이름이나 아이콘을 지정한다. 속성 목록은 `<textarea>`와 `contenteditable`에 쓴다고 적고, 전역 속성 페이지는 전역 속성으로 분류한다.

**예시.**

```html
<textarea enterkeyhint="send"></textarea>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/enterkeyhint](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/enterkeyhint)

## `elementtiming`

**적용 요소.** <img>, <image> elements inside an <svg>, poster images of <video> elements, elements which have a background-image, and elements containing text nodes, such as a <p>

`PerformanceObserver`가 `"element"` 종류로 추적하도록 요소를 표시한다. 자세한 내용은 `PerformanceElementTiming` 인터페이스에 있다.

**예시.**

```html
<img src="hero.jpg" alt="" elementtiming="hero">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/elementtiming](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/elementtiming)

## `fetchpriority`

**적용 요소.** <img>, <link>, <script>

페이지를 불러오는 이른 시점에 특정 이미지를 가져오는 일이, 브라우저가 짐작하는 우선순위보다 사용자 경험에 더 크거나 작은 영향을 준다는 신호다. 목록의 적용 요소는 `<img>`, `<link>`, `<script>`다.

**예시.**

```html
<img src="hero.jpg" alt="" fetchpriority="high">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/fetchpriority](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/fetchpriority)

## `for`

**적용 요소.** <label>, <output>

이 요소에 속하는 요소를 기술한다. `<label>`에서는 연결할 컨트롤의 id이고, `<output>`에서는 계산에 쓰인 입력의 id 목록이다.

**예시.**

```html
<label for="email">이메일</label>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/for](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/for)

## `form`

**적용 요소.** <button>, <fieldset>, <input>, <object>, <output>, <select>, <textarea>

요소를 소유하는 폼을 가리킨다. 값은 그 폼의 id다.

**예시.**

```html
<input form="order" name="qty">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/form](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/form)

## `formaction`

**적용 요소.** <input>, <button>

요소의 action을 나타내며, `<form>`에 정의된 action을 덮어쓴다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<button type="submit" formaction="/draft">임시 저장</button>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/formaction](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/formaction)

## `formenctype`

**적용 요소.** <button>, <input>

버튼이나 입력이 제출 버튼일 때 제출 인코딩을 정한다. 지정하면 폼 소유자의 `enctype`을 덮어쓴다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<button type="submit" formenctype="text/plain">보내기</button>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/formenctype](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/formenctype)

## `formmethod`

**적용 요소.** <button>, <input>

버튼이나 입력이 제출 버튼일 때 제출 메서드(`GET`, `POST` 등)를 정한다. 지정하면 폼 소유자의 `method`를 덮어쓴다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<button type="submit" formmethod="get">검색</button>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/formmethod](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/formmethod)

## `formnovalidate`

**적용 요소.** <button>, <input>

버튼이나 입력이 제출 버튼일 때, 제출하면서 폼을 검증하지 않게 하는 불리언 속성이다. 지정하면 폼 소유자의 `novalidate`를 덮어쓴다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<button type="submit" formnovalidate>검증 없이 저장</button>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/formnovalidate](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/formnovalidate)

## `formtarget`

**적용 요소.** <button>, <input>

버튼이나 입력이 제출 버튼일 때, 제출 응답을 보여 줄 탐색 맥락을 지정한다. 지정하면 폼 소유자의 `target`을 덮어쓴다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<button type="submit" formtarget="_blank">새 탭에서 보기</button>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/formtarget](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/formtarget)

## `headers`

**적용 요소.** <td>, <th>

이 요소에 적용되는 `<th>` 요소의 id 목록이다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<td headers="price">1200</td>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/headers](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/headers)

## `height`

**적용 요소.** <canvas>, <embed>, <iframe>, <img>, <input>, <object>, <video>

여기 적힌 요소의 높이를 지정한다. 다른 요소의 높이는 CSS `height`를 쓴다. MDN은 `<div>`처럼 일부 경우에는 레거시 속성이라고 적는다.

속성 목록 행에 개별 문서 링크가 없다. `/Attributes/height`는 404였다.

속성 표의 이 행에는 문서 링크가 없다.

**예시.**

```html
<img src="a.png" alt="" width="120" height="40">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes)

## `hidden`

**적용 요소.** Global attribute

해당 요소의 렌더링을 막는다. 자식 요소, 예를 들어 script 요소는 계속 활성일 수 있다. 전역 속성이다.

**예시.**

```html
<p hidden>나중에 보여 줄 안내</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/hidden](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/hidden)

## `high`

**적용 요소.** <meter>

높은 구간의 하한을 나타낸다.

**예시.**

```html
<meter min="0" max="10" high="8" value="9"></meter>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meter#high](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meter#high)

## `href`

**적용 요소.** <a>, <area>, <base>, <link>

연결된 자원의 URL이다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<a href="/help">도움말</a>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/href](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/href)

## `hreflang`

**적용 요소.** <a>, <link>

연결된 자원의 언어를 지정한다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<a href="/en" hreflang="en">English</a>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/hreflang](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/hreflang)

## `http-equiv`

**적용 요소.** <meta>

프라그마 지시어를 정의한다.

**예시.**

```html
<meta http-equiv="refresh" content="30">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/http-equiv](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/http-equiv)

## `id`

**적용 요소.** Global attribute

특정 요소를 CSS로 꾸밀 때 자주 쓴다. 값은 문서에서 유일해야 한다. 전역 속성이다.

**예시.**

```html
<h1 id="top">안내</h1>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/id](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/id)

## `integrity`

**적용 요소.** <link>, <script>

자원의 해시 하나 이상을 담는다. 공급망 공격으로 내용이 바뀌지 않았고, 개발자가 기대한 내용인지 확인하는 데 쓴다. Subresource Integrity를 가리킨다.

**예시.**

```html
<script src="app.js" integrity="sha384-..."></script>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/integrity](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/integrity)

## `inputmode`

**적용 요소.** <textarea>, contenteditable

요소나 그 내용을 편집하는 동안 사용자가 넣을 데이터 종류의 힌트다. 속성 목록은 `<textarea>`와 `contenteditable`을 적고, 전역 속성 페이지는 전역 속성으로 분류한다.

**예시.**

```html
<input inputmode="numeric" name="qty">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode)

## `ismap`

**적용 요소.** <img>

이미지가 서버 쪽 이미지 맵의 일부임을 나타낸다.

**예시.**

```html
<a href="/map"><img src="map.png" alt="지도" ismap></a>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img#ismap](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img#ismap)

## `itemprop`

**적용 요소.** Global attribute

속성 목록의 설명 칸이 비어 있다. 전역 속성 페이지는 항목에 속성을 더할 때 쓰며, `itemprop`은 이름과 값의 쌍이라고 설명한다.

설명은 목록이 아니라 전역 속성 페이지에서 확인했다.

**예시.**

```html
<span itemprop="name">연필</span>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/itemprop](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/itemprop)

## `kind`

**적용 요소.** <track>

텍스트 트랙의 종류를 지정한다.

**예시.**

```html
<track kind="captions" srclang="ko" src="ko.vtt">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/track#kind](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/track#kind)

## `label`

**적용 요소.** <optgroup>, <option>, <track>

요소의 사람이 읽을 수 있는 제목을 지정한다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<optgroup label="과일"><option>사과</option></optgroup>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/label](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/label)

## `lang`

**적용 요소.** Global attribute

요소에 쓰인 언어를 정의한다. 전역 속성이다.

**예시.**

```html
<p lang="en">Hello</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/lang](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/lang)

## `language`

**적용 요소.** <script>

요소에 쓰인 스크립트 언어를 정의한다. 목록 행에 폐기 표시가 있다.

이 행에는 MDN의 폐기 표시가 있다.

**예시.**

```html
<script language="javascript">...</script>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script#language](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script#language)

## `loading`

**적용 요소.** <img>, <iframe>

요소를 늦게 불러올지(`loading="lazy"`) 바로 불러올지(`loading="eager"`) 나타낸다.

속성 목록 행에 개별 문서 링크가 없다. `/Attributes/loading`은 404였다.

속성 표의 이 행에는 문서 링크가 없다.

**예시.**

```html
<img src="a.png" alt="" loading="lazy">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes)

## `list`

**적용 요소.** <input>

사용자에게 제안할 미리 정의된 선택지 목록을 가리킨다. 값은 `<datalist>`의 id다.

**예시.**

```html
<input list="cities" name="city">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#list](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#list)

## `loop`

**적용 요소.** <audio>, <marquee>, <video>

미디어가 끝났을 때 처음부터 다시 재생할지 나타낸다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<audio src="a.mp3" loop></audio>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/loop](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/loop)

## `low`

**적용 요소.** <meter>

낮은 구간의 상한을 나타낸다.

**예시.**

```html
<meter min="0" max="10" low="3" value="2"></meter>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meter#low](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meter#low)

## `max`

**적용 요소.** <input>, <meter>, <progress>

허용되는 최댓값을 나타낸다.

**예시.**

```html
<input type="number" max="10">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/max](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/max)

## `maxlength`

**적용 요소.** <input>, <textarea>

요소에 허용되는 최대 글자 수를 정의한다.

**예시.**

```html
<input name="code" maxlength="6">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/maxlength](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/maxlength)

## `minlength`

**적용 요소.** <input>, <textarea>

요소에 허용되는 최소 글자 수를 정의한다.

**예시.**

```html
<input name="code" minlength="6">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/minlength](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/minlength)

## `media`

**적용 요소.** <a>, <area>, <link>, <source>, <style>

연결된 자원이 어떤 매체를 위해 설계되었는지의 힌트를 지정한다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<link rel="stylesheet" href="print.css" media="print">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/media](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/media)

## `method`

**적용 요소.** <form>

폼을 제출할 때 쓸 HTTP 메서드를 정의한다. 기본값은 `GET`이고, `POST`도 쓸 수 있다.

**예시.**

```html
<form method="post" action="/orders"></form>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form#method](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form#method)

## `min`

**적용 요소.** <input>, <meter>

허용되는 최솟값을 나타낸다.

**예시.**

```html
<input type="number" min="1">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/min](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/min)

## `multiple`

**적용 요소.** <input>, <select>

속성 목록의 설명은 `email` 또는 `file` 입력에서 여러 값을 넣을 수 있는지 나타낸다고 적는다. 적용 요소 칸에는 `<input>`과 `<select>`가 함께 있다.

**예시.**

```html
<input type="file" multiple>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/multiple](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/multiple)

## `muted`

**적용 요소.** <audio>, <video>

페이지를 불러올 때 소리를 처음부터 끌지 나타낸다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<video src="clip.mp4" muted></video>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/muted](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/muted)

## `name`

**적용 요소.** <button>, <form>, <fieldset>, <iframe>, <input>, <object>, <output>, <select>, <textarea>, <map>, <meta>, <param>

요소의 이름이다. 예를 들어 서버가 폼 제출에서 필드를 구분할 때 쓴다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<input name="email">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/name](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/name)

## `novalidate`

**적용 요소.** <form>

제출할 때 폼을 검증하지 않아야 함을 나타낸다.

**예시.**

```html
<form novalidate></form>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form#novalidate](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form#novalidate)

## `open`

**적용 요소.** <details>, <dialog>

`<details>`에서는 내용이 지금 보이는지, `<dialog>`에서는 대화 상자가 활성이고 상호작용할 수 있는지를 나타낸다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<details open><summary>안내</summary><p>본문</p></details>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/open](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/open)

## `optimum`

**적용 요소.** <meter>

최적인 숫자 값을 나타낸다.

**예시.**

```html
<meter min="0" max="10" optimum="8" value="8"></meter>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meter#optimum](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meter#optimum)

## `pattern`

**적용 요소.** <input>

요소의 값을 검증할 정규 표현식을 정의한다.

**예시.**

```html
<input name="code" pattern="[0-9]{6}">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/pattern](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/pattern)

## `ping`

**적용 요소.** <a>, <area>

사용자가 하이퍼링크를 따라가면 알림을 보낼 URL의 공백 구분 목록이다.

**예시.**

```html
<a href="/out" ping="/log">나가기</a>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#ping](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#ping)

## `placeholder`

**적용 요소.** <input>, <textarea>

필드에 무엇을 넣을 수 있는지 사용자에게 힌트를 준다.

**예시.**

```html
<input name="q" placeholder="상품명">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/placeholder](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/placeholder)

## `playsinline`

**적용 요소.** <video>

비디오를 요소의 재생 영역 안에서, 즉 인라인으로 재생하라는 불리언 속성이다. 이 속성이 없다고 해서 항상 전체 화면으로 재생된다는 뜻은 아니다.

**예시.**

```html
<video src="clip.mp4" playsinline></video>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video#playsinline](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video#playsinline)

## `poster`

**적용 요소.** <video>

사용자가 재생하거나 탐색하기 전까지 보여 줄 포스터 프레임의 URL이다.

**예시.**

```html
<video src="clip.mp4" poster="cover.jpg"></video>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video#poster](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video#poster)

## `preload`

**적용 요소.** <audio>, <video>

자원 전체, 일부, 또는 아무것도 미리 받지 않을지를 나타낸다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<video src="clip.mp4" preload="metadata"></video>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/preload](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/preload)

## `readonly`

**적용 요소.** <input>, <textarea>

요소를 편집할 수 있는지 나타낸다.

**예시.**

```html
<input name="id" value="A-1" readonly>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/readonly](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/readonly)

## `referrerpolicy`

**적용 요소.** <a>, <area>, <iframe>, <img>, <link>, <script>

자원을 가져올 때 어떤 리퍼러를 보낼지 지정한다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<a href="https://example.com" referrerpolicy="no-referrer">이동</a>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/referrerpolicy](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/referrerpolicy)

## `rel`

**적용 요소.** <a>, <area>, <link>

링크 대상과 링크 객체 사이의 관계를 지정한다.

**예시.**

```html
<link rel="stylesheet" href="app.css">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel)

## `required`

**적용 요소.** <input>, <select>, <textarea>

이 요소를 반드시 채워야 하는지 나타낸다.

**예시.**

```html
<input name="email" required>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/required](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/required)

## `reversed`

**적용 요소.** <ol>

목록을 오름차순 대신 내림차순으로 보여 줄지 나타낸다.

**예시.**

```html
<ol reversed><li>셋째</li><li>둘째</li></ol>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ol#reversed](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ol#reversed)

## `role`

**적용 요소.** Global attribute

보조 기술이 쓸 명시적 역할을 요소에 정의한다. 전역 속성이다. 목록의 링크는 ARIA 역할 레퍼런스로 간다.

**예시.**

```html
<div role="navigation">...</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles)

## `rows`

**적용 요소.** <textarea>

텍스트 영역의 줄 수를 정의한다.

**예시.**

```html
<textarea rows="5"></textarea>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/textarea#rows](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/textarea#rows)

## `rowspan`

**적용 요소.** <td>, <th>

표의 칸이 세로로 몇 행을 차지하는지 정의한다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<td rowspan="2">공통</td>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rowspan](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rowspan)

## `sandbox`

**적용 요소.** <iframe>

iframe에 불러온 문서가 폼 제출이나 새 창 열기 같은 특정 기능을 쓰지 못하게 한다.

**예시.**

```html
<iframe src="/ad" sandbox title="광고"></iframe>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe#sandbox](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe#sandbox)

## `scope`

**적용 요소.** <th>

`<th>`로 정의한 머리글이 어떤 칸과 관련되는지 정의한다.

**예시.**

```html
<th scope="col">가격</th>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/th#scope](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/th#scope)

## `selected`

**적용 요소.** <option>

페이지를 불러올 때 선택되어 있을 값을 정의한다.

**예시.**

```html
<option selected>서울</option>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/option#selected](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/option#selected)

## `shape`

**적용 요소.** <a>, <area>

속성 목록의 설명 칸이 비어 있고, 개별 속성 문서는 작성되지 않았다. `<area>` 문서는 핫스팟의 모양이며 값은 `rect`, `circle`, `poly`, `default`라고 설명한다. `<a>` 문서는 이미지 맵 안의 링크 영역 모양이며, 이미지 맵에는 `<area>`를 쓰라고 적는다.

설명은 목록이 아니라 `<area>`와 `<a>` 문서에서 확인했다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<area shape="circle" coords="20,20,10" href="/a" alt="A">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/shape](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/shape)

## `size`

**적용 요소.** <input>, <select>

요소의 너비를 정의한다. `<input>`의 `type`이 `text` 또는 `password`이면 글자 수다. 목록 설명은 픽셀 너비라고 적고, `<select>`도 적용 요소에 있다.

**예시.**

```html
<input name="code" size="6">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/size](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/size)

## `sizes`

**적용 요소.** <link>, <img>, <source>

속성 목록의 설명 칸이 비어 있고, 개별 속성 문서는 작성되지 않았다. `<img>`와 `<picture>` 안의 `<source>`에서는 배치될 이미지 너비를 알려 주는 소스 크기 목록이다. `<link>`에서는 아이콘 자원의 크기를 정의하며, `rel`에 `icon` 등이 있을 때만 둔다.

설명은 목록이 아니라 `<img>`, `<source>`, `<link>` 문서에서 확인했다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<img src="a.png" alt="" srcset="a-400.png 400w" sizes="100vw">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/sizes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/sizes)

## `slot`

**적용 요소.** Global attribute

섀도 DOM 트리의 슬롯에 요소를 배정한다. 전역 속성이다.

**예시.**

```html
<span slot="title">제목</span>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/slot](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/slot)

## `span`

**적용 요소.** <col>, <colgroup>

속성 목록의 설명 칸이 비어 있고, 개별 속성 문서는 작성되지 않았다. `<col>`과 `<colgroup>` 문서는 이 요소가 연속으로 차지하는 열의 수이며, 1보다 큰 양의 정수이고 없으면 1이라고 설명한다. `<colgroup>` 안에 `<col>`이 있으면 `span`을 쓸 수 없다.

설명은 목록이 아니라 `<col>`과 `<colgroup>` 문서에서 확인했다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<col span="2">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/span](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/span)

## `spellcheck`

**적용 요소.** Global attribute

요소에 맞춤법 검사를 허용할지 나타낸다. 전역 속성이다.

**예시.**

```html
<textarea spellcheck="true"></textarea>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/spellcheck](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/spellcheck)

## `src`

**적용 요소.** <audio>, <embed>, <iframe>, <img>, <input>, <script>, <source>, <track>, <video>

넣을 콘텐츠의 URL이다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<img src="logo.png" alt="로고">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/src](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/src)

## `srcdoc`

**적용 요소.** <iframe>

속성 목록의 설명 칸이 비어 있다. `<iframe>` 문서는 넣을 인라인 HTML이며 `src`보다 우선한다고 설명한다. 내용은 doctype과 `<html>`, `<body>`를 포함한 완전한 문서 문법을 따르는 것이 좋지만, 대부분을 생략하고 본문만 남겨도 된다. 이 문서의 위치는 `about:srcdoc`이다.

설명은 목록이 아니라 `<iframe>` 문서에서 확인했다.

**예시.**

```html
<iframe srcdoc="<p>안녕</p>" title="인사"></iframe>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe#srcdoc](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe#srcdoc)

## `srclang`

**적용 요소.** <track>

속성 목록의 설명 칸이 비어 있다. `<track>` 문서는 트랙 텍스트 데이터의 언어이며 올바른 BCP 47 언어 태그여야 한다고 설명한다. `kind`가 `subtitles`이면 `srclang`을 반드시 정의한다.

설명은 목록이 아니라 `<track>` 문서에서 확인했다.

**예시.**

```html
<track kind="subtitles" srclang="ko" src="ko.vtt">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/track#srclang](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/track#srclang)

## `srcset`

**적용 요소.** <img>, <source>

반응형 이미지 후보 하나 이상이다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<img src="a.png" alt="" srcset="a-2x.png 2x">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/srcset](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/srcset)

## `start`

**적용 요소.** <ol>

첫 번호가 1이 아닐 때 그 첫 번호를 정의한다.

**예시.**

```html
<ol start="5"><li>다섯째</li></ol>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ol#start](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ol#start)

## `step`

**적용 요소.** <input>

속성 목록의 설명 칸이 비어 있다. 개별 문서는 값이 따라야 하는 간격의 숫자이거나 키워드 `any`라고 설명한다. `date`, `month`, `week`, `time`, `datetime-local`, `number`, `range` 같은 숫자 입력 종류에 유효하다.

설명은 목록이 아니라 개별 속성 문서에서 확인했다.

**예시.**

```html
<input type="number" step="2" min="0">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/step](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/step)

## `style`

**적용 요소.** Global attribute

이전에 정해진 스타일을 덮어쓰는 CSS 선언을 정의한다. 전역 속성이다.

**예시.**

```html
<p style="margin: 0">안내</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/style](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/style)

## `summary`

**적용 요소.** <table>

속성 목록의 설명 칸이 비어 있고, 행에 폐기 표시가 있다. `<table>` 문서는 표 내용을 요약하는 대체 텍스트이며, 폐기되었으니 `<caption>`을 쓰라고 설명한다.

설명은 목록이 아니라 `<table>` 문서에서 확인했다.

이 행에는 MDN의 폐기 표시가 있다.

**예시.**

```html
<table summary="분기 매출"><caption>분기 매출</caption></table>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/table#summary](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/table#summary)

## `tabindex`

**적용 요소.** Global attribute

브라우저의 기본 탭 순서를 덮어쓰고, 지정한 순서를 따르게 한다. 전역 속성이다.

**예시.**

```html
<div tabindex="0">초점 가능</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/tabindex](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/tabindex)

## `target`

**적용 요소.** <a>, <area>, <base>, <form>

`<a>`에서는 연결된 문서를 어디에 열지, `<form>`에서는 받은 응답을 어디에 보여 줄지 지정한다. 목록의 적용 요소에는 `<area>`와 `<base>`도 있다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<a href="/help" target="_blank">도움말</a>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/target](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/target)

## `title`

**적용 요소.** Global attribute

요소 위에 포인터를 올렸을 때 툴팁으로 보여 줄 글이다. 전역 속성이다.

**예시.**

```html
<abbr title="HyperText Markup Language">HTML</abbr>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/title](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/title)

## `translate`

**적용 요소.** Global attribute

페이지를 현지화할 때 요소의 속성 값과 자식 텍스트 노드의 값을 번역할지, 그대로 둘지 지정한다. 전역 속성이다.

**예시.**

```html
<p translate="no">Example Corp</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/translate](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/translate)

## `type`

**적용 요소.** <button>, <input>, <embed>, <object>, <ol>, <script>, <source>, <style>, <menu>, <link>

요소의 종류를 정의한다. 요소마다 값의 의미가 다르다. 예를 들어 `<input>`의 입력 종류, `<button>`의 동작, `<ol>`의 번호 모양, `<script>`의 스크립트 종류다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<input type="email" name="email">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/type](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/type)

## `usemap`

**적용 요소.** <img>, <input>, <object>

속성 목록의 설명 칸이 비어 있고, 개별 속성 문서는 작성되지 않았다. `<img>` 문서는 요소와 연결된 이미지 맵의 부분 URL이며 `#`으로 시작한다고 설명한다. `<img>`가 `<a>`나 `<button>` 안에 있으면 이 속성을 쓸 수 없다. `<object>` 문서도 `#` 뒤에 `<map>`의 이름을 붙인 참조라고 설명한다. `<input>` 요소 문서에는 `usemap`이 없고, `input type="image"` 문서가 이미지 맵 `<map>`의 이름이라고 적는다.

설명은 목록이 아니라 `<img>`, `<object>`, `input/image` 문서에서 확인했다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<img src="map.png" alt="지도" usemap="#shop">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/usemap](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/usemap)

## `value`

**적용 요소.** <button>, <data>, <input>, <li>, <meter>, <option>, <progress>, <param>

페이지를 불러올 때 요소에 표시될 기본값을 정의한다. 요소마다 값의 쓰임이 다르다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<input name="qty" value="1">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/value](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/value)

## `width`

**적용 요소.** <canvas>, <embed>, <iframe>, <img>, <input>, <object>, <video>

여기 적힌 요소의 너비를 정한다. 목록은 `<div>`처럼 다른 경우에는 레거시 속성이며 CSS `width`를 쓰라고 적는다.

목록의 링크 문서는 아직 작성되지 않았고 URL은 404였다.

MDN 목록은 이 이름의 문서를 아직 작성되지 않은 페이지로 표시한다.

**예시.**

```html
<img src="a.png" alt="" width="120">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/width](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/width)

## `wrap`

**적용 요소.** <textarea>

글을 줄바꿈할지 나타낸다.

**예시.**

```html
<textarea wrap="hard"></textarea>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/textarea#wrap](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/textarea#wrap)

## 폐기 또는 레거시로 표시된 속성

속성 페이지는 요소 페이지처럼 폐기 속성을 별도 표로 나누지는 않는다. 아래는 같은 표 안에서 MDN이 폐기 아이콘을 붙였거나, 설명에 obsolete, legacy, deprecated라고 적은 이름이다.

- `align`
- `background`
- `bgcolor`
- `border`
- `color`
- `height`
- `language`
- `summary`
- `width`

사이드바에는 `rel` 값 문서가 따로 있고, 그중 `prerender`에 폐기 표시가 있다. `prerender`는 속성 이름이 아니라 `rel`의 값이므로 위 126개에 넣지 않았다.

## 목록 페이지가 함께 설명하는 규칙

속성 페이지는 목록 아래에 세 가지를 더 설명한다.

**content attribute와 IDL attribute.** HTML의 많은 속성은 두 얼굴이 있다. content attribute는 HTML에 적는 속성이고 `setAttribute()`와 `getAttribute()`로 읽고 쓴다. 값은 항상 문자열이다. IDL attribute는 JavaScript 속성이며 `element.foo`처럼 읽고 쓴다. IDL 속성은 아래의 content attribute를 반영하되, 돌려주는 타입은 숫자나 불리언일 수 있다.

**boolean attribute.** `required`, `readonly`, `disabled`처럼 속성이 있으면 참이고 없으면 거짓인 속성이다. 값이 있으면 빈 문자열이거나 속성 이름과 대소문자만 다른 값이어야 한다. `checked="false"`처럼 적어도 속성이 있으므로 참으로 해석된다. 거짓을 나타내려면 속성을 빼야 한다.

**event handler attribute.** `onclick` 같은 전역 이벤트 핸들러도 내용 속성으로 적을 수 있다. MDN은 이 방식을 권하지 않는다. HTML과 JavaScript가 섞여 유지보수가 어려워지고, Content Security Policy가 실행을 막을 수 있다. 핸들러 이름은 [global-attributes.md](global-attributes.md)에 모두 적었다.
