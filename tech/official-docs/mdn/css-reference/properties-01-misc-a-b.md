# CSS 속성: Misc, A, B

출처는 [CSS properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties)의 Alphabetical index of properties다. 이 파일은 MDN이 나눈 **Misc**, **A**, **B** 묶음이다. CSS reference 알파벳 색인에도 같은 속성이 있다.

목록으로 돌아가기: [00-index.md](00-index.md)

## Misc

### `--*`

**역할.** 사용자 정의 속성

이름이 `--`로 시작하는 속성, 예를 들어 `--example-name`은 다른 선언에서 쓸 수 있는 값을 담는 사용자 정의 속성이다. `var()`로 읽는다.

**예시.**

```css
:root { --brand: navy; }
.btn { color: var(--brand); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/--*](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/--*)

## A

### `accent-color`

**역할.** 강조 색

일부 요소가 만드는 사용자 인터페이스 컨트롤의 강조 색을 정한다.

**예시.**

```css
input { accent-color: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/accent-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/accent-color)

### `align-content`

**역할.** 교차축 공간 배분

플렉스박스의 교차축, 또는 그리드나 블록 수준 요소에서 내용 항목 사이와 주위의 공간 배분을 정한다.

**예시.**

```css
.row { align-content: center; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/align-content](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/align-content)

### `align-items`

**역할.** 자식의 교차축 정렬

모든 직접 자식의 `align-self` 값을 한꺼번에 정한다. 플렉스박스에서는 교차축 정렬, 그리드에서는 그리드 영역 안의 정렬을 제어한다.

**예시.**

```css
.row { align-items: center; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/align-items](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/align-items)

### `align-self`

**역할.** 한 항목의 정렬

그리드나 플렉스 항목의 `align-items` 값을 덮어쓴다. 그리드에서는 그리드 영역 안에서, 플렉스박스에서는 교차축에서 그 항목을 정렬한다.

**예시.**

```css
.item { align-self: end; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/align-self](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/align-self)

### `alignment-baseline`

**역할.** 기준선 정렬

상자의 텍스트와 인라인 수준 내용을 맞출 때 쓰는 기준선을 지정한다.

**예시.**

```css
 text { alignment-baseline: middle; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/alignment-baseline](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/alignment-baseline)

### `all`

**역할.** 모든 속성 초기화

`unicode-bidi`, `direction`, CSS 사용자 정의 속성을 제외한 요소의 모든 속성을 되돌리는 단축 속성이다.

**예시.**

```css
.reset { all: unset; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/all](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/all)

### `anchor-name`

**역할.** 앵커 이름

요소에 하나 이상의 앵커 이름을 주어 그 요소를 앵커 요소로 정의한다.

**예시.**

```css
.tip-target { anchor-name: --tip; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/anchor-name](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/anchor-name)

### `anchor-scope`

**역할.** 앵커 범위

위치가 정해진 요소가 앵커 요소와 연결될 수 있는 범위를 특정 하위 트리로 제한한다.

**예시.**

```css
.panel { anchor-scope: --tip; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/anchor-scope](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/anchor-scope)

### `animation`

**역할.** 애니메이션 단축

스타일 사이의 애니메이션을 적용하는 단축 속성이다. `animation-name`, `animation-duration` 등을 한꺼번에 정한다.

**예시.**

```css
.fade { animation: fade 1s ease; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation)

### `animation-composition`

**역할.** 애니메이션 합성

여러 애니메이션이 같은 속성에 동시에 영향을 줄 때 쓸 합성 연산을 지정한다.

**예시.**

```css
.fade { animation-composition: add; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-composition](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-composition)

### `animation-delay`

**역할.** 애니메이션 지연

애니메이션을 요소에 적용한 뒤 실제로 시작하기까지 기다릴 시간을 지정한다.

**예시.**

```css
.fade { animation-delay: 200ms; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-delay](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-delay)

### `animation-direction`

**역할.** 재생 방향

애니메이션을 앞으로, 뒤로, 또는 앞뒤를 번갈아 재생할지 정한다.

**예시.**

```css
.fade { animation-direction: alternate; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-direction](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-direction)

### `animation-duration`

**역할.** 한 주기 시간

애니메이션이 한 주기를 마치는 데 걸리는 시간을 정한다.

**예시.**

```css
.fade { animation-duration: 1s; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-duration](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-duration)

### `animation-fill-mode`

**역할.** 실행 전후 스타일

CSS 애니메이션이 실행되기 전과 끝난 뒤에 대상에 스타일을 어떻게 적용할지 정한다.

**예시.**

```css
.fade { animation-fill-mode: forwards; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-fill-mode](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-fill-mode)

### `animation-iteration-count`

**역할.** 반복 횟수

애니메이션 순서를 멈추기 전에 몇 번 재생할지 정한다.

**예시.**

```css
.fade { animation-iteration-count: 2; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-iteration-count](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-iteration-count)

### `animation-name`

**역할.** 키프레임 이름

요소에 적용할 애니메이션을 기술하는 `@keyframes` at-rule의 이름을 하나 이상 지정한다.

**예시.**

```css
.fade { animation-name: fade; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-name](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-name)

### `animation-play-state`

**역할.** 재생 또는 일시정지

애니메이션이 실행 중인지 일시정지인지 정한다.

**예시.**

```css
.fade { animation-play-state: paused; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-play-state](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-play-state)

### `animation-range`

**역할.** 타임라인 구간 단축

타임라인을 따라 애니메이션이 붙는 구간의 시작과 끝을 정하는 단축 속성이다.

**예시.**

```css
.fade { animation-range: entry 0% exit 100%; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-range](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-range)

### `animation-range-end`

**역할.** 구간 끝

타임라인에서 애니메이션이 끝나야 하는 지점을 정한다.

**예시.**

```css
.fade { animation-range-end: exit 100%; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-range-end](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-range-end)

### `animation-range-start`

**역할.** 구간 시작

타임라인에서 애니메이션이 시작해야 하는 지점을 정한다.

**예시.**

```css
.fade { animation-range-start: entry 0%; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-range-start](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-range-start)

### `animation-timeline`

**역할.** 진행 타임라인

CSS 애니메이션의 진행을 제어하는 데 쓸 타임라인을 지정한다.

**예시.**

```css
.fade { animation-timeline: scroll(); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline)

### `animation-timing-function`

**역할.** 진행 곡선

각 주기 동안 애니메이션이 어떻게 진행되는지 정한다.

**예시.**

```css
.fade { animation-timing-function: ease-in; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timing-function](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timing-function)

### `appearance`

**역할.** 위젯 모양

폼 컨트롤처럼 대체되는 UI 위젯 요소가 그려지는 모양을 지정한다.

**예시.**

```css
 button { appearance: none; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/appearance](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/appearance)

### `aspect-ratio`

**역할.** 가로세로 비

요소 상자의 원하는 너비 대 높이 비를 정의한다.

**예시.**

```css
 img { aspect-ratio: 16 / 9; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/aspect-ratio](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/aspect-ratio)

## B

### `backdrop-filter`

**역할.** 뒤 배경 효과

요소 뒤 영역에 흐림이나 색 이동 같은 그래픽 효과를 적용한다.

**예시.**

```css
.glass { backdrop-filter: blur(8px); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backdrop-filter](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backdrop-filter)

### `backface-visibility`

**역할.** 뒷면 표시

요소가 사용자 쪽으로 뒤집혔을 때 뒷면이 보이는지 정한다.

**예시.**

```css
.card { backface-visibility: hidden; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backface-visibility](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backface-visibility)

### `background`

**역할.** 배경 단축

색, 이미지, 원점, 크기, 반복 방식 같은 배경 속성을 한꺼번에 정한다.

**예시.**

```css
 body { background: white url(bg.png) no-repeat; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background)

### `background-attachment`

**역할.** 배경 고정

배경 이미지의 위치가 뷰포트에 고정되는지, 담는 상자와 함께 스크롤되는지 정한다.

**예시.**

```css
 body { background-attachment: fixed; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-attachment](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-attachment)

### `background-blend-mode`

**역할.** 배경 혼합

요소의 배경 이미지들이 서로, 그리고 배경색과 어떻게 섞일지 정한다.

**예시.**

```css
.hero { background-blend-mode: multiply; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-blend-mode](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-blend-mode)

### `background-clip`

**역할.** 배경이 칠해지는 상자

배경이 테두리 상자, 패딩 상자, 내용 상자 아래까지 이어지는지 정한다.

**예시.**

```css
.card { background-clip: padding-box; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-clip](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-clip)

### `background-color`

**역할.** 배경색

요소의 배경색을 정한다.

**예시.**

```css
 body { background-color: white; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-color)

### `background-image`

**역할.** 배경 이미지

요소에 배경 이미지를 하나 이상 정한다.

**예시.**

```css
.hero { background-image: url(hero.jpg); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-image](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-image)

### `background-origin`

**역할.** 배경 원점

배경의 원점을 정한다. 테두리 시작, 테두리 안쪽, 패딩 안쪽 가운데 하나다.

**예시.**

```css
.card { background-origin: content-box; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-origin](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-origin)

### `background-position`

**역할.** 배경 위치

각 배경 이미지의 처음 위치를 정한다.

**예시.**

```css
.hero { background-position: center; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-position](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-position)

### `background-position-x`

**역할.** 배경 가로 위치

각 배경 이미지의 처음 가로 위치를 정한다.

**예시.**

```css
.hero { background-position-x: 20px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-position-x](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-position-x)

### `background-position-y`

**역할.** 배경 세로 위치

각 배경 이미지의 처음 세로 위치를 정한다.

**예시.**

```css
.hero { background-position-y: 10px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-position-y](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-position-y)

### `background-repeat`

**역할.** 배경 반복

배경 이미지를 어떻게 반복할지 정한다. 가로와 세로로 반복할 수 있다.

**예시.**

```css
 body { background-repeat: no-repeat; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-repeat](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-repeat)

### `background-size`

**역할.** 배경 크기

요소의 배경 이미지 크기를 정한다. 원래 크기로 두거나, 늘리거나, 상자에 맞출 수 있다.

**예시.**

```css
.hero { background-size: cover; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-size)

### `baseline-shift`

**역할.** 기준선 이동

텍스트 요소의 dominant-baseline을 부모 텍스트 내용의 dominant-baseline에 대해 다시 위치시킨다.

**예시.**

```css
 text { baseline-shift: super; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/baseline-shift](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/baseline-shift)

### `baseline-source`

**역할.** 기준선 선택

여러 줄 상자처럼 인라인 수준 상자에 가능한 기준선이 여러 개일 때 어느 기준선을 쓸지 정의한다.

**예시.**

```css
.label { baseline-source: first; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/baseline-source](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/baseline-source)

### `block-size`

**역할.** 블록 축 크기

블록 축을 따라 요소 블록의 크기를 정의한다. 쓰기 방향이 가이면 높이에 해당한다.

**예시.**

```css
.panel { block-size: 12rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/block-size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/block-size)
