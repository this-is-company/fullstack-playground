# Profiler, Suspense, Activity, ViewTransition

확인일: 2027-01-02

공식 출처:

- https://react.dev/reference/react/components
- https://react.dev/reference/react/Profiler
- https://react.dev/reference/react/Suspense
- https://react.dev/reference/react/Activity
- https://react.dev/reference/react/ViewTransition

Fragment와 StrictMode는 [17-reference-components-and-apis.md](17-reference-components-and-apis.md)에 있다. 이 노트는 나머지 내장 컴포넌트의 사용법을 정리한다.

## Profiler

[`<Profiler>`](https://react.dev/reference/react/Profiler)는 React 트리의 렌더 성능을 코드로 잰다.

```jsx
<Profiler id="App" onRender={onRender}>
  <App />
</Profiler>
```

`id`는 측정 대상을 구분하는 문자열이다. `onRender`는 트리의 컴포넌트가 커밋될 때 호출된다. 콜백은 `id`, `phase`(`"mount"` 또는 `"update"`), `actualDuration`, `baseDuration`, `startTime`, `commitTime`을 받는다. Profiler는 운영에서도 쓸 수 있지만, 측정 자체에 비용이 있으므로 필요할 때만 감싼다. 브라우저에서 시각적으로 보려면 React Developer Tools의 Profiler 패널을 쓴다.

## Suspense

[`<Suspense>`](https://react.dev/reference/react/Suspense)는 자식이 로딩을 끝낼 때까지 대체 UI를 보여 준다.

```jsx
<Suspense fallback={<Loading />}>
  <SomeComponent />
</Suspense>
```

- `children`: 실제로 보여 줄 UI. 렌더 중에 suspend되면 경계가 `fallback`으로 바뀐다.
- `fallback`: 로딩이 끝나지 않았을 때 보여 줄 UI. 보통 스피너나 스켈레톤처럼 가벼운 화면이다. `fallback`이 suspend되면 가장 가까운 부모 Suspense 경계가 켜진다.
- 실험 `defer`: `true`이면 아무것도 suspend하지 않아도 `fallback`을 먼저 보여 주고 자식을 나중에 렌더할 수 있다. 기본값은 `false`다.

주의할 점은 다음과 같다.

- Effect나 이벤트 핸들러 안의 데이터 가져오기는 Suspense가 감지하지 않는다.
- 처음 마운트되기 전에 suspend된 렌더의 상태는 보존되지 않는다. 준비가 되면 트리를 처음부터 다시 렌더한다.
- 이미 보이던 내용이 다시 suspend되면, 그 갱신이 `startTransition`이나 `useDeferredValue` 때문이 아닌 한 `fallback`이 다시 나온다.
- React는 suspend된 내용을 마지막 공개 이후 최대 300ms에 한 번 공개한다. 그 창 안에 준비된 경계는 함께 공개된다.

Suspense를 켜는 경우는 `lazy`로 불러오는 컴포넌트, `use`로 읽는 Promise, Suspense를 지원하는 프레임워크·라이브러리의 데이터 가져오기다.

## Activity

[`<Activity>`](https://react.dev/reference/react/Activity)는 자식의 UI와 내부 상태를 숨기고 복원한다.

```jsx
<Activity mode={isShowingSidebar ? "visible" : "hidden"}>
  <Sidebar />
</Activity>
```

- `children`: 보여 주고 숨길 UI.
- `mode`: `'visible'` 또는 `'hidden'`. 생략하면 `'visible'`.

경계가 `hidden`이면 React는 `display: "none"`으로 자식을 숨기고, Effect를 파괴해 구독을 정리한다. 숨겨진 동안에도 자식은 새 props에 맞춰 다시 렌더되지만, 나머지 내용보다 낮은 우선순위다. 다시 `visible`이 되면 이전 상태를 복원하고 Effect를 다시 만든다. 곧 다시 보일 내용을 버리지 않고, 숨긴 동안 부수 효과가 없게 하는 장치다.

`ViewTransition` 안에서 Activity가 Transition으로 보이게 되면 enter 애니메이션이, 숨겨지면 exit 애니메이션이 켜진다. 텍스트만 반환하는 컴포넌트를 `hidden` Activity로 감싸면 DOM에 해당하는 요소가 없어 아무것도 그리지 않는다.

## ViewTransition

[`<ViewTransition>`](https://react.dev/reference/react/ViewTransition)은 Transition과 Suspense로 컴포넌트 트리를 애니메이션한다.

```jsx
import {ViewTransition} from 'react';

<ViewTransition>
  <Page />
</ViewTransition>
```

트리를 `<ViewTransition>`으로 감싸면 enter, exit, update, share 애니메이션을 줄 수 있다. 같은 `name`을 가진 요소는 공유 요소 전환으로 이어질 수 있다. 애니메이션의 원인은 `startTransition`과 `addTransitionType`으로 구분한다. CSS 클래스나 JavaScript 이벤트로 전환을 맞춤 설정할 수 있다.

`<ViewTransition>`이 켜지지 않으면, 갱신이 Transition인지, 경계가 마운트·언마운트·이름 변경을 겪는지 본다. 같은 `name`의 `<ViewTransition>`이 동시에 두 개 마운트되면 오류가 난다.

## 이 노트에서 펼치지 않은 공식 페이지

- Suspense Usage와 Troubleshooting의 나머지 샌드박스 전체
- Activity Usage의 나머지 샌드박스 전체
- ViewTransition의 애니메이션 예제와 Troubleshooting 전체
- Profiler `onRender` 인수의 세부 측정 예
