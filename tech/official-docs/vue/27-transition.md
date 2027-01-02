# Transition

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/built-ins/transition.html

Vue는 상태가 바뀔 때 전환과 애니메이션을 다루는 내장 컴포넌트 두 개를 제공한다.

- `<Transition>`: 요소나 컴포넌트가 DOM에 들어오고 나갈 때 애니메이션을 적용한다. 이 페이지에서 다룬다.
- `<TransitionGroup>`: 요소나 컴포넌트가 `v-for` 목록에 삽입되거나, 제거되거나, 이동할 때 애니메이션을 적용한다. 다음 장에서 다룬다.

이 두 컴포넌트 외에도, CSS 클래스를 토글하거나 스타일 바인딩으로 상태 기반 애니메이션을 하는 등 Vue에서 다른 기법으로 애니메이션을 적용할 수 있다. 이 추가 기법은 Animation Techniques 장에서 다룬다.

## `<Transition>` 컴포넌트

`<Transition>`은 내장 컴포넌트다. 등록하지 않아도 어떤 컴포넌트의 템플릿에서든 쓸 수 있다. 기본 슬롯으로 넘긴 요소나 컴포넌트에 들어가기/나가기 애니메이션을 적용하는 데 쓴다. 들어가기 또는 나가기는 다음 중 하나로 일으킬 수 있다.

- `v-if`를 통한 조건부 렌더링
- `v-show`를 통한 조건부 표시
- `<component>` 특수 요소를 통한 동적 컴포넌트 토글
- 특수 `key` 속성 변경

가장 기본적인 사용 예는 토글 버튼과 `<Transition>` 안의 `v-if` 문단이다. CSS는 `.v-enter-active`, `.v-leave-active`에 `transition: opacity 0.5s ease`를, `.v-enter-from`, `.v-leave-to`에 `opacity: 0`을 준다.

`<Transition>`은 슬롯 내용으로 요소 하나 또는 컴포넌트 하나만 지원한다. 내용이 컴포넌트이면, 그 컴포넌트도 루트 요소가 하나여야 한다.

`<Transition>` 컴포넌트의 요소가 삽입되거나 제거되면 다음이 일어난다.

1. Vue는 대상 요소에 CSS transition이나 animation이 적용되어 있는지 자동으로 살핀다. 있으면 적절한 시점에 CSS 전환 클래스를 여러 개 추가/제거한다.
2. JavaScript 훅 리스너가 있으면, 적절한 시점에 이 훅이 호출된다.
3. CSS transition / animation이 감지되지 않고 JavaScript 훅도 제공되지 않으면, 삽입 및/또는 제거의 DOM 연산은 브라우저의 다음 애니메이션 프레임에서 실행된다.

## CSS 기반 전환

### 전환 클래스

들어가기/나가기 전환에 적용되는 클래스는 여섯 개다.

1. `v-enter-from`: 들어가기의 시작 상태. 요소가 삽입되기 전에 추가되고, 요소가 삽입된 뒤 한 프레임 후에 제거된다.
2. `v-enter-active`: 들어가기의 활성 상태. 들어가기 단계 전체에 적용된다. 요소가 삽입되기 전에 추가되고, transition/animation이 끝나면 제거된다. 이 클래스로 들어가기 전환의 duration, delay, easing curve를 정의할 수 있다.
3. `v-enter-to`: 들어가기의 끝 상태. 요소가 삽입된 뒤 한 프레임 후에 추가되고(`v-enter-from`이 제거되는 것과 같은 때), transition/animation이 끝나면 제거된다.
4. `v-leave-from`: 나가기의 시작 상태. 나가기 전환이 일어나면 즉시 추가되고, 한 프레임 후에 제거된다.
5. `v-leave-active`: 나가기의 활성 상태. 나가기 단계 전체에 적용된다. 나가기 전환이 일어나면 즉시 추가되고, transition/animation이 끝나면 제거된다. 이 클래스로 나가기 전환의 duration, delay, easing curve를 정의할 수 있다.
6. `v-leave-to`: 나가기의 끝 상태. 나가기 전환이 일어난 뒤 한 프레임 후에 추가되고(`v-leave-from`이 제거되는 것과 같은 때), transition/animation이 끝나면 제거된다.

`v-enter-active`와 `v-leave-active`로 들어가기/나가기 전환에 서로 다른 easing curve를 지정할 수 있다.

### 이름 있는 전환

전환은 `name` prop으로 이름을 붙일 수 있다.

```html
<Transition name="fade">
  ...
</Transition>
```

이름 있는 전환의 전환 클래스는 `v` 대신 그 이름이 접두어가 된다. 위 전환에 적용되는 클래스는 `v-enter-active`가 아니라 `fade-enter-active`다. fade 전환의 CSS는 `.fade-enter-active`, `.fade-leave-active`에 `transition: opacity 0.5s ease`, `.fade-enter-from`, `.fade-leave-to`에 `opacity: 0`을 주는 형태다.

### CSS Transitions

`<Transition>`은 기본 예에서 본 것처럼, 네이티브 CSS transitions와 함께 가장 흔히 쓰인다. `transition` CSS 속성은 애니메이션할 속성, 전환의 duration, easing curve를 포함해 전환의 여러 측면을 지정하는 축약이다.

더 고급 예는 여러 속성을 전환하며, 들어가기와 나가기에 서로 다른 duration과 easing curve를 쓴다. `slide-fade` 이름으로 들어가기는 `all 0.3s ease-out`, 나가기는 `all 0.8s cubic-bezier(1, 0.5, 0.8, 1)`을 쓰고, `enter-from`과 `leave-to`에서 `translateX(20px)`와 `opacity: 0`을 준다.

### CSS Animations

네이티브 CSS animations는 CSS transitions와 같은 방식으로 적용되며, 차이는 `*-enter-from`이 요소가 삽입된 직후가 아니라 `animationend` 이벤트에서 제거된다는 점이다.

대부분의 CSS 애니메이션은 `*-enter-active`와 `*-leave-active` 클래스 아래에 선언하면 된다. bounce 예는 들어가기에 `bounce-in 0.5s`, 나가기에 같은 애니메이션을 reverse로 쓴다. `@keyframes bounce-in`은 scale 0 → 1.25 → 1이다.

### 커스텀 전환 클래스

`<Transition>`에 다음 props를 넘겨 커스텀 전환 클래스를 지정할 수도 있다.

- `enter-from-class`
- `enter-active-class`
- `enter-to-class`
- `leave-from-class`
- `leave-active-class`
- `leave-to-class`

이 props는 관례적인 클래스 이름을 덮어쓴다. Vue의 전환 시스템을 Animate.css 같은 기존 CSS 애니메이션 라이브러리와 결합할 때 특히 유용하다. 페이지에 Animate.css가 포함되어 있다고 가정하면, `enter-active-class="animate__animated animate__tada"`, `leave-active-class="animate__animated animate__bounceOutRight"`처럼 쓴다.

### Transition과 Animation을 함께 쓰기

Vue는 전환이 끝난 때를 알기 위해 이벤트 리스너를 붙여야 한다. 적용된 CSS 규칙 종류에 따라 `transitionend` 또는 `animationend`일 수 있다. 둘 중 하나만 쓰면 Vue가 올바른 종류를 자동으로 감지할 수 있다.

그러나 어떤 경우에는 같은 요소에 둘 다 두고 싶을 수 있다. 예를 들어 Vue가 일으킨 CSS animation과 hover 시 CSS transition 효과다. 이런 경우 Vue가 신경 써야 할 종류를 `type` prop으로 명시해야 한다. 값은 `animation` 또는 `transition`이다.

```html
<Transition type="animation">...</Transition>
```

### 중첩 전환과 명시적 전환 기간

전환 클래스는 `<Transition>`의 직접 자식 요소에만 적용되지만, 중첩 CSS 선택자로 중첩 요소를 전환할 수 있다. 예를 들어 `.nested-enter-active .inner`에 전환을 준다.

들어가기 때 중첩 요소에 전환 delay를 더해 엇갈린 들어가기 애니메이션 순서를 만들 수도 있다. 예: `transition-delay: 0.25s`.

그러나 여기에는 작은 문제가 있다. 기본으로 `<Transition>` 컴포넌트는 루트 전환 요소의 **첫** `transitionend` 또는 `animationend` 이벤트를 들어 전환이 끝난 때를 자동으로 알아내려고 한다. 중첩 전환에서는 모든 안쪽 요소의 전환이 끝날 때까지 기다리는 것이 원하는 동작이다.

그런 경우 `<Transition>` 컴포넌트의 `duration` prop으로 명시적 전환 기간(밀리초)을 지정할 수 있다. 전체 기간은 안쪽 요소의 delay와 전환 기간을 더한 값과 맞아야 한다.

```html
<Transition :duration="550">...</Transition>
```

필요하면 객체로 들어가기와 나가기 기간을 따로 지정할 수도 있다.

```html
<Transition :duration="{ enter: 500, leave: 800 }">...</Transition>
```

### 성능 고려

위 애니메이션이 주로 `transform`과 `opacity` 같은 속성을 쓰는 것을 볼 수 있다. 이 속성들이 애니메이션하기에 효율적인 이유는 다음과 같다.

1. 애니메이션 중에 문서 레이아웃에 영향을 주지 않아, 매 애니메이션 프레임마다 비싼 CSS 레이아웃 계산을 일으키지 않는다.
2. 대부분의 현대 브라우저는 `transform`을 애니메이션할 때 GPU 하드웨어 가속을 쓸 수 있다.

이에 비해 `height`나 `margin` 같은 속성은 CSS 레이아웃을 일으키므로 애니메이션하기가 훨씬 비싸고, 주의해서 써야 한다.

## JavaScript 훅

`<Transition>` 컴포넌트의 이벤트를 들어 JavaScript로 전환 과정에 훅을 걸 수 있다. `@before-enter`, `@enter`, `@after-enter`, `@enter-cancelled`, `@before-leave`, `@leave`, `@after-leave`, `@leave-cancelled`.

- `onBeforeEnter(el)`: 요소가 DOM에 삽입되기 전에 호출된다. 요소의 “enter-from” 상태를 설정하는 데 쓴다.
- `onEnter(el, done)`: 요소가 삽입된 뒤 한 프레임 후에 호출된다. 들어가기 애니메이션을 시작하는 데 쓴다. 전환이 끝났음을 알리려면 `done` 콜백을 호출한다. CSS와 함께 쓰면 선택이다.
- `onAfterEnter(el)`: 들어가기 전환이 끝났을 때 호출된다.
- `onEnterCancelled(el)`: 들어가기 전환이 완료되기 전에 취소되었을 때 호출된다.
- `onBeforeLeave(el)`: leave 훅 전에 호출된다. 대부분 leave 훅만 쓰면 된다.
- `onLeave(el, done)`: 나가기 전환이 시작될 때 호출된다. 나가기 애니메이션을 시작하는 데 쓴다.
- `onAfterLeave(el)`: 나가기 전환이 끝나고 요소가 DOM에서 제거되었을 때 호출된다.
- `onLeaveCancelled(el)`: `v-show` 전환에서만 쓸 수 있다.

이 훅은 CSS transitions / animations와 함께 쓰거나 단독으로 쓸 수 있다.

JavaScript만으로 전환할 때는 보통 `:css="false"` prop을 더하는 것이 좋다. Vue에 CSS 전환 자동 감지를 건너뛰라고 명시한다. 성능이 조금 더 나을 뿐 아니라, CSS 규칙이 전환을 우연히 방해하는 것도 막는다.

`:css="false"`이면 전환이 끝나는 때를 제어할 책임도 전적으로 우리에게 있다. 이 경우 `@enter`와 `@leave` 훅에 `done` 콜백이 필요하다. 그렇지 않으면 훅이 동기적으로 호출되고 전환이 즉시 끝난다.

공식 데모는 GSAP 라이브러리로 애니메이션한다. Anime.js나 Motion One 같은 다른 애니메이션 라이브러리도 쓸 수 있다.

## 재사용 가능한 전환

전환은 Vue의 컴포넌트 시스템으로 재사용할 수 있다. 재사용 가능한 전환을 만들려면, `<Transition>` 컴포넌트를 감싸고 슬롯 내용을 아래로 넘기는 컴포넌트를 만들면 된다. 감싼 컴포넌트의 템플릿은 `<Transition>`과 `<slot></slot>`이다. 여기서는 `<style scoped>`를 피한다. 슬롯 내용에는 적용되지 않기 때문이다.

이제 `MyTransition`을 가져와 내장 버전처럼 쓸 수 있다.

## 나타날 때 전환

노드의 초기 렌더에도 전환을 적용하려면 `appear` prop을 더할 수 있다.

```html
<Transition appear>
  ...
</Transition>
```

## 요소 사이 전환

`v-if` / `v-show`로 요소를 토글하는 것 외에, `v-if` / `v-else` / `v-else-if`로 두 요소 사이를 전환할 수도 있다. 어느 순간이든 요소가 하나만 보이도록 하면 된다.

```html
<Transition>
  <button v-if="docState === 'saved'">Edit</button>
  <button v-else-if="docState === 'edited'">Save</button>
  <button v-else-if="docState === 'editing'">Cancel</button>
</Transition>
```

## 전환 모드

앞 예에서는 들어가기와 나가기 요소가 동시에 애니메이션되며, DOM에 두 요소가 함께 있을 때 레이아웃 문제를 피하려고 `position: absolute`로 만들어야 했다.

그러나 경우에 따라 이것이 선택지가 아니거나, 단순히 원하는 동작이 아닐 수 있다. 나가는 요소를 먼저 애니메이션해 빼고, 들어가기 요소는 나가기 애니메이션이 **끝난 뒤에만** 삽입하고 싶을 수 있다. 그런 애니메이션을 수동으로 조율하는 것은 매우 복잡하다. `<Transition>`에 `mode` prop을 넘기면 이 동작을 켤 수 있다.

```html
<Transition mode="out-in">
  ...
</Transition>
```

`<Transition>`은 `mode="in-out"`도 지원하지만, 훨씬 덜 쓰인다.

## 컴포넌트 사이 전환

`<Transition>`은 동적 컴포넌트 주변에 쓸 수도 있다.

```html
<Transition name="fade" mode="out-in">
  <component :is="activeComponent"></component>
</Transition>
```

## 동적 전환

`<Transition>`의 `name` 같은 props도 동적일 수 있다. 상태 변화에 따라 서로 다른 전환을 동적으로 적용할 수 있다.

```html
<Transition :name="transitionName">
  <!-- ... -->
</Transition>
```

Vue의 전환 클래스 관례로 CSS transitions / animations를 정의해 두었고 그 사이를 바꾸고 싶을 때 유용할 수 있다.

컴포넌트의 현재 상태에 따라 JavaScript 전환 훅에서 다른 동작을 적용할 수도 있다. 동적 전환을 만드는 궁극적인 방법은, 쓸 전환의 성격을 바꾸는 props를 받는 재사용 가능한 전환 컴포넌트다.

## Key 속성으로 전환

전환이 일어나려면 DOM 요소의 재렌더를 강제해야 할 때가 있다.

카운터 예에서 `<span :key="count">{{ count }}</span>`을 `<Transition>`으로 감싼다. `key` 속성을 빼면 텍스트 노드만 갱신되어 전환이 일어나지 않는다. `key` 속성이 있으면 `count`가 바뀔 때마다 Vue가 새 `span` 요소를 만들고, `Transition` 컴포넌트는 전환할 서로 다른 요소 두 개를 갖게 된다.

공식 Options API 예는 `beforeDestroy`로 interval을 정리한다. Vue 3 Options 생명주기 이름은 `beforeUnmount`다. 이 차이는 공식 페이지의 예 블록을 그대로 둔 흔적이다.

## 이 노트가 펼치지 않은 것

공식 페이지의 그림과 Playground 데모. CSS Transitions, CSS Animations, easing-function의 MDN 문서. Animate.css, GSAP, Anime.js, Motion One 라이브러리 문서. `<Transition>` API 레퍼런스 페이지 본문.
