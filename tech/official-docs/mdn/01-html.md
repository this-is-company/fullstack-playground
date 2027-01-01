# HTML 학습 노트

요소와 속성의 전체 목록은 [html-reference/00-index.md](html-reference/00-index.md)에 있다. 이 노트는 HTML을 읽는 개념 설명이다.

상단 메뉴 **HTML**은 웹 문서의 구조와 의미를 다루는 입구다. 허브는 [HTML: HyperText Markup Language](https://developer.mozilla.org/en-US/docs/Web/HTML)이고, 찾아보는 사전은 [HTML reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference)다. 드롭다운의 패널 제목은 **HTML: Markup language**이다.

Learn 쪽 HTML 튜토리얼은 허브의 Beginner's tutorials에 연결되어 있다. 이 노트는 Learn을 반복하지 않고, 메뉴와 레퍼런스를 공부할 때 필요한 내용을 설명한다.

## HTML이 하는 일

브라우저는 HTML 파일을 위에서 아래로 읽으며 문서를 만든다. HTML은 그 문서에서 각 부분이 **무엇인지**를 표시한다. 제목인지, 문단인지, 다른 페이지로 가는 링크인지, 사용자가 값을 넣는 칸인지를 태그가 알려 준다. 글자 크기나 색은 CSS의 일이고, 버튼을 눌렀을 때의 동작은 JavaScript와 Web APIs의 일이다. MDN HTML 소개도 구조를 HTML, 모양을 CSS, 동작을 JavaScript로 나눈다.

**Hypertext**는 링크가 들어 있는 글이다. 링크가 있어야 한 문서가 다른 문서로 이어지고, 그 연결이 웹이 된다. **Markup**은 내용에 역할을 붙이는 표시다. 같은 글자라도 `<h1>` 안에 있으면 큰 제목으로, `<p>` 안에 있으면 문단으로 해석된다.

태그 이름은 대소문자를 가리지 않지만, MDN은 소문자를 권한다. 새 문서의 첫 줄에는 보통 `<!doctype html>`을 둔다. 이 선언이 브라우저에게 “이 문서는 현대 HTML 규칙으로 해석하라”고 알린다. 선언이 없거나 오래된 방식이면 브라우저가 quirks mode로 들어가 레이아웃이 달라질 수 있다. 배경은 [Understanding quirks and standards modes](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides) 쪽 가이드에서 확인할 수 있다.

### 요소, 태그, 속성

**Element**는 문서의 한 부품이다. **Tag**는 그 부품의 시작과 끝을 표시한다. 대부분은 여는 태그와 닫는 태그가 있고, `<img>`나 `<input>`처럼 내용 없이 끝나는 **void element**도 있다.

**Attribute**는 요소에 붙는 추가 정보다. 링크의 목적지 `href`, 이미지의 주소 `src`, 입력칸의 종류 `type`이 속성이다. 어떤 속성은 모든 요소에 붙일 수 있다. 그것을 **global attributes**라고 하며, `class`, `id`, `hidden`, `lang`, `data-*`가 여기에 속한다. 목록은 [Global attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)에 있다.

```html
<!-- href는 a 요소의 속성이다. class는 전역 속성이다. -->
<a class="doc-link" href="https://developer.mozilla.org/en-US/docs/Web/HTML">
  HTML 문서 보기
</a>
```

흔한 실수는 속성을 요소 바깥에 적거나, `href` 없이 `<a>`만 써서 링크처럼 보이게만 하는 것이다. 브라우저는 속성 이름이 틀리면 그 속성을 무시하고, 화면은 “대충 링크처럼” 보일 수 있어도 이동이 되지 않는다.

## 문서의 기본 뼈대

HTML 문서에는 기계가 읽는 정보와 사람이 읽는 본문이 나뉜다. `<head>`에는 제목, 문자 인코딩, CSS 연결이 들어가고, `<body>`에는 화면에 나오는 내용이 들어간다. `<title>`은 탭에 보이는 이름이다. 본문 안의 `<h1>`과는 역할이 다르다.

```html
<!doctype html>
<html lang="ko">
  <head>
    <!-- 한글이 깨지지 않게 문자 인코딩을 먼저 밝힌다 -->
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>메뉴 공부</title>
    <link rel="stylesheet" href="notes.css" />
  </head>
  <body>
    <p>본문은 body 안에 둔다.</p>
  </body>
</html>
```

`lang="ko"`는 이 문서의 기본 언어가 한국어라는 표시다. 스크린 리더의 발음과 검색 엔진의 언어 판단에 쓰인다. `viewport` 메타는 모바일에서 페이지 너비를 기기 너비에 맞추라는 힌트다. 이 줄을 빼면 데스크톱용 넓은 화면이 축소되어 보일 수 있다.

## 의미 있는 구획

페이지를 `<div>`만으로 쌓아도 화면은 그릴 수 있다. 다만 브라우저, 검색 엔진, 보조 기술은 그 `div`가 머리인지 본문인지 알지 못한다. HTML의 sectioning 요소는 그 역할을 이름으로 표시한다. 요소 목록은 [HTML elements reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)에서 기능별로 묶여 있다.

- `<header>`: 소개나 탐색 도구가 모인 머리
- `<nav>`: 다른 곳이나 페이지 안의 다른 부분으로 가는 링크 묶음
- `<main>`: 이 문서의 중심 내용. 한 문서에 하나만 두는 것이 보통이다
- `<article>`: 떼어 내도 말이 되는 글. 블로그 글, 상품 카드
- `<section>`: 주제별 구획. 보통 제목을 둔다
- `<aside>`: 본문과 간접적으로만 관련된 곁가지
- `<footer>`: 작성자, 저작권, 관련 링크
- `<h1>`부터 `<h6>`: 구획의 제목 단계

```html
<body>
  <header>
    <p>MDN 메뉴 노트</p>
    <nav>
      <!-- 탐색 링크는 nav 안에 모은다 -->
      <a href="#html">HTML</a>
      <a href="#css">CSS</a>
    </nav>
  </header>

  <main>
    <article>
      <h1 id="html">HTML은 구조를 적는다</h1>
      <p>태그는 보이는 크기보다 내용의 역할을 나타낸다.</p>
      <section>
        <h2>제목의 단계</h2>
        <p>h1 다음에 갑자기 h4로 건너뛰면 문서 목차가 끊긴다.</p>
      </section>
    </article>
  </main>

  <footer>
    <p>출처: MDN Web Docs</p>
  </footer>
</body>
```

흔한 실수는 제목을 크게 보이게 하려고 `<h1>`을 여러 디자인 장식으로 쓰거나, 반대로 제목인데 `<div class="title">`만 쓰는 것이다. 크기는 CSS의 `font-size`로 바꾸면 되고, 제목이라는 역할은 heading 요소가 맡는다. MDN의 HTML cheatsheet도 태그는 모양이 아니라 **semantic value**로 고르라고 적는다. [HTML cheatsheet](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Cheatsheet)

## 글, 링크, 목록, 이미지

문단은 `<p>`이다. 줄바꿈이 필요하면 `<br>`을 쓸 수 있지만, 문단을 나누는 일과 한 문단 안에서 줄을 바꾸는 일은 다르다. 주소나 시처럼 줄의 위치가 의미 있을 때 `<br>`이 맞다.

링크 `<a>`는 `href`가 있어야 목적지가 생긴다. 목록은 순서가 중요하면 `<ol>`, 아니면 `<ul>`이고, 각 항목은 `<li>`이다. 이미지는 `<img>`이며, `alt`에 이미지의 뜻을 적는다. 장식용이라 읽을 내용이 없으면 `alt=""`로 비워 보조 기술이 건너뛰게 한다.

```html
<p>
  자세한 속성 목록은
  <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes">
    HTML attribute reference
  </a>
  에서 찾는다.
</p>

<ul>
  <li>요소 이름은 소문자로 적는다.</li>
  <li>이미지에는 의미 있는 alt를 둔다.</li>
</ul>

<!-- width만 바꿔도 되지만, alt가 없으면 이미지가 안 보일 때 정보가 사라진다 -->
<img
  src="diagram.png"
  alt="HTML, CSS, JavaScript가 한 페이지에서 맡는 역할"
  width="640"
  height="360"
/>
```

화면 너비에 따라 다른 이미지 파일을 고르게 하려면 `srcset`과 `<picture>`를 쓴다. 그 설명은 드롭다운에도 있는 [Using responsive images in HTML](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images)에 있다. 파일 하나만 두고 CSS로 줄이면, 작은 화면의 사용자가 큰 파일을 그대로 받게 된다.

## 텍스트 안의 의미

문장 일부에 의미를 줄 때도 태그를 쓴다. `<strong>`은 중요함, `<em>`은 강조, `<code>`는 코드 조각이다. `<b>`와 `<i>`는 눈에 띄게 하거나 다른 목소리로 읽히는 구간에 쓸 수 있지만, 굵기와 기울임 자체는 CSS로도 만들 수 있다. MDN 요소 설명은 단순히 굵게 보이게 하려면 `font-weight`를 보라고 안내한다.

```html
<p>
  <strong>주의:</strong> fetch의 Promise는 HTTP <code>404</code>만으로
  실패하지 <em>않는다</em>.
</p>
```

## 폼: 사용자가 값을 보내는 구조

로그인, 검색, 회원가입은 HTML 폼으로 시작한다. `<form>`이 입력들을 묶고, `<label>`이 각 칸의 이름을 사람이 읽을 수 있게 연결한다. `<label>`의 `for`와 입력의 `id`가 같으면, 글자를 눌러도 해당 칸에 초점이 간다. 제출 버튼은 `<button type="submit">` 또는 `<input type="submit">`이다.

```html
<form action="/login" method="post">
  <p>
    <label for="email">이메일</label>
    <!-- type=email이면 브라우저가 기본 형식 검사를 할 수 있다 -->
    <input id="email" name="email" type="email" required />
  </p>
  <p>
    <label for="password">비밀번호</label>
    <input id="password" name="password" type="password" required minlength="8" />
  </p>
  <button type="submit">로그인</button>
</form>
```

`name`이 있어야 제출할 때 서버로 값이 전달된다. `id`만 있고 `name`이 없으면 화면에는 입력되어 보여도 요청 본문에 빠질 수 있다. `required`, `minlength`, `type="email"`은 JavaScript 없이도 브라우저가 기본 제약을 검사하게 한다. 이 기능을 Constraint Validation이라고 하며, 가이드 [Using HTML form validation and the Constraint Validation API](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides)에서 더 볼 수 있다. 클라이언트 검사는 사용자를 돕는 장치이고, 서버는 같은 값을 다시 검사해야 한다. 브라우저 검사는 요청을 조작하면 지나칠 수 있다.

`<button>`의 기본 `type`은 폼 안에서 `submit`이다. 폼 안에 단순 클릭용 버튼을 두면서 `type="button"`을 빼면, 누르는 순간 폼이 제출되어 페이지가 이동할 수 있다.

## 표, 미디어, 스크립트 자리

표는 일정표나 비교표처럼 **행과 열의 데이터**에 쓴다. 레이아웃을 표로 짜던 옛 방식은 쓰지 않는다. `<th>`는 제목 칸, `<td>`는 데이터 칸이다.

```html
<table>
  <caption>메뉴와 역할</caption>
  <thead>
    <tr>
      <th scope="col">메뉴</th>
      <th scope="col">역할</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">HTML</th>
      <td>구조</td>
    </tr>
    <tr>
      <th scope="row">CSS</th>
      <td>표현</td>
    </tr>
  </tbody>
</table>
```

`<video>`와 `<audio>`는 플러그인 없이 미디어를 재생한다. `<script>`는 JavaScript를 문서에 연결한다. `</body>` 직전에 두거나 `defer`를 쓰면, HTML을 읽는 도중에 스크립트가 파싱을 오래 막지 않게 할 수 있다. 연결 방법은 HTML 허브의 How to “Add JavaScript to your web page”에 있다.

## class, id, data 속성

CSS와 JavaScript는 HTML 요소를 이름으로 찾는다. `id`는 문서에서 하나를 가리키는 이름이고, `class`는 여러 요소에 붙일 수 있는 분류다. 같은 `id`를 두 번 쓰면 CSS와 `querySelector`는 보통 첫 요소만 잡는다. [Document: querySelector()](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector)도 중복된 ID면 첫 요소를 반환한다고 적는다.

표준 의미가 없는 값을 요소에 잠시 붙여 두고 싶으면 `data-*`를 쓴다. JavaScript에서는 `dataset`으로 읽는다.

```html
<button class="menu-tab" data-section="html" type="button">HTML</button>
```

```js
const tab = document.querySelector(".menu-tab");
console.log(tab.dataset.section); // "html"
```

`data-section`은 HTML이 “이 버튼이 무슨 구역인지”를 표시하고, CSS는 `.menu-tab`으로 모양을 주며, JavaScript는 그 값을 읽어 패널을 연다. 세 기술이 같은 요소를 서로 다른 이유로 바라보는 예다.

## 주석, 날짜, 메타데이터

HTML 주석은 `<!-- ... -->`이다. 브라우저 화면에는 나오지 않는다. 다만 사용자는 페이지 소스를 열어 볼 수 있으므로, 비밀번호나 비밀 키를 주석에 적으면 안 된다.

날짜 입력 `<input type="date">`의 값 형식은 가이드 [Using date and time formats in HTML](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Date_and_time_formats)에 정리되어 있다. 검색 엔진용 구조화 데이터는 microdata, microformats 가이드에 있다. 처음부터 모두 외울 필요는 없고, 해당 기능을 쓸 때 가이드를 연다.

## 메뉴와 레퍼런스를 공부하는 순서

1. [HTML 허브](https://developer.mozilla.org/en-US/docs/Web/HTML)에서 Guides, How to, Reference가 나뉜 이유를 확인한다.
2. 이 노트의 뼈대, 구획, 폼 예제를 직접 저장해 브라우저로 연다.
3. 요소의 정확한 허용 위치나 속성 목록이 궁금하면 [HTML reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference)와 [Elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)를 연다. 레퍼런스 페이지에는 content categories, comments, 날짜 형식도 모여 있다.
4. 빠른 문법만 필요하면 [cheatsheet](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Cheatsheet)를 본다.
5. 요소를 찾아 글자를 바꾸는 단계는 HTML이 아니라 DOM이다. [04-web-apis.md](./04-web-apis.md)로 이어진다.
6. 드롭다운의 Markup languages에 있는 SVG, MathML, XML은 HTML 안에 그림이나 수식을 넣을 때 다시 본다.

HTML을 모양 목록으로 외우면 CSS와 DOM에서 같은 이름을 다시 만나게 된다. 요소의 **역할**을 먼저 정하고, 모양과 동작은 다음 노트에서 붙이면 된다.
