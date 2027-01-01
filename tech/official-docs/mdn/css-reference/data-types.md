# CSS 데이터 타입

출처는 CSS reference가 연결하는 [CSS data types](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Data_types)다. 앞부분은 그 페이지의 타입 묶음을 따르고, Alphabetical index of data types에는 **63**개가 있다. reference 알파벳 색인의 타입은 **66**개이며, Data types 색인에 없는 이름은 `<animation-action>`, `<random-key>`, `<rule-list>`다.

Textual data types 묶음은 CSS-wide keywords도 적는다. 그 키워드의 설명은 [keywords.md](keywords.md)에 있고, 이 파일 끝에도 같은 이름을 짧게 다시 적는다.

목록으로 돌아가기: [00-index.md](00-index.md)

## Textual data types

### Pre-defined keywords

**역할.** 미리 정해진 의미가 있는 키워드.

`border-collapse`의 `collapse`처럼, 속성마다 미리 정의된 뜻을 가진 키워드다. MDN은 이 묶음에서 개별 키워드 목록을 따로 펼치지 않는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Data_types#pre-defined_keywords](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Data_types#pre-defined_keywords)

### CSS-wide keywords

**역할.** 모든 속성이 받는 공통 키워드.

사용자 정의 속성을 포함한 모든 속성이 CSS-wide keywords를 받는다. 이름은 `initial`, `inherit`, `revert`, `revert-layer`, `revert-rule`, `unset`이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Data_types#css-wide_keywords](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Data_types#css-wide_keywords)

### `initial`

**역할.** 속성의 초기값

그 속성의 초기값으로 지정된 값을 뜻한다.

**예시.**

```css
p { color: initial; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/initial](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/initial)

### `inherit`

**역할.** 부모의 계산값

부모 요소에서 그 속성의 계산값을 가져온다.

**예시.**

```css
p { color: inherit; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/inherit](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/inherit)

### `revert`

**역할.** 이전 출처로 되돌림

캐스케이드를 이전 출처의 값으로 되돌린다.

**예시.**

```css
p { color: revert; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/revert](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/revert)

### `revert-layer`

**역할.** 이전 레이어로 되돌림

캐스케이드를 이전 캐스케이드 레이어의 값으로 되돌린다.

**예시.**

```css
p { color: revert-layer; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/revert-layer](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/revert-layer)

### `revert-rule`

**역할.** 이전 규칙으로 되돌림

캐스케이드를 이전에 맞은 스타일 규칙의 값으로 되돌린다.

**예시.**

```css
p { color: revert-rule; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/revert-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/revert-rule)

### `unset`

**역할.** 상속 여부에 따른 초기화

속성이 상속되면 `inherit`, 아니면 `initial`처럼 동작한다.

**예시.**

```css
p { color: unset; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/unset](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/unset)

### `<custom-ident>`

**역할.** 사용자 정의 식별자

식별자로 쓰는 임의의 사용자 정의 문자열이다. 대소문자를 구분하며, 모호함을 막기 위해 맥락에 따라 금지된 값이 있다.

**예시.**

```css
.item { grid-area: header; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/custom-ident](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/custom-ident)

### `<dashed-ident>`

**역할.** 대시 식별자

두 개의 대시로 시작하는 대소문자 구분 `<custom-ident>`다. CSS 사용자 정의 속성 이름에 쓴다.

**예시.**

```css
:root { --brand: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/dashed-ident](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/dashed-ident)

### `<string>`

**역할.** 문자열

문자의 연속이다. `content`, `font-family`, `quotes` 등에 쓴다.

**예시.**

```css
.note::before { content: "참고"; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/string](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/string)

### `<url>`

**역할.** 자원 포인터

자원을 가리키는 포인터다.

**예시.**

```css
.hero { background-image: url("photo.png"); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/url_value](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/url_value)

## Numeric data types

### `<integer>`

**역할.** 정수

양의 정수, 음의 정수, 0을 나타내는 `<number>`의 특수한 종류다. `column-count`, `z-index`, `range` 서술자 등에 쓴다.

**예시.**

```css
.modal { z-index: 10; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/integer](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/integer)

### `<number>`

**역할.** 수

정수, 소수, 또는 과학적 표기의 십진 지수를 나타낸다.

**예시.**

```css
.card { opacity: 0.8; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/number](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/number)

### `<dimension>`

**역할.** 단위가 붙은 수

단위가 붙은 `<number>`다. 예를 들어 `10px`다.

**예시.**

```css
.card { width: 10rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/dimension](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/dimension)

### `<percentage>`

**역할.** 백분율

백분율 값이다. 흔히 부모 객체에 대한 상대 크기를 정의한다.

**예시.**

```css
.card { width: 80%; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/percentage](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/percentage)

### `<ratio>`

**역할.** 비율

두 값의 비례 관계다. 주로 너비와 높이의 화면비를 나타낸다.

**예시.**

```css
.card { aspect-ratio: 16 / 9; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/ratio](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/ratio)

### `<flex>`

**역할.** 그리드 유연 길이

그리드 컨테이너 안의 유연한 길이다. `grid-template-columns`, `grid-template-rows` 등에 쓴다.

**예시.**

```css
.grid { grid-template-columns: 1fr 2fr; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/flex_value](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/flex_value)

## Quantities

### `<length>`

**역할.** 길이

거리 값이다. `width`, `height`, `margin`, `padding`, `font-size` 등 많은 속성에 쓴다.

**예시.**

```css
.card { width: 20rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length)

### `<angle>`

**역할.** 각도

도, 그레이드, 라디안, 회전 수로 나타낸 각도 값이다.

**예시.**

```css
.card { rotate: 12deg; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/angle](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/angle)

### `<time>`

**역할.** 시간

초 또는 밀리초로 나타낸 시간 값이다. 애니메이션, 전환 등에 쓴다.

**예시.**

```css
.btn { transition-duration: 160ms; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/time](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/time)

### `<frequency>`

**역할.** 주파수

말하는 목소리의 높이 같은 주파수 차원이다. MDN은 현재 어떤 CSS 속성에서도 쓰이지 않는다고 적는다.

**예시.**

```css
/* MDN: 현재 CSS 속성에서 쓰이지 않음 */
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/frequency](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/frequency)

### `<resolution>`

**역할.** 해상도

출력 장치의 픽셀 밀도, 즉 해상도를 나타낸다. 미디어 쿼리에서 쓴다.

**예시.**

```css
@media (resolution >= 2dppx) { .logo { width: 4rem; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/resolution](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/resolution)

## Combinations of types

### `<length-percentage>`

**역할.** 길이 또는 백분율

`<length>` 또는 `<percentage>`다.

**예시.**

```css
.card { width: 50%; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length-percentage](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length-percentage)

### `<frequency-percentage>`

**역할.** 주파수 또는 백분율

`<frequency>` 또는 `<percentage>`다. 주파수 값은 현재 어떤 CSS 속성에서도 쓰이지 않는다.

**예시.**

```css
/* MDN: 주파수 값은 현재 CSS 속성에서 쓰이지 않음 */
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/frequency-percentage](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/frequency-percentage)

### `<angle-percentage>`

**역할.** 각도 또는 백분율

`<angle>` 또는 `<percentage>`다. 백분율은 각도로 해석된다.

**예시.**

```css
.hero { background: conic-gradient(from 0.1turn, navy, white); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/angle-percentage](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/angle-percentage)

### `<time-percentage>`

**역할.** 시간 또는 백분율

`<time>` 또는 `<percentage>`다.

**예시.**

```css
/* <time-percentage>는 160ms 같은 시간 또는 10% 같은 백분율이다 */
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/time-percentage](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/time-percentage)

## Color

### `<color>`

**역할.** 색

색을 나타낸다. 배경과 어떻게 합성할지를 나타내는 알파 투명도를 포함할 수 있다.

**예시.**

```css
.btn { color: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value)

### `<alpha-value>`

**역할.** 투명도 값

색의 알파 채널, 즉 투명도를 지정하는 `<number>` 또는 `<percentage>`다.

**예시.**

```css
.btn { color: rgb(0 40 80 / 60%); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/alpha-value](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/alpha-value)

### `<hue>`

**역할.** 색상 각도

색의 색상 각도를 나타낸다. `hsl()`, `hwb()`, `lch()`, `oklch()`처럼 색상을 하나의 값으로 받는 함수에 쓴다.

**예시.**

```css
.btn { color: hsl(220 60% 30%); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/hue](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/hue)

## Images

### `<image>`

**역할.** 이미지

2차원 이미지를 나타낸다.

**예시.**

```css
.hero { background-image: url("photo.png"); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/image](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/image)

### `<color-stop-list>`

**역할.** 색 정지 목록

선택적 색 힌트로 전환 정보를 더한, 둘 이상의 색 정지 목록이다. Data types 페이지의 Images 묶음에 있으며 별도 문서 링크는 없다.

**예시.**

```css
.hero { background: linear-gradient(navy, white); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Data_types#color-stop-list](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Data_types#color-stop-list)

### `<linear-color-stop>`

**역할.** 선형 색 정지

그 부분의 색 정지를 나타내는 `<color>`와 `<length-percentage>`다. Images 묶음에 있으며 별도 문서 링크는 없다.

**예시.**

```css
.hero { background: linear-gradient(navy 20%, white); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Data_types#linear-color-stop](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Data_types#linear-color-stop)

### `<linear-color-hint>`

**역할.** 색 전환 힌트

색이 어떻게 보간되는지를 나타내는 `<length-percentage>`다. Images 묶음에 있으며 별도 문서 링크는 없다.

**예시.**

```css
.hero { background: linear-gradient(navy, 30%, white); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Data_types#linear-color-hint](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Data_types#linear-color-hint)

### `<ending-shape>`

**역할.** 방사 그라데이션 끝 모양

방사 그라데이션에 쓴다. `circle` 또는 `ellipse` 키워드를 가질 수 있다. Images 묶음에 있으며 별도 문서 링크는 없다.

**예시.**

```css
.hero { background: radial-gradient(circle, white, navy); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Data_types#ending-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Data_types#ending-shape)

### `<size>`

**역할.** 방사 그라데이션 크기

방사 그라데이션 끝 모양의 크기를 결정한다. 키워드나 `<length>`를 받으며 백분율은 받지 않는다. Images 묶음에 있으며 별도 문서 링크는 없다.

**예시.**

```css
.hero { background: radial-gradient(circle 4rem, white, navy); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Data_types#size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Data_types#size)

## 2D positioning

### `<position>`

**역할.** 2차원 위치

요소 상자를 기준으로 위치를 정하는 2차원 좌표다. `background-position`, `object-position`, `transform-origin` 등에 쓴다.

**예시.**

```css
.hero { background-position: center top; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/position_value](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/position_value)

## Calculation data types

### `<calc-sum>`

**역할.** 덧셈·뺄셈 식

CSS 수학 함수 안의 계산 식이다. 두 값 사이의 덧셈과 뺄셈을 수행한다.

**예시.**

```css
.card { width: calc(100% - 2rem); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/calc-sum](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/calc-sum)

### `<calc-product>`

**역할.** 곱셈·나눗셈 식

곱셈과 나눗셈 연산자로 이어진 계산 값의 연속이다. Data types 페이지의 Calculation 묶음에 있으며, 알파벳 색인에는 별도 항목이 없다.

**예시.**

```css
.card { width: calc(2 * 10rem); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Data_types](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Data_types)

### `<calc-value>`

**역할.** 계산에 쓸 수 있는 값

계산에 허용되는 값을 정의한다. `<number>`, `<dimension>`, `<percentage>`, `<calc-keyword>`, 중첩 계산 등이 여기에 들어간다. 알파벳 색인에는 별도 항목이 없다.

**예시.**

```css
.card { width: calc(10rem + 2px); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Data_types](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Data_types)

### `<calc-keyword>`

**역할.** 계산 상수

e와 π처럼 잘 정의된 상수를 나타낸다. CSS가 편의를 위해 몇 가지를 직접 제공한다.

**예시.**

```css
.card { width: calc(pi * 1rem); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/calc-keyword](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/calc-keyword)

## Shape data types

### `<basic-shape>`

**역할.** 기본 도형

도형을 나타낸다.

**예시.**

```css
.badge { clip-path: circle(40%); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape)

### `<corner-shape-value>`

**역할.** 모서리 모양

컨테이너 모서리의 모양을 기술한다. `corner-shape` 단축과 그 구성 속성이 쓴다.

**예시.**

```css
.card { corner-shape: scoop; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/corner-shape-value](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/corner-shape-value)

## Alphabetical index에만 있는 데이터 타입

아래 타입은 Alphabetical index of data types에는 있으나, 위 묶음의 정의 목록에는 개별 항목으로 나오지 않는다.

### `<absolute-size>`

**역할.** 절대 글자 크기 키워드

절대 크기 키워드를 기술한다. `font` 단축과 `font-size`에 쓴다.

**예시.**

```css
p { font-size: medium; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/absolute-size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/absolute-size)

### `<axis>`

**역할.** 스크롤 축

스크롤 타임라인을 제어하는 스크롤 컨테이너의 스크롤 방향을 지정하는 열거 타입이다.

**예시.**

```css
.card { animation-timeline: scroll(block); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/axis](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/axis)

### `<baseline-position>`

**역할.** 기준선 정렬

first 또는 last 수정자가 붙은 기준선 정렬을 나타낸다.

**예시.**

```css
.row { align-items: first baseline; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/baseline-position](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/baseline-position)

### `<blend-mode>`

**역할.** 혼합 모드

요소가 겹칠 때 색이 어떻게 보여야 하는지 기술한다. `background-blend-mode`와 `mix-blend-mode`에 쓴다.

**예시.**

```css
.badge { mix-blend-mode: multiply; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/blend-mode](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/blend-mode)

### `<box-edge>`

**역할.** 상자 가장자리

`content-box`, `border-box` 같은 상자 가장자리 키워드다. 상자 모델의 여러 면과 배치·그리기에 쓴다.

**예시.**

```css
.card { background-clip: content-box; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/box-edge](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/box-edge)

### `<color-interpolation-method>`

**역할.** 색 보간 방법

`<color>` 값 사이를 보간할 때 쓰는 색 공간을 나타낸다.

**예시.**

```css
.btn { color: color-mix(in oklch, navy, white); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color-interpolation-method](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color-interpolation-method)

### `<content-distribution>`

**역할.** 남는 공간 배분

컨테이너의 남는 공간을 정렬 대상 사이에 나누는 열거 값이다. `justify-content`, `align-content`, `place-content`에 쓴다.

**예시.**

```css
.row { justify-content: space-between; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/content-distribution](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/content-distribution)

### `<content-position>`

**역할.** 내용 위치

상자 안의 내용을 정렬하는 열거 값이다. `justify-content`, `align-content`, `place-content`에 쓴다.

**예시.**

```css
.row { justify-content: center; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/content-position](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/content-position)

### `<dashed-function>`

**역할.** 사용자 정의 함수 호출

`@function`으로 정의한 CSS 사용자 정의 함수를 호출하는 문법이다.

MDN 표시: experimental.

**예시.**

```css
@function --transparent(--color <color>) { result: var(--color); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/dashed-function](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/dashed-function)

### `<display-box>`

**역할.** 상자 생성 여부

요소가 표시 상자를 아예 만드는지를 정의하는 키워드다.

**예시.**

```css
.gone { display: none; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/display-box](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/display-box)

### `<display-inside>`

**역할.** 안쪽 표시 타입

요소의 안쪽 표시 타입, 즉 내용을 배치하는 서식 맥락의 종류를 지정한다. `display` 값으로 쓴다.

**예시.**

```css
.row { display: flex; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/display-inside](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/display-inside)

### `<display-internal>`

**역할.** 내부 표시 값

표와 루비처럼 내부 구조가 복잡한 배치에서, 자식이 맡을 수 있는 역할의 표시 값이다. 그 배치 모드 안에서만 의미가 있다.

**예시.**

```css
tr { display: table-row; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/display-internal](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/display-internal)

### `<display-legacy>`

**역할.** CSS 2 표시 키워드

CSS 2의 `display` 단일 키워드 문법이다. 같은 배치 모드의 블록 수준과 인라인 수준에 서로 다른 키워드가 필요했다.

**예시.**

```css
.card { display: inline-block; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/display-legacy](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/display-legacy)

### `<display-listitem>`

**역할.** 목록 항목 표시

`list-item` 키워드는 요소가 `list-style`로 지정한 내용의 `::marker`와, 자기 내용을 담는 주 상자를 함께 만들게 한다.

**예시.**

```css
.item { display: list-item; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/display-listitem](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/display-listitem)

### `<display-outside>`

**역할.** 바깥 표시 타입

흐름 배치에서 요소의 역할을 나타내는 바깥 표시 타입 키워드다. `display` 값으로 쓴다.

**예시.**

```css
.card { display: block; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/display-outside](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/display-outside)

### `<easing-function>`

**역할.** 가속 함수

값이 변하는 속도를 기술하는 수학 함수다.

**예시.**

```css
.btn { transition-timing-function: ease-out; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function)

### `<filter-function>`

**역할.** 필터 함수

입력 이미지의 모양을 바꾸는 그래픽 효과다. `filter`와 `backdrop-filter`에 쓴다.

**예시.**

```css
.photo { filter: blur(2px); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function)

### `<generic-family>`

**역할.** 일반 글꼴 가족

`font`와 `font-family`에 쓰는 일반 글꼴 가족 키워드다. 그 범주에 속하는, 기기에 설치된 글꼴 하나 이상을 나타낸다.

**예시.**

```css
body { font-family: sans-serif; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/generic-family](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/generic-family)

### `<gradient>`

**역할.** 그라데이션

둘 이상의 색이 점진적으로 바뀌는 `<image>`의 특수한 종류다.

**예시.**

```css
.hero { background: linear-gradient(navy, white); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient)

### `<hex-color>`

**역할.** 16진 색

sRGB 색의 빨강, 초록, 파랑과 투명도를 16진수로 적는 표기다.

**예시.**

```css
.btn { color: #1b3a6b; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/hex-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/hex-color)

### `<hue-interpolation-method>`

**역할.** 색상 보간 방법

`<hue>` 값 사이를 보간할 때 쓰는 알고리즘이다.

**예시.**

```css
.btn { color: color-mix(in hsl shorter hue, navy, gold); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/hue-interpolation-method](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/hue-interpolation-method)

### `<ident>`

**역할.** 식별자

식별자로 쓰는 따옴표 없는 임의의 문자열이다.

**예시.**

```css
.card { animation-name: fade; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/ident](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/ident)

### `<line-style>`

**역할.** 선 스타일

선의 스타일, 또는 선이 없음을 정의하는 키워드다. 테두리와 간격 장식 속성에 쓴다.

**예시.**

```css
.card { border-style: dashed; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/line-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/line-style)

### `<line-width>`

**역할.** 선 너비

선의 너비, 또는 선이 없음을 정의하는 길이나 키워드다.

**예시.**

```css
.card { border-width: 2px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/line-width](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/line-width)

### `<named-color>`

**역할.** 이름 있는 색

`red`, `blue`, `lightseagreen` 같은 색 이름이다. 문법상 `<ident>`다.

**예시.**

```css
.btn { color: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/named-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/named-color)

### `<overflow>`

**역할.** 넘침 키워드

`overflow`와 그 방향별 속성의 키워드다. 블록, 플렉스, 그리드 컨테이너에 적용된다.

**예시.**

```css
.box { overflow: auto; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/overflow_value](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/overflow_value)

### `<overflow-position>`

**역할.** 넘침 정렬

정렬 대상이 정렬 컨테이너보다 클 때 어떻게 넘칠지 정의한다. `safe`는 내용이 보이게 정렬을 바꾸고, `unsafe`는 정렬 방식을 지킨다.

**예시.**

```css
.row { justify-content: safe center; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/overflow-position](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/overflow-position)

### `<position-area>`

**역할.** 앵커 위치 영역

가운데 칸이 앵커 요소인 3×3 position-area 그리드의 칸 또는 이어진 칸을 정의한다.

**예시.**

```css
.tip { position-area: top; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/position-area_value](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/position-area_value)

### `<relative-size>`

**역할.** 상대 글자 크기 키워드

부모 요소의 계산된 크기에 대한 상대 크기 키워드다. `font`와 `font-size`에 쓴다.

**예시.**

```css
p { font-size: larger; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/relative-size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/relative-size)

### `<self-position>`

**역할.** 자기 정렬

정렬 컨테이너 안에서 상자를 맞추는 열거 값이다. `justify-self`, `align-self`와 그 단축, 그리고 `justify-items`, `align-items`의 기본값에 쓴다.

**예시.**

```css
.item { justify-self: end; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/self-position](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/self-position)

### `<shape>`

**역할.** 클립 영역 모양

영역의 구체적 형태를 정의한다. 그 영역은 `clip` 속성이 적용되는 요소의 부분이다.

MDN 표시: deprecated.

**예시.**

```css
.cut { clip: rect(0, 4rem, 4rem, 0); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/shape)

### `<system-color>`

**역할.** 시스템 색

웹 페이지의 여러 부분에 쓰이는 기본 색 선택을 보통 반영한다.

**예시.**

```css
.btn { color: CanvasText; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/system-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/system-color)

### `<text-edge>`

**역할.** 텍스트 가장자리

글꼴의 block-start와 block-end 가장자리에 있는 특정 영역을 나타내는 글꼴 메트릭 키워드다.

**예시.**

```css
h1 { text-box-edge: cap alphabetic; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/text-edge](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/text-edge)

### `<timeline-range-name>`

**역할.** 타임라인 범위 이름

뷰 진행 타임라인 안의 미리 정의된 이름 있는 타임라인 범위를 나타내는 식별자다.

**예시.**

```css
.card { animation-range: entry 0% exit 100%; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/timeline-range-name](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/timeline-range-name)

### `<transform-function>`

**역할.** 변환 함수

요소의 모양에 영향을 주는 변환을 나타낸다. 2D 또는 3D 공간에서 회전, 크기 조절, 왜곡, 이동을 할 수 있다. `transform`에 쓴다.

**예시.**

```css
.card { transform: rotate(8deg); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function)

## Reference 알파벳 색인에만 있는 타입

### `<animation-action>`

**역할.** 애니메이션 동작 키워드

특정 상황에서 애니메이션이 어떻게 동작할지 지정하는 키워드다. 예를 들어 트리거가 켜지고 꺼질 때 트리거 애니메이션이 어떻게 동작하는지다. reference 알파벳 색인에는 있고, Data types 알파벳 색인에는 없다.

MDN 표시: experimental.

**예시.**

```css
.card { animation-trigger: --reveal play; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/animation-action](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/animation-action)

### `<random-key>`

**역할.** 난수 공유 키

문서 안에서 난수의 기준값, 즉 시드를 공유하는 방식을 제어하는 값이다. reference 알파벳 색인에는 있고, Data types 알파벳 색인에는 없다.

**예시.**

```css
.card { color: random-item(--theme, navy, teal); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/random-key](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/random-key)

### `<rule-list>`

**역할.** 규칙 목록

0개 이상의 CSS 규칙의 연속이다. 스타일시트 최상위나 `@media`, `@supports` 같은 그룹 at-rule 안처럼 여러 규칙이 올 수 있는 자리를 정의한다. reference 알파벳 색인에는 있고, Data types 알파벳 색인에는 없다.

**예시.**

```css
@media (width > 40rem) { .grid { display: grid; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/rule-list](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/rule-list)
