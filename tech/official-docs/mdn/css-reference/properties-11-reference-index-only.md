# CSS 속성: reference 색인에만 있는 항목

이 파일의 속성은 [CSS reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference) 알파벳 색인에는 있고, [CSS properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties)의 Alphabetical index of properties 묶음에는 없다. 이름은 reference 색인에 나온 것만 담는다.

목록으로 돌아가기: [00-index.md](00-index.md)

## Reference 알파벳 색인에만 있는 속성

### `animation-trigger`

**역할.** 스크롤로 애니메이션 시작

요소에 선언한 CSS 애니메이션이 트리거 애니메이션인지, 그렇다면 트리거가 무엇인지, 트리거가 활성화되거나 비활성화될 때 어떻게 동작할지 지정한다. 스크롤로 시작하는 애니메이션을 만드는 데 쓴다.

MDN 표시: experimental.

**예시.**

```css
.card { animation-trigger: --reveal play; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-trigger](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-trigger)

### `border-shape`

**역할.** 테두리 모양

`<basic-shape>` 값으로 요소의 테두리 모양을 정의한다.

MDN 표시: experimental.

**예시.**

```css
.badge { border-shape: circle(); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/border-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/border-shape)

### `column-rule-break`

**역할.** 열 규칙 분절

열 규칙이 행 간격과 만나는 곳에서 열 규칙을 조각으로 나누는 동작을 정한다.

MDN 표시: experimental.

**예시.**

```css
.grid { column-rule-break: intersection; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-break](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-break)

### `column-rule-inset`

**역할.** 열 규칙 인셋 단축

모든 열 규칙 조각의 캡 끝점과 교차 끝점을 같거나 다른 값으로 옮길 때 쓴다.

MDN 표시: experimental.

**예시.**

```css
.grid { column-rule-inset: 4px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-inset](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-inset)

### `column-rule-inset-cap`

**역할.** 열 규칙 캡 인셋 단축

컨테이너의 시작·끝 가장자리에 있는 열 규칙 조각 캡 끝점과, 다른 행·열 조각과 만나지 않는 끝점을 옮길 때 쓴다.

MDN 표시: experimental.

**예시.**

```css
.grid { column-rule-inset-cap: 4px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-inset-cap](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-inset-cap)

### `column-rule-inset-cap-end`

**역할.** 열 규칙 끝 캡 인셋

컨테이너 끝 가장자리의 열 규칙 조각 캡 끝점 아래쪽과, 규칙 조각이 만나지 않는 캡 끝점을 옮길 때 쓴다.

MDN 표시: experimental.

**예시.**

```css
.grid { column-rule-inset-cap-end: 4px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-inset-cap-end](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-inset-cap-end)

### `column-rule-inset-cap-start`

**역할.** 열 규칙 시작 캡 인셋

컨테이너 시작 가장자리의 열 규칙 조각 캡 끝점 위쪽과, 규칙 조각이 만나지 않는 캡 끝점을 옮길 때 쓴다.

MDN 표시: experimental.

**예시.**

```css
.grid { column-rule-inset-cap-start: 4px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-inset-cap-start](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-inset-cap-start)

### `column-rule-inset-junction`

**역할.** 열 규칙 교차 인셋 단축

교차 끝점인 열 규칙 조각, 즉 규칙 조각이 만나는 간격 교차점의 끝점에서 위와 아래 끝점을 모두 옮길 때 쓴다.

MDN 표시: experimental.

**예시.**

```css
.grid { column-rule-inset-junction: 2px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-inset-junction](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-inset-junction)

### `column-rule-inset-junction-end`

**역할.** 열 규칙 교차 끝 인셋

교차 끝점인 열 규칙 조각의 아래 끝점을 옮길 때 쓴다.

MDN 표시: experimental.

**예시.**

```css
.grid { column-rule-inset-junction-end: 2px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-inset-junction-end](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-inset-junction-end)

### `column-rule-inset-junction-start`

**역할.** 열 규칙 교차 시작 인셋

교차 끝점인 열 규칙 조각의 위 끝점을 옮길 때 쓴다.

MDN 표시: experimental.

**예시.**

```css
.grid { column-rule-inset-junction-start: 2px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-inset-junction-start](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-inset-junction-start)

### `column-rule-visibility-items`

**역할.** 빈 영역 옆 열 규칙

빈 영역에 인접한 간격에 열 규칙 조각을 그릴지 정의한다.

MDN 표시: experimental.

**예시.**

```css
.grid { column-rule-visibility-items: around; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-visibility-items](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-rule-visibility-items)

### `flex-line-count`

**역할.** 플렉스 줄 수

플렉스 컨테이너의 `flex-wrap` 또는 `flex-flow`에 `balance` 키워드가 있을 때, 플렉스 항목을 나눌 최소 플렉스 줄 수를 정한다.

MDN 표시: experimental.

**예시.**

```css
.row { flex-line-count: 2; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-line-count](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-line-count)

### `frame-sizing`

**역할.** 프레임 크기

포함된 문서가 크기 정보 공유에 동의한 경우에만, `<iframe>`의 가로 또는 세로 크기를 같은 차원의 포함 문서 배치 크기와 같게 할 수 있다.

MDN 표시: experimental.

**예시.**

```css
iframe { frame-sizing: content-height; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/frame-sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/frame-sizing)

### `link-parameters`

**역할.** 연결 매개변수

`env()` CSS 함수로 속성이 정해진 SVG 같은 외부 자원의 값을 정한다.

MDN 표시: experimental.

**예시.**

```css
img.updated { link-parameters: param(--color, red); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/link-parameters](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/link-parameters)

### `row-rule`

**역할.** 행 규칙 단축

여러 행 그리드, 플렉스, 다단 배치에서 행 사이에 그리는 선의 너비, 스타일, 색을 정한다.

MDN 표시: experimental.

**예시.**

```css
.grid { row-rule: 1px solid #ccc; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule)

### `row-rule-break`

**역할.** 행 규칙 분절

행 규칙이 열 간격과 만나는 곳에서 행 규칙을 조각으로 나누는 동작을 정한다.

MDN 표시: experimental.

**예시.**

```css
.grid { row-rule-break: intersection; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-break](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-break)

### `row-rule-color`

**역할.** 행 규칙 색

여러 행 그리드, 플렉스, 다단 배치에서 행 사이에 그리는 선의 색을 정의한다.

MDN 표시: experimental.

**예시.**

```css
.grid { row-rule-color: #ccc; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-color)

### `row-rule-inset`

**역할.** 행 규칙 인셋 단축

모든 행 규칙 조각의 캡 끝점과 교차 끝점을 같거나 다른 값으로 옮길 때 쓴다.

MDN 표시: experimental.

**예시.**

```css
.grid { row-rule-inset: 4px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-inset](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-inset)

### `row-rule-inset-cap`

**역할.** 행 규칙 캡 인셋 단축

컨테이너의 왼쪽·오른쪽 가장자리에 있는 행 규칙 조각 캡 끝점과, 다른 열·행 조각과 만나지 않는 끝점을 옮길 때 쓴다.

MDN 표시: experimental.

**예시.**

```css
.grid { row-rule-inset-cap: 4px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-inset-cap](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-inset-cap)

### `row-rule-inset-cap-end`

**역할.** 행 규칙 끝 캡 인셋

행 규칙 조각 캡 끝점의 끝을 옮길 때 쓴다.

MDN 표시: experimental.

**예시.**

```css
.grid { row-rule-inset-cap-end: 4px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-inset-cap-end](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-inset-cap-end)

### `row-rule-inset-cap-start`

**역할.** 행 규칙 시작 캡 인셋

행 규칙 조각 캡 끝점의 시작을 옮길 때 쓴다.

MDN 표시: experimental.

**예시.**

```css
.grid { row-rule-inset-cap-start: 4px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-inset-cap-start](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-inset-cap-start)

### `row-rule-inset-junction`

**역할.** 행 규칙 교차 인셋 단축

교차 끝점인 행 규칙 조각, 즉 규칙 조각이 만나는 간격 교차점의 끝점에서 왼쪽과 오른쪽 끝점을 모두 옮길 때 쓴다.

MDN 표시: experimental.

**예시.**

```css
.grid { row-rule-inset-junction: 2px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-inset-junction](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-inset-junction)

### `row-rule-inset-junction-end`

**역할.** 행 규칙 교차 끝 인셋

교차 끝점인 행 규칙 조각의 끝 가장자리를 옮길 때 쓴다.

MDN 표시: experimental.

**예시.**

```css
.grid { row-rule-inset-junction-end: 2px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-inset-junction-end](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-inset-junction-end)

### `row-rule-inset-junction-start`

**역할.** 행 규칙 교차 시작 인셋

교차 끝점인 행 규칙 조각의 시작 가장자리를 옮길 때 쓴다.

MDN 표시: experimental.

**예시.**

```css
.grid { row-rule-inset-junction-start: 2px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-inset-junction-start](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-inset-junction-start)

### `row-rule-style`

**역할.** 행 규칙 스타일

여러 행 그리드, 플렉스, 다단 배치에서 행 사이에 그리는 선의 스타일을 정의한다.

MDN 표시: experimental.

**예시.**

```css
.grid { row-rule-style: dashed; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-style)

### `row-rule-visibility-items`

**역할.** 빈 영역 옆 행 규칙

빈 영역에 인접한 간격에 행 규칙 조각을 그릴지 정의한다.

MDN 표시: experimental.

**예시.**

```css
.grid { row-rule-visibility-items: around; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-visibility-items](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-visibility-items)

### `row-rule-width`

**역할.** 행 규칙 너비

여러 행 그리드, 플렉스, 다단 배치에서 행 사이에 그리는 선의 너비를 정의한다.

MDN 표시: experimental.

**예시.**

```css
.grid { row-rule-width: 1px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-width](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule-width)

### `rule`

**역할.** 행·열 규칙 단축

여러 행 그리드, 플렉스, 다단 배치에서 행과 열 사이에 그리는 선의 너비, 스타일, 색을 정한다. 열 규칙과 행 규칙을 같은 값으로 맞춘다.

MDN 표시: experimental.

**예시.**

```css
.grid { rule: 1px solid #ccc; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rule](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rule)

### `rule-break`

**역할.** 행·열 규칙 분절 단축

행 간격과 열 간격이 만나는 곳에서 열 규칙과 행 규칙을 조각으로 나누는 동작을 정한다. `column-rule-break`와 `row-rule-break`를 같은 값으로 맞춘다.

MDN 표시: experimental.

**예시.**

```css
.grid { rule-break: intersection; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rule-break](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rule-break)

### `rule-color`

**역할.** 행·열 규칙 색 단축

여러 열 그리드, 플렉스, 다단 배치에서 열과 행 사이에 그리는 선의 색을 정의한다. 열 규칙과 행 규칙의 색을 같은 값으로 맞춘다.

MDN 표시: experimental.

**예시.**

```css
.grid { rule-color: #ccc; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rule-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rule-color)

### `rule-inset-cap`

**역할.** 행·열 캡 인셋 단축

열 규칙과 행 규칙 조각의 캡 끝점을 같은 값으로 옮길 때 쓴다.

MDN 표시: experimental.

**예시.**

```css
.grid { rule-inset-cap: 4px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rule-inset-cap](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rule-inset-cap)

### `rule-inset-junction`

**역할.** 행·열 교차 인셋 단축

열 규칙과 행 규칙 조각의 교차 끝점을 같은 값으로 옮길 때 쓴다.

MDN 표시: experimental.

**예시.**

```css
.grid { rule-inset-junction: 2px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rule-inset-junction](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rule-inset-junction)

### `rule-overlap`

**역할.** 규칙 겹침 순서

열 규칙과 행 규칙이 교차할 때 어떤 규칙을 위에 그릴지 지정한다.

MDN 표시: experimental.

**예시.**

```css
.grid { rule-overlap: row-over-column; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rule-overlap](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rule-overlap)

### `rule-style`

**역할.** 행·열 규칙 스타일 단축

여러 열 그리드, 플렉스, 다단 배치에서 열과 행 사이에 그리는 선의 스타일을 정의한다. 열 규칙과 행 규칙의 스타일을 같은 값으로 맞춘다.

MDN 표시: experimental.

**예시.**

```css
.grid { rule-style: solid; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rule-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rule-style)

### `rule-visibility-items`

**역할.** 빈 영역 옆 행·열 규칙

빈 영역에 인접한 행 간격과 열 간격 모두에 규칙 조각을 그릴지 정의한다.

MDN 표시: experimental.

**예시.**

```css
.grid { rule-visibility-items: around; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rule-visibility-items](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rule-visibility-items)

### `rule-width`

**역할.** 행·열 규칙 너비 단축

여러 행 그리드, 플렉스, 다단 배치의 거터에 그리는 선의 너비를 정의한다. 열 규칙과 행 규칙의 너비를 같은 값으로 맞춘다.

MDN 표시: experimental.

**예시.**

```css
.grid { rule-width: 1px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rule-width](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rule-width)

### `text-autospace-size`

**역할.** 자동 간격 크기

`text-autospace`가 중국어·일본어·한국어 글자와 그 밖의 글자·숫자 사이에 넣는 간격의 크기를 정한다.

MDN 표시: experimental.

**예시.**

```css
p { text-autospace-size: 1em; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-autospace-size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-autospace-size)

### `text-fit`

**역할.** 텍스트 맞춤 크기

텍스트 노드와 다른 인라인 내용의 렌더링 글자 크기를 키우거나 줄여, 포함 상자의 인라인 차원에 정확히 맞춘다. 최대 또는 최소 배율로 제한할 수 있다.

MDN 표시: experimental.

**예시.**

```css
h1 { text-fit: grow; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-fit](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-fit)

### `timeline-trigger`

**역할.** 타임라인 트리거 단축

요소에 스크롤로 시작하는 애니메이션 트리거를 정의한다.

MDN 표시: experimental.

**예시.**

```css
.card { timeline-trigger: --reveal view(); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/timeline-trigger](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/timeline-trigger)

### `timeline-trigger-activation-range`

**역할.** 트리거 활성화 범위 단축

스크롤로 시작하는 애니메이션 트리거의 활성화 범위 시작과 끝을 지정한다.

MDN 표시: experimental.

**예시.**

```css
.card { timeline-trigger-activation-range: entry 0% exit 100%; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/timeline-trigger-activation-range](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/timeline-trigger-activation-range)

### `timeline-trigger-activation-range-end`

**역할.** 트리거 활성화 끝

스크롤로 시작하는 애니메이션 트리거의 활성화 범위 끝을 지정한다.

MDN 표시: experimental.

**예시.**

```css
.card { timeline-trigger-activation-range-end: exit 100%; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/timeline-trigger-activation-range-end](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/timeline-trigger-activation-range-end)

### `timeline-trigger-activation-range-start`

**역할.** 트리거 활성화 시작

스크롤로 시작하는 애니메이션 트리거의 활성화 범위 시작을 지정한다.

MDN 표시: experimental.

**예시.**

```css
.card { timeline-trigger-activation-range-start: entry 0%; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/timeline-trigger-activation-range-start](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/timeline-trigger-activation-range-start)

### `timeline-trigger-active-range`

**역할.** 트리거 활성 범위 단축

스크롤로 시작하는 애니메이션 트리거의 활성 범위를 지정한다.

MDN 표시: experimental.

**예시.**

```css
.card { timeline-trigger-active-range: entry 0% exit 100%; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/timeline-trigger-active-range](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/timeline-trigger-active-range)

### `timeline-trigger-active-range-end`

**역할.** 트리거 활성 끝

스크롤로 시작하는 애니메이션 트리거의 활성 범위 끝을 지정한다.

MDN 표시: experimental.

**예시.**

```css
.card { timeline-trigger-active-range-end: exit 100%; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/timeline-trigger-active-range-end](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/timeline-trigger-active-range-end)

### `timeline-trigger-active-range-start`

**역할.** 트리거 활성 시작

스크롤로 시작하는 애니메이션 트리거의 활성 범위 시작을 지정한다.

MDN 표시: experimental.

**예시.**

```css
.card { timeline-trigger-active-range-start: entry 0%; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/timeline-trigger-active-range-start](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/timeline-trigger-active-range-start)

### `timeline-trigger-name`

**역할.** 트리거 이름

스크롤로 시작하는 애니메이션 트리거의 식별자를 지정한다.

MDN 표시: experimental.

**예시.**

```css
.card { timeline-trigger-name: --reveal; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/timeline-trigger-name](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/timeline-trigger-name)

### `timeline-trigger-source`

**역할.** 트리거 타임라인

스크롤로 시작하는 애니메이션을 트리거할 타임라인을 지정한다.

MDN 표시: experimental.

**예시.**

```css
.card { timeline-trigger-source: --page; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/timeline-trigger-source](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/timeline-trigger-source)

### `trigger-scope`

**역할.** 트리거 이름 범위

스크롤로 시작하는 애니메이션 트리거 이름의 범위를 문서의 하위 트리로 제한하는 데 쓸 수 있다.

MDN 표시: experimental.

**예시.**

```css
.stage { trigger-scope: --reveal; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/trigger-scope](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/trigger-scope)

### `view-transition-scope`

**역할.** 뷰 전환 범위

`view-transition-name`이 있는 요소의 발견, 즉 뷰 전환 스냅샷 만들기를 특정 요소 하위 트리로 격리할 수 있게 한다.

MDN 표시: experimental.

**예시.**

```css
.panel { view-transition-scope: auto; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-transition-scope](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-transition-scope)
