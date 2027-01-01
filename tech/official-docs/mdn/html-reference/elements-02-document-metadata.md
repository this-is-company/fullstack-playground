# HTML 요소: Document metadata

MDN [HTML elements reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)의 **Document metadata** 묶음이다. 메타데이터는 페이지에 대한 정보다. 스타일, 스크립트, 검색 엔진과 브라우저가 페이지를 다루는 데 쓰는 데이터가 여기에 속한다. 스타일과 스크립트는 문서 안에 직접 적어도 되고, 다른 파일로 연결해도 된다.

이 파일의 요소 수: 6

목록으로 돌아가기: [00-index.md](00-index.md)

## `<base>` — 상대 URL의 기준 주소

문서 안의 모든 상대 URL에 쓸 기준 URL을 지정한다. 한 문서에는 이 요소를 하나만 둘 수 있다.

**속성.** 기준 주소는 `href`로 적는다. 링크를 열 기본 위치는 `target`으로 정할 수 있다. 두 속성 모두 속성 목록에 `<base>`의 속성으로 올라 있다.

**예시.**

```html
<base href="https://example.com/docs/" target="_blank">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/base](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/base)

## `<head>` — 기계가 읽는 문서 정보

문서의 제목, 스크립트, 스타일시트처럼 기계가 읽는 메타데이터를 담는다. 화면에 보이는 본문은 `<body>`에 둔다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<head>
  <title>장바구니</title>
</head>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/head](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/head)

## `<link>` — 외부 자원과의 관계

현재 문서와 외부 자원의 관계를 지정한다. CSS를 연결할 때 가장 많이 쓰고, 파비콘이나 모바일 홈 화면 아이콘을 지정할 때도 쓴다.

**속성.** 자원 주소는 `href`, 관계의 종류는 `rel`이다. 불러올 내용의 종류는 `as`, 적용할 매체는 `media`, 연결 문서의 언어는 `hreflang`이다. 아이콘 크기는 `sizes`로 적을 수 있다.

**예시.**

```html
<link rel="stylesheet" href="/app.css">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/link](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/link)

## `<meta>` — 다른 메타 요소로 표현하지 못하는 정보

`<base>`, `<link>`, `<script>`, `<style>`, `<title>`로 표현할 수 없는 메타데이터를 나타낸다. 문자 인코딩, 뷰포트, 설명 같은 값을 적을 때 쓴다.

**속성.** 문자 인코딩은 `charset`이다. 프라그마 지시어는 `http-equiv`, 그 값은 `content`다. 이름 있는 메타데이터는 `name`과 `content`의 쌍으로 적는다.

**예시.**

```html
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta)

## `<style>` — 문서 안의 CSS

문서 전체 또는 일부에 적용할 스타일 정보를 담는다. 내용은 CSS이며, 이 요소가 들어 있는 문서의 내용에 적용된다.

**속성.** 스타일을 적용할 매체는 `media`로 제한할 수 있다. 속성 목록은 `<style>`의 `type`도 적고 있다.

**예시.**

```html
<style>
  body { margin: 0; }
</style>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/style](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/style)

## `<title>` — 문서 제목

브라우저 제목 표시줄이나 탭에 보이는 문서 제목을 정의한다. 안에는 텍스트만 둔다. 태그를 넣어도 글자로 취급된다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<title>주문 내역</title>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/title](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/title)
