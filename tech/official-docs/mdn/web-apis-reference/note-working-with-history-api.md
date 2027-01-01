# Working with the History API

MDN: [https://developer.mozilla.org/en-US/docs/Web/API/History_API/Working_with_the_History_API](https://developer.mozilla.org/en-US/docs/Web/API/History_API/Working_with_the_History_API)

API 개요: [History API](https://developer.mozilla.org/en-US/docs/Web/API/History_API)

## 목적

웹사이트가 브라우저의 세션 기록과 상호작용하게 한다. 세션 기록은 한 창에서 사용자가 방문한 페이지 목록이다. 링크를 눌러 새 페이지로 가면 그 페이지가 세션 기록에 더해진다. 사용자는 브라우저의 뒤로·앞으로 버튼으로 기록을 오갈 수 있다.

History API의 중심 인터페이스는 `History`이고, 메서드는 두 갈래다.

- 세션 기록의 페이지로 이동: `History.back()`, `History.forward()`, `History.go()`
- 세션 기록 수정: `History.pushState()`, `History.replaceState()`

이 가이드는 두 번째 갈래만 다룬다. `pushState()`는 세션 기록에 새 항목을 더하고, `replaceState()`는 현재 페이지의 기록 항목을 갱신한다. 둘 다 직렬화할 수 있는 상태 객체를 받는다. 브라우저가 그 기록 항목으로 이동하면 `popstate` 이벤트가 발생하고, 그 항목에 연결된 상태 객체가 이벤트에 들어 있다.

이 API들의 주 목적은, 페이지 전체를 새로 불러오지 않고 `fetch()` 같은 API로 내용만 바꾸는 단일 페이지 애플리케이션을 지원하는 것이다. 내용만 바꾸면 사용자에게는 새 페이지처럼 보이지만, 브라우저는 새 페이지를 로드하지 않았으므로 뒤로 버튼이 기대한 이전 상태로 가지 않는다. `pushState()`, `replaceState()`, `popstate`가 그 기록 항목을 만들고, 뒤로·앞으로로 현재 항목이 바뀌었음을 알려 준다.

History API 자체는 메인 스레드(Window)에서만 쓸 수 있고 Worker나 Worklet에서는 쓸 수 없다고 API 개요 문서가 적는다. WebExtensions의 history와도 다르다.

## 주요 용어

- **history**: 세션 기록에 접근하는 전역 객체.
- **pushState(state, unused, url)**: 새 기록 항목을 더한다. 가이드는 두 번째 인자를 하위 호환을 위해 항상 빈 문자열로 두라고 적는다. URL은 현재 페이지와 같은 origin이어야 한다.
- **replaceState()**: 현재 기록 항목을 바꾼다. 처음 페이지를 로드한 항목에는 상태가 없으므로, 가이드는 초기 상태를 `replaceState()`로 채워 뒤로 가기가 초기 화면을 복원할 수 있게 하라고 설명한다.
- **popstate**: 현재 세션 기록 항목이 바뀔 때 발생한다. `event.state`에 `pushState()`로 저장한 상태가 들어 있다.
- **back()**, **forward()**, **go()**: 기록 안에서의 이동. 이 가이드는 다루지 않고 API 개요 문서가 설명한다.
- **PopStateEvent**: `popstate` 이벤트의 인터페이스.

## 짧은 예시

가이드가 SPA 클릭 처리에 `pushState()`를 더하는 방식과, 뒤로·앞으로를 `popstate`로 복원하는 방식을 짧게 줄인 것이다. `displayContent`는 가이드가 페이지 내용을 갱신하는 함수 이름이다.

```js
history.pushState(result, "", creature);

window.addEventListener("popstate", (event) => {
  if (event.state) {
    displayContent(event.state);
  }
});
```

처음 로드된 기록 항목에는 상태가 없을 수 있다. 그 경우는 `event.state`만으로는 초기 화면을 복원할 수 없다.
