# HTML 요소: Text content

MDN [HTML elements reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)의 **Text content** 묶음이다. 텍스트 내용 요소는 `<body>` 안의 블록이나 구역을 정리한다. 접근성과 검색에 중요하며, 그 내용의 목적이나 구조를 밝힌다.

이 파일의 요소 수: 14

목록으로 돌아가기: [00-index.md](00-index.md)

## `<blockquote>` — 긴 인용

둘러싼 글이 긴 인용임을 나타낸다. 보통 들여쓰기로 보인다. 인용 출처의 URL은 `cite` 속성에, 출처를 글로 적을 때는 `<cite>` 요소에 둔다.

**속성.** 출처 URL은 `cite`다.

**예시.**

```html
<blockquote cite="https://example.com/speech">
  <p>기록은 짧게 남긴다.</p>
</blockquote>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/blockquote](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/blockquote)

## `<dd>` — 설명 목록의 설명

설명 목록 `<dl>`에서 바로 앞 용어 `<dt>`의 설명, 정의, 값을 제공한다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<dl>
  <dt>SKU</dt>
  <dd>재고 관리 번호</dd>
</dl>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dd](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dd)

## `<div>` — 의미 없는 흐름 내용 상자

흐름 내용을 담는 일반 상자다. CSS로 스타일이나 레이아웃을 주기 전에는 내용이나 배치에 영향을 주지 않는다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다. 스타일을 고를 때는 전역 속성 `class`와 `id`를 쓴다.

**예시.**

```html
<div class="card">상품 요약</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div)

## `<dl>` — 설명 목록

용어 `<dt>`와 설명 `<dd>`의 묶음을 담는 설명 목록이다. 용어집이나 키-값 메타데이터를 보여 줄 때 쓴다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<dl>
  <dt>상태</dt>
  <dd>배송 중</dd>
</dl>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dl](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dl)

## `<dt>` — 설명 목록의 용어

설명 목록의 용어를 지정한다. 반드시 `<dl>` 안에 둔다. 보통 바로 뒤에 `<dd>`가 온다. `<dt>`가 연달아 있으면, 그다음 `<dd>` 하나가 그 용어들을 함께 설명한다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<dl>
  <dt>너비</dt>
  <dt>폭</dt>
  <dd>가로 길이</dd>
</dl>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dt](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dt)

## `<figcaption>` — figure의 설명

부모 `<figure>`의 나머지 내용을 설명하는 캡션이나 범례를 나타낸다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<figure>
  <img src="chart.png" alt="월별 주문 수">
  <figcaption>1월부터 3월까지의 주문 수</figcaption>
</figure>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/figcaption](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/figcaption)

## `<figure>` — 캡션을 붙일 수 있는 독립 내용

선택적으로 캡션을 붙일 수 있는 자기완결 내용을 나타낸다. 캡션은 `<figcaption>`이다. 그림, 캡션, 내용은 하나의 단위로 참조된다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<figure>
  <img src="map.png" alt="매장 위치">
</figure>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/figure](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/figure)

## `<hr>` — 주제의 전환

문단 수준 요소 사이의 주제 전환을 나타낸다. 이야기의 장면이 바뀌거나 구역 안에서 화제가 바뀔 때 쓴다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다. 속성 목록은 오래된 `align`, `color`가 이 요소에 쓰였다고 적는다.

**예시.**

```html
<p>앞 이야기</p>
<hr>
<p>다음 장면</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/hr](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/hr)

## `<li>` — 목록의 한 항목

목록의 한 항목이다. 부모는 순서 있는 목록 `<ol>`, 순서 없는 목록 `<ul>`, 또는 `<menu>`여야 한다. 메뉴와 순서 없는 목록에서는 보통 글머리표가 붙고, 순서 있는 목록에서는 숫자나 글자 같은 증가하는 표시가 붙는다.

**속성.** 순서 있는 목록 안에서 항목의 번호를 지정할 때는 `value`를 쓴다. 속성 목록이 `<li>`를 `value`의 적용 요소로 적는다.

**예시.**

```html
<ol>
  <li>장바구니</li>
  <li>결제</li>
</ol>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/li](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/li)

## `<menu>` — 의미상 ul의 대안인 목록

`<ul>`의 의미상 대안이다. 브라우저는 접근성 트리에서도 `<ul>`과 같게 다룬다. `<li>`로 나타내는 순서 없는 항목 목록이다.

**속성.** 속성 목록은 `<menu>`를 `type`의 적용 요소로 적는다.

**예시.**

```html
<menu>
  <li>복사</li>
  <li>붙여넣기</li>
</menu>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/menu](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/menu)

## `<ol>` — 순서가 있는 목록

항목의 순서가 있는 목록이다. 보통 번호 목록으로 보인다.

**속성.** 첫 번호가 1이 아니면 `start`를 쓴다. 내림차순이면 `reversed`를 쓴다. 번호 종류는 `type`으로 정할 수 있다.

**예시.**

```html
<ol start="3" reversed>
  <li>셋째</li>
  <li>둘째</li>
</ol>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ol](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ol)

## `<p>` — 문단

문단을 나타낸다. 화면에서는 보통 빈 줄이나 첫 줄 들여쓰기로 이웃 블록과 나뉜다. HTML 문단은 이미지나 폼 필드처럼 서로 관련된 내용의 구조적 묶음일 수도 있다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<p>결제가 완료되었습니다.</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/p](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/p)

## `<pre>` — 미리 형식을 맞춘 글

HTML 파일에 적은 그대로 보여 줄 미리 형식 텍스트다. 보통 고정폭 글꼴로 보이고, 안의 공백도 적은 그대로 표시된다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<pre>이름    수량
연필    2</pre>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/pre](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/pre)

## `<ul>` — 순서 없는 목록

항목의 순서가 없는 목록이다. 보통 글머리표 목록으로 보인다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<ul>
  <li>공책</li>
  <li>펜</li>
</ul>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ul](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ul)
