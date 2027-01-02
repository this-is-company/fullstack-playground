# 클래스와 스타일 바인딩

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/essentials/class-and-style.html

데이터 바인딩에서 흔히 필요한 일은 요소의 클래스 목록과 인라인 스타일을 다루는 것이다. `class`와 `style`은 모두 속성이므로, 다른 속성과 마찬가지로 `v-bind`로 문자열 값을 동적으로 할당할 수 있다. 다만 문자열 연결로 그 값을 만들면 번거롭고 실수하기 쉽다. 그래서 Vue는 `v-bind`를 `class`와 `style`에 쓸 때 특별한 보강을 제공한다. 문자열 외에 식은 객체나 배열로도 평가될 수 있다.

## HTML 클래스 바인딩

### 객체에 바인딩

`:class`(`v-bind:class`의 축약)에 객체를 넘겨 클래스를 동적으로 켜고 끌 수 있다.

```html
<div :class="{ active: isActive }"></div>
```

위 문법은 `active` 클래스의 존재 여부가 데이터 속성 `isActive`의 참거짓으로 결정된다는 뜻이다.

객체에 필드를 더 두면 여러 클래스를 켜고 끌 수 있다. `:class` 지시어는 일반 `class` 속성과 함께 쓸 수도 있다.

```html
<div
  class="static"
  :class="{ active: isActive, 'text-danger': hasError }"
></div>
```

`isActive`가 참이고 `hasError`가 거짓이면 결과는 `class="static active"`다. `hasError`가 참이 되면 `"static active text-danger"`가 된다.

바인딩하는 객체는 인라인일 필요가 없다. 객체를 반환하는 계산된 속성에 바인딩할 수도 있다. 흔하고 강력한 패턴이다.

```js
const classObject = computed(() => ({
  active: isActive.value && !error.value,
  'text-danger': error.value && error.value.type === 'fatal'
}))
```

### 배열에 바인딩

`:class`를 배열에 바인딩해 클래스 목록을 적용할 수 있다.

```html
<div :class="[activeClass, errorClass]"></div>
```

결과는 `class="active text-danger"`다.

목록의 클래스를 조건부로 켜려면 삼항 식을 쓸 수 있다. 조건부 클래스가 여러 개면 장황해지므로, 배열 문법 안에 객체 문법을 쓸 수도 있다.

```html
<div :class="[isActive ? activeClass : '', errorClass]"></div>
<div :class="[{ [activeClass]: isActive }, errorClass]"></div>
```

### 컴포넌트와 함께

이 절은 컴포넌트 지식을 가정한다.

루트 요소가 하나인 컴포넌트에 `class` 속성을 쓰면, 그 클래스는 컴포넌트의 루트 요소에 더해지고 이미 있는 클래스와 합쳐진다.

```html
<!-- 자식 컴포넌트 템플릿 -->
<p class="foo bar">Hi!</p>

<!-- 컴포넌트를 쓸 때 -->
<MyComponent class="baz boo" />
```

그려진 HTML은 `<p class="foo bar baz boo">Hi!</p>`다. 클래스 바인딩도 같다.

컴포넌트에 루트 요소가 여러 개면, 어느 요소가 이 클래스를 받을지 정의해야 한다. `$attrs` 컴포넌트 속성으로 할 수 있다.

```html
<p :class="$attrs.class">Hi!</p>
<span>This is a child component</span>
```

컴포넌트 속성 상속은 Fallthrough Attributes 절에서 더 다룬다.

## 인라인 스타일 바인딩

### 객체에 바인딩

`:style`은 JavaScript 객체 값 바인딩을 지원한다. HTML 요소의 `style` 속성에 대응한다.

```html
<div :style="{ color: activeColor, fontSize: fontSize + 'px' }"></div>
```

camelCase 키를 권하지만, `:style`은 kebab-case CSS 속성 키도 지원한다.

템플릿을 더 깔끔하게 하려면 스타일 객체에 직접 바인딩하는 것이 좋은 경우가 많다. 객체를 반환하는 계산된 속성과 함께 쓰는 일도 흔하다.

`:style` 지시어는 일반 `style` 속성과 함께 쓸 수 있다. `:class`와 같다.

```html
<h1 style="color: red" :style="'font-size: 1em'">hello</h1>
```

결과는 `<h1 style="color: red; font-size: 1em;">hello</h1>`다.

### 배열에 바인딩

`:style`을 여러 스타일 객체의 배열에 바인딩할 수 있다. 이 객체들은 합쳐져 같은 요소에 적용된다.

```html
<div :style="[baseStyles, overridingStyles]"></div>
```

### 자동 접두사

`:style`에서 벤더 접두사가 필요한 CSS 속성을 쓰면, Vue가 적절한 접두사를 자동으로 붙인다. 실행 시점에 현재 브라우저가 어떤 스타일 속성을 지원하는지 확인한다. 브라우저가 특정 속성을 지원하지 않으면, 지원되는 것을 찾기 위해 여러 접두사 변형을 시험한다.

### 여러 값

스타일 속성에 여러 (접두사 붙은) 값의 배열을 줄 수 있다.

```html
<div :style="{ display: ['-webkit-box', '-ms-flexbox', 'flex'] }"></div>
```

브라우저가 지원하는 배열의 마지막 값만 그린다. 이 예에서는 접두사 없는 flexbox를 지원하는 브라우저에서 `display: flex`를 그린다.

## 이 노트가 펼치지 않은 것

Fallthrough Attributes 본문. `$attrs`와 다중 루트 컴포넌트의 세부는 해당 노트에서 다룬다.
