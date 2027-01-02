# Vue 학습 노트

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/
- https://vuejs.org/guide/introduction.html
- https://vuejs.org/llms.txt
- https://vuejs.org/api/

이 폴더는 Vue 3 공식 가이드를 따라 사용법을 한국어로 정리한다. getting started, 템플릿 문법, 반응성, 컴포넌트, 재사용, 내장 컴포넌트, 규모를 키울 때의 주제, 모범 사례, TypeScript, Extras를 공식 예의 요지와 함께 적는다. 공식 페이지 전체를 옮기지 않는다. React는 [../react/](../react/)에 있다.

문서는 영어 공식 가이드를 기준으로 한다. 한국어 공식 문서 [https://ko.vuejs.org/guide/introduction.html](https://ko.vuejs.org/guide/introduction.html)도 있으나, 이 노트는 영어 원문을 읽고 한국어로 풀어 적는다.

확인 시점 npm `vue` 최신은 3.5.49다. Quick Start의 create-vue 사전 조건 Node.js 버전은 `^22.18.0 || >=24.12.0`이다. petite-vue는 Quick Start가 점진적 향상 대안으로 언급하지만, Ways of Using Vue는 더 이상 적극적으로 유지보수되지 않고 마지막 버전이 Vue 3.2.27이라고 적는다. Reactivity Transform은 3.4에서 제거되었다.

주간 변경 확인 때 다시 읽을 공식 주소:

- https://vuejs.org/
- https://vuejs.org/guide/introduction.html
- https://vuejs.org/guide/quick-start.html
- https://vuejs.org/guide/essentials/application.html
- https://vuejs.org/guide/essentials/template-syntax.html
- https://vuejs.org/guide/essentials/reactivity-fundamentals.html
- https://vuejs.org/guide/essentials/component-basics.html
- https://vuejs.org/guide/components/registration.html
- https://vuejs.org/guide/reusability/composables.html
- https://vuejs.org/guide/built-ins/transition.html
- https://vuejs.org/guide/scaling-up/sfc.html
- https://vuejs.org/guide/scaling-up/ssr.html
- https://vuejs.org/guide/best-practices/security.html
- https://vuejs.org/guide/typescript/overview.html
- https://vuejs.org/guide/extras/ways-of-using-vue.html
- https://vuejs.org/api/
- https://vuejs.org/llms.txt

## 파일

공식 가이드 목차 순서다.

| 파일 | 공부하는 것 |
| --- | --- |
| [01-introduction.md](01-introduction.md) | Vue 3 소개, 선언적 렌더링, Options API와 Composition API |
| [02-quick-start.md](02-quick-start.md) | 온라인 시도, create-vue, CDN, 프레임워크 |
| [03-application.md](03-application.md) | `createApp`, 마운트, 루트 컴포넌트, 앱 설정 |
| [04-template-syntax.md](04-template-syntax.md) | 보간, 지시어, `v-bind`, `v-on`, 동적 인자 |
| [05-reactivity-fundamentals.md](05-reactivity-fundamentals.md) | `ref`, `reactive`, 선언, DOM 갱신 시점 |
| [06-computed.md](06-computed.md) | 계산된 속성, 캐시, 메서드와의 차이, writable computed |
| [07-class-and-style.md](07-class-and-style.md) | `class`와 `style` 바인딩 |
| [08-conditional.md](08-conditional.md) | `v-if`, `v-else`, `v-show` |
| [09-list.md](09-list.md) | `v-for`, `key`, 배열 변경, 범위 |
| [10-event-handling.md](10-event-handling.md) | 이벤트 리스너, 수정자 |
| [11-forms.md](11-forms.md) | `v-model`, 입력 종류, 수정자 |
| [12-watchers.md](12-watchers.md) | `watch`, `watchEffect` |
| [13-template-refs.md](13-template-refs.md) | 템플릿 ref, `useTemplateRef`, 함수 ref |
| [14-component-basics.md](14-component-basics.md) | 컴포넌트, props, 이벤트, 슬롯, 동적 컴포넌트, in-DOM 템플릿 |
| [15-lifecycle.md](15-lifecycle.md) | 생명주기 훅 등록과 그림, API로 넘기는 세부 |
| [16-registration.md](16-registration.md) | 전역·지역 등록, 이름 형식 |
| [17-props.md](17-props.md) | props 선언, 전달, 검증, 한 방향 흐름 |
| [18-component-events.md](18-component-events.md) | `$emit`, `defineEmits`, `v-model` 없는 이벤트 |
| [19-component-v-model.md](19-component-v-model.md) | 컴포넌트 `v-model`, `defineModel`, 수정자 |
| [20-attrs.md](20-attrs.md) | fallthrough 속성, `inheritAttrs`, `$attrs` |
| [21-slots.md](21-slots.md) | 슬롯 출구, 이름 있는 슬롯, 범위 있는 슬롯 |
| [22-provide-inject.md](22-provide-inject.md) | provide / inject, 앱 수준, 반응성, Symbol 키 |
| [23-async-components.md](23-async-components.md) | 비동기 컴포넌트, 로딩·오류, 3.5 지연 하이드레이션 |
| [24-composables.md](24-composables.md) | composable, `toValue`, mixins·렌더리스·React Hooks 비교 |
| [25-custom-directives.md](25-custom-directives.md) | 커스텀 지시어, 훅, 함수 축약 |
| [26-plugins.md](26-plugins.md) | 플러그인, 전역 속성, provide |
| [27-transition.md](27-transition.md) | `<Transition>` 클래스, JS 훅, 모드, `key` |
| [28-transition-group.md](28-transition-group.md) | `<TransitionGroup>`, 이동 전환 |
| [29-keep-alive-teleport-suspense.md](29-keep-alive-teleport-suspense.md) | KeepAlive, Teleport, 실험적 Suspense |
| [30-sfc.md](30-sfc.md) | 단일 파일 컴포넌트, 관심사 분리 |
| [31-tooling.md](31-tooling.md) | Vite, Vue CLI 유지보수, IDE, 테스트·린트 입구 |
| [32-routing.md](32-routing.md) | 클라이언트 라우팅, Vue Router 개요, hash 예 |
| [33-state-management.md](33-state-management.md) | 공유 상태, `reactive` 스토어, Pinia, Vuex 유지보수 |
| [34-testing.md](34-testing.md) | 단위·컴포넌트·E2E, Vitest, composable 테스트 |
| [35-ssr.md](35-ssr.md) | SSR, 하이드레이션, 교차 요청 오염, Teleport |
| [36-best-practices.md](36-best-practices.md) | 프로덕션 빌드, 성능, 접근성, 보안 |
| [37-typescript.md](37-typescript.md) | TypeScript 설정, Composition·Options 타이핑 요지 |
| [38-extras.md](38-extras.md) | 사용 방식, Composition FAQ, 반응성·렌더 내부, 웹 컴포넌트, 애니메이션 |

이전의 짧은 파일 `02-application-and-template.md`는 위 학습 노트로 바꿨다.

## 펼치지 않은 범위

요청한 주제는 공식 Vue 가이드의 사용 장을 중심으로 펼쳤다. 폴더 전체에서 본문을 펼치지 않은 공식 범위는 다음과 같다. 각 노트 끝에도 그 노트가 펼치지 않은 페이지를 적었다.

- API 레퍼런스 본문. 생명주기 가이드가 넘기는 훅 서명처럼, 가이드가 API로 가리키는 페이지만 입구로 확인했다.
- Style Guide. 가이드와 별도의 권고 문서다.
- 대화형 Tutorial, Examples. 가이드가 연습용으로 가리키는 페이지다.
- FAQ 본문. Introduction이 가리키는 입구만 확인했다.
- error-reference. 가이드 사용 장이 아니다.
- Vue Router, Pinia, Vitest, Vue Test Utils의 자체 문서. Vue 가이드는 개요와 권고만 적는다.
- 공식 페이지의 그림, Playground, StackBlitz, Template Explorer 화면.
- TypeScript Composition·Options 타이핑 페이지의 모든 세부 예. 사용 요지는 [37-typescript.md](37-typescript.md)에 적었다.
- Render Functions & JSX, Web Components, Reactivity in Depth의 모든 코드 예. 사용 요지는 [38-extras.md](38-extras.md)에 적었다.
- Reactivity Transform의 제거된 사용 본문. 3.4에서 제거되었다는 사실만 적었다.
