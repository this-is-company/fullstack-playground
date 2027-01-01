# Web APIs 학습 노트

드롭다운 바로가기와 MDN Web APIs 페이지의 전체 API·interface 목록은 [web-apis-reference/00-index.md](./web-apis-reference/00-index.md)에 있다.

상단 메뉴 **Web APIs**는 브라우저가 페이지 코드에 열어 주는 기능의 입구다. 전체 목록은 [Web APIs](https://developer.mozilla.org/en-US/docs/Web/API)이다. 드롭다운 패널 제목은 **Web APIs: Programming interfaces**이고, 바로가기에 Fetch API, HTML DOM API, Using the Fetch API가 있다.

[Glossary: API](https://developer.mozilla.org/en-US/docs/Glossary/API)에서 API는 프로그램이 다른 소프트웨어와 상호작용하게 해 주는 기능과 규칙이다. 웹에서는 객체의 메서드, 속성, 이벤트, 요청 주소로 나타난다. Web APIs 목록 페이지는 웹 앱이나 사이트를 만들 때 쓸 수 있는 API와 interface를 모아 둔다고 밝힌다. 보통 JavaScript와 함께 쓰이지만, 항상 그런 것은 아니라고도 적는다.

JavaScript 노트에서 익힌 함수와 Promise는 여기서 문서와 네트워크를 만진다. `querySelector`가 요소를 찾고, `addEventListener`가 클릭을 받고, `fetch`가 서버와 대화하고, `localStorage`가 브라우저에 값을 남긴다.

## 목록을 전부 외울 필요는 없다

[Web APIs](https://developer.mozilla.org/en-US/docs/Web/API) 페이지는 API 이름 목록과 interface 이름 목록으로 되어 있다. Canvas, Geolocation, Service Worker, Web Bluetooth처럼 특정 기능을 만들 때 찾는 항목이 많다. 일상적인 화면 개발의 바닥은 DOM, 이벤트, Fetch, 저장소다. 이 노트는 그 바닥을 예제로 익히고, 사용자가 물은 Web APIs와 fetch·쿠키 질문에 답한다.

**Interface**는 특정 객체 종류가 가진 속성과 메서드의 명세다. 예를 들어 버튼 요소는 `HTMLButtonElement`로 표현된다. [HTML DOM API](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API)는 각 HTML 요소에 대응하는 인터페이스와, 폼·미디어·history 같은 연결 지점을 설명한다.

## DOM: HTML이 브라우저 안에서 트리가 된다

브라우저는 HTML을 읽은 뒤 **DOM (Document Object Model)** 을 만든다. DOM은 문서를 노드 트리로 표현하고, 스크립트가 그 노드를 읽고 고치게 하는 API다. [Document Object Model](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model), [Glossary: DOM](https://developer.mozilla.org/en-US/docs/Glossary/DOM)

HTML 파일이 설계도라면, DOM은 브라우저 메모리 안에 세워진 실제 문서다. JavaScript가 `<h1>`의 글자를 바꾸면 파일의 원본이 아니라 이 트리의 해당 노드가 바뀌고, 브라우저가 화면을 다시 그린다. MDN은 DOM이 JavaScript 언어의 일부가 아니라고 적는다. 언어는 계산과 객체 문법을 제공하고, 문서 모델은 DOM이 제공한다.

요소를 찾는 대표 메서드는 `document.querySelector`이다. CSS 선택자 문자열을 받아 **처음 맞는 요소**를 돌려주고, 없으면 `null`을 돌려준다. 여러 개가 필요하면 `querySelectorAll`을 쓴다. 선택자가 문법적으로 틀리면 `SyntaxError`가 난다. [Document: querySelector()](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector)

```html
<p id="status">아직 불러오지 않음</p>
<ul id="menu-list"></ul>
```

```js
const status = document.querySelector("#status");

// 요소가 없으면 null이다. 바로 textContent를 쓰면 여기서 멈춘다.
if (status === null) {
  throw new Error("#status 요소가 없다");
}

status.textContent = "준비됨";

const item = document.createElement("li");
item.textContent = "HTML";
document.querySelector("#menu-list").append(item);
```

`textContent`는 글자를 텍스트로 넣는다. `innerHTML`은 문자열을 HTML로 해석하므로, 사용자 입력을 그대로 넣으면 스크립트가 섞여 들어갈 수 있다. 사용자가 적은 제목을 화면에 보여 줄 때는 `textContent`가 기본이다.

흔한 실수는 스크립트를 `<head>`에서 실행하면서, 아직 만들어지지 않은 `#status`를 찾는 것이다. 스크립트를 요소 뒤에 두거나, `defer`를 쓰거나, `DOMContentLoaded` 이후에 찾는다.

```js
document.addEventListener("DOMContentLoaded", () => {
  const status = document.querySelector("#status");
  if (status) status.textContent = "문서 준비 완료";
});
```

## 이벤트: 사용자와 브라우저가 보내는 신호

클릭, 입력, 제출, 로드는 **이벤트**로 전달된다. 요소는 `EventTarget`의 기능을 물려받으므로 `addEventListener`로 처리기를 등록할 수 있다. [EventTarget: addEventListener()](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)

처리기에는 이벤트 객체가 전달된다. `event.target`은 이벤트가 처음 발생한 요소이고, 폼 제출에서는 기본 동작인 페이지 이동을 `preventDefault()`로 막을 수 있다.

```html
<form id="search-form">
  <label for="q">검색</label>
  <input id="q" name="q" />
  <button type="submit">찾기</button>
</form>
<p id="echo"></p>
```

```js
const form = document.querySelector("#search-form");
const input = document.querySelector("#q");
const echo = document.querySelector("#echo");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // 기본 제출로 페이지가 다시 로드되지 않게 한다
  echo.textContent = `검색어: ${input.value}`;
});

input.addEventListener("input", () => {
  // 글자가 바뀔 때마다 현재 값을 읽는다
  echo.textContent = input.value;
});
```

`addEventListener("click", openMenu())`처럼 괄호를 붙이면, 클릭을 기다리지 않고 **지금** `openMenu`가 실행된다. 넘겨야 하는 것은 함수 자체이므로 `openMenu` 또는 `() => openMenu()`이다.

이벤트는 대상에서 위로 전파될 수 있다. 목록의 각 버튼마다 처리기를 달기보다, 부모 하나에 처리기를 달고 `event.target`을 확인하는 방식을 이벤트 위임이라고 한다. 나중에 항목이 추가되어도 부모 처리기가 받는다.

## fetch: 브라우저에서 HTTP 요청 보내기

**Fetch API**는 네트워크 등에서 자원을 가져오는 인터페이스다. MDN은 이를 `XMLHttpRequest`의 더 유연한 대체재로 설명한다. [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API), [Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

`fetch()`는 `Window`와 worker에서 쓸 수 있는 전역 함수다. 주소와 선택적 옵션을 받고, 응답 헤더가 도착하면 `Response`로 이행되는 Promise를 반환한다. 기본 메서드는 `GET`이다. [Window: fetch()](https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch)

```js
async function loadMenus() {
  const response = await fetch("/api/menus");

  // 404, 500이어도 fetch의 Promise는 성공으로 끝난다.
  // 그래서 상태 코드를 직접 확인해야 한다.
  if (!response.ok) {
    throw new Error(`메뉴를 불러오지 못함: ${response.status}`);
  }

  return response.json(); // 본문 읽기도 비동기다
}
```

`response.ok`는 상태 코드가 200번대일 때 참이다. 이 확인을 빼먹으면 오류 HTML을 JSON으로 읽으려다 파싱 오류가 나거나, 실패한 응답을 정상 데이터처럼 화면에 넣을 수 있다.

POST로 JSON을 보낼 때는 메서드, `Content-Type`, 문자열로 바꾼 본문을 함께 적는다. 문자열 본문의 기본 타입은 `text/plain;charset=UTF-8`이므로, JSON이면 헤더를 직접 지정하는 편이 안전하다.

```js
async function createMenu(label) {
  const response = await fetch("/api/menus", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ label }),
  });

  if (!response.ok) {
    throw new Error(`저장 실패: ${response.status}`);
  }

  return response.json();
}
```

요청을 취소하려면 `AbortController`의 `signal`을 넘기고, 필요 없어졌을 때 `abort()`를 호출한다. 화면을 떠난 뒤에도 응답이 도착해 이미 사라진 요소를 고치려는 일을 줄일 수 있다.

```js
const controller = new AbortController();

fetch("/api/menus", { signal: controller.signal }).catch((error) => {
  if (error.name === "AbortError") {
    console.log("요청이 취소됨");
    return;
  }
  throw error;
});

// 예: 다른 메뉴로 이동할 때
controller.abort();
```

## localStorage: 브라우저에 문자열 남기기

**Web Storage API**는 키와 값을 브라우저에 저장한다. `sessionStorage`는 탭과 origin 단위이고 탭을 닫으면 사라진다. `localStorage`는 origin 단위이며 브라우저를 닫았다 열어도 남는다. 둘 다 동기 API라서 큰 데이터를 다루면 화면이 잠깐 멈출 수 있다. 더 큰 데이터는 IndexedDB가 맞다. [Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)

`setItem`과 `getItem`은 문자열만 다룬다. 객체를 그대로 넣으면 `"[object Object]"`가 저장된다. `JSON.stringify`와 `JSON.parse`로 바꾼다. [Storage: setItem()](https://developer.mozilla.org/en-US/docs/Web/API/Storage/setItem)

```js
const key = "last-menu";

function saveLastMenu(label) {
  localStorage.setItem(key, label);
}

function savePrefs(prefs) {
  // 객체는 문자열로 바꿔 저장한다
  localStorage.setItem("prefs", JSON.stringify(prefs));
}

function loadPrefs() {
  const raw = localStorage.getItem("prefs");
  if (raw === null) return { theme: "light" };
  return JSON.parse(raw);
}

saveLastMenu("Web APIs");
savePrefs({ theme: "dark", lastMenu: "Web APIs" });
console.log(localStorage.getItem(key));
console.log(loadPrefs().theme);
```

저장 공간이 한도를 넘으면 `setItem`이 `QuotaExceededError`를 던질 수 있다. 사생활 보호 모드에서는 `localStorage`가 세션처럼 취급되어, 창을 닫으면 내용이 사라질 수 있다. Web Storage 문서가 이 동작을 설명한다.

로그인 세션 ID를 `localStorage`에 두는 설계와, 서버가 `HttpOnly` 쿠키로 세션을 유지하는 설계는 다르다. `localStorage` 값은 그 origin의 스크립트가 읽을 수 있다. 페이지에 악성 스크립트가 실행되면 그 값도 읽힐 수 있다. 쿠키의 `HttpOnly`는 바로 그 읽기를 막기 위한 속성이다.

## “브라우저 API라서 일반 개발에서는 안 쓴다”에 대한 답

Web APIs가 브라우저가 제공하는 API라는 말은 맞다. DOM, fetch, storage, 이벤트, History가 여기에 속한다.

브라우저에서 돌아가는 프론트엔드라면 React와 Vue 앱도 이 API를 계속 사용한다. 버튼을 그리고 클릭에 반응하려면 DOM과 이벤트가 필요하다. 프레임워크는 그 호출을 대신 정리해 주지만, 브라우저 밖에서는 페이지 DOM이 없다. 서버에서 목록을 가져오려면 브라우저 안의 코드가 네트워크 요청을 해야 하고, 그 표준 수단이 Fetch API다. 예전 코드는 [XMLHttpRequest](https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest)를 쓴다. 탭을 닫아도 마지막 메뉴를 기억하려면 Web Storage나 쿠키, IndexedDB 같은 브라우저 저장소를 쓴다.

MDN 쿠키 가이드는 일반 데이터 저장에는 쿠키보다 Web Storage와 IndexedDB를 권한다. 쿠키는 요청마다 서버가 다시 받아야 하는 작은 값, 특히 로그인 상태에 더 자주 쓰인다. [Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies)

Node.js 서버 코드는 이 메뉴의 DOM을 쓰지 않는다. “일반 개발”이 서버까지 포함하면 범위가 달라진다. **브라우저에서 동작하는 웹 프론트엔드**에서는 Web APIs가 기본 재료다.

## fetch와 HTTP 클라이언트 라이브러리

React나 Vue 프로젝트에서 `fetch` 대신, 또는 `fetch` 위에 HTTP 클라이언트를 두는 이유는 브라우저 API를 몰라도 되기 때문이 아니다. 여러 요청에 같은 규칙을 반복해서 붙이기 위해서다. 팀이 한곳으로 모으는 일은 보통 다음과 같다.

- 공통 base URL: 코드에는 `/menus`만 적고 서버 주소는 설정 한곳에서 붙인다.
- 공통 headers: `Accept`, `Content-Type` 같은 값을 요청마다 복사하지 않는다.
- credentials 설정: 쿠키를 실을지를 옵션으로 고정한다.
- interceptors: 요청 직전이나 응답 직후에 공통 처리를 끼운다. 예를 들어 토큰 헤더를 넣거나, `401`이면 로그인 화면으로 보낸다.
- retries: 일시적인 네트워크 실패만 정해진 횟수만큼 다시 시도한다.
- error handling: `fetch`가 `404`를 성공 Promise로 돌려주는 기본 동작을, 라이브러리가 실패로 바꿔 주는 경우가 많다.

라이브러리를 써도 실제 요청은 브라우저의 `fetch` 또는 `XMLHttpRequest`가 보낸다. CORS, credentials, 금지 헤더 규칙은 라이브러리 이름과 관계없이 적용된다. `fetch`의 기본 동작을 알아야 라이브러리 옵션이 무엇을 대신 켜 주는지 읽을 수 있다.

라이브러리마다 기본값이 다르다. 어떤 라이브러리가 쿠키를 기본으로 포함하는지는 그 라이브러리 문서에서 확인해야 한다. MDN은 특정 React/Vue용 라이브러리의 기본값을 정해 주지 않는다.

## 쿠키, credentials, SameSite, CORS

로그인 상태를 유지하는 흔한 방법 중 하나는 세션 쿠키다. MDN 쿠키 가이드의 흐름은 대략 이렇다. 사용자가 로그인 정보를 보내고, 서버가 맞으면 세션 ID가 든 쿠키를 `Set-Cookie`로 내려 준다. 이후 요청에 브라우저가 `Cookie` 헤더를 붙이고, 서버가 세션을 확인한다. [Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies)

쿠키를 요청에 넣는 주체는 브라우저다. 페이지 스크립트가 `Cookie` 헤더를 직접 써 넣는 방식이 아니다. `Cookie`는 [forbidden request header](https://developer.mozilla.org/en-US/docs/Glossary/Forbidden_header_name)라서 `fetch()`가 그 헤더를 마음대로 설정하지 못한다. `HttpOnly` 쿠키는 `document.cookie`로 읽을 수 없지만, 조건이 맞으면 `fetch()` 요청에는 실릴 수 있다. [Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)

### credentials 옵션

Fetch 문맥에서 credentials는 쿠키, TLS 클라이언트 인증서, `Authorization` / `Proxy-Authorization` 헤더를 가리킨다. [Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch), [Request: credentials](https://developer.mozilla.org/en-US/docs/Web/API/Request/credentials)

- `omit`: credentials를 보내지 않고, 응답의 credentials도 반영하지 않는다.
- `same-origin`: 기본값. 같은 origin 요청에만 credentials를 넣는다.
- `include`: 교차 origin 요청에도 credentials를 넣는다.

```js
// 같은 origin: 기본값 same-origin이므로 쿠키가 포함될 수 있다
await fetch("/api/me");

// 다른 origin: 기본값이면 쿠키를 보내지 않는다.
// 쿠키가 필요하면 include를 명시하고, 서버 CORS 설정도 맞아야 한다.
await fetch("https://api.example.com/me", {
  credentials: "include",
});
```

`XMLHttpRequest`에서 교차 출처 쿠키를 요청하려면 `withCredentials`를 `true`로 둔다. [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)

**Origin**은 scheme, hostname, port이다. 셋이 모두 같아야 same origin이다. [Origin](https://developer.mozilla.org/en-US/docs/Glossary/Origin) 페이지 주소가 `https://app.example.com`이고 API가 `https://api.example.com`이면 host가 달라 교차 origin이다. 포트만 달라도 origin이 달라진다.

**Site**는 보통 registrable domain으로 본다. `developer.mozilla.org`와 `support.mozilla.org`는 같은 site이지만 origin은 다르다. SameSite 쿠키 규칙에는 scheme까지 보는 정의가 쓰인다. [Site](https://developer.mozilla.org/en-US/docs/Glossary/Site)

교차 origin 요청은 기본적으로 [same-origin policy](https://developer.mozilla.org/en-US/docs/Glossary/Same-origin_policy)의 제한을 받는다. 서버가 CORS 헤더로 허용하면 스크립트가 응답을 읽을 수 있다. CORS 가이드는 교차 origin `fetch`와 `XMLHttpRequest`가 **기본값으로는 credentials를 보내지 않는다**고 적는다.

### 라이브러리가 SSO 쿠키를 자동으로 붙이지는 않는다

라이브러리는 앱이 정해 둔 설정을 매 요청에 반복할 수 있다. 그 설정이 `credentials: "include"`나 `withCredentials: true`에 해당하는 옵션일 수는 있다. 그래도 브라우저가 아래를 검사한다.

1. credentials 옵션이 그 요청에 쿠키 전송을 허용해야 한다.
2. SameSite 규칙이 맞아야 한다. Fetch 가이드는 쿠키의 `SameSite`가 `Strict` 또는 `Lax`이면, `credentials`가 `include`여도 교차 site 요청에는 그 쿠키가 실리지 않는다고 적는다. `Lax`가 허용하는 교차 사이트 전송은 최상위 탐색 같은 제한된 경우이고, `fetch()` 요청은 그 예외에 들어가지 않는다. [Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)
3. 교차 origin이면서 credentials를 포함하면 서버도 허락해야 한다. 응답에 `Access-Control-Allow-Credentials: true`가 있어야 하고, `Access-Control-Allow-Origin`은 `*`가 아니라 요청한 origin을 구체적으로 적어야 한다. 조건이 빠지면 브라우저는 응답을 호출한 코드에 넘기지 않는다.
4. 브라우저의 제3자 쿠키 정책이 교차 사이트 쿠키를 막을 수 있다.

그래서 “SSO 로그인 뒤 라이브러리가 세션 정보를 자동으로 넣는다”는 말은, 앱이 credentials를 켜 두었고 쿠키의 Domain, Path, SameSite, Secure가 그 요청과 맞으며 서버 CORS 설정도 맞을 때에만 성립한다. 라이브러리를 설치하는 것만으로 로그인 쿠키가 붙지는 않는다.

SSO는 로그인 서버와 앱 서버의 host가 다른 경우가 많다. 쿠키를 `Domain=example.com`으로 심었는지, 특정 host에만 묶였는지에 따라 전송 여부가 달라진다. 이 판단은 브라우저 규칙이다.

`Set-Cookie` 응답 헤더는 프론트엔드 코드에 노출되지 않는다. 교차 origin 요청에서 브라우저가 `Set-Cookie`를 반영하려면 그 요청에 credentials가 포함되어야 한다.

### 토큰 방식은 쿠키 자동 전송과 다르다

모든 로그인이 쿠키 세션은 아니다. HTTP 인증 문서는 `Authorization` 헤더로 자격 증명을 보내는 틀을 설명하고, 방식 중 하나로 Bearer 토큰을 든다. [HTTP authentication](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Authentication), [Authorization](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Authorization)

```js
async function loadProfile(token) {
  const response = await fetch("https://api.example.com/me", {
    headers: {
      // 앱이 보관한 토큰을 요청마다 직접 넣는다
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`프로필 요청 실패: ${response.status}`);
  }

  return response.json();
}
```

`Authorization`은 forbidden request header가 아니므로 스크립트가 설정할 수 있다. Fetch 가이드도 이 헤더를 credentials의 한 종류로 본다. 교차 origin에서 이 헤더를 보내면 CORS preflight가 필요할 수 있다. 토큰을 어디에 저장할지는 쿠키 자동 전송과는 별개의 설계다. MDN Security 문서는 로그인 쿠키에 `Secure`, `HttpOnly`, 가능하면 `SameSite=Strict` 또는 `Lax`를 권한다. [Security](https://developer.mozilla.org/en-US/docs/Web/Security)

## DOM, 이벤트, fetch, 저장소를 한 흐름으로

아래는 버튼을 누르면 메뉴 목록을 가져오고, 성공하면 마지막 메뉴 이름을 저장하는 작은 흐름이다. 언어의 `async`, DOM, 이벤트, fetch, `response.ok`, `localStorage`가 한곳에 모인다.

```html
<button id="load" type="button">메뉴 불러오기</button>
<ul id="menu-list"></ul>
<p id="status"></p>
```

```js
const button = document.querySelector("#load");
const list = document.querySelector("#menu-list");
const status = document.querySelector("#status");

button.addEventListener("click", async () => {
  status.textContent = "불러오는 중";

  try {
    const response = await fetch("/api/menus", {
      // 같은 origin 예제. 다른 origin에 쿠키가 필요하면 include와 서버 CORS가 함께 필요하다.
      credentials: "same-origin",
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const menus = await response.json();
    list.replaceChildren(
      ...menus.map((menu) => {
        const item = document.createElement("li");
        item.textContent = menu.label;
        return item;
      }),
    );

    localStorage.setItem("last-menu", "Web APIs");
    status.textContent = "완료";
  } catch (error) {
    status.textContent = "실패";
    console.error(error);
  }
});
```

이 예제가 실패하는 대표 경우는 네 가지다. 버튼 `id`가 HTML과 다르면 이벤트를 달 요소가 없다. 서버가 `500`을 줬는데 `response.ok`를 보지 않으면 실패를 성공처럼 처리한다. 응답이 배열이 아닌데 `menus.map`을 호출하면 예외가 난다. 다른 origin API에 쿠키가 필요한데 `credentials`를 기본값으로 두면 서버는 로그인되지 않은 요청으로 본다.

## 공부 순서

1. [DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model)으로 문서가 트리라는 그림을 잡는다.
2. 이 노트의 선택, 이벤트, fetch, localStorage 예제를 HTML 파일에 붙여 실행한다.
3. [Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)에서 `response.ok`, headers, credentials, CORS 절을 읽는다.
4. 쿠키와 로그인이 나오면 [Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies)와 [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)를 같이 연다.
5. 프로젝트의 HTTP 클라이언트를 보면, `credentials`와 `Authorization`을 어디서 켜는지 확인한다. 개발자 도구 Network 탭에서 실제 요청에 `Cookie` 헤더가 실렸는지도 확인한다.
6. HTTP 요청과 응답의 모양은 [05-web-development.md](./05-web-development.md)에서 이어서 본다.

Web APIs 메뉴는 브라우저 잡학이 아니라, 화면의 HTML을 움직이고 서버와 대화하는 브라우저 쪽 표준 창구다.
