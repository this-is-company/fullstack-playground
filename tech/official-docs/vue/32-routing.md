# 라우팅

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/scaling-up/routing.html

이 페이지는 Vue 가이드의 라우팅 개요다. Vue Router의 전체 문서는 별도 공식 사이트에 있다.

## 클라이언트 사이드 vs 서버 사이드 라우팅

서버 사이드 라우팅은 사용자가 방문하는 URL 경로를 바탕으로 서버가 응답을 보낸다는 뜻이다. 전통적인 서버 렌더 웹 앱에서 링크를 클릭하면, 브라우저는 서버에서 HTML 응답을 받고 새 HTML로 페이지 전체를 다시 로드한다.

반면 Single-Page Application(SPA)에서는 클라이언트 사이드 JavaScript가 내비게이션을 가로채고, 새 데이터를 동적으로 가져오고, 전체 페이지를 다시 로드하지 않고 현재 페이지를 갱신할 수 있다. 이는 보통 더 빠른 사용자 경험을 준다. 특히 사용자가 긴 시간에 걸쳐 많은 상호작용을 하도록 기대되는, 실제 “애플리케이션”에 더 가까운 사용 사례에서 그렇다.

그런 SPA에서 “라우팅”은 클라이언트의 브라우저에서 이뤄진다. 클라이언트 사이드 라우터는 History API나 `hashchange` 이벤트 같은 브라우저 API로 애플리케이션의 그려진 뷰를 관리하는 일을 맡는다.

## 공식 라우터

Vue는 SPA를 만드는 데 잘 맞는다. 대부분의 SPA에서는 공식 지원되는 Vue Router 라이브러리를 쓰라고 권한다. 자세한 내용은 Vue Router 문서를 본다.

## 처음부터 단순한 라우팅

아주 단순한 라우팅만 필요하고 완전한 기능의 라우터 라이브러리를 쓰고 싶지 않으면, 동적 컴포넌트로 하고 브라우저 `hashchange` 이벤트를 듣거나 History API를 써서 현재 컴포넌트 상태를 갱신할 수 있다.

뼈대만 있는 Composition API 예는 다음과 같다. `routes` 맵에 `'/'`와 `'/about'`을 두고, `currentPath`를 `window.location.hash`로 두고, `hashchange`에서 갱신한다. `currentView`는 해시에서 `#`를 뺀 경로로 컴포넌트를 고르고, 없으면 `NotFound`를 쓴다.

```js
const routes = {
  '/': Home,
  '/about': About
}

const currentPath = ref(window.location.hash)

window.addEventListener('hashchange', () => {
  currentPath.value = window.location.hash
})

const currentView = computed(() => {
  return routes[currentPath.value.slice(1) || '/'] || NotFound
})
```

템플릿에는 `#/`와 `#/about` 링크, 깨진 링크 `#/non-existent-path`, `<component :is="currentView" />`가 있다.

Options API 예는 `data()`에 `currentPath`를 두고, 같은 `routes` 맵과 `computed`로 `currentView`를 만들며, `mounted()`에서 `hashchange`를 듣는다.

## 이 노트가 펼치지 않은 것

Vue Router 문서 전체. History API, hashchange, SPA 용어의 MDN 문서. Playground 실행 화면.
