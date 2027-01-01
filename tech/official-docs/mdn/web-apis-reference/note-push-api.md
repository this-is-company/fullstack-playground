# Push API

MDN: [https://developer.mozilla.org/en-US/docs/Web/API/Push_API](https://developer.mozilla.org/en-US/docs/Web/API/Push_API)

## 목적

웹 앱이 앞에 있거나 현재 로드되어 있지 않아도, 서버가 밀어 넣은 메시지를 받게 한다. 동의한 사용자에게 때에 맞는 알림과 업데이트를 보내는 데 쓴다. 이 기능은 Web Workers에서도 쓸 수 있다고 문서가 밝힌다.

푸시 메시지를 받으려면 활성 서비스 워커가 있어야 한다. 서비스 워커가 활성이면 `PushManager.subscribe()`로 푸시 알림을 구독할 수 있다. 들어온 메시지는 필요할 때 서비스 워커를 시작해 `push` 이벤트 처리기로 전달된다. 앱은 예를 들어 `ServiceWorkerRegistration.showNotification()`으로 알림을 보여 줄 수 있다.

구독 끝점 URL을 아는 것만으로 그 앱에 메시지를 보낼 수 있다. 그래서 끝점 URL은 비밀로 지켜야 한다고 MDN이 경고한다. `PushManager` 구독을 구현할 때는 CSRF/XSRF 방어도 중요하다고 적는다.

푸시 메시지를 전달하려고 서비스 워커를 켜면 배터리 같은 자원 사용이 늘 수 있다. 브라우저마다 이를 다루는 방식이 다르고, 표준 메커니즘은 아직 없다고 문서가 적는다.

## 주요 용어

- **PushManager**: 푸시 구독을 관리한다. 구독, 활성 구독 조회, 푸시 권한 상태 접근의 진입점이다. `ServiceWorkerRegistration.pushManager`로 얻는다.
- **PushSubscription**: 구독의 URL 끝점과, 메시지를 암호화할 공개 키·비밀을 제공한다. 구독 해지도 한다.
- **PushSubscriptionOptions**: 푸시 구독에 연결된 옵션.
- **PushEvent**: 서비스 워커 전역에 전달되는 푸시 동작. 앱 서버가 `PushSubscription`으로 보낸 정보를 담는다.
- **PushMessageData**: 서버가 보낸 푸시 데이터에 접근하고 여러 형식으로 다룬다.
- **onpush**: 서버 푸시 메시지를 받았을 때 호출되는 처리기.
- **onpushsubscriptionchange**: 구독이 무효가 되었거나 곧 무효가 될 때 호출되는 처리기.

## 짧은 예시

아래는 문서가 설명한 전제만 코드 형태로 짧게 적은 것이다. 실제 구독 옵션과 서버로 구독 정보를 넘기는 방법은 앱마다 다르다. 끝점과 키는 서버로 안전하게 보내야 하고, 페이지나 로그에 그대로 노출하지 않는다.

```js
const registration = await navigator.serviceWorker.ready;
const subscription = await registration.pushManager.subscribe();
// subscription 에는 끝점과, 이 구독으로 보낼 메시지를 암호화할 키가 들어 있다.
```

구독에 어떤 옵션이 필요한지는 [PushManager.subscribe()](https://developer.mozilla.org/en-US/docs/Web/API/PushManager/subscribe) 문서에서 확인한다.
