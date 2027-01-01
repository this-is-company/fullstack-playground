# 웹개발 학습 노트 — All 메뉴와 docs/Web

All 드롭다운의 각 항목, 실제 URL, 도착 페이지의 하위 구역은 [all-reference/00-index.md](all-reference/00-index.md)에 정리했다.

사용자가 “웹개발”이라고 부르며 연 주소는 [Web technology for developers](https://developer.mozilla.org/en-US/docs/Web)이다. 상단 메뉴에서 이 페이지로 가는 라벨은 **All**이다. 드롭다운 패널 제목은 **All web technology**이다.

이 페이지는 HTML 사전이나 CSS 사전이 아니다. 열린 웹을 만들 때 필요한 문서의 전체 목차다. HTML, CSS, JavaScript, Web APIs가 다시 나오고, 그 바깥의 HTTP, 접근성, 성능, 보안, 개발자 도구도 나온다. HTML/CSS/JS/Web APIs 메뉴를 공부한 뒤에는, 지금 보는 주제가 웹 전체에서 어디에 놓이는지 확인하는 지도로 쓰면 된다.

Learn 튜토리얼 링크는 이 허브의 Tutorials 항목에 있다. Learn은 다른 곳에서 공부 중이므로 여기서는 위치만 적어 둔다.

## All 드롭다운과 허브 본문

All 패널에서 실제로 보인 Technologies는 Accessibility, HTTP, URI, Web extensions, WebAssembly, WebDriver이다. Topics는 Media, Performance, Privacy, Security, Progressive web apps이다. 드롭다운은 일부만 보여 주고, 전체 목록은 docs/Web 본문에 있다.

본문은 세 구역이다.

**Documentation for Web developers**에는 Web developer guides, Tutorials, Accessibility, Performance, Privacy, Security, Glossary가 있다. Glossary는 용어를 짧게 확인하는 사전이다. [Glossary](https://developer.mozilla.org/en-US/docs/Glossary)

**Web technology references**에는 Web APIs, HTML, CSS, JavaScript, WebAssembly, HTTP, Media, SVG, MathML, URI, WebDriver, Web Extensions, Web App Manifests, Progressive Web Apps, OpenSearch, XML, XSLT, XPath, EXSLT가 있다. 상단의 HTML/CSS/JavaScript/Web APIs 메뉴는 자주 쓰는 입구이고, 이 목록은 빠짐없는 기술 이름이다.

**Developer tools documentation**에는 Firefox Developer Tools, Chrome DevTools, Safari Web Inspector, Edge DevTools가 있다. 요소를 검사하고, 적용된 CSS를 보고, Network 탭에서 요청 헤더를 확인하는 도구의 설명서다.

처음부터 모든 기술을 공부할 필요는 없다. XML, XSLT, OpenSearch는 목록에 있다는 사실만 알아 두고, 필요할 때 연다. 여섯 갈래 공부와 바로 이어지는 것은 HTTP, 접근성, 성능, 보안이다.

## HTTP: 브라우저와 서버가 주고받는 약속

페이지를 연다는 것은 브라우저가 서버에 HTTP 요청을 보내고 응답을 받는 일이다. MDN은 HTTP를 HTML 같은 hypermedia 문서를 전달하는 application-layer protocol이라고 설명한다. 브라우저와 서버의 통신이 기본이지만, 프로그램이 API를 호출할 때도 쓴다. [HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP)

HTTP는 기본적으로 **stateless**하다. 서버는 이전 요청을 자동으로 기억하지 않는다. 그래서 로그인한 사용자를 다음 요청에서도 알아보려면, 브라우저가 매 요청에 작은 표시를 다시 실어야 한다. 그 표시로 오래 쓰인 방법이 쿠키다.

요청에는 메서드, 경로, 헤더, 선택적 본문이 있다. `GET`은 자원을 달라고 요청하며, 성공하면 보통 본문이 돌아온다. `GET` 요청 자체에는 본문을 넣지 않는 것이 원칙이다. [GET](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/GET)

아래는 브라우저가 `/docs`를 달라고 할 때의 요청과, 서버가 HTML을 돌려주는 응답을 짧게 줄인 모습이다. 실제 헤더는 이보다 많다.

```http
GET /docs HTTP/1.1
Host: example.com
Accept: text/html
```

```http
HTTP/1.1 200 OK
Content-Type: text/html; charset=UTF-8

<!doctype html>
<html lang="ko">
  <body>
    <h1>문서</h1>
  </body>
</html>
```

읽는 순서는 이렇다. 첫 줄의 `GET`은 메서드, `/docs`는 경로, `Host`는 어느 서버인지를 밝힌다. 응답 첫 줄의 `200`은 성공이다. `Content-Type`은 본문이 HTML이라는 표시다. `fetch`가 돌려주는 `response.status`와 `response.headers`는 바로 이 응답의 숫자와 헤더를 스크립트에서 읽은 값이다.

자주 보는 상태 코드의 큰 구분만 먼저 잡는다. `200`은 성공, `404`는 자원 없음, `401`은 인증이 필요함, `403`은 인증은 되었어도 권한이 없음에 가깝다. 정확한 의미는 HTTP reference의 status codes에서 확인한다. `500`번대는 서버 쪽 실패다.

`Content-Type`이 `application/json`이면 본문은 JSON 텍스트다. `fetch` 다음에 `response.json()`을 호출하는 이유가 여기에 있다. 서버가 오류 때 HTML을 돌려주는데 코드가 JSON으로 읽으면 파싱이 실패한다. 그래서 Web APIs 노트의 `response.ok` 확인이 HTTP 상태 코드와 바로 이어진다.

같은 자원을 다시 받을 때 매번 전체를 새로 받지 않도록 **cache**를 쓴다. 서버는 캐시 관련 헤더로 “이 응답을 얼마나 보관해도 되는지”를 알릴 수 있다. 개발 중에 고친 CSS가 바로 안 보이면, 코드가 틀린 경우와 브라우저가 옛 파일을 재사용하는 경우를 구분해야 한다. 개발자 도구에서 캐시를 끄고 다시 불러 보면 이 차이를 확인할 수 있다.

## 쿠키: 상태를 요청에 다시 싣는 방법

쿠키는 서버가 브라우저에 맡기는 작은 데이터다. 브라우저는 이후 조건이 맞는 요청에 그 값을 `Cookie` 헤더로 돌려보낸다. MDN 쿠키 가이드는 로그인 흐름을 이렇게 설명한다. 사용자가 로그인 정보를 보내고, 서버가 맞으면 세션 ID 쿠키를 내려 주며, 다음 페이지 요청에 브라우저가 그 쿠키를 붙여 로그인 상태를 알린다. [Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies)

서버가 쿠키를 심을 때는 응답에 `Set-Cookie`를 넣는다.

```http
HTTP/1.1 200 OK
Set-Cookie: sessionId=abc123; Path=/; Secure; HttpOnly; SameSite=Lax
```

그다음 같은 사이트로 가는 요청에는 브라우저가 쿠키를 붙일 수 있다.

```http
GET /api/me HTTP/1.1
Host: example.com
Cookie: sessionId=abc123
```

각 속성의 역할은 다음과 같다. `Path`와 `Domain`은 쿠키를 어느 주소에 보낼지 정한다. `Secure`는 HTTPS에서만 보내게 한다. `HttpOnly`는 JavaScript가 `document.cookie`로 값을 읽지 못하게 한다. `SameSite`는 다른 site에서 온 요청에 쿠키를 실을지 정한다. 값은 `Strict`, `Lax`, `None`이다. [Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)

프론트엔드 코드는 `Set-Cookie` 헤더를 읽을 수 없다. Fetch 명세가 이 헤더를 스크립트에 노출하지 않기 때문이다. 또한 `Cookie` 요청 헤더는 forbidden request header라서 `fetch`가 직접 써 넣지 않는다. 쿠키 전송은 브라우저가 credentials 규칙에 따라 결정한다. [Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cookie), [Forbidden request header](https://developer.mozilla.org/en-US/docs/Glossary/Forbidden_header_name)

페이지 스크립트에서 로그인 여부를 확인하는 흔한 방법은, 쿠키 값을 직접 읽는 대신 `/api/me`처럼 “현재 사용자” API를 호출하는 것이다.

```js
async function loadCurrentUser() {
  const response = await fetch("/api/me", {
    // 같은 origin이면 기본값 same-origin으로 쿠키가 포함될 수 있다
    credentials: "same-origin",
  });

  if (response.status === 401) {
    return null; // 로그인되지 않음
  }
  if (!response.ok) {
    throw new Error(`사용자 확인 실패: ${response.status}`);
  }
  return response.json();
}
```

이 예제가 실패하는 흔한 경우는 API가 다른 origin인데 `credentials`를 기본값으로 두는 것이다. 기본값 `same-origin`은 교차 origin 요청에 쿠키를 넣지 않는다. [Request: credentials](https://developer.mozilla.org/en-US/docs/Web/API/Request/credentials)

## CORS: 다른 origin의 응답을 읽어도 되는가

**Origin**은 scheme, hostname, port이다. `https://app.example.com`과 `https://api.example.com`은 host가 달라 다른 origin이다. 브라우저는 한 origin의 스크립트가 다른 origin의 응답을 함부로 읽지 못하게 한다. 이것이 same-origin policy의 핵심 효과다. [Origin](https://developer.mozilla.org/en-US/docs/Glossary/Origin), [Same-origin policy](https://developer.mozilla.org/en-US/docs/Glossary/Same-origin_policy)

**CORS**는 서버가 “이 origin의 스크립트는 이 응답을 읽어도 된다”고 HTTP 헤더로 알리는 방식이다. 어떤 요청은 실제 요청 전에 `OPTIONS` preflight를 보내, 메서드와 헤더가 허용되는지 먼저 묻는다. [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)

쿠키 없이 공개 데이터만 읽는 교차 origin 요청이라면, 서버가 `Access-Control-Allow-Origin`에 해당 origin 또는 조건에 따라 `*`를 줄 수 있다. 쿠키나 `Authorization` 같은 credentials를 포함하는 요청은 더 엄격하다. 교차 origin `fetch`는 기본값으로 credentials를 보내지 않는다. 보내려면 `credentials: "include"`가 필요하고, 서버는 `Access-Control-Allow-Credentials: true`와 **구체적인 origin**을 응답해야 한다. credentials를 포함하는 응답에 `Access-Control-Allow-Origin: *`는 쓸 수 없다.

```js
// 프론트: https://app.example.com
// API:    https://api.example.com  → 교차 origin
const response = await fetch("https://api.example.com/me", {
  credentials: "include",
});
```

서버가 아래처럼 답해야 브라우저가 응답을 스크립트에 넘긴다. origin은 예시이다.

```http
HTTP/1.1 200 OK
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Credentials: true
Content-Type: application/json

{"name":"Mina"}
```

`SameSite=Lax` 또는 `Strict` 쿠키는 `credentials: "include"`여도 교차 **site** 요청에는 실리지 않을 수 있다. origin이 다른 것과 site가 다른 것은 같은 말이 아니다. `app.example.com`과 `api.example.com`은 같은 site이면서 다른 origin일 수 있다. [Site](https://developer.mozilla.org/en-US/docs/Glossary/Site)

CORS 오류가 나면 JavaScript는 자세한 이유를 잘 알려 주지 않는다. MDN도 구체적인 원인은 브라우저 콘솔을 보라고 안내한다. Network 탭에서 요청의 origin, 응답의 `Access-Control-Allow-Origin`, 쿠키 전송 여부를 함께 본다.

HTTP 클라이언트 라이브러리는 이 규칙을 없애 주지 않는다. 라이브러리는 base URL, 공통 헤더, `credentials`에 해당하는 옵션을 반복해서 넣을 수 있다. 쿠키를 실제로 실을지, 응답을 스크립트에 넘길지는 브라우저가 credentials와 SameSite, CORS를 보고 결정한다. 라이브러리를 설치했다고 SSO 세션 쿠키가 자동으로 붙지는 않는다. 토큰 로그인이라면 앱이 토큰을 보관한 뒤 `Authorization` 헤더를 넣는 방식이 흔하다. [Authorization](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Authorization)

## 접근성, 성능, 보안이 앞의 노트와 만나는 지점

**Accessibility**는 가능한 한 많은 사람이 사이트를 쓰게 하는 일이다. 스크린 리더 같은 보조 기술이 내용을 읽을 수 있어야 한다. [Glossary: Accessibility](https://developer.mozilla.org/en-US/docs/Glossary/Accessibility) HTML 노트의 `<label>`, heading, `alt`가 여기서 다시 필요해진다. 모양만 버튼처럼 만든 `<div>`는 키보드와 보조 기술에서 버튼이 아닐 수 있다.

**Performance**는 로드 시간, 반응 속도, 스크롤과 애니메이션의 부드러움을 함께 본다. [Web performance](https://developer.mozilla.org/en-US/docs/Web/Performance) HTML의 이미지 크기와 `srcset`, CSS의 비싼 속성, JavaScript의 긴 작업이 모두 성능에 영향을 준다. 페이지를 연 직후 네트워크 요청이 줄줄이 이어지는 모습은 개발자 도구의 Network에서 확인할 수 있다.

**Security** 문서는 공격을 Attacks, 방어를 Defenses, 로그인 방식을 Authentication으로 나눈다. 핵심 실천으로 HTTPS, CSP, 교차 origin 요청 통제, 쿠키의 `SameSite`/`Secure`/`HttpOnly`를 든다. [Security](https://developer.mozilla.org/en-US/docs/Web/Security) fetch와 SSO를 공부할 때 쿠키 속성이 단순 옵션이 아니라 보안 설정이라는 점이 여기서 분명해진다.

**Privacy**는 All 드롭다운의 Topics에 있다. 쿠키, 추적, 권한과 겹친다. **URI**는 링크, CSS의 `url()`, `fetch` 주소가 모두 올라가는 식별 체계다. **PWA**는 설치와 오프라인에 가까운 경험을 주는 웹 앱이며, manifest와 Service Worker와 함께 나온다.

## 메서드와 본문: GET과 POST를 나누는 이유

HTTP 메서드는 “이 요청으로 무엇을 하려는가”를 밝힌다. 문서를 읽는 요청과, 로그인 폼처럼 서버 상태를 바꾸는 요청을 같은 방식으로 보내면 캐시, 새로고침, 보안 처리가 꼬인다.

`GET`은 자원을 달라는 요청이다. 주소의 query string으로 검색어 같은 값을 실을 수 있지만, 요청 본문은 넣지 않는 것이 원칙이다. 브라우저 주소창에 URL을 입력하거나 링크를 누르는 일이 보통 `GET`이다. 같은 `GET`을 여러 번 보내도 서버의 데이터가 바뀌지 않아야 한다는 기대가 있다.

`POST`는 서버에 데이터를 보내 처리를 맡기는 요청이다. HTML 폼의 `method="post"`가 여기에 해당한다. 로그인, 글 작성, 주문처럼 서버에 무언가를 남기는 동작에 쓴다. 새로고침하면 브라우저가 “양식을 다시 제출할까요?”라고 묻는 이유도, `POST`가 서버 상태를 바꿀 수 있기 때문이다.

```html
<!-- 검색은 보통 GET: 결과가 주소에 남아 공유하기 쉽다 -->
<form action="/search" method="get">
  <label for="q">검색</label>
  <input id="q" name="q" />
  <button type="submit">찾기</button>
</form>

<!-- 로그인은 보통 POST: 비밀번호를 주소창에 남기지 않는다 -->
<form action="/login" method="post">
  <label for="password">비밀번호</label>
  <input id="password" name="password" type="password" />
  <button type="submit">로그인</button>
</form>
```

흔한 실수는 비밀번호나 삭제 요청을 `GET` 링크로 만드는 것이다. 주소, 방문 기록, 서버 로그에 값이 남고, 링크를 미리 여는 동작만으로 요청이 나갈 수 있다. `fetch`에서도 기본 메서드는 `GET`이므로, 데이터를 내보낼 때는 `method: "POST"`를 명시해야 한다.

리다이렉트도 HTTP의 일부다. 서버가 `301`이나 `302`와 `Location` 헤더를 주면 브라우저는 다른 주소로 다시 요청한다. 로그인 성공 뒤 다른 페이지로 보내는 흐름에서 자주 만난다. `fetch`는 기본적으로 리다이렉트를 따라간다. 자세한 내용은 HTTP 허브의 Redirections 가이드에 있다.

## 개발자 도구에서 요청 하나를 읽는 연습

문서를 읽는 것과 실제 요청을 보는 것은 다르다. MDN 문서 페이지를 연 뒤 브라우저 개발자 도구의 Network 탭을 켜고 새로고침하면, HTML, CSS, 글꼴, 이미지 요청이 줄지어 나타난다. 그중 문서 요청 하나를 고르면 요청 URL, 메서드, 상태 코드, 요청 헤더, 응답 헤더를 볼 수 있다.

확인할 항목은 네 가지면 충분하다.

1. Status가 `200`인지, `304`인지, `404`인지.
2. Response header의 `Content-Type`이 `text/html`인지 `application/json`인지.
3. Request header에 `Cookie`가 있는지. 로그인하지 않은 문서 요청에는 없을 수 있다.
4. 교차 origin API를 호출했다면 응답에 `Access-Control-Allow-Origin`이 있는지.

`304 Not Modified`는 실패가 아니라, 캐시된 응답을 재사용해도 된다는 뜻인 경우가 많다. 상태 코드 숫자만 보고 무조건 오류로 처리하면 캐시 동작을 오해하게 된다. 반대로 `fetch` 코드에서 `response.ok`는 200번대만 참으로 보므로, `304`를 스크립트가 직접 다루는 경우는 드물다. 브라우저가 캐시 재검증을 대신 처리하기 때문이다.

이 연습이 All 메뉴와 Web APIs를 잇는다. Network 탭에서 보는 헤더가 HTTP 문서의 내용이고, 그 요청을 스크립트로 보내는 함수가 `fetch`다.

## 허브에 있는 다른 기술 이름

- **WebAssembly**: C, C++, Rust 등으로 작성한 코드를 웹에서 실행하는 형식. JavaScript를 대체한다기보다, 무거운 계산을 나눠 맡는 경우가 많다.
- **WebDriver**: 실제 사용자처럼 브라우저를 원격 조작하는 자동화. 교차 브라우저 테스트에 쓰인다.
- **Web Extensions**: 광고 차단이나 페이지 모양 변경처럼 브라우저 기능을 확장한다.
- **SVG / MathML**: 그림과 수식. HTML 메뉴의 Markup languages에도 있다.
- **Media**: 오디오, 비디오, 이미지 형식과 재생.

## 공부 순서

1. 상단 **All**에서 [docs/Web](https://developer.mozilla.org/en-US/docs/Web)을 열고, HTML/CSS/JS/Web APIs/HTTP의 위치를 확인한다.
2. 이 노트의 HTTP 요청·응답 예제를 읽고, 개발자 도구 Network 탭에서 실제 MDN 문서 요청의 status와 `Content-Type`을 찾아본다.
3. [HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP)에서 Overview, cookies, CORS, authentication을 읽는다.
4. [04-web-apis.md](./04-web-apis.md)의 fetch 예제로 돌아가 `response.ok`와 `credentials`를 다시 확인한다.
5. 로그인 쿠키를 다룬다면 [Security](https://developer.mozilla.org/en-US/docs/Web/Security)의 쿠키 권고를 본다.
6. 모르는 약어는 [07-glossary.md](./07-glossary.md)와 [Glossary](https://developer.mozilla.org/en-US/docs/Glossary)에서 찾는다.

All / docs/Web은 매일 처음부터 읽는 교과서가 아니다. HTML, CSS, JavaScript, Web APIs 바깥의 주제로 건너갈 때 여는 지도이고, 그중 HTTP와 쿠키와 CORS는 fetch를 이해하려면 지도에서 반드시 들러야 하는 칸이다.
