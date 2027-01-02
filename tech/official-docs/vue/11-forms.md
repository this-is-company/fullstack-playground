# 폼 입력 바인딩

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/essentials/forms.html

프론트엔드에서 폼을 다룰 때는 폼 입력 요소의 상태를 JavaScript의 해당 상태와 맞춰야 하는 경우가 많다. 값 바인딩과 change 이벤트 리스너를 직접 연결하면 번거롭다.

```html
<input
  :value="text"
  @input="event => text = event.target.value">
```

`v-model` 지시어는 위를 다음처럼 단순화한다.

```html
<input v-model="text">
```

`v-model`은 여러 타입의 input, `<textarea>`, `<select>` 요소에도 쓸 수 있다. 쓰인 요소에 따라 서로 다른 DOM 속성과 이벤트 쌍으로 자동 확장된다.

- 텍스트 타입의 `<input>`과 `<textarea>`는 `value` 속성과 `input` 이벤트를 쓴다.
- `<input type="checkbox">`와 `<input type="radio">`는 `checked` 속성과 `change` 이벤트를 쓴다.
- `<select>`는 `value`를 prop으로, `change`를 이벤트로 쓴다.

`v-model`은 폼 요소에 있는 초기 `value`, `checked`, `selected` 속성을 무시한다. 항상 현재 묶인 JavaScript 상태를 진실의 원천으로 다룬다. 초기 값은 JavaScript 쪽, 즉 `data` 옵션이나 반응성 API로 선언해야 한다.

## 기본 사용

### 텍스트

```html
<p>Message is: {{ message }}</p>
<input v-model="message" placeholder="edit me" />
```

IME가 필요한 언어(중국어, 일본어, 한국어 등)에서는 IME 조합 중에 `v-model`이 갱신되지 않는 것을 볼 수 있다. 이 갱신에도 반응하려면 `v-model` 대신 직접 `input` 이벤트 리스너와 `value` 바인딩을 쓴다.

### 여러 줄 텍스트

```html
<span>Multiline message is:</span>
<p style="white-space: pre-line;">{{ message }}</p>
<textarea v-model="message" placeholder="add multiple lines"></textarea>
```

`<textarea>` 안의 보간은 동작하지 않는다. 대신 `v-model`을 쓴다.

```html
<!-- 나쁨 -->
<textarea>{{ text }}</textarea>

<!-- 좋음 -->
<textarea v-model="text"></textarea>
```

### 체크박스

단일 체크박스, 불리언 값:

```html
<input type="checkbox" id="checkbox" v-model="checked" />
<label for="checkbox">{{ checked }}</label>
```

여러 체크박스를 같은 배열 또는 Set 값에 묶을 수도 있다.

```html
<div>Checked names: {{ checkedNames }}</div>

<input type="checkbox" id="jack" value="Jack" v-model="checkedNames" />
<label for="jack">Jack</label>
```

이 경우 `checkedNames` 배열은 항상 현재 체크된 상자의 값을 담는다.

### 라디오

```html
<div>Picked: {{ picked }}</div>

<input type="radio" id="one" value="One" v-model="picked" />
<label for="one">One</label>
```

### 셀렉트

단일 선택:

```html
<div>Selected: {{ selected }}</div>

<select v-model="selected">
  <option disabled value="">Please select one</option>
  <option>A</option>
  <option>B</option>
  <option>C</option>
</select>
```

`v-model` 식의 초기 값이 어떤 옵션과도 맞지 않으면, `<select>` 요소는 “선택되지 않은” 상태로 그려진다. iOS에서는 이 경우 change 이벤트가 발생하지 않아 사용자가 첫 항목을 고를 수 없게 된다. 그래서 위 예처럼 빈 값의 disabled 옵션을 제공하는 것을 권한다.

여러 선택(배열에 바인딩):

```html
<select v-model="selected" multiple>
  <option>A</option>
  <option>B</option>
  <option>C</option>
</select>
```

셀렉트 옵션은 `v-for`로 동적으로 그릴 수 있다.

## 값 바인딩

라디오, 체크박스, 셀렉트 옵션의 `v-model` 바인딩 값은 보통 정적 문자열(체크박스는 불리언)이다.

때로는 현재 활성 인스턴스의 동적 속성에 값을 묶고 싶을 수 있다. `v-bind`로 할 수 있다. 또한 `v-bind`를 쓰면 입력 값을 문자열이 아닌 값에 묶을 수 있다.

### 체크박스

```html
<input
  type="checkbox"
  v-model="toggle"
  true-value="yes"
  false-value="no" />
```

`true-value`와 `false-value`는 `v-model`과만 동작하는 Vue 전용 속성이다. 상자가 체크되면 `toggle` 속성 값이 `'yes'`가 되고, 해제되면 `'no'`가 된다. `v-bind`로 동적 값에 묶을 수도 있다.

`true-value`와 `false-value` 속성은 입력의 `value` 속성에 영향을 주지 않는다. 브라우저는 체크되지 않은 상자를 폼 제출에 포함하지 않기 때문이다. 폼에서 두 값 중 하나(예: “yes” 또는 “no”)가 제출되도록 보장하려면 라디오 입력을 쓴다.

### 라디오

```html
<input type="radio" v-model="pick" :value="first" />
<input type="radio" v-model="pick" :value="second" />
```

첫 라디오가 체크되면 `pick`은 `first`의 값이 되고, 둘째가 체크되면 `second`의 값이 된다.

### 셀렉트 옵션

```html
<select v-model="selected">
  <option :value="{ number: 123 }">123</option>
</select>
```

`v-model`은 문자열이 아닌 값의 바인딩도 지원한다. 위 예에서 옵션이 선택되면 `selected`는 객체 리터럴 `{ number: 123 }`이 된다.

## 수정자

### `.lazy`

기본적으로 `v-model`은 각 `input` 이벤트 뒤에 입력을 데이터와 맞춘다. 앞에서 말한 IME 조합은 예외다. `lazy` 수정자를 붙이면 대신 `change` 이벤트 뒤에 맞춘다.

```html
<input v-model.lazy="msg" />
```

### `.number`

사용자 입력을 자동으로 숫자로 형변환하려면, `v-model`이 관리하는 입력에 `number` 수정자를 붙인다.

```html
<input v-model.number="age" />
```

값을 `parseFloat()`로 해석할 수 없으면 원래(문자열) 값을 쓴다. 특히 입력이 비어 있으면(사용자가 입력란을 지운 뒤처럼) 빈 문자열이 반환된다. 이 동작은 DOM 속성 `valueAsNumber`와 다르다.

입력에 `type="number"`가 있으면 `number` 수정자가 자동으로 적용된다.

### `.trim`

사용자 입력의 공백을 자동으로 자르려면, `v-model`이 관리하는 입력에 `trim` 수정자를 붙인다.

```html
<input v-model.trim="msg" />
```

## 컴포넌트와 함께 쓰는 `v-model`

HTML의 내장 입력 타입이 항상 필요를 채우지는 않는다. Vue 컴포넌트로 완전히 맞춤 동작을 하는 재사용 가능한 입력을 만들 수 있고, 이 입력도 `v-model`과 동작한다. 자세한 내용은 컴포넌트 가이드의 `v-model` 사용을 본다.

## 이 노트가 펼치지 않은 것

Playground 실행 화면. 컴포넌트 `v-model`의 본문.
