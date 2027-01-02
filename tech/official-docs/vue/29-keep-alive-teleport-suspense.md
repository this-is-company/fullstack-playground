# KeepAlive, Teleport, Suspense

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/built-ins/keep-alive.html
- https://vuejs.org/guide/built-ins/teleport.html
- https://vuejs.org/guide/built-ins/suspense.html

Built-ins 장의 나머지 내장 컴포넌트 세 개를 한 노트에 정리한다.

## KeepAlive

`<KeepAlive>`는 여러 컴포넌트 사이를 동적으로 바꿀 때, 컴포넌트 인스턴스를 조건부로 캐시하게 해 주는 내장 컴포넌트다.

### 기본 사용

Component Basics 장에서 `<component>` 특수 요소로 동적 컴포넌트 문법을 소개했다.

```html
<component :is="activeComponent" />
```

기본으로, 활성 컴포넌트 인스턴스는 다른 컴포넌트로 바꿀 때 언마운트된다. 그래서 들고 있던 변경된 상태가 사라진다. 이 컴포넌트가 다시 표시되면, 초기 상태만 가진 새 인스턴스가 만들어진다.

공식 예에는 상태가 있는 컴포넌트 두 개가 있다. A는 카운터를, B는 `v-model`로 입력과 동기화된 메시지를 가진다. 하나를 갱신한 뒤 다른 것으로 바꿨다가 돌아오면, 이전에 바꾼 상태가 초기화되어 있다.

바꿀 때 새 컴포넌트 인스턴스를 만드는 것은 보통 유용한 동작이지만, 이 경우에는 두 컴포넌트 인스턴스가 비활성일 때도 보존되기를 원한다. 이 문제를 풀려면 동적 컴포넌트를 `<KeepAlive>` 내장 컴포넌트로 감싼다.

```html
<KeepAlive>
  <component :is="activeComponent" />
</KeepAlive>
```

이제 상태는 컴포넌트를 바꿔도 유지된다. in-DOM 템플릿에서 쓸 때는 `<keep-alive>`로 참조해야 한다.

### Include / Exclude

기본으로 `<KeepAlive>`는 안의 어떤 컴포넌트 인스턴스든 캐시한다. `include`와 `exclude` props로 이 동작을 맞출 수 있다. 두 props는 쉼표로 구분된 문자열, `RegExp`, 또는 두 타입을 담은 배열일 수 있다.

일치는 컴포넌트의 `name` 옵션에 대해 검사되므로, `KeepAlive`로 조건부 캐시되어야 하는 컴포넌트는 `name` 옵션을 명시적으로 선언해야 한다.

3.2.34부터 `<script setup>`을 쓰는 단일 파일 컴포넌트는 파일 이름을 바탕으로 `name` 옵션을 자동으로 추론하므로, 이름을 수동으로 선언할 필요가 없어진다.

### 최대 캐시 인스턴스

`max` prop으로 캐시할 수 있는 컴포넌트 인스턴스의 최대 개수를 제한할 수 있다. `max`가 지정되면 `<KeepAlive>`는 LRU 캐시처럼 동작한다. 캐시된 인스턴스 수가 지정한 최대 개수를 넘기려 하면, 가장 최근에 접근되지 않은 캐시 인스턴스를 파괴해 새 인스턴스를 위한 자리를 만든다.

```html
<KeepAlive :max="10">
  <component :is="activeComponent" />
</KeepAlive>
```

### 캐시된 인스턴스의 생명주기

컴포넌트 인스턴스가 DOM에서 제거되지만 `<KeepAlive>`가 캐시한 컴포넌트 트리의 일부이면, 언마운트되지 않고 **deactivated** 상태로 들어간다. 컴포넌트 인스턴스가 캐시된 트리의 일부로 DOM에 삽입되면 **activated**된다.

kept-alive 컴포넌트는 Composition API에서 `onActivated()`와 `onDeactivated()`로, Options API에서 `activated`와 `deactivated` 훅으로 이 두 상태의 생명주기 훅을 등록할 수 있다.

`onActivated` / `activated`는 마운트 때도 호출되고, `onDeactivated` / `deactivated`는 언마운트 때도 호출된다. 두 훅은 `<KeepAlive>`가 캐시한 루트 컴포넌트뿐 아니라, 캐시된 트리의 자손 컴포넌트에서도 동작한다.

## Teleport

`<Teleport>`는 컴포넌트 템플릿의 일부를, 그 컴포넌트의 DOM 계층 밖에 존재하는 DOM 노드로 “텔레포트”하게 해 주는 내장 컴포넌트다.

### 기본 사용

컴포넌트 템플릿의 일부는 논리적으로 그 컴포넌트에 속하지만, 시각적으로는 DOM의 다른 곳, 심지어 Vue 애플리케이션 밖에 표시되어야 할 때가 있다.

가장 흔한 예는 전체 화면 모달을 만들 때다. 이상적으로는 모달의 버튼과 모달 자체의 코드를 같은 단일 파일 컴포넌트 안에 쓰고 싶다. 둘 다 모달의 열림/닫힘 상태와 관련되기 때문이다. 그러나 그러면 모달이 버튼과 함께, 애플리케이션 DOM 계층 깊숙이 중첩되어 그려진다. CSS로 모달을 배치할 때 까다로운 문제가 생길 수 있다.

`<MyModal>`은 모달을 여는 `<button>`과, 모달 내용과 자기 닫기 버튼을 담은 `.modal` 클래스의 `<div>`를 포함한다. 초기 HTML 구조 안에서 이 컴포넌트를 쓰면 잠재적 문제가 여럿 있다.

- `position: fixed`는 조상 요소에 `transform`, `perspective`, `filter` 속성이 설정되지 않았을 때만 요소를 뷰포트에 상대적으로 배치한다. 예를 들어 조상 `<div class="outer">`를 CSS transform으로 애니메이션하려면 모달 레이아웃이 깨진다.
- 모달의 `z-index`는 담고 있는 요소에 제한된다. `<div class="outer">`와 겹치고 `z-index`가 더 높은 다른 요소가 있으면 모달을 가린다.

`<Teleport>`는 중첩 DOM 구조에서 빠져나오게 해 이 문제를 깔끔하게 우회하게 한다.

```html
<button @click="open = true">Open Modal</button>

<Teleport to="body">
  <div v-if="open" class="modal">
    <p>Hello from the modal!</p>
    <button @click="open = false">Close</button>
  </div>
</Teleport>
```

`<Teleport>`의 `to` 대상은 CSS 선택자 문자열 또는 실제 DOM 노드를 기대한다. 여기서는 Vue에게 “이 템플릿 조각을 `body` 태그로 텔레포트하라”고 말하는 셈이다.

`<Teleport>`와 `<Transition>`을 결합해 애니메이션 모달을 만들 수 있다. 공식 Examples의 modal을 본다.

텔레포트 `to` 대상은 `<Teleport>` 컴포넌트가 마운트될 때 이미 DOM에 있어야 한다. 이상적으로는 Vue 애플리케이션 전체 밖의 요소여야 한다. Vue가 그린 다른 요소를 대상으로 하면, 그 요소가 `<Teleport>`보다 먼저 마운트되는지 확인해야 한다. SSR을 쓰면 Handling Teleports in SSR을 본다.

### 컴포넌트와 함께 쓰기

`<Teleport>`는 그려진 DOM 구조만 바꾼다. 컴포넌트의 논리적 계층에는 영향을 주지 않는다. `<Teleport>`가 컴포넌트를 담으면, 그 컴포넌트는 `<Teleport>`를 담은 부모 컴포넌트의 논리적 자식으로 남는다. props 전달과 이벤트 보내기는 같은 방식으로 계속 동작한다.

이는 부모 컴포넌트의 injection이 기대대로 동작하고, 자식 컴포넌트가 Vue Devtools에서 실제 내용이 옮겨진 곳이 아니라 부모 컴포넌트 아래에 중첩된다는 뜻이기도 하다.

### Teleport 끄기

경우에 따라 `<Teleport>`를 조건부로 끄고 싶을 수 있다. 예를 들어 데스크톱에서는 오버레이로, 모바일에서는 인라인으로 컴포넌트를 그리고 싶을 수 있다. `<Teleport>`는 동적으로 토글할 수 있는 `disabled` prop을 지원한다.

```html
<Teleport :disabled="isMobile">
  ...
</Teleport>
```

### 같은 대상에 여러 Teleport

흔한 사용 사례는 재사용 가능한 `<Modal>` 컴포넌트로, 여러 인스턴스가 동시에 활성일 수 있다. 이런 시나리오에서는 여러 `<Teleport>` 컴포넌트가 같은 대상 요소에 내용을 마운트할 수 있다. 순서는 단순한 추가이며, 나중에 마운트된 것이 앞에 마운트된 것 뒤에 오지만, 모두 대상 요소 안이다.

### 지연 Teleport

Vue 3.5 이상에서는 `defer` prop으로, 애플리케이션의 다른 부분이 마운트될 때까지 Teleport의 대상 해석을 미룰 수 있다. 그러면 Teleport가 Vue가 그리는 컨테이너 요소를, 컴포넌트 트리의 더 뒤에서 대상으로 할 수 있다.

```html
<Teleport defer to="#late-div">...</Teleport>

<div id="late-div"></div>
```

대상 요소는 Teleport와 같은 마운트 / 갱신 tick에서 그려져야 한다. 예를 들어 `<div>`가 1초 뒤에야 마운트되면 Teleport는 여전히 오류를 보고한다. defer는 `mounted` 생명주기 훅과 비슷하게 동작한다.

## Suspense

`<Suspense>`는 실험적 기능이다. 안정 상태에 도달한다는 보장이 없으며, 도달하기 전에 API가 바뀔 수 있다.

`<Suspense>`는 컴포넌트 트리의 비동기 의존성을 조율하는 내장 컴포넌트다. 컴포넌트 트리 아래의 여러 중첩 비동기 의존성이 해결될 때까지 기다리는 동안 로딩 상태를 그릴 수 있다.

### 비동기 의존성

`<Suspense>`가 풀려는 문제와 비동기 의존성과의 상호작용을 설명하기 위해, 공식 문서는 `<Suspense>` 아래 `<Dashboard>`가 `<Profile>`/`<FriendStatus>`와 `<Content>`/`<ActivityFeed>`/`<Stats>`를 두는 계층을 든다. `<FriendStatus>`는 async `setup()`이 있는 컴포넌트이고, `<ActivityFeed>`와 `<Stats>`는 비동기 컴포넌트다.

컴포넌트 트리에는 어떤 비동기 자원이 먼저 해결되어야 렌더링이 되는 중첩 컴포넌트가 여럿 있다. `<Suspense>`가 없으면 각각이 자기 loading / error와 loaded 상태를 다뤄야 한다. 최악의 경우 페이지에 로딩 스피너가 세 개 보이고, 내용이 서로 다른 시각에 표시될 수 있다.

`<Suspense>` 컴포넌트는 이 중첩 비동기 의존성이 해결될 때까지 기다리는 동안, 최상위 loading / error 상태를 표시할 수 있게 한다.

`<Suspense>`가 기다릴 수 있는 비동기 의존성은 두 종류다.

1. async `setup()` 훅이 있는 컴포넌트. 최상위 `await` 식을 쓰는 `<script setup>` 컴포넌트가 포함된다.
2. 비동기 컴포넌트.

#### `async setup()`

Composition API 컴포넌트의 `setup()` 훅은 async일 수 있다. fetch와 JSON 파싱을 `await`한 뒤 `posts`를 반환한다.

`<script setup>`을 쓰면, 최상위 `await` 식이 있으면 컴포넌트가 자동으로 비동기 의존성이 된다.

#### 비동기 컴포넌트

비동기 컴포넌트는 기본으로 **“suspensible”**이다. 부모 체인에 `<Suspense>`가 있으면, 그 `<Suspense>`의 비동기 의존성으로 취급된다는 뜻이다. 이 경우 로딩 상태는 `<Suspense>`가 제어하고, 컴포넌트 자신의 loading, error, delay, timeout 옵션은 무시된다.

비동기 컴포넌트는 옵션에 `suspensible: false`를 지정해 `Suspense` 제어에서 빠지고, 항상 자기 로딩 상태를 제어하게 할 수 있다.

### 로딩 상태

`<Suspense>` 컴포넌트에는 `#default`와 `#fallback` 슬롯이 두 개 있다. 두 슬롯은 **하나**의 즉시 자식 노드만 허용한다. 가능하면 기본 슬롯의 노드가 보이고, 그렇지 않으면 fallback 슬롯의 노드가 대신 보인다.

```html
<Suspense>
  <Dashboard />

  <template #fallback>
    Loading...
  </template>
</Suspense>
```

초기 렌더에서 `<Suspense>`는 기본 슬롯 내용을 메모리에서 그린다. 과정에서 비동기 의존성이 만나지면 **pending** 상태가 된다. pending 동안 fallback 내용이 표시된다. 만난 모든 비동기 의존성이 해결되면 `<Suspense>`는 **resolved** 상태가 되고, 해결된 기본 슬롯 내용이 표시된다.

초기 렌더에서 비동기 의존성이 만나지지 않으면, `<Suspense>`는 바로 resolved 상태로 간다.

resolved 상태가 되면, `<Suspense>`는 `#default` 슬롯의 루트 노드가 교체될 때만 pending 상태로 되돌아간다. 트리 더 깊이 중첩된 새 비동기 의존성은 `<Suspense>`를 pending 상태로 **되돌리지 않는다**.

되돌아가면 fallback 내용이 즉시 표시되지 않는다. 대신 `<Suspense>`는 새 내용과 그 비동기 의존성이 해결될 때까지 이전 `#default` 내용을 표시한다. 이 동작은 `timeout` prop으로 설정할 수 있다. 새 기본 내용을 그리는 데 `timeout` 밀리초보다 오래 걸리면 `<Suspense>`가 fallback 내용으로 바뀐다. `timeout` 값이 `0`이면 기본 내용이 교체될 때 fallback 내용이 즉시 표시된다.

### 이벤트

`<Suspense>` 컴포넌트는 `pending`, `resolve`, `fallback` 이벤트 세 개를 보낸다. `pending` 이벤트는 pending 상태에 들어갈 때 일어난다. `resolve` 이벤트는 `default` 슬롯의 새 내용이 해결을 마쳤을 때 보내진다. `fallback` 이벤트는 `fallback` 슬롯의 내용이 보일 때 발생한다.

이 이벤트는 예를 들어, 새 컴포넌트가 로드되는 동안 옛 DOM 앞에 로딩 표시를 보여 주는 데 쓸 수 있다.

### 오류 처리

`<Suspense>`는 현재 컴포넌트 자체로는 오류 처리를 제공하지 않는다. 다만 `<Suspense>`의 부모 컴포넌트에서 `errorCaptured` 옵션 또는 `onErrorCaptured()` 훅으로 비동기 오류를 잡아 처리할 수 있다.

### 다른 컴포넌트와 결합

`<Suspense>`를 `<Transition>`과 `<KeepAlive>` 컴포넌트와 함께 쓰고 싶은 경우가 흔하다. 이 컴포넌트들의 중첩 순서는 모두 올바르게 동작하게 하는 데 중요하다.

또한 이 컴포넌트들은 Vue Router의 `<RouterView>` 컴포넌트와 함께 쓰이는 경우가 많다.

공식 예는 `<RouterView v-slot="{ Component }">` 안에 `<Transition mode="out-in">`, `<KeepAlive>`, `<Suspense>` 순으로 중첩한다. 더 단순한 조합에서는 필요 없는 컴포넌트를 빼면 된다.

Vue Router는 동적 import로 컴포넌트를 지연 로드하는 내장 지원이 있다. 이것은 비동기 컴포넌트와 구별되며, 현재는 `<Suspense>`를 일으키지 않는다. 그러나 자손으로 비동기 컴포넌트를 가질 수는 있고, 그것은 평소처럼 `<Suspense>`를 일으킬 수 있다.

### 중첩 Suspense

3.3 이상에서만 지원한다.

중첩되거나 레이아웃 기반 라우트에서 흔하듯 비동기 컴포넌트가 여러 개 있으면, `<Suspense>`는 기대한 대로 트리 아래의 모든 비동기 컴포넌트를 해결하는 경계를 만든다. 그러나 바깥 비동기 컴포넌트를 바꿀 때는 `<Suspense>`가 올바르게 기다리지만, 안쪽 비동기 컴포넌트를 바꾸면, 중첩된 안쪽은 해결될 때까지 빈 노드를 그린다. 이전 것이나 fallback 슬롯이 아니다.

이를 풀려면 중첩 컴포넌트의 패치를 다루는 중첩 suspense를 둘 수 있다. 안쪽은 `<Suspense suspensible>`이다.

`suspensible` prop을 설정하지 않으면, 안쪽 `<Suspense>`는 부모 `<Suspense>`에게 동기 컴포넌트처럼 취급된다. 자기 fallback 슬롯을 가지며, 두 Dynamic 컴포넌트가 동시에 바뀌면 자식 `<Suspense>`가 자기 의존성 트리를 로드하는 동안 빈 노드와 여러 패치 주기가 생길 수 있어 원하지 않을 수 있다. 설정하면 모든 비동기 의존성 처리(보낸 이벤트 포함)가 부모 `<Suspense>`에 넘어가고, 안쪽 `<Suspense>`는 의존성 해결과 패치를 위한 또 하나의 경계로만 쓰인다.

## 이 노트가 펼치지 않은 것

Playground와 Examples의 모달 데모. LRU 위키 문서. `<KeepAlive>`, `<Teleport>`, `<Suspense>` API 레퍼런스 페이지 본문. Vue Router의 지연 로드 가이드. SSR에서 Teleport를 다루는 절.
