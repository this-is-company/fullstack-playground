# CSS 속성: B - C

출처는 [CSS properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties)의 Alphabetical index of properties 가운데 **B - C** 묶음이다.

목록으로 돌아가기: [00-index.md](00-index.md)

## B - C

### `bottom`

**역할.** 아래쪽 위치

위치가 정해진 요소의 세로 위치를 정하는 데 참여한다. 이 inset 속성은 위치가 static이 아닌 요소에 영향을 준다.

**예시.**

```css
.box { position: absolute; bottom: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/bottom](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/bottom)

### `box-align`

**역할.** 옛 플렉스 정렬

요소가 내용물을 레이아웃의 수직 방향으로 어떻게 정렬할지 지정한다. 옛 플렉스박스 모델의 속성이다.

MDN 표시: deprecated, nonstandard.

**예시.**

```css
.row { box-align: center; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-align](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-align)

### `box-decoration-break`

**역할.** 조각난 상자 장식

요소가 여러 줄, 열, 페이지로 나뉠 때 각 조각을 어떻게 그릴지 지정한다.

**예시.**

```css
.note { box-decoration-break: clone; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-decoration-break](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-decoration-break)

### `box-direction`

**역할.** 옛 플렉스 방향

상자가 내용을 보통 방향(위 또는 왼쪽 가장자리부터)으로 배치할지, 반대 방향으로 배치할지 지정한다.

MDN 표시: deprecated, nonstandard.

**예시.**

```css
.row { box-direction: reverse; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-direction](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-direction)

### `box-flex`

**역할.** 옛 플렉스 증가

`-moz-box-flex`와 `-webkit-box-flex`는 옛 플렉스 상자가 담는 상자를 채우기 위해 얼마나 늘어날지 지정한다.

MDN 표시: deprecated, nonstandard.

**예시.**

```css
.item { box-flex: 1; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-flex](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-flex)

### `box-flex-group`

**역할.** 옛 플렉스 그룹

플렉스박스의 자식 요소를 플렉스 그룹에 배정한다.

MDN 표시: deprecated, nonstandard.

**예시.**

```css
.item { box-flex-group: 1; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-flex-group](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-flex-group)

### `box-lines`

**역할.** 옛 플렉스 줄

상자가 한 줄만 가질지, 여러 줄을 가질지 결정한다.

MDN 표시: deprecated, nonstandard.

**예시.**

```css
.row { box-lines: multiple; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-lines](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-lines)

### `box-ordinal-group`

**역할.** 옛 플렉스 순서

플렉스박스의 자식 요소를 순서 그룹에 배정한다.

MDN 표시: deprecated, nonstandard.

**예시.**

```css
.item { box-ordinal-group: 2; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-ordinal-group](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-ordinal-group)

### `box-orient`

**역할.** 옛 플렉스 배치 방향

요소가 내용을 가로로 배치할지 세로로 배치할지 정한다.

MDN 표시: deprecated, nonstandard.

**예시.**

```css
.row { box-orient: vertical; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-orient](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-orient)

### `box-pack`

**역할.** 옛 플렉스 주축 정렬

`-moz-box-pack`과 `-webkit-box-pack`은 옛 플렉스 상자가 내용을 주축 방향으로 어떻게 모을지 지정한다.

MDN 표시: deprecated, nonstandard.

**예시.**

```css
.row { box-pack: center; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-pack](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-pack)

### `box-shadow`

**역할.** 그림자

요소 테두리 주위에 그림자 효과를 더한다. 쉼표로 여러 효과를 지정할 수 있다.

**예시.**

```css
.card { box-shadow: 0 2px 8px #0003; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-shadow](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-shadow)

### `box-sizing`

**역할.** 너비와 높이 계산

요소의 전체 너비와 높이를 어떻게 계산할지 정한다.

**예시.**

```css
.card { box-sizing: border-box; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-sizing)

### `break-after`

**역할.** 뒤쪽 나눔

생성된 상자 뒤에서 페이지, 열, 영역 나눔이 어떻게 동작할지 정한다.

**예시.**

```css
h2 { break-after: avoid; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/break-after](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/break-after)

### `break-before`

**역할.** 앞쪽 나눔

생성된 상자 앞에서 페이지, 열, 영역 나눔이 어떻게 동작할지 정한다.

**예시.**

```css
h2 { break-before: page; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/break-before](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/break-before)

### `break-inside`

**역할.** 안쪽 나눔

생성된 상자 안에서 페이지, 열, 영역 나눔이 어떻게 동작할지 정한다.

**예시.**

```css
.card { break-inside: avoid; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/break-inside](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/break-inside)

### `caption-side`

**역할.** 캡션 위치

표의 `<caption>` 내용을 지정한 쪽에 둔다. 값은 표의 쓰기 방향에 상대적이다.

**예시.**

```css
caption { caption-side: bottom; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/caption-side](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/caption-side)

### `caret`

**역할.** 캐럿 단축

삽입 캐럿의 모양과 동작을 한 선언으로 정한다.

MDN 표시: experimental.

**예시.**

```css
input { caret: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/caret](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/caret)

### `caret-animation`

**역할.** 캐럿 깜빡임

편집 요소에 보이는 삽입 캐럿의 깜빡임을 켜거나 끈다.

MDN 표시: experimental.

**예시.**

```css
input { caret-animation: manual; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/caret-animation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/caret-animation)

### `caret-color`

**역할.** 캐럿 색

삽입 캐럿, 즉 텍스트 입력 커서의 색을 정한다.

**예시.**

```css
input { caret-color: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/caret-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/caret-color)

### `caret-shape`

**역할.** 캐럿 모양

편집 가능한 요소에 나타나는 삽입 캐럿의 모양을 정한다.

MDN 표시: experimental.

**예시.**

```css
input { caret-shape: block; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/caret-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/caret-shape)

### `clear`

**역할.** 플로트 해제

요소가 앞에 있는 플로트 요소 아래로 내려가야 하는지 정한다.

**예시.**

```css
.footer { clear: both; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/clear](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/clear)

### `clip`

**역할.** 보이는 영역

요소의 보이는 부분을 정의한다. 절대 위치로 배치된 요소에만 적용된다. 이 속성은 폐기 표시가 있다.

MDN 표시: deprecated.

**예시.**

```css
.cut { position: absolute; clip: rect(0, 40px, 40px, 0); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/clip](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/clip)

### `clip-path`

**역할.** 자르기 영역

요소의 어느 부분을 보여 줄지 정하는 자르기 영역을 만든다. 영역 밖은 보이지 않는다.

**예시.**

```css
.avatar { clip-path: circle(50%); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/clip-path](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/clip-path)

### `clip-rule`

**역할.** 클립 채움 규칙

경로의 일부가 다른 부분과 겹칠 때, 마스크 상자의 어느 픽셀이 안쪽인지 결정한다.

**예시.**

```css
path { clip-rule: evenodd; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/clip-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/clip-rule)

### `color`

**역할.** 전경색

요소 텍스트와 텍스트 장식의 전경색을 정하고, `currentColor` 값도 정한다.

**예시.**

```css
p { color: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color)

### `color-interpolation`

**역할.** SVG 색 보간

SVG에서 `<linearGradient>`와 `<radialGradient>`에 쓸 색 공간을 지정한다.

**예시.**

```css
linearGradient { color-interpolation: sRGB; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-interpolation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-interpolation)

### `color-interpolation-filters`

**역할.** SVG 필터 색 공간

SVG 필터 효과로 수행하는 이미징 연산의 색 공간을 지정한다.

**예시.**

```css
filter { color-interpolation-filters: sRGB; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-interpolation-filters](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-interpolation-filters)

### `color-scheme`

**역할.** 색 구성

요소가 편하게 그려질 수 있는 색 구성을 알린다. 사용자 에이전트는 이 정보를 폼 컨트롤 등에 쓴다.

**예시.**

```css
:root { color-scheme: light dark; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme)

### `column-count`

**역할.** 열 개수

요소의 내용을 지정한 개수의 열로 나눈다.

**예시.**

```css
.article { column-count: 2; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-count](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-count)

### `column-fill`

**역할.** 열 채움

내용을 열로 나눌 때 열을 어떻게 균형 있게 채울지 제어한다.

**예시.**

```css
.article { column-fill: balance; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-fill](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-fill)

### `column-gap`

**역할.** 열 사이 간격

다단, 플렉스, 그리드 레이아웃에서 열 사이 간격의 크기를 정한다.

**예시.**

```css
.grid { column-gap: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-gap](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-gap)

### `column-height`

**역할.** 열 높이

CSS 다단 레이아웃에서 열의 높이를 지정한다.

MDN 표시: experimental.

**예시.**

```css
.article { column-height: 20rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-height](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-height)

### `column-rule`

**역할.** 열 구분선 단축

다단 레이아웃에서 열 사이에 그리는 선의 너비, 스타일, 색을 정한다.

**예시.**

```css
.article { column-rule: 1px solid #ccc; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule)

### `column-rule-color`

**역할.** 열 구분선 색

다단, 그리드, 플렉스에서 열 사이에 그리는 선의 색을 정의한다.

**예시.**

```css
.article { column-rule-color: #ccc; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-color)

### `column-rule-style`

**역할.** 열 구분선 스타일

열 사이에 그리는 선의 스타일을 정의한다.

**예시.**

```css
.article { column-rule-style: solid; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-style)

### `column-rule-width`

**역할.** 열 구분선 너비

열 사이에 그리는 선의 너비를 정의한다.

**예시.**

```css
.article { column-rule-width: 1px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-width](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-width)

### `column-span`

**역할.** 열 가로지르기

값이 `all`이면 요소가 모든 열을 가로지르게 한다.

**예시.**

```css
h2 { column-span: all; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-span](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-span)

### `column-width`

**역할.** 이상적인 열 너비

다단 레이아웃에서 이상적인 열 너비를 정한다.

**예시.**

```css
.article { column-width: 16rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-width](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-width)

### `column-wrap`

**역할.** 넘치는 열의 줄바꿈

CSS 다단 레이아웃에서 넘치는 열이 어떻게 줄을 바꿀지 지정한다.

MDN 표시: experimental.

**예시.**

```css
.article { column-wrap: wrap; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-wrap](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-wrap)

### `columns`

**역할.** 다단 단축

요소 내용을 그릴 때 쓸 최대 열 개수와 이상적인 열 너비를 정한다.

**예시.**

```css
.article { columns: 2 16rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/columns](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/columns)

### `contain`

**역할.** 독립성 제한

요소와 그 내용이 가능한 한 문서의 나머지와 독립임을 나타낸다.

**예시.**

```css
.card { contain: layout; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/contain](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/contain)

### `contain-intrinsic-block-size`

**역할.** 대체 블록 크기

크기 제한이 걸린 요소의 레이아웃에 브라우저가 쓸 수 있는 블록 크기를 정의한다.

**예시.**

```css
.card { contain-intrinsic-block-size: 12rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/contain-intrinsic-block-size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/contain-intrinsic-block-size)

### `contain-intrinsic-height`

**역할.** 대체 높이

요소가 크기 제한을 받을 때 브라우저가 레이아웃에 쓸 수 있는 높이를 정한다.

**예시.**

```css
.card { contain-intrinsic-height: 12rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/contain-intrinsic-height](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/contain-intrinsic-height)

### `contain-intrinsic-inline-size`

**역할.** 대체 인라인 크기

크기 제한이 걸린 요소의 레이아웃에 브라우저가 쓸 수 있는 인라인 크기를 정의한다.

**예시.**

```css
.card { contain-intrinsic-inline-size: 20rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/contain-intrinsic-inline-size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/contain-intrinsic-inline-size)

### `contain-intrinsic-size`

**역할.** 대체 크기 단축

요소가 크기 제한을 받을 때 브라우저가 레이아웃에 쓸 크기를 정한다.

**예시.**

```css
.card { contain-intrinsic-size: 20rem 12rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/contain-intrinsic-size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/contain-intrinsic-size)

### `contain-intrinsic-width`

**역할.** 대체 너비

요소가 크기 제한을 받을 때 브라우저가 레이아웃에 쓸 너비를 정한다.

**예시.**

```css
.card { contain-intrinsic-width: 20rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/contain-intrinsic-width](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/contain-intrinsic-width)

### `container`

**역할.** 컨테이너 단축

요소를 쿼리 컨테이너로 만들고, 컨테이너 쿼리에 쓸 이름과 타입을 지정한다.

**예시.**

```css
.panel { container: card / inline-size; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/container](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/container)

### `container-name`

**역할.** 컨테이너 이름

컨테이너 쿼리에서 `@container` at-rule이 쓰는 쿼리 컨테이너 이름 목록을 지정한다.

**예시.**

```css
.panel { container-name: card; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/container-name](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/container-name)

### `container-type`

**역할.** 컨테이너 타입

컨테이너 쿼리에 쓰는 컨테이너 맥락의 타입을 지정한다.

**예시.**

```css
.panel { container-type: inline-size; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/container-type](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/container-type)

### `content`

**역할.** 생성 내용

내용을 생성된 값으로 바꾼다. 요소 안이나 앞뒤에 무엇을 그릴지 정의할 때 쓴다.

**예시.**

```css
.badge::before { content: "새"; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/content](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/content)

### `content-visibility`

**역할.** 내용 렌더링 제어

요소가 내용을 아예 그릴지 제어하고, 강한 컨테인먼트도 적용한다.

**예시.**

```css
.offscreen { content-visibility: auto; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/content-visibility](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/content-visibility)

### `corner-block-end-shape`

**역할.** 블록 끝 모서리 모양

상자의 block-end 가장자리에 있는 두 모서리의 모양을 `border-radius` 영역 안에서 지정한다.

**예시.**

```css
.card { corner-block-end-shape: scoop; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-block-end-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-block-end-shape)

### `corner-block-start-shape`

**역할.** 블록 시작 모서리 모양

상자의 block-start 가장자리에 있는 두 모서리의 모양을 지정한다.

**예시.**

```css
.card { corner-block-start-shape: scoop; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-block-start-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-block-start-shape)

### `corner-bottom-left-shape`

**역할.** 아래 왼쪽 모서리 모양

상자의 아래 왼쪽 모서리 모양을 `border-radius` 영역 안에서 지정한다.

**예시.**

```css
.card { corner-bottom-left-shape: scoop; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-bottom-left-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-bottom-left-shape)

### `corner-bottom-right-shape`

**역할.** 아래 오른쪽 모서리 모양

상자의 아래 오른쪽 모서리 모양을 지정한다.

**예시.**

```css
.card { corner-bottom-right-shape: scoop; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-bottom-right-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-bottom-right-shape)

### `corner-bottom-shape`

**역할.** 아래쪽 모서리 모양

상자의 아래 가장자리에 있는 두 모서리의 모양을 지정한다.

**예시.**

```css
.card { corner-bottom-shape: scoop; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-bottom-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-bottom-shape)

### `corner-end-end-shape`

**역할.** 논리 end-end 모서리 모양

상자의 block-end이면서 inline-end인 모서리 모양을 지정한다.

**예시.**

```css
.card { corner-end-end-shape: scoop; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-end-end-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-end-end-shape)

### `corner-end-start-shape`

**역할.** 논리 end-start 모서리 모양

상자의 block-end이면서 inline-start인 모서리 모양을 지정한다.

**예시.**

```css
.card { corner-end-start-shape: scoop; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-end-start-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-end-start-shape)

### `corner-inline-end-shape`

**역할.** 인라인 끝 모서리 모양

상자의 inline-end 가장자리에 있는 두 모서리의 모양을 지정한다.

**예시.**

```css
.card { corner-inline-end-shape: scoop; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-inline-end-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-inline-end-shape)

### `corner-inline-start-shape`

**역할.** 인라인 시작 모서리 모양

상자의 inline-start 가장자리에 있는 두 모서리의 모양을 지정한다.

**예시.**

```css
.card { corner-inline-start-shape: scoop; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-inline-start-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-inline-start-shape)

### `corner-left-shape`

**역할.** 왼쪽 모서리 모양

상자의 왼쪽 가장자리에 있는 두 모서리의 모양을 지정한다.

**예시.**

```css
.card { corner-left-shape: scoop; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-left-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-left-shape)

### `corner-right-shape`

**역할.** 오른쪽 모서리 모양

상자의 오른쪽 가장자리에 있는 두 모서리의 모양을 지정한다.

**예시.**

```css
.card { corner-right-shape: scoop; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-right-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-right-shape)

### `corner-shape`

**역할.** 모서리 모양 단축

상자의 모서리 모양을 `border-radius`가 정한 영역 안에서 지정한다.

**예시.**

```css
.card { corner-shape: scoop; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-shape)

### `corner-start-end-shape`

**역할.** 논리 start-end 모서리 모양

상자의 block-start이면서 inline-end인 모서리 모양을 지정한다.

**예시.**

```css
.card { corner-start-end-shape: scoop; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-start-end-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-start-end-shape)

### `corner-start-start-shape`

**역할.** 논리 start-start 모서리 모양

상자의 block-start이면서 inline-start인 모서리 모양을 지정한다.

**예시.**

```css
.card { corner-start-start-shape: scoop; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-start-start-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-start-start-shape)

### `corner-top-left-shape`

**역할.** 위 왼쪽 모서리 모양

상자의 위 왼쪽 모서리 모양을 지정한다.

**예시.**

```css
.card { corner-top-left-shape: scoop; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-top-left-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-top-left-shape)

### `corner-top-right-shape`

**역할.** 위 오른쪽 모서리 모양

상자의 위 오른쪽 모서리 모양을 지정한다.

**예시.**

```css
.card { corner-top-right-shape: scoop; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-top-right-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-top-right-shape)

### `corner-top-shape`

**역할.** 위쪽 모서리 모양

상자의 위 가장자리에 있는 두 모서리의 모양을 지정한다.

**예시.**

```css
.card { corner-top-shape: scoop; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-top-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-top-shape)

### `counter-increment`

**역할.** 카운터 증감

이름 있는 CSS 카운터의 값을 지정한 만큼 늘리거나 줄인다.

**예시.**

```css
li { counter-increment: item; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/counter-increment](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/counter-increment)

### `counter-reset`

**역할.** 카운터 만들기

이름 있는 CSS 카운터를 만들고 값을 초기화한다. 일반 카운터와 역방향 카운터를 만들 수 있다.

**예시.**

```css
ol { counter-reset: item; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/counter-reset](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/counter-reset)

### `counter-set`

**역할.** 카운터 값 지정

요소의 CSS 카운터를 주어진 값으로 정한다.

**예시.**

```css
li { counter-set: item 4; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/counter-set](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/counter-set)

### `cursor`

**역할.** 마우스 커서

마우스 포인터가 요소 위에 있을 때 보여 줄 커서를 정한다.

**예시.**

```css
button { cursor: pointer; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/cursor](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/cursor)

### `cx`

**역할.** SVG 원의 x 중심

SVG `<circle>` 또는 `<ellipse>`의 x축 중심점을 정의한다. 있으면 요소의 `cx` 속성을 덮어쓴다.

**예시.**

```css
circle { cx: 40px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/cx](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/cx)

### `cy`

**역할.** SVG 원의 y 중심

SVG `<circle>` 또는 `<ellipse>`의 y축 중심점을 정의한다. 있으면 요소의 `cy` 속성을 덮어쓴다.

**예시.**

```css
circle { cy: 40px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/cy](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/cy)
