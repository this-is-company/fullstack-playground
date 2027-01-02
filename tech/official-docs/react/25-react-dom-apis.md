# React DOM API, 서버 렌더, 정적 HTML

확인일: 2027-01-02

공식 출처:

- https://react.dev/reference/react-dom
- https://react.dev/reference/react-dom/createPortal
- https://react.dev/reference/react-dom/flushSync
- https://react.dev/reference/react-dom/requestFormReset
- https://react.dev/reference/react-dom/prefetchDNS
- https://react.dev/reference/react-dom/preconnect
- https://react.dev/reference/react-dom/preload
- https://react.dev/reference/react-dom/preloadModule
- https://react.dev/reference/react-dom/preinit
- https://react.dev/reference/react-dom/preinitModule
- https://react.dev/reference/react-dom/browser
- https://react.dev/reference/react-dom/client
- https://react.dev/reference/react-dom/client/createRoot
- https://react.dev/reference/react-dom/client/hydrateRoot
- https://react.dev/reference/react-dom/server
- https://react.dev/reference/react-dom/server/renderToPipeableStream
- https://react.dev/reference/react-dom/server/renderToReadableStream
- https://react.dev/reference/react-dom/server/renderToString
- https://react.dev/reference/react-dom/server/renderToStaticMarkup
- https://react.dev/reference/react-dom/server/resume
- https://react.dev/reference/react-dom/server/resumeToPipeableStream
- https://react.dev/reference/react-dom/static
- https://react.dev/reference/react-dom/static/prerender
- https://react.dev/reference/react-dom/static/prerenderToNodeStream
- https://react.dev/reference/react-dom/static/resumeAndPrerender
- https://react.dev/reference/react-dom/static/resumeAndPrerenderToNodeStream

`react-dom`의 API는 브라우저 DOM에서 도는 웹 앱에서만 지원되고, React Native에서는 지원되지 않는다. `createRoot`는 [04-installation.md](04-installation.md)에 있다.

## createPortal, flushSync, requestFormReset

[`createPortal`](https://react.dev/reference/react-dom/createPortal)은 자식을 DOM 트리의 다른 자리에 렌더한다. 모달이나 툴팁처럼 부모의 overflow에 잘리지 않아야 할 때 쓴다.

```js
createPortal(children, domNode, key?)
```

이벤트는 React 트리를 따라 전파된다. 포털 안의 클릭은 DOM 부모가 아니라 React 부모로 올라간다.

[`flushSync`](https://react.dev/reference/react-dom/flushSync)는 콜백 안의 갱신을 동기적으로 비워 DOM을 즉시 갱신한다. 드물게 쓰며 성능을 해칠 수 있다.

```js
flushSync(() => {
  setIndex(index + 1);
});
selectedRef.current.scrollIntoView();
```

상태를 바꾼 직후 DOM을 읽거나 스크롤해야 할 때 쓴다. 목록 캐러셀 챌린지가 이 패턴을 쓴다.

[`requestFormReset`](https://react.dev/reference/react-dom/requestFormReset)은 Action이나 Transition이 끝난 뒤 React가 관리하는 폼을 초기화한다.

```js
requestFormReset(form)
```

커스텀 Action이나 Transition으로 제출을 다룰 때, 브라우저의 기본 폼 리셋을 대신해 호출한다.

## 리소스 미리 불러오기

프레임워크가 리소스 로딩을 대신하는 경우가 많아, 이 API를 직접 호출하지 않아도 될 수 있다.

- [`prefetchDNS(href)`](https://react.dev/reference/react-dom/prefetchDNS): 곧 연결할 DNS 도메인의 IP를 미리 찾는다.
- [`preconnect(href)`](https://react.dev/reference/react-dom/preconnect): 곧 리소스를 요청할 서버에 미리 연결한다. 어떤 리소스인지는 아직 몰라도 된다.
- [`preload(href, options)`](https://react.dev/reference/react-dom/preload): 곧 쓸 스타일시트, 글꼴, 이미지, 외부 스크립트를 가져온다. 예: `preload("https://example.com/font.woff2", { as: "font" })`.
- [`preloadModule(href, options)`](https://react.dev/reference/react-dom/preloadModule): 곧 쓸 ESM 모듈을 가져온다.
- [`preinit(href, options)`](https://react.dev/reference/react-dom/preinit): 외부 스크립트를 가져와 실행하거나, 스타일시트를 가져와 넣는다.
- [`preinitModule(href, options)`](https://react.dev/reference/react-dom/preinitModule): ESM 모듈을 가져와 실행한다.

다음 페이지에서 쓸 리소스를 알게 된 때, 예를 들어 이동하기 전에 호출하면 앱을 빠르게 할 수 있다.

## browser

[`browser`](https://react.dev/reference/react-dom/browser)는 서버 렌더 중에 컴포넌트를 브라우저 전용으로 표시한다.

```js
use(browser(reason?))
```

서버에서는 이 컴포넌트가 suspend되고, 가장 가까운 Suspense fallback이 HTML에 들어간다. 브라우저에서만 동작하는 API를 쓰는 컴포넌트에 쓴다.

## hydrateRoot

서버에서 만든 HTML에 React를 붙일 때는 [`hydrateRoot`](https://react.dev/reference/react-dom/client/hydrateRoot)를 쓴다.

```js
const root = hydrateRoot(domNode, reactNode, options?)
```

```js
import { hydrateRoot } from 'react-dom/client';

const root = hydrateRoot(document.getElementById('root'), <App />);
```

`reactNode`는 서버에서 그 HTML을 만들 때 쓴 것과 같은 트리, 보통 `<App />`이다. 반환된 root는 `render`와 `unmount`를 가진다. 서버와 클라이언트의 렌더 결과가 같아야 한다. 불일치는 버그로 보고 고친다. 개발 모드에서는 하이드레이션 불일치를 경고한다. 이미 HTML이 없는 클라이언트 전용 앱에는 `hydrateRoot`를 쓰지 않고 `createRoot`를 쓴다.

옵션에는 `onCaughtError`, `onUncaughtError`, `onRecoverableError`, `identifierPrefix`, `formState`가 있다. `identifierPrefix`는 서버와 같아야 한다. `formState`는 Server Function이 처리한 폼 제출 뒤 하이드레이션에 쓰인다.

## 서버 API

`react-dom/server`는 서버에서 React 컴포넌트를 HTML로 렌더한다. 앱의 맨 위에서 초기 HTML을 만들 때 쓰며, 프레임워크가 대신 호출할 수 있다.

Web Streams 환경(브라우저, Deno, 일부 edge 런타임):

- [`renderToReadableStream(reactNode, options?)`](https://react.dev/reference/react-dom/server/renderToReadableStream): React 트리를 Readable Web Stream으로 렌더한다.
- [`resume(reactNode, postponedState, options?)`](https://react.dev/reference/react-dom/server/resume): `prerender`를 Readable Web Stream으로 재개한다.

Node.js Streams 환경:

- [`renderToPipeableStream(reactNode, options?)`](https://react.dev/reference/react-dom/server/renderToPipeableStream): pipe 가능한 Node.js Stream으로 렌더한다. `{ pipe, abort }`를 반환한다.
- [`resumeToPipeableStream`](https://react.dev/reference/react-dom/server/resumeToPipeableStream): `prerenderToNodeStream`을 Node.js Stream으로 재개한다.

Node.js에도 Web Stream 메서드가 있지만, 성능이 떨어져 전용 Node.js API를 쓰라고 적는다.

스트림을 지원하지 않는 환경의 레거시 API:

- [`renderToString`](https://react.dev/reference/react-dom/server/renderToString): HTML 문자열로 렌더한다. 스트리밍과 데이터 대기를 지원하지 않는다.
- [`renderToStaticMarkup`](https://react.dev/reference/react-dom/server/renderToStaticMarkup): 상호작용이 없는 트리를 문자열로 렌더한다. 이벤트 핸들러용 속성을 넣지 않는다.

스트리밍 API는 셸이 준비되면 HTML을 보내기 시작하고, Suspense 경계가 준비되면 이어서 보낸다. `onShellReady`나 `onAllReady`에서 파이프를 시작한다. 봇처럼 모든 내용이 필요한 요청은 `onAllReady`를 기다린다.

## 정적 API

`react-dom/static`은 React 컴포넌트의 정적 HTML을 만든다. 스트리밍 서버 API보다 기능이 제한된다.

- [`prerender`](https://react.dev/reference/react-dom/static/prerender): Web Stream으로 정적 HTML을 만든다. `{ prelude, postponed }`를 반환한다.
- [`prerenderToNodeStream`](https://react.dev/reference/react-dom/static/prerenderToNodeStream): Node.js Stream으로 정적 HTML을 만든다.
- [`resumeAndPrerender`](https://react.dev/reference/react-dom/static/resumeAndPrerender): 미리 렌더한 트리를 이어서 정적 HTML로 만든다.
- [`resumeAndPrerenderToNodeStream`](https://react.dev/reference/react-dom/static/resumeAndPrerenderToNodeStream): Node.js Stream으로 이어서 정적 HTML을 만든다.

`postponed`는 나중에 `resume`이나 `resumeAndPrerender`에 넘겨 나머지 렌더를 이어 갈 때 쓴다.

## React 19에서 제거된 API

- `findDOMNode`
- `hydrate` → `hydrateRoot`
- `render` → `createRoot`
- `unmountComponentAtNode` → `root.unmount()`
- `renderToNodeStream`, `renderToStaticNodeStream` → `react-dom/server` API

## 이 노트에서 펼치지 않은 공식 페이지

- hydrateRoot, createPortal, flushSync, 리소스 힌트, 각 서버·정적 API의 Usage와 Troubleshooting 샌드박스 전체
- renderToPipeableStream / renderToReadableStream 옵션 표 전체
- React 18 문서에만 남아 있는 제거된 API의 이전 페이지 본문
