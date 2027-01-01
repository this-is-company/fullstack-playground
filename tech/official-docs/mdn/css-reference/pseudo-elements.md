# CSS 의사 요소

출처는 [Pseudo-elements](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-elements)다. 앞부분은 그 페이지의 묶음을 따른다. Alphabetical index에는 표준 의사 요소 **29**개, Non-standard pseudo-elements에는 **23**개가 있다. Highlight 묶음에는 알파벳 색인에 빠진 `::search-text`가 있다. 표준 30개와 비표준 23개를 합하면 reference 알파벳 색인의 의사 요소 **53**개와 같다.

뷰 전환 의사 요소 다섯 개는 알파벳 색인에는 있으나, 위의 묶음 목록에는 없다.

목록으로 돌아가기: [00-index.md](00-index.md)

## Typographic pseudo-elements

### `::first-line`

**역할.** 첫 줄

블록 컨테이너의 첫 줄에 스타일을 적용한다.

**예시.**

```css
p::first-line { font-weight: 600; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::first-line](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::first-line)

### `::first-letter`

**역할.** 첫 글자

블록 컨테이너 첫 줄의 첫 글자에 스타일을 적용한다. 앞에 이미지나 인라인 표 같은 다른 내용이 없을 때만이다.

**예시.**

```css
p::first-letter { font-size: 2em; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::first-letter](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::first-letter)

### `::cue`

**역할.** 자막 큐

선택한 요소 안의 WebVTT 큐에 맞는다. 미디어의 자막과 다른 큐를 스타일링할 때 쓴다.

**예시.**

```css
video::cue { color: white; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::cue](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::cue)

## Highlight pseudo-elements

### `::grammar-error`

**역할.** 문법 오류

사용자 에이전트가 문법적으로 틀렸다고 표시한 텍스트 구간을 나타낸다.

**예시.**

```css
::grammar-error { text-decoration: underline wavy green; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::grammar-error](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::grammar-error)

### `::highlight()`

**역할.** 사용자 정의 강조

사용자 정의 강조에 스타일을 적용한다.

**예시.**

```css
::highlight(search) { background: #ffd; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::highlight](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::highlight)

### `::search-text`

**역할.** 페이지 찾기 결과

사용자 에이전트의 찾기, 즉 페이지에서 찾기 기능이 찾아낸 검색 결과에 스타일을 적용한다.

MDN 표시: experimental.

**예시.**

```css
::search-text { background: #ffe08a; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::search-text](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::search-text)

### `::selection`

**역할.** 사용자 선택 영역

사용자가 강조한 문서 부분, 예를 들어 마우스로 끌어 고른 텍스트에 스타일을 적용한다.

**예시.**

```css
::selection { background: #cde; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::selection](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::selection)

### `::spelling-error`

**역할.** 맞춤법 오류

사용자 에이전트가 철자가 틀렸다고 표시한 텍스트 구간을 나타낸다.

**예시.**

```css
::spelling-error { text-decoration: underline wavy #a00; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::spelling-error](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::spelling-error)

### `::target-text`

**역할.** 텍스트 프래그먼트 대상

브라우저가 텍스트 프래그먼트를 지원할 때, 스크롤되어 찾아간 텍스트를 나타낸다. 그 텍스트를 어떻게 강조할지 정할 수 있다.

**예시.**

```css
::target-text { background: #ffd; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::target-text](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::target-text)

## Tree-Abiding pseudo-elements

### `::before`

**역할.** 앞쪽 의사 요소

선택한 요소의 첫 자식이 되는 의사 요소를 만든다. `content`로 장식 내용을 더할 때 자주 쓴다. 기본 표시는 인라인이다.

**예시.**

```css
.note::before { content: "※ "; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::before](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::before)

### `::after`

**역할.** 뒤쪽 의사 요소

선택한 요소의 마지막 자식이 되는 의사 요소를 만든다. `content`로 장식 내용을 더할 때 자주 쓴다.

**예시.**

```css
.ext::after { content: " (외부)"; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::after](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::after)

### `::column`

**역할.** 다단의 한 열

다단 배치로 내용을 여러 열에 나눌 때 생기는 개별 열을 나타낸다. 배치에 영향을 주지 않는 스타일을 그 조각에 적용할 수 있다.

MDN 표시: experimental.

**예시.**

```css
article::column { background: #fafafa; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::column](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::column)

### `::marker`

**역할.** 목록 마커

목록 항목의 마커 상자를 고른다. 보통 글머리표나 번호가 들어 있다. `display: list-item`인 요소에도 동작한다.

**예시.**

```css
li::marker { color: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::marker](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::marker)

### `::backdrop`

**역할.** 최상위 레이어 배경

뷰포트 크기의 상자이며, 최상위 레이어에 표시되는 요소 바로 아래에 그려진다.

**예시.**

```css
dialog::backdrop { background: #0006; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::backdrop](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::backdrop)

### `::scroll-button()`

**역할.** 스크롤 버튼

스크롤 컨테이너의 스크롤을 제어하는 버튼을 나타낸다. 내용 값이 `none`이 아닐 때 스크롤 컨테이너에 생성된다. 스크롤 방향은 매개변수로 정한다.

MDN 표시: experimental.

**예시.**

```css
.scroller::scroll-button(down) { content: "↓"; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::scroll-button](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::scroll-button)

### `::scroll-marker`

**역할.** 스크롤 마커

어떤 요소 안에도 생성될 수 있고, 그 요소의 스크롤 마커를 나타낸다. 가장 가까운 스크롤 컨테이너 조상의 `::scroll-marker-group`에 놓인다. 활성화하면 스크롤 컨테이너를 원래 요소로 스크롤한다.

MDN 표시: experimental.

**예시.**

```css
.slide::scroll-marker { content: ""; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::scroll-marker](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::scroll-marker)

### `::scroll-marker-group`

**역할.** 스크롤 마커 묶음

스크롤 컨테이너 안에 생성되며, 그 스크롤 컨테이너 자손에 생성된 `::scroll-marker`를 담는다.

MDN 표시: experimental.

**예시.**

```css
.scroller::scroll-marker-group { display: flex; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::scroll-marker-group](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::scroll-marker-group)

## Element-backed pseudo-elements

### `::details-content`

**역할.** details 내용

`details` 요소의 펼치고 접는 내용을 나타낸다.

**예시.**

```css
details::details-content { padding: 0.5rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::details-content](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::details-content)

### `::part()`

**역할.** 섀도 부품

맞는 `part` 속성을 가진 섀도 트리 안의 요소를 나타낸다.

**예시.**

```css
fancy-card::part(title) { color: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::part](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::part)

### `::slotted()`

**역할.** 슬롯에 넣은 요소

HTML 템플릿의 슬롯에 들어간 요소를 나타낸다.

**예시.**

```css
::slotted(p) { margin: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::slotted](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::slotted)

## Form-related pseudo-elements

### `::checkmark`

**역할.** 선택 표시

사용자 지정 가능한 `select`에서 현재 선택된 `option` 안의 체크 표시를 대상으로 한다. 어느 옵션이 선택되었는지 보여 줄 때 쓴다.

**예시.**

```css
option::checkmark { color: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::checkmark](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::checkmark)

### `::file-selector-button`

**역할.** 파일 선택 버튼

`type="file"`인 `input`의 버튼을 나타낸다.

**예시.**

```css
input::file-selector-button { background: #eef; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::file-selector-button](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::file-selector-button)

### `::picker()`

**역할.** 선택기 부분

요소의 선택기 부분을 대상으로 한다. 예를 들어 사용자 지정 가능한 `select`의 드롭다운 선택기다.

**예시.**

```css
select::picker(select) { border: 1px solid #ccc; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::picker](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::picker)

### `::picker-icon`

**역할.** 선택기 아이콘

아이콘이 연결된 폼 컨트롤 안의 선택기 아이콘을 대상으로 한다. 사용자 지정 가능한 `select`에서는 닫혀 있을 때 아래를 가리키는 화살표다.

**예시.**

```css
select::picker-icon { color: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::picker-icon](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::picker-icon)

### `::placeholder`

**역할.** 자리표시 텍스트

`input`이나 `textarea`의 자리표시 텍스트를 나타낸다.

**예시.**

```css
input::placeholder { color: #888; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::placeholder](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::placeholder)

## Alphabetical index에만 있는 의사 요소

### `::view-transition`

**역할.** 뷰 전환 루트

뷰 전환 오버레이의 루트를 나타낸다. 모든 뷰 전환 스냅샷 그룹을 담고, 페이지의 다른 내용 위에 놓인다.

**예시.**

```css
::view-transition { pointer-events: none; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::view-transition](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::view-transition)

### `::view-transition-image-pair()`

**역할.** 전환 전후 묶음

뷰 전환의 이전 상태와 이후 상태를 담는 컨테이너를 나타낸다.

**예시.**

```css
::view-transition-image-pair(hero) { isolation: isolate; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::view-transition-image-pair](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::view-transition-image-pair)

### `::view-transition-group()`

**역할.** 뷰 전환 그룹

뷰 전환 스냅샷 그룹 하나를 나타낸다.

**예시.**

```css
::view-transition-group(hero) { animation-duration: 200ms; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::view-transition-group](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::view-transition-group)

### `::view-transition-new()`

**역할.** 전환 이후 상태

뷰 전환의 새 상태, 즉 전환 이후 상태의 살아 있는 스냅샷 표현을 나타낸다.

**예시.**

```css
::view-transition-new(hero) { animation-name: fade-in; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::view-transition-new](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::view-transition-new)

### `::view-transition-old()`

**역할.** 전환 이전 상태

뷰 전환의 이전 상태, 즉 전환 전 화면의 정적 스냅샷을 나타낸다.

**예시.**

```css
::view-transition-old(hero) { animation-name: fade-out; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::view-transition-old](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::view-transition-old)

## Non-standard pseudo-elements

### `::-moz-color-swatch`

**역할.** 색 견본

`type="color"`인 `input`에서 선택된 색을 나타내는 Mozilla 확장이다.

MDN 표시: nonstandard.

**예시.**

```css
input::-moz-color-swatch { border: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-moz-color-swatch](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-moz-color-swatch)

### `::-moz-focus-inner`

**역할.** 안쪽 초점 테두리

`button`과 `input`의 button, submit, reset, color 타입의 안쪽 초점 테두리를 나타내는 Mozilla 확장이다.

MDN 표시: deprecated, nonstandard.

**예시.**

```css
button::-moz-focus-inner { border: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-moz-focus-inner](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-moz-focus-inner)

### `::-moz-list-bullet`

**역할.** 순서 없는 목록 마커

순서 없는 목록 항목의 마커, 보통 글머리표를 나타내는 Mozilla 확장이다.

MDN 표시: experimental, nonstandard.

**예시.**

```css
li::-moz-list-bullet { color: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-moz-list-bullet](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-moz-list-bullet)

### `::-moz-list-number`

**역할.** 순서 있는 목록 마커

순서 있는 목록 항목의 마커, 보통 번호를 나타내는 Mozilla 확장이다.

MDN 표시: experimental, nonstandard.

**예시.**

```css
li::-moz-list-number { color: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-moz-list-number](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-moz-list-number)

### `::-moz-meter-bar`

**역할.** meter 게이지

`meter` 요소 안의 게이지를 나타낸다. 게이지를 고르고 스타일을 적용할 때 쓴다.

MDN 표시: nonstandard.

**예시.**

```css
meter::-moz-meter-bar { background: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-moz-meter-bar](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-moz-meter-bar)

### `::-moz-progress-bar`

**역할.** progress 막대

`progress` 요소 안의 진행 막대를 나타내는 Mozilla 확장이다. 막대는 지금까지의 진행량을 나타낸다.

MDN 표시: experimental, nonstandard.

**예시.**

```css
progress::-moz-progress-bar { background: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-moz-progress-bar](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-moz-progress-bar)

### `::-moz-range-progress`

**역할.** 범위 입력의 낮은 쪽

`type="range"`인 `input`에서 손잡이가 움직이는 트랙의 낮은 쪽을 나타내는 Mozilla 확장이다. 현재 값보다 낮은 값에 해당한다.

MDN 표시: nonstandard.

**예시.**

```css
input::-moz-range-progress { background: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-moz-range-progress](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-moz-range-progress)

### `::-moz-range-thumb`

**역할.** 범위 입력 손잡이

`type="range"`인 `input`의 손잡이를 나타내는 Mozilla 확장이다. 사용자가 트랙을 따라 손잡이를 옮겨 값을 바꾼다.

MDN 표시: nonstandard.

**예시.**

```css
input::-moz-range-thumb { background: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-moz-range-thumb](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-moz-range-thumb)

### `::-moz-range-track`

**역할.** 범위 입력 트랙

`type="range"`인 `input`에서 손잡이가 움직이는 트랙을 나타내는 Mozilla 확장이다.

MDN 표시: nonstandard.

**예시.**

```css
input::-moz-range-track { background: #ddd; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-moz-range-track](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-moz-range-track)

### `::-webkit-inner-spin-button`

**역할.** 숫자 입력 스피너

숫자 선택 입력 요소의 스피너 버튼 안쪽을 스타일링할 때 쓴다.

MDN 표시: nonstandard.

**예시.**

```css
input::-webkit-inner-spin-button { opacity: 1; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-inner-spin-button](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-inner-spin-button)

### `::-webkit-meter-bar`

**역할.** meter 배경

`meter` 요소의 배경을 나타내는 WebKit 확장이다. 게이지 컨테이너를 고르고 스타일을 적용한다.

MDN 표시: nonstandard.

**예시.**

```css
meter::-webkit-meter-bar { background: #eee; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-meter-bar](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-meter-bar)

### `::-webkit-meter-even-less-good-value`

**역할.** meter의 더 나쁜 값

값과 optimum이 low-high 범위 밖에 있으면서 서로 반대 구역에 있을 때 `meter`를 스타일링한다.

MDN 표시: nonstandard.

**예시.**

```css
meter::-webkit-meter-even-less-good-value { background: #a00; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-meter-even-less-good-value](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-meter-even-less-good-value)

### `::-webkit-meter-inner-element`

**역할.** meter 바깥 컨테이너

`meter` 요소의 바깥 포함 요소를 고르고 스타일을 적용하는 WebKit 전용 의사 요소다.

MDN 표시: nonstandard.

**예시.**

```css
meter::-webkit-meter-inner-element { display: block; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-meter-inner-element](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-meter-inner-element)

### `::-webkit-meter-optimum-value`

**역할.** meter 최적 값

값이 low-high 범위 안에 있거나 optimum과 같을 때 `meter`를 스타일링한다.

MDN 표시: nonstandard.

**예시.**

```css
meter::-webkit-meter-optimum-value { background: green; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-meter-optimum-value](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-meter-optimum-value)

### `::-webkit-meter-suboptimum-value`

**역할.** meter 차선 값

값이 low-high 범위 밖에 있고 optimum과도 같지 않을 때 `meter`를 스타일링한다.

MDN 표시: nonstandard.

**예시.**

```css
meter::-webkit-meter-suboptimum-value { background: #c80; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-meter-suboptimum-value](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-meter-suboptimum-value)

### `::-webkit-progress-bar`

**역할.** progress 전체 막대

`progress` 요소의 막대 전체를 나타낸다. 기본값에서는 `::-webkit-progress-value` 아래에 그려져, 보통 채워지지 않은 부분으로만 보인다.

MDN 표시: nonstandard.

**예시.**

```css
progress::-webkit-progress-bar { background: #eee; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-progress-bar](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-progress-bar)

### `::-webkit-progress-inner-element`

**역할.** progress 바깥 컨테이너

`progress` 요소의 가장 바깥 컨테이너를 나타낸다. `::-webkit-progress-bar`의 부모다.

MDN 표시: nonstandard.

**예시.**

```css
progress::-webkit-progress-inner-element { display: block; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-progress-inner-element](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-progress-inner-element)

### `::-webkit-progress-value`

**역할.** progress 채워진 부분

`progress` 막대에서 채워진 부분을 나타낸다. `::-webkit-progress-bar`의 자식이다.

MDN 표시: nonstandard.

**예시.**

```css
progress::-webkit-progress-value { background: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-progress-value](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-progress-value)

### `::-webkit-scrollbar`

**역할.** 스크롤바

스크롤 가능한 넘침이 있을 때 요소 스크롤바의 스타일에 영향을 준다.

MDN 표시: nonstandard.

**예시.**

```css
.scroller::-webkit-scrollbar { width: 8px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-scrollbar](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-scrollbar)

### `::-webkit-search-cancel-button`

**역할.** 검색 취소 버튼

`type="search"`인 `input` 가장자리에서 현재 값을 지우는 취소 버튼을 나타낸다. 비표준이며 WebKit과 Blink에서 지원된다. 검색 입력이 비어 있지 않을 때만 보인다.

MDN 표시: nonstandard.

**예시.**

```css
input::-webkit-search-cancel-button { opacity: 0.7; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-search-cancel-button](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-search-cancel-button)

### `::-webkit-search-results-button`

**역할.** 검색 기록 버튼

`type="search"`인 `input`의 왼쪽 가장자리에 있는 검색 결과 버튼을 나타낸다. 누르면 최근 검색어를 고르는 메뉴가 나온다. `results` 속성이 있는 검색 입력에만 보인다.

MDN 표시: nonstandard.

**예시.**

```css
input::-webkit-search-results-button { opacity: 0.7; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-search-results-button](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-search-results-button)

### `::-webkit-slider-runnable-track`

**역할.** 슬라이더 트랙

`input type="range"`에서 손잡이가 움직이는 트랙을 나타낸다.

MDN 표시: nonstandard.

**예시.**

```css
input::-webkit-slider-runnable-track { background: #ddd; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-slider-runnable-track](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-slider-runnable-track)

### `::-webkit-slider-thumb`

**역할.** 슬라이더 손잡이

`type="range"`인 `input`의 홈 안에서 사용자가 움직여 값을 바꾸는 손잡이를 나타낸다.

MDN 표시: nonstandard.

**예시.**

```css
input::-webkit-slider-thumb { background: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-slider-thumb](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-slider-thumb)
