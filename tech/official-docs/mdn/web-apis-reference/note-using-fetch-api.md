# Using the Fetch API

MDN: [https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

API 개요: [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API). 개요 노트는 [note-fetch-api.md](note-fetch-api.md)에 있다.

## 목적

Fetch API로 HTTP 요청을 만들고 응답을 처리하는 방법을 설명한다. Fetch는 XMLHttpRequest의 현대적 대체재다. XMLHttpRequest가 콜백을 쓰는 것과 달리 Fetch는 Promise 기반이고, 서비스 워커와 CORS 같은 현대 웹 기능과 통합되어 있다.

`fetch()`는 window와 worker 맥락의 전역 함수다. URL 문자열, 문자열로 바꿀 수 있는 객체, 또는 `Request` 인스턴스를 넘기고, 선택적으로 요청을 설정하는 객체를 넘긴다. 반환값은 서버 응답을 나타내는 `Response`로 이행되는 Promise다. 그다음 요청 상태를 확인하고, `text()`나 `json()` 같은 메서드로 본문을 꺼낸다.

가이드의 큰 흐름은 요청 만들기, 요청 취소, 응답 처리다.

## 주요 용어

- **fetch()**: 요청을 보내는 함수. 기본 메서드는 `GET`이다.
- **method**: `POST` 등으로 요청 메서드를 바꾼다. `mode`가 `no-cors`이면 메서드는 `GET`, `POST`, `HEAD`만 쓸 수 있다고 가이드가 적는다.
- **body**: 요청 본문. `GET`과 `HEAD`에는 본문을 넣을 수 없다. JSON을 보낼 때는 `Content-Type`과 문자열로 바꾼 본문을 함께 둔다.
- **response.ok**: 가이드 예시는 서버가 404 같은 오류 상태를 줘도 `fetch()` Promise가 거부되지 않으므로, 상태가 OK가 아니면 오류를 던지라고 보여 준다.
- **response.json()**: 본문을 JSON으로 읽는다. `fetch()`와 마찬가지로 비동기다. 본문을 읽는 다른 메서드도 비동기다.
- **AbortController**: 요청을 취소하는 방법으로 가이드가 다룬다. 취소에 대한 자세한 내용은 가이드의 Canceling a request 절에 있다.
- **Request**, **Response**, **Headers**: Fetch API의 중심 객체.

## 짧은 예시

가이드의 최소 JSON 가져오기 예시를 줄인 것이다.

```js
async function getData() {
  const response = await fetch("https://example.org/products.json");
  if (!response.ok) {
    throw new Error(`Response status: ${response.status}`);
  }
  const result = await response.json();
  console.log(result);
}
```

네트워크 자체가 실패하면 `fetch()`의 Promise가 거부된다. 서버가 오류 상태를 준 경우는 `response.ok`로 따로 확인한다.
