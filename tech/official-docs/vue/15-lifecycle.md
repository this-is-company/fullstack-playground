# 생명주기 훅

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/essentials/lifecycle.html
- https://vuejs.org/api/composition-api-lifecycle.html
- https://vuejs.org/api/options-lifecycle.html

각 Vue 컴포넌트 인스턴스는 만들어질 때 일련의 초기화 단계를 거친다. 예를 들어 데이터 관찰을 설정하고, 템플릿을 컴파일하고, 인스턴스를 DOM에 마운트하고, 데이터가 바뀔 때 DOM을 갱신해야 한다. 그 과정에서 생명주기 훅이라는 함수도 실행되어, 사용자가 특정 단계에 자기 코드를 넣을 기회를 준다.

## 생명주기 훅 등록

예를 들어 `onMounted` / `mounted` 훅은 컴포넌트가 초기 렌더를 마치고 DOM 노드를 만든 뒤에 코드를 실행하는 데 쓸 수 있다.

```vue
<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  console.log(`the component is now mounted.`)
})
</script>
```

```js
export default {
  mounted() {
    console.log(`the component is now mounted.`)
  }
}
```

인스턴스 생명주기의 서로 다른 단계에서 호출되는 다른 훅도 있다. 가장 흔히 쓰는 것은 Composition API의 `onMounted`, `onUpdated`, `onUnmounted`, Options API의 `mounted`, `updated`, `unmounted`다.

모든 생명주기 훅은 `this` 컨텍스트가 자신을 호출한 현재 활성 인스턴스를 가리키는 상태로 호출된다. Options API에서 생명주기 훅을 선언할 때 화살표 함수를 쓰지 말아야 한다. 그렇게 하면 `this`로 컴포넌트 인스턴스에 접근할 수 없기 때문이다.

`onMounted`를 호출하면, Vue는 등록된 콜백 함수를 현재 활성 컴포넌트 인스턴스와 자동으로 연결한다. 이를 위해 이 훅들은 컴포넌트 setup 중에 **동기적으로** 등록되어야 한다. 예를 들어 다음은 동작하지 않는다.

```js
setTimeout(() => {
  onMounted(() => {
    // 동작하지 않는다
  })
}, 100)
```

호출이 `setup()` 또는 `<script setup>` 안에 글자 그대로 있어야 한다는 뜻은 아니다. 호출 스택이 동기적이고 `setup()`에서 시작하기만 하면, `onMounted()`를 외부 함수에서 호출할 수 있다.

## 생명주기 그림

공식 페이지는 생성부터 파괴까지, 템플릿 컴파일과 마운트 같은 내부 과정과 주요 생명주기 훅을 보여 주는 그림을 둔다. 지금 당장 전부를 이해할 필요는 없고, 더 배우고 만들다 보면 유용한 참고가 된다고 한다.

모든 생명주기 훅과 각각의 사용 사례는 Lifecycle Hooks API 레퍼런스를 보라고 한다. 가이드 페이지 자체는 훅 이름과 등록 규칙만 본문으로 적고, 단계별 설명은 API 레퍼런스로 넘긴다. 이 노트는 가이드가 적은 범위까지 펼친다.

여기까지가 Vue의 Essentials다. 더 배울 것이 남아 있지만, 먼저 쉬면서 Vue를 직접 가지고 놀거나 Examples를 보라고 한다. 방금 익힌 지식에 익숙해지면, 가이드를 이어 컴포넌트를 더 깊이 배우라고 한다.

## 이 노트가 펼치지 않은 것

생명주기 그림의 이미지. Composition API와 Options API 생명주기 훅 API 레퍼런스의 개별 서명과 사용 사례. Examples 페이지.
