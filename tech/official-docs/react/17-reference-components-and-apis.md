# React 레퍼런스: 컴포넌트, API, 규칙

확인일: 2027-01-02

공식 출처:

- https://react.dev/reference/react
- https://react.dev/reference/react/components
- https://react.dev/reference/react/Fragment
- https://react.dev/reference/react/StrictMode
- https://react.dev/reference/react/createContext
- https://react.dev/reference/react-dom/client/createRoot
- https://react.dev/reference/react-dom/components/input
- https://react.dev/reference/rules
- https://react.dev/reference/rules/rules-of-hooks

[React Reference Overview](https://react.dev/reference/react)는 React로 작업할 때의 상세 레퍼런스다. 입문은 Learn을 보라고 안내한다. 레퍼런스는 기능별 구역으로 나뉜다.

- React: Hooks, Components, APIs, Directives
- React DOM: Hooks, Components, APIs, Client APIs, Server APIs, Static APIs
- React Compiler: Configuration, Directives, Compiling Libraries
- ESLint Plugin React Hooks
- Rules of React
- Legacy APIs: `react` 패키지에서 내보내지만 새로 쓰는 코드에는 권하지 않는 API

확인 시점의 사이드바에는 React Server Components, React DevTools 구역도 있다.

## 내장 컴포넌트

[Built-in React Components](https://react.dev/reference/react/components)가 적는 내장 컴포넌트는 다음과 같다.

- `<Fragment>`, 또는 `<>...</>`: 여러 JSX 노드를 묶는다.
- `<Profiler>`: React 트리의 렌더 성능을 코드로 잰다.
- `<Suspense>`: 자식이 로딩되는 동안 대체 UI를 보여 준다.
- `<StrictMode>`: 개발에서만 추가 검사를 켜 버그를 일찍 찾게 한다.
- `<Activity>`: 자식의 UI와 내부 상태를 숨기고 복원한다.
- `<ViewTransition>`: Transition과 Suspense로 컴포넌트 트리를 애니메이션한다.

직접 만든 컴포넌트는 JavaScript 함수로 정의한다.

### Fragment

[`<Fragment>`](https://react.dev/reference/react/Fragment)는 감싸는 노드 없이 요소를 묶는다. 묶어도 결과 DOM은 묶지 않은 것과 같다. 대부분의 경우 빈 JSX 태그 `<></>`는 `<Fragment></Fragment>`의 줄임이다. Fragment는 ref도 받을 수 있어, 감싸는 요소 없이 아래 DOM 노드와 상호작용할 수 있다. 목록에서 한 항목이 노드 여러 개를 그릴 때는 `<Fragment key={...}>`가 필요하다. 짧은 `<>...</>`에는 키를 줄 수 없다.

### StrictMode

[`<StrictMode>`](https://react.dev/reference/react/StrictMode)는 안의 컴포넌트 트리에 개발 전용 동작과 경고를 켠다.

```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

const root = createRoot(document.getElementById('root'));

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

개발에서만 켜지는 동작에는 다음이 있다.

- 불순한 렌더로 생긴 버그를 찾으려고 컴포넌트를 한 번 더 렌더한다.
- Effect 정리가 빠진 버그를 찾으려고 Effect를 한 번 더 실행한다.
- ref 정리가 빠진 버그를 찾으려고 ref 콜백을 한 번 더 실행한다.
- 지원이 끝난 API 사용을 검사한다.

이 검사는 개발 빌드에만 있고 운영 빌드에는 영향을 주지 않는다.

## 학습자가 쓰는 API

확인 시점 React APIs 목록에는 `act`, `addTransitionType`, `cache`, `cacheSignal`, `captureOwnerStack`, `createContext`, `lazy`, `memo`, `startTransition`, `use`가 있다. 실험 API로 `experimental_taintObjectReference`, `experimental_taintUniqueValue`가 있다. 이 노트는 학습자가 컨텍스트와 루트 렌더에 바로 쓰는 API만 펼친다.

### createContext

[createContext](https://react.dev/reference/react/createContext)는 컴포넌트가 제공하거나 읽을 컨텍스트를 만든다.

```js
const SomeContext = createContext(defaultValue)
```

컴포넌트 바깥에서 호출한다. `defaultValue`는 위에 맞는 제공자가 없을 때 쓰는 값이다. 의미 있는 기본값이 없으면 `null`을 지정한다. 기본값은 최후의 대체값이며 시간에 따라 바뀌지 않는다.

컨텍스트 객체 자체는 정보를 담지 않는다. 어떤 컨텍스트를 읽고 제공하는지만 나타낸다. React 19부터는 `<SomeContext value={theme}>`로 제공할 수 있다. 이전 버전에서는 `<SomeContext.Provider>`를 쓴다. `SomeContext.Consumer`는 `useContext` 이전의 읽기 방법이며, 새로 쓰는 코드는 `useContext()`로 읽는다.

값을 시간에 따라 바꾸려면 상태에 두고 제공자에 넘긴다. 컨텍스트를 여러 파일에서 쓰려면 별도 파일에서 만들어 내보내는 구성이 흔하다.

```js
import { createContext } from 'react';

export const ThemeContext = createContext('light');
export const AuthContext = createContext(null);
```

### createRoot

브라우저에서 React 트리를 시작하는 방법은 [04-installation.md](04-installation.md)에 있다.

## React DOM 폼 입력

React DOM Components는 브라우저의 HTML·SVG 컴포넌트를 지원한다. 학습자가 상태를 다룰 때 자주 보는 [`<input>`](https://react.dev/reference/react-dom/components/input)의 사용만 적는다.

제어 입력은 `value` 또는 `checked`를 넘기고, 그 값을 갱신하는 `onChange`를 함께 넘긴다. 텍스트 입력의 `value`는 문자열이고, 체크박스와 라디오의 `checked`는 불리언이다. 비제어 입력의 초기값은 `defaultValue`, `defaultChecked`다. `onChange`는 사용자가 값을 바꿀 때, 예를 들어 키를 누를 때마다 바로 실행되며 브라우저 `input` 이벤트처럼 동작한다.

Thinking in React는 `value`만 주고 `onChange`가 없으면 읽기 전용 필드가 된다고 적는다.

## Rules of React

레퍼런스 개요가 적는 규칙은 세 가지다.

- 컴포넌트와 Hook은 순수해야 한다. 순수하면 코드를 이해하고 디버그하기 쉽고, React가 컴포넌트와 Hook을 올바르게 최적화할 수 있다.
- React가 컴포넌트와 Hook을 호출한다. 필요할 때 렌더하는 책임은 React에 있다.
- Hook에는 호출 위치 규칙이 있다. Hook은 JavaScript 함수로 정의되지만, 호출할 수 있는 위치에 제약이 있는 재사용 UI 로직이다.

Hook 규칙의 사용법은 [15-custom-hooks.md](15-custom-hooks.md)에 있다.

이 노트가 본문을 펼치지 않았던 레퍼런스 페이지는 다음 노트에 있다.

- 나머지 Hook: [21-remaining-hooks.md](21-remaining-hooks.md)
- `<Profiler>`, `<Suspense>`, `<Activity>`, `<ViewTransition>`: [22-remaining-components.md](22-remaining-components.md)
- 나머지 React API: [23-remaining-apis.md](23-remaining-apis.md)
- React DOM 컴포넌트: [24-react-dom-components.md](24-react-dom-components.md)
- React DOM API, Client, Server, Static: [25-react-dom-apis.md](25-react-dom-apis.md)
- Compiler Configuration, Directives, Compiling Libraries: [26-compiler-reference.md](26-compiler-reference.md)
- DevTools, eslint-plugin-react-hooks: [27-devtools-and-eslint.md](27-devtools-and-eslint.md)
- Rules of React: [28-rules-of-react.md](28-rules-of-react.md)
- Server Components, Server Functions, `'use client'`, `'use server'`: [29-server-components-and-directives.md](29-server-components-and-directives.md)
- Legacy APIs: [30-legacy-apis.md](30-legacy-apis.md)

## 이 노트에서 펼치지 않은 공식 페이지

- Fragment, StrictMode, createContext, `<input>`의 Usage와 Troubleshooting 샌드박스 전체. 사용 요지는 위에 적었다
- createContext의 `SomeContext.Consumer` 레거시 읽기 세부
