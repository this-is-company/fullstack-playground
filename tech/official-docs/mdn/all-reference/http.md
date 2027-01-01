# HTTP

목적지: [https://developer.mozilla.org/en-US/docs/Web/HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP)  
All 드롭다운 라벨: **HTTP** (Technologies)

## 이 주제는 무엇인가

HTTP는 HTML 같은 hypermedia 문서를 전달하는 application-layer protocol이다. 브라우저와 서버의 통신이 기본이지만, API 호출이나 기계끼리의 통신에도 쓴다.

클라이언트는 연결을 열고 요청을 보낸 뒤 응답을 기다린다. HTTP는 기본적으로 **stateless**하다. 서버는 이전 요청을 자동으로 기억하지 않는다. 쿠키가 그 사이에 상태를 더한다.

## 주요 용어

- **Request / Response**: 클라이언트가 보내는 메시지와, 서버가 돌려주는 메시지.
- **Method**: 요청의 목적. 자주 보는 것은 `GET`과 `POST`.
- **Status code**: 요청의 결과. 정보, 성공, 리다이렉트, 클라이언트 오류, 서버 오류의 다섯 묶음.
- **Header**: 메시지에 붙는 메타데이터. `Content-Type`, `Cookie`, `Set-Cookie` 같은 이름.
- **URI**: 요청 대상 자원을 가리키는 식별자. [URI](./uri.md)
- **Cookie**: 서버가 `Set-Cookie`로 맡기고, 브라우저가 다음 요청의 `Cookie`로 돌려보내는 작은 데이터.
- **CORS**: 다른 origin의 자원을 브라우저가 읽어도 되는지 서버가 헤더로 알리는 방식.
- **CSP**: `Content-Security-Policy` 응답 헤더로, 페이지가 불러올 수 있는 자원을 제한하는 정책.

## MDN이 보여 주는 하위 구역

도착 페이지의 큰 묶음은 **Guides**, **Tools & resources**, **Reference**이다.

### Guides

초보자는 앞쪽의 기초 가이드부터 읽으라고 안내한다.

- Overview of HTTP
- Evolution of HTTP
- A typical HTTP session
- HTTP messages
- MIME types
- Compression in HTTP
- HTTP caching
- HTTP authentication
- Using HTTP cookies
- Redirections in HTTP
- HTTP conditional requests
- HTTP range requests
- Content negotiation
- Connection management in HTTP/1.x
- Protocol upgrade mechanism
- Proxy servers and tunneling
- HTTP Client hints
- Network Error Logging
- Browser detection using the user agent

#### Security and privacy

- Permissions Policy
- Cross-Origin Resource Sharing (CORS)
- Content Security Policy (CSP)
- Cross-Origin Resource Policy (CORP)
- Mozilla web security guidelines

#### Related resources

허브에는 제목만 있고, 그 아래 항목은 적혀 있지 않다.

[HTTP guides](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides) 목록 페이지는 알파벳 순이며, 허브에 없는 Compression Dictionary Transport, Fetch metadata, IFrame credentialless, User-Agent reduction이 더 있다. 허브가 보여 준 이름은 위 목록이다.

### Tools & resources

- Firefox Developer Tools (Network monitor)
- HTTP Observatory
- RedBot
- nghttp2
- curl
- How Browsers Work (2011)

### Reference

- HTTP headers
- HTTP request methods
- HTTP response status codes
- HTTP resources and specifications

참고로 적힌 하위 구역:

- CSP directives
- Permissions-Policy directives

## 짧은 예

브라우저나 curl이 `/contact`를 달라고 할 때의 요청과, 성공 응답을 줄인 모습이다. [GET](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/GET)

```http
GET /contact HTTP/1.1
Host: example.com
Accept: */*
```

```http
HTTP/1.1 200 OK
Content-Type: text/html; charset=UTF-8

<!doctype html>
```

`GET`은 데이터를 달라고 하는 요청이며, 본문을 넣지 않는 것이 원칙이다.
