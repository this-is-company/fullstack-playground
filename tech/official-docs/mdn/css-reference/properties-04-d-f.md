# CSS 속성: D - F

출처는 [CSS properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties)의 Alphabetical index of properties 가운데 **D - F** 묶음이다.

목록으로 돌아가기: [00-index.md](00-index.md)

## D - F

### `d`

**역할.** SVG 경로

SVG `<path>` 요소가 그릴 경로를 정의한다. 있으면 요소의 `d` 속성을 덮어쓴다.

**예시.**

```css
path { d: path('M0 0 L10 10'); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/d](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/d)

### `direction`

**역할.** 글과 열의 방향

텍스트, 표와 그리드 열, 가로 넘침의 방향을 정한다. 오른쪽에서 왼쪽으로 쓰는 언어에는 `rtl`을 쓴다.

**예시.**

```css
html { direction: rtl; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/direction](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/direction)

### `display`

**역할.** 상자 종류와 레이아웃

요소를 블록 상자로 다룰지 인라인 상자로 다룰지, 그리고 자식에게 쓸 레이아웃을 정한다. 흐름, 그리드, 플렉스가 그 예다.

**예시.**

```css
.row { display: flex; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/display](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/display)

### `dominant-baseline`

**역할.** 주 기준선

상자의 텍스트와 인라인 수준 내용을 맞출 때 쓰는 기준선을 지정한다.

**예시.**

```css
text { dominant-baseline: middle; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/dominant-baseline](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/dominant-baseline)

### `dynamic-range-limit`

**역할.** HDR 최대 휘도

고동적 범위(HDR) 내용에 허용되는 최대 휘도를 지정한다.

**예시.**

```css
img { dynamic-range-limit: standard; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/dynamic-range-limit](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/dynamic-range-limit)

### `empty-cells`

**역할.** 빈 표 칸

보이는 내용이 없는 `<table>` 칸 주위에 테두리와 배경을 그릴지 정한다.

**예시.**

```css
table { empty-cells: hide; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/empty-cells](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/empty-cells)

### `field-sizing`

**역할.** 입력 칸 크기

기본 선호 크기가 주어진 요소의 크기 조절 동작을 제어한다.

**예시.**

```css
textarea { field-sizing: content; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/field-sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/field-sizing)

### `fill`

**역할.** SVG 채우기

SVG 텍스트 내용과 SVG 도형 안쪽을 어떻게 채우거나 칠할지 정의한다. 있으면 요소의 `fill` 속성을 덮어쓴다.

**예시.**

```css
circle { fill: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/fill](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/fill)

### `fill-opacity`

**역할.** SVG 채우기 불투명도

SVG 도형 안쪽에 적용하는 칠하기 작업의 불투명도를 정의한다.

**예시.**

```css
circle { fill-opacity: 0.5; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/fill-opacity](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/fill-opacity)

### `fill-rule`

**역할.** SVG 채움 규칙

SVG 도형 캔버스의 어느 부분이 안쪽에 포함되는지 결정하는 규칙을 정의한다.

**예시.**

```css
path { fill-rule: evenodd; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/fill-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/fill-rule)

### `filter`

**역할.** 그래픽 효과

요소에 흐림이나 색 이동 같은 그래픽 효과를 적용한다.

**예시.**

```css
img { filter: grayscale(1); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/filter](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/filter)

### `flex`

**역할.** 플렉스 단축

플렉스 항목이 플렉스 컨테이너의 남는 공간에 맞춰 얼마나 늘거나 줄지 정한다.

**예시.**

```css
.item { flex: 1; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex)

### `flex-basis`

**역할.** 플렉스 기본 크기

플렉스 항목의 처음 주축 크기를 정한다. 달리 정하지 않으면 내용 상자의 크기를 정한다.

**예시.**

```css
.item { flex-basis: 12rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-basis](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-basis)

### `flex-direction`

**역할.** 플렉스 주축

플렉스 컨테이너 안에서 플렉스 항목을 어떻게 놓을지 정한다. 주축과 방향을 정의한다.

**예시.**

```css
.row { flex-direction: column; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-direction](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-direction)

### `flex-flow`

**역할.** 플렉스 방향과 줄바꿈 단축

플렉스 컨테이너의 방향과 줄바꿈 동작을 함께 지정한다.

**예시.**

```css
.row { flex-flow: row wrap; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-flow](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-flow)

### `flex-grow`

**역할.** 플렉스 증가 비율

플렉스 증가 비율을 정한다. 컨테이너의 남는 공간 가운데 이 항목이 얼마나 가져갈지 지정한다.

**예시.**

```css
.item { flex-grow: 1; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-grow](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-grow)

### `flex-shrink`

**역할.** 플렉스 축소 비율

플렉스 항목의 축소 비율을 정한다. 모든 항목의 크기가 컨테이너보다 클 때 얼마나 줄어들지를 정한다.

**예시.**

```css
.item { flex-shrink: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-shrink](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-shrink)

### `flex-wrap`

**역할.** 플렉스 줄바꿈

플렉스 항목을 한 줄에 강제할지, 여러 줄로 넘길 수 있을지 정한다.

**예시.**

```css
.row { flex-wrap: wrap; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-wrap](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-wrap)

### `float`

**역할.** 플로트

요소를 컨테이너의 왼쪽이나 오른쪽에 두고, 텍스트와 인라인 요소가 그 옆을 흐르게 한다.

**예시.**

```css
img { float: left; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/float](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/float)

### `flood-color`

**역할.** 필터 채움 색

`<feFlood>`와 `<feDropShadow>`에서 현재 필터 기본 요소 하위 영역의 색을 정의한다.

**예시.**

```css
feFlood { flood-color: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flood-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flood-color)

### `flood-opacity`

**역할.** 필터 채움 불투명도

`<feFlood>`와 `<feDropShadow>`에서 현재 필터 기본 요소 하위 영역의 불투명도를 정의한다.

**예시.**

```css
feFlood { flood-opacity: 0.4; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flood-opacity](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flood-opacity)

### `font`

**역할.** 글꼴 단축

요소 글꼴의 여러 속성을 한꺼번에 정한다. 시스템 글꼴 키워드로 요소의 글꼴을 정할 수도 있다.

**예시.**

```css
body { font: 16px/1.5 sans-serif; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font)

### `font-family`

**역할.** 글꼴 가족

요소에 쓸 글꼴 가족 이름과 일반 가족 이름의 우선순위 목록을 지정한다.

**예시.**

```css
body { font-family: "Noto Sans KR", sans-serif; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-family](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-family)

### `font-feature-settings`

**역할.** OpenType 기능

OpenType 글꼴의 고급 조판 기능을 제어한다.

**예시.**

```css
p { font-feature-settings: "liga" 1; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-feature-settings](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-feature-settings)

### `font-kerning`

**역할.** 커닝

글꼴에 저장된 커닝 정보를 쓸지 정한다.

**예시.**

```css
p { font-kerning: normal; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-kerning](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-kerning)

### `font-language-override`

**역할.** 언어별 글리프

서체에서 언어별 글리프를 쓸지 제어한다.

**예시.**

```css
p { font-language-override: "KOR"; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-language-override](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-language-override)

### `font-optical-sizing`

**역할.** 광학 크기

글자를 여러 크기로 볼 때에 맞춰 렌더링을 최적화할지 정한다.

**예시.**

```css
p { font-optical-sizing: auto; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-optical-sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-optical-sizing)

### `font-palette`

**역할.** 색 글꼴 팔레트

색 글꼴에 들어 있는 여러 팔레트 가운데 사용자 에이전트가 쓸 팔레트를 지정한다.

**예시.**

```css
.logo { font-palette: --brand; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-palette](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-palette)

### `font-size`

**역할.** 글자 크기

글꼴의 크기를 정한다. 글자 크기를 바꾸면 글자 크기에 상대적인 단위의 크기도 바뀐다.

**예시.**

```css
body { font-size: 16px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-size)

### `font-size-adjust`

**역할.** 글자 크기 보정

소문자 높이 같은 선택한 글꼴 메트릭에 맞도록 글꼴 크기를 조정한다.

**예시.**

```css
p { font-size-adjust: 0.5; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-size-adjust](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-size-adjust)

### `font-smooth`

**역할.** 글꼴 안티앨리어싱

글꼴을 그릴 때 안티앨리어싱을 적용할지 제어한다.

MDN 표시: nonstandard.

**예시.**

```css
p { font-smooth: auto; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-smooth](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-smooth)

### `font-stretch`

**역할.** 글꼴 너비 면

글꼴에서 보통, 좁은, 넓은 면을 고른다.

**예시.**

```css
h1 { font-stretch: condensed; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-stretch](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-stretch)

### `font-style`

**역할.** 기울임

글꼴 가족에서 보통, 이탤릭, 오블리크 면을 쓸지 정한다.

**예시.**

```css
em { font-style: italic; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-style)

### `font-synthesis`

**역할.** 합성 글꼴 단축

브라우저가 굵은 글씨, 이탤릭 등을 합성해도 되는지 지정한다.

**예시.**

```css
p { font-synthesis: none; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-synthesis](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-synthesis)

### `font-synthesis-position`

**역할.** 첨자 합성

브라우저가 아래 첨자와 위 첨자 서체를 합성해도 되는지 지정한다.

MDN 표시: experimental.

**예시.**

```css
p { font-synthesis-position: none; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-synthesis-position](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-synthesis-position)

### `font-synthesis-small-caps`

**역할.** 작은 대문자 합성

브라우저가 작은 대문자 서체를 합성해도 되는지 지정한다.

**예시.**

```css
p { font-synthesis-small-caps: none; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-synthesis-small-caps](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-synthesis-small-caps)

### `font-synthesis-style`

**역할.** 기울임 합성

해당 면이 없을 때 브라우저가 오블리크 서체를 합성해도 되는지 지정한다.

**예시.**

```css
p { font-synthesis-style: none; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-synthesis-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-synthesis-style)

### `font-synthesis-weight`

**역할.** 굵기 합성

해당 면이 없을 때 브라우저가 굵은 서체를 합성해도 되는지 지정한다.

**예시.**

```css
p { font-synthesis-weight: none; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-synthesis-weight](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-synthesis-weight)

### `font-variant`

**역할.** 글꼴 변형 단축

글꼴의 모든 변형을 정하게 한다.

**예시.**

```css
p { font-variant: small-caps; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant)

### `font-variant-alternates`

**역할.** 대체 글리프

대체 글리프의 사용을 제어한다. 이 글리프는 `@font-feature-values`로 정의한 이름으로 참조할 수 있다.

**예시.**

```css
p { font-variant-alternates: styleset(nice); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-alternates](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-alternates)

### `font-variant-caps`

**역할.** 대문자 변형

작은 대문자, 아주 작은 대문자, 제목용 대문자에 쓰는 대체 글리프를 제어한다.

**예시.**

```css
h1 { font-variant-caps: small-caps; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-caps](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-caps)

### `font-variant-east-asian`

**역할.** 동아시아 글리프

일본어와 한국어 같은 동아시아 문자의 대체 글리프 사용을 제어한다.

**예시.**

```css
p { font-variant-east-asian: proportional-width; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-east-asian](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-east-asian)

### `font-variant-emoji`

**역할.** 이모지 표현

이모지를 보여 줄 기본 표현 스타일을 지정한다.

**예시.**

```css
.emoji { font-variant-emoji: emoji; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-emoji](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-emoji)

### `font-variant-ligatures`

**역할.** 합자

텍스트 내용에 어떤 합자와 문맥 형태를 쓸지 제어한다.

**예시.**

```css
p { font-variant-ligatures: none; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-ligatures](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-ligatures)

### `font-variant-numeric`

**역할.** 숫자 글리프

숫자, 분수, 서수 표시에 쓰는 대체 글리프를 제어한다.

**예시.**

```css
.price { font-variant-numeric: tabular-nums; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-numeric](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-numeric)

### `font-variant-position`

**역할.** 첨자 글리프

위 첨자나 아래 첨자로 놓이는 작은 대체 글리프의 사용을 제어한다.

**예시.**

```css
.sup { font-variant-position: super; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-position](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-position)

### `font-variation-settings`

**역할.** 가변 글꼴

가변 글꼴의 특성을 낮은 수준에서 제어한다. 축 이름과 값을 지정하게 한다.

**예시.**

```css
p { font-variation-settings: "wght" 500; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variation-settings](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variation-settings)

### `font-weight`

**역할.** 글꼴 굵기

글꼴의 굵기를 정한다. 쓸 수 있는 굵기는 `font-family`에 따라 다르다.

**예시.**

```css
strong { font-weight: 700; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-weight](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-weight)

### `font-width`

**역할.** 글꼴 너비

글꼴에서 보통, 좁은, 넓은 면을 고른다.

**예시.**

```css
h1 { font-width: condensed; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-width](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-width)

### `forced-color-adjust`

**역할.** 강제 색 제외

작성자가 특정 요소를 강제 색 모드에서 빼게 한다. 그러면 그 요소의 색을 다시 제어할 수 있다.

**예시.**

```css
.brand { forced-color-adjust: none; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/forced-color-adjust](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/forced-color-adjust)
