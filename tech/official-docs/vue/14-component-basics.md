# 컴포넌트 기초

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/essentials/component-basics.html

컴포넌트는 UI를 독립적이고 재사용 가능한 조각으로 나누고, 각 조각을 따로 생각하게 한다. 앱은 중첩된 컴포넌트 트리로 구성되는 것이 흔하다. 네이티브 HTML 요소를 중첩하는 것과 매우 비슷하지만, Vue는 각 컴포넌트에 사용자 지정 내용과 논리를 캡슐화하는 자체 컴포넌트 모델을 구현한다. Vue는 네이티브 Web Components와도 잘 맞는다. Vue 컴포넌트와 네이티브 Web Components의 관계는 해당 가이드를 본다.

## 컴포넌트 정의

빌드 단계를 쓸 때는 보통 `.vue` 확장자의 전용 파일, 즉 단일 파일 컴포넌트(SFC)로 각 Vue 컴포넌트를 정의한다.

```vue
<script setup>
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <button @click="count++">You clicked me {{ count }} times.</button>
</template>
```

빌드 단계를 쓰지 않으면, Vue 컴포넌트는 Vue 전용 옵션을 담은 일반 JavaScript 객체로 정의할 수 있다.

```js
export default {
  data() {
    return {
      count: 0
    }
  },
  template: `
    <button @click="count++">
      You clicked me {{ count }} times.
    </button>`
}
```

여기서 템플릿은 JavaScript 문자열로 들어가 있으며, Vue가 그때그때 컴파일한다. 요소(보통 네이티브 요소)를 가리키는 ID 선택자를 쓸 수도 있다. Vue는 그 내용을 템플릿 소스로 쓴다.

위 예는 컴포넌트 하나를 정의하고 `.js` 파일의 기본 내보내기로 내보내지만, 이름 있는 내보내기로 같은 파일에서 여러 컴포넌트를 내보낼 수 있다.

## 컴포넌트 사용

이 가이드의 나머지는 SFC 문법을 쓴다. 빌드 단계를 쓰든 안 쓰든 컴포넌트 개념은 같다. Examples 절은 두 시나리오의 컴포넌트 사용을 보여 준다.

자식 컴포넌트를 쓰려면 부모 컴포넌트에서 가져와야 한다. 카운터 컴포넌트를 `ButtonCounter.vue`에 두었다면, 그 컴포넌트는 파일의 기본 내보내기로 노출된다.

Options API와 `<script setup>`이 아닌 경우에는, 가져온 컴포넌트를 템플릿에 노출하려면 `components` 옵션으로 등록해야 한다. 그러면 등록한 키를 태그로 쓸 수 있다.

```vue
<script>
import ButtonCounter from './ButtonCounter.vue'

export default {
  components: {
    ButtonCounter
  }
}
</script>

<template>
  <h1>Here is a child component!</h1>
  <ButtonCounter />
</template>
```

`<script setup>`에서는 가져온 컴포넌트가 템플릿에서 자동으로 쓸 수 있게 된다.

컴포넌트를 전역 등록해, 가져오지 않고도 해당 앱의 모든 컴포넌트에서 쓰게 할 수도 있다. 전역 등록과 지역 등록의 장단점은 컴포넌트 등록 절에서 다룬다.

컴포넌트는 원하는 만큼 재사용할 수 있다. 버튼을 클릭하면 각 버튼이 자기만의 별도 `count`를 유지한다. 컴포넌트를 쓸 때마다 새 인스턴스가 만들어지기 때문이다.

SFC에서는 자식 컴포넌트에 `PascalCase` 태그 이름을 써서 네이티브 HTML 요소와 구별하는 것을 권한다. 네이티브 HTML 태그 이름은 대소문자를 구분하지 않지만, Vue SFC는 컴파일되는 형식이므로 대소문자를 구분하는 태그 이름을 쓸 수 있다. `/>`로 태그를 닫을 수도 있다.

템플릿을 DOM에 직접 작성하면, 예를 들어 네이티브 요소의 내용으로 두면, 템플릿은 브라우저의 네이티브 HTML 파싱 동작의 대상이 된다. 이 경우 컴포넌트에 `kebab-case`와 명시적 닫는 태그를 써야 한다.

```html
<button-counter></button-counter>
```

## props 전달

블로그를 만든다면 블로그 글을 나타내는 컴포넌트가 필요할 것이다. 모든 블로그 글이 같은 시각 레이아웃을 공유하되 내용은 다르게 하고 싶다. 표시할 특정 글의 제목과 내용 같은 데이터를 넘길 수 없으면 그런 컴포넌트는 쓸모가 없다. 여기서 props가 나온다.

props는 컴포넌트에 등록할 수 있는 사용자 지정 속성이다. 블로그 글 컴포넌트에 제목을 넘기려면, 이 컴포넌트가 받는 props 목록에 선언해야 한다. Options API는 `props` 옵션, `<script setup>`은 `defineProps` 매크로를 쓴다.

```vue
<script setup>
defineProps(['title'])
</script>

<template>
  <h4>{{ title }}</h4>
</template>
```

prop 속성에 값이 전달되면, 그 값은 컴포넌트 인스턴스의 속성이 된다. 그 속성 값은 다른 컴포넌트 속성과 마찬가지로 템플릿과 컴포넌트의 `this` 컨텍스트에서 접근할 수 있다.

`defineProps`는 `<script setup>` 안에서만 쓸 수 있는 컴파일 시점 매크로이며, 명시적으로 가져올 필요가 없다. 선언한 props는 템플릿에 자동으로 노출된다. `defineProps`는 컴포넌트에 전달된 모든 props를 담은 객체도 반환하므로, 필요하면 JavaScript에서 접근할 수 있다.

`<script setup>`을 쓰지 않으면 `props` 옵션으로 props를 선언해야 하며, props 객체는 `setup()`의 첫 인자로 전달된다.

컴포넌트는 원하는 만큼 props를 가질 수 있고, 기본적으로 어떤 prop에도 어떤 값이든 전달할 수 있다.

prop이 등록되면, 다음과 같이 사용자 지정 속성으로 데이터를 넘길 수 있다.

```html
<BlogPost title="My journey with Vue" />
```

실제 앱에서는 부모 컴포넌트에 글 배열이 있는 경우가 많다. 각 글마다 컴포넌트를 그리려면 `v-for`를 쓴다.

```html
<BlogPost
  v-for="post in posts"
  :key="post.id"
  :title="post.title"
/>
```

동적 prop 값을 넘기려면 `v-bind` 문법(`:title="post.title"`)을 쓴다. 미리 그릴 정확한 내용을 모를 때 특히 유용하다.

props에 대해 지금 알아야 할 것은 여기까지다. 이 페이지를 마친 뒤에는 Props 전체 가이드를 읽으라고 문서가 권한다.

## 이벤트 듣기

`<BlogPost>` 컴포넌트를 발전시키다 보면, 부모에게 다시 알려야 하는 기능이 생길 수 있다. 예를 들어 페이지의 나머지는 기본 크기로 두고, 블로그 글의 글자만 키우는 접근성 기능을 넣을 수 있다.

부모에서는 `postFontSize` 데이터 속성 또는 ref를 더해 이 기능을 지원할 수 있다. 템플릿에서는 모든 블로그 글의 글자 크기를 제어하는 데 쓸 수 있다.

```html
<div :style="{ fontSize: postFontSize + 'em' }">
  <BlogPost
    v-for="post in posts"
    :key="post.id"
    :title="post.title"
  />
</div>
```

`<BlogPost>` 템플릿에 버튼을 더한다. 버튼을 클릭하면 모든 글의 글자를 키워야 한다고 부모에게 알려야 한다. 이를 위해 컴포넌트는 커스텀 이벤트 시스템을 제공한다. 부모는 네이티브 DOM 이벤트와 마찬가지로, `v-on` 또는 `@`로 자식 컴포넌트 인스턴스의 어떤 이벤트든 들을 수 있다.

```html
<BlogPost
  ...
  @enlarge-text="postFontSize += 0.1"
/>
```

자식 컴포넌트는 내장 `$emit` 메서드를 호출하고 이벤트 이름을 넘겨, 자기 자신에게 이벤트를 발생시킬 수 있다.

```html
<button @click="$emit('enlarge-text')">Enlarge text</button>
```

`@enlarge-text="postFontSize += 0.1"` 리스너 덕분에 부모는 이벤트를 받고 `postFontSize` 값을 갱신한다.

발생시키는 이벤트는 `emits` 옵션 또는 `defineEmits` 매크로로 선택적으로 선언할 수 있다.

```js
defineEmits(['enlarge-text'])
```

이것은 컴포넌트가 발생시키는 모든 이벤트를 문서화하고, 선택적으로 검증한다. 또한 Vue가 그것들을 자식 컴포넌트 루트 요소의 네이티브 리스너로 암시적으로 적용하지 않게 한다.

`defineProps`와 비슷하게, `defineEmits`는 `<script setup>`에서만 쓸 수 있고 가져올 필요가 없다. `$emit` 메서드와 동등한 `emit` 함수를 반환한다. `$emit`에 직접 접근할 수 없는 컴포넌트의 `<script setup>` 절에서 이벤트를 발생시키는 데 쓸 수 있다.

`<script setup>`을 쓰지 않으면 `emits` 옵션으로 발생 이벤트를 선언할 수 있다. `emit` 함수는 `setup()`의 둘째 인자로 전달되는 setup 컨텍스트의 속성으로 접근할 수 있다.

## 슬롯으로 내용 배포

HTML 요소와 마찬가지로, 컴포넌트에 내용을 넘길 수 있으면 유용한 경우가 많다.

```html
<AlertBox>
  Something bad happened.
</AlertBox>
```

Vue의 커스텀 `<slot>` 요소로 이를 이룰 수 있다.

```html
<div class="alert-box">
  <strong>This is an Error for Demo Purposes</strong>
  <slot />
</div>
```

`<slot>`을 내용이 들어갈 자리 표시자로 쓰면 된다. 슬롯이 있으면 `<AlertBox>`는 바깥 `<button>`(과 그 꾸밈)을 그리는 일을 맡고, 안쪽 내용은 부모 컴포넌트가 제공한다.

## 동적 컴포넌트

탭 인터페이스처럼 컴포넌트 사이를 동적으로 전환하는 것이 유용할 때가 있다. Vue의 `<component>` 요소와 특수 `is` 속성으로 가능하다.

```html
<component :is="currentTab"></component>
```

`:is`에 넘기는 값은 다음 중 하나일 수 있다.

- 등록된 컴포넌트의 이름 문자열
- 가져온 실제 컴포넌트 객체

`is` 속성으로 일반 HTML 요소를 만들 수도 있다.

`<component>`로 여러 컴포넌트 사이를 전환하면, 전환되어 떠난 컴포넌트는 언마운트된다. 비활성 컴포넌트를 “살아 있게” 유지하려면 내장 `<KeepAlive>` 컴포넌트를 쓸 수 있다.

## DOM 안의 템플릿 파싱 주의점

Vue 템플릿을 DOM에 직접 작성하면, Vue는 DOM에서 템플릿 문자열을 가져와야 한다. 브라우저의 네이티브 HTML 파싱 동작 때문에 몇 가지 주의점이 생긴다.

아래에서 다루는 제한은 템플릿을 DOM에 직접 작성할 때만 적용된다. 다음 소스의 문자열 템플릿에는 적용되지 않는다.

- 단일 파일 컴포넌트
- 인라인 템플릿 문자열(예: `template: '...'`)
- `<script type="text/x-template">`

### 대소문자 구분 없음

HTML 태그와 속성 이름은 대소문자를 구분하지 않으므로, 브라우저는 대문자를 소문자로 해석한다. DOM 안의 템플릿을 쓸 때는 PascalCase 컴포넌트 이름과 camelCase prop 이름 또는 `v-on` 이벤트 이름을 kebab-case(하이픈으로 이은) 대응물로 써야 한다.

```js
const BlogPost = {
  props: ['postTitle'],
  emits: ['updatePost'],
  template: `
    <h3>{{ postTitle }}</h3>
  `
}
```

```html
<blog-post post-title="hello!" @update-post="onUpdatePost"></blog-post>
```

### 자기 닫힘 태그

이전 코드 예에서는 컴포넌트에 자기 닫힘 태그를 썼다.

```html
<MyComponent />
```

Vue의 템플릿 파서는 태그 종류와 관계없이 `/>`를 태그 끝의 표시로 존중하기 때문이다.

DOM 안의 템플릿에서는 항상 명시적 닫는 태그를 포함해야 한다.

```html
<my-component></my-component>
```

HTML 명세는 닫는 태그를 생략할 수 있는 특정 요소 몇 개만 허용하며, 가장 흔한 것은 `<input>`과 `<img>`다. 그 밖의 요소에서 닫는 태그를 생략하면, 네이티브 HTML 파서는 여는 태그를 끝내지 않았다고 본다.

### 요소 배치 제한

`<ul>`, `<ol>`, `<table>`, `<select>` 같은 일부 HTML 요소는 안에 올 수 있는 요소에 제한이 있고, `<li>`, `<tr>`, `<option>` 같은 일부 요소는 특정 다른 요소 안에만 올 수 있다.

이런 제한이 있는 요소와 함께 컴포넌트를 쓰면 문제가 생긴다.

```html
<table>
  <blog-post-row></blog-post-row>
</table>
```

커스텀 컴포넌트 `<blog-post-row>`는 유효하지 않은 내용으로 밖으로 올려져, 최종 렌더 출력에 오류를 일으킨다. 특수 `is` 속성으로 우회할 수 있다.

```html
<table>
  <tr is="vue:blog-post-row"></tr>
</table>
```

네이티브 HTML 요소에 쓸 때, `is`의 값은 Vue 컴포넌트로 해석되려면 `vue:` 접두사가 있어야 한다. 네이티브 customized built-in 요소와 혼동을 피하기 위해 필요하다.

## 이 노트가 펼치지 않은 것

컴포넌트 트리 그림. Playground 실행 화면. Examples 페이지. Props, 커스텀 이벤트, 슬롯, 컴포넌트 등록, KeepAlive, Web Components의 전체 가이드.
