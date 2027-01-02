# 애플리케이션 만들기

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/essentials/application.html

## 애플리케이션 인스턴스

모든 Vue 애플리케이션은 `createApp` 함수로 새 애플리케이션 인스턴스를 만들면서 시작한다.

```js
import { createApp } from 'vue'

const app = createApp({
  /* root component options */
})
```

## 루트 컴포넌트

`createApp`에 넘기는 객체는 사실 컴포넌트다. 모든 앱에는 다른 컴포넌트를 자식으로 둘 수 있는 “루트 컴포넌트”가 필요하다.

단일 파일 컴포넌트를 쓰면 보통 루트 컴포넌트를 다른 파일에서 가져온다.

```js
import { createApp } from 'vue'
import App from './App.vue'

const app = createApp(App)
```

가이드의 많은 예는 컴포넌트 하나만 필요하지만, 실제 애플리케이션의 대부분은 중첩되고 재사용 가능한 컴포넌트 트리로 구성된다. 할 일 애플리케이션의 컴포넌트 트리는 예를 들어 다음과 같을 수 있다.

```
App (root component)
├─ TodoList
│  └─ TodoItem
│     ├─ TodoDeleteButton
│     └─ TodoEditButton
└─ TodoFooter
   ├─ TodoClearButton
   └─ TodoStatistics
```

여러 컴포넌트를 정의하고 조합하는 방법은 가이드의 뒤 절에서 다룬다. 그 전에는 한 컴포넌트 안에서 일어나는 일에 집중한다.

## 앱 마운트

애플리케이션 인스턴스는 `.mount()`를 호출하기 전까지 아무것도 그리지 않는다. 인자는 “컨테이너”이며, 실제 DOM 요소이거나 선택자 문자열일 수 있다.

```html
<div id="app"></div>
```

```js
app.mount('#app')
```

앱의 루트 컴포넌트 내용은 컨테이너 요소 안에 그려진다. 컨테이너 요소 자체는 앱의 일부로 보지 않는다.

`.mount()`는 앱 설정과 자산 등록이 모두 끝난 뒤에 호출해야 한다. 자산 등록 메서드와 달리, 반환값은 애플리케이션 인스턴스가 아니라 루트 컴포넌트 인스턴스다.

### DOM 안의 루트 컴포넌트 템플릿

루트 컴포넌트의 템플릿은 보통 컴포넌트 자체에 있지만, 마운트 컨테이너 안에 직접 적어 따로 제공할 수도 있다.

```html
<div id="app">
  <button @click="count++">{{ count }}</button>
</div>
```

```js
import { createApp } from 'vue'

const app = createApp({
  data() {
    return {
      count: 0
    }
  }
})

app.mount('#app')
```

루트 컴포넌트에 이미 `template` 옵션이 없으면, Vue는 컨테이너의 `innerHTML`을 템플릿으로 쓴다.

DOM 안의 템플릿은 빌드 단계 없이 Vue를 쓰는 애플리케이션에서 자주 쓰인다. 서버 사이드 프레임워크와 함께, 서버가 루트 템플릿을 동적으로 만드는 경우에도 쓸 수 있다.

## 앱 설정

애플리케이션 인스턴스는 `.config` 객체를 노출해 앱 수준 옵션을 설정하게 한다. 예를 들어 모든 자손 컴포넌트의 오류를 잡는 앱 수준 오류 핸들러를 둘 수 있다.

```js
app.config.errorHandler = (err) => {
  /* handle error */
}
```

애플리케이션 인스턴스는 앱 범위 자산을 등록하는 메서드도 제공한다. 예를 들어 컴포넌트를 등록한다.

```js
app.component('TodoDeleteButton', TodoDeleteButton)
```

이렇게 하면 `TodoDeleteButton`을 앱 어디에서나 쓸 수 있다. 컴포넌트와 다른 종류의 자산 등록은 가이드의 뒤 절에서 다룬다. 애플리케이션 인스턴스 API의 전체 목록은 API 레퍼런스에서 볼 수 있다.

앱 설정은 모두 앱을 마운트하기 전에 적용해야 한다.

## 여러 애플리케이션 인스턴스

같은 페이지에 애플리케이션 인스턴스를 하나만 둘 필요는 없다. `createApp` API는 같은 페이지에 여러 Vue 애플리케이션이 공존하게 하며, 각 앱은 설정과 전역 자산의 범위를 따로 가진다.

```js
const app1 = createApp({
  /* ... */
})
app1.mount('#container-1')

const app2 = createApp({
  /* ... */
})
app2.mount('#container-2')
```

서버가 그린 HTML을 Vue로 보강하고, 큰 페이지의 특정 부분만 Vue가 다루면 되면, 페이지 전체에 하나의 Vue 애플리케이션 인스턴스를 마운트하지 말라고 한다. 대신 작은 애플리케이션 인스턴스를 여러 개 만들어, 각각이 책임지는 요소에 마운트한다.

## 이 노트가 펼치지 않은 것

애플리케이션 인스턴스 API 레퍼런스의 전체 목록. 컴포넌트·지시어 등 자산 등록의 세부.
