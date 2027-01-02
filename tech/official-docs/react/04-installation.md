# React 설치와 앱 시작

확인일: 2027-01-02

공식 출처:

- https://react.dev/learn/installation
- https://react.dev/learn/creating-a-react-app
- https://react.dev/reference/react-dom/client/createRoot

[Installation](https://react.dev/learn/installation)은 React가 처음부터 점진적으로 도입되도록 설계되었다고 적는다. HTML 페이지에 상호작용만 더하거나, 복잡한 React 앱을 시작할 수 있다.

## React 맛보기

설치 없이 문서 샌드박스를 고칠 수 있다. 문서 밖에서는 CodeSandbox, StackBlitz, CodePen 같은 온라인 샌드박스가 React를 지원한다. 로컬에서 맛보려면 Installation 페이지가 제공하는 HTML 페이지를 받아 편집기와 브라우저에서 연다.

```jsx
function Greeting({ name }) {
  return <h1>Hello, {name}</h1>;
}

export default function App() {
  return <Greeting name="world" />
}
```

Installation 페이지는 Create React App에 대해 “No. Create React App has been deprecated.”라고 답하고, Sunsetting Create React App 문서를 보라고 안내한다.

## 프레임워크로 새 앱 만들기

[Creating a React App](https://react.dev/learn/creating-a-react-app)은 새 앱이나 웹사이트를 React로 만들 때 프레임워크로 시작하라고 권한다. 이 페이지의 프레임워크는 클라이언트 렌더링(CSR), 단일 페이지 앱(SPA), 정적 사이트 생성(SSG)을 지원하며, 서버 없이 CDN이나 정적 호스팅에 배포할 수 있다. 필요하면 라우트마다 서버 렌더링을 켤 수 있다.

공식 페이지가 적는 명령은 다음과 같다.

```bash
npx create-next-app@latest
npx create-react-router@latest
npx create-expo-app@latest
```

- Next.js App Router는 Vercel이 유지한다. Node.js나 Docker를 지원하는 호스팅, 자체 서버, 서버가 필요 없는 정적보내기를 지원한다.
- React Router(v7)는 Shopify가 유지한다. Vite와 함께 풀스택 React 프레임워크로 쓸 수 있다.
- Expo는 Android, iOS, 웹용 네이티브 UI 앱을 만든다. Expo 튜토리얼을 보라고 안내한다.

그 밖의 프레임워크로 TanStack Start(Beta)와 RedwoodSDK를 소개한다. 서버 컴포넌트는 React 기능이며, 확인 시점 페이지는 Next.js App Router가 가장 완전한 구현이라고 적는다.

기존 프레임워크가 맞지 않거나, 직접 프레임워크를 만들거나, React 앱의 기본을 배우고 싶으면 처음부터 만들 수 있다. 그 경우 라우팅, 데이터 가져오기 같은 도구를 직접 고른다. Vite, Parcel, RSbuild로 시작하는 방법은 Build a React App from Scratch 가이드를 보라고 한다.

## 브라우저에서 루트 만들기

프레임워크가 `createRoot`를 대신 호출할 수도 있다. 직접 호출할 때는 [createRoot](https://react.dev/reference/react-dom/client/createRoot)를 쓴다.

```jsx
import { createRoot } from 'react-dom/client';
import App from './App.js';
import './styles.css';

const root = createRoot(document.getElementById('root'));
root.render(<App />);
```

`createRoot(domNode, options?)`는 브라우저 DOM 노드 안에 React 컴포넌트를 보여 줄 루트를 만든다. 그다음 `root.render(reactNode)`로 JSX를 표시한다. 앱 전체가 React면 루트는 보통 하나다. HTML의 일부만 React로 만들면 루트를 여러 개 둘 수 있다.

주의할 점은 다음과 같다.

- 서버에서 렌더한 앱은 `createRoot` 대신 `hydrateRoot`를 쓴다.
- 모달이나 툴팁처럼 컴포넌트의 자식이 아닌 DOM에 그리려면 `createRoot` 대신 `createPortal`을 쓴다.
- 첫 `root.render`는 루트 안의 기존 HTML을 지운 뒤 React 컴포넌트를 그린다.
- `root.render(App)`처럼 컴포넌트 함수를 넘기면 “Functions are not valid as a React child.” 오류가 난다. `<App />`를 넘긴다.
- `root.render`는 인자 하나만 받는다. 옵션은 `createRoot`에 넘긴다.
- `root.unmount()`는 루트 안의 트리를 없앤다. 언마운트한 루트에 다시 `render`를 호출하면 오류가 난다.

`createRoot`의 선택 옵션에는 `onCaughtError`, `onUncaughtError`, `onRecoverableError`, `identifierPrefix`가 있다. `identifierPrefix`는 `useId`가 만드는 ID 충돌을 줄일 때 쓴다.

설치 장에서 이어지는 본문은 다음 노트에 있다.

- 처음부터 앱 만들기, 기존 프로젝트에 React 넣기: [18-build-from-scratch-and-existing.md](18-build-from-scratch-and-existing.md)
- 편집기, TypeScript, Developer Tools: [19-setup-editor-typescript-devtools.md](19-setup-editor-typescript-devtools.md)
- React Compiler 학습 장: [20-learn-react-compiler.md](20-learn-react-compiler.md)
- `hydrateRoot`, 서버·정적 API: [25-react-dom-apis.md](25-react-dom-apis.md)

## 이 노트에서 펼치지 않은 공식 페이지

- Installation이 연결하는 gist HTML 예제 파일 전체
- Sunsetting Create React App 블로그 본문. 학습 장이 아닌 블로그다
