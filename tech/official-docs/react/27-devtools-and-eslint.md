# React DevTools 성능 트랙과 eslint-plugin-react-hooks

확인일: 2027-01-02

공식 출처:

- https://react.dev/learn/react-developer-tools
- https://react.dev/reference/dev-tools/react-performance-tracks
- https://react.dev/reference/dev-tools/react-devtools-cdt-mcp
- https://react.dev/reference/eslint-plugin-react-hooks
- https://react.dev/reference/eslint-plugin-react-hooks/lints/exhaustive-deps
- https://react.dev/reference/eslint-plugin-react-hooks/lints/rules-of-hooks
- https://react.dev/reference/eslint-plugin-react-hooks/lints/component-hook-factories
- https://react.dev/reference/eslint-plugin-react-hooks/lints/config
- https://react.dev/reference/eslint-plugin-react-hooks/lints/error-boundaries
- https://react.dev/reference/eslint-plugin-react-hooks/lints/gating
- https://react.dev/reference/eslint-plugin-react-hooks/lints/globals
- https://react.dev/reference/eslint-plugin-react-hooks/lints/immutability
- https://react.dev/reference/eslint-plugin-react-hooks/lints/incompatible-library
- https://react.dev/reference/eslint-plugin-react-hooks/lints/preserve-manual-memoization
- https://react.dev/reference/eslint-plugin-react-hooks/lints/purity
- https://react.dev/reference/eslint-plugin-react-hooks/lints/refs
- https://react.dev/reference/eslint-plugin-react-hooks/lints/set-state-in-effect
- https://react.dev/reference/eslint-plugin-react-hooks/lints/set-state-in-render
- https://react.dev/reference/eslint-plugin-react-hooks/lints/static-components
- https://react.dev/reference/eslint-plugin-react-hooks/lints/unsupported-syntax
- https://react.dev/reference/eslint-plugin-react-hooks/lints/use-memo

브라우저 확장 설치는 [19-setup-editor-typescript-devtools.md](19-setup-editor-typescript-devtools.md)에 있다.

## React Performance tracks

[React Performance tracks](https://react.dev/reference/dev-tools/react-performance-tracks)는 브라우저 개발자 도구 Performance 패널 타임라인에 나타나는 React 전용 항목이다. 네트워크 요청, JavaScript 실행, 이벤트 루프와 같은 타임라인에서 React 이벤트를 본다.

개발 빌드에서는 기본으로 켜진다. 프로파일링 빌드에서는 Scheduler 트랙만 기본으로 켜지고, Components 트랙은 `<Profiler>`로 감싼 하위 트리만 나열한다. React Developer Tools 확장이 켜져 있으면 `<Profiler>` 없이도 모든 컴포넌트가 Components 트랙에 들어간다. 프로파일링 빌드에는 Server 트랙이 없다. 운영 빌드에서는 계측 비용 때문에 기본으로 꺼져 있다. Server Components와 Server Requests 트랙은 개발 빌드에서만 있다.

프로파일링 빌드를 쓰려면 `react-dom/client` 대신 `react-dom/profiling`을 쓴다. 각 import를 고치기보다 번들러 alias로 바꾸는 편을 권한다.

Scheduler 트랙은 우선순위별 작업을 네 하위 트랙으로 보여 준다.

- Blocking: 사용자 상호작용 등으로 시작된 동기 갱신
- Transition: `startTransition` 등으로 시작된 백그라운드 작업
- Suspense: fallback 표시나 내용 공개
- Idle: 더 높은 우선순위 작업이 없을 때의 작업

한 번의 렌더 패스는 Update, Render, Commit, Remaining Effects로 나뉜다. 렌더 중에 새 갱신이 예약되면 React가 끝난 작업을 버리고 다시 시작할 수 있다. 개발 빌드에서는 Cascading update 항목을 눌러 어떤 컴포넌트가 갱신을 예약했는지 볼 수 있다.

Components 트랙은 컴포넌트 렌더와 자손 렌더 시간을 flamegraph로 보여 준다. Effect 시간도 다른 색으로 보여 준다. 기본으로는 0.05ms 이상이거나 갱신을 일으킨 Effect만 나온다. Mount, Unmount, 그리고 `<Activity>`의 Reconnect·Disconnect가 표시될 수 있다. 개발 빌드에서 렌더 항목을 누르면 바뀐 props를 볼 수 있다.

## react-devtools-cdt-mcp

[React DevTools for agents](https://react.dev/reference/dev-tools/react-devtools-cdt-mcp)의 `react-devtools-cdt-mcp`는 **실험** 도구다. Chrome DevTools MCP의 실험적 서드파티 개발자 도구 API 위에 있으며, 도구와 출력이 릴리스마다 바뀔 수 있다.

이 라이브러리는 디버그할 페이지에 import한다.

```js
import 'react-devtools-cdt-mcp/register';
```

페이지 안에서 React 도구를 등록한다. Chrome DevTools MCP가 그 페이지에 연결되면 도구를 발견하고, 에이전트가 컴포넌트 트리, props, Hook, owner, 소스 위치, 렌더 시간을 읽을 수 있다. 이 패키지 자체는 MCP 서버가 아니며 MCP 클라이언트 설정에 넣지 않는다. 설정하는 MCP 서버는 Chrome DevTools MCP다.

## eslint-plugin-react-hooks

[`eslint-plugin-react-hooks`](https://react.dev/reference/eslint-plugin-react-hooks)는 Rules of React를 지키게 하는 ESLint 규칙이다. 확인 시점 페이지 표기는 `rc`다. `exhaustive-deps`와 `rules-of-hooks` 같은 기본 패턴과, React Compiler가 표시하는 문제를 다룬다. 컴파일러 진단은 앱이 컴파일러를 아직 쓰지 않아도 이 플러그인으로 볼 수 있다.

컴파일러가 진단을 내면 지원하지 않는 패턴이나 Rules of React 위반을 정적으로 찾은 것이고, 그 컴포넌트와 Hook은 건너뛰고 나머지는 컴파일한다. 모든 위반을 한꺼번에 고칠 필요는 없다.

`recommended` 프리셋에 들어 있는 규칙은 다음과 같다.

| 규칙 | 검사하는 것 |
| --- | --- |
| `exhaustive-deps` | `useEffect`, `useMemo`, `useCallback` 의존성 배열에 필요한 값이 모두 있는지 |
| `rules-of-hooks` | 컴포넌트와 Hook이 Rules of Hooks를 지키는지. `use`는 조건과 루프에서 호출할 수 있다 |
| `component-hook-factories` | 중첩 컴포넌트나 Hook을 정의하는 고차 함수 |
| `config` | 컴파일러 설정 옵션 이름과 값 타입 |
| `error-boundaries` | 자식 오류를 try/catch가 아니라 Error Boundary로 다루는지 |
| `gating` | gating 모드 설정 |
| `globals` | 렌더 중 전역 값의 대입·변경 |
| `immutability` | props, state 등 불변 값의 변경 |
| `incompatible-library` | 메모이제이션과 맞지 않는 라이브러리 사용 |
| `preserve-manual-memoization` | 기존 수동 메모이제이션을 컴파일러가 유지하는지 |
| `purity` | 알려진 불순 함수로 컴포넌트·Hook의 순수성을 깨는지 |
| `refs` | 렌더 중 ref를 읽거나 쓰지 않는지 |
| `set-state-in-effect` | Effect 안에서 동기적으로 상태를 설정하는지. 렌더 중에 데이터를 변환하라고 안내한다 |
| `set-state-in-render` | 렌더 중에 상태를 설정하는지 |
| `static-components` | 컴포넌트를 매 렌더 새로 만들지 않는지 |
| `unsupported-syntax` | React Compiler가 지원하지 않는 문법 |
| `use-memo` | 반환값 없이 `useMemo`를 쓰는지 |

`exhaustive-deps`를 속이려 의존성을 빼면 오래된 값을 쓰는 stale closure가 난다. 린터와 싸우게 되면 코드를 재구성한다. 방법은 [Removing Effect Dependencies](https://react.dev/learn/removing-effect-dependencies)에 있다.

## 이 노트에서 펼치지 않은 공식 페이지

- Performance tracks의 Server Requests, Server Components 세부 화면 설명 전체
- `react-devtools-cdt-mcp`의 개별 도구 목록과 출력 형식 전체
- 위 린트 각 페이지의 Invalid/Valid 예제 전체
