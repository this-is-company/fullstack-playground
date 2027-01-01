# CSS 속성: Q - S

출처는 [CSS properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties)의 Alphabetical index of properties 가운데 **Q - S** 묶음이다.

목록으로 돌아가기: [00-index.md](00-index.md)

## Q - S

### `quotes`

**역할.** 인용 부호

브라우저가 `open-quote`와 `close-quote` 키워드에 쓰는 인용 부호를 정한다.

**예시.**

```css
q { quotes: "\201C" "\201D"; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/quotes](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/quotes)

### `r`

**역할.** 원 반지름

원의 반지름을 정의한다. SVG `<circle>` 요소에만 쓸 수 있다. 있으면 요소의 `r` 속성을 덮어쓴다.

**예시.**

```css
circle { r: 10; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/r](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/r)

### `reading-flow`

**역할.** 읽기 순서

블록, 플렉스, 그리드 배치에서 자식 요소를 읽는 순서를 바꿀 수 있게 한다.

MDN 표시: experimental.

**예시.**

```css
.grid { reading-flow: grid-rows; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/reading-flow](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/reading-flow)

### `reading-order`

**역할.** 한 항목의 읽기 순서

읽기 흐름 컨테이너의 자식이 형제에 비해 어떤 순서로 읽힐지 바꾸게 한다.

MDN 표시: experimental.

**예시.**

```css
.item { reading-order: 2; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/reading-order](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/reading-order)

### `resize`

**역할.** 크기 조절 핸들

요소의 크기를 조절할 수 있는지, 할 수 있다면 어느 방향인지 정한다.

**예시.**

```css
textarea { resize: vertical; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/resize](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/resize)

### `right`

**역할.** 오른쪽 위치

위치가 정해진 요소의 가로 위치를 지정하는 데 참여한다.

**예시.**

```css
.box { position: absolute; right: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/right](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/right)

### `rotate`

**역할.** 개별 회전

`transform` 속성과 독립적으로 회전 변환을 지정하게 한다.

**예시.**

```css
.card { rotate: 8deg; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rotate](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rotate)

### `row-gap`

**역할.** 행 간격

다단, 플렉스, 그리드에서 요소의 행 사이 간격, 즉 거터의 크기를 정한다.

**예시.**

```css
.grid { row-gap: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-gap](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-gap)

### `ruby-align`

**역할.** 루비 정렬

서로 다른 루비 요소를 바탕 글자 위에 어떻게 나눌지 정의한다.

**예시.**

```css
ruby { ruby-align: center; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/ruby-align](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/ruby-align)

### `ruby-overhang`

**역할.** 루비 넘침

`<ruby>` 주석이 주변 텍스트 위로 넘쳐도 되는지 지정한다.

**예시.**

```css
ruby { ruby-overhang: auto; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/ruby-overhang](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/ruby-overhang)

### `ruby-position`

**역할.** 루비 위치

바탕 요소에 대한 루비 요소의 위치를 정의한다. 위나 아래에 둘 수 있다.

**예시.**

```css
ruby { ruby-position: over; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/ruby-position](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/ruby-position)

### `rx`

**역할.** 가로 반지름

SVG `<ellipse>`의 x축 반지름과, 모서리 곡선의 가로 반지름을 정의한다.

**예시.**

```css
ellipse { rx: 20; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rx](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rx)

### `ry`

**역할.** 세로 반지름

SVG `<ellipse>`의 y축 반지름과, 모서리 곡선의 세로 반지름을 정의한다.

**예시.**

```css
ellipse { ry: 12; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/ry](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/ry)

### `scale`

**역할.** 개별 확대

`transform` 속성과 독립적으로 크기 변환을 지정하게 한다.

**예시.**

```css
.card { scale: 1.05; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scale](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scale)

### `scroll-behavior`

**역할.** 스크롤 동작

탐색이나 CSSOM 스크롤 API로 스크롤이 시작될 때, 스크롤 상자의 동작을 정한다.

**예시.**

```css
html { scroll-behavior: smooth; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-behavior](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-behavior)

### `scroll-initial-target`

**역할.** 처음 스냅 대상

조상 스크롤 컨테이너가 처음 스크롤될 때 스냅 대상이 될 수 있는 요소를 정의하게 한다.

MDN 표시: experimental.

**예시.**

```css
.slide { scroll-initial-target: nearest; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-initial-target](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-initial-target)

### `scroll-margin`

**역할.** 스크롤 여백 단축

요소의 스크롤 여백을 한꺼번에 정한다. 값은 `margin` 단축과 비슷하게 배정한다.

**예시.**

```css
.target { scroll-margin: 2rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin)

### `scroll-margin-block`

**역할.** 블록 방향 스크롤 여백

블록 차원에서 요소의 스크롤 여백을 정한다.

**예시.**

```css
.target { scroll-margin-block: 2rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin-block](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin-block)

### `scroll-margin-block-end`

**역할.** 블록 끝 스크롤 여백

이 상자를 스냅할 때 쓰는 스크롤 스냅 영역의 block-end 여백을 정의한다.

**예시.**

```css
.target { scroll-margin-block-end: 2rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin-block-end](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin-block-end)

### `scroll-margin-block-start`

**역할.** 블록 시작 스크롤 여백

이 상자를 스냅할 때 쓰는 스크롤 스냅 영역의 block-start 여백을 정의한다.

**예시.**

```css
.target { scroll-margin-block-start: 2rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin-block-start](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin-block-start)

### `scroll-margin-bottom`

**역할.** 아래 스크롤 여백

이 상자를 스냅할 때 쓰는 스크롤 스냅 영역의 아래 여백을 정의한다.

**예시.**

```css
.target { scroll-margin-bottom: 2rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin-bottom](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin-bottom)

### `scroll-margin-inline`

**역할.** 인라인 방향 스크롤 여백

인라인 차원에서 요소의 스크롤 여백을 정한다.

**예시.**

```css
.target { scroll-margin-inline: 2rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin-inline](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin-inline)

### `scroll-margin-inline-end`

**역할.** 인라인 끝 스크롤 여백

이 상자를 스냅할 때 쓰는 스크롤 스냅 영역의 inline-end 여백을 정의한다.

**예시.**

```css
.target { scroll-margin-inline-end: 2rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin-inline-end](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin-inline-end)

### `scroll-margin-inline-start`

**역할.** 인라인 시작 스크롤 여백

이 상자를 스냅할 때 쓰는 스크롤 스냅 영역의 inline-start 여백을 정의한다.

**예시.**

```css
.target { scroll-margin-inline-start: 2rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin-inline-start](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin-inline-start)

### `scroll-margin-left`

**역할.** 왼쪽 스크롤 여백

이 상자를 스냅할 때 쓰는 스크롤 스냅 영역의 왼쪽 여백을 정의한다.

**예시.**

```css
.target { scroll-margin-left: 2rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin-left](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin-left)

### `scroll-margin-right`

**역할.** 오른쪽 스크롤 여백

이 상자를 스냅할 때 쓰는 스크롤 스냅 영역의 오른쪽 여백을 정의한다.

**예시.**

```css
.target { scroll-margin-right: 2rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin-right](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin-right)

### `scroll-margin-top`

**역할.** 위 스크롤 여백

이 상자를 스냅할 때 쓰는 스크롤 스냅 영역의 위 여백을 정의한다.

**예시.**

```css
.target { scroll-margin-top: 2rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin-top](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin-top)

### `scroll-marker-group`

**역할.** 스크롤 마커 그룹

스크롤 컨테이너 요소가 `::scroll-marker-group` 의사 요소를 갖는지 제어한다.

MDN 표시: experimental.

**예시.**

```css
.carousel { scroll-marker-group: after; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-marker-group](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-marker-group)

### `scroll-padding`

**역할.** 스크롤 패딩 단축

요소 네 변의 스크롤 패딩을 한꺼번에 정한다. 스크롤포트의 최적 보기 영역 가장자리에서 안쪽으로의 오프셋을 지정한다.

**예시.**

```css
.scroller { scroll-padding: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding)

### `scroll-padding-block`

**역할.** 블록 방향 스크롤 패딩

블록 차원에서 요소의 스크롤 패딩을 정한다.

**예시.**

```css
.scroller { scroll-padding-block: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding-block](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding-block)

### `scroll-padding-block-end`

**역할.** 블록 끝 스크롤 패딩

스크롤포트 최적 보기 영역의 block-end 가장자리 오프셋을 정의한다.

**예시.**

```css
.scroller { scroll-padding-block-end: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding-block-end](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding-block-end)

### `scroll-padding-block-start`

**역할.** 블록 시작 스크롤 패딩

스크롤포트 최적 보기 영역의 block-start 가장자리 오프셋을 정의한다.

**예시.**

```css
.scroller { scroll-padding-block-start: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding-block-start](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding-block-start)

### `scroll-padding-bottom`

**역할.** 아래 스크롤 패딩

스크롤포트 최적 보기 영역의 아래쪽 오프셋을 정의한다.

**예시.**

```css
.scroller { scroll-padding-bottom: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding-bottom](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding-bottom)

### `scroll-padding-inline`

**역할.** 인라인 방향 스크롤 패딩

인라인 차원에서 요소의 스크롤 패딩을 정한다.

**예시.**

```css
.scroller { scroll-padding-inline: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding-inline](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding-inline)

### `scroll-padding-inline-end`

**역할.** 인라인 끝 스크롤 패딩

스크롤포트 최적 보기 영역의 inline-end 가장자리 오프셋을 정의한다.

**예시.**

```css
.scroller { scroll-padding-inline-end: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding-inline-end](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding-inline-end)

### `scroll-padding-inline-start`

**역할.** 인라인 시작 스크롤 패딩

스크롤포트 최적 보기 영역의 inline-start 가장자리 오프셋을 정의한다.

**예시.**

```css
.scroller { scroll-padding-inline-start: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding-inline-start](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding-inline-start)

### `scroll-padding-left`

**역할.** 왼쪽 스크롤 패딩

스크롤포트 최적 보기 영역의 왼쪽 오프셋을 정의한다.

**예시.**

```css
.scroller { scroll-padding-left: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding-left](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding-left)

### `scroll-padding-right`

**역할.** 오른쪽 스크롤 패딩

스크롤포트 최적 보기 영역의 오른쪽 오프셋을 정의한다.

**예시.**

```css
.scroller { scroll-padding-right: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding-right](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding-right)

### `scroll-padding-top`

**역할.** 위 스크롤 패딩

스크롤포트 최적 보기 영역의 위쪽 오프셋을 정의한다.

**예시.**

```css
.scroller { scroll-padding-top: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding-top](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding-top)

### `scroll-snap-align`

**역할.** 스냅 정렬

상자의 스냅 위치를 스냅 영역의 정렬로 지정한다.

**예시.**

```css
.slide { scroll-snap-align: start; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-snap-align](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-snap-align)

### `scroll-snap-stop`

**역할.** 스냅 건너뛰기

스크롤 컨테이너가 가능한 스냅 위치를 지나쳐도 되는지 정의한다.

**예시.**

```css
.slide { scroll-snap-stop: always; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-snap-stop](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-snap-stop)

### `scroll-snap-type`

**역할.** 스냅 종류

스크롤 컨테이너에 정한다. 스크롤 스냅의 방향과 엄격함을 정해 스냅을 켠다.

**예시.**

```css
.scroller { scroll-snap-type: x mandatory; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-snap-type](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-snap-type)

### `scroll-target-group`

**역할.** 스크롤 대상 그룹

요소가 스크롤 마커 그룹 컨테이너인지 지정한다.

MDN 표시: experimental.

**예시.**

```css
.tabs { scroll-target-group: auto; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-target-group](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-target-group)

### `scroll-timeline`

**역할.** 스크롤 타임라인 단축

이름 있는 스크롤 진행 타임라인을 정의한다. 스크롤 가능한 요소를 스크롤하면 타임라인이 진행된다.

**예시.**

```css
.scroller { scroll-timeline: --page block; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-timeline](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-timeline)

### `scroll-timeline-axis`

**역할.** 스크롤 타임라인 축

타임라인 진행에 쓸 스크롤바 방향을 지정한다.

**예시.**

```css
.scroller { scroll-timeline-axis: block; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-timeline-axis](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-timeline-axis)

### `scroll-timeline-name`

**역할.** 스크롤 타임라인 이름

이름 있는 스크롤 진행 타임라인의 이름을 정의한다.

**예시.**

```css
.scroller { scroll-timeline-name: --page; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-timeline-name](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-timeline-name)

### `scrollbar-color`

**역할.** 스크롤바 색

스크롤바 트랙과 손잡이의 색을 정한다.

**예시.**

```css
.scroller { scrollbar-color: #888 #eee; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scrollbar-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scrollbar-color)

### `scrollbar-gutter`

**역할.** 스크롤바 자리

작성자가 스크롤바를 위한 공간을 미리 확보하게 한다. 스크롤바가 나타날 때의 원치 않는 배치 변화를 막는다.

**예시.**

```css
.scroller { scrollbar-gutter: stable; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scrollbar-gutter](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scrollbar-gutter)

### `scrollbar-width`

**역할.** 스크롤바 두께

스크롤바가 보일 때 작성자가 원하는 스크롤바 두께를 정하게 한다.

**예시.**

```css
.scroller { scrollbar-width: thin; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scrollbar-width](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scrollbar-width)

### `shape-image-threshold`

**역할.** 모양 알파 임계값

이미지를 모양으로 쓸 때 모양을 추출하는 알파 채널 임계값을 정한다.

**예시.**

```css
.float { shape-image-threshold: 0.5; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/shape-image-threshold](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/shape-image-threshold)

### `shape-margin`

**역할.** 모양 바깥 여백

`shape-outside`로 만든 CSS 모양에 여백을 정한다.

**예시.**

```css
.float { shape-margin: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/shape-margin](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/shape-margin)

### `shape-outside`

**역할.** 바깥 모양

인접한 인라인 내용이 감싸야 할 모양을 정의한다. 직사각형이 아닐 수 있다.

**예시.**

```css
.float { shape-outside: circle(50%); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/shape-outside](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/shape-outside)

### `shape-rendering`

**역할.** 도형 렌더링 힌트

원이나 경로 같은 도형을 그릴 때 렌더러가 어떤 절충을 할지에 대한 힌트를 준다.

**예시.**

```css
path { shape-rendering: geometricPrecision; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/shape-rendering](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/shape-rendering)

### `speak-as`

**역할.** 음성 읽기 방식

HTML 내용을 어떻게 말할지 정의한다. 하나에서 세 개의 열거 키워드가 방식을 결정한다.

MDN 표시: experimental.

**예시.**

```css
.note { speak-as: spell-out; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/speak-as](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/speak-as)

### `stop-color`

**역할.** 그라데이션 정지 색

SVG 그라데이션 안의 `<stop>` 요소에 쓸 색을 정의한다. 있으면 요소의 `stop-color` 속성을 덮어쓴다.

**예시.**

```css
stop { stop-color: #06c; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/stop-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/stop-color)

### `stop-opacity`

**역할.** 그라데이션 정지 불투명도

SVG 그라데이션 안의 `<stop>` 요소에서 해당 색 정지의 불투명도를 정의한다.

**예시.**

```css
stop { stop-opacity: 0.5; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/stop-opacity](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/stop-opacity)

### `stroke`

**역할.** SVG 획

요소의 획을 그릴 색이나 SVG 페인트 서버를 정의한다. 따라서 획은 SVG 도형과 텍스트에만 효과가 있다.

**예시.**

```css
path { stroke: #222; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/stroke](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/stroke)

### `stroke-dasharray`

**역할.** 획 점선 패턴

SVG 도형의 획을 그릴 때 쓰는 대시와 간격의 패턴을 정의한다.

**예시.**

```css
path { stroke-dasharray: 4 2; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/stroke-dasharray](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/stroke-dasharray)

### `stroke-dashoffset`

**역할.** 획 점선 시작점

SVG 요소 획의 대시 패턴을 그리기 시작하는 위치의 오프셋을 정의한다.

**예시.**

```css
path { stroke-dashoffset: 2; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/stroke-dashoffset](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/stroke-dashoffset)

### `stroke-linecap`

**역할.** 획 끝 모양

SVG 요소의 닫히지 않은 획에서, 열린 하위 경로의 끝에 쓸 모양을 정의한다.

**예시.**

```css
path { stroke-linecap: round; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/stroke-linecap](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/stroke-linecap)

### `stroke-linejoin`

**역할.** 획 모서리 모양

SVG 요소의 획 경로 모서리에 쓸 모양을 정의한다.

**예시.**

```css
path { stroke-linejoin: round; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/stroke-linejoin](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/stroke-linejoin)

### `stroke-miterlimit`

**역할.** 마이터 한계

모서리의 모양이 `miter`일 때, 마이터 길이와 `stroke-width`의 비율에 대한 한계를 정의한다.

**예시.**

```css
path { stroke-miterlimit: 4; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/stroke-miterlimit](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/stroke-miterlimit)

### `stroke-opacity`

**역할.** 획 불투명도

SVG 도형 획의 불투명도를 정의한다. 효과는 `opacity`와 같다.

**예시.**

```css
path { stroke-opacity: 0.5; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/stroke-opacity](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/stroke-opacity)

### `stroke-width`

**역할.** 획 너비

SVG 도형에 적용하는 획의 너비를 정의한다. 있으면 요소의 속성을 덮어쓴다.

**예시.**

```css
path { stroke-width: 2; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/stroke-width](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/stroke-width)
