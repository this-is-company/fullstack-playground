# Blog 학습 노트

상단 **Blog**는 드롭다운 없이 [MDN Blog](https://developer.mozilla.org/en-US/blog/)로 바로 이동한다. 목록의 큰 제목은 **Blog it better**이다. RSS 피드가 밝힌 범위는 웹 개발 글, 오픈 소스, 웹 플랫폼 업데이트, 튜토리얼, MDN 변경 소식이다. 피드 주소는 [https://developer.mozilla.org/en-US/blog/rss.xml](https://developer.mozilla.org/en-US/blog/rss.xml)이다. 관찰 시점에 `/en-US/blog/feed.xml`은 404였다.

블로그는 HTML/CSS/JavaScript/Web APIs 레퍼런스를 대신하지 않는다. 레퍼런스는 “이 속성의 값과 지원 범위가 무엇인가”에 답하고, 블로그는 “이 기능이 왜 이야기되고 있는가”, “MDN 문서가 어떻게 바뀌었는가”에 가깝다. 글을 읽은 뒤에는 다시 해당 Reference로 돌아가 사실 확인을 하는 편이 안전하다.

홈의 Featured articles와 Latest news에도 블로그 글이 일부 올라온다. 다만 홈 추천 칸에는 Navigation API나 CSS anchor positioning처럼 **문서 페이지**도 섞여 있었다. 홈 추천과 Blog 목록은 같은 목록이 아니다.

## 목록 페이지를 읽는 법

2027-01-01에 연 목록은 글을 최신순으로 보여 주었다. 목록 HTML에서 확인한 글 링크는 소개 글까지 포함해 71개였다. 각 카드에는 대표 이미지, 제목, 작성자, 날짜, 예상 읽기 시간, 짧은 설명, **Read more**가 있다. 주제별 필터나 카테고리 메뉴는 목록 HTML에서 보이지 않았다. 글을 찾을 때는 목록을 내려 보거나, 상단 검색, 또는 RSS를 쓴다.

글 주소는 `/en-US/blog/<슬러그>/` 형태다. 블로그의 성격을 소개하는 글은 [Welcome to the MDN blog](https://developer.mozilla.org/en-US/blog/welcome-to-the-MDN-blog/)이다.

목록 위쪽에서 공부와 바로 이어지던 글의 예:

- [Introducing the MDN MCP server](https://developer.mozilla.org/en-US/blog/introducing-mdn-mcp-server/) — MDN 문서와 호환성 데이터를 편집기에서 조회하는 도구. 상단 Tools의 MCP server와 같은 주제.
- [Under the hood of MDN's new frontend](https://developer.mozilla.org/en-US/blog/mdn-front-end-deep-dive/) — MDN 사이트 자체의 프론트엔드 재구축. 문서의 CSS 학습과는 별개로, 지금 보고 있는 사이트 구조를 설명한다.
- [A beginner-friendly guide to view transitions in CSS](https://developer.mozilla.org/en-US/blog/view-transitions-beginner-guide/) — CSS view transitions 입문.
- [Launching MDN's new front end](https://developer.mozilla.org/en-US/blog/launching-new-front-end/) — 상단 메뉴와 탐색이 바뀐 배경.
- [JavaScript Temporal is coming](https://developer.mozilla.org/en-US/blog/javascript-temporal-is-coming/) — JavaScript reference의 `Temporal`과 연결.
- [Celebrating 20 years of MDN](https://developer.mozilla.org/en-US/blog/mdn-turns-20/) — MDN의 역할.

시간이 지나면 목록 순서는 바뀐다. 위 목록은 블로그가 어떤 글을 올리는지 감을 잡기 위한 관찰 기록이다.

## 블로그 글을 공부 노트로 바꾸는 방법

블로그 글을 읽고 끝내지 말고, 글에 나온 기술 이름을 MDN 문서의 어느 칸에 넣을지 정한다. 그 다음에 아주 작은 예제로 확인한다.

예를 들어 목록에 CSS view transitions 입문 글이 있었다. 글은 “페이지가 바뀔 때 화면을 부드럽게 잇는 방법”을 소개하는 해설이다. 실제로 쓸 수 있는지는 블로그 날짜가 아니라 Reference의 Baseline과 호환성 표를 본다. 관련 CSS 모듈은 CSS guides 목록의 CSS view transitions에 있다. 개념만 확인하는 최소 코드는 아래와 같다. 세부 속성과 의사 요소는 글이 아니라 Reference에서 확인한다.

```css
/* 문서 사이 전환을 켜는 최소 선언.
   지원 여부는 해당 Reference의 Baseline을 확인한다. */
@view-transition {
  navigation: auto;
}
```

```html
<!-- 전환의 대상이 되는 페이지 구조는 여전히 HTML이다 -->
<main>
  <h1>CSS 노트</h1>
  <p>블로그에서 이름을 본 기능은 Reference에서 문법을 확인한다.</p>
</main>
```

JavaScript Temporal 글을 읽었다면, 글은 “날짜 처리의 오래된 불편과 새 API의 방향”을 설명한다. 실제 생성자와 메서드 이름은 [JavaScript reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference)의 `Temporal` 항목에서 확인한다. 기존 코드의 `Date`를 하루아침에 모두 바꿀 필요는 없고, 새 코드를 쓸 때 지원 범위를 보고 결정한다.

```js
// Date는 기존 코드에서 계속 만난다.
const now = new Date();
console.log(now.toISOString());

// Temporal을 쓸지는 프로젝트의 브라우저 지원 범위를 보고 결정한다.
// 문법과 지원은 Reference에서 확인한다.
```

이 두 예제의 요점은 블로그가 출발점이고, 실행 가능한 판단은 문서 쪽에서 한다는 것이다. 글에 나온 코드를 그대로 복사하기 전에, 그 기능이 현재 대상 브라우저에서 동작하는지 Baseline을 본다. Baseline의 뜻은 [Baseline (compatibility)](https://developer.mozilla.org/en-US/docs/Glossary/Baseline/Compatibility)에 있다.

## 목록에서 보인 글의 종류

관찰한 71개 제목을 기준으로 보면 블로그는 한 가지 성격이 아니다.

웹 플랫폼 해설로는 CSS 색, container queries, `:not()`, HTML `details`, JavaScript `Set`, `Intl.Segmenter`, Broadcast Channel API, Page Visibility API, Streams API가 있었다. 성능과 이미지 쪽으로는 LCP, 이미지 포맷 시리즈, JavaScript 성능 글이 있었다. 접근성 글로는 landmark roles와 Global Accessibility Awareness Day가 있었다. 보안과 프라이버시로는 Global Privacy Control, third-party cookies, HTTP Observatory, SRI가 있었다.

MDN 자체 소식도 많다. 새 프론트엔드, Playground, Curriculum과 Learn 개편, Baseline, 커뮤니티 페이지, 20주년이 여기에 속한다. 도구와 작업 방식으로는 Git stash, grep, VS Code, 모바일 디버깅 글이 있었다. 작성자 이름에 회사명이 보이는 실무 글도 있다. Next.js SSG, Express rate limit, 배포 도구 소개가 그런 예다.

그래서 글을 열 때 먼저 종류를 가른다. 표준 기능의 동작은 docs의 Reference와 Guide를 우선한다. 특정 제품이나 서비스를 소개하는 글은 그 제품의 사용 사례로 읽는다. MDN 개편 글은 문서 내용이 아니라 사이트를 탐색하는 방법을 설명한다. 이 노트의 메뉴 라벨은 개편 이후인 2027-01-01에 다시 확인한 값이다.

## 블로그와 Learn, Tools의 관계

Learn 개편을 다룬 글이 목록에 있었다. Learn은 다른 곳에서 공부 중이므로, 그 글들은 “학습 코스가 어떻게 바뀌었는지”만 필요할 때 연다. 이 노트 묶음은 Learn 내용을 반복하지 않는다.

Tools 메뉴의 Playground와 MCP server는 블로그 소개 글과 짝이 된다. Playground는 예제 코드를 바로 실행해 보는 공간이고, MCP server는 MDN 문서와 호환성 데이터를 다른 도구에 연결하는 입구다. 짧은 HTML/CSS/JS 실험을 Playground에서 해 볼 수는 있지만, 기능의 정의는 여전히 docs에 있다.

## 글 하나를 노트 네 줄로 줄이는 연습

블로그를 공부 자료로 쓰려면 글을 요약하는 습관이 필요하다. 아래 네 칸이면 나중에 다시 찾기 쉽다.

1. 글이 소개한 **기술 이름**. 예: view transitions, Temporal, container queries.
2. 그 이름이 들어갈 **MDN 메뉴**. CSS인지, JavaScript인지, Web APIs인지, All의 HTTP인지.
3. Reference에서 확인한 **Baseline 또는 지원 범위**.
4. 내가 실행해 본 **최소 예제**와, 아직 안 되는 브라우저가 있으면 대체 방법.

예를 들어 CSS container queries 글을 읽었다면 기술 이름은 `@container`이고, 메뉴는 CSS이다. 지원 범위는 at-rules와 관련 Reference에서 확인한다. 최소 예제는 카드가 놓인 칸의 너비에 따라 배치를 바꾸는 것이다.

```html
<div class="slot">
  <article class="card">
    <h2>CSS</h2>
    <p>컨테이너 너비에 따라 배치를 바꾼다.</p>
  </article>
</div>
```

```css
.slot {
  container-type: inline-size;
}

.card {
  display: block;
}

/* 카드가 들어 있는 칸이 넓을 때만 가로 배치를 시도한다.
   정확한 속성과 지원은 Reference에서 확인한 뒤 프로젝트에 넣는다. */
@container (min-width: 30rem) {
  .card {
    display: flex;
    gap: 1rem;
  }
}
```

이 예제가 바로 실패하는 경우는 `.slot`에 `container-type`이 없는 것이다. `@container`는 뷰포트가 아니라, 컨테이너로 지정된 조상의 크기를 본다. 블로그 글의 설명만 읽고 `@media`와 `@container`를 같은 것으로 쓰면, 창은 넓은데 카드 칸은 좁은 화면에서 기대와 다른 배치가 나온다.

JavaScript 쪽 글을 읽을 때도 같다. `Set`의 새 메서드 글을 봤다면, 이름은 JavaScript reference의 `Set`으로 옮기고, 짧은 콘솔 실험으로 확인한다.

```js
const menus = new Set(["HTML", "CSS", "HTML"]);
console.log(menus.size); // 2: Set은 중복을 남기지 않는다
console.log(menus.has("CSS")); // true
```

블로그 글이 “새 메서드가 여러 브라우저에 들어오고 있다”고 말해도, 프로젝트의 지원 범위에 그 메서드가 없으면 기존 방법으로 같은 일을 해야 한다. 그 판단은 글의 게시일이 아니라 Reference의 호환성 표로 한다.

## 블로그를 읽다가 멈추면 좋은 순간

글이 표준 문서의 문법을 길게 복사하고 있다면, 그 부분은 Reference로 대체해도 된다. 글이 특정 회사 제품의 가입이나 배포 절차를 안내한다면, MDN의 웹 표준 노트와 분리해서 읽는다. 글이 MDN 메뉴나 Learn 구조의 변경을 말한다면, 지금 열린 라이브 페이지의 라벨을 다시 확인한다. 이 세 경우에 블로그는 출발점이지 최종 근거가 아니다.

홈 Featured articles에 문서 페이지가 섞여 있는 것도 같은 이유로 구분한다. 추천 칸의 제목이 흥미로워도, 링크가 `/docs/`이면 블로그 글이 아니라 Reference 또는 Guide다. 링크가 `/blog/`일 때만 이 노트의 읽기 방법을 적용한다.

## 자주 나오는 말

**Post**는 블로그 글 하나다. **Read more**는 본문으로 가는 버튼이다. **RSS**는 새 글 목록을 구독하는 피드다. **Interop**은 브라우저들이 같은 기능을 맞춰 구현하는 작업이며, 목록에 관련 문서 업데이트 글이 있었다. **Baseline**은 브라우저 지원을 요약하는 이름이고, 소개 글 [Introducing Baseline](https://developer.mozilla.org/en-US/blog/baseline-unified-view-stable-web-features/)도 목록에 있었다.

## 공부 순서

1. 상단 **Blog**로 목록을 연다. 제목과 한 줄 설명만 훑고, 지금 읽는 HTML/CSS/JS/API 노트와 겹치는 글만 연다.
2. 글에서 새 속성이나 API 이름을 표시한다.
3. 그 이름으로 MDN 검색 또는 해당 메뉴의 Reference를 연다. Baseline과 문법을 확인한다.
4. 이 노트의 짧은 예제처럼, 확인한 문법을 아주 작은 HTML/CSS/JS에 옮겨 본다.
5. “이 기능을 지금 써도 되나”는 게시일보다 Reference의 호환성 표와 Baseline으로 판단한다.
6. 새 글을 놓치지 않으려면 RSS를 구독한다. 학습의 중심은 계속 [01-html.md](./01-html.md)부터 [05-web-development.md](./05-web-development.md)까지의 문서 노트에 둔다.

블로그는 교과서가 아니라 소식과 해설지다. 이름을 얻고, Reference에서 사실을 확인하고, 작은 예제로 손에 익히는 순서가 이 메뉴를 공부에 쓰는 방법이다.
