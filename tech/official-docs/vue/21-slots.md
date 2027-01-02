# 슬롯

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/components/slots.html

이 페이지는 Components Basics를 이미 읽었다고 가정한다.

## 슬롯 내용과 출구

컴포넌트는 어떤 타입의 JavaScript 값이든 될 수 있는 props를 받을 수 있다. 템플릿 내용은 어떠한가. 경우에 따라 템플릿 조각을 자식 컴포넌트에 넘기고, 자식 컴포넌트가 자기 템플릿 안에서 그 조각을 그리게 하고 싶을 수 있다.

예를 들어 다음과 같이 쓰는 `<FancyButton>` 컴포넌트가 있을 수 있다.

```html
<FancyButton>
  Click me! <!-- 슬롯 내용 -->
</FancyButton>
```

`<FancyButton>`의 템플릿은 다음과 같다.

```html
<button class="fancy-btn">
  <slot></slot> <!-- 슬롯 출구 -->
</button>
```

`<slot>` 요소는 부모가 제공한 **슬롯 내용**이 그려져야 할 위치를 나타내는 **슬롯 출구**다. 최종 렌더 DOM은 다음과 같다.

```html
<button class="fancy-btn">Click me!</button>
```

슬롯이 있으면 `<FancyButton>`은 바깥 `<button>`(과 그 꾸밈)을 그리는 일을 맡고, 안쪽 내용은 부모 컴포넌트가 제공한다.

슬롯을 이해하는 다른 방법은 JavaScript 함수와 비교하는 것이다. 부모가 슬롯 내용을 넘기고, `<FancyButton>`은 자기 템플릿 안에서 슬롯 내용을 그린다.

슬롯 내용은 텍스트에만 한정되지 않는다. 유효한 템플릿 내용이면 무엇이든 될 수 있다. 여러 요소나 다른 컴포넌트도 넘길 수 있다.

슬롯을 쓰면 `<FancyButton>`은 더 유연하고 재사용 가능해진다. 안쪽 내용은 달라도 같은 꾸밈으로 여러 곳에서 쓸 수 있다.

Vue 컴포넌트의 슬롯 메커니즘은 네이티브 Web Component `<slot>` 요소에서 영감을 받았지만, 뒤에서 볼 추가 기능이 있다.

## 렌더 범위

슬롯 내용은 부모에서 정의되므로, 부모 컴포넌트의 데이터 범위에 접근할 수 있다.

```html
<span>{{ message }}</span>
<FancyButton>{{ message }}</FancyButton>
```

여기서 두 `{{ message }}` 보간은 같은 내용을 그린다.

슬롯 내용은 자식 컴포넌트의 데이터에 접근하지 **못한다**. Vue 템플릿의 식은 정의된 범위에만 접근할 수 있으며, JavaScript의 렉시컬 범위와 일치한다. 즉, 부모 템플릿의 식은 부모 범위에만, 자식 템플릿의 식은 자식 범위에만 접근한다.

슬롯 내용은 부모의 렌더 범위의 일부이므로, 자식 컴포넌트에 선언한 `<style scoped>` 블록은 적용되지 **않는다**. 슬롯된 내용을 스타일하려면 부모 컴포넌트에서 하거나, 자식의 scoped 스타일시트에서 `:deep()` 수정자를 쓴다. 자세한 내용은 Scoped CSS를 본다.

## 대체 내용

슬롯에 내용이 제공되지 않을 때만 그려질 대체(기본) 내용을 지정하는 것이 유용한 경우가 있다. 예를 들어 `<SubmitButton>` 컴포넌트에서, 부모가 슬롯 내용을 주지 않으면 `<button>` 안에 “Submit” 텍스트가 그려지기를 원할 수 있다. “Submit”을 대체 내용으로 만들려면 `<slot>` 태그 사이에 둔다.

```html
<button type="submit">
  <slot>
    Submit
  </slot>
</button>
```

부모가 슬롯에 내용을 주지 않고 `<SubmitButton />`을 쓰면 대체 내용 “Submit”이 그려진다. `<SubmitButton>Save</SubmitButton>`처럼 내용을 주면 제공한 내용이 대신 그려진다.

## 이름 있는 슬롯

한 컴포넌트에 슬롯 출구가 여러 개 있으면 유용할 때가 있다. 예를 들어 `<BaseLayout>` 컴포넌트에서 header, main, footer에 각각 내용을 두고 싶을 수 있다.

이런 경우 `<slot>` 요소에는 특수 속성 `name`이 있어, 서로 다른 슬롯에 고유 ID를 부여해 내용이 어디에 그려질지 정할 수 있다.

```html
<div class="container">
  <header>
    <slot name="header"></slot>
  </header>
  <main>
    <slot></slot>
  </main>
  <footer>
    <slot name="footer"></slot>
  </footer>
</div>
```

`name`이 없는 `<slot>` 출구는 암시적으로 이름 `"default"`를 가진다.

`<BaseLayout>`을 쓰는 부모 컴포넌트에서는, 서로 다른 슬롯 출구를 대상으로 여러 슬롯 내용 조각을 넘길 방법이 필요하다. 여기서 **이름 있는 슬롯**이 나온다.

이름 있는 슬롯을 넘기려면 `v-slot` 지시어가 있는 `<template>` 요소를 쓰고, `v-slot`의 인자로 슬롯 이름을 넘긴다.

```html
<BaseLayout>
  <template v-slot:header>
    <!-- header 슬롯의 내용 -->
  </template>
</BaseLayout>
```

`v-slot`에는 전용 축약형 `#`이 있어, `<template v-slot:header>`는 `<template #header>`로 줄일 수 있다. “이 템플릿 조각을 자식 컴포넌트의 'header' 슬롯에 그려라”로 생각하면 된다.

컴포넌트가 기본 슬롯과 이름 있는 슬롯을 모두 받으면, 최상위 `<template>`이 아닌 노드는 모두 기본 슬롯의 내용으로 암시적으로 취급된다.

이름 있는 슬롯도 JavaScript 함수 비유로 이해할 수 있다. 서로 다른 이름의 슬롯 조각을 넘기고, `<BaseLayout>`이 서로 다른 위치에 그린다.

## 조건부 슬롯

슬롯에 내용이 전달되었는지에 따라 무언가를 그리고 싶을 때가 있다. `$slots` 속성과 `v-if`를 함께 쓰면 된다.

아래 예는 `header`, `footer`, 기본 슬롯의 세 조건부 슬롯이 있는 Card 컴포넌트를 정의한다. header / footer / default의 내용이 있으면, 추가 스타일을 위해 감싸고 싶다.

```html
<div class="card">
  <div v-if="$slots.header" class="card-header">
    <slot name="header" />
  </div>
  <div v-if="$slots.default" class="card-content">
    <slot />
  </div>
  <div v-if="$slots.footer" class="card-footer">
    <slot name="footer" />
  </div>
</div>
```

## 동적 슬롯 이름

동적 지시어 인자는 `v-slot`에도 동작해, 동적 슬롯 이름을 정의할 수 있다.

```html
<template v-slot:[dynamicSlotName]>
  ...
</template>

<template #[dynamicSlotName]>
  ...
</template>
```

식은 동적 지시어 인자의 문법 제약의 대상이다.

## 범위 있는 슬롯

렌더 범위에서 다룬 것처럼, 슬롯 내용은 자식 컴포넌트의 상태에 접근하지 못한다. 그러나 슬롯 내용이 부모 범위와 자식 범위의 데이터를 모두 쓸 수 있으면 유용한 경우가 있다. 그러려면 자식이 슬롯을 그릴 때 슬롯에 데이터를 넘길 방법이 필요하다.

실제로 그렇게 할 수 있다. 컴포넌트에 props를 넘기듯, 슬롯 출구에 속성을 넘길 수 있다. 부모 템플릿은 `v-slot`으로 슬롯 props를 받고, 자식 템플릿은 그릴 때 슬롯 출구에 props를 넘긴다.

```html
<!-- 부모 템플릿 -->
<ChildComponent v-slot="receivedProps">
  {{ receivedProps.text }} {{ receivedProps.count }}
</ChildComponent>
```

```html
<!-- 자식 템플릿 -->
<slot
  text="hello"
  :count="1"
/>
```

슬롯 props를 받는 방식은 단일 기본 슬롯을 쓸 때와 이름 있는 슬롯을 쓸 때가 조금 다르다. 위 예는 `ChildComponent` 태그에 `v-slot`을 직접 써서, 단일 기본 슬롯으로 props를 받는다.

자식이 슬롯에 넘긴 props는 해당 `v-slot` 지시어의 값으로 쓸 수 있고, 슬롯 안의 식에서 접근할 수 있다.

범위 있는 슬롯은 자식 컴포넌트에 넘기는 함수로 생각할 수 있다. 자식 컴포넌트는 그 함수를 호출하며 props를 인자로 넘긴다. 이것은 범위 있는 슬롯이 컴파일되는 방식, 그리고 수동 렌더 함수에서 범위 있는 슬롯을 쓰는 방식과 매우 가깝다.

`v-slot="receivedProps"`가 슬롯 함수 서명과 맞는 것을 볼 수 있다. 함수 인자와 마찬가지로, `v-slot`에서 구조 분해를 쓸 수 있다.

```html
<ChildComponent v-slot="{ text, count }">
  {{ text }} {{ count }}
</ChildComponent>
```

### 이름 있는 범위 있는 슬롯

이름 있는 범위 있는 슬롯도 비슷하게 동작한다. 슬롯 props는 `v-slot` 지시어의 값으로 접근할 수 있다. `v-slot:name="receivedProps"`. 축약형을 쓰면 다음과 같다.

```html
<MyComponent>
  <template #header="headerProps">
    {{ headerProps }}
  </template>
  <template #default="defaultProps">
    {{ defaultProps }}
  </template>
  <template #footer="footerProps">
    {{ footerProps }}
  </template>
</MyComponent>
```

이름 있는 슬롯에 props를 넘긴다.

```html
<slot name="header" message="hello" />
```

슬롯의 `name`은 예약되어 있어 props에 포함되지 않는다. 결과 `headerProps`는 `{ message: 'hello' }`다.

이름 있는 슬롯과 기본 범위 있는 슬롯을 섞으면, 기본 슬롯에 명시적 `<template>` 태그를 써야 한다. 컴포넌트에 `v-slot` 지시어를 직접 두면 컴파일 오류가 난다. 기본 슬롯 props의 범위에 대한 모호함을 피하기 위해서다.

### Fancy List 예

범위 있는 슬롯의 좋은 사용 사례로, 항목 목록을 그리는 `<FancyList>` 컴포넌트를 생각할 수 있다. 원격 데이터를 불러오는 논리, 그 데이터로 목록을 보여 주는 일, 페이지네이션이나 무한 스크롤 같은 고급 기능을 캡슐화할 수 있다. 다만 각 항목이 어떻게 보이는지는 유연하게 두고, 각 항목의 스타일은 소비하는 부모 컴포넌트에 맡기고 싶다.

```html
<FancyList :api-url="url" :per-page="10">
  <template #item="{ body, username, likes }">
    <div class="item">
      <p>{{ body }}</p>
      <p>by {{ username }} | {{ likes }} likes</p>
    </div>
  </template>
</FancyList>
```

`<FancyList>` 안에서는 같은 `<slot>`을 서로 다른 항목 데이터로 여러 번 그릴 수 있다. 객체를 슬롯 props로 넘기려면 `v-bind`를 쓴다.

```html
<ul>
  <li v-for="item in items">
    <slot name="item" v-bind="item" />
  </li>
</ul>
```

### 렌더리스 컴포넌트

위에서 다룬 `<FancyList>` 사용 사례는 재사용 가능한 논리(데이터 가져오기, 페이지네이션 등)와 시각 출력을 모두 캡슐화하면서, 시각 출력의 일부를 범위 있는 슬롯으로 소비 컴포넌트에 맡긴다.

이 개념을 조금 더 밀면, 논리만 캡슐화하고 스스로는 아무것도 그리지 않는 컴포넌트를 생각할 수 있다. 시각 출력은 범위 있는 슬롯으로 소비 컴포넌트에 완전히 맡긴다. 이런 종류의 컴포넌트를 **렌더리스 컴포넌트**라고 한다.

예로, 현재 마우스 위치를 추적하는 논리를 캡슐화한 렌더리스 컴포넌트가 있을 수 있다.

```html
<MouseTracker v-slot="{ x, y }">
  Mouse is at: {{ x }}, {{ y }}
</MouseTracker>
```

흥미로운 패턴이지만, 렌더리스 컴포넌트로 이룰 수 있는 일의 대부분은 Composition API로 더 효율적으로 이룰 수 있으며, 추가 컴포넌트 중첩의 오버헤드가 없다. 뒤에서 같은 마우스 추적 기능을 Composable로 구현하는 방법을 본다.

그래도 범위 있는 슬롯은 `<FancyList>` 예처럼 논리 **와** 시각 출력을 함께 구성해야 하는 경우에는 여전히 유용하다.

## 이 노트가 펼치지 않은 것

슬롯 그림. Playground 실행 화면. Scoped CSS API 세부. `$slots` API 레퍼런스.
