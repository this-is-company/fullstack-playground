# CSS 속성: T - Z

출처는 [CSS properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties)의 Alphabetical index of properties 가운데 **T - Z** 묶음이다.

목록으로 돌아가기: [00-index.md](00-index.md)

## T - Z

### `tab-size`

**역할.** 탭 너비

탭 문자(U+0009)의 너비를 사용자 지정한다.

**예시.**

```css
pre { tab-size: 4; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/tab-size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/tab-size)

### `table-layout`

**역할.** 표 배치 알고리즘

`<table>`의 칸, 행, 열을 배치하는 알고리즘을 정한다.

**예시.**

```css
table { table-layout: fixed; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/table-layout](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/table-layout)

### `text-align`

**역할.** 텍스트 가로 정렬

블록 요소나 표 칸 상자 안의 인라인 수준 내용의 가로 정렬을 정한다.

**예시.**

```css
p { text-align: justify; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-align](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-align)

### `text-align-last`

**역할.** 마지막 줄 정렬

블록의 마지막 줄, 또는 강제 줄바꿈 바로 앞 줄이 어떻게 정렬되는지 정한다.

**예시.**

```css
p { text-align-last: justify; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-align-last](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-align-last)

### `text-anchor`

**역할.** SVG 텍스트 기준점

줄바꿈 영역이 `inline-size`로 정해지는 텍스트 문자열을 담은 상자를 정렬한다. MDN은 SVG 텍스트의 기준점으로도 설명한다.

**예시.**

```css
text { text-anchor: middle; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-anchor](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-anchor)

### `text-autospace`

**역할.** CJK와 비CJK 간격

중국어·일본어·한국어 글자와 그 밖의 글자 사이에 넣는 간격을 지정하게 한다.

**예시.**

```css
p { text-autospace: normal; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-autospace](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-autospace)

### `text-box`

**역할.** 텍스트 상자 단축

`text-box-trim`과 `text-box-edge`에 해당한다. 두 속성이 함께 텍스트 상자에서 잘라 낼 공간의 양을 지정한다.

**예시.**

```css
h1 { text-box: trim-both cap alphabetic; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-box](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-box)

### `text-box-edge`

**역할.** 텍스트 상자 가장자리

텍스트 요소의 블록 컨테이너에서 잘라 낼 공간의 양을 지정한다.

**예시.**

```css
h1 { text-box-edge: cap alphabetic; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-box-edge](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-box-edge)

### `text-box-trim`

**역할.** 텍스트 상자 다듬기

텍스트 내용의 위쪽과 아래쪽 가장자리 가운데 어느 쪽을 텍스트 요소의 블록 컨테이너에서 잘라 낼지 지정한다.

**예시.**

```css
h1 { text-box-trim: trim-both; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-box-trim](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-box-trim)

### `text-combine-upright`

**역할.** 세로쓰기 가로 조합

여러 글자를 한 글자 공간에 합친다. 합친 글자가 한 글자보다 넓으면 압축된다. 주로 세로 쓰기의 숫자 등에 쓴다.

**예시.**

```css
.date { text-combine-upright: all; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-combine-upright](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-combine-upright)

### `text-decoration`

**역할.** 텍스트 장식 단축

텍스트 위의 장식 선 모양을 정한다. `text-decoration-line`, `text-decoration-color`, `text-decoration-style`, `text-decoration-thickness`의 단축이다.

**예시.**

```css
a { text-decoration: underline; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-decoration](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-decoration)

### `text-decoration-color`

**역할.** 텍스트 장식 색

`text-decoration-line`이 텍스트에 더한 장식의 색을 정한다.

**예시.**

```css
a { text-decoration-color: #06c; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-decoration-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-decoration-color)

### `text-decoration-inset`

**역할.** 텍스트 장식 길이 조정

요소 텍스트 장식의 시작점과 끝점을 조정해, 더 짧거나 더 길게 보이게 한다.

**예시.**

```css
a { text-decoration-inset: 0.2em; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-decoration-inset](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-decoration-inset)

### `text-decoration-line`

**역할.** 텍스트 장식 선

요소 텍스트에 쓰는 장식의 종류를 정한다. 밑줄이나 윗줄 같은 것이다.

**예시.**

```css
a { text-decoration-line: underline; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-decoration-line](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-decoration-line)

### `text-decoration-skip`

**역할.** 텍스트 장식 건너뛰기

요소에 영향을 주는 텍스트 장식이 요소 내용의 어느 부분을 건너뛰어야 하는지 정한다.

MDN 표시: deprecated.

**예시.**

```css
a { text-decoration-skip: objects; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-decoration-skip](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-decoration-skip)

### `text-decoration-skip-ink`

**역할.** 잉크 건너뛰기

윗줄과 밑줄이 글리프의 어센더와 디센더를 지날 때 어떻게 그릴지 지정한다.

**예시.**

```css
a { text-decoration-skip-ink: auto; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-decoration-skip-ink](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-decoration-skip-ink)

### `text-decoration-style`

**역할.** 텍스트 장식 스타일

`text-decoration-line`이 지정한 선의 스타일을 정한다. 스타일은 그 요소의 모든 선에 적용된다.

**예시.**

```css
a { text-decoration-style: wavy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-decoration-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-decoration-style)

### `text-decoration-thickness`

**역할.** 텍스트 장식 두께

요소 텍스트에 쓰는 장식 선의 획 두께를 정한다. 밑줄 등이 대상이다.

**예시.**

```css
a { text-decoration-thickness: 2px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-decoration-thickness](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-decoration-thickness)

### `text-emphasis`

**역할.** 강조 표시 단축

공백과 제어 문자를 제외한 텍스트에 강조 표시를 적용한다.

**예시.**

```css
.em { text-emphasis: filled circle; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-emphasis](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-emphasis)

### `text-emphasis-color`

**역할.** 강조 표시 색

강조 표시의 색을 정한다. `text-emphasis` 단축으로도 정할 수 있다.

**예시.**

```css
.em { text-emphasis-color: #c00; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-emphasis-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-emphasis-color)

### `text-emphasis-position`

**역할.** 강조 표시 위치

강조 표시를 어디에 그릴지 정한다. `<ruby>` 요소가 그리는 텍스트와 비슷하다.

**예시.**

```css
.em { text-emphasis-position: over right; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-emphasis-position](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-emphasis-position)

### `text-emphasis-style`

**역할.** 강조 표시 모양

강조 표시의 모양을 정한다. `text-emphasis` 단축으로도 정하고 초기화할 수 있다.

**예시.**

```css
.em { text-emphasis-style: filled sesame; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-emphasis-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-emphasis-style)

### `text-indent`

**역할.** 첫 줄 들여쓰기

블록 안 텍스트 줄 앞에 넣는 빈 공간, 즉 들여쓰기의 길이를 정한다.

**예시.**

```css
p { text-indent: 1.5em; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-indent](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-indent)

### `text-justify`

**역할.** 양쪽 정렬 방식

요소에 `text-align: justify`가 있을 때 텍스트에 어떤 종류의 양쪽 정렬을 적용할지 정한다.

**예시.**

```css
p { text-justify: inter-character; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-justify](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-justify)

### `text-orientation`

**역할.** 세로 쓰기 글자 방향

줄 안 텍스트 글자의 방향을 정한다. 세로 모드의 텍스트에만 영향을 준다.

**예시.**

```css
.v { text-orientation: upright; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-orientation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-orientation)

### `text-overflow`

**역할.** 넘친 텍스트 표시

숨겨진 넘침 내용을 사용자에게 어떻게 알릴지 정한다.

**예시.**

```css
.cut { text-overflow: ellipsis; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-overflow](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-overflow)

### `text-rendering`

**역할.** 텍스트 렌더링 힌트

텍스트를 그릴 때 무엇을 최적화할지에 대한 정보를 렌더링 엔진에 준다.

**예시.**

```css
body { text-rendering: optimizeLegibility; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-rendering](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-rendering)

### `text-shadow`

**역할.** 글자 그림자

텍스트에 그림자를 더한다. 텍스트와 그 장식에 적용할 그림자의 쉼표 목록을 받는다.

**예시.**

```css
h1 { text-shadow: 0 1px 2px #0006; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-shadow](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-shadow)

### `text-size-adjust`

**역할.** 모바일 글자 확대

일부 스마트폰과 태블릿에서 쓰는 텍스트 확대 알고리즘을 제어한다. 다른 브라우저는 이 속성을 무시할 수 있다.

MDN 표시: experimental.

**예시.**

```css
html { text-size-adjust: 100%; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-size-adjust](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-size-adjust)

### `text-spacing-trim`

**역할.** CJK 문장 부호 간격

중국어·일본어·한국어 문장 부호 문자에 정해진 내부 간격을 제어한다.

MDN 표시: experimental.

**예시.**

```css
p { text-spacing-trim: trim-start; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-spacing-trim](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-spacing-trim)

### `text-transform`

**역할.** 대소문자 변환

요소 텍스트의 대소문자를 어떻게 바꿀지 지정한다. 전부 대문자로 보이게 하는 데 쓸 수 있다.

**예시.**

```css
.label { text-transform: uppercase; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-transform](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-transform)

### `text-underline-offset`

**역할.** 밑줄 거리

밑줄 텍스트 장식 선의 오프셋 거리를 정한다.

**예시.**

```css
a { text-underline-offset: 0.2em; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-underline-offset](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-underline-offset)

### `text-underline-position`

**역할.** 밑줄 위치

`text-decoration` 속성으로 정한 밑줄의 위치를 지정한다.

**예시.**

```css
a { text-underline-position: under; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-underline-position](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-underline-position)

### `text-wrap`

**역할.** 텍스트 줄바꿈 단축

요소 안의 텍스트를 어떻게 줄바꿈할지 제어한다.

**예시.**

```css
p { text-wrap: pretty; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap)

### `text-wrap-mode`

**역할.** 줄바꿈 여부

요소 안의 텍스트를 줄바꿈할지 제어한다.

**예시.**

```css
p { text-wrap-mode: nowrap; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap-mode](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap-mode)

### `text-wrap-style`

**역할.** 줄바꿈 방식

요소 안의 텍스트를 어떻게 줄바꿈할지 제어한다. 줄을 나눌 위치를 정하는 다른 방식을 제공한다.

**예시.**

```css
p { text-wrap-style: balance; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap-style)

### `timeline-scope`

**역할.** 타임라인 범위

이름 있는 애니메이션 타임라인의 범위를 수정한다.

**예시.**

```css
.stage { timeline-scope: --page; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/timeline-scope](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/timeline-scope)

### `top`

**역할.** 위쪽 위치

위치가 정해진 요소의 세로 위치를 정한다. 위치가 정해지지 않은 요소에는 효과가 없다.

**예시.**

```css
.box { position: absolute; top: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/top](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/top)

### `touch-action`

**역할.** 터치 조작

터치스크린 사용자가 요소 영역을 어떻게 조작할 수 있는지 정한다. 확대나 이동 같은 동작이 대상이다.

**예시.**

```css
.map { touch-action: none; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/touch-action](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/touch-action)

### `transform`

**역할.** 변환

요소를 회전, 확대, 기울이기, 이동하게 한다. CSS 시각 형식 모델의 좌표 공간을 수정한다.

**예시.**

```css
.card { transform: rotate(8deg); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transform](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transform)

### `transform-box`

**역할.** 변환 기준 상자

`transform`과 개별 변환 속성이 쓰는 배치 상자를 정의한다.

**예시.**

```css
.icon { transform-box: fill-box; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transform-box](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transform-box)

### `transform-origin`

**역할.** 변환 원점

요소 변환의 원점을 정한다.

**예시.**

```css
.card { transform-origin: top left; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transform-origin](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transform-origin)

### `transform-style`

**역할.** 3D 자식 배치

요소의 자식이 3D 공간에 놓이는지, 요소의 평면에 평평하게 놓이는지 정한다.

**예시.**

```css
.scene { transform-style: preserve-3d; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transform-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transform-style)

### `transition`

**역할.** 전환 단축

`transition-property`, `transition-duration`, `transition-timing-function`, `transition-delay`, `transition-behavior`의 단축이다.

**예시.**

```css
.btn { transition: color 160ms ease; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition)

### `transition-behavior`

**역할.** 이산 속성 전환

애니메이션 동작이 이산인 속성에 대해 전환을 시작할지 지정한다.

**예시.**

```css
.pop { transition-behavior: allow-discrete; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition-behavior](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition-behavior)

### `transition-delay`

**역할.** 전환 지연

속성의 값이 바뀔 때 전환 효과를 시작하기 전에 기다리는 시간을 지정한다.

**예시.**

```css
.btn { transition-delay: 80ms; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition-delay](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition-delay)

### `transition-duration`

**역할.** 전환 시간

전환 애니메이션이 끝나는 데 걸리는 시간을 정한다. 기본값은 0이다.

**예시.**

```css
.btn { transition-duration: 160ms; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition-duration](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition-duration)

### `transition-property`

**역할.** 전환 대상 속성

전환 효과를 적용할 CSS 속성을 정한다.

**예시.**

```css
.btn { transition-property: color; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition-property](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition-property)

### `transition-timing-function`

**역할.** 전환 가속

전환의 영향을 받는 CSS 속성의 중간 값을 어떻게 계산할지 정한다.

**예시.**

```css
.btn { transition-timing-function: ease-out; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition-timing-function](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition-timing-function)

### `translate`

**역할.** 개별 이동

`transform` 속성과 독립적으로 이동 변환을 지정하게 한다.

**예시.**

```css
.card { translate: 0 -4px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/translate](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/translate)

### `unicode-bidi`

**역할.** 양방향 텍스트

`direction` 속성과 함께, 문서의 양방향 텍스트를 어떻게 다룰지 결정한다.

**예시.**

```css
bdo { unicode-bidi: bidi-override; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/unicode-bidi](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/unicode-bidi)

### `user-modify`

**역할.** 사용자 수정

Firefox에서는 효과가 없다. 원래는 요소의 내용을 사용자가 수정할 수 있는지를 정하려고 계획되었다.

MDN 표시: deprecated, nonstandard.

**예시.**

```css
.edit { user-modify: read-write; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/user-modify](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/user-modify)

### `user-select`

**역할.** 텍스트 선택

사용자가 텍스트를 선택할 수 있는지 제어한다. 사용자 인터페이스 크롬으로 불러온 내용에는 영향이 없다.

**예시.**

```css
.code { user-select: all; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/user-select](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/user-select)

### `vector-effect`

**역할.** SVG 변환 억제

SVG에서 특정 변환 효과를 억제한다. 그래서 지도의 도로처럼, 확대해도 선 두께가 유지되는 효과를 허용한다.

**예시.**

```css
path { vector-effect: non-scaling-stroke; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/vector-effect](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/vector-effect)

### `vertical-align`

**역할.** 세로 정렬

인라인, 인라인 블록, 표 칸 상자의 세로 정렬을 정한다.

**예시.**

```css
img { vertical-align: middle; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/vertical-align](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/vertical-align)

### `view-timeline`

**역할.** 뷰 타임라인 단축

이름 있는 뷰 진행 타임라인의 이름, 방향, 인셋 값을 정의한다.

**예시.**

```css
.card { view-timeline: --reveal block; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-timeline](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-timeline)

### `view-timeline-axis`

**역할.** 뷰 타임라인 축

이름 있는 뷰 진행 타임라인에 쓸 스크롤 방향을 지정한다.

**예시.**

```css
.card { view-timeline-axis: block; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-timeline-axis](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-timeline-axis)

### `view-timeline-inset`

**역할.** 뷰 타임라인 인셋

스크롤포트 위치 조정, 즉 요소가 타임라인을 시작하는 보이는 영역의 조정을 나타내는 값 하나 또는 둘을 지정한다.

**예시.**

```css
.card { view-timeline-inset: 10%; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-timeline-inset](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-timeline-inset)

### `view-timeline-name`

**역할.** 뷰 타임라인 이름

요소에 연결된 하나 이상의 이름 있는 뷰 진행 타임라인 이름을 지정한다.

**예시.**

```css
.card { view-timeline-name: --reveal; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-timeline-name](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-timeline-name)

### `view-transition-class`

**역할.** 뷰 전환 클래스

선택한 요소에 하나 이상의 식별 클래스(`<custom-ident>`)를 준다. 같은 클래스의 요소를 함께 스타일링할 수 있다.

**예시.**

```css
.card { view-transition-class: card; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-transition-class](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-transition-class)

### `view-transition-name`

**역할.** 뷰 전환 이름

선택한 요소가 참여할 뷰 전환 스냅샷을 지정한다. 서로 다른 뷰 전환을 따로 애니메이션할 수 있게 한다.

**예시.**

```css
.hero { view-transition-name: hero; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-transition-name](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-transition-name)

### `visibility`

**역할.** 보이기

문서의 배치는 바꾸지 않고 요소를 보이거나 숨긴다. 표의 행이나 열도 숨길 수 있다.

**예시.**

```css
.gone { visibility: hidden; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/visibility](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/visibility)

### `white-space`

**역할.** 공백 처리 단축

요소 안의 공백을 어떻게 다룰지 정한다.

**예시.**

```css
pre { white-space: pre-wrap; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/white-space](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/white-space)

### `white-space-collapse`

**역할.** 공백 접기

요소 안의 공백을 어떻게 접을지 제어한다.

**예시.**

```css
pre { white-space-collapse: preserve; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/white-space-collapse](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/white-space-collapse)

### `widows`

**역할.** 페이지 시작 최소 줄

블록 컨테이너에서 페이지, 영역, 열의 위쪽에 보여야 하는 최소 줄 수를 정한다.

**예시.**

```css
p { widows: 3; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/widows](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/widows)

### `width`

**역할.** 너비

요소의 너비를 정한다. 기본값은 내용 영역의 너비다. `box-sizing`이 `border-box`이면 테두리와 패딩을 포함한다.

**예시.**

```css
.card { width: 20rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/width](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/width)

### `will-change`

**역할.** 변경 예정 힌트

요소가 앞으로 어떻게 바뀔지에 대한 렌더링 힌트를 브라우저에 주어 애니메이션을 최적화하게 한다.

**예시.**

```css
.card { will-change: transform; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/will-change](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/will-change)

### `word-break`

**역할.** 단어 안 줄바꿈

텍스트가 내용 상자를 넘칠 자리에서 줄바꿈이 일어날지 정한다.

**예시.**

```css
p { word-break: break-all; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/word-break](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/word-break)

### `word-spacing`

**역할.** 단어 간격

단어 사이와 태그 사이의 간격을 정한다.

**예시.**

```css
p { word-spacing: 0.1em; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/word-spacing](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/word-spacing)

### `wrap-inside`

**역할.** 인라인 상자 안 줄바꿈

인라인 상자 안에서 줄바꿈을 허용할지, 가능하면 피할지 지정한다.

MDN 표시: experimental.

**예시.**

```css
.chip { wrap-inside: avoid; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/wrap-inside](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/wrap-inside)

### `writing-mode`

**역할.** 쓰기 방향

텍스트 줄을 가로로 놓을지 세로로 놓을지, 그리고 텍스트가 흐르는 방향을 정한다.

**예시.**

```css
.v { writing-mode: vertical-rl; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/writing-mode](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/writing-mode)

### `x`

**역할.** SVG x 좌표

SVG `<rect>`, `<image>`, `<foreignObject>` 뷰포트, 중첩 `<svg>` 뷰포트의 왼쪽 위 모서리의 x축 좌표를 정의한다.

**예시.**

```css
rect { x: 10; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/x](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/x)

### `y`

**역할.** SVG y 좌표

SVG `<rect>`, `<image>`, `<foreignObject>` 뷰포트, 중첩 `<svg>` 뷰포트의 왼쪽 위 모서리의 y축 좌표를 정의한다.

**예시.**

```css
rect { y: 10; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/y](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/y)

### `z-index`

**역할.** 쌓임 순서

위치가 정해진 요소와 그 자손, 또는 플렉스와 그리드 항목의 z 순서를 정한다. 더 큰 `z-index`의 겹친 요소가 위를 덮는다.

**예시.**

```css
.modal { z-index: 10; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/z-index](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/z-index)

### `zoom`

**역할.** 확대

요소의 확대 수준을 제어하는 데 쓸 수 있다. MDN은 `transform: scale()`을 대안으로 적는다.

**예시.**

```css
.preview { zoom: 1.25; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/zoom](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/zoom)
