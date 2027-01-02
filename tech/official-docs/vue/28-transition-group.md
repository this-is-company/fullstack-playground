# TransitionGroup

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/built-ins/transition-group.html

`<TransitionGroup>`은 목록으로 그려지는 요소나 컴포넌트의 삽입, 제거, 순서 변경을 애니메이션하기 위해 설계된 내장 컴포넌트다.

## `<Transition>`과의 차이

`<TransitionGroup>`은 `<Transition>`과 같은 props, CSS 전환 클래스, JavaScript 훅 리스너를 지원하며, 차이는 다음과 같다.

- `tag` prop을 받아, 목록을 감싸 그릴 요소를 지정한다. 기본으로는 `<Transition>`과 같이 감싸는 요소를 그리지 않는다.
- 더 이상 서로 배타적인 요소를 번갈아 보여 주지 않으므로, 전환 모드는 쓸 수 없다.
- 안쪽 요소는 고유한 `key` 속성이 **항상 필요하다**.
- CSS 전환 클래스는 그룹 / 컨테이너 자체가 **아니라** 목록의 개별 요소에 적용된다.

in-DOM 템플릿에서 쓸 때는 `<transition-group>`으로 참조해야 한다.

## 들어가기 / 나가기 전환

`<TransitionGroup>`으로 `v-for` 목록에 들어가기/나가기 전환을 적용하는 예는 다음과 같다.

```html
<TransitionGroup name="list" tag="ul">
  <li v-for="item in items" :key="item">
    {{ item }}
  </li>
</TransitionGroup>
```

```css
.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
```

## 이동 전환

위 데모에는 분명한 결함이 있다. 항목이 삽입되거나 제거되면, 주변 항목이 부드럽게 이동하지 않고 즉시 “점프”해 자리에 앉는다. 추가 CSS 규칙 몇 개로 고칠 수 있다.

```css
.list-move, /* 이동하는 요소에 전환 적용 */
.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

/* 이동 애니메이션이 올바르게 계산되도록
   나가는 항목을 레이아웃 흐름에서 뺀다. */
.list-leave-active {
  position: absolute;
}
```

이제 훨씬 나아 보이며, 목록 전체가 섞일 때도 부드럽게 애니메이션된다.

### 커스텀 TransitionGroup 클래스

`<Transition>`의 커스텀 전환 클래스와 같이, `<TransitionGroup>`에 `moveClass` prop을 넘겨 이동하는 요소의 커스텀 전환 클래스를 지정할 수도 있다.

## 목록 전환을 엇갈리게 하기

data 속성으로 JavaScript 전환과 통신하면, 목록의 전환을 엇갈리게 할 수도 있다. 먼저 항목의 인덱스를 DOM 요소의 data 속성으로 그린다. `:data-index="index"`. `:css="false"`로 CSS 자동 감지를 끄고 `@before-enter`, `@enter`, `@leave`를 건다.

그다음 JavaScript 훅에서 data 속성을 바탕으로 delay를 두고 요소를 애니메이션한다. 공식 예는 GSAP 라이브러리로 `opacity`, `height`, `delay: el.dataset.index * 0.15`를 주고, 완료 시 `done`을 호출한다.

## 이 노트가 펼치지 않은 것

Playground와 Examples의 목록 전환 데모. GSAP 라이브러리 문서. `<TransitionGroup>` API 레퍼런스 페이지 본문.
