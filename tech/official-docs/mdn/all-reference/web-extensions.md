# Web extensions

목적지: [https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions)  
All 드롭다운 라벨: **Web extensions** (Technologies)

## 이 주제는 무엇인가

확장(extension, add-on)은 브라우저의 능력을 바꾸거나 더한다. Firefox 확장은 WebExtensions API로 만든다. 이 기술은 Chrome, Edge, Opera, Vivaldi 같은 Chromium 계열 브라우저의 확장 API와 상당 부분 맞고, Chromium용 확장은 조금만 고쳐 Firefox에서 돌아가는 경우가 많다.

광고 차단, 페이지 모양 변경, 툴바 버튼처럼 웹 페이지 스크립트만으로는 하기 어려운 일을 한다. HTML, CSS, JavaScript를 쓰지만, 페이지보다 권한이 큰 JavaScript API에 접근한다.

도착 페이지 제목은 **Browser extensions**이다. 메뉴 라벨은 **Web extensions**이다.

## 주요 용어

- **manifest.json**: 모든 확장이 가져야 하는 파일. 이름, 버전, 권한, 배경 스크립트 등을 적는다. PWA의 Web App Manifest와는 다른 파일이다.
- **Content script**: 방문 중인 페이지에 끼워 넣는 스크립트. 페이지 DOM을 읽고 고칠 수 있다.
- **Background script**: 페이지와 따로 돌아가는 확장 쪽 스크립트.
- **Match pattern**: 콘텐츠 스크립트 등을 어느 URL에 넣을지 정하는 패턴.
- **Permission**: 강한 API를 쓰려면 `manifest.json`에서 요청해야 하는 권한.
- **browser / chrome**: 확장 API의 네임스페이스. MDN은 주요 브라우저가 `browser`와 Promise를 쓴다고 적는다.
- **Toolbar button / page action**: 툴바 버튼과 주소창 버튼. Manifest V3에서는 `action`이 중심이다.

## MDN이 보여 주는 하위 구역

### Key resources

- Guides
- References
- Firefox workflow

### Get started

허브는 본문으로 다음을 가리킨다.

- what extensions can do — [What are extensions?](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/What_are_WebExtensions)
- your first extension
- your second extension
- anatomy of an extension
- example extensions
- a list of resources to follow

### Concepts

- Overview of the JavaScript API
- Content scripts
- Background scripts
- `activeTab` permission
- Match patterns
- Working with files
- Internationalization
- Content security policy
- Native messaging
- Native manifests
- User actions
- Differences between API implementations
- Chrome incompatibilities

### User interface

허브는 [User interface](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/user_interface)로 보낸다. 그 페이지가 보여 준 선택지는 다음과 같다.

- Toolbar button (browser action)
- Toolbar button with a popup
- Address bar button (page action)
- Address bar button with a popup
- Context menu item
- Sidebar
- Options page
- Extension page
- Notification
- Address bar suggestion
- Developer tools panel

### How to

- Intercept HTTP requests
- Modify a web page
- Safely insert external content into a page
- Share objects with page scripts
- Add a button to the toolbar
- Implement a settings page
- Work with the Tabs API
- Work with the Bookmarks API
- Work with the Cookies API
- Work with contextual identities
- Interact with the clipboard
- Extend the developer tools
- Build a cross-browser extension

### Firefox workflow

개발·게시 절차는 Extension Workshop으로 안내한다. 임시 설치, 디버깅, 권한, web-ext, Chrome 확장 이식, 게시와 배포가 여기에 있다.

### Reference

- JavaScript APIs — [JavaScript APIs](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API)가 나열한 이름: action, alarms, bookmarks, browserAction, browserSettings, browsingData, captivePortal, clipboard, commands, contentScripts, contextualIdentities, cookies, declarativeNetRequest, devtools, dns, dom, downloads, events, extension, extensionTypes, find, history, i18n, identity, idle, management, menus, notifications, omnibox, pageAction, permissions, pkcs11, privacy, proxy, publicSuffix, runtime, scripting, search, sessions, sidebarAction, storage, tabGroups, tabs, theme, topSites, types, userScripts, userScripts (Legacy), webNavigation, webRequest, windows
- Manifest keys — [manifest.json](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json)

## 짧은 예

현재 창의 탭을 읽는 호출이다. 탭 API를 쓰려면 매니페스트에 해당 권한이 필요하다. [JavaScript APIs](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API)

```js
function logTabs(tabs) {
  console.log(tabs);
}

browser.tabs.query({ currentWindow: true }, logTabs);
```

필수 매니페스트 키는 MDN이 `"manifest_version"`, `"version"`, `"name"`이라고 적는다.
