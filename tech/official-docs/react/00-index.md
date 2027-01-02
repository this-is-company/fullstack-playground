# React 학습 노트

확인일: 2027-01-02

공식 출처:

- https://react.dev/
- https://react.dev/learn
- https://react.dev/reference/react
- https://react.dev/llms.txt

이 폴더는 React 공식 문서의 Learn과 Reference를 따라 사용법을 정리한다. 컴포넌트, JSX, props, 상태, 이벤트, 목록, 조건부 렌더링, 상태 공유, Effect, ref, 학습자가 쓰는 Hook, 설치와 도구, Compiler, 나머지 React DOM API, Server Components, Legacy API를 공식 예와 함께 적는다. Learn 챌린지는 공식 풀이가 쓰는 방법을 요약한다. Vue는 [../vue/](../vue/)에, Ant Design은 [../ant-design/](../ant-design/)에 있다.

주간 변경 확인 때 다시 읽을 공식 주소:

- https://react.dev/
- https://react.dev/learn
- https://react.dev/learn/describing-the-ui
- https://react.dev/learn/adding-interactivity
- https://react.dev/learn/managing-state
- https://react.dev/learn/escape-hatches
- https://react.dev/learn/installation
- https://react.dev/learn/setup
- https://react.dev/learn/react-compiler
- https://react.dev/reference/react
- https://react.dev/reference/react/hooks
- https://react.dev/reference/react-dom
- https://react.dev/reference/rsc/server-components
- https://react.dev/reference/react/legacy
- https://react.dev/llms.txt

## 파일

Learn 목차 순서다.

| 파일 | 공부하는 것 |
| --- | --- |
| [01-quick-start.md](01-quick-start.md) | Quick Start의 컴포넌트, JSX, 목록, 이벤트, 상태, props |
| [02-tutorial-tic-tac-toe.md](02-tutorial-tic-tac-toe.md) | 틱택토 튜토리얼의 중간 단계, 불변 갱신, 시간 여행 |
| [03-thinking-in-react.md](03-thinking-in-react.md) | 컴포넌트 계층, 정적 화면, 최소 상태, 역방향 데이터 흐름 |
| [04-installation.md](04-installation.md) | 설치, 권장 프레임워크, `createRoot` |
| [05-components-and-jsx.md](05-components-and-jsx.md) | 첫 컴포넌트, 가져오기·내보내기, JSX 규칙, 중괄호, 챌린지 |
| [06-props.md](06-props.md) | props 전달과 읽기, 기본값, `children`, 챌린지 |
| [07-conditional-rendering-and-lists.md](07-conditional-rendering-and-lists.md) | `if`, `? :`, `&&`, `map`, `filter`, `key`, 챌린지 |
| [08-purity-and-ui-tree.md](08-purity-and-ui-tree.md) | 순수한 컴포넌트, Strict Mode, 렌더 트리, 모듈 의존 트리 |
| [09-events.md](09-events.md) | 이벤트 핸들러, 전파, 기본 동작, 챌린지 |
| [10-state.md](10-state.md) | `useState`, 여러 상태 변수, 이전 렌더 정보, 챌린지 |
| [11-render-and-state-updates.md](11-render-and-state-updates.md) | 렌더와 커밋, 스냅샷, 갱신 큐, 객체·배열, 챌린지 |
| [12-managing-state.md](12-managing-state.md) | 상태 구조, 상태 올리기, 리듀서, 컨텍스트, 챌린지 |
| [13-refs.md](13-refs.md) | `useRef`, DOM 포커스와 스크롤, 챌린지 |
| [14-effects.md](14-effects.md) | `useEffect`, 불필요한 Effect, 의존성, Effect Event, 챌린지 |
| [15-custom-hooks.md](15-custom-hooks.md) | 커스텀 Hook, Rules of Hooks, 챌린지 |
| [18-build-from-scratch-and-existing.md](18-build-from-scratch-and-existing.md) | 처음부터 앱 만들기, 기존 프로젝트에 React 넣기 |
| [19-setup-editor-typescript-devtools.md](19-setup-editor-typescript-devtools.md) | 편집기, TypeScript, React Developer Tools |
| [20-learn-react-compiler.md](20-learn-react-compiler.md) | React Compiler 소개, 설치, 점진 도입, 디버그 |

Reference 순서다.

| 파일 | 공부하는 것 |
| --- | --- |
| [16-reference-hooks.md](16-reference-hooks.md) | 학습자가 쓰는 내장 Hook의 서명과 사용 |
| [17-reference-components-and-apis.md](17-reference-components-and-apis.md) | Fragment, StrictMode, `createContext`, `<input>`, Rules of React 개요 |
| [21-remaining-hooks.md](21-remaining-hooks.md) | `useOptimistic`, `useImperativeHandle`, `useInsertionEffect`, `useDebugValue`, `useSyncExternalStore`, `useFormStatus` |
| [22-remaining-components.md](22-remaining-components.md) | `<Profiler>`, `<Suspense>`, `<Activity>`, `<ViewTransition>` |
| [23-remaining-apis.md](23-remaining-apis.md) | `lazy`, `memo`, `startTransition`, `use`, `act`, `cache`, taint API |
| [24-react-dom-components.md](24-react-dom-components.md) | 공통 props, form, 리소스·메타데이터 컴포넌트, SVG |
| [25-react-dom-apis.md](25-react-dom-apis.md) | 포털, 리소스 힌트, `hydrateRoot`, 서버·정적 API |
| [26-compiler-reference.md](26-compiler-reference.md) | Compiler 설정, 지시어, 라이브러리 컴파일 |
| [27-devtools-and-eslint.md](27-devtools-and-eslint.md) | Performance tracks, DevTools for agents, eslint 린트 |
| [28-rules-of-react.md](28-rules-of-react.md) | 순수성, React가 컴포넌트와 Hook을 호출함, Rules of Hooks |
| [29-server-components-and-directives.md](29-server-components-and-directives.md) | Server Components, Server Functions, `'use client'`, `'use server'` |
| [30-legacy-apis.md](30-legacy-apis.md) | `Children`, `cloneElement`, `Component`, `forwardRef` 등 레거시 API |

이전의 짧은 파일 `01-docs.md`, `02-quick-start.md`는 위 학습 노트로 바꿨다.

## 펼치지 않은 범위

요청한 주제는 Learn 장과 Reference 목차의 공식 React 페이지를 중심으로 펼쳤다. 폴더 전체에서 본문을 펼치지 않은 공식 범위는 다음과 같다. 각 노트 끝에도 그 노트가 펼치지 않은 페이지를 적었다.

- 공식 문서가 아닌 자료: MDN·javascript.info·TypeScript Handbook, Vite·Parcel·Next.js 등 빌드 도구와 프레임워크 자체 문서, HTML to JSX 변환기, 컨퍼런스 영상
- 글이 아닌 자료: 목업·트리·렌더 단계 그림, 샌드박스 CSS, CodeSandbox 화면
- 레퍼런스 Usage/Troubleshooting 샌드박스와 린트 Invalid/Valid 예제 전체. 각 노트는 서명과 사용 요지, 챌린지 방향만 적는다
- 틱택토 Wrapping up 개선 과제. 공식 페이지가 풀이 본문을 싣지 않는다
- Component 생명주기 세부 전체. 새 코드는 함수 컴포넌트를 권한다
- Server Components를 구현하는 번들러 하위 API. 문서가 semver를 따르지 않는다고 적는다
- React 18 문서에만 남아 있는, React 19에서 제거된 API의 이전 페이지
