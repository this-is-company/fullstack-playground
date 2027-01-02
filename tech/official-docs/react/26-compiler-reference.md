# React Compiler 설정, 지시어, 라이브러리 컴파일

확인일: 2027-01-02

공식 출처:

- https://react.dev/reference/react-compiler/configuration
- https://react.dev/reference/react-compiler/compilationMode
- https://react.dev/reference/react-compiler/gating
- https://react.dev/reference/react-compiler/logger
- https://react.dev/reference/react-compiler/panicThreshold
- https://react.dev/reference/react-compiler/target
- https://react.dev/reference/react-compiler/directives
- https://react.dev/reference/react-compiler/directives/use-memo
- https://react.dev/reference/react-compiler/directives/use-no-memo
- https://react.dev/reference/react-compiler/compiling-libraries

학습 장의 설치와 도입 방법은 [20-learn-react-compiler.md](20-learn-react-compiler.md)에 있다. 대부분의 앱은 기본 옵션으로 동작한다.

## 설정 옵션

[Configuration](https://react.dev/reference/react-compiler/configuration)이 적는 옵션은 다음과 같다.

```js
[
  'babel-plugin-react-compiler', {
    // compiler options
  }
]
```

### compilationMode

[`compilationMode`](https://react.dev/reference/react-compiler/compilationMode)는 어떤 함수를 컴파일할지 고르는 전략이다. 타입은 `'infer' | 'syntax' | 'annotation' | 'all'`이고, 기본값은 `'infer'`다.

- `'infer'`: `"use memo"`가 있는 함수, 또는 이름이 컴포넌트(PascalCase)·Hook(`use` 접두어)이면서 JSX를 만들거나 다른 Hook을 호출하는 함수를 컴파일한다.
- `'annotation'`: `"use memo"`가 있는 함수만 컴파일한다. 점진적 도입에 맞다.
- `'syntax'`: Flow의 component·hook 문법을 쓰는 컴포넌트와 Hook만 컴파일한다. TypeScript에서는 동작하지 않는다.
- `'all'`: 모든 최상위 함수를 컴파일한다. React가 아닌 함수까지 컴파일할 수 있어 권하지 않는다.

어떤 모드든 `"use no memo"`가 있는 함수는 건너뛴다.

### target

[`target`](https://react.dev/reference/react-compiler/target)은 컴파일 결과를 맞출 React 버전이다. `'17' | '18' | '19'`이고 기본값은 `'19'`다. React 18·17을 대상으로 하면 `react-compiler-runtime` 패키지가 필요하다.

```js
{
  target: '18'
}
```

### panicThreshold

[`panicThreshold`](https://react.dev/reference/react-compiler/panicThreshold)는 컴파일 오류가 빌드를 실패하게 할지, 최적화를 건너뛸지 정한다. `'none' | 'critical_errors' | 'all_errors'`이고, 기본값이자 운영 권장 값은 `'none'`이다. `'none'`이면 컴파일할 수 없는 컴포넌트를 건너뛰고 빌드를 계속한다.

### logger와 gating

[`logger`](https://react.dev/reference/react-compiler/logger)는 컴파일 이벤트를 직접 기록하게 한다.

```js
{
  logger: {
    logEvent(filename, event) {
      console.log(`[Compiler] ${event.kind}: ${filename}`);
    }
  }
}
```

[`gating`](https://react.dev/reference/react-compiler/gating)은 런타임 기능 플래그로 최적화 코드를 쓸지 정한다. A/B 시험이나 점진적 롤아웃에 쓴다.

```js
{
  gating: {
    source: 'my-feature-flags',
    importSpecifierName: 'shouldUseCompiler'
  }
}
```

게이트 함수가 `true`를 반환하면 최적화 코드가, 아니면 원본 코드가 실행된다.

## 지시어

[Directives](https://react.dev/reference/react-compiler/directives)의 지시어는 함수 본문 맨 앞이나 모듈 맨 위에 두는 문자열 리터럴이다.

- [`"use memo"`](https://react.dev/reference/react-compiler/directives/use-memo): 그 함수를 컴파일 대상으로 넣는다. `annotation` 모드이거나 `infer` 모드의 판단을 덮어쓸 때 쓴다.
- [`"use no memo"`](https://react.dev/reference/react-compiler/directives/use-no-memo): 그 함수의 컴파일을 막는다. 디버그하거나 호환되지 않는 코드를 다룰 때 쓴다.

```js
function OptimizedComponent() {
  "use memo";
  return <div>This will be optimized</div>;
}

function UnoptimizedComponent() {
  "use no memo";
  return <div>This won't be optimized</div>;
}
```

파일 맨 위에 두면 그 모듈의 모든 함수에 적용되고, 함수 단위 지시어가 모듈 지시어를 덮어쓴다. 지시어는 프로젝트 설정보다 나중에 쓰는 탈출구다. `"use no memo"`를 쓸 때는 이유를 주석으로 남기고, 원인을 고친 뒤 지우라고 권한다.

지시어가 무시되면 위치(맨 앞인지)와 철자를 본다. 모듈 지시어는 모든 import보다 앞에 있어야 한다.

## 라이브러리 컴파일

[Compiling Libraries](https://react.dev/reference/react-compiler/compiling-libraries)는 라이브러리 작성자가 npm에 올리기 전에 코드를 컴파일할 수 있다고 설명한다. 사용자가 아직 컴파일러를 쓰지 않아도 최적화된 코드를 받고, 사용자 쪽 설정이 필요 없으며, 빌드 설정과 상관없이 같은 최적화 결과를 준다.

라이브러리 빌드에 `babel-plugin-react-compiler`를 넣는다. React 19 미만을 지원하면 `react-compiler-runtime`을 **dependencies**에 넣고, `target`을 최소 지원 버전으로 둔다.

```json
{
  "dependencies": {
    "react-compiler-runtime": "^1.0.0"
  },
  "peerDependencies": {
    "react": "^17.0.0 || ^18.0.0 || ^19.0.0"
  }
}
```

컴파일한 코드와 컴파일하지 않은 코드 모두에서 기존 테스트를 돌린다. React 17·18에서 오류가 나면 런타임 설치, `target`, 배포 번들에 런타임이 들어갔는지 본다. 사용자가 `react-compiler-runtime`을 찾지 못하면 런타임이 `devDependencies`에만 있거나 번들에 빠졌는지 확인한다.

## 이 노트에서 펼치지 않은 공식 페이지

- compilationMode, gating, logger, panicThreshold, target 각 페이지의 Usage와 Troubleshooting 전체
- `"use memo"`, `"use no memo"` 개별 페이지의 Troubleshooting 전체
- 라이브러리 빌드 도구별 설정 예 전체
