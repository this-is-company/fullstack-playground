# CSS 속성: O - P

출처는 [CSS properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties)의 Alphabetical index of properties 가운데 **O - P** 묶음이다.

목록으로 돌아가기: [00-index.md](00-index.md)

## O - P

### `object-fit`

**역할.** 대체 요소 맞춤

`<img>`나 `<video>` 같은 대체 요소의 내용을 상자에 맞게 어떻게 크기 조절할지 정한다.

**예시.**

```css
img { object-fit: cover; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/object-fit](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/object-fit)

### `object-position`

**역할.** 대체 요소 위치

선택한 대체 요소의 내용을 요소 상자 안에서 어떻게 정렬할지 지정한다.

**예시.**

```css
img { object-position: center top; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/object-position](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/object-position)

### `object-view-box`

**역할.** 대체 요소 보기 상자

대체 요소 안에 볼 수 있는 직사각형, 즉 viewbox를 정의한다. 내용의 일부만 보이게 할 수 있다.

**예시.**

```css
img { object-view-box: inset(10%); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/object-view-box](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/object-view-box)

### `offset`

**역할.** 경로 애니메이션 단축

정의한 경로를 따라 요소를 움직이는 데 필요한 속성을 모두 정한다.

**예시.**

```css
motion { offset: path('M0 0 L10 10') 50%; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/offset](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/offset)

### `offset-anchor`

**역할.** 경로 위의 기준점

`offset-path`를 따라 이동하는 요소 상자 안에서, 경로에 붙는 점을 지정한다.

**예시.**

```css
.pin { offset-anchor: center; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/offset-anchor](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/offset-anchor)

### `offset-distance`

**역할.** 경로 위 위치

`offset-path`를 따라 요소를 놓을 위치를 지정한다.

**예시.**

```css
.pin { offset-distance: 50%; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/offset-distance](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/offset-distance)

### `offset-path`

**역할.** 이동 경로

요소가 따라갈 경로를 지정하고, 그 경로 안에서 요소의 위치를 결정한다.

**예시.**

```css
.pin { offset-path: path('M 0 0 L 100 0'); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/offset-path](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/offset-path)

### `offset-position`

**역할.** 경로의 시작 위치

경로를 따라 요소의 처음 위치를 정의한다. 보통 `offset-path`와 함께 쓴다.

**예시.**

```css
.pin { offset-position: auto; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/offset-position](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/offset-position)

### `offset-rotate`

**역할.** 경로 위 방향

`offset-path`를 따라 놓일 때 요소의 방향과 회전을 정의한다.

**예시.**

```css
.pin { offset-rotate: auto; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/offset-rotate](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/offset-rotate)

### `opacity`

**역할.** 불투명도

요소의 불투명도를 정한다. 불투명도는 요소 뒤의 내용이 얼마나 가려지는지의 정도다.

**예시.**

```css
.dim { opacity: 0.6; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/opacity](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/opacity)

### `order`

**역할.** 배치 순서

플렉스나 그리드 컨테이너 안에서 항목을 배치할 순서를 정한다. 항목은 이 순서 값으로 정렬된다.

**예시.**

```css
.item { order: 2; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/order](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/order)

### `orphans`

**역할.** 페이지 끝 최소 줄

블록 컨테이너에서 페이지 아래쪽에 남아 있어야 하는 최소 줄 수를 정한다.

**예시.**

```css
p { orphans: 3; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/orphans](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/orphans)

### `outline`

**역할.** 윤곽선 단축

요소 윤곽선의 스타일, 색, 너비를 정한다. 윤곽선은 테두리 바깥에 그려지며 레이아웃을 밀지 않는다.

**예시.**

```css
:focus { outline: 2px solid #06c; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/outline](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/outline)

### `outline-color`

**역할.** 윤곽선 색

요소 윤곽선의 색을 정한다.

**예시.**

```css
:focus { outline-color: #06c; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/outline-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/outline-color)

### `outline-offset`

**역할.** 윤곽선 간격

윤곽선과 요소의 가장자리 또는 테두리 사이의 공간을 정한다.

**예시.**

```css
:focus { outline-offset: 2px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/outline-offset](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/outline-offset)

### `outline-style`

**역할.** 윤곽선 스타일

요소 윤곽선의 스타일을 정한다. 윤곽선은 요소 주위에 그려지는 선이다.

**예시.**

```css
:focus { outline-style: solid; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/outline-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/outline-style)

### `outline-width`

**역할.** 윤곽선 두께

요소 윤곽선의 두께를 정한다.

**예시.**

```css
:focus { outline-width: 2px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/outline-width](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/outline-width)

### `overflow`

**역할.** 넘침 단축

내용이 요소의 패딩 상자에 들어가지 않을 때, 즉 넘칠 때의 동작을 정한다.

**예시.**

```css
.clip { overflow: hidden; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow)

### `overflow-anchor`

**역할.** 스크롤 앵커 끄기

스크롤 위치를 내용 변화에 맞춰 조정하는 브라우저의 스크롤 앵커 동작을 끌 수 있게 한다.

**예시.**

```css
.log { overflow-anchor: none; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow-anchor](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow-anchor)

### `overflow-block`

**역할.** 블록 축 넘침

내용이 상자의 block-start와 block-end 가장자리를 넘칠 때 무엇을 보일지 정한다.

**예시.**

```css
.box { overflow-block: auto; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow-block](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow-block)

### `overflow-clip-margin`

**역할.** 자르기 여유

`overflow: clip`인 요소가 자기 경계 바깥으로 얼마나 그려질 수 있는지 결정한다.

**예시.**

```css
.box { overflow: clip; overflow-clip-margin: 8px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow-clip-margin](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow-clip-margin)

### `overflow-inline`

**역할.** 인라인 축 넘침

내용이 상자의 inline-start와 inline-end 가장자리를 넘칠 때 무엇을 보일지 정한다.

**예시.**

```css
.box { overflow-inline: auto; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow-inline](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow-inline)

### `overflow-wrap`

**역할.** 긴 단어 줄바꿈

텍스트에 적용된다. 끊기지 않는 문자열 안에 브라우저가 줄바꿈을 넣을지 정한다.

**예시.**

```css
p { overflow-wrap: anywhere; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow-wrap](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow-wrap)

### `overflow-x`

**역할.** 가로 넘침

내용이 블록 수준 요소의 왼쪽과 오른쪽 가장자리를 넘칠 때 무엇을 보일지 정한다.

**예시.**

```css
.box { overflow-x: auto; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow-x](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow-x)

### `overflow-y`

**역할.** 세로 넘침

내용이 블록 수준 요소의 위와 아래 가장자리를 넘칠 때 무엇을 보일지 정한다.

**예시.**

```css
.box { overflow-y: auto; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow-y](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow-y)

### `overlay`

**역할.** 최상위 레이어 전환

팝오버나 모달처럼 최상위 레이어에 나타나는 요소가, 최상위 레이어에서 빠져나올 때 즉시 사라지지 않게 할지 지정한다.

MDN 표시: experimental.

**예시.**

```css
[popover] { overlay: auto; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overlay](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overlay)

### `overscroll-behavior`

**역할.** 가장자리 스크롤 동작

스크롤이 스크롤 컨테이너의 가장자리에 닿았을 때 일어나는 일을 제어한다.

**예시.**

```css
.panel { overscroll-behavior: contain; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overscroll-behavior](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overscroll-behavior)

### `overscroll-behavior-block`

**역할.** 블록 축 가장자리 스크롤

스크롤 영역의 블록 방향 경계에 도달했을 때 브라우저의 동작을 정한다.

**예시.**

```css
.panel { overscroll-behavior-block: contain; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overscroll-behavior-block](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overscroll-behavior-block)

### `overscroll-behavior-inline`

**역할.** 인라인 축 가장자리 스크롤

스크롤 영역의 인라인 방향 경계에 도달했을 때 브라우저의 동작을 정한다.

**예시.**

```css
.panel { overscroll-behavior-inline: contain; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overscroll-behavior-inline](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overscroll-behavior-inline)

### `overscroll-behavior-x`

**역할.** 가로 가장자리 스크롤

스크롤 영역의 가로 경계에 도달했을 때 브라우저의 동작을 정한다.

**예시.**

```css
.panel { overscroll-behavior-x: contain; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overscroll-behavior-x](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overscroll-behavior-x)

### `overscroll-behavior-y`

**역할.** 세로 가장자리 스크롤

스크롤 영역의 세로 경계에 도달했을 때 브라우저의 동작을 정한다.

**예시.**

```css
.panel { overscroll-behavior-y: contain; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overscroll-behavior-y](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overscroll-behavior-y)

### `padding`

**역할.** 안쪽 여백 단축

요소 네 변의 패딩 영역을 한꺼번에 정한다.

**예시.**

```css
.card { padding: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding)

### `padding-block`

**역할.** 논리 블록 패딩 단축

요소의 논리 블록 시작과 끝 패딩을 정의한다.

**예시.**

```css
.card { padding-block: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-block](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-block)

### `padding-block-end`

**역할.** 논리 블록 끝 패딩

요소의 논리 block-end 패딩을 정의한다.

**예시.**

```css
.card { padding-block-end: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-block-end](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-block-end)

### `padding-block-start`

**역할.** 논리 블록 시작 패딩

요소의 논리 block-start 패딩을 정의한다.

**예시.**

```css
.card { padding-block-start: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-block-start](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-block-start)

### `padding-bottom`

**역할.** 아래 패딩

요소 아래쪽 패딩 영역의 높이를 정한다.

**예시.**

```css
.card { padding-bottom: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-bottom](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-bottom)

### `padding-inline`

**역할.** 논리 인라인 패딩 단축

요소의 논리 인라인 시작과 끝 패딩을 정의한다.

**예시.**

```css
.card { padding-inline: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-inline](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-inline)

### `padding-inline-end`

**역할.** 논리 인라인 끝 패딩

요소의 논리 inline-end 패딩을 정의한다.

**예시.**

```css
.card { padding-inline-end: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-inline-end](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-inline-end)

### `padding-inline-start`

**역할.** 논리 인라인 시작 패딩

요소의 논리 inline-start 패딩을 정의한다.

**예시.**

```css
.card { padding-inline-start: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-inline-start](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-inline-start)

### `padding-left`

**역할.** 왼쪽 패딩

요소 왼쪽 패딩 영역의 너비를 정한다.

**예시.**

```css
.card { padding-left: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-left](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-left)

### `padding-right`

**역할.** 오른쪽 패딩

요소 오른쪽 패딩 영역의 너비를 정한다.

**예시.**

```css
.card { padding-right: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-right](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-right)

### `padding-top`

**역할.** 위 패딩

요소 위쪽 패딩 영역의 높이를 정한다.

**예시.**

```css
.card { padding-top: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-top](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-top)

### `page`

**역할.** 이름 있는 페이지

`@page` 규칙으로 정의한 특정 종류의 페이지, 즉 이름 있는 페이지를 지정한다.

**예시.**

```css
.chapter { page: chapter; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/page](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/page)

### `page-break-after`

**역할.** 요소 뒤 페이지 나눔

현재 요소 뒤의 페이지 나눔을 조정한다.

MDN 표시: deprecated.

**예시.**

```css
.chapter { page-break-after: always; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/page-break-after](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/page-break-after)

### `page-break-before`

**역할.** 요소 앞 페이지 나눔

현재 요소 앞의 페이지 나눔을 조정한다.

MDN 표시: deprecated.

**예시.**

```css
.chapter { page-break-before: always; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/page-break-before](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/page-break-before)

### `page-break-inside`

**역할.** 요소 안 페이지 나눔

현재 요소 안에서의 페이지 나눔을 조정한다.

MDN 표시: deprecated.

**예시.**

```css
table { page-break-inside: avoid; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/page-break-inside](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/page-break-inside)

### `paint-order`

**역할.** 채우기·획 그리기 순서

텍스트 내용의 채우기와 획, 그리고 그리기 마커를 그리는 순서를 제어하게 한다.

**예시.**

```css
text { paint-order: stroke fill; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/paint-order](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/paint-order)

### `path-length`

**역할.** 경로 전체 길이

사용자 단위로 경로의 전체 길이를 지정한다. 이후의 경로 계산은 이 값으로 스케일된다.

MDN 표시: experimental.

**예시.**

```css
path { path-length: 100; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/path-length](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/path-length)

### `perspective`

**역할.** 원근 거리

3D로 놓인 요소에 원근을 주기 위해, z=0 평면과 사용자 사이의 거리를 결정한다.

**예시.**

```css
.scene { perspective: 600px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/perspective](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/perspective)

### `perspective-origin`

**역할.** 소실점

보는 사람이 바라보는 위치를 결정한다. 3D 배치의 소실점으로 쓰인다.

**예시.**

```css
.scene { perspective-origin: center top; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/perspective-origin](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/perspective-origin)

### `place-content`

**역할.** 내용 정렬 단축

블록 방향과 인라인 방향 모두에서 내용을 한꺼번에 정렬하게 한다.

**예시.**

```css
.grid { place-content: center; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/place-content](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/place-content)

### `place-items`

**역할.** 항목 정렬 단축

블록 방향과 인라인 방향 모두에서 항목을 동시에 정렬한다.

**예시.**

```css
.grid { place-items: center; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/place-items](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/place-items)

### `place-self`

**역할.** 한 항목 정렬 단축

개별 항목을 블록 방향과 인라인 방향 모두에서 한꺼번에 정렬하게 한다.

**예시.**

```css
.item { place-self: center; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/place-self](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/place-self)

### `pointer-events`

**역할.** 포인터 대상

특정 그래픽 요소가 어떤 상황에서 포인터 이벤트의 대상이 될 수 있는지 정한다.

**예시.**

```css
.ghost { pointer-events: none; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/pointer-events](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/pointer-events)

### `position`

**역할.** 배치 방식

문서에서 요소를 어떻게 배치할지 정한다. `top`, `right`, `bottom`, `left` 같은 속성이 최종 위치를 결정한다.

**예시.**

```css
.box { position: relative; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position)

### `position-anchor`

**역할.** 기본 앵커

위치가 정해진 요소의 기본 앵커 요소를 지정한다.

**예시.**

```css
#tip { position-anchor: --btn; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position-anchor](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position-anchor)

### `position-area`

**역할.** 앵커 기준 영역

앵커에 맞춰 배치된 요소를, 연결된 앵커 요소의 가장자리를 기준으로 놓을 수 있게 한다.

**예시.**

```css
#tip { position-area: top; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position-area](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position-area)

### `position-try`

**역할.** 대체 위치 단축

`position-try-order`와 `position-try-fallbacks` 속성에 해당한다.

**예시.**

```css
#tip { position-try: flip-block; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position-try](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position-try)

### `position-try-fallbacks`

**역할.** 대체 위치 목록

앵커 위치에 쓸 하나 이상의 대체 위치 시도 옵션 목록을 지정하게 한다.

**예시.**

```css
#tip { position-try-fallbacks: flip-block, flip-inline; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position-try-fallbacks](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position-try-fallbacks)

### `position-try-order`

**역할.** 대체 위치 우선순위

앵커에 맞춰 배치된 요소에 적용할 `position-try-fallbacks` 옵션의 우선순위를 정하게 한다.

**예시.**

```css
#tip { position-try-order: most-width; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position-try-order](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position-try-order)

### `position-visibility`

**역할.** 앵커 요소 가시성

앵커에 맞춰 배치된 요소를 조건에 따라 숨길 수 있게 한다. 예를 들어 앵커가 화면에서 벗어났을 때다.

**예시.**

```css
#tip { position-visibility: anchors-visible; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position-visibility](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position-visibility)

### `print-color-adjust`

**역할.** 인쇄 색 조정

요소의 모양을 인쇄에 맞게 최적화하기 위해 사용자 에이전트가 무엇을 해도 되는지 정한다.

**예시.**

```css
.brand { print-color-adjust: exact; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/print-color-adjust](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/print-color-adjust)
