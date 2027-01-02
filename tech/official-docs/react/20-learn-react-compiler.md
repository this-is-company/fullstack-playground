# React Compiler 학습 장

확인일: 2027-01-02

공식 출처:

- https://react.dev/learn/react-compiler
- https://react.dev/learn/react-compiler/introduction
- https://react.dev/learn/react-compiler/installation
- https://react.dev/learn/react-compiler/incremental-adoption
- https://react.dev/learn/react-compiler/debugging

[React Compiler](https://react.dev/learn/react-compiler) 장은 컴파일러가 하는 일, 설치, 점진적 도입, 디버그를 네 페이지로 나눈다. 설정 값과 지시어의 레퍼런스는 [26-compiler-reference.md](26-compiler-reference.md)에 있다.

## 컴파일러가 하는 일

[Introduction](https://react.dev/learn/react-compiler/introduction)은 React Compiler를 빌드 때 React 앱을 자동으로 최적화하는 도구로 소개한다. 일반 JavaScript와 함께 동작하고 [Rules of React](https://react.dev/reference/rules)를 이해하므로, 쓰기 위해 코드를 다시 작성할 필요는 없다고 적는다.

React는 최적화 없이도 충분히 빠른 경우가 많다. 다만 응답성을 지키려면 컴포넌트와 값을 수동으로 메모이제이션해야 할 때가 있다. 수동 메모이제이션은 번거롭고, 틀리기 쉽고, 유지할 코드가 늘어난다. 컴파일러는 이 최적화를 대신한다.

컴파일러가 없을 때는 `memo`, `useMemo`, `useCallback`을 직접 쓴다. 공식 예는 `useCallback`으로 `handleClick`을 감싸도 `onClick={() => handleClick(item)}`이 매 렌더 새 함수를 만들어 memo가 깨진다고 보여 준다. 컴파일러는 화살표 함수가 있어도 `Item`이 `props.onClick`이 바뀔 때만 다시 렌더되게 최적화할 수 있다.

컴파일러가 있으면 같은 컴포넌트를 수동 메모이제이션 없이 쓴다.

```js
function ExpensiveComponent({ data, onClick }) {
  const processedData = expensiveProcessing(data);

  const handleClick = (item) => {
    onClick(item.id);
  };

  return (
    <div>
      {processedData.map(item => (
        <Item key={item.id} onClick={() => handleClick(item)} />
      ))}
    </div>
  );
}
```

자동 메모이제이션은 주로 갱신 성능을 높인다.

- 부모가 다시 렌더될 때, 입력이 바뀌지 않은 자식의 연쇄 리렌더를 건너뛴다.
- 렌더 중 비싼 계산 결과를 캐시한다. 컴파일러는 React 컴포넌트와 Hook만 메모이제이션하고, 여러 컴포넌트 사이에서 캐시를 공유하지 않는다. 비싼 함수를 여러 곳에서 쓰면 React 바깥에서 자체 메모이제이션을 고려하라고 한다.

확인 시점 소개 페이지는 컴파일러가 안정이고 운영에서 시험되었다고 적는다. 운영에 올릴지는 코드베이스가 Rules of React를 얼마나 잘 지키는지에 달려 있다. 지금은 선택 사항이지만, 앞으로 일부 기능은 컴파일러가 있어야 완전히 동작할 수 있다고 한다.

지원 빌드 도구는 Babel, Vite, Metro, Rsbuild 등이다. 컴파일러는 핵심 컴파일러를 감싼 가벼운 Babel 플러그인이다. swc와 oxc의 1급 지원을 준비하고 있다고 적는다. Next.js는 v15.3.1 이상에서 swc가 호출하는 React Compiler를 켤 수 있다.

`useMemo`, `useCallback`, `memo`는 컴파일러와 함께 탈출구로 계속 쓸 수 있다. 메모이제이션된 값을 Effect 의존성으로 써서 Effect가 반복 실행되지 않게 하는 경우가 해당한다. 새 코드는 메모이제이션을 컴파일러에 맡기고, 정밀한 제어가 필요할 때 `useMemo`/`useCallback`을 쓴다. 기존 코드는 수동 메모이제이션을 그대로 두거나, 지우기 전에 시험하라고 권한다. 지우면 컴파일 결과가 바뀔 수 있다.

## 설치

[Installation](https://react.dev/learn/react-compiler/installation)은 컴파일러가 React 19에서 가장 잘 동작하고, React 17·18도 지원한다고 적는다.

```bash
npm install -D babel-plugin-react-compiler@latest
```

기본 설정만으로 동작하도록 설계되어 있다. React 19 미만을 대상으로 할 때는 설정 레퍼런스를 본다. Babel 플러그인 목록에서는 컴파일러가 **맨 앞**에 있어야 한다. 컴파일러는 원래 소스 정보가 필요하므로 다른 변환보다 먼저 코드를 처리해야 한다.

```js
module.exports = {
  plugins: [
    'babel-plugin-react-compiler',
    // ... other plugins
  ],
};
```

Vite 6.0.0 이후의 `@vitejs/plugin-react`에서는 `reactCompilerPreset`을 쓸 수 있다.

```js
import { defineConfig } from 'vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';

export default defineConfig({
  plugins: [
    react(),
    babel({
      presets: [reactCompilerPreset()]
    }),
  ],
});
```

`@vitejs/plugin-react@6.0.0`에서는 인라인 Babel 옵션이 제거되었다. 더 오래된 버전에서는 `react({ babel: { plugins: ['babel-plugin-react-compiler'] } })`를 쓴다. Next.js, Expo, Rspack, Rsbuild는 각 제품 문서를 보라고 안내한다. React Router는 `vite-plugin-babel`에 컴파일러 플러그인을 넣는다. Webpack은 커뮤니티 로더가 있다고 적는다. React Native의 Metro는 Babel을 쓰므로 Babel 절을 따른다.

ESLint 연동은 `eslint-plugin-react-hooks`의 `recommended-latest` 프리셋에 들어 있다. 린트가 오류를 내면 그 컴포넌트나 Hook은 컴파일러가 최적화를 건너뛴다. 나머지 코드는 계속 최적화된다. 모든 위반을 한꺼번에 고칠 필요는 없다.

설치 뒤에는 개발 모드에서 React DevTools를 열고, 컴포넌트 이름 옆의 “Memo ✨” 배지를 본다. 빌드 결과에는 `react/compiler-runtime`의 `_c`와 메모 캐시가 들어 있다.

문제가 있는 컴포넌트는 `"use no memo"`로 잠시 최적화를 끌 수 있다. 원인을 고친 뒤에는 지시어를 지운다.

## 점진적 도입

[Incremental Adoption](https://react.dev/learn/react-compiler/incremental-adoption)은 컴파일러를 코드의 일부에만 먼저 적용할 수 있다고 설명한다. 작은 범위에서 동작과 성능을 확인하고, Rules of React 위반을 범위가 넓어질 때마다 고칠 수 있다. A/B 시험으로 실제 영향을 잴 수도 있다.

방법은 세 가지다.

1. Babel `overrides`로 특정 디렉터리에만 플러그인을 적용한다.
2. `compilationMode: 'annotation'`으로 `"use memo"`를 적은 함수만 컴파일한다.
3. `gating`으로 런타임 기능 플래그에 따라 최적화 코드를 쓰거나 원본 코드를 쓴다.

```js
function TodoList({ todos }) {
  "use memo";
  const sortedTodos = todos.slice().sort();
  return (
    <ul>
      {sortedTodos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}
```

`annotation` 모드에서는 최적화할 컴포넌트와 커스텀 Hook마다 `"use memo"`를 적어야 한다. 문제가 생기면 `"use no memo"`로 해당 컴포넌트를 잠시 뺀다.

## 디버그

[Debugging and Troubleshooting](https://react.dev/learn/react-compiler/debugging)은 컴파일러가 Rules of React를 지키는 코드를 다루고, 규칙을 깨뜨릴 수 있는 코드는 앱 동작을 바꾸지 않도록 최적화를 건너뛴다고 설명한다.

- 컴파일 오류: 빌드 때 나서 코드를 컴파일하지 못하게 한다. 드물다. 예상치 못한 빌드 오류는 컴파일러 버그일 가능성이 크므로 react/react 이슈로 보고하라고 한다.
- 런타임 문제: 컴파일된 코드가 예상과 다르게 동작한다. 컴파일러가 놓친 Rules of React 위반이 원인인 경우가 많다.

코드를 메모이제이션의 **정확성**에 기대게 짜 두면 앱이 깨질 수 있다. 컴파일러가 수동 메모이제이션과 다른 방식으로 메모이제이션하면 Effect가 더 자주 실행되거나, 무한 루프가 나거나, 갱신이 빠질 수 있다.

1. Effect가 객체·배열의 참조 동등성에 기대는 경우
2. 의존성 배열이 안정적인 참조를 필요로 하는 경우
3. 참조 비교로 캐시나 최적화를 하는 경우

런타임 문제를 볼 때는 `"use no memo"`로 그 컴포넌트의 컴파일을 끈다. 문제가 사라지면 Rules of React 위반일 가능성이 크다. 수동 메모이제이션을 모두 빼도 버그가 남으면 메모이제이션과 상관없이 고쳐야 하는 규칙 위반이다. 고친 뒤에는 `"use no memo"`를 지우고 DevTools의 ✨ 배지를 확인한다.

## 이 노트에서 펼치지 않은 공식 페이지

- React Compiler Playground의 각 예제 전체
- Next.js, Expo, Rspack, Rsbuild의 컴파일러 설정 본문
- React Compiler Working Group 논의
