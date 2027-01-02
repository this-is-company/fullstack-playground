# 감시자

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/essentials/watchers.html

계산된 속성은 유도된 값을 선언적으로 계산하게 한다. 그러나 상태 변화에 반응해 “부작용”을 수행해야 하는 경우가 있다. 예를 들어 DOM을 바꾸거나, 비동기 연산 결과를 바탕으로 다른 상태를 바꾸는 일이다.

## 기본 예

Options API에서는 반응형 속성이 바뀔 때마다 함수를 일으키는 `watch` 옵션을 쓸 수 있다.

```js
export default {
  data() {
    return {
      question: '',
      answer: 'Questions usually contain a question mark. ;-)',
      loading: false
    }
  },
  watch: {
    question(newQuestion, oldQuestion) {
      if (newQuestion.includes('?')) {
        this.getAnswer()
      }
    }
  },
  methods: {
    async getAnswer() {
      this.loading = true
      this.answer = 'Thinking...'
      try {
        const res = await fetch('https://yesno.wtf/api')
        this.answer = (await res.json()).answer
      } catch (error) {
        this.answer = 'Error! Could not reach the API. ' + error
      } finally {
        this.loading = false
      }
    }
  }
}
```

`watch` 옵션은 키로 점 구분 경로도 지원한다. 단순한 경로만 가능하며, 식은 지원하지 않는다.

```js
watch: {
  'some.nested.key'(newValue) {
    // ...
  }
}
```

Composition API에서는 반응형 상태 조각이 바뀔 때마다 콜백을 일으키는 `watch` 함수를 쓸 수 있다. `watch`는 ref에 직접 동작한다.

```js
watch(question, async (newQuestion, oldQuestion) => {
  if (newQuestion.includes('?')) {
    // ...
  }
})
```

### 감시 소스 타입

`watch`의 첫 인자는 여러 종류의 반응형 “소스”일 수 있다. ref(계산된 ref 포함), 반응형 객체, getter 함수, 여러 소스의 배열이다.

```js
watch(x, (newX) => {
  console.log(`x is ${newX}`)
})

watch(
  () => x.value + y.value,
  (sum) => {
    console.log(`sum of x + y is: ${sum}`)
  }
)

watch([x, () => y.value], ([newX, newY]) => {
  console.log(`x is ${newX} and y is ${newY}`)
})
```

반응형 객체의 속성을 다음과 같이 감시할 수는 없다. `watch()`에 숫자를 넘기게 되기 때문이다.

```js
watch(obj.count, (count) => {
  console.log(`Count is: ${count}`)
})
```

대신 getter를 쓴다.

```js
watch(
  () => obj.count,
  (count) => {
    console.log(`Count is: ${count}`)
  }
)
```

## 깊은 감시자

`watch`는 기본적으로 얕다. 콜백은 감시 중인 속성에 새 값이 할당될 때만 일어나며, 중첩 속성 변경에는 일어나지 않는다. 모든 중첩 변경에서 콜백이 일어나게 하려면 깊은 감시자를 써야 한다.

```js
watch: {
  someObject: {
    handler(newValue, oldValue) {
      // 객체 자체가 교체되지 않는 한, 중첩 변경에서는
      // newValue와 oldValue가 같다
    },
    deep: true
  }
}
```

반응형 객체에 `watch()`를 직접 호출하면 암시적으로 깊은 감시자가 만들어진다. 콜백은 모든 중첩 변경에서 일어난다. 이때 `newValue`와 `oldValue`는 같은 객체를 가리키므로 같다.

이와 구별해야 하는 것은 반응형 객체를 반환하는 getter다. 이 경우 콜백은 getter가 다른 객체를 반환할 때만 일어난다. `deep` 옵션을 명시하면 두 번째 경우도 깊은 감시자로 강제할 수 있다.

Vue 3.5 이상에서 `deep` 옵션은 최대 순회 깊이를 나타내는 숫자일 수도 있다. Vue가 객체의 중첩 속성을 몇 단계까지 순회할지다.

깊은 감시는 감시 중인 객체의 모든 중첩 속성을 순회해야 하므로, 큰 자료구조에 쓰면 비쌀 수 있다. 필요할 때만 쓰고 성능 영향을 조심하라고 문서가 경고한다.

## 즉시 실행 감시자

`watch`는 기본적으로 게으르다. 감시 소스가 바뀌기 전까지 콜백이 호출되지 않는다. 같은 콜백 논리를 즉시 실행하고 싶을 때가 있다. 예를 들어 초기 데이터를 가져온 뒤, 관련 상태가 바뀔 때마다 다시 가져오고 싶을 수 있다.

`handler` 함수와 `immediate: true` 옵션이 있는 객체로 선언하면, 감시자 콜백을 즉시 실행하게 강제할 수 있다. Options API에서 핸들러의 첫 실행은 `created` 훅 직전에 일어난다. Vue는 이미 `data`, `computed`, `methods` 옵션을 처리했으므로, 첫 호출에서 그 속성들을 쓸 수 있다.

```js
watch(
  source,
  (newValue, oldValue) => {
    // 즉시 실행된 뒤, source가 바뀔 때마다 다시 실행
  },
  { immediate: true }
)
```

## 한 번만 실행하는 감시자

이 기능은 Vue 3.4 이상에서만 지원된다.

감시자 콜백은 감시 소스가 바뀔 때마다 실행된다. 소스가 바뀔 때 콜백을 한 번만 일으키려면 `once: true` 옵션을 쓴다.

## `watchEffect()`

감시자 콜백이 소스와 정확히 같은 반응형 상태를 쓰는 일은 흔하다. 예를 들어 `todoId` ref가 바뀔 때마다 원격 리소스를 불러오는 감시자는 `todoId`를 소스로 한 번, 콜백 안에서 다시 한 번 쓴다.

`watchEffect()`로 단순화할 수 있다. `watchEffect()`는 콜백의 반응형 의존성을 자동으로 추적한다.

```js
watchEffect(async () => {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/todos/${todoId.value}`
  )
  data.value = await response.json()
})
```

여기서 콜백은 즉시 실행되며, `immediate: true`를 지정할 필요가 없다. 실행 중에 `todoId.value`를 의존성으로 자동 추적한다. 계산된 속성과 비슷하다. `todoId.value`가 바뀔 때마다 콜백이 다시 실행된다. `watchEffect()`를 쓰면 `todoId`를 소스 값으로 명시할 필요가 없다.

의존성이 하나뿐인 예에서는 `watchEffect()`의 이점이 비교적 작다. 의존성이 여러 개인 감시자에서는 의존성 목록을 수동으로 유지하는 부담을 없앤다. 중첩 자료구조의 여러 속성을 감시해야 하면, `watchEffect()`가 깊은 감시자보다 효율적일 수 있다. 모든 속성을 재귀적으로 추적하지 않고, 콜백에서 쓰인 속성만 추적하기 때문이다.

`watchEffect`는 동기 실행 중에만 의존성을 추적한다. 비동기 콜백과 함께 쓸 때는 첫 `await` 틱 이전에 접근한 속성만 추적된다.

### `watch`와 `watchEffect`

둘 다 부작용을 반응적으로 수행하게 한다. 주된 차이는 반응형 의존성을 추적하는 방식이다.

- `watch`는 명시적으로 감시한 소스만 추적한다. 콜백 안에서 접근한 것은 추적하지 않는다. 또한 콜백은 소스가 실제로 바뀌었을 때만 일어난다. `watch`는 의존성 추적과 부작용을 분리해, 콜백이 언제 일어나야 하는지 더 정확히 제어하게 한다.
- `watchEffect`는 의존성 추적과 부작용을 한 단계로 합친다. 동기 실행 중에 접근한 모든 반응형 속성을 자동으로 추적한다. 더 편리하고 보통 코드가 짧아지지만, 반응형 의존성이 덜 명시적이다.

## 부작용 정리

감시자에서 비동기 요청 같은 부작용을 수행할 수 있다. 요청이 끝나기 전에 `id`가 바뀌면, 이전 요청이 끝났을 때 이미 낡은 ID 값으로 콜백이 실행된다. `id`가 새 값으로 바뀔 때 낡은 요청을 취소할 수 있으면 이상적이다.

`onWatcherCleanup()` API로, 감시자가 무효화되어 다시 실행되기 직전에 호출될 정리 함수를 등록할 수 있다.

```js
import { watch, onWatcherCleanup } from 'vue'

watch(id, (newId) => {
  const controller = new AbortController()

  fetch(`/api/${newId}`, { signal: controller.signal }).then(() => {
    // 콜백 논리
  })

  onWatcherCleanup(() => {
    controller.abort()
  })
})
```

`onWatcherCleanup`은 Vue 3.5 이상에서만 지원되며, `watchEffect` 효과 함수 또는 `watch` 콜백 함수의 동기 실행 중에 호출해야 한다. 비동기 함수의 `await` 문 뒤에서 호출할 수 없다.

대안으로, 감시자 콜백의 셋째 인자, `watchEffect` 효과 함수의 첫 인자로 `onCleanup` 함수가 전달된다. 함수 인자로 전달된 `onCleanup`은 감시자 인스턴스에 묶여 있으므로, `onWatcherCleanup`의 동기 제약의 대상이 아니다.

## 콜백 플러시 시점

반응형 상태를 바꾸면 Vue 컴포넌트 갱신과, 사용자가 만든 감시자 콜백이 함께 일어날 수 있다.

컴포넌트 갱신과 비슷하게, 사용자가 만든 감시자 콜백은 중복 호출을 피하기 위해 묶인다. 감시 중인 배열에 항목 천 개를 동기적으로 넣었다고 감시자가 천 번 일어나기를 원하지는 않을 것이다.

기본적으로 감시자 콜백은 부모 컴포넌트 갱신(있다면) 뒤에, 소유 컴포넌트의 DOM 갱신 전에 호출된다. 감시자 콜백 안에서 소유 컴포넌트 자신의 DOM에 접근하려 하면, DOM은 갱신 전 상태다.

### post 감시자

Vue가 DOM을 갱신한 뒤 감시자 콜백에서 소유 컴포넌트의 DOM에 접근하려면 `flush: 'post'` 옵션을 지정해야 한다.

```js
watch(source, callback, {
  flush: 'post'
})

watchEffect(callback, {
  flush: 'post'
})
```

post-flush `watchEffect()`에는 편의 별칭 `watchPostEffect()`가 있다.

### 동기 감시자

Vue가 관리하는 어떤 갱신보다 먼저, 동기적으로 일어나는 감시자를 만들 수도 있다.

```js
watch(source, callback, {
  flush: 'sync'
})
```

동기 `watchEffect()`에는 편의 별칭 `watchSyncEffect()`가 있다.

동기 감시자는 묶이지 않으며, 반응형 변경이 감지될 때마다 일어난다. 단순한 불리언 값을 감시하는 데는 괜찮지만, 배열처럼 동기적으로 여러 번 바뀔 수 있는 데이터 소스에는 쓰지 말라고 문서가 경고한다.

## `this.$watch()`

Options API에서는 `$watch()` 인스턴스 메서드로 감시자를 명령적으로 만들 수도 있다.

```js
export default {
  created() {
    this.$watch('question', (newQuestion) => {
      // ...
    })
  }
}
```

조건부로 감시자를 설정해야 하거나, 사용자 상호작용에 반응해서만 무언가를 감시할 때 유용하다. 감시자를 일찍 멈출 수도 있다.

## 감시자 멈추기

`watch` 옵션이나 `$watch()` 인스턴스 메서드로 선언한 감시자는 소유 컴포넌트가 언마운트될 때 자동으로 멈춘다. 대부분의 경우 감시자를 직접 멈출 걱정은 없다.

드물게 소유 컴포넌트가 언마운트되기 전에 감시자를 멈춰야 하면, `$watch()` API가 그 함수를 반환한다.

```js
const unwatch = this.$watch('foo', callback)
unwatch()
```

`setup()` 또는 `<script setup>` 안에서 동기적으로 선언한 감시자는 소유 컴포넌트 인스턴스에 묶이며, 소유 컴포넌트가 언마운트될 때 자동으로 멈춘다. 핵심은 감시자가 동기적으로 만들어져야 한다는 점이다. 비동기 콜백에서 감시자를 만들면 소유 컴포넌트에 묶이지 않으며, 메모리 누수를 피하려면 수동으로 멈춰야 한다.

```js
// 자동으로 멈춘다
watchEffect(() => {})

// 멈추지 않는다
setTimeout(() => {
  watchEffect(() => {})
}, 100)
```

감시자를 수동으로 멈추려면 반환된 핸들 함수를 쓴다. `watch`와 `watchEffect` 모두에 동작한다.

비동기로 감시자를 만들어야 하는 경우는 매우 드물며, 가능하면 동기 생성을 권한다. 비동기 데이터를 기다려야 하면, 감시 논리를 조건부로 만들 수 있다.

```js
const data = ref(null)

watchEffect(() => {
  if (data.value) {
    // 데이터가 로드되었을 때 무언가를 한다
  }
})
```

## 이 노트가 펼치지 않은 것

Playground 실행 화면. `watch`, `watchEffect` API 레퍼런스의 서명 전체.
