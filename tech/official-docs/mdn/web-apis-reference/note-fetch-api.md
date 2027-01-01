# Fetch API

MDN: [https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)

사용 가이드: [Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch). 가이드 노트는 [note-using-fetch-api.md](note-using-fetch-api.md)에 있다.

## 목적

네트워크 등을 포함해 자원을 가져오는 인터페이스다. MDN은 XMLHttpRequest보다 강력하고 유연한 대체재라고 적는다. `Request`, `Response` 객체와 CORS, HTTP Origin 헤더 의미 같은 관련 개념을 쓴다.

요청을 보내는 메서드는 `fetch()`다. `Window`와 Worker 맥락의 전역 메서드다. 필수 인자는 가져올 자원의 경로이고, 서버가 헤더로 응답하면 `Response`로 이행되는 Promise를 반환한다. HTTP 오류 상태여도 마찬가지다. 두 번째 인자로 요청 옵션을 넘길 수 있다.

`Request()`와 `Response()` 생성자로 직접 만들 수도 있지만, 보통은 서비스 워커의 `FetchEvent.respondWith()` 같은 다른 API의 결과로 생긴다.

## 주요 용어

- **fetch()**: `Window.fetch()`와 `WorkerGlobalScope.fetch()`. 자원을 가져온다.
- **Request**: 자원 요청.
- **Response**: 요청에 대한 응답. 본문을 어떤 형식으로 읽을지 메서드로 고른다.
- **Headers**: 요청·응답 헤더를 조회하고 다루는 객체.
- **fetchLater()**: 일정 시간이 지난 뒤, 또는 페이지가 닫히거나 다른 곳으로 이동할 때 보낼 수 있는 지연 페치. 결과는 `FetchLaterResult`다.
- **DeferredRequestInit**: 지연 페치 요청을 설정하는 옵션.
- 사용법의 더 자세한 단계는 Using Fetch 가이드에 있다. 서비스 워커, CORS, HTTP와도 이어진다.

## 짧은 예시

아래는 가이드가 아니라 Fetch API 문서가 설명하는 기본 흐름을 짧게 옮긴 것이다. 상태 코드가 오류여도 `fetch()`의 Promise는 성공으로 끝날 수 있으므로, 응답을 받은 뒤 상태를 확인하는 편이 안전하다. 상태 확인 코드는 Using the Fetch API 가이드의 예시에 있다.

```js
const response = await fetch("/api/menus");
const data = await response.json();
```
