# 이벤트 처리

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/essentials/event-handling.html

## 이벤트 듣기

`v-on` 지시어, 보통 `@` 기호로 줄여 쓰는 것으로 DOM 이벤트를 듣고, 이벤트가 발생하면 JavaScript를 실행할 수 있다. 사용법은 `v-on:click="handler"` 또는 단축형 `@click="handler"`다.

핸들러 값은 다음 중 하나일 수 있다.

1. 인라인 핸들러: 이벤트가 발생하면 실행할 인라인 JavaScript. 네이티브 `onclick` 속성과 비슷하다.
2. 메서드 핸들러: 컴포넌트에 정의된 메서드를 가리키는 속성 이름 또는 경로.

## 인라인 핸들러

인라인 핸들러는 단순한 경우에 주로 쓴다.

```html
<button @click="count++">Add 1</button>
<p>Count is: {{ count }}</p>
```

## 메서드 핸들러

많은 이벤트 핸들러의 논리는 더 복잡해서 인라인 핸들러로는 어렵다. 그래서 `v-on`은 호출하고 싶은 컴포넌트 메서드의 이름이나 경로도 받을 수 있다.

```html
<button @click="greet">Greet</button>
```

메서드 핸들러는 자신을 일으킨 네이티브 DOM Event 객체를 자동으로 받는다. `event.target`으로 이벤트를 보낸 요소에 접근할 수 있다. Options API에서는 메서드 안의 `this`가 현재 활성 인스턴스를 가리킨다.

### 메서드와 인라인의 판별

템플릿 컴파일러는 `v-on` 값 문자열이 유효한 JavaScript 식별자이거나 속성 접근 경로인지 확인해 메서드 핸들러를 판별한다. `foo`, `foo.bar`, `foo['bar']`는 메서드 핸들러로, `foo()`와 `count++`는 인라인 핸들러로 취급된다.

## 인라인 핸들러에서 메서드 호출

메서드 이름에 직접 묶는 대신, 인라인 핸들러에서 메서드를 호출할 수도 있다. 이렇게 하면 네이티브 이벤트 대신 메서드에 사용자 지정 인자를 넘길 수 있다.

```html
<button @click="say('hello')">Say hello</button>
<button @click="say('bye')">Say bye</button>
```

## 인라인 핸들러에서 이벤트 인자 접근

인라인 핸들러에서 원래 DOM 이벤트에 접근해야 할 때가 있다. 특수 변수 `$event`로 메서드에 넘기거나, 인라인 화살표 함수를 쓸 수 있다.

```html
<button @click="warn('Form cannot be submitted yet.', $event)">
  Submit
</button>

<button @click="(event) => warn('Form cannot be submitted yet.', event)">
  Submit
</button>
```

## 이벤트 수정자

이벤트 핸들러 안에서 `event.preventDefault()`나 `event.stopPropagation()`을 호출하는 일은 매우 흔하다. 메서드 안에서 쉽게 할 수 있지만, 메서드가 DOM 이벤트 세부를 다루지 않고 데이터 논리에만 집중하는 편이 낫다.

이 문제를 위해 Vue는 `v-on`에 이벤트 수정자를 제공한다. 수정자는 점으로 표시하는 지시어 접미사다.

- `.stop`
- `.prevent`
- `.self`
- `.capture`
- `.once`
- `.passive`

```html
<a @click.stop="doThis"></a>

<form @submit.prevent="onSubmit"></form>

<a @click.stop.prevent="doThat"></a>

<form @submit.prevent></form>

<div @click.self="doThat">...</div>
```

수정자를 쓸 때 순서가 중요하다. 관련 코드가 같은 순서로 생성되기 때문이다. `@click.prevent.self`는 요소 자신과 자식의 클릭 기본 동작을 막고, `@click.self.prevent`는 요소 자신의 클릭 기본 동작만 막는다.

`.capture`, `.once`, `.passive` 수정자는 네이티브 `addEventListener` 메서드의 옵션을 반영한다.

```html
<div @click.capture="doThis">...</div>

<a @click.once="doThis"></a>

<div @scroll.passive="onScroll">...</div>
```

`.passive` 수정자는 모바일 기기에서 성능을 높이기 위해 터치 이벤트 리스너와 함께 주로 쓴다.

`.passive`와 `.prevent`를 함께 쓰지 말아야 한다. `.passive`는 이미 이벤트의 기본 동작을 막을 생각이 없음을 브라우저에 알리며, 함께 쓰면 브라우저 경고가 날 가능성이 크다.

## 키 수정자

키보드 이벤트를 들을 때 특정 키를 확인해야 하는 경우가 많다. Vue는 키 이벤트를 들을 때 `v-on` 또는 `@`에 키 수정자를 붙일 수 있게 한다.

```html
<input @keyup.enter="submit" />
```

`KeyboardEvent.key`가 노출하는 유효한 키 이름은 kebab-case로 바꿔 수정자로 바로 쓸 수 있다.

```html
<input @keyup.page-down="onPageDown" />
```

위 예에서 핸들러는 `$event.key`가 `'PageDown'`과 같을 때만 호출된다.

### 키 별칭

Vue는 가장 흔히 쓰는 키에 별칭을 제공한다.

- `.enter`
- `.tab`
- `.delete` (“Delete”와 “Backspace” 키를 모두 잡는다)
- `.esc`
- `.space`
- `.up`
- `.down`
- `.left`
- `.right`

### 시스템 수정자 키

해당 수정자 키가 눌렸을 때만 마우스 또는 키보드 이벤트 리스너를 일으키려면 다음 수정자를 쓸 수 있다.

- `.ctrl`
- `.alt`
- `.shift`
- `.meta`

Macintosh 키보드에서 meta는 command 키(⌘)다. Windows 키보드에서 meta는 Windows 키(⊞)다. Sun Microsystems 키보드에서 meta는 채워진 다이아몬드(◆)로 표시된다.

```html
<input @keyup.alt.enter="clear" />

<div @click.ctrl="doSomething">Do something</div>
```

수정자 키는 일반 키와 다르며, `keyup` 이벤트와 함께 쓸 때는 이벤트가 발생할 때 눌려 있어야 한다. `keyup.ctrl`은 `ctrl`을 누른 채로 다른 키를 뗄 때만 발생한다. `ctrl` 키만 떼서는 발생하지 않는다.

### `.exact` 수정자

`.exact` 수정자는 이벤트를 일으키는 데 필요한 시스템 수정자의 정확한 조합을 제어한다.

```html
<!-- Alt나 Shift가 함께 눌려도 발생한다 -->
<button @click.ctrl="onClick">A</button>

<!-- Ctrl만 눌리고 다른 키가 없을 때만 발생한다 -->
<button @click.ctrl.exact="onCtrlClick">A</button>

<!-- 시스템 수정자가 하나도 눌리지 않았을 때만 발생한다 -->
<button @click.exact="onClick">A</button>
```

## 마우스 버튼 수정자

- `.left`
- `.right`
- `.middle`

이 수정자는 특정 마우스 버튼이 일으킨 이벤트로 핸들러를 제한한다.

`.left`, `.right`, `.middle` 수정자 이름은 일반적인 오른손잡이 마우스 배치를 바탕으로 하지만, 실제로는 각각 “주”, “보조”, “보조(auxiliary)” 포인팅 장치 이벤트 발생을 나타내며 실제 물리 버튼을 뜻하지 않는다. 왼손잡이 마우스 배치에서는 “주” 버튼이 물리적으로 오른쪽일 수 있지만 `.left` 수정자 핸들러를 일으킨다. 트랙패드는 한 손가락 탭으로 `.left`, 두 손가락 탭으로 `.right`, 세 손가락 탭으로 `.middle` 핸들러를 일으킬 수 있다. “마우스” 이벤트를 만드는 다른 장치와 이벤트 소스는 “왼쪽” “오른쪽”과 전혀 관계없는 발생 방식을 가질 수 있다.

## 이 노트가 펼치지 않은 것

Playground 실행 화면. 컴포넌트 커스텀 이벤트의 세부는 컴포넌트 이벤트 노트에서 다룬다.
