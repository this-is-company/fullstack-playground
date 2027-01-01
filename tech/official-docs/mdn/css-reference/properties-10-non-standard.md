# CSS 속성: 비표준

출처는 [CSS properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties)의 **Non-standard properties** 묶음이다. MDN이 이 묶음에 둔 항목만 담는다.

목록으로 돌아가기: [00-index.md](00-index.md)

## Non-standard properties

### `-webkit-border-before`

**역할.** 논리 블록 시작 테두리 단축

개별 논리 block-start 테두리 속성 값을 스타일시트 한곳에 정한다. 비표준 `-webkit-` 속성이다.

MDN 표시: nonstandard.

**예시.**

```css
.box { -webkit-border-before: 1px solid #ccc; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-border-before](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-border-before)

### `-webkit-box-reflect`

**역할.** 상자 반사

요소의 내용을 한 방향으로 반사하게 한다.

MDN 표시: nonstandard.

**예시.**

```css
.logo { -webkit-box-reflect: below; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-box-reflect](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-box-reflect)

### `-moz-float-edge`

**역할.** 플로트 가장자리

요소의 높이와 너비 속성이 여백, 테두리, 패딩 두께를 포함하는지 지정한다. 비표준 속성이다.

MDN 표시: deprecated, nonstandard.

**예시.**

```css
.float { -moz-float-edge: margin-box; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-moz-float-edge](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-moz-float-edge)

### `-moz-force-broken-image-icon`

**역할.** 깨진 이미지 아이콘

깨진 이미지에 `alt` 속성이 있어도 깨진 이미지 아이콘을 강제로 보이게 한다.

MDN 표시: deprecated, nonstandard.

**예시.**

```css
img { -moz-force-broken-image-icon: 1; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-moz-force-broken-image-icon](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-moz-force-broken-image-icon)

### `-webkit-mask-box-image`

**역할.** 마스크 상자 이미지

요소 테두리 상자의 마스크 이미지를 정한다. 비표준 접두사 단축이다.

MDN 표시: nonstandard.

**예시.**

```css
.card { -webkit-mask-box-image: url(mask.png) 30; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-mask-box-image](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-mask-box-image)

### `-webkit-mask-composite`

**역할.** 마스크 합성 방식

같은 요소에 적용된 여러 마스크 이미지를 서로 어떻게 합성할지 지정한다.

MDN 표시: nonstandard.

**예시.**

```css
.fade { -webkit-mask-composite: source-over; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-mask-composite](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-mask-composite)

### `-webkit-mask-position-x`

**역할.** 마스크 가로 위치

마스크 이미지의 처음 가로 위치를 정한다.

MDN 표시: nonstandard.

**예시.**

```css
.fade { -webkit-mask-position-x: center; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-mask-position-x](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-mask-position-x)

### `-webkit-mask-position-y`

**역할.** 마스크 세로 위치

마스크 이미지의 처음 세로 위치를 정한다.

MDN 표시: nonstandard.

**예시.**

```css
.fade { -webkit-mask-position-y: center; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-mask-position-y](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-mask-position-y)

### `-webkit-mask-repeat-x`

**역할.** 마스크 가로 반복

마스크 이미지를 가로로 반복, 즉 타일링할지와 어떻게 할지 지정한다.

MDN 표시: nonstandard.

**예시.**

```css
.fade { -webkit-mask-repeat-x: no-repeat; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-mask-repeat-x](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-mask-repeat-x)

### `-webkit-mask-repeat-y`

**역할.** 마스크 세로 반복

마스크 이미지를 세로로 반복, 즉 타일링할지와 어떻게 할지 정한다.

MDN 표시: nonstandard.

**예시.**

```css
.fade { -webkit-mask-repeat-y: no-repeat; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-mask-repeat-y](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-mask-repeat-y)

### `-moz-orient`

**역할.** 방향

적용된 요소의 방향을 지정한다.

MDN 표시: nonstandard.

**예시.**

```css
.bar { -moz-orient: vertical; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-moz-orient](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-moz-orient)

### `-webkit-tap-highlight-color`

**역할.** 탭 강조 색

링크를 탭하는 동안 링크 위에 나타나는 강조의 색을 정한다. 비표준 속성이다.

MDN 표시: nonstandard.

**예시.**

```css
a { -webkit-tap-highlight-color: transparent; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-tap-highlight-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-tap-highlight-color)

### `-webkit-text-fill-color`

**역할.** 텍스트 채우기 색

텍스트 글자의 채우기 색을 지정한다. 이 속성을 정하지 않으면 `color` 값을 쓴다.

**예시.**

```css
h1 { -webkit-text-fill-color: transparent; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-text-fill-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-text-fill-color)

### `-webkit-text-security`

**역할.** 입력 글자 가리기

`<input>`이나 `<textarea>` 같은 폼 필드의 글자를 다른 모양으로 바꿔 가린다. 비표준 속성이다.

MDN 표시: nonstandard.

**예시.**

```css
input { -webkit-text-security: disc; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-text-security](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-text-security)

### `-webkit-text-stroke`

**역할.** 텍스트 획 단축

텍스트 글자 획의 너비와 색을 지정한다.

**예시.**

```css
h1 { -webkit-text-stroke: 1px #222; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-text-stroke](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-text-stroke)

### `-webkit-text-stroke-color`

**역할.** 텍스트 획 색

텍스트 글자의 획 색을 지정한다. 정하지 않으면 `color` 값을 쓴다.

**예시.**

```css
h1 { -webkit-text-stroke-color: #222; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-text-stroke-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-text-stroke-color)

### `-webkit-text-stroke-width`

**역할.** 텍스트 획 너비

텍스트 획의 너비를 지정한다.

**예시.**

```css
h1 { -webkit-text-stroke-width: 1px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-text-stroke-width](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-text-stroke-width)

### `-webkit-touch-callout`

**역할.** 터치 길게 누르기 호출

터치 대상을 길게 눌렀을 때 보이는 기본 호출 표시를 제어한다.

MDN 표시: nonstandard.

**예시.**

```css
a { -webkit-touch-callout: none; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-touch-callout](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-touch-callout)

### `-moz-user-focus`

**역할.** 초점 가능 여부

요소가 초점을 가질 수 있는지 나타내는 데 쓴다.

MDN 표시: deprecated, nonstandard.

**예시.**

```css
.skip { -moz-user-focus: ignore; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-moz-user-focus](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-moz-user-focus)

### `-moz-user-input`

**역할.** 사용자 입력

Mozilla 응용에서 요소가 사용자 입력을 받을지 결정한다.

MDN 표시: deprecated, nonstandard.

**예시.**

```css
.locked { -moz-user-input: disabled; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-moz-user-input](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-moz-user-input)
