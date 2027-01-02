# Extras

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/extras/ways-of-using-vue.html
- https://vuejs.org/guide/extras/composition-api-faq.html
- https://vuejs.org/guide/extras/reactivity-in-depth.html
- https://vuejs.org/guide/extras/rendering-mechanism.html
- https://vuejs.org/guide/extras/render-function.html
- https://vuejs.org/guide/extras/web-components.html
- https://vuejs.org/guide/extras/animation.html
- https://vuejs.org/guide/extras/reactivity-transform.html

공식 가이드의 Extras 장을 한 노트에 정리한다. 각 페이지의 사용 요지를 적고, 페이지 전체를 옮기지 않는다.

## Ways of Using Vue

웹에는 “만능” 이야기가 없다고 본다. 그래서 Vue는 유연하고 점진적으로 채택할 수 있게 설계되었다. 사용 사례에 따라 Vue는 스택 복잡도, 개발자 경험, 최종 성능 사이의 최적 균형을 맞추기 위해 서로 다른 방식으로 쓸 수 있다.

### Standalone Script

Vue는 단독 스크립트 파일로 쓸 수 있다. 빌드 단계가 필요 없다. 백엔드 프레임워크가 이미 HTML 대부분을 그리고 있거나, 프론트엔드 논리가 빌드 단계를 정당화할 만큼 복잡하지 않으면, 스택에 Vue를 통합하는 가장 쉬운 방법이다. 그런 경우 Vue를 jQuery의 더 선언적인 대체로 생각할 수 있다.

예전에는 기존 HTML을 점진적으로 향상하는 데 특별히 최적화된 petite-vue라는 대안 배포를 제공했다. 그러나 petite-vue는 더 이상 적극적으로 유지보수되지 않으며, 마지막으로 게시된 버전은 Vue 3.2.27이다.

Quick Start는 jquery나 alpinejs가 쓰일 수 있는 맥락에 petite-vue를 대안으로 고려하라고 적는다. 현재 공식 가이드의 두 서술 모두 기록한다.

### Embedded Web Components

Vue로 표준 Web Components를 만들어, 어떻게 그려지는지와 관계없이 어떤 HTML 페이지에든 넣을 수 있다. 이 선택지는 소비자가 누구인지와 무관하게 Vue를 쓰게 한다. 결과 웹 컴포넌트는 레거시 애플리케이션, 정적 HTML, 심지어 다른 프레임워크로 만든 애플리케이션에도 넣을 수 있다.

### Single-Page Application (SPA)

일부 애플리케이션은 풍부한 상호작용, 깊은 세션, 사소하지 않은 프론트엔드 상태 논리를 요구한다. 그런 애플리케이션을 만드는 최선의 방법은, Vue가 페이지 전체를 통제할 뿐 아니라 페이지를 다시 로드하지 않고 데이터 갱신과 내비게이션을 다루는 아키텍처다. 이런 종류의 애플리케이션을 보통 Single-Page Application(SPA)이라고 부른다.

Vue는 현대 SPA를 만들기 위한 핵심 라이브러리와 포괄적인 도구 지원을, 훌륭한 개발자 경험과 함께 제공한다. 클라이언트 사이드 라우터, 매우 빠른 빌드 툴체인, IDE 지원, 브라우저 devtools, TypeScript 통합, 테스트 유틸리티.

SPA는 보통 백엔드가 API 엔드포인트를 노출해야 한다. 그러나 Inertia.js 같은 해결과 Vue를 짝지어, 서버 중심 개발 모델을 유지하면서 SPA의 이점을 얻을 수도 있다.

### Fullstack / SSR

순수 클라이언트 사이드 SPA는 앱이 SEO와 time-to-content에 민감할 때 문제가 된다. 브라우저가 대체로 빈 HTML 페이지를 받고, JavaScript가 로드될 때까지 기다린 뒤에야 무언가를 그리기 때문이다.

Vue는 Vue 앱을 서버에서 HTML 문자열로 “그리는” 일급 API를 제공한다. 서버가 이미 그려진 HTML을 돌려보내, JavaScript가 다운로드되는 동안 최종 사용자가 내용을 바로 볼 수 있다. 그다음 Vue는 클라이언트 사이드에서 애플리케이션을 “하이드레이션”해 상호작용하게 만든다. 이것을 Server-Side Rendering(SSR)이라고 하며, Largest Contentful Paint(LCP) 같은 Core Web Vital 지표를 크게 개선한다.

이 패러다임 위에 만들어지고, 풀스택 애플리케이션 개발을 위한 내장 SSR 지원을 제공하는 상위 Vue 프레임워크도 있다.

### JAMStack / SSG

필요한 데이터가 정적이면 서버 사이드 렌더링을 미리 할 수 있다. 애플리케이션 전체를 HTML로 미리 그리고 정적 파일로 제공할 수 있다는 뜻이다. 사이트 성능이 좋아지고, 각 요청마다 페이지를 동적으로 그릴 필요가 없어 배포가 훨씬 단순해진다. Vue는 그런 애플리케이션을 여전히 하이드레이션해 클라이언트에서 풍부한 상호작용을 제공할 수 있다. 이 기법은 보통 Static-Site Generation(SSG)이라고 하며, JAMStack으로도 알려져 있다.

SSG에는 single-page와 multi-page의 두 맛이 있다. 둘 다 사이트를 정적 HTML로 미리 그리며, 차이는 다음과 같다.

- 초기 페이지 로드 뒤, single-page SSG는 페이지를 SPA로 “하이드레이션”한다. 앞쪽 JS payload와 하이드레이션 비용이 더 들지만, 이후 내비게이션은 페이지 전체를 다시 로드하지 않고 내용만 부분 갱신하면 되므로 더 빠르다.
- multi-page SSG는 내비게이션마다 새 페이지를 로드한다. 이점은 최소 JS를 보낼 수 있다는 것이다. 페이지에 상호작용이 필요 없으면 JS가 전혀 없을 수도 있다. Astro 같은 일부 multi-page SSG 프레임워크는 “partial hydration”도 지원해, Vue 컴포넌트로 정적 HTML 안에 상호작용 “섬”을 만들 수 있다.

사소하지 않은 상호작용, 긴 세션, 내비게이션을 가로질러 유지되는 요소 / 상태를 기대하면 single-page SSG가 더 맞다. 그렇지 않으면 multi-page SSG가 더 나은 선택이다.

Vue 팀은 지금 읽는 이 웹사이트를 움직이는 VitePress라는 정적 사이트 생성기를 유지하며, SSG의 두 맛을 모두 지원한다. 또한 보통 SSG를 지원하는 다른 Vue 프레임워크도 확인하라고 한다.

### Beyond the Web

Vue는 주로 웹 애플리케이션을 위해 설계되었지만, 브라우저에만 한정되지 않는다.

- Electron 또는 Wails로 데스크톱 앱을 만든다.
- Ionic Vue로 모바일 앱을 만든다.
- Quasar 또는 Tauri로 같은 코드베이스에서 데스크톱과 모바일 앱을 만든다.
- TresJS로 3D WebGL 경험을 만든다.
- Vue의 Custom Renderer API로 터미널용 같은 커스텀 렌더러를 만든다.

## Composition API FAQ

이 FAQ는 Vue 경험, 특히 Options API를 주로 쓰던 Vue 2 경험을 가정한다.

### Composition API란

Composition API는 옵션을 선언하는 대신 import한 함수로 Vue 컴포넌트를 작성하게 하는 API 묶음이다. 다음 API를 아우르는 용어다.

- Reactivity API. 예: `ref()`와 `reactive()`. 반응형 상태, 계산된 상태, 감시자를 직접 만들 수 있다.
- Lifecycle Hooks. 예: `onMounted()`와 `onUnmounted()`. 컴포넌트 생명주기에 프로그래밍적으로 훅을 걸 수 있다.
- Dependency Injection. 즉 `provide()`와 `inject()`. Reactivity API를 쓰면서 Vue의 의존성 주입 시스템을 활용할 수 있다.

Composition API는 Vue 3와 Vue 2.7의 내장 기능이다. 더 오래된 Vue 2 버전에는 공식 유지보수되는 `@vue/composition-api` 플러그인을 쓴다. Vue 3에서는 단일 파일 컴포넌트의 `<script setup>` 문법과 함께 주로 쓰인다. 기본 예는 `ref(0)`, `increment`, `onMounted`를 쓰는 카운터다.

함수 구성에 기반한 API 스타일이지만, **Composition API는 함수형 프로그래밍이 아니다**. Composition API는 Vue의 가변이고 세밀한 반응성 패러다임에 기반하며, 함수형 프로그래밍은 불변성을 강조한다.

Composition API로 Vue를 쓰는 방법을 배우고 싶으면, 왼쪽 사이드바 위쪽 토글로 사이트 전체 API 선호를 Composition API로 두고, 가이드를 처음부터 다시 보라고 한다.

### 왜 Composition API인가

주된 이점은 Composable 함수 형태로 깨끗하고 효율적인 논리 재사용을 가능하게 한다는 점이다. Options API의 주된 논리 재사용 메커니즘인 mixins의 모든 단점을 푼다. Composition API의 논리 재사용 능력은 VueUse 같은 인상적인 커뮤니티 프로젝트를 낳았다. 불변 데이터, 상태 기계, RxJS처럼 상태가 있는 서드파티 서비스나 라이브러리를 Vue의 반응성 시스템에 쉽게 통합하는 깨끗한 메커니즘이기도 하다.

많은 사용자는 Options API로 기본으로 정리된 코드를 쓰는 것을 좋아한다. 모든 것이 속하는 옵션에 따라 자리가 있다. 그러나 한 컴포넌트의 논리가 어느 복잡도 문턱을 넘으면 Options API는 심각한 제한을 준다. 여러 **논리적 관심사**를 다뤄야 하는 컴포넌트에서 특히 두드러지며, 많은 프로덕션 Vue 2 앱에서 직접 목격했다.

Vue CLI GUI의 폴더 탐색기 컴포넌트를 예로 든다. 현재 폴더 상태 추적과 내용 표시, 폴더 내비게이션, 새 폴더 생성, 즐겨찾기만 보기, 숨긴 폴더 보기, 현재 작업 디렉터리 변경 처리를 맡는다. Options API로 쓴 원래 버전에서는 같은 논리적 관심사를 다루는 코드가 서로 다른 옵션 아래, 파일의 서로 다른 부분에 나뉘어 있다. 수백 줄 컴포넌트에서 하나의 논리적 관심사를 이해하고 탐색하려면 파일을 위아래로 계속 스크롤해야 해서, 필요 이상으로 훨씬 어렵다. 논리적 관심사를 재사용 유틸리티로 추출하려면, 파일의 여러 부분에서 올바른 코드 조각을 찾아 추출하는 데 상당한 일이 든다.

Composition API로 리팩터한 같은 컴포넌트에서는, 같은 논리적 관심사와 관련된 코드를 이제 함께 묶을 수 있다. 특정 논리적 관심사를 작업하는 동안 서로 다른 옵션 블록 사이를 오갈 필요가 없다. 추출을 위해 코드를 재배치할 필요가 없으므로, 코드 그룹을 최소 노력으로 외부 파일로 옮길 수 있다. 리팩터의 마찰이 줄어드는 것은 큰 코드베이스의 장기 유지보수에 핵심이다.

최근 몇 년 더 많은 프론트엔드 개발자가 TypeScript를 채택한다. 더 탄탄한 코드를 쓰고, 더 자신 있게 변경하며, IDE 지원으로 훌륭한 개발 경험을 주기 때문이다. 그러나 2013년에 처음 구상된 Options API는 타입 추론을 염두에 두고 설계되지 않았다. Options API와 타입 추론이 동작하게 하려면 매우 복잡한 타입 곡예를 구현해야 했다. 그 노력에도 Options API의 타입 추론은 mixins와 의존성 주입에서 여전히 무너질 수 있다.

Vue를 TS와 쓰려는 많은 개발자가 `vue-class-component`로 움직이는 Class API 쪽으로 기울게 되었다. 그러나 클래스 기반 API는 ES 데코레이터에 크게 의존하며, Vue 3를 개발하던 2019년에는 아직 stage 2 제안이었다. 불안정한 제안에 공식 API를 두는 것은 너무 위험하다고 보았다. 그 이후 데코레이터 제안은 또 한 번 전면 개편을 거쳤고, 마침내 2022년에 stage 3에 도달했다. 또한 클래스 기반 API는 Options API와 비슷한 논리 재사용과 구성 제한을 겪는다.

이에 비해 Composition API는 대부분 일반 변수와 함수를 쓰며, 이들은 자연스럽게 타입에 친화적이다. Composition API로 쓴 코드는 수동 타입 힌트가 거의 없이 완전한 타입 추론을 누릴 수 있다. 대부분의 경우 Composition API 코드는 TypeScript와 순수 JavaScript에서 대체로 동일해 보인다. 순수 JavaScript 사용자도 부분 타입 추론의 이득을 볼 수 있게 한다.

Composition API와 `<script setup>`으로 쓴 코드는 Options API 동등물보다 더 효율적이고 minify에 친화적이다. `<script setup>` 컴포넌트의 템플릿은 같은 `<script setup>` 코드 범위에 인라인된 함수로 컴파일되기 때문이다. `this`의 속성 접근과 달리, 컴파일된 템플릿 코드는 인스턴스 프록시를 거치지 않고 `<script setup>` 안에 선언된 변수에 직접 접근할 수 있다. 모든 변수 이름을 안전하게 줄일 수 있어 minify도 더 잘 된다.

### Options API와의 관계

Options API에서 온 일부 사용자는 Composition API 코드가 덜 정리되어 있다고 느끼고, 코드 구성 면에서 Composition API가 “더 나쁘다”고 결론 내렸다. 그런 의견을 가진 사용자는 문제를 다른 관점에서 보라고 권한다.

Composition API가 코드를 각자의 칸에 넣도록 안내하는 “가드레일”을 더 이상 제공하지 않는 것은 사실이다. 그 대가로 일반 JavaScript를 쓰듯 컴포넌트 코드를 작성하게 된다. 즉 **일반 JavaScript를 쓸 때와 같이, Composition API 코드에도 어떤 코드 구성 모범 사례든 적용할 수 있고 적용해야 한다**. 잘 정리된 JavaScript를 쓸 수 있으면, 잘 정리된 Composition API 코드도 쓸 수 있어야 한다.

Options API는 컴포넌트 코드를 쓸 때 “덜 생각하게” 해 주며, 그래서 많은 사용자가 좋아한다. 그러나 정신적 오버헤드를 줄이는 대신, 탈출구 없이 정해진 코드 구성 패턴에 가두어, 대규모 프로젝트에서 리팩터하거나 코드 품질을 개선하기 어렵게 할 수 있다. 이 점에서 Composition API는 더 나은 장기 확장성을 준다.

상태가 있는 논리 면에서 Composition API는 모든 사용 사례를 다룬다. Composition API를 쓸 때 여전히 필요할 수 있는 옵션은 `props`, `emits`, `name`, `inheritAttrs` 몇 개뿐이다. 3.3부터는 `<script setup>`에서 `defineOptions`로 컴포넌트 이름이나 `inheritAttrs` 속성을 직접 설정할 수 있다.

위의 옵션과 함께 Composition API만 쓰려면, Vue에서 Options API 관련 코드를 빼는 컴파일 타임 플래그로 프로덕션 번들에서 몇 kb를 줄일 수 있다. 이는 의존성의 Vue 컴포넌트에도 영향을 준다.

같은 컴포넌트에서 두 API를 함께 쓸 수 있다. Options API 컴포넌트의 `setup()` 옵션으로 Composition API를 쓸 수 있다. 다만 Composition API로 작성된 새 기능 / 외부 라이브러리와 통합해야 하는 기존 Options API 코드베이스가 있을 때만 권한다.

Options API는 폐기되지 않는다. 폐기할 계획이 없다. Options API는 Vue의 필수 부분이며, 많은 개발자가 Vue를 좋아하는 이유다. Composition API의 이점 중 많은 것이 대규모 프로젝트에서만 나타나며, Options API는 낮거나 중간 복잡도의 많은 시나리오에서 여전히 탄탄한 선택이라고 본다.

### Class API와의 관계

Composition API가 훌륭한 TypeScript 통합과 추가 논리 재사용 및 코드 구성 이점을 제공하므로, Vue 3와 Class API를 쓰는 것은 더 이상 권하지 않는다.

### React Hooks와 비교

Composition API는 React Hooks와 같은 수준의 논리 구성 능력을 제공하지만, 중요한 차이가 있다.

React Hooks는 컴포넌트가 갱신될 때마다 반복해서 호출된다. 이는 숙련된 React 개발자도 혼란스럽게 할 수 있는 여러 주의점을 만든다. 개발 경험에 심하게 영향을 줄 수 있는 성능 최적화 문제로도 이어진다. 예는 다음과 같다.

- Hook은 호출 순서에 민감하고 조건부일 수 없다.
- React 컴포넌트에 선언된 변수는 hook 클로저에 잡힐 수 있고, 개발자가 올바른 의존성 배열을 넘기지 않으면 “stale”해진다. React 개발자는 올바른 의존성이 넘어가는지 ESLint 규칙에 의존하게 된다. 그러나 규칙은 종종 충분히 똑똑하지 않고 정확성을 위해 과하게 보상해, 불필요한 무효화와 예외 경우의 골칫거리로 이어진다.
- 비싼 계산은 `useMemo`를 써야 하며, 다시 올바른 의존성 배열을 수동으로 넘겨야 한다.
- 자식 컴포넌트에 넘긴 이벤트 핸들러는 기본으로 불필요한 자식 갱신을 일으키고, 최적화로 명시적 `useCallback`이 필요하다. 이는 거의 항상 필요하고, 다시 올바른 의존성 배열이 필요하다. 이를 소홀히 하면 기본으로 과하게 렌더하는 앱이 되고, 깨닫지 못한 채 성능 문제가 날 수 있다.
- stale 클로저 문제와 Concurrent 기능이 결합되면, hook 코드 조각이 언제 실행되는지 추론하기 어렵고, 렌더를 가로질러 유지되어야 하는 가변 상태(`useRef`)를 다루기가 번거로워진다.

위의 메모이제이션 관련 문제 중 일부는 다가오는 React Compiler로 해결될 수 있다고 적는다.

이에 비해 Vue Composition API는 다음과 같다.

- `setup()` 또는 `<script setup>` 코드를 한 번만 호출한다. stale 클로저를 걱정할 필요가 없어, 코드가 관용적인 JavaScript 사용의 직관에 더 잘 맞는다. Composition API 호출은 호출 순서에 민감하지 않고 조건부일 수 있다.
- Vue의 런타임 반응성 시스템은 계산된 속성과 감시자에서 쓰인 반응형 의존성을 자동으로 수집하므로, 의존성을 수동으로 선언할 필요가 없다.
- 불필요한 자식 갱신을 피하려고 콜백 함수를 수동으로 캐시할 필요가 없다. 일반적으로 Vue의 세밀한 반응성 시스템은 자식 컴포넌트가 필요할 때만 갱신되게 한다. 수동 자식 갱신 최적화는 Vue 개발자에게 드물게만 관심사다.

React Hooks의 창의성을 인정하며, Composition API의 주요 영감 원천이라고 한다. 그러나 위에서 말한 문제는 그 설계에 존재하며, Vue의 반응성 모델이 그것들을 우회하는 길을 제공한다고 본다.

## Reactivity in Depth

Vue의 가장 독특한 기능 중 하나는 눈에 띄지 않는 반응성 시스템이다. 컴포넌트 상태는 반응형 JavaScript 객체로 이루어진다. 수정하면 뷰가 갱신된다. 상태 관리를 단순하고 직관적으로 만들지만, 흔한 함정을 피하려면 어떻게 동작하는지 이해하는 것도 중요하다.

### 반응성이란

이 용어는 요즘 프로그래밍에서 꽤 자주 나오지만, 사람들이 무엇을 말하는가. 반응성은 선언적인 방식으로 변화에 맞추게 하는 프로그래밍 패러다임이다. 사람들이 보통 보여 주는 전형적인 예는 Excel 스프레드시트다. 셀 A2가 `= A0 + A1` 공식으로 정의되면 스프레드시트는 3을 준다. A0나 A1을 갱신하면 A2도 자동으로 갱신된다.

JavaScript는 보통 이렇게 동작하지 않는다. `A0`를 바꿔도 `A2`는 자동으로 바뀌지 않는다.

JavaScript에서 이렇게 하려면, `A2`를 갱신하는 코드를 함수로 감싼다. 그다음 용어를 정의한다.

- `update()` 함수는 프로그램 상태를 바꾸므로 **side effect**, 줄여서 **effect**를 만든다.
- `A0`와 `A1`은 effect를 수행하는 데 값이 쓰이므로 effect의 **의존성**으로 여겨진다. effect는 의존성의 **구독자**라고 한다.

필요한 것은 `A0` 또는 `A1`(의존성)이 바뀔 때마다 `update()`(effect)를 호출할 수 있는 마법 함수다. `whenDepsChange(update)`.

이 `whenDepsChange()` 함수는 다음 일을 한다.

1. 변수를 읽는 때를 추적한다. 예를 들어 `A0 + A1` 식을 평가할 때 `A0`와 `A1`이 모두 읽힌다.
2. 현재 실행 중인 effect가 있을 때 변수가 읽히면, 그 effect를 그 변수의 구독자로 만든다. 예를 들어 `update()`가 실행될 때 `A0`와 `A1`이 읽히므로, 첫 호출 뒤 `update()`는 `A0`와 `A1` 모두의 구독자가 된다.
3. 변수가 바뀌는 때를 감지한다. 예를 들어 `A0`에 새 값이 할당되면, 모든 구독자 effect에 다시 실행하라고 알린다.

### Vue에서 반응성이 동작하는 방식

예처럼 지역 변수의 읽기와 쓰기를 실제로 추적할 수는 없다. vanilla JavaScript에는 그렇게 할 메커니즘이 없다. 할 수 있는 것은 **객체 속성**의 읽기와 쓰기를 가로채는 것이다.

JavaScript에서 속성 접근을 가로채는 방법은 두 가지다. getter / setter와 Proxy. Vue 2는 브라우저 지원 제한 때문에 getter / setter만 썼다. Vue 3에서는 반응형 객체에 Proxy를, ref에 getter / setter를 쓴다. 공식 페이지는 `reactive`와 `ref`가 `track`과 `trigger`를 쓰는 의사코드를 둔다. 개념을 가장 단순한 형태로 설명하기 위한 것이며, 많은 세부와 예외 경우는 생략한다.

이는 fundamentals 절에서 다룬 반응형 객체의 제한 몇 가지를 설명한다.

- 반응형 객체의 속성을 지역 변수에 할당하거나 구조 분해하면, 그 변수에 접근하거나 할당하는 것은 더 이상 원본 객체의 get / set 프록시 트랩을 일으키지 않으므로 반응형이 아니다. 이 “끊김”은 변수 바인딩에만 영향을 준다. 변수가 객체 같은 비원시 값을 가리키면, 객체를 바꾸는 것은 여전히 반응형이다.
- `reactive()`가 반환한 프록시는 원본처럼 동작하지만, `===` 연산자로 원본과 비교하면 다른 정체성이다.

`track()` 안에서는 현재 실행 중인 effect가 있는지 검사한다. 있으면 추적 중인 속성의 구독자 effect(Set에 저장)를 찾아 effect를 Set에 더한다. Effect 구독은 전역 `WeakMap<target, Map<key, Set<effect>>>` 자료구조에 저장된다. 속성에 대한 구독 effect Set이 없으면(처음 추적) 만들어진다. `getSubscribersForProperty()`가 하는 일이며, 세부은 생략한다.

`trigger()` 안에서는 다시 속성의 구독자 effect를 찾지만, 이번에는 호출한다.

`whenDepsChange()`는 원시 `update` 함수를, 실제 갱신을 실행하기 전에 자신을 현재 활성 effect로 설정하는 effect로 감싼다. 그러면 갱신 중의 `track()` 호출이 현재 활성 effect를 찾을 수 있다.

이 시점에서 의존성을 자동으로 추적하고, 의존성이 바뀔 때마다 다시 실행하는 effect를 만들었다. 이것을 **Reactive Effect**라고 부른다.

Vue는 반응형 effect를 만들 수 있는 API `watchEffect()`를 제공한다. 예의 마법 `whenDepsChange()`와 꽤 비슷하게 동작한다. 원래 예를 실제 Vue API로 다시 쓸 수 있다.

반응형 effect로 ref를 바꾸는 것은 가장 흥미로운 사용 사례는 아니다. 계산된 속성을 쓰면 더 선언적이다. 내부적으로 `computed`는 반응형 effect로 무효화와 재계산을 관리한다.

흔하고 유용한 반응형 effect의 예는 DOM을 갱신하는 것이다. `watchEffect`로 `document.body.innerHTML`을 갱신하는 단순한 “반응형 렌더링”을 구현할 수 있다. 실제로 Vue 컴포넌트가 상태와 DOM을 동기화하는 방식에 꽤 가깝다. 각 컴포넌트 인스턴스는 DOM을 그리고 갱신하는 반응형 effect를 만든다. 물론 Vue 컴포넌트는 `innerHTML`보다 훨씬 효율적인 방식으로 DOM을 갱신한다. 이는 Rendering Mechanism에서 다룬다.

`ref()`, `computed()`, `watchEffect()` API는 모두 Composition API의 일부다. 지금까지 Options API만 써 왔다면, Composition API가 Vue 반응성 시스템이 아래에서 동작하는 방식에 더 가깝다는 것을 볼 수 있다. 실제로 Vue 3에서 Options API는 Composition API 위에 구현되어 있다. 컴포넌트 인스턴스(`this`)의 모든 속성 접근은 반응성 추적을 위해 getter / setter를 일으키고, `watch`와 `computed` 같은 옵션은 내부적으로 Composition API 동등물을 호출한다.

### 런타임 vs 컴파일 타임 반응성

Vue의 반응성 시스템은 주로 런타임 기반이다. 추적과 트리거는 모두 브라우저에서 코드가 직접 실행되는 동안 수행된다. 런타임 반응성의 장점은 빌드 단계 없이 동작할 수 있고, 예외 경우가 더 적다는 것이다. 반면 JavaScript의 문법 제한에 묶여, Vue ref 같은 값 컨테이너가 필요해진다.

Svelte 같은 일부 프레임워크는 컴파일 중에 반응성을 구현해 그런 제한을 극복하기로 한다. 반응성을 흉내 내기 위해 코드를 분석하고 변환한다. 컴파일 단계는 프레임워크가 JavaScript 자체의 의미를 바꾸게 한다. 예를 들어 로컬로 정의된 변수 접근 주위에 의존성 분석과 effect 트리거를 수행하는 코드를 암시적으로 주입한다. 단점은 그런 변환이 빌드 단계를 요구하고, JavaScript 의미를 바꾸는 것은 본질적으로 JavaScript처럼 보이지만 다른 것으로 컴파일되는 언어를 만드는 것이라는 점이다.

Vue 팀은 Reactivity Transform이라는 실험 기능으로 이 방향을 탐구했지만, 결국 프로젝트에 잘 맞지 않는다고 결정했다. 이유는 RFC 논의에 적혀 있다.

### 반응성 디버깅

Vue의 반응성 시스템이 의존성을 자동으로 추적하는 것은 좋지만, 경우에 따라 정확히 무엇이 추적되고 있는지, 또는 무엇이 컴포넌트를 다시 그리게 하는지 알고 싶을 수 있다.

컴포넌트 렌더 중에 쓰인 의존성과, 갱신을 일으키는 의존성은 `renderTracked`/`onRenderTracked`와 `renderTriggered`/`onRenderTriggered` 생명주기 훅으로 디버그할 수 있다. 두 훅은 해당 의존성에 대한 정보를 담은 debugger 이벤트를 받는다. 콜백에 `debugger` 문을 두어 의존성을 상호작용하며 살피라고 권한다. computed와 watcher에도 디버깅 옵션이 있다.

### 외부 상태 시스템과의 통합

불변 데이터, 상태 기계, RxJS를 Vue 반응성과 연결하는 패턴을 다룬다.

### Signals와의 연결

Signals와의 연결과 API 설계 절충을 다룬다. Solid Signals와 Angular Signals와 비교한다.

## Rendering Mechanism

Vue는 템플릿을 어떻게 실제 DOM 노드로 바꾸는가. Vue는 그 DOM 노드를 어떻게 효율적으로 갱신하는가.

### Virtual DOM

Vue의 렌더링 시스템이 바탕으로 하는 “virtual DOM”이라는 용어를 들어 봤을 것이다.

가상 DOM(VDOM)은 UI의 이상적이거나 “가상” 표현을 메모리에 두고 “실제” DOM과 동기화하는 프로그래밍 개념이다. React가 개척했고, Vue를 포함해 서로 다른 구현으로 많은 다른 프레임워크가 채택했다.

가상 DOM은 특정 기술이라기보다 패턴이라서, 하나의 표준 구현은 없다. 단순한 예로, `vnode`는 `<div>` 요소를 나타내는 일반 JavaScript 객체(“virtual node”)다. 실제 요소를 만드는 데 필요한 모든 정보를 담는다. 더 많은 자식 vnode도 담아, 가상 DOM 트리의 루트가 된다.

런타임 렌더러는 가상 DOM 트리를 걸어 그것으로 실제 DOM 트리를 구성할 수 있다. 이 과정을 **mount**라고 한다.

가상 DOM 트리의 복사본이 두 개 있으면, 렌더러는 두 트리를 걷고 비교해 차이를 알아내고, 그 변경을 실제 DOM에 적용할 수도 있다. 이 과정을 **patch**라고 하며, “diffing” 또는 “reconciliation”으로도 알려져 있다.

가상 DOM의 주된 이점은, 원하는 UI 구조를 선언적인 방식으로 프로그래밍적으로 만들고, 살피고, 구성할 능력을 개발자에게 주면서, 직접 DOM 조작은 렌더러에 맡긴다는 점이다.

### 렌더 파이프라인

Vue 컴포넌트가 마운트될 때 높은 수준에서 일어나는 일은 다음과 같다.

1. **Compile**: Vue 템플릿은 가상 DOM 트리를 반환하는 함수인 **render functions**로 컴파일된다. 이 단계는 빌드 단계로 미리 하거나, 런타임 컴파일러로 즉석에서 할 수 있다.
2. **Mount**: 런타임 렌더러가 렌더 함수를 호출하고, 반환된 가상 DOM 트리를 걷고, 그것을 바탕으로 실제 DOM 노드를 만든다. 이 단계는 반응형 effect로 수행되므로, 쓰인 모든 반응형 의존성을 추적한다.
3. **Patch**: 마운트 중에 쓰인 의존성이 바뀌면 effect가 다시 실행된다. 이번에는 새롭고 갱신된 Virtual DOM 트리가 만들어진다. 런타임 렌더러는 새 트리를 걷고, 옛 트리와 비교하고, 실제 DOM에 필요한 갱신을 적용한다.

### 템플릿 vs 렌더 함수

Vue 템플릿은 가상 DOM 렌더 함수로 컴파일된다. Vue는 템플릿 컴파일 단계를 건너뛰고 렌더 함수를 직접 작성하게 하는 API도 제공한다. 렌더 함수는 JavaScript의 완전한 힘으로 vnode를 다룰 수 있어, 매우 동적인 논리를 다룰 때 템플릿보다 유연하다.

그렇다면 Vue는 왜 기본으로 템플릿을 권하는가.

1. 템플릿은 실제 HTML에 더 가깝다. 기존 HTML 조각을 재사용하고, 접근성 모범 사례를 적용하고, CSS로 스타일하고, 디자이너가 이해하고 수정하기가 더 쉽다.
2. 템플릿은 더 결정적인 문법 때문에 정적으로 분석하기가 더 쉽다. Vue의 템플릿 컴파일러가 가상 DOM의 성능을 높이는 많은 컴파일 타임 최적화를 적용할 수 있다.

실제로는 애플리케이션의 대부분의 사용 사례에 템플릿이 충분하다. 렌더 함수는 보통 매우 동적인 렌더링 논리를 다뤄야 하는 재사용 컴포넌트에서만 쓰인다.

### 컴파일러가 알려 주는 Virtual DOM

React와 대부분의 다른 가상 DOM 구현의 가상 DOM 구현은 순수 런타임이다. reconciliation 알고리즘은 들어오는 가상 DOM 트리에 대해 어떤 가정도 할 수 없으므로, 정확성을 보장하려면 트리를 완전히 순회하고 모든 vnode의 props를 diff해야 한다. 또한 트리의 일부가 절대 바뀌지 않아도, 다시 그릴 때마다 항상 새 vnode가 만들어져 불필요한 메모리 압력이 생긴다. 이것이 가상 DOM의 가장 비판받는 측면 중 하나다. 다소 무식한 reconciliation 과정이 선언성과 정확성을 위해 효율을 희생한다.

그러나 꼭 그래야 하는 것은 아니다. Vue에서는 프레임워크가 컴파일러와 런타임을 모두 통제한다. 그래서 밀접하게 결합된 렌더러만 활용할 수 있는 많은 컴파일 타임 최적화를 구현할 수 있다. 컴파일러는 템플릿을 정적으로 분석하고 생성된 코드에 힌트를 남겨, 런타임이 가능할 때마다 지름길을 택할 수 있다. 동시에 사용자는 예외 경우에서 더 직접적인 통제를 위해 렌더 함수 계층으로 내려갈 수 있다. 이 하이브리드 방식을 **Compiler-Informed Virtual DOM**이라고 부른다.

#### Cache Static

템플릿에는 동적 바인딩이 전혀 없는 부분이 꽤 자주 있다. `foo`와 `bar` div는 정적이다. 다시 그릴 때마다 vnode를 다시 만들고 diff하는 것은 불필요하다. 렌더러는 초기 렌더에서 이 vnode를 만들고, 캐시하고, 이후의 모든 다시 렌더에 같은 vnode를 재사용한다. 렌더러는 옛 vnode와 새 vnode가 같은 것임을 알면 diff를 완전히 건너뛸 수도 있다.

또한 연속된 정적 요소가 충분하면, 이 모든 노드의 순수 HTML 문자열을 담은 하나의 “static vnode”로 압축된다. 이 static vnode는 `innerHTML`을 직접 설정해 마운트된다.

#### Patch Flags

동적 바인딩이 있는 단일 요소에서도, 컴파일 타임에 많은 정보를 추론할 수 있다. class 바인딩만, id와 value 바인딩만, 텍스트 자식만.

이 요소의 렌더 함수 코드를 생성할 때, Vue는 각각이 필요로 하는 갱신 종류를 vnode 생성 호출에 직접 인코딩한다. 마지막 인자 `2`는 patch flag다. 요소는 여러 patch flag를 가질 수 있으며, 하나의 숫자로 합쳐진다. 런타임 렌더러는 bitwise 연산으로 플래그를 검사해 특정 일을 해야 하는지 판별할 수 있다. bitwise 검사는 매우 빠르다. patch flag로 Vue는 동적 바인딩이 있는 요소를 갱신할 때 필요한 최소한의 일만 할 수 있다.

Vue는 vnode가 가진 자식의 종류도 인코딩한다. 예를 들어 루트 노드가 여러 개인 템플릿은 fragment로 표현된다. 대부분의 경우 이 루트 노드의 순서가 절대 바뀌지 않는다는 것을 확실히 알므로, 이 정보도 patch flag로 런타임에 제공할 수 있다. 런타임은 루트 fragment의 자식 순서 reconciliation을 완전히 건너뛸 수 있다.

#### Tree Flattening

앞 예에서 생성된 코드를 다시 보면, 반환된 가상 DOM 트리의 루트가 특수한 `createElementBlock()` 호출로 만들어지는 것을 볼 수 있다.

개념적으로 “block”은 안쪽 구조가 안정적인 템플릿의 일부다. 이 경우 `v-if`와 `v-for` 같은 구조 지시어가 없으므로 템플릿 전체가 하나의 block이다.

각 block은 patch flag가 있는 자손 노드(직접 자식만이 아님)를 추적한다. 결과는 동적 자손 노드만 담은 평탄화된 배열이다.

이 컴포넌트가 다시 그려져야 할 때, 전체 트리 대신 평탄화된 트리만 순회하면 된다. 이것을 **Tree Flattening**이라고 하며, 가상 DOM reconciliation 중에 순회해야 하는 노드 수를 크게 줄인다. 템플릿의 정적 부분은 사실상 건너뛴다.

`v-if`와 `v-for` 지시어는 새 block 노드를 만든다. 자식 block은 부모 block의 동적 자손 배열 안에서 추적된다. 부모 block의 안정적인 구조를 유지한다.

#### SSR 하이드레이션에 대한 영향

patch flag와 tree flattening은 Vue의 SSR Hydration 성능도 크게 개선한다.

- 단일 요소 하이드레이션은 해당 vnode의 patch flag를 바탕으로 빠른 경로를 택할 수 있다.
- 하이드레이션 동안 block 노드와 그 동적 자손만 순회하면 되어, 템플릿 수준에서 사실상 부분 하이드레이션을 이룬다.

## Render Functions & JSX

Vue는 대부분의 경우 애플리케이션을 템플릿으로 만들라고 권한다. 그러나 JavaScript의 완전한 프로그래밍 힘이 필요한 상황이 있다. 그때 **render function**을 쓸 수 있다.

가상 DOM과 렌더 함수 개념이 처음이면, Rendering Mechanism 장을 먼저 읽으라고 한다.

### 기본 사용

Vue는 vnode를 만드는 `h()` 함수를 제공한다. `h()`는 **hyperscript**의 줄임이며, “HTML(hypertext markup language)을 만드는 JavaScript”를 뜻한다. 이 이름은 많은 가상 DOM 구현이 공유하는 관례에서 물려받았다. 더 설명적인 이름은 `createVNode()`일 수 있지만, 렌더 함수에서 이 함수를 여러 번 호출해야 할 때 짧은 이름이 도움이 된다.

`h()` 함수는 매우 유연하게 설계되었다. type을 제외한 모든 인자는 선택이다. props에는 속성과 프로퍼티를 모두 쓸 수 있고, Vue가 올바른 할당 방식을 자동으로 고른다. `.prop`와 `.attr` 같은 props 수정자는 각각 `.`와 `^` 접두어로 더할 수 있다. class와 style은 템플릿과 같은 객체 / 배열 값 지원을 가진다. 이벤트 리스너는 `onXxx`로 넘긴다.

Composition API와 템플릿을 쓰면 `setup()` 훅의 반환값이 템플릿에 데이터를 노출하는 데 쓰인다. 그러나 렌더 함수를 쓰면 렌더 함수를 직접 반환할 수 있다. 렌더 함수는 `setup()` 안에서 선언되므로, 같은 범위에 선언된 props와 반응형 상태에 자연스럽게 접근할 수 있다. 단일 vnode 외에 문자열이나 배열도 반환할 수 있다. 배열은 여러 루트 노드를 반환할 때 쓴다.

값을 직접 반환하지 말고 함수를 반환하도록 한다. `setup()` 함수는 컴포넌트당 한 번만 호출되고, 반환된 렌더 함수는 여러 번 호출된다.

Vnode는 고유해야 한다. `<template>`에서 vnode를 쓸 수도 있다.

### JSX / TSX

Vue는 JSX / TSX를 지원한다. JSX 타입 추론도 다룬다. 세부는 이 페이지의 JSX / TSX 절을 본다.

### 렌더 함수 레시피

공식 페이지는 `v-if`, `v-for`, `v-on`, 이벤트 수정자, 컴포넌트, 슬롯 렌더링, 슬롯 전달, 범위 있는 슬롯, 내장 컴포넌트, `v-model`, 커스텀 지시어, 템플릿 ref를 렌더 함수로 표현하는 레시피를 둔다. 템플릿에서 이미 쓰는 기능을 JavaScript로 옮기는 대응이다.

### 함수형 컴포넌트

함수형 컴포넌트와 그 타이핑을 다룬다.

## Vue and Web Components

Web Components는 개발자가 재사용 가능한 커스텀 요소를 만들게 하는 웹 네이티브 API 묶음을 아우르는 용어다.

Vue와 Web Components는 주로 서로 보완하는 기술로 본다. Vue는 커스텀 요소를 소비하고 만드는 것 모두에 훌륭한 지원이 있다. 기존 Vue 애플리케이션에 커스텀 요소를 통합하든, Vue로 커스텀 요소를 만들어 배포하든 잘 맞는다.

### Vue에서 커스텀 요소 쓰기

Vue는 Custom Elements Everywhere 테스트에서 완벽한 100%를 기록한다. Vue 애플리케이션 안에서 커스텀 요소를 소비하는 것은 네이티브 HTML 요소를 쓰는 것과 대체로 같으며, 마음에 둘 점이 몇 가지 있다.

#### 컴포넌트 해석 건너뛰기

기본으로 Vue는 네이티브가 아닌 HTML 태그를, 커스텀 요소로 그리기 전에 등록된 Vue 컴포넌트로 해석하려고 한다. 개발 중에 “failed to resolve component” 경고가 난다. 특정 요소를 커스텀 요소로 다루고 컴포넌트 해석을 건너뛰라고 Vue에 알리려면 `compilerOptions.isCustomElement` 옵션을 지정할 수 있다.

빌드 설정과 함께 Vue를 쓰면, 컴파일 타임 옵션이므로 빌드 설정으로 옵션을 넘겨야 한다. 브라우저 안 컴파일에서는 `app.config.compilerOptions.isCustomElement`를 쓴다. Vite와 Vue CLI 설정 예도 있다. 흔한 규칙은 태그에 `-`가 있으면 커스텀 요소로 다루는 것이다.

#### DOM 프로퍼티 넘기기

DOM 속성은 문자열만 될 수 있으므로, 복잡한 데이터는 DOM 프로퍼티로 커스텀 요소에 넘겨야 한다. 커스텀 요소에 props를 설정할 때 Vue 3는 `in` 연산자로 DOM 프로퍼티 존재를 자동으로 검사하고, 키가 있으면 값을 DOM 프로퍼티로 설정하는 것을 선호한다. 커스텀 요소가 권하는 모범 사례를 따르면 대부분의 경우 이를 생각할 필요가 없다.

드물게 데이터는 DOM 프로퍼티로 넘겨야 하지만 커스텀 요소가 프로퍼티를 제대로 정의/반영하지 않아 `in` 검사가 실패할 수 있다. 그런 경우 `.prop` 수정자로 `v-bind` 바인딩을 DOM 프로퍼티로 설정하도록 강제할 수 있다. 축약형은 `.user`다.

### Vue로 커스텀 요소 만들기

커스텀 요소의 주된 이점은 어떤 프레임워크와든, 심지어 프레임워크 없이도 쓸 수 있다는 점이다. 최종 소비자가 같은 프론트엔드 스택을 쓰지 않을 수 있는 컴포넌트를 배포하거나, 최종 애플리케이션을 쓰는 컴포넌트의 구현 세부로부터 격리하고 싶을 때 이상적이다.

#### `defineCustomElement`

Vue는 `defineCustomElement` 메서드로 똑같은 Vue 컴포넌트 API를 써서 커스텀 요소를 만드는 것을 지원한다. 이 메서드는 `defineComponent`와 같은 인자를 받지만, `HTMLElement`를 확장하는 커스텀 요소 생성자를 반환한다. `defineCustomElement`에만 있는 것은 shadow root에 주입될 CSS인 `styles`다.

커스텀 요소를 등록하면, 페이지의 모든 `<my-vue-element>` 태그가 업그레이드된다. 등록 뒤에 프로그래밍적으로 인스턴스화할 수도 있다. 초기 props는 선택이다.

생명주기: Vue 커스텀 요소는 요소의 `connectedCallback`이 처음 호출될 때 shadow root 안에 내부 Vue 컴포넌트 인스턴스를 마운트한다. 요소의 `disconnectedCallback`이 호출되면, Vue는 microtask tick 뒤에 요소가 문서에서 분리되었는지 검사한다. 요소가 문서에 남아 있으면 이동이며 컴포넌트 인스턴스가 보존된다. 요소가 문서에서 분리되면 제거이며 컴포넌트 인스턴스가 언마운트된다.

Props: `props` 옵션으로 선언한 모든 props는 커스텀 요소에 프로퍼티로 정의된다. Vue는 적절한 곳에서 속성 / 프로퍼티 사이의 반영을 자동으로 다룬다. 속성은 항상 해당 프로퍼티로 반영된다. 원시 값(`string`, `boolean`, `number`)을 가진 프로퍼티는 속성으로 반영된다. Vue는 `Boolean` 또는 `Number` 타입으로 선언된 props가 속성으로 설정될 때(속성은 항상 문자열) 원하는 타입으로 자동 캐스트한다.

이벤트, 슬롯, Provide / Inject, 앱 수준 설정도 다룬다.

SFC를 커스텀 요소로 쓸 수 있다. Vue 커스텀 요소 라이브러리를 위한 팁도 있다.

### Web Components와 TypeScript

Vue 기반 웹 컴포넌트와 TypeScript, Vue가 아닌 웹 컴포넌트와 TypeScript를 다룬다. 커스텀 요소 작성자는 라이브러리에서 프레임워크 전용 커스텀 요소 타입 정의를 자동으로 내보내면 안 된다. 라이브러리의 나머지를 내보내는 `index.ts`에서 내보내면, 사용자가 예기치 않은 모듈 보강 오류를 겪는다. 사용자는 필요한 프레임워크 전용 타입 정의 파일을 import해야 한다.

### Web Components vs Vue Components

일부 개발자는 프레임워크 전용 컴포넌트 모델을 피해야 하고, Custom Elements만 쓰면 애플리케이션이 “미래에도 안전”하다고 본다. 이 페이지는 그것이 문제에 대한 지나치게 단순한 견해라고 보는 이유를 설명한다.

Custom Elements와 Vue Components 사이에는 일정 수준의 기능 겹침이 있다. 둘 다 데이터 전달, 이벤트 보내기, 생명주기 관리가 있는 재사용 컴포넌트를 정의하게 한다. 그러나 Web Components API는 상대적으로 저수준이고 뼈대만 있다. 실제 애플리케이션을 만들려면 플랫폼이 다루지 않는 추가 능력이 꽤 필요하다.

- 선언적이고 효율적인 템플릿 시스템.
- 컴포넌트 간 논리 추출과 재사용을 돕는 반응형 상태 관리 시스템.
- SEO와 LCP 같은 Web Vitals 지표에 중요한, 서버에서 컴포넌트를 그리고 클라이언트에서 하이드레이션하는 성능 좋은 방법(SSR). 네이티브 커스텀 요소 SSR은 보통 Node.js에서 DOM을 흉내 낸 뒤 변경된 DOM을 직렬화하는 반면, Vue SSR은 가능할 때마다 문자열 연결로 컴파일되어 훨씬 효율적이다.

Vue의 컴포넌트 모델은 이 필요를 염두에 두고 일관된 시스템으로 설계되었다.

유능한 엔지니어링 팀이 있으면 네이티브 Custom Elements 위에 동등물을 만들 수는 있겠지만, 이는 자체 프레임워크의 장기 유지보수 부담을 떠안는 것이고, Vue 같은 성숙한 프레임워크의 생태계와 커뮤니티 이점을 잃는 것이다.

Custom Elements를 컴포넌트 모델의 바탕으로 쓰는 프레임워크도 있지만, 모두 결국 위에 나열한 문제에 대한 자체 해결을 도입해야 한다. 이 프레임워크를 쓰는 것은 그 문제를 어떻게 풀지에 대한 기술적 결정을 받아들이는 것이며, 광고와 달리 잠재적 미래 변화로부터 자동으로 보호해 주지 않는다.

커스텀 요소가 제한적이라고 보는 영역도 있다.

- 슬롯의 즉시 평가는 컴포넌트 구성을 방해한다. Vue의 범위 있는 슬롯은 컴포넌트 구성을 위한 강력한 메커니즘이며, 네이티브 슬롯의 즉시 성격 때문에 커스텀 요소로는 지원할 수 없다. 즉시 슬롯은 받는 컴포넌트가 슬롯 내용 조각을 언제 또는 그릴지 통제할 수 없다는 뜻이기도 하다.
- 오늘날 shadow DOM 범위 CSS와 함께 커스텀 요소를 보내려면, 런타임에 shadow root에 주입할 수 있도록 CSS를 JavaScript 안에 넣어야 한다. SSR 시나리오에서는 마크업에 스타일이 중복되기도 한다. 이 영역의 플랫폼 기능이 작업 중이지만, 지금은 보편적으로 지원되지 않고, 프로덕션 성능 / SSR 고려가 아직 남아 있다. 그동안 Vue SFC는 스타일을 순수 CSS 파일로 추출하는 것을 지원하는 CSS 범위 메커니즘을 제공한다.

Vue는 웹 플랫폼의 최신 표준에 항상 맞춰 갈 것이며, 일을 더 쉽게 만든다면 플랫폼이 제공하는 것을 기꺼이 활용한다. 그러나 목표는 잘 동작하고 오늘 동작하는 해결을 제공하는 것이다. 즉 새 플랫폼 기능을 비판적으로 받아들여야 하며, 표준이 아직 부족한 동안에는 그 빈틈을 채우는 일을 포함한다.

## Animation Techniques

Vue는 들어가기 / 나가기와 목록 전환을 다루는 `<Transition>`과 `<TransitionGroup>` 컴포넌트를 제공한다. 그러나 Vue 애플리케이션에서도 웹에서 애니메이션을 쓰는 다른 방법이 많다. 여기서는 추가 기법 몇 가지를 다룬다.

### 클래스 기반 애니메이션

DOM에 들어오거나 나가지 않는 요소에는, CSS 클래스를 동적으로 더해 애니메이션을 일으킬 수 있다. 공식 예는 `disabled`를 1.5초 동안 true로 두고, `.shake` 클래스와 `@keyframes shake`로 흔드는 것이다. `:class="{ shake: disabled }"`로 묶는다.

### 상태 기반 애니메이션

일부 전환 효과는 값을 보간해 적용할 수 있다. 예를 들어 상호작용이 일어나는 동안 요소에 스타일을 묶는 것이다. `mousemove`에서 `clientX`를 상태에 두고, `backgroundColor: \`hsl(${x}, 80%, 50%)\``로 배경색을 바꾼다. `.movearea`에 `transition: 0.3s background-color ease`를 준다.

색 외에 스타일 바인딩으로 transform, width, height도 애니메이션할 수 있다. 스프링 물리로 SVG path를 애니메이션할 수도 있다. 모두 속성 데이터 바인딩이기 때문이다.

### 감시자로 애니메이션하기

창의성을 조금 쓰면, 수치 상태를 바탕으로 감시자로 무엇이든 애니메이션할 수 있다. 예를 들어 숫자 자체를 애니메이션할 수 있다. `v-model.number`로 숫자를 입력하고, `watch`에서 GSAP의 `gsap.to`로 표시 숫자를 0.5초 동안 보간한다. `Number.MAX_SAFE_INTEGER`(9007199254740991)보다 큰 입력은 JavaScript 숫자 정밀도 제한 때문에 결과가 부정확할 수 있다.

## Reactivity Transform

Reactivity Transform은 실험 기능이었고, 최신 3.4 릴리스에서 제거되었다. 이유는 RFC 논의에 적혀 있다. 여전히 쓰려면 Vue Macros 플러그인으로 쓸 수 있다.

Reactivity Transform은 Composition API 전용 기능이며 빌드 단계가 필요하다.

공식 페이지는 `$ref()`, `$()`, `$()`로 기존 ref를 반응형 변수로 바꾸기, Reactive Props Destructure, 함수 경계를 가로질러 반응성 유지, TypeScript 통합, 명시적 opt-in 설정을 남아 있는 설명으로 둔다. 현재 Vue 3.4 이상에서는 코어에서 제거된 기능이므로, 이 노트는 제거되었다는 사실과 대안 위치만 적고, 사용 본문은 펼치지 않는다.

## 이 노트가 펼치지 않은 것

공식 페이지의 그림, Template Explorer, Playground. Petite-vue, VueUse, Inertia.js, Astro, VitePress, Nuxt 등 프레임워크, Electron, Wails, Ionic Vue, Quasar, Tauri, TresJS, vue-termui, Vue Macros의 문서 본문. Reactivity in Depth의 디버깅, 외부 상태, Signals 절의 모든 코드 예. Render Functions & JSX 페이지의 레시피 전체 코드. Web Components 페이지의 SFC 커스텀 요소, 라이브러리 팁, TypeScript 절의 모든 코드 예. Reactivity Transform의 제거된 사용 본문. Composition API FAQ의 폴더 탐색기 그림. `@vue/composition-api` 플러그인 문서. Vue 2.7 발표 글.
