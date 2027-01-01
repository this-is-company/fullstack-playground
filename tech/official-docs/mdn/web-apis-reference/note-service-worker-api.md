# Service Worker API

드롭다운 표기는 Service worker API다. Specifications 목록의 이름은 Service Worker API다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)

## 목적

서비스 워커는 웹 앱, 브라우저, 그리고 사용 가능할 때의 네트워크 사이에 있는 프록시 서버처럼 동작한다. 효과적인 오프라인 경험, 네트워크 요청 가로채기, 네트워크 유무에 따른 대응, 서버 자산 갱신을 위해 쓰인다. 푸시 알림과 백그라운드 동기화 API에도 접근하게 한다.

서비스 워커는 웹 워커의 한 종류다. origin과 경로에 대해 등록되는 이벤트 기반 워커이며, 연결된 페이지의 탐색과 자원 요청을 가로채고 고칠 수 있고, 자원을 세밀하게 캐시할 수 있다.

워커 맥락에서 실행되므로 DOM에 접근하지 않고, 앱의 메인 JavaScript와 다른 스레드에서 돈다. 동기 XHR과 Web Storage는 서비스 워커 안에서 쓸 수 없다. 동적 `import()`는 오류를 던지고, `import` 문을 쓰는 정적 import는 허용된다.

보안 컨텍스트에서만 쓸 수 있다. HTTPS가 기본이고, 브라우저는 로컬 개발을 위해 `http://localhost`도 보안 컨텍스트로 취급한다.

## 주요 용어

- **ServiceWorkerContainer.register()**: 서비스 워커를 등록한다. 성공하면 지정한 범위의 URL에 대해 설치·활성화를 시도한다. 진입점은 `Navigator.serviceWorker`다.
- **수명 주기**: Download, Install, Activate. 새 버전은 먼저 백그라운드에서 설치되고, 이전 서비스 워커를 쓰는 페이지가 없어질 때 활성화된다. `skipWaiting()`과 `Clients.claim()`으로 더 일찍 활성화·장악할 수 있다.
- **install 이벤트**: 캐시를 만들고 오프라인에 쓸 자산을 넣는 등 사용 준비를 하기 좋은 시점이다.
- **activate 이벤트**: 이전 버전의 오래된 캐시를 정리하기 좋은 시점이다.
- **FetchEvent.respondWith()**: 가로챈 요청에 임의의 응답을 돌려준다.
- **waitUntil()**: install이나 activate가 끝나기 전에 fetch, push 같은 기능 이벤트가 오지 않게 수명을 늘린다.
- **Cache**, **CacheStorage**: Request/Response 쌍을 저장한다. `caches`로 접근한다.
- **InstallEvent.addRoutes()**: 어떤 내용을 어디서 가져올지 미리 알 때 서비스 워커를 거치지 않고 자원을 바로 가져오게 하는 정적 라우팅.
- 다른 인터페이스: `Client`, `Clients`, `ServiceWorker`, `ServiceWorkerRegistration`, `ServiceWorkerGlobalScope`, `WindowClient`, `NavigationPreloadManager`.

## 짧은 예시

문서가 설명한 등록 흐름을 짧게 적은 것이다. 서비스 워커 스크립트 파일의 내용과 캐시 전략은 [Using Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers)에서 이어서 본다.

```js
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js");
}
```

등록이 실패하면 Promise가 거부된다. 실제 앱에서는 그 실패를 처리해야 한다.
