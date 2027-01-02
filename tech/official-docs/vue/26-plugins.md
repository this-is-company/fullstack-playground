# 플러그인

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/reusability/plugins.html

## 소개

플러그인은 보통 Vue에 앱 수준 기능을 더하는 자기완결 코드다. 플러그인을 설치하는 방법은 다음과 같다.

```js
import { createApp } from 'vue'

const app = createApp({})

app.use(myPlugin, {
  /* optional options */
})
```

플러그인은 `install()` 메서드를 노출하는 객체로 정의하거나, 설치 함수 자체로 동작하는 함수로 정의한다. 설치 함수는 앱 인스턴스와, `app.use()`에 넘긴 추가 옵션이 있으면 그 옵션을 받는다.

```js
const myPlugin = {
  install(app, options) {
    // configure the app
  }
}
```

플러그인의 범위가 엄격히 정해져 있지는 않지만, 플러그인이 유용한 흔한 경우는 다음과 같다.

1. `app.component()`와 `app.directive()`로 하나 이상의 전역 컴포넌트 또는 커스텀 지시어를 등록한다.
2. `app.provide()`를 호출해 앱 전체에서 자원을 주입할 수 있게 한다.
3. `app.config.globalProperties`에 붙여 전역 인스턴스 속성이나 메서드를 더한다.
4. 위 일을 조합해야 하는 라이브러리. 예: vue-router.

## 플러그인 작성

자기 Vue.js 플러그인을 만드는 방법을 더 잘 이해하기 위해, `i18n`(Internationalization의 줄임) 문자열을 표시하는 매우 단순한 버전의 플러그인을 만든다.

먼저 플러그인 객체를 준비한다. 논리를 담고 분리하기 위해, 아래처럼 별도 파일에서 만들어 내보내는 것을 권한다.

```js
export default {
  install: (app, options) => {
    // Plugin code goes here
  }
}
```

번역 함수를 만들고 싶다. 이 함수는 점으로 구분된 `key` 문자열을 받고, 사용자가 제공한 옵션에서 번역된 문자열을 찾는 데 쓴다. 템플릿에서의 의도된 사용은 `<h1>{{ $translate('greetings.hello') }}</h1>`이다.

이 함수는 모든 템플릿에서 전역으로 쓸 수 있어야 하므로, 플러그인에서 `app.config.globalProperties`에 붙여 그렇게 만든다.

```js
app.config.globalProperties.$translate = (key) => {
  return key.split('.').reduce((o, i) => {
    if (o) return o[i]
  }, options)
}
```

`$translate` 함수는 `greetings.hello` 같은 문자열을 받아, 사용자가 제공한 설정 안을 보고 번역된 값을 반환한다.

번역 키를 담은 객체는 설치할 때 `app.use()`의 추가 매개변수로 플러그인에 넘겨야 한다.

```js
app.use(i18nPlugin, {
  greetings: {
    hello: 'Bonjour!'
  }
})
```

이제 초기 식 `$translate('greetings.hello')`는 런타임에 `Bonjour!`로 바뀐다.

전역 속성은 적게 쓴다. 서로 다른 플러그인이 주입한 전역 속성을 앱 전체에서 너무 많이 쓰면 금방 혼란스러워진다.

### 플러그인과 Provide / Inject

플러그인은 `provide`를 써서 플러그인 사용자에게 함수나 속성에 접근하게 할 수도 있다. 예를 들어 번역 객체를 쓸 수 있도록, 애플리케이션이 `options` 매개변수에 접근하게 할 수 있다.

```js
install: (app, options) => {
  app.provide('i18n', options)
}
```

플러그인 사용자는 이제 `i18n` 키로 컴포넌트에서 플러그인 옵션을 주입할 수 있다. `<script setup>`에서는 `inject('i18n')`을 쓰고, Options API에서는 `inject: ['i18n']`을 쓴다.

### NPM용 번들

플러그인을 다른 사람이 쓰도록 빌드하고 게시하려면, Vite의 Library Mode 절을 본다.

## 이 노트가 펼치지 않은 것

vue-router의 실제 플러그인 구현. Internationalization 위키 문서. TypeScript의 Augmenting Global Properties 절. Vite Library Mode 가이드.
