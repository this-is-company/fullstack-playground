# MDN 상단 메뉴 학습 노트 — 개요

관찰 일시: 2027-01-01 (Asia/Seoul). 대상은 [MDN Web Docs 영문 홈](https://developer.mozilla.org/en-US/)과 각 섹션의 실제 페이지다. 이 파일은 지도를 보여 주고, 나머지 파일은 그 지도를 따라가며 내용을 공부하는 노트다.

Learn 섹션은 다른 곳에서 공부 중이므로 이 노트 묶음에서는 다루지 않는다.

## 이 폴더의 파일

| 파일 | 이 파일에서 공부하는 것 |
| --- | --- |
| [00-overview.md](./00-overview.md) | 실제 메뉴, 섹션끼리의 관계, 읽는 순서 |
| [01-html.md](./01-html.md) | 문서 구조, 요소와 속성, 폼, 의미 있는 마크업 |
| [02-css.md](./02-css.md) | 선택자, 캐스케이드, 박스 모델, Flexbox |
| [03-javascript.md](./03-javascript.md) | 함수, 객체, 배열, Promise와 async |
| [04-web-apis.md](./04-web-apis.md) | DOM, 이벤트, fetch, localStorage, 쿠키와 SSO |
| [05-web-development.md](./05-web-development.md) | docs/Web 허브, HTTP, 쿠키, CORS |
| [06-blog.md](./06-blog.md) | 블로그를 레퍼런스와 구분해 읽는 법 |
| [07-glossary.md](./07-glossary.md) | 여러 노트에 반복되는 용어와 짧은 예 |

## 전체 목록

개념 노트만으로는 MDN 레퍼런스의 항목이 다 들어 있지 않다. 항목을 빠짐없이 보려면 아래 목록을 연다.

| 목록 | 담은 것 |
| --- | --- |
| [html-reference/00-index.md](html-reference/00-index.md) | HTML 요소, 속성, 전역 속성 |
| [css-reference/00-index.md](css-reference/00-index.md) | CSS 속성, 선택자, 함수, 타입, at-rule |
| [js-reference/00-index.md](js-reference/00-index.md) | JavaScript 내장 객체, 멤버, 문, 연산자, 오류 |
| [web-apis-reference/00-index.md](web-apis-reference/00-index.md) | Web APIs 드롭다운, API, interface |
| [all-reference/00-index.md](all-reference/00-index.md) | All 드롭다운의 11개 항목 |

## 실제로 보인 상단 메뉴

홈, 문서, 블로그에서 상단 라벨은 같았다. 왼쪽부터 **HTML**, **CSS**, **JavaScript**(좁은 화면에서는 **JS**), **Web APIs**, **All**, **Learn**, **Tools**, **About**, **Blog**이다.

상단에 **References**, **Guides**, **웹개발**이라는 단독 메뉴는 없었다. Guides와 Reference는 드롭다운 **안**의 그룹 이름이다. 사용자가 “웹개발”이라고 부른 [docs/Web](https://developer.mozilla.org/en-US/docs/Web)은 **All** 메뉴의 패널 제목 **All web technology**로 들어간다. 페이지 제목은 **Web technology for developers**이다.

메뉴 오른쪽에는 `Search the site`, 테마(`Theme`), 언어 전환(한국어 포함), **MDN Plus**(`/en-US/plus`)가 있다.

### 사용자가 연 주소와 메뉴의 대응

| 사용자가 부른 이름 | 실제 입구 | 공부 노트 |
| --- | --- | --- |
| html 가이드, 실제 주소는 HTML reference | **HTML** → [HTML reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference) | [01-html.md](./01-html.md) |
| css 가이드, 실제 주소는 CSS reference | **CSS** → [CSS reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference) | [02-css.md](./02-css.md) |
| js 가이드, 실제 주소는 JavaScript reference | **JavaScript** → [JavaScript reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference) | [03-javascript.md](./03-javascript.md) |
| web APIs | **Web APIs** → [Web APIs](https://developer.mozilla.org/en-US/docs/Web/API) | [04-web-apis.md](./04-web-apis.md) |
| 웹개발 | **All** → [docs/Web](https://developer.mozilla.org/en-US/docs/Web) | [05-web-development.md](./05-web-development.md) |
| 블로그 | **Blog** → [MDN Blog](https://developer.mozilla.org/en-US/blog/) | [06-blog.md](./06-blog.md) |

HTML 드롭다운에는 Elements, Global attributes, Attributes, Responsive images, HTML cheatsheet가 있다. CSS 드롭다운에는 Properties, Selectors, At-rules, Values, Box model, Flexbox, Layout cookbook이 있다. JavaScript 드롭다운에는 Standard built-in objects, Functions, Control flow & error handling이 있다. Web APIs 드롭다운에는 Fetch API, HTML DOM API, Using the Fetch API가 있다. All 드롭다운에는 Accessibility, HTTP, Performance, Security가 있다. 전체 바로가기는 각 섹션 노트와 이전 관찰 기록을 기준으로 하며, 메뉴가 바뀌면 라이브 페이지를 다시 본다.

## 여섯 갈래가 한 페이지에서 만나는 방식

브라우저가 `https://example.com`을 열면 먼저 HTTP로 HTML을 받는다. HTML은 “이 글은 제목이고, 이 칸은 입력창”이라는 **구조**를 적는다. CSS는 그 구조를 화면에서 **어떻게 배치하고 칠할지** 적는다. JavaScript는 **언어**이고, 문서의 요소를 찾거나 서버에 다시 요청하는 손은 **Web APIs**다. 이 네 가지가 맞물린 뒤에야 로그인 폼이 보이고, 버튼을 누를 수 있고, 목록이 채워진다.

아래 한 페이지가 그 연결을 보여 준다. HTML이 뼈대이고, CSS가 배치이며, JavaScript는 아직 언어만 쓰고, 요소를 찾는 `querySelector`와 요청을 보내는 `fetch`는 Web API다.

```html
<!doctype html>
<html lang="ko">
  <head>
    <meta charset="utf-8" />
    <title>할 일</title>
    <link rel="stylesheet" href="app.css" />
  </head>
  <body>
    <main>
      <h1>할 일</h1>
      <!-- 의미: 할 일 목록. 모양은 CSS가 정한다. -->
      <ul id="list"></ul>
    </main>
    <script src="app.js"></script>
  </body>
</html>
```

```css
/* ul을 세로로 쌓고 간격을 준다 */
#list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
```

```js
// 언어: async 함수와 배열
async function loadTodos() {
  const response = await fetch("/api/todos"); // Web API: 네트워크 요청
  if (!response.ok) {
    throw new Error(`서버 오류 ${response.status}`);
  }
  const todos = await response.json();
  const list = document.querySelector("#list"); // Web API: DOM
  list.replaceChildren(
    ...todos.map((todo) => {
      const item = document.createElement("li");
      item.textContent = todo.title;
      return item;
    }),
  );
}
```

이 예제의 흔한 실패는 세 가지다. `#list`를 HTML에 쓰지 않으면 `querySelector`가 `null`을 돌려주고 `replaceChildren`에서 멈춘다. CSS 파일 경로가 틀리면 구조는 보이지만 배치가 빠진다. `fetch`가 `404`를 받아도 Promise는 성공으로 끝나므로, `response.ok`를 빼먹으면 오류 페이지를 할 일 목록처럼 읽으려다 JSON 파싱에서 실패한다. 각 실패는 서로 다른 메뉴의 개념이다.

React나 Vue를 쓰면 위 코드를 프레임워크 문법으로 감싸게 된다. 그래도 브라우저 안에서는 HTML이 DOM이 되고, CSS가 적용되고, 필요하면 `fetch`가 나간다. 그래서 Web APIs를 “브라우저 전용이라 실무에서 안 본다”고 건너뛰면, 프레임워크 코드가 왜 그렇게 동작하는지 바닥이 비게 된다. 자세한 답은 [04-web-apis.md](./04-web-apis.md)에 있다.

## Guide와 Reference를 읽는 법

**Guide**는 개념의 순서를 가르친다. “Flexbox가 왜 필요한가”, “Promise를 왜 쓰는가”를 볼 때 연다. **Reference**는 한 항목의 정확한 동작, 값, 예외, 브라우저 지원을 찾아본다. 코드를 쓰다 `flex-direction`의 값이 기억나지 않으면 Reference를 연다. 사용자가 저장해 둔 HTML/CSS/JS 주소는 모두 Reference 쪽이다. 처음 읽을 때는 각 섹션 허브와 Guide를 먼저 보고, Reference는 사전으로 옆에 둔다.

문서 페이지의 **Baseline** 배지는 주요 브라우저에서 그 기능이 얼마나 널리 쓰이는지를 요약한 표시다. 정의는 [Baseline (compatibility)](https://developer.mozilla.org/en-US/docs/Glossary/Baseline/Compatibility)에 있다. 블로그 글의 게시일보다 Reference의 Baseline이 “지금 써도 되는가”에 더 가깝다.

## 추천 학습 순서

Learn을 다른 곳에서 진행 중이라면, 이 메뉴는 수업 교재가 아니라 **옆에 두는 사전과 해설**로 쓴다.

1. [01-html.md](./01-html.md)에서 문서 뼈대와 폼을 직접 적어 본다. 막히면 [HTML reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference)에서 요소 이름을 찾는다.
2. [02-css.md](./02-css.md)에서 선택자, 박스 모델, 캐스케이드, Flexbox를 같은 HTML에 입혀 본다.
3. [03-javascript.md](./03-javascript.md)에서 함수, 객체, `async`/`await`를 익힌다. `document`와 `fetch`는 아직 언어 노트의 주인공이 아니다.
4. [05-web-development.md](./05-web-development.md)에서 HTTP가 요청과 응답이라는 점, 쿠키가 왜 필요한지를 먼저 읽는다.
5. [04-web-apis.md](./04-web-apis.md)에서 DOM, 이벤트, fetch, localStorage를 연결하고, 라이브러리와 쿠키·SSO에 대한 답을 확인한다.
6. [06-blog.md](./06-blog.md)는 새 기능의 맥락을 볼 때만 연다. 사실 확인은 다시 Reference로 돌아온다.
7. 약어가 나오면 [07-glossary.md](./07-glossary.md)와 [MDN Glossary](https://developer.mozilla.org/en-US/docs/Glossary)를 본다.

홈 본문의 Featured articles, Latest news, Recent contributions는 상단 메뉴가 아니다. 문서 URL은 지금 열리는 `/en-US/docs/...` 주소를 기준으로 적었다.
