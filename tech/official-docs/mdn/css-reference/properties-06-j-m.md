# CSS 속성: J - M

출처는 [CSS properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties)의 Alphabetical index of properties 가운데 **J - M** 묶음이다.

목록으로 돌아가기: [00-index.md](00-index.md)

## J - M

### `justify-content`

**역할.** 주축 공간 배분

브라우저가 플렉스, 그리드 등의 주축을 따라 내용 항목 사이와 주위의 공간을 어떻게 나눌지 정의한다.

**예시.**

```css
.row { justify-content: space-between; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/justify-content](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/justify-content)

### `justify-items`

**역할.** 기본 인라인 정렬

상자의 모든 항목에 기본 `justify-self`를 정의한다.

**예시.**

```css
.grid { justify-items: center; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/justify-items](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/justify-items)

### `justify-self`

**역할.** 한 항목의 정렬

정렬 컨테이너 안에서 상자를 해당 축을 따라 어떻게 맞출지 정한다.

**예시.**

```css
.item { justify-self: end; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/justify-self](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/justify-self)

### `left`

**역할.** 왼쪽 위치

위치가 정해진 요소의 가로 위치를 지정하는 데 참여한다.

**예시.**

```css
.box { position: absolute; left: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/left](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/left)

### `letter-spacing`

**역할.** 글자 사이 간격

텍스트 글자 사이의 간격을 정한다. 이 값은 글꼴의 자연스러운 간격에 더해진다.

**예시.**

```css
p { letter-spacing: 0.04em; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/letter-spacing](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/letter-spacing)

### `lighting-color`

**역할.** 조명 색

`<feDiffuseLighting>`과 `<feSpecularLighting>` 필터의 광원 색을 정의한다.

**예시.**

```css
feDiffuseLighting { lighting-color: white; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/lighting-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/lighting-color)

### `line-break`

**역할.** CJK 줄바꿈

중국어, 일본어, 한국어 텍스트의 줄을 어떻게 나눌지 정한다.

**예시.**

```css
p { line-break: strict; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/line-break](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/line-break)

### `line-clamp`

**역할.** 줄 수 제한

블록의 내용을 지정한 줄 수로 제한한다. 넘친 내용은 잘릴 수 있다.

**예시.**

```css
.teaser { line-clamp: 3; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/line-clamp](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/line-clamp)

### `line-height`

**역할.** 줄 상자 높이

가로 쓰기에서 줄 상자의 높이를 정한다. 세로 쓰기에서는 줄 상자의 너비를 정한다.

**예시.**

```css
p { line-height: 1.6; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/line-height](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/line-height)

### `line-height-step`

**역할.** 줄 높이 단위

줄 상자 높이의 단계 단위를 정한다. 이 속성을 정하면 줄 상자 높이가 그 단위의 배수가 된다.

MDN 표시: experimental.

**예시.**

```css
p { line-height-step: 1.5rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/line-height-step](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/line-height-step)

### `list-style`

**역할.** 목록 스타일 단축

목록 스타일 속성을 한꺼번에 정하게 한다.

**예시.**

```css
ul { list-style: square inside; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/list-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/list-style)

### `list-style-image`

**역할.** 목록 마커 이미지

목록 항목 마커로 쓸 이미지를 정한다.

**예시.**

```css
ul { list-style-image: url(dot.svg); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/list-style-image](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/list-style-image)

### `list-style-position`

**역할.** 마커 위치

목록 항목에 대한 `::marker`의 위치를 정한다.

**예시.**

```css
ul { list-style-position: inside; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/list-style-position](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/list-style-position)

### `list-style-type`

**역할.** 목록 마커 종류

목록의 마커를 정한다. 원, 문자, 사용자 정의 카운터 스타일 등이 있다.

**예시.**

```css
ol { list-style-type: upper-roman; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/list-style-type](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/list-style-type)

### `margin`

**역할.** 바깥 여백 단축

요소 네 변의 여백 영역을 정한다.

**예시.**

```css
.card { margin: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin)

### `margin-block`

**역할.** 논리 블록 여백 단축

요소의 논리 블록 시작과 끝 여백을 정의한다.

**예시.**

```css
.card { margin-block: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-block](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-block)

### `margin-block-end`

**역할.** 논리 블록 끝 여백

요소의 논리 block-end 여백을 정의한다.

**예시.**

```css
.card { margin-block-end: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-block-end](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-block-end)

### `margin-block-start`

**역할.** 논리 블록 시작 여백

요소의 논리 block-start 여백을 정의한다.

**예시.**

```css
.card { margin-block-start: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-block-start](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-block-start)

### `margin-bottom`

**역할.** 아래 여백

요소 아래쪽의 여백 영역을 정한다. 양수 값은 이웃과 더 멀어지게 한다.

**예시.**

```css
.card { margin-bottom: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-bottom](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-bottom)

### `margin-inline`

**역할.** 논리 인라인 여백 단축

요소의 논리 인라인 시작과 끝 여백을 함께 정의한다.

**예시.**

```css
.card { margin-inline: auto; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-inline](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-inline)

### `margin-inline-end`

**역할.** 논리 인라인 끝 여백

요소의 논리 inline-end 여백을 정의한다.

**예시.**

```css
.card { margin-inline-end: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-inline-end](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-inline-end)

### `margin-inline-start`

**역할.** 논리 인라인 시작 여백

요소의 논리 inline-start 여백을 정의한다.

**예시.**

```css
.card { margin-inline-start: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-inline-start](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-inline-start)

### `margin-left`

**역할.** 왼쪽 여백

요소 왼쪽의 여백 영역을 정한다.

**예시.**

```css
.card { margin-left: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-left](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-left)

### `margin-right`

**역할.** 오른쪽 여백

요소 오른쪽의 여백 영역을 정한다.

**예시.**

```css
.card { margin-right: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-right](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-right)

### `margin-top`

**역할.** 위 여백

요소 위쪽의 여백 영역을 정한다.

**예시.**

```css
.card { margin-top: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-top](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-top)

### `margin-trim`

**역할.** 컨테이너 여백 다듬기

컨테이너가 자식의 블록 축 여백이 컨테이너 가장자리에 닿는 곳에서 그 여백을 다듬게 한다.

**예시.**

```css
.stack { margin-trim: block; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-trim](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-trim)

### `marker`

**역할.** SVG 마커 단축

요소 경로의 첫 정점, 가운데 정점, 마지막 정점에 그릴 마커를 가리킨다.

**예시.**

```css
path { marker: url(#dot); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/marker](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/marker)

### `marker-end`

**역할.** SVG 끝 마커

요소 경로의 마지막 정점에 그릴 마커를 가리킨다.

**예시.**

```css
path { marker-end: url(#arrow); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/marker-end](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/marker-end)

### `marker-mid`

**역할.** SVG 가운데 마커

요소 경로의 가운데 정점에 그릴 마커를 가리킨다.

**예시.**

```css
path { marker-mid: url(#dot); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/marker-mid](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/marker-mid)

### `marker-start`

**역할.** SVG 시작 마커

요소 경로의 첫 정점에 그릴 마커를 가리킨다.

**예시.**

```css
path { marker-start: url(#dot); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/marker-start](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/marker-start)

### `mask`

**역할.** 마스크 단축

지정한 영역을 가리거나 잘라 요소를 일부 또는 전부 숨긴다.

**예시.**

```css
.fade { mask: linear-gradient(black, transparent); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask)

### `mask-border`

**역할.** 마스크 테두리 단축

요소 테두리 가장자리를 따라 마스크를 만들게 한다.

**예시.**

```css
.card { mask-border: url(edge.png) 30; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-border](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-border)

### `mask-border-mode`

**역할.** 마스크 테두리 혼합

마스크 테두리에 쓰는 혼합 모드를 지정한다.

**예시.**

```css
.card { mask-border-mode: luminance; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-border-mode](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-border-mode)

### `mask-border-outset`

**역할.** 마스크 테두리 바깥 거리

요소의 마스크 테두리가 테두리 상자에서 바깥으로 나가는 거리를 지정한다.

**예시.**

```css
.card { mask-border-outset: 4px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-border-outset](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-border-outset)

### `mask-border-repeat`

**역할.** 마스크 테두리 반복

마스크 테두리의 변과 가운데 이미지를 어떻게 반복할지 지정한다.

**예시.**

```css
.card { mask-border-repeat: stretch; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-border-repeat](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-border-repeat)

### `mask-border-slice`

**역할.** 마스크 테두리 분할

`mask-border-source`로 정한 이미지를 영역으로 나눈다.

**예시.**

```css
.card { mask-border-slice: 30; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-border-slice](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-border-slice)

### `mask-border-source`

**역할.** 마스크 테두리 출처

요소의 마스크 테두리를 만들 원본 이미지를 정한다.

**예시.**

```css
.card { mask-border-source: url(edge.png); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-border-source](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-border-source)

### `mask-border-width`

**역할.** 마스크 테두리 너비

요소의 마스크 테두리 너비를 정한다.

**예시.**

```css
.card { mask-border-width: 12px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-border-width](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-border-width)

### `mask-clip`

**역할.** 마스크가 영향을 주는 영역

마스크가 영향을 주는 영역을 결정한다.

**예시.**

```css
.fade { mask-clip: content-box; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-clip](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-clip)

### `mask-composite`

**역할.** 마스크 합성

현재 마스크 레이어와 아래 마스크 레이어에 쓰는 합성 연산을 나타낸다.

**예시.**

```css
.fade { mask-composite: subtract; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-composite](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-composite)

### `mask-image`

**역할.** 마스크 이미지

요소의 마스크 레이어로 쓸 이미지를 정한다. 이미지의 투명한 부분이 요소의 일부를 숨긴다.

**예시.**

```css
.fade { mask-image: linear-gradient(black, transparent); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-image](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-image)

### `mask-mode`

**역할.** 마스크 해석 방식

마스크되는 요소에 정한다. `mask-image`가 가리키는 마스크를 휘도로 볼지 알파로 볼지 정한다.

**예시.**

```css
.fade { mask-mode: luminance; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-mode](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-mode)

### `mask-origin`

**역할.** 마스크 원점

마스크의 원점을 정한다. 마스크 위치 영역을 결정한다.

**예시.**

```css
.fade { mask-origin: content-box; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-origin](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-origin)

### `mask-position`

**역할.** 마스크 위치

`mask-origin`이 정한 위치 레이어를 기준으로 마스크의 처음 위치를 정한다.

**예시.**

```css
.fade { mask-position: center; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-position](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-position)

### `mask-repeat`

**역할.** 마스크 반복

마스크 이미지를 어떻게 반복할지 정한다.

**예시.**

```css
.fade { mask-repeat: no-repeat; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-repeat](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-repeat)

### `mask-size`

**역할.** 마스크 크기

지정한 마스크 이미지의 크기를 지정한다.

**예시.**

```css
.fade { mask-size: cover; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-size)

### `mask-type`

**역할.** SVG 마스크 타입

SVG `<mask>` 요소에 적용된다. 휘도 마스크를 쓸지 알파 마스크를 쓸지 정의한다.

**예시.**

```css
mask { mask-type: luminance; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-type](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-type)

### `math-depth`

**역할.** 수식 깊이

수학 식의 각 요소가 루트에 대해 갖는 깊이를 기술한다.

**예시.**

```css
.frac { math-depth: add(1); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/math-depth](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/math-depth)

### `math-shift`

**역할.** 위 첨자 올림

MathML 식 안의 위 첨자를 보통 높이로 올릴지 더 낮게 올릴지 나타낸다.

**예시.**

```css
.sup { math-shift: compact; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/math-shift](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/math-shift)

### `math-style`

**역할.** 수식 높이

MathML 식을 보통 높이로 그릴지 압축된 높이로 그릴지 나타낸다.

**예시.**

```css
.eq { math-style: compact; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/math-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/math-style)

### `max-block-size`

**역할.** 최대 블록 크기

블록 축에서 요소의 최대 크기를 지정한다.

**예시.**

```css
.card { max-block-size: 40rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/max-block-size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/max-block-size)

### `max-height`

**역할.** 최대 높이

요소의 최대 높이를 정한다. `height`의 사용값이 이보다 커지지 않게 한다.

**예시.**

```css
.card { max-height: 40rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/max-height](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/max-height)

### `max-inline-size`

**역할.** 최대 인라인 크기

쓰기 방향에 따라 요소 블록의 가로 또는 세로 최대 크기를 정의한다.

**예시.**

```css
.card { max-inline-size: 40rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/max-inline-size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/max-inline-size)

### `max-width`

**역할.** 최대 너비

요소의 최대 너비를 정한다. `width`의 사용값이 이보다 커지지 않게 한다.

**예시.**

```css
.card { max-width: 40rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/max-width](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/max-width)

### `min-block-size`

**역할.** 최소 블록 크기

쓰기 방향에 따라 요소 블록의 가로 또는 세로 최소 크기를 정의한다.

**예시.**

```css
.card { min-block-size: 8rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/min-block-size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/min-block-size)

### `min-height`

**역할.** 최소 높이

요소의 최소 높이를 정한다. `height`의 사용값이 이보다 작아지지 않게 한다.

**예시.**

```css
.card { min-height: 8rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/min-height](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/min-height)

### `min-inline-size`

**역할.** 최소 인라인 크기

쓰기 방향에 따라 요소 블록의 가로 또는 세로 최소 크기를 정의한다.

**예시.**

```css
.card { min-inline-size: 12rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/min-inline-size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/min-inline-size)

### `min-width`

**역할.** 최소 너비

요소의 최소 너비를 정한다. `width`의 사용값이 이보다 작아지지 않게 한다.

**예시.**

```css
.card { min-width: 12rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/min-width](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/min-width)

### `mix-blend-mode`

**역할.** 배경과 혼합

요소의 내용이 그 뒤에 그려진 내용, 즉 배경막과 어떻게 섞일지 정한다.

**예시.**

```css
.badge { mix-blend-mode: multiply; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mix-blend-mode](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mix-blend-mode)
