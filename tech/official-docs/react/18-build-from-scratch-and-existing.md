# 처음부터 앱 만들기와 기존 프로젝트에 React 넣기

확인일: 2027-01-02

공식 출처:

- https://react.dev/learn/installation
- https://react.dev/learn/build-a-react-app-from-scratch
- https://react.dev/learn/add-react-to-an-existing-project
- https://react.dev/learn/creating-a-react-app

[Installation](https://react.dev/learn/installation)은 프레임워크가 맞지 않거나, 직접 프레임워크를 만들거나, React 앱의 기본을 배우고 싶으면 [Build a React App from Scratch](https://react.dev/learn/build-a-react-app-from-scratch)를, 기존 앱에 React를 넣고 싶으면 [Add React to an Existing Project](https://react.dev/learn/add-react-to-an-existing-project)를 보라고 안내한다.

## 프레임워크를 먼저 보는 이유

처음부터 만드는 길은 React를 시작하기는 쉽지만, 요구가 커지면 결국 임시 프레임워크를 만드는 일과 같다고 공식 페이지가 적는다. 나중에 서버 렌더링(SSR), 정적 사이트 생성(SSG), React Server Components(RSC)가 필요하면 직접 구현해야 한다. 라우팅, 데이터 가져오기, 네트워크 요청의 폭포를 줄이는 방법도 프레임워크가 이미 다루는 문제다. 직접 만든 구성은 지원을 받기도 어렵다. 권장 프레임워크 목록은 [04-installation.md](04-installation.md)에 있다.

## 빌드 도구 설치

첫 단계는 `vite`, `parcel`, `rsbuild` 같은 빌드 도구를 설치하는 것이다. 빌드 도구는 소스 코드를 묶고, 로컬 개발 서버를 주며, 운영 서버에 올릴 빌드 명령을 준다.

```bash
npm create vite@latest my-app -- --template react-ts
npm install --save-dev parcel
npx create-rsbuild --template react
```

- Vite는 기본값이 있고, Fast Refresh, JSX, Babel/SWC를 플러그인으로 지원한다. React Router는 Vite를 빌드 도구로 쓴다.
- Parcel은 Fast Refresh, JSX, TypeScript, Flow, 스타일을 기본으로 지원한다.
- Rsbuild는 Rspack 기반이며 Fast Refresh, JSX, TypeScript, 스타일을 기본으로 지원한다.

React Native로 처음부터 시작하면 [Metro](https://metrobundler.dev/)를 써야 한다. Metro는 iOS·Android 번들을 만들 수 있지만, 위 도구보다 기능이 적다. Native가 필요하지 않으면 Vite, Parcel, Rsbuild를 권한다.

## 흔한 앱 패턴

위 빌드 도구는 클라이언트 전용 단일 페이지 앱(SPA)으로 시작하고, 라우팅, 데이터 가져오기, 스타일 해법은 주지 않는다. 공식 페이지가 시작점으로 적는 도구는 다음과 같다.

### 라우팅

라우팅은 사용자가 특정 URL에 왔을 때 어떤 내용이나 페이지를 보여 줄지 정한다. 중첩 라우트, 라우트 매개변수, 쿼리 매개변수를 다뤄야 한다. 라우터는 코드로 설정하거나, 컴포넌트 폴더와 파일 구조로 정의할 수 있다. 권하는 라우터는 [React Router](https://reactrouter.com/start/data/custom)와 [Tanstack Router](https://tanstack.com/router/latest)다.

### 데이터 가져오기

서버나 다른 데이터 원본에서 데이터를 가져올 때는 로딩 상태, 오류 상태, 캐시를 다뤄야 한다. 전용 라이브러리는 가져오기와 캐시를 대신하고, 앱이 어떤 데이터가 필요한지와 어떻게 보여 줄지에 집중하게 한다. 컴포넌트 안에서 바로 가져오면 네트워크 요청이 폭포처럼 이어져 느려질 수 있으므로, 라우터 로더나 서버에서 미리 가져오라고 권한다.

REST 스타일 API에는 [TanStack Query](https://tanstack.com/query/), [SWR](https://swr.vercel.app/), [RTK Query](https://redux-toolkit.js.org/rtk-query/overview)를, GraphQL에는 [Apollo](https://www.apollographql.com/docs/react), [Relay](https://relay.dev/)를 적는다.

### 코드 분할

코드 분할은 앱을 필요할 때 불러오는 작은 번들로 나누는 일이다. [`lazy`](https://react.dev/reference/react/lazy)로 차트 코드를 나누면 차트 렌더에 필요한 코드를 늦게 보낸다. 차트가 처음 그려진 뒤에 데이터를 가져오면 두 번 기다리게 되어 폭포가 생긴다. 라우트 단위로 코드를 나누고 번들링·데이터 가져오기와 맞추면 첫 로드와 Largest Contentful Paint를 줄일 수 있다.

### 렌더 방식

빌드 도구만으로는 SPA만 지원하므로, SSR, SSG, RSC 같은 렌더 패턴을 직접 구현해야 할 수 있다.

- SPA: HTML 한 페이지를 불러온 뒤 상호작용에 맞춰 페이지를 갱신한다. 시작은 쉽고, 첫 로드는 느릴 수 있다.
- 스트리밍 SSR: 서버에서 페이지를 렌더해 보낸다. 성능은 좋아질 수 있으나 설정과 유지가 복잡하다.
- SSG: 빌드 때 정적 HTML을 만든다.
- RSC: 빌드 시점, 서버 전용, 상호작용 컴포넌트를 한 React 트리에 섞는다. 설정과 유지에 깊은 이해가 필요하다고 적는다.

렌더 전략은 라우터와 맞춰, 라우트마다 방식을 고를 수 있어야 한다. 랜딩 페이지는 SSG, 피드 페이지는 SSR이 맞을 수 있다.

## 기존 웹사이트의 한 경로에 React 쓰기

기존 앱이 `example.com`이고 Rails 같은 다른 서버 기술로 만들어져 있으며, `example.com/some-app/`로 시작하는 경로를 React로 구현하고 싶을 때의 권장 순서는 다음과 같다.

1. [React 기반 프레임워크](https://react.dev/learn/creating-a-react-app)로 앱의 React 부분을 만든다.
2. 프레임워크 설정에서 `/some-app`을 기본 경로로 지정한다.
3. 서버나 프록시가 `/some-app/` 아래 요청을 React 앱이 처리하게 한다.

서버에서 JavaScript를 돌릴 수 없거나 돌리고 싶지 않으면, HTML/CSS/JS보내기를 `/some-app/`에 제공한다.

## 기존 페이지의 일부에 React 쓰기

기존 페이지의 한 자리에 상호작용하는 React 컴포넌트를 넣는 방법은 두 단계다.

1. JSX, `import`/`export`, npm 패키지를 쓸 수 있는 모듈 JavaScript 환경을 준비한다.
2. 페이지에서 원하는 자리에 React 컴포넌트를 렌더한다.

앱이 이미 `import` 문으로 나뉘어 있으면 기존 설정을 쓴다. JS 코드에 `<div />`를 썼을 때 문법 오류가 나면 Babel과 Babel React 프리셋으로 JSX를 변환해야 할 수 있다. 모듈을 컴파일하는 설정이 없으면 Vite로 준비한다.

설정을 확인하려면 `react`와 `react-dom`을 설치하고, 주 JavaScript 파일 맨 위에 다음처럼 렌더해 본다. 확인이 끝나면 `document.body.innerHTML`로 기존 HTML을 지우는 코드는 지운다.

```js
import { createRoot } from 'react-dom/client';

document.body.innerHTML = '<div id="app"></div>';

const root = createRoot(document.getElementById('app'));
root.render(<h1>Hello, world</h1>);
```

HTML의 특정 자리에 렌더하려면 그 태그에 유일한 `id`를 주고 `createRoot`에 넘긴다.

```html
<nav id="navigation"></nav>
```

```js
import { createRoot } from 'react-dom/client';

function NavigationBar() {
  return <h1>Hello from React!</h1>;
}

const domNode = document.getElementById('navigation');
const root = createRoot(domNode);
root.render(<NavigationBar />);
```

기존 HTML은 남고, `<nav id="navigation">` 안에 `NavigationBar`가 나타난다. 기존 프로젝트에서는 버튼 같은 작은 컴포넌트부터 넣고, 페이지 전체를 React로 옮기게 되면 프레임워크로 이전하는 편이 낫다고 공식 페이지가 적는다.

기존 Android·iOS 네이티브 앱에는 React Native를 점진적으로 넣을 수 있다. 방법은 [React Native 기존 앱 통합 안내](https://reactnative.dev/docs/integration-with-existing-apps)를 보라고 한다.

## 이 노트에서 펼치지 않은 공식 페이지

- Vite, Parcel, Rsbuild, React Router, TanStack Query 등 빌드 도구·라이브러리의 자체 문서 본문
- Vite SSR·SSG 가이드 본문
- Parcel RSC 예제 저장소
- React Native 기존 앱 통합 가이드 본문
- Next.js `basePath`, Gatsby `pathPrefix` 설정 본문
