# 계산된 속성

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/essentials/computed.html

템플릿 안의 식은 편리하지만 단순한 연산용이다. 템플릿에 논리를 너무 많이 넣으면 비대해지고 유지하기 어려워진다. 예를 들어 중첩 배열이 있는 객체가 있고, `author`에 책이 있는지에 따라 다른 메시지를 보여 주고 싶을 때, 템플릿에 삼항 식을 직접 넣으면 무엇을 계산하는지 한눈에 알기 어렵고, 같은 계산을 여러 번 반복하게 된다.

반응형 데이터가 들어가는 복잡한 논리에는 계산된 속성을 권한다.

## 기본 예

Options API에서는 `computed` 옵션에 getter를 둔다. `this`는 컴포넌트 인스턴스를 가리킨다.

```js
computed: {
  publishedBooksMessage() {
    return this.author.books.length > 0 ? 'Yes' : 'No'
  }
}
```

```html
<p>Has published books:</p>
<span>{{ publishedBooksMessage }}</span>
```

계산된 속성은 템플릿에서 일반 속성처럼 데이터 바인딩할 수 있다. Vue는 `publishedBooksMessage`가 `author.books`에 의존한다는 것을 알므로, `author.books`가 바뀌면 `publishedBooksMessage`에 의존하는 바인딩을 갱신한다.

Composition API에서는 `computed()`에 getter 함수를 넘긴다. 반환값은 계산된 ref다. 일반 ref처럼 `.value`로 결과에 접근한다. 계산된 ref도 템플릿에서 자동으로 풀리므로, 템플릿 식에서는 `.value` 없이 참조할 수 있다.

```js
const publishedBooksMessage = computed(() => {
  return author.books.length > 0 ? 'Yes' : 'No'
})
```

계산된 속성은 반응형 의존성을 자동으로 추적한다.

## 계산된 속성의 캐시와 메서드

같은 결과를 식에서 메서드를 호출해 얻을 수도 있다. 최종 결과는 같다. 차이는 계산된 속성이 반응형 의존성을 기준으로 캐시된다는 점이다. 계산된 속성은 반응형 의존성 중 일부가 바뀌었을 때만 다시 평가된다. `author.books`가 바뀌지 않는 한, `publishedBooksMessage`에 여러 번 접근해도 getter를 다시 실행하지 않고 이전에 계산한 결과를 바로 반환한다.

이 말은 `Date.now()`처럼 반응형 의존성이 아닌 값에 기대는 계산된 속성은 절대 갱신되지 않는다는 뜻이기도 하다.

```js
const now = computed(() => Date.now())
```

반면 메서드 호출은 다시 그리기가 일어날 때마다 항상 함수를 실행한다.

캐시가 필요한 이유는, 거대한 배열을 돌며 많은 계산을 하는 비싼 계산된 속성 `list`가 있고, 다른 계산된 속성이 다시 `list`에 의존할 수 있기 때문이다. 캐시가 없으면 `list`의 getter를 필요 이상으로 많이 실행하게 된다. 캐시를 원하지 않는 경우에는 메서드 호출을 쓴다.

## 쓰기 가능한 계산된 속성

계산된 속성은 기본적으로 getter만 있다. 계산된 속성에 새 값을 할당하려 하면 런타임 경고가 난다. 드물게 “쓰기 가능한” 계산된 속성이 필요하면 getter와 setter를 모두 제공한다.

```js
const fullName = computed({
  get() {
    return firstName.value + ' ' + lastName.value
  },
  set(newValue) {
    [firstName.value, lastName.value] = newValue.split(' ')
  }
})
```

`fullName.value = 'John Doe'`를 실행하면 setter가 호출되고 `firstName`과 `lastName`이 갱신된다. Options API에서는 `computed` 안에 `get`/`set` 객체를 두고 `this.fullName`에 할당한다.

## 이전 값 얻기

이 기능은 Vue 3.4 이상에서만 지원된다.

필요하면 getter의 인자로 계산된 속성이 이전에 반환한 값을 얻을 수 있다. Composition API에서는 getter의 첫 인자가 이전 값이다. Options API에서는 getter의 두 번째 인자가 이전 값이다. 예는 `count`가 3 이하일 때는 `count`를 반환하고, 4 이상이면 조건을 만족했던 마지막 값을 `count`가 다시 3 이하가 될 때까지 반환하는 `alwaysSmall`이다.

쓰기 가능한 계산된 속성에서도 getter가 이전 값을 받을 수 있다. Options API의 쓰기 가능한 getter는 첫 인자가 `_`, 둘째 인자가 `previous`다.

## 모범 사례

### getter는 부작용이 없어야 한다

계산된 getter 함수는 순수한 계산만 하고 부작용이 없어야 한다. 계산된 getter 안에서 다른 상태를 바꾸거나, 비동기 요청을 하거나, DOM을 바꾸지 말아야 한다. 계산된 속성은 다른 값을 바탕으로 값을 어떻게 유도할지 선언적으로 기술하는 것으로 생각한다. 유일한 책임은 그 값을 계산해 반환하는 것이다. 상태 변화에 반응해 부작용을 수행하는 방법은 감시자에서 다룬다.

### 계산된 값을 바꾸지 않는다

계산된 속성이 반환하는 값은 유도된 상태다. 임시 스냅샷으로 생각한다. 원본 상태가 바뀔 때마다 새 스냅샷이 만들어진다. 스냅샷을 바꾸는 것은 의미가 없으므로, 계산된 반환값은 읽기 전용으로 다루고 절대 바꾸지 않는다. 대신 의존하는 원본 상태를 갱신해 새 계산을 일으킨다.

## 이 노트가 펼치지 않은 것

Playground 실행 화면. `computed()` API 레퍼런스의 서명 전체.
