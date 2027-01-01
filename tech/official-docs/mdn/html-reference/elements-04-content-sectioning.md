# HTML 요소: Content sectioning

MDN [HTML elements reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)의 **Content sectioning** 묶음이다. 내용 구역 요소는 문서 내용을 논리적인 덩어리로 나눈다. 머리글과 바닥글, 탐색, 제목으로 페이지의 큰 윤곽을 만든다.

이 파일의 요소 수: 16

목록으로 돌아가기: [00-index.md](00-index.md)

## `<address>` — 연락처 정보

둘러싼 HTML이 사람이나 조직의 연락처 정보임을 나타낸다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<address>문의: help@example.com</address>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/address](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/address)

## `<article>` — 독립적으로 떼어 낼 수 있는 글

문서, 페이지, 앱, 사이트 안의 자기완결적인 글을 나타낸다. 따로 배포하거나 다시 쓸 수 있는 내용이다. 포럼 글, 기사, 블로그 글, 상품 카드, 댓글, 위젯이 예다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<article>
  <h2>배송 안내</h2>
  <p>주문 다음 날 출발합니다.</p>
</article>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/article](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/article)

## `<aside>` — 본문과 간접적으로만 관련된 부분

문서의 주요 내용과 간접적으로만 관련된 부분을 나타낸다. 사이드바나 강조 상자로 자주 보여 준다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<aside>
  <p>관련 용어: 송장</p>
</aside>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/aside](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/aside)

## `<footer>` — 구역의 바닥글

가장 가까운 조상 구역 내용 또는 구역 뿌리의 바닥글을 나타낸다. 보통 작성자, 저작권, 관련 문서 링크를 담는다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<footer>© 2027 Example</footer>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/footer](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/footer)

## `<header>` — 도입부와 탐색 보조

도입 내용을 나타낸다. 제목뿐 아니라 로고, 검색 폼, 작성자 이름도 들어갈 수 있다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<header>
  <h1>상점</h1>
  <nav><a href="/cart">장바구니</a></nav>
</header>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/header](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/header)

## `<h1>` — 가장 높은 단계의 구역 제목

`<h1>`부터 `<h6>`까지는 여섯 단계의 구역 제목이다. `<h1>`이 가장 높은 단계다. MDN 요소 목록은 여섯 태그를 한 행에 적고, 설명 페이지는 Heading elements 하나로 묶는다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다. 제목 단계의 계산은 전역 속성 `headingoffset`, `headingreset`과 관련된다.

**예시.**

```html
<h1>주문 내역</h1>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements)

## `<h2>` — 둘째 단계 구역 제목

구역 제목의 둘째 단계다. `<h1>`보다 한 단계 낮고 `<h3>`보다 높다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<h2>배송지</h2>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements)

## `<h3>` — 셋째 단계 구역 제목

구역 제목의 셋째 단계다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<h3>받는 사람</h3>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements)

## `<h4>` — 넷째 단계 구역 제목

구역 제목의 넷째 단계다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<h4>연락처</h4>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements)

## `<h5>` — 다섯째 단계 구역 제목

구역 제목의 다섯째 단계다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<h5>참고</h5>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements)

## `<h6>` — 가장 낮은 단계의 구역 제목

구역 제목의 여섯째 단계이며, 여섯 단계 가운데 가장 낮다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<h6>각주 제목</h6>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements)

## `<hgroup>` — 제목과 딸린 보조 문구

제목을 부제, 다른 제목, 태그라인 같은 보조 내용과 한 덩어리로 묶는다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<hgroup>
  <h1>여름 세일</h1>
  <p>이번 주까지</p>
</hgroup>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/hgroup](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/hgroup)

## `<main>` — 문서의 중심 내용

문서 본문의 지배적인 내용을 나타낸다. 중심 주제와 직접 관련되거나 그 주제를 넓히는 내용, 또는 앱의 중심 기능이 여기에 온다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<main>
  <h1>검색 결과</h1>
</main>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/main](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/main)

## `<nav>` — 탐색 링크 구역

현재 문서 안이나 다른 문서로 가는 탐색 링크를 제공하는 구역이다. 메뉴, 목차, 색인이 흔한 예다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<nav>
  <a href="/help">도움말</a>
</nav>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/nav](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/nav)

## `<section>` — 더 구체적인 요소가 없는 독립 구역

더 구체적인 의미 요소가 없을 때 쓰는 일반적인 독립 구역이다. 아주 적은 예외를 빼면 구역에는 제목이 있어야 한다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<section>
  <h2>이용 방법</h2>
  <p>상품을 고른 뒤 결제합니다.</p>
</section>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section)

## `<search>` — 검색이나 거르기에 관련된 부분

검색이나 필터 동작에 관련된 폼 컨트롤 또는 다른 내용을 담는 부분을 나타낸다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<search>
  <form>
    <label>검색 <input name="q"></label>
  </form>
</search>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/search](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/search)
