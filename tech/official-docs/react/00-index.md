# React 학습 노트

확인일: 2027-01-01

공식 출처:

- https://react.dev/
- https://react.dev/learn
- https://react.dev/reference/react

이 폴더는 React 공식 문서의 Learn과 Reference를 따라 사용법을 정리한다. 컴포넌트, JSX, props, 상태, 이벤트, 목록, 조건부 렌더링, 상태 공유, Effect, ref와 학습자가 쓰는 주요 Hook을 공식 예와 함께 적는다. Vue는 [../vue/](../vue/)에, Ant Design은 [../ant-design/](../ant-design/)에 있다.

주간 변경 확인 때 다시 읽을 공식 주소:

- https://react.dev/
- https://react.dev/learn
- https://react.dev/learn/describing-the-ui
- https://react.dev/learn/adding-interactivity
- https://react.dev/learn/managing-state
- https://react.dev/learn/escape-hatches
- https://react.dev/reference/react
- https://react.dev/reference/react/hooks

## 파일

Learn 목차 순서다.

| 파일 | 공부하는 것 |
| --- | --- |
| [01-quick-start.md](01-quick-start.md) | Quick Start의 컴포넌트, JSX, 목록, 이벤트, 상태, props |
| [02-tutorial-tic-tac-toe.md](02-tutorial-tic-tac-toe.md) | 틱택토 튜토리얼의 컴포넌트, 불변 갱신, 시간 여행 |
| [03-thinking-in-react.md](03-thinking-in-react.md) | 컴포넌트 계층, 정적 화면, 최소 상태, 역방향 데이터 흐름 |
| [04-installation.md](04-installation.md) | 설치, 권장 프레임워크, `createRoot` |
| [05-components-and-jsx.md](05-components-and-jsx.md) | 첫 컴포넌트, 가져오기·내보내기, JSX 규칙, 중괄호 |
| [06-props.md](06-props.md) | props 전달과 읽기, 기본값, `children` |
| [07-conditional-rendering-and-lists.md](07-conditional-rendering-and-lists.md) | `if`, `? :`, `&&`, `map`, `filter`, `key` |
| [08-purity-and-ui-tree.md](08-purity-and-ui-tree.md) | 순수한 컴포넌트, Strict Mode, 렌더 트리 |
| [09-events.md](09-events.md) | 이벤트 핸들러, 전파, 기본 동작 |
| [10-state.md](10-state.md) | `useState`, 여러 상태 변수, 상태의 지역성 |
| [11-render-and-state-updates.md](11-render-and-state-updates.md) | 렌더와 커밋, 스냅샷, 갱신 큐, 객체·배열 |
| [12-managing-state.md](12-managing-state.md) | 상태 올리기, 리듀서, 컨텍스트 |
| [13-refs.md](13-refs.md) | `useRef`, DOM 포커스와 스크롤 |
| [14-effects.md](14-effects.md) | `useEffect`, 불필요한 Effect, 의존성, Effect Event |
| [15-custom-hooks.md](15-custom-hooks.md) | 커스텀 Hook, Rules of Hooks |

Reference 순서다.

| 파일 | 공부하는 것 |
| --- | --- |
| [16-reference-hooks.md](16-reference-hooks.md) | 학습자가 쓰는 내장 Hook의 서명과 사용 |
| [17-reference-components-and-apis.md](17-reference-components-and-apis.md) | 내장 컴포넌트, `createContext`, `<input>`, Rules of React |

이전의 짧은 파일 `01-docs.md`, `02-quick-start.md`는 위 학습 노트로 바꿨다.

## 펼치지 않은 범위

요청한 주제는 Learn 장과, 학습자가 쓰는 Hook·컴포넌트·API를 중심으로 펼쳤다. 폴더 전체에서 본문을 펼치지 않은 공식 범위는 다음과 같다. 각 노트 끝에도 그 노트가 펼치지 않은 페이지를 적었다.

- Learn: Build a React App from Scratch, Add React to an Existing Project, Editor Setup, Using TypeScript, React Developer Tools, React Compiler 장 전체, Your UI as a Tree 본문 세부
- Learn Managing State와 Escape Hatches의 챌린지 정답, 튜토리얼 중간 단계 전체
- Reference Hooks: `useOptimistic`, `useImperativeHandle`, `useInsertionEffect`, `useDebugValue`, `useSyncExternalStore` 본문
- Reference Components: `<Profiler>`, `<Suspense>`, `<Activity>`, `<ViewTransition>` 본문
- Reference APIs: `act`, `addTransitionType`, `cache`, `cacheSignal`, `captureOwnerStack`, `lazy`, `memo`, `startTransition`, `use`, 실험 taint API
- React DOM: `useFormStatus`, HTML·SVG 컴포넌트 나머지, `hydrateRoot`, Server APIs, Static APIs, `createPortal`과 리소스 힌트 API
- React Compiler, React DevTools, eslint-plugin-react-hooks 린트별 문서
- React Server Components, Server Functions, `'use client'`, `'use server'`
- Legacy APIs 전체
