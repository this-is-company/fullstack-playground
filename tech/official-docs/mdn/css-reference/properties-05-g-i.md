# CSS 속성: G - I

출처는 [CSS properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties)의 Alphabetical index of properties 가운데 **G - I** 묶음이다.

목록으로 돌아가기: [00-index.md](00-index.md)

## G - I

### `gap`

**역할.** 행과 열 간격 단축

다단, 플렉스, 그리드에서 행과 열 사이의 간격, 즉 거터를 정한다.

**예시.**

```css
.grid { gap: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/gap](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/gap)

### `grid`

**역할.** 그리드 단축

명시적 그리드와 암시적 그리드 속성을 한 선언으로 정한다.

**예시.**

```css
.grid { grid: auto / 1fr 1fr; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid)

### `grid-area`

**역할.** 그리드 영역 단축

그리드 항목의 크기와 위치를 선, 구간, 또는 영역 이름으로 지정한다.

**예시.**

```css
.item { grid-area: header; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-area](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-area)

### `grid-auto-columns`

**역할.** 암시적 열 크기

암시적으로 만들어지는 그리드 열 트랙 또는 트랙 패턴의 크기를 지정한다.

**예시.**

```css
.grid { grid-auto-columns: 8rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-auto-columns](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-auto-columns)

### `grid-auto-flow`

**역할.** 자동 배치

자동 배치 알고리즘이 어떻게 동작할지 제어한다. 자동으로 놓이는 항목이 행으로 흐를지 열로 흐를지 지정한다.

**예시.**

```css
.grid { grid-auto-flow: dense; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-auto-flow](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-auto-flow)

### `grid-auto-rows`

**역할.** 암시적 행 크기

암시적으로 만들어지는 그리드 행 트랙 또는 트랙 패턴의 크기를 지정한다.

**예시.**

```css
.grid { grid-auto-rows: minmax(4rem, auto); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-auto-rows](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-auto-rows)

### `grid-column`

**역할.** 그리드 열 단축

그리드 열 안에서 항목의 크기와 위치를 지정한다.

**예시.**

```css
.item { grid-column: 1 / 3; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-column](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-column)

### `grid-column-end`

**역할.** 그리드 열 끝

그리드 열 안에서 항목의 끝 위치를 지정한다.

**예시.**

```css
.item { grid-column-end: 3; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-column-end](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-column-end)

### `grid-column-start`

**역할.** 그리드 열 시작

그리드 열 안에서 항목의 시작 위치를 지정한다.

**예시.**

```css
.item { grid-column-start: 1; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-column-start](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-column-start)

### `grid-row`

**역할.** 그리드 행 단축

그리드 행 안에서 항목의 크기와 위치를 지정한다.

**예시.**

```css
.item { grid-row: 1 / 2; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-row](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-row)

### `grid-row-end`

**역할.** 그리드 행 끝

그리드 행 안에서 항목의 끝 위치를 지정한다.

**예시.**

```css
.item { grid-row-end: 2; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-row-end](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-row-end)

### `grid-row-start`

**역할.** 그리드 행 시작

그리드 행 안에서 항목의 시작 위치를 지정한다.

**예시.**

```css
.item { grid-row-start: 1; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-row-start](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-row-start)

### `grid-template`

**역할.** 그리드 템플릿 단축

그리드 열, 그리드 행, 그리드 영역을 지정한다.

**예시.**

```css
.grid { grid-template: "a a" / 1fr 1fr; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-template](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-template)

### `grid-template-areas`

**역할.** 이름 있는 그리드 영역

이름 있는 그리드 영역을 지정한다. 그리드의 칸을 만들고 이름을 배정한다.

**예시.**

```css
.grid { grid-template-areas: "head head" "nav main"; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-template-areas](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-template-areas)

### `grid-template-columns`

**역할.** 그리드 열 정의

그리드 열의 선 이름과 트랙 크기 함수를 정의한다.

**예시.**

```css
.grid { grid-template-columns: 12rem 1fr; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-template-columns](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-template-columns)

### `grid-template-rows`

**역할.** 그리드 행 정의

그리드 행의 선 이름과 트랙 크기 함수를 정의한다.

**예시.**

```css
.grid { grid-template-rows: auto 1fr; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-template-rows](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-template-rows)

### `hanging-punctuation`

**역할.** 매달린 문장 부호

문장 부호를 줄의 시작이나 끝에 매달지 지정한다.

**예시.**

```css
p { hanging-punctuation: first; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/hanging-punctuation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/hanging-punctuation)

### `height`

**역할.** 높이

요소의 높이를 지정한다. 기본값은 내용 상자의 높이를 정의한다.

**예시.**

```css
.card { height: 12rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/height](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/height)

### `hyphenate-character`

**역할.** 하이픈 문자

하이픈으로 줄이 나뉘기 전, 줄 끝에 쓸 문자나 문자열을 정한다.

**예시.**

```css
p { hyphenate-character: "-"; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/hyphenate-character](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/hyphenate-character)

### `hyphenate-limit-chars`

**역할.** 하이픈 단어 길이

단어에 하이픈을 허용할 최소 길이와, 하이픈 앞뒤에 남아야 하는 최소 글자 수를 지정한다.

**예시.**

```css
p { hyphenate-limit-chars: 6 3 2; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/hyphenate-limit-chars](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/hyphenate-limit-chars)

### `hyphenate-limit-lines`

**역할.** 연속 하이픈 줄

요소 안에서 하이픈으로 이어지는 줄의 최대 개수를 지정한다.

MDN 표시: experimental.

**예시.**

```css
p { hyphenate-limit-lines: 2; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/hyphenate-limit-lines](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/hyphenate-limit-lines)

### `hyphens`

**역할.** 하이픈 규칙

텍스트가 여러 줄로 넘어갈 때 단어를 어떻게 하이픈으로 나눌지 지정한다.

**예시.**

```css
p { hyphens: auto; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/hyphens](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/hyphens)

### `image-orientation`

**역할.** 이미지 방향 보정

이미지의 방향에 대해 레이아웃과 무관한 보정을 지정한다.

**예시.**

```css
img { image-orientation: from-image; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/image-orientation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/image-orientation)

### `image-rendering`

**역할.** 이미지 확대 알고리즘

이미지 크기 조절 알고리즘을 정한다. 요소 자체와 그 안의 이미지에 적용된다.

**예시.**

```css
img { image-rendering: pixelated; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/image-rendering](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/image-rendering)

### `image-resolution`

**역할.** 이미지 고유 해상도

요소 안이나 위에 쓰이는 모든 래스터 이미지의 고유 해상도를 지정한다.

MDN 표시: experimental.

**예시.**

```css
img { image-resolution: 2dppx; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/image-resolution](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/image-resolution)

### `initial-letter`

**역할.** 첫 글자 크기

내려간, 올라간, 가라앉은 첫 글자의 크기와 가라앉는 정도를 정한다.

**예시.**

```css
p::first-letter { initial-letter: 3; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/initial-letter](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/initial-letter)

### `inline-size`

**역할.** 인라인 축 크기

인라인 축을 따라 요소 블록의 크기를 정의한다. 가로 쓰기에서는 너비에 해당한다.

**예시.**

```css
.card { inline-size: 20rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/inline-size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/inline-size)

### `inset`

**역할.** 위치 오프셋 단축

`top`, `right`, `bottom`, `left`에 해당한다. 위치가 정해진 요소에 같은 방식으로 영향을 준다.

**예시.**

```css
.box { position: absolute; inset: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/inset](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/inset)

### `inset-block`

**역할.** 논리 블록 오프셋 단축

요소의 논리 블록 시작과 끝 오프셋을 정의한다.

**예시.**

```css
.box { position: absolute; inset-block: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/inset-block](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/inset-block)

### `inset-block-end`

**역할.** 논리 블록 끝 오프셋

요소의 논리 block-end 오프셋을 정의한다. 쓰기 방향에 따라 물리적 오프셋으로 대응된다.

**예시.**

```css
.box { position: absolute; inset-block-end: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/inset-block-end](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/inset-block-end)

### `inset-block-start`

**역할.** 논리 블록 시작 오프셋

요소의 논리 block-start 오프셋을 정의한다.

**예시.**

```css
.box { position: absolute; inset-block-start: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/inset-block-start](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/inset-block-start)

### `inset-inline`

**역할.** 논리 인라인 오프셋 단축

인라인 방향에서 요소의 논리 시작과 끝 오프셋을 정의한다.

**예시.**

```css
.box { position: absolute; inset-inline: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/inset-inline](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/inset-inline)

### `inset-inline-end`

**역할.** 논리 인라인 끝 오프셋

요소의 논리 inline-end 오프셋을 정의한다.

**예시.**

```css
.box { position: absolute; inset-inline-end: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/inset-inline-end](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/inset-inline-end)

### `inset-inline-start`

**역할.** 논리 인라인 시작 오프셋

요소의 논리 inline-start 오프셋을 정의한다.

**예시.**

```css
.box { position: absolute; inset-inline-start: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/inset-inline-start](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/inset-inline-start)

### `interactivity`

**역할.** 비활성 여부

요소와 그 자손 노드를 inert로 둘지 지정한다.

MDN 표시: experimental.

**예시.**

```css
.dialog-back { interactivity: inert; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/interactivity](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/interactivity)

### `interest-delay`

**역할.** 관심 표시 지연 단축

사용자가 interest invoker 요소에 관심을 보이거나 잃는 것과, 관심 대상이 반응하는 사이의 지연을 지정한다.

MDN 표시: experimental.

**예시.**

```css
.menu { interest-delay: 200ms; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/interest-delay](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/interest-delay)

### `interest-delay-end`

**역할.** 관심 종료 지연

사용자가 관심을 잃은 뒤 관심 대상이 반응하기까지의 지연을 지정한다.

MDN 표시: experimental.

**예시.**

```css
.menu { interest-delay-end: 200ms; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/interest-delay-end](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/interest-delay-end)

### `interest-delay-start`

**역할.** 관심 시작 지연

사용자가 관심을 보인 뒤 관심 대상이 반응하기까지의 지연을 지정한다.

MDN 표시: experimental.

**예시.**

```css
.menu { interest-delay-start: 200ms; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/interest-delay-start](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/interest-delay-start)

### `interpolate-size`

**역할.** 고유 크기 보간

`<length-percentage>`와 고유 크기 값 사이의 애니메이션과 전환을 켜게 한다.

MDN 표시: experimental.

**예시.**

```css
:root { interpolate-size: allow-keywords; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/interpolate-size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/interpolate-size)

### `isolation`

**역할.** 쌓임 맥락 격리

요소가 새 쌓임 맥락을 만들어야 하는지 결정한다.

**예시.**

```css
.card { isolation: isolate; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/isolation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/isolation)
