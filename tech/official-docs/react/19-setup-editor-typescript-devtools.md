# 편집기, TypeScript, React Developer Tools

확인일: 2027-01-02

공식 출처:

- https://react.dev/learn/setup
- https://react.dev/learn/editor-setup
- https://react.dev/learn/typescript
- https://react.dev/learn/react-developer-tools

[Setup](https://react.dev/learn/setup)은 React가 편집기, TypeScript, 브라우저 확장, 컴파일러와 함께 쓰인다고 적고, 다음 네 페이지로 환경을 준비하게 한다.

## 편집기 설정

[Editor Setup](https://react.dev/learn/editor-setup)은 설정이 맞는 편집기가 코드를 읽기 쉽고 쓰기 빠르게 하며, 작성 중에 버그를 잡을 수도 있다고 설명한다.

가장 많이 쓰이는 편집기 중 하나로 VS Code를 든다. 확장 시장이 크고 GitHub 같은 서비스와 잘 맞는다. 커뮤니티가 쓰는 다른 편집기로 WebStorm, Sublime Text, Vim을 적는다.

권하는 기능은 다음과 같다.

- 린트: JavaScript 린터로 ESLint를 든다. React용 권장 설정은 `eslint-config-react-app`이고, VS Code에는 공식 ESLint 확장을 넣는다. 프로젝트에 `eslint-plugin-react-hooks`의 규칙을 모두 켜야 한다고 강조한다. 이 규칙은 가장 심한 버그를 일찍 잡는다.
- 서식: Prettier가 탭, 들여쓰기, 따옴표를 설정에 맞게 다시 맞춘다. 이상적인 설정은 파일을 저장할 때 Prettier가 실행되는 것이다.
- 저장 시 서식: VS Code에서 Command Palette를 열고 settings를 찾은 뒤, “format on save”를 켠다.

ESLint 프리셋에 서식 규칙이 있으면 Prettier와 충돌할 수 있다. `eslint-config-prettier`로 ESLint의 서식 규칙을 끄고, ESLint는 논리 실수만 잡게 하라고 권한다. PR 전에 서식이 맞는지 확인하려면 CI에서 `prettier --check`를 쓴다.

## TypeScript

[Using TypeScript](https://react.dev/learn/typescript)는 TypeScript가 JSX를 기본으로 지원하고, `@types/react`와 `@types/react-dom`을 넣으면 React Web 타입을 쓸 수 있다고 적는다.

```bash
npm install --save-dev @types/react @types/react-dom
```

`tsconfig.json`에서는 `lib`에 `dom`이 있어야 하고, `jsx`는 유효한 값 중 하나로 둔다. 대부분의 앱은 `preserve`로 충분하다고 한다. JSX가 있는 파일은 `.tsx` 확장자를 쓴다.

컴포넌트 props 타입은 인라인으로 쓰거나 `interface`/`type`으로 적는다.

```tsx
interface MyButtonProps {
  title: string;
  disabled: boolean;
}

function MyButton({ title, disabled }: MyButtonProps) {
  return (
    <button disabled={disabled}>{title}</button>
  );
}
```

Hook 타입의 사용은 다음과 같다.

- `useState`는 초기값으로 타입을 추론한다. 합 타입이 필요하면 `useState<Status>("idle")`처럼 타입 인수를 준다.
- `useReducer`는 초기 상태에서 리듀서 타입을 추론한다. 초기 상태에 타입을 붙이는 편이 낫다.
- `useContext`의 값 타입은 `createContext`에 넘긴 값에서 추론한다. 기본값이 없으면 `createContext<Shape | null>(null)`로 만들고, 소비하는 Hook에서 `null`이면 오류를 던져 타입에서 `null`을 없앤다.
- `useMemo`, `useCallback`의 타입은 첫 인수의 반환값에서 추론한다. React Compiler는 수동 메모이제이션을 줄인다고 페이지가 적는다.

자주 쓰는 `@types/react` 타입은 다음과 같다.

- DOM 이벤트: `React.ChangeEvent<HTMLInputElement>`. 목록에 없는 이벤트는 모든 이벤트의 기반인 `React.SyntheticEvent`를 쓴다.
- `children`: `React.ReactNode`는 JSX children이 될 수 있는 모든 값의 합이고, `React.ReactElement`는 JSX 요소만이다. TypeScript로는 `<li>`만 children으로 받게 제한할 수 없다고 적는다.
- 인라인 스타일: `React.CSSProperties`.

문서 샌드박스는 TypeScript 코드를 실행하지만 타입 검사는 하지 않는다. 타입 검사는 TypeScript Playground나 더 완전한 온라인 샌드박스에서 한다.

## React Developer Tools

[React Developer Tools](https://react.dev/learn/react-developer-tools)는 컴포넌트를 검사하고, props와 상태를 고치고, 성능 문제를 찾는 도구다.

웹사이트는 브라우저 확장으로 디버그하는 편이 가장 쉽다. Chrome, Firefox, Edge용 확장이 있다. React로 만든 사이트를 열면 Components와 Profiler 패널이 보인다.

Safari 등 다른 브라우저에서는 `react-devtools` npm 패키지를 설치하고, 터미널에서 `react-devtools`를 연 뒤, 사이트 `<head>` 맨 앞에 `<script src="http://localhost:8097"></script>`를 넣고 새로고침한다.

React Native 앱은 내장 디버거인 React Native DevTools를 쓴다. React Native 0.76 이전 버전은 위 단독 DevTools 빌드를 쓴다.

브라우저 Performance 패널에 나오는 React 전용 트랙과, 실험 도구 `react-devtools-cdt-mcp`는 [27-devtools-and-eslint.md](27-devtools-and-eslint.md)에 있다.

## 이 노트에서 펼치지 않은 공식 페이지

- TypeScript Handbook과 TypeScript 릴리스 노트
- 커뮤니티 React TypeScript Cheatsheet
- WebStorm, Sublime Text, Vim 각각의 설정 본문
- React Native DevTools의 네이티브 디버그 본문
