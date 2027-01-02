# TypeScript와 함께 Vue 쓰기

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/typescript/overview.html
- https://vuejs.org/guide/typescript/composition-api.html
- https://vuejs.org/guide/typescript/options-api.html

TypeScript 장의 개요와 Composition API, Options API 타이핑 가이드를 한 노트에 정리한다. 공식 페이지의 모든 코드 예를 옮기지 않고, 사용 요지를 적는다.

## 개요

TypeScript 같은 타입 시스템은 빌드 때 정적 분석으로 흔한 오류를 많이 잡을 수 있다. 프로덕션에서 런타임 오류 가능성을 줄이고, 대규모 애플리케이션에서 더 자신 있게 코드를 리팩터하게 한다. TypeScript는 IDE의 타입 기반 자동 완성으로 개발자 사용성도 높인다.

Vue는 자체가 TypeScript로 작성되었고, 일급 TypeScript 지원을 제공한다. 모든 공식 Vue 패키지는 기본으로 동작해야 하는 타입 선언을 함께 묶는다.

## 프로젝트 설정

공식 프로젝트 뼈대 도구 create-vue는 Vite로 움직이는, TypeScript 준비가 된 Vue 프로젝트를 뼈대로 만드는 옵션을 제공한다.

### 개요

Vite 기반 설정에서 개발 서버와 번들러는 트랜스파일만 하고 타입 검사는 하지 않는다. TypeScript를 쓸 때도 Vite 개발 서버가 매우 빠르게 남도록 하기 위해서다.

- 개발 중에는 타입 오류에 대한 즉시 피드백을 위해 좋은 IDE 설정에 의존하라고 권한다.
- SFC를 쓰면 명령줄 타입 검사와 타입 선언 생성에 `vue-tsc` 유틸리티를 쓴다. `vue-tsc`는 TypeScript 자체 명령줄 인터페이스인 `tsc`의 감싸개다. TypeScript 파일에 더해 Vue SFC를 지원한다는 점만 빼면 대체로 `tsc`와 같이 동작한다. Vite 개발 서버와 병렬로 watch 모드로 `vue-tsc`를 실행하거나, 별도 워커 스레드에서 검사를 실행하는 vite-plugin-checker 같은 Vite 플러그인을 쓸 수 있다.
- Vue CLI도 TypeScript 지원을 제공하지만, 더 이상 권하지 않는다.

### IDE 지원

- Visual Studio Code(VS Code)는 TypeScript에 대한 훌륭한 기본 지원 때문에 강하게 권한다. Vue - Official(이전 이름 Volar)은 Vue SFC 안에서 TypeScript 지원과 다른 많은 기능을 제공하는 공식 VS Code 확장이다. Vue - Official은 Vue 2를 위한 이전 공식 확장 Vetur를 대체한다. Vetur가 설치되어 있으면 Vue 3 프로젝트에서 끈다.
- WebStorm도 TypeScript와 Vue에 대한 기본 지원을 제공한다. 다른 JetBrains IDE도 기본 또는 무료 플러그인으로 지원한다. 2023.2부터 WebStorm과 Vue Plugin은 Vue Language Server에 대한 내장 지원을 함께 제공한다. Settings > Languages & Frameworks > TypeScript > Vue에서 모든 TypeScript 버전에 Volar 통합을 쓰도록 Vue 서비스를 설정할 수 있다. 기본으로 TypeScript 5.0 이상에는 Volar가 쓰인다.

### `tsconfig.json` 설정

create-vue로 뼈대를 만든 프로젝트는 미리 설정된 `tsconfig.json`을 포함한다. 기본 설정은 `@vue/tsconfig` 패키지에 추상화되어 있다. 프로젝트 안에서는 서로 다른 환경에서 실행되는 코드(앱 코드와 테스트 코드는 서로 다른 전역 변수를 가져야 하는 등)에 올바른 타입을 보장하기 위해 Project References를 쓴다.

`tsconfig.json`을 수동으로 설정할 때 눈에 띄는 옵션은 다음과 같다.

- `compilerOptions.isolatedModules`는 Vite가 TypeScript 트랜스파일에 esbuild를 쓰고 단일 파일 트랜스파일 제한의 대상이므로 `true`로 설정된다. `compilerOptions.verbatimModuleSyntax`는 `isolatedModules`의 상위 집합이며 좋은 선택이기도 하다. `@vue/tsconfig`가 쓰는 것이다.
- Options API를 쓰면, 컴포넌트 옵션에서 `this`의 타입 검사를 활용하려면 `compilerOptions.strict`를 `true`로 설정해야 한다. 또는 적어도 `strict` 플래그의 일부인 `compilerOptions.noImplicitThis`를 켠다. 그렇지 않으면 `this`는 `any`로 취급된다.
- 빌드 도구에 resolver alias를 설정했다면, 예를 들어 create-vue 프로젝트의 기본 `@/*` alias, TypeScript에도 `compilerOptions.paths`로 설정해야 한다.
- Vue와 TSX를 쓰려면 `compilerOptions.jsx`를 `"preserve"`로, `compilerOptions.jsxImportSource`를 `"vue"`로 설정한다.

### Vue CLI와 `ts-loader`에 대한 참고

Vue CLI 같은 webpack 기반 설정에서는 `ts-loader`처럼 모듈 변환 파이프라인의 일부로 타입 검사를 하는 것이 흔하다. 그러나 타입 시스템은 타입 검사를 하려면 모듈 그래프 전체에 대한 지식이 필요하므로, 이것은 깨끗한 해결이 아니다. 개별 모듈의 변환 단계는 그 일에 맞는 장소가 아니다. 다음 문제로 이어진다.

- `ts-loader`는 변환 이후 코드만 타입 검사할 수 있다. IDE나 `vue-tsc`에서 보는, 소스 코드로 바로 매핑되는 오류와 맞지 않는다.
- 타입 검사가 느릴 수 있다. 코드 변환과 같은 스레드 / 프로세스에서 수행되면 애플리케이션 전체 빌드 속도에 크게 영향을 준다.
- IDE에서 이미 별도 프로세스로 타입 검사가 돌아가므로, 개발 경험이 느려지는 비용은 좋은 절충이 아니다.

현재 Vue CLI로 Vue 3 + TypeScript를 쓰고 있으면 Vite로 옮기라고 강하게 권한다. 트랜스파일만 하는 TS 지원을 켜는 CLI 옵션도 작업 중이며, 그러면 타입 검사를 `vue-tsc`로 바꿀 수 있다.

## 일반 사용 참고

### `defineComponent()`

TypeScript가 컴포넌트 옵션 안의 타입을 제대로 추론하게 하려면, `defineComponent()`로 컴포넌트를 정의해야 한다. props, `data()`, `mounted()`에서 `this.name`, `this.msg`, `this.count`가 추론된다.

`defineComponent()`는 `<script setup>` 없이 Composition API를 쓸 때 `setup()`에 넘어온 props의 타입 추론도 지원한다.

`defineComponent()`는 순수 JavaScript로 정의한 컴포넌트에도 타입 추론을 켠다.

### 단일 파일 컴포넌트에서의 사용

SFC에서 TypeScript를 쓰려면 `<script>` 태그에 `lang="ts"` 속성을 더한다. `lang="ts"`가 있으면 모든 템플릿 식도 더 엄격한 타입 검사를 받는다. `lang="ts"`는 `<script setup>`과도 쓸 수 있다.

### 템플릿의 TypeScript

`<script lang="ts">` 또는 `<script setup lang="ts">`를 쓰면 `<template>`도 바인딩 식에서 TypeScript를 지원한다. 템플릿 식에서 타입 캐스트를 해야 할 때 유용하다. `x`가 `string | number`이면 `x.toFixed(2)`는 오류가 나고, `(x as number).toFixed(2)`로 우회할 수 있다.

Vue CLI 또는 webpack 기반 설정을 쓰면, 템플릿 식의 TypeScript는 `vue-loader@^16.8.0`이 필요하다.

### TSX와 함께 쓰기

Vue는 JSX / TSX로 컴포넌트를 작성하는 것도 지원한다. 세부는 Render Function & JSX 가이드에서 다룬다.

## 제네릭 컴포넌트

제네릭 컴포넌트는 두 경우에 지원된다.

- SFC: `generic` 속성이 있는 `<script setup>`
- 렌더 함수 / JSX 컴포넌트: `defineComponent()`의 함수 서명

## Composition API와 TypeScript

이 절은 Using Vue with TypeScript 개요를 이미 읽었다고 가정한다.

### 컴포넌트 props 타이핑

`<script setup>`을 쓰면 `defineProps()` 매크로는 인자를 바탕으로 props 타입 추론을 지원한다. 이것을 “runtime declaration”이라고 한다. `defineProps()`에 넘긴 인자가 런타임 `props` 옵션으로 쓰이기 때문이다.

그러나 보통은 제네릭 타입 인자로 순수 타입으로 props를 정의하는 편이 더 직접적이다. 이것을 “type-based declaration”이라고 한다. 컴파일러는 타입 인자를 바탕으로 동등한 런타임 옵션을 최대한 추론하려고 한다. 두 번째 예는 첫 번째와 똑같은 런타임 옵션으로 컴파일된다.

type-based declaration 또는 runtime declaration 중 하나를 쓸 수 있고, 동시에 둘 다 쓸 수는 없다.

props 타입을 별도 인터페이스로 옮길 수도 있다. `Props`가 상대 import, 경로 alias(`@/types` 등), 외부 의존성(`node_modules` 등)에서 import된 경우에도 동작한다. 이 기능은 TypeScript가 Vue의 peer dependency여야 한다.

#### 문법 제한

3.2 이하에서는 `defineProps()`의 제네릭 타입 매개변수가 타입 리터럴 또는 로컬 인터페이스 참조로 제한되었다. 이 제한은 3.3에서 해결되었다. 최신 Vue는 타입 매개변수 위치에서 import된 타입과 제한된 복잡한 타입 집합을 참조하는 것을 지원한다. 그러나 타입에서 런타임으로의 변환이 여전히 AST 기반이므로, 실제 타입 분석이 필요한 일부 복잡한 타입, 예를 들어 조건부 타입은 지원되지 않는다. 조건부 타입은 단일 prop의 타입에는 쓸 수 있지만, props 객체 전체에는 쓸 수 없다.

#### Props 기본값

type-based declaration을 쓰면 props의 기본값을 선언하는 능력을 잃는다. Reactive Props Destructure로 해결할 수 있다. `const { msg = 'hello', labels = ['one', 'two'] } = defineProps<Props>()`.

3.4 이하에서는 Reactive Props Destructure가 기본으로 켜져 있지 않다. 대안은 `withDefaults` 컴파일러 매크로다. 동등한 런타임 props `default` 옵션으로 컴파일된다. 또한 `withDefaults` 헬퍼는 기본값에 대한 타입 검사를 제공하고, 기본값이 선언된 속성에 대해 반환된 `props` 타입에서 optional 플래그가 제거되도록 보장한다.

`withDefaults`를 쓸 때 배열이나 객체 같은 가변 참조 타입의 기본값은, 우연한 수정과 외부 부작용을 피하기 위해 함수로 감싸야 한다. 각 컴포넌트 인스턴스가 기본값의 자기 복사본을 받게 한다. 구조 분해로 기본값을 쓸 때는 이것이 **필요 없다**.

#### `<script setup>` 없이

`<script setup>`을 쓰지 않으면, props 타입 추론을 켜려면 `defineComponent()`를 써야 한다. `setup()`에 넘어온 props 객체의 타입은 `props` 옵션에서 추론된다.

#### 복잡한 prop 타입

type-based declaration에서는 다른 타입과 마찬가지로 prop에 복잡한 타입을 쓸 수 있다. runtime declaration에서는 `PropType` 유틸리티 타입을 쓸 수 있다. `props` 옵션을 직접 지정할 때도 같은 방식으로 동작한다. `props` 옵션은 Options API와 더 흔히 쓰이므로, 더 자세한 예는 TypeScript with Options API에서 본다. 그 예에 나온 기법은 `defineProps()`를 쓰는 runtime declaration에도 적용된다.

### 컴포넌트 emits 타이핑

`<script setup>`에서 `emit` 함수도 runtime declaration 또는 type declaration으로 타입을 붙일 수 있다. runtime은 `defineEmits(['change', 'update'])`, options 기반은 검증 함수를 담은 객체, type-based는 호출 서명 또는 3.3 이상의 더 간결한 문법 `change: [id: number]`다.

타입 인자는 다음 중 하나일 수 있다.

1. 호출 가능한 함수 타입이지만, Call Signatures가 있는 타입 리터럴로 쓴 것. 반환된 `emit` 함수의 타입으로 쓰인다.
2. 키가 이벤트 이름이고, 값이 이벤트가 받는 추가 매개변수를 나타내는 배열 / 튜플 타입인 타입 리터럴. 위 예는 각 인자에 명시적 이름을 줄 수 있게 named tuple을 쓴다.

type declaration은 보낸 이벤트의 타입 제약에 대해 훨씬 세밀한 통제를 준다.

`<script setup>`을 쓰지 않으면, `defineComponent()`가 setup 컨텍스트에 노출된 `emit` 함수에 허용된 이벤트를 추론할 수 있다.

### 컴포넌트 슬롯 타이핑

`<script setup>`에서 슬롯은 `defineSlots()` 매크로로 타입을 붙일 수 있다. 각 키가 슬롯 이름이고 각 값이 그 슬롯의 props를 받는 함수인 타입 리터럴을 받는다.

Vue는 템플릿의 `<slot>` 사용에서 슬롯 타입을 추론할 수 있지만, `defineSlots()`로 명시적 계약을 선언하면 부모 컴포넌트가 슬롯 이름과 슬롯 props에 대해 더 나은 타입 검사와 자동 완성을 갖는다.

#### 재귀 컴포넌트에서 슬롯 전달

컴포넌트는 `<template #default="slotProps"><slot v-bind="slotProps" /></template>`로 슬롯의 모든 props를 자식 컴포넌트의 슬롯에 전달할 수 있다. 그 자식이 컴포넌트 자신, 즉 재귀 컴포넌트이면, `defineSlots()`로 슬롯 타입을 명시적으로 선언하지 않으면 TypeScript가 `slotProps`의 타입을 추론하지 못하고 `'slotProps' implicitly has type 'any'`를 보고한다.

### `ref()` 타이핑

Ref는 초기값에서 타입을 추론한다. `ref(2020)`에 문자열을 넣으면 오류다.

ref 안쪽 값에 복잡한 타입을 지정해야 할 때가 있다. `Ref` 타입을 쓰거나, `ref()`를 호출할 때 제네릭 인자를 넘겨 기본 추론을 덮어쓸 수 있다. 제네릭 타입 인자를 지정하고 초기값을 생략하면, 결과 타입은 `undefined`를 포함하는 유니온 타입이 된다. `Ref<number | undefined>`.

### `reactive()` 타이핑

`reactive()`도 인자에서 타입을 암시적으로 추론한다. `reactive` 속성에 명시적으로 타입을 붙이려면 인터페이스를 쓸 수 있다. 중첩 ref 풀림을 다루는 반환 타입이 제네릭 인자 타입과 다르므로, `reactive()`의 제네릭 인자를 쓰는 것은 권하지 않는다.

### `computed()` 타이핑

`computed()`는 getter의 반환값을 바탕으로 타입을 추론한다. 제네릭 인자로 명시적 타입을 지정할 수도 있다.

### 이벤트 핸들러 타이핑

네이티브 DOM 이벤트를 다룰 때는 핸들러에 넘기는 인자에 올바른 타입을 붙이는 것이 유용할 수 있다. 타입 주석이 없으면 `event` 인자는 암시적으로 `any` 타입을 가진다. `tsconfig.json`에서 `"strict": true` 또는 `"noImplicitAny": true`를 쓰면 TS 오류가 된다. 그래서 이벤트 핸들러의 인자에 명시적으로 타입을 붙이라고 권한다. 또한 `event`의 속성에 접근할 때 타입 단언이 필요할 수 있다. `event.target as HTMLInputElement`.

### Provide / Inject 타이핑

Provide와 inject는 보통 별도 컴포넌트에서 수행된다. 주입된 값에 올바른 타입을 붙이려면 Vue가 `InjectionKey` 인터페이스를 제공한다. `Symbol`을 확장하는 제네릭 타입이다. 제공자와 소비자 사이에서 주입된 값의 타입을 맞추는 데 쓸 수 있다. 주입 키는 여러 컴포넌트에서 import할 수 있도록 별도 파일에 두는 것을 권한다.

문자열 주입 키를 쓰면 주입된 값의 타입은 `unknown`이 되고, 제네릭 타입 인자로 명시적으로 선언해야 한다. 주입된 값은 여전히 `undefined`일 수 있다. 런타임에 제공자가 이 값을 제공한다는 보장이 없기 때문이다. 기본값을 제공하면 `undefined` 타입을 제거할 수 있다. 값이 항상 제공된다고 확신하면 강제 캐스트할 수도 있다.

### 템플릿 ref 타이핑

Vue 3.5와 `@vue/language-tools` 2.1(IDE 언어 서비스와 `vue-tsc` 둘 다)에서, SFC의 `useTemplateRef()`로 만든 ref의 타입은, 맞는 `ref` 속성이 쓰인 요소를 바탕으로 정적 ref에 대해 **자동으로 추론**될 수 있다.

자동 추론이 불가능한 경우에는 제네릭 인자로 템플릿 ref를 명시적 타입으로 캐스트할 수 있다. `useTemplateRef<HTMLInputElement>('el')`.

템플릿 ref는 명시적 제네릭 타입 인자와 초기값 `null`로 만들어야 한다. `ref<HTMLInputElement | null>(null)`. 올바른 DOM 인터페이스는 MDN 같은 페이지에서 확인할 수 있다.

엄격한 타입 안전을 위해 `el.value`에 접근할 때는 optional chaining 또는 타입 가드를 써야 한다. 컴포넌트가 마운트될 때까지 ref의 초기값이 `null`이고, `v-if`로 참조된 요소가 언마운트되면 `null`로 설정될 수도 있기 때문이다.

### 컴포넌트 템플릿 ref 타이핑

Vue 3.5와 `@vue/language-tools` 2.1에서, `useTemplateRef()`로 만든 ref의 타입은, 맞는 `ref` 속성이 쓰인 요소나 컴포넌트를 바탕으로 정적 ref에 대해 자동으로 추론될 수 있다.

자동 추론이 불가능한 경우(SFC가 아닌 사용 또는 동적 컴포넌트 등)에는 제네릭 인자로 명시적 타입을 줄 수 있다. import한 컴포넌트의 인스턴스 타입을 얻으려면 먼저 `typeof`로 타입을 얻고, TypeScript 내장 `InstanceType` 유틸리티로 인스턴스 타입을 추출한다.

컴포넌트의 정확한 타입을 쓸 수 없거나 중요하지 않으면 `ComponentPublicInstance`를 대신 쓸 수 있다. `$el`처럼 모든 컴포넌트가 공유하는 속성만 포함한다.

참조된 컴포넌트가 제네릭 컴포넌트이면, `InstanceType`이 동작하지 않으므로 `vue-component-type-helpers` 라이브러리의 `ComponentExposed`를 써야 한다. `@vue/language-tools` 2.1 이상에서는 정적 템플릿 ref의 타입이 자동으로 추론될 수 있고, 위는 예외적인 경우에만 필요하다.

### 전역 커스텀 지시어 타이핑

`app.directive()`로 선언한 전역 커스텀 지시어에 타입 힌트와 타입 검사를 얻으려면 `GlobalDirectives`를 확장할 수 있다. `v` 접두어를 붙여 `vHighlight`처럼 적는다.

## Options API와 TypeScript

Vue는 Options API와 TypeScript 사용을 지원하지만, 더 단순하고 효율적이며 탄탄한 타입 추론을 제공하는 Composition API로 Vue와 TypeScript를 쓰라고 권한다.

### 컴포넌트 props 타이핑

Options API에서 props의 타입 추론은 컴포넌트를 `defineComponent()`로 감싸야 한다. 그러면 Vue가 `props` 옵션을 바탕으로 props의 타입을 추론할 수 있으며, `required: true`와 `default` 같은 추가 옵션을 고려한다.

그러나 런타임 `props` 옵션은 prop의 타입으로 생성자 함수만 지원한다. 중첩 속성이 있는 객체나 함수 호출 서명 같은 복잡한 타입을 지정할 방법이 없다. 복잡한 props 타입에 주석을 달려면 `PropType` 유틸리티 타입을 쓸 수 있다. 함수 타입에도 주석을 달 수 있다.

#### 주의점

TypeScript 버전이 `4.7` 미만이면, `validator`와 `default` prop 옵션에 함수 값을 쓸 때 조심해야 한다. 화살표 함수를 쓰도록 한다. TypeScript가 이 함수 안의 `this` 타입을 추론하지 않아도 되게 하기 위해서이며, 안타깝게도 타입 추론이 실패할 수 있다. 이전 설계 제한이었고, TypeScript 4.7에서 개선되었다.

### 컴포넌트 emits 타이핑

`emits` 옵션의 객체 문법으로 보낸 이벤트의 기대 payload 타입을 선언할 수 있다. 또한 선언되지 않은 보낸 이벤트는 호출될 때 타입 오류가 난다.

### 계산된 속성 타이핑

계산된 속성은 반환값을 바탕으로 타입을 추론한다. 경우에 따라 구현이 올바른지 보장하기 위해 계산된 속성의 타입을 명시적으로 주석 달고 싶을 수 있다. 쓰기 가능한 계산된 속성에도 주석을 달 수 있다. TypeScript가 순환 추론 루프 때문에 계산된 속성의 타입을 추론하지 못하는 일부 예외 경우에도 명시적 주석이 필요할 수 있다.

### 이벤트 핸들러 타이핑

Composition API와 같다. 타입 주석이 없으면 `event`는 `any`가 되고, strict 설정에서 오류가 난다. `event: Event`와 `event.target as HTMLInputElement`로 다룬다.

### 전역 속성 보강

일부 플러그인은 `app.config.globalProperties`로 모든 컴포넌트 인스턴스에 전역으로 쓸 수 있는 속성을 설치한다. 예를 들어 데이터 가져오기를 위한 `this.$http`나 국제화를 위한 `this.$translate`. TypeScript와 잘 맞추기 위해 Vue는 TypeScript 모듈 보강으로 보강하도록 설계된 `ComponentCustomProperties` 인터페이스를 노출한다.

#### 타입 보강 배치

이 타입 보강은 `.ts` 파일 또는 프로젝트 전체 `*.d.ts` 파일에 둘 수 있다. 어느 쪽이든 `tsconfig.json`에 포함되는지 확인한다. 라이브러리 / 플러그인 작성자는 이 파일을 `package.json`의 `types` 속성에 지정해야 한다.

모듈 보강을 활용하려면, 보강이 TypeScript 모듈 안에 있는지 확인해야 한다. 파일에 최상위 `import` 또는 `export`가 적어도 하나 있어야 한다는 뜻이다. `export {}`만 있어도 된다. 보강이 모듈 밖에 있으면 원래 타입을 보강하지 않고 덮어쓴다.

### 커스텀 옵션 보강

일부 플러그인, 예를 들어 `vue-router`는 `beforeRouteEnter` 같은 커스텀 컴포넌트 옵션 지원을 제공한다. 올바른 타입 보강이 없으면 이 훅의 인자는 암시적으로 `any` 타입을 가진다. `ComponentCustomOptions` 인터페이스를 보강해 이 커스텀 옵션을 지원할 수 있다. 공식 예는 설명용이며, `vue-router`처럼 타입이 잘 된 라이브러리는 자기 타입 정의에서 이 보강을 자동으로 수행해야 한다. 이 보강의 배치는 전역 속성 보강과 같은 제한의 대상이다.

### 전역 커스텀 지시어 타이핑

Composition API 가이드의 Typing Custom Global Directives를 본다.

## 이 노트가 펼치지 않은 것

TypeScript 공식 컴파일러 옵션 문서. esbuild TypeScript 트랜스파일 주의점. `defineComponent` 타입 테스트와 webpack Tree-shaking 참고. JSX / TSX 가이드 본문. `defineSlots()`, SFC generics API 페이지. `vue-component-type-helpers` 패키지 문서. MDN의 HTML 요소 인터페이스. TypeScript Call Signatures, module augmentation, Project References 문서. 각 타이핑 페이지의 모든 코드 예.
