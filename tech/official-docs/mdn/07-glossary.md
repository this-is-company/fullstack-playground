# MDN 메뉴 학습용 용어집

여러 노트에 반복되는 용어를 모았다. 각 항목은 짧은 설명과, 도움이 되면 한 줄짜리 예, 그리고 MDN 출처를 담는다. 더 많은 용어는 [MDN Glossary](https://developer.mozilla.org/en-US/docs/Glossary)에서 찾는다.

## 사이트와 문서

**MDN Web Docs**  
웹 개발자를 위한 문서 사이트. 홈은 CSS, HTML, JavaScript를 오래 문서화해 온 곳이라고 소개한다.  
출처: [https://developer.mozilla.org/en-US/](https://developer.mozilla.org/en-US/)

**Reference**  
한 항목의 문법, 값, 지원 범위를 찾아보는 사전형 문서. 상단 메뉴 이름이 아니라 HTML/CSS/JavaScript/Web APIs 드롭다운 안의 그룹 이름이다.  
예: 속성 이름이 기억나지 않으면 `CSS properties` reference를 연다.  
출처: [HTML reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference)

**Guide**  
개념을 순서대로 설명하는 문서. 레퍼런스와 짝을 이룬다.  
예: Flexbox를 처음 배울 때는 CSS guides의 Flexible box layout을 읽는다.  
출처: [JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

**Baseline**  
주요 브라우저에서 기능이 widely available, newly available, limited availability 중 어디에 해당하는지 요약한 표시. 접근성이나 아주 오래된 기기 지원까지 대신하지는 않는다.  
출처: [Baseline (compatibility)](https://developer.mozilla.org/en-US/docs/Glossary/Baseline/Compatibility)

**Glossary**  
웹 용어의 짧은 정의 모음. docs/Web에서 연결된다.  
출처: [Glossary of web terms](https://developer.mozilla.org/en-US/docs/Glossary)

## HTML, CSS, JavaScript

**HTML (HyperText Markup Language)**  
웹 문서의 구조와 의미를 표시하는 마크업 언어.  
예:

```html
<h1>메뉴 노트</h1>
```

출처: [HTML](https://developer.mozilla.org/en-US/docs/Web/HTML), [Glossary: HTML](https://developer.mozilla.org/en-US/docs/Glossary/HTML)

**Element**  
HTML 문서의 한 부품. 태그로 만든다.  
예: `<p>문단</p>` 전체가 하나의 요소다.  
출처: [HTML elements reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)

**Tag**  
요소의 시작과 끝을 표시하는 `<` `>` 기호.  
예: `<p>`는 여는 태그, `</p>`는 닫는 태그다.  
출처: [HTML](https://developer.mozilla.org/en-US/docs/Web/HTML)

**Attribute**  
요소에 붙는 추가 설정.  
예:

```html
<a href="https://developer.mozilla.org/">MDN</a>
```

출처: [HTML reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference)

**Global attributes**  
여러 요소에 공통으로 지정할 수 있는 속성. `class`, `id`, `lang` 등이 있다.  
예:

```html
<p class="note" lang="ko">공통 속성</p>
```

출처: [Global attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

**Semantics**  
태그를 보이는 모양이 아니라 내용의 역할로 고르는 원칙.  
예: 탐색 링크 묶음은 `<div>`보다 `<nav>`로 표시한다.  
출처: [HTML cheatsheet](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Cheatsheet)

**CSS (Cascading Style Sheets)**  
문서가 어떻게 보일지 기술하는 선언형 언어.  
예:

```css
h1 { color: teal; }
```

출처: [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS), [Glossary: CSS](https://developer.mozilla.org/en-US/docs/Glossary/CSS)

**Selector**  
스타일을 적용할 요소를 고르는 패턴.  
예: `.tab`은 class가 `tab`인 요소를 고른다.  
출처: [CSS selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors)

**Property**  
스타일 선언에서 바꿀 항목의 이름.  
예: `color: teal`에서 `color`가 property다.  
출처: [CSS properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties)

**Cascade**  
여러 규칙이 충돌할 때 최종 값을 고르는 절차.  
예: 같은 `p`에 색 규칙이 두 개면 출처, 명시도, 순서를 비교해 하나가 남는다.  
출처: [Introduction to the CSS cascade](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Introduction)

**Specificity**  
선택자가 얼마나 구체적인지. 같은 조건이면 보통 ID가 class보다 강하다.  
예: `#list { color: teal; }`는 `.list { color: navy; }`보다 우선할 수 있다.  
출처: [CSS reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference)

**Box model**  
요소를 content, padding, border, margin 상자로 보는 모델.  
예:

```css
.card { width: 20rem; padding: 1rem; border: 1px solid #ccc; }
```

출처: [Introduction to the CSS box model](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model/Introduction)

**At-rule**  
`@`로 시작하는 CSS 문장.  
예:

```css
@media (min-width: 48rem) { .topbar { flex-direction: row; } }
```

출처: [CSS at-rules](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules)

**JavaScript**  
웹 페이지에서 많이 쓰이고 Node.js 같은 브라우저 밖 환경에서도 쓰이는 프로그래밍 언어. Java와는 다른 언어다.  
예:

```js
const label = "HTML";
```

출처: [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript), [Glossary: JavaScript](https://developer.mozilla.org/en-US/docs/Glossary/JavaScript)

**ECMAScript**  
JavaScript의 표준 이름. 명세는 ECMA-262.  
출처: [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

**Promise**  
나중에 성공하거나 실패할 비동기 작업과 그 결과를 나타내는 객체.  
예:

```js
Promise.resolve("ok").then((value) => console.log(value));
```

출처: [Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)

**async / await**  
Promise를 이어서 기다리게 해 주는 문법. `async` 함수는 항상 Promise를 반환한다.  
예:

```js
const data = await Promise.resolve({ label: "CSS" });
```

출처: [JavaScript Guide — Promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

## Web APIs와 브라우저

**API (Application Programming Interface)**  
프로그램이 다른 소프트웨어와 상호작용하게 해 주는 기능과 규칙.  
출처: [Glossary: API](https://developer.mozilla.org/en-US/docs/Glossary/API)

**Web APIs**  
웹 앱이나 사이트를 만들 때 쓰는 API와 interface의 모음.  
출처: [Web APIs](https://developer.mozilla.org/en-US/docs/Web/API)

**DOM (Document Object Model)**  
HTML/XML 문서를 노드 트리로 표현하고 스크립트가 읽고 고치게 하는 API. JavaScript 언어 자체에는 포함되지 않는다.  
예:

```js
document.querySelector("h1").textContent = "HTML 노트";
```

출처: [Glossary: DOM](https://developer.mozilla.org/en-US/docs/Glossary/DOM), [DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model)

**querySelector**  
CSS 선택자에 맞는 첫 요소를 반환한다. 없으면 `null`이다.  
예:

```js
const tab = document.querySelector(".tab");
```

출처: [Document: querySelector()](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector)

**Event**  
클릭, 입력, 제출처럼 브라우저가 알려 주는 일.  
예:

```js
button.addEventListener("click", () => console.log("clicked"));
```

출처: [EventTarget: addEventListener()](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)

**HTML DOM API**  
각 HTML 요소의 기능을 정의하는 interface 모음.  
출처: [HTML DOM API](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API)

**Fetch API**  
네트워크 등에서 자원을 가져오는 인터페이스.  
출처: [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)

**fetch()**  
요청을 시작하고 `Response`로 이행되는 Promise를 반환한다. HTTP 오류 상태만으로는 Promise가 reject되지 않으므로 `response.ok`를 확인한다.  
예:

```js
const response = await fetch("/api/menus");
if (!response.ok) throw new Error(String(response.status));
```

출처: [Window: fetch()](https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch)

**XMLHttpRequest (XHR)**  
페이지 전체를 새로고침하지 않고 서버와 데이터를 주고받는 이전 방식의 API. 이름과 달리 XML 외의 데이터도 다룬다.  
출처: [XMLHttpRequest](https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest)

**Web Storage API**  
`localStorage`와 `sessionStorage`에 문자열 키/값을 저장하는 API.  
예:

```js
localStorage.setItem("last-menu", "Web APIs");
```

출처: [Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API), [Storage: setItem()](https://developer.mozilla.org/en-US/docs/Web/API/Storage/setItem)

**CSSOM**  
스크립트가 CSS 규칙과 스타일을 객체로 다루는 모델.  
예:

```js
document.body.style.backgroundColor = "white";
```

출처: [CSS reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference)

## HTTP, origin, 로그인

**HTTP**  
HTML 같은 문서를 전달하는 프로토콜. 기본적으로 이전 요청을 기억하지 않는다.  
예: 브라우저가 `GET /docs`를 보내면 서버가 HTML을 응답한다.  
출처: [HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP), [GET](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/GET)

**Header**  
요청이나 응답에 붙는 메타데이터.  
예: `Content-Type: application/json`은 본문이 JSON이라는 표시다.  
출처: [HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP)

**Cookie**  
서버가 브라우저에 맡기고, 이후 요청에 다시 실리는 작은 데이터.  
예: 로그인 성공 뒤 서버가 세션 ID 쿠키를 내려 주면, 다음 요청에 브라우저가 그 값을 붙일 수 있다.  
출처: [Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies)

**Set-Cookie**  
서버가 쿠키를 저장하라고 보내는 응답 헤더. 프론트엔드 스크립트에는 노출되지 않는다.  
예:

```http
Set-Cookie: sessionId=abc123; Secure; HttpOnly; SameSite=Lax
```

출처: [Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)

**Cookie request header**  
브라우저가 저장해 둔 쿠키를 서버로 다시 보내는 요청 헤더. forbidden request header라서 스크립트가 직접 설정하지 않는다.  
예: `Cookie: sessionId=abc123`  
출처: [Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cookie)

**HttpOnly**  
JavaScript가 쿠키 값을 읽지 못하게 하는 속성. 조건이 맞으면 `fetch()` 요청에는 쿠키가 실릴 수 있다.  
출처: [Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)

**Secure**  
HTTPS 요청에만 쿠키를 보내게 하는 속성. localhost 예외가 있다.  
출처: [Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)

**SameSite**  
교차 site 요청에 쿠키를 보낼지 정하는 속성. 값은 `Strict`, `Lax`, `None`.  
출처: [Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)

**Origin**  
URL의 scheme, hostname, port. 셋이 모두 같아야 같은 origin이다.  
예: `https://app.example.com`과 `https://api.example.com`은 host가 달라 다른 origin이다.  
출처: [Origin](https://developer.mozilla.org/en-US/docs/Glossary/Origin)

**Site**  
보안 문맥에서는 registrable domain으로 구분하는 단위. origin보다 넓다.  
예: `developer.mozilla.org`와 `support.mozilla.org`는 같은 site `mozilla.org`이다.  
출처: [Site](https://developer.mozilla.org/en-US/docs/Glossary/Site)

**Same-origin policy**  
한 origin의 문서가 다른 origin 자원과 상호작용하는 방식을 제한하는 보안 규칙.  
출처: [Same-origin policy](https://developer.mozilla.org/en-US/docs/Glossary/Same-origin_policy)

**CORS (Cross-Origin Resource Sharing)**  
서버가 다른 origin의 스크립트에게 응답 읽기를 허용할지 헤더로 알리는 방식.  
예: 서버가 `Access-Control-Allow-Origin: https://app.example.com`을 주면 그 origin의 스크립트가 응답을 읽을 수 있다.  
출처: [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)

**Credentials (Fetch)**  
쿠키, TLS 클라이언트 인증서, `Authorization`/`Proxy-Authorization` 헤더. `credentials` 값은 `omit`, `same-origin`, `include`이고 기본값은 `same-origin`이다.  
예:

```js
await fetch("https://api.example.com/me", { credentials: "include" });
```

출처: [Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch), [Request: credentials](https://developer.mozilla.org/en-US/docs/Web/API/Request/credentials)

**Access-Control-Allow-Credentials**  
credentials를 포함한 교차 origin 응답을 스크립트에 넘겨도 되는지 서버가 밝히는 헤더. 이때 `Access-Control-Allow-Origin`에 `*`를 쓸 수 없다.  
출처: [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)

**Authorization**  
보호된 자원에 접근하기 위해 자격 증명을 담는 요청 헤더.  
예:

```js
headers: { Authorization: `Bearer ${token}` }
```

출처: [Authorization](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Authorization)

**Bearer**  
OAuth 2.0으로 보호된 자원에 접근할 때 쓰는 토큰 인증 방식.  
출처: [HTTP authentication](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Authentication)

**Forbidden request header**  
브라우저가 통제하므로 스크립트가 수정할 수 없는 요청 헤더. `Cookie`, `Origin`, `Host` 등이 포함된다.  
출처: [Forbidden request header](https://developer.mozilla.org/en-US/docs/Glossary/Forbidden_header_name)

**Authentication**  
사용자 등이 주장하는 신원인지 확인하는 절차.  
출처: [Security](https://developer.mozilla.org/en-US/docs/Web/Security)

**Session**  
HTTP가 기억하지 못하는 로그인 상태 등을, 쿠키의 세션 ID 같은 방법으로 이어 가는 것.  
출처: [Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies)

## 그 밖의 반복 용어

**Accessibility (a11y)**  
가능한 한 많은 사람이 웹사이트를 쓰게 하는 일.  
예: 입력칸에 `<label for="email">`을 연결하면 보조 기술이 칸의 이름을 읽을 수 있다.  
출처: [Accessibility](https://developer.mozilla.org/en-US/docs/Glossary/Accessibility)

**URI**  
자원을 식별하는 식별자. 브라우저 주소 표시줄도 URI를 사용한다.  
예: `https://developer.mozilla.org/en-US/docs/Web`  
출처: [Web technology for developers](https://developer.mozilla.org/en-US/docs/Web)

**Performance**  
로드 시간, 반응성, 상호작용의 부드러움에 대한 측정과 사용자가 느끼는 속도.  
출처: [Web performance](https://developer.mozilla.org/en-US/docs/Web/Performance)

**SPA (single-page application)**  
페이지 전체를 매번 새로 받지 않고 화면을 바꾸는 앱 형태. History API, Navigation API와 관련된다.  
출처: [Working with the History API](https://developer.mozilla.org/en-US/docs/Web/API/History_API/Working_with_the_History_API)

**Progressive Web App (PWA)**  
네이티브 모바일 앱에 가까운 사용 경험을 주는 웹 앱.  
출처: [docs/Web](https://developer.mozilla.org/en-US/docs/Web)

**JSON**  
데이터를 주고받는 텍스트 형식. 객체와 오갈 때는 `JSON.parse`와 `JSON.stringify`를 쓴다.  
예:

```js
const text = JSON.stringify({ label: "HTML" });
```

출처: [JavaScript reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference)
