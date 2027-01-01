# Progressive web apps

목적지: [https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)  
All 드롭다운 라벨: **Progressive web apps** (Topics)

## 이 주제는 무엇인가

프로그레시브 웹 앱(PWA)은 웹 플랫폼 기술로 만들지만, 플랫폼 전용 앱에 가까운 사용 경험을 주는 앱이다.

웹사이트처럼 한 코드베이스로 여러 플랫폼과 기기에서 돌아간다. 전용 앱처럼 기기에 설치할 수 있고, 오프라인과 백그라운드에서 동작할 수 있으며, 기기와 다른 설치 앱과 연동할 수 있다.

설치에는 Web App Manifest가, 오프라인과 백그라운드에는 Service Worker가 자주 함께 나온다. docs/Web의 Web App Manifests 항목과 겹친다.

## 주요 용어

- **Installable**: 운영체제에서 다른 앱처럼 바로 실행할 수 있게 기기에 설치되는 성질.
- **Web app manifest**: 앱 이름, 아이콘, 시작 URL, 표시 모드 등을 적은 JSON. HTML의 `<link rel="manifest">`로 연결한다.
- **Service worker**: 페이지와 따로 동작하며, 요청을 가로채 캐시로 응답하거나 백그라운드 작업을 하는 스크립트.
- **Cache**: 오프라인에서 다시 쓸 HTTP 응답을 저장하는 저장소.
- **Display mode**: 설치 후 창이 어떻게 보이는지. `standalone`이면 브라우저 탭이 아닌 전용 창에 가깝다.
- **Background Sync**: 네트워크가 안정되면 미뤄 둔 작업을 service worker에서 실행하는 API.

## MDN이 보여 주는 하위 구역

도착 페이지는 **Guides**, **How to**, **Tutorials**, **Reference**이다.

### Guides

- What is a progressive web app?
- Making PWAs installable
- Installing and uninstalling web apps
- Offline and background operation
- Caching
- Best practices for PWAs

[PWA Guides](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides) 목록에는 Installing and uninstalling web apps 대신 **Browser web app installation concepts**가 있다. 허브가 보여 준 이름은 위 목록이다.

### How to

- Create a standalone app
- Define your app icons
- Customize your app's colors
- Display badges
- Expose common app actions as shortcuts
- Share data between apps
- Trigger installation from your PWA
- Associate files with your PWA

### Tutorials

- Creating your first PWA
- Deep dive into PWA

### Reference

[Progressive Web Apps reference](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Reference)도 같은 묶음이다.

#### Web app manifest

- Web app manifest members — [Web application manifest](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest)가 나열한 멤버: `*_localized`, `background_color`, `categories`, `description`, `display`, `display_override`, `file_handlers`, `icons`, `id`, `launch_handler`, `name`, `note_taking`, `orientation`, `prefer_related_applications`, `protocol_handlers`, `related_applications`, `scope`, `scope_extensions`, `screenshots`, `serviceworker`, `share_target`, `short_name`, `shortcuts`, `start_url`, `theme_color`. `dir`, `lang`, `iarc_rating_id`는 구현되지 않았다고 적혀 있다.

#### Service Worker APIs

Communication with the app:

- `Client.postMessage()`
- Broadcast Channel API

Offline operation:

- `Cache`
- `Clients`
- `FetchEvent`

Background operation:

- Background Synchronization API
- Web Periodic Background Synchronization API
- Background Fetch API

#### Other web APIs

- IndexedDB
- Badging API
- Notifications API
- Web Share API
- Window Controls Overlay API

## 짧은 예

매니페스트를 문서에 연결하고, 설치 후 전용 창으로 열리게 한다. [Web application manifest](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest)

```html
<link rel="manifest" href="manifest.json" />
```

```json
{
  "name": "할 일",
  "short_name": "할 일",
  "start_url": ".",
  "display": "standalone",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    }
  ]
}
```

설치 가능 여부와 오프라인 동작은 브라우저와 플랫폼마다 조건이 다르다. 매니페스트만으로 오프라인이 되지는 않고, 캐시와 service worker가 따로 필요하다.
