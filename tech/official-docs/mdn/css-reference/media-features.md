# CSS 미디어 기능

출처는 [CSS at-rules](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules)의 **Index of media features**다. 이 색인에 있는 이름은 **40**개다.

CSS reference 페이지의 사이드바에는 같은 경로의 미디어 기능 링크가 42개 있다. 색인에는 없고 사이드바에만 있는 이름은 `device-posture`와 `device-width`다. 둘 다 개별 문서가 열리므로 이 파일 끝에 따로 적는다. 개수 보고의 미디어 기능 수는 색인 40개와, 사이드바에만 있는 2개를 구분해 적는다.

목록으로 돌아가기: [00-index.md](00-index.md)

## Index of media features

### `-moz-device-pixel-ratio`

Gecko 전용 미디어 기능이다. CSS 픽셀 하나에 해당하는 장치 픽셀 수에 따라 스타일을 적용한다.

```css
@media (-moz-device-pixel-ratio: 2) { .logo { background-image: url("logo@2x.png"); } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/-moz-device-pixel-ratio](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/-moz-device-pixel-ratio)

### `-webkit-animation`

WebKit 확장인 불리언 미디어 기능이다. 공급자 접두사가 붙은 CSS 애니메이션을 지원하면 값이 true다.

```css
@media (-webkit-animation) { .fade { animation: fade 1s; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/-webkit-animation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/-webkit-animation)

### `-webkit-device-pixel-ratio`

표준 `resolution` 미디어 기능의 대안으로 쓰이는 비표준 불리언 미디어 기능이다.

```css
@media (-webkit-device-pixel-ratio: 2) { .logo { width: 48px; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/-webkit-device-pixel-ratio](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/-webkit-device-pixel-ratio)

### `-webkit-transform-2d`

WebKit 확장인 불리언 미디어 기능이다. 공급자 접두사가 붙은 CSS 2D 변환과 비표준 미디어 쿼리를 지원하면 true다.

```css
@media (-webkit-transform-2d) { .box { -webkit-transform: rotate(4deg); } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/-webkit-transform-2d](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/-webkit-transform-2d)

### `-webkit-transform-3d`

WebKit 확장인 불리언 미디어 기능이다. 공급자 접두사가 붙은 CSS 3D 변환을 지원하면 true다.

```css
@media (-webkit-transform-3d) { .scene { -webkit-transform: translateZ(0); } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/-webkit-transform-3d](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/-webkit-transform-3d)

### `-webkit-transition`

비표준 WebKit 확장인 불리언 미디어 기능이다. 탐색 맥락이 CSS 전환을 지원하면 true다.

```css
@media (-webkit-transition) { a { -webkit-transition: color 0.2s; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/-webkit-transition](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/-webkit-transition)

### `any-hover`

사용 가능한 입력 장치 가운데 요소 위에 머무를 수 있는 장치가 있는지 검사한다.

```css
@media (any-hover: hover) { a:hover { text-decoration: underline; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/any-hover](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/any-hover)

### `any-pointer`

마우스 같은 포인팅 장치가 있는지, 있다면 얼마나 정확한지 검사한다.

```css
@media (any-pointer: coarse) { button { min-height: 44px; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/any-pointer](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/any-pointer)

### `aspect-ratio`

뷰포트의 가로세로 비를 검사한다.

```css
@media (aspect-ratio > 1) { .hero { min-height: 40vh; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/aspect-ratio](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/aspect-ratio)

### `color`

출력 장치의 색 성분(빨강, 초록, 파랑)당 비트 수를 검사한다.

```css
@media (color) { .swatch { border-color: navy; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/color)

### `color-gamut`

사용자 에이전트와 출력 장치가 지원하는 대략적인 색 영역 범위에 따라 스타일을 적용한다.

```css
@media (color-gamut: p3) { .brand { color: color(display-p3 0.2 0.4 0.8); } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/color-gamut](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/color-gamut)

### `color-index`

출력 장치의 색 조회 테이블 항목 수를 검사한다.

```css
@media (color-index) { body { background: white; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/color-index](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/color-index)

### `device-aspect-ratio`

출력 장치의 가로 대 세로 비를 검사한다.

```css
@media (device-aspect-ratio: 16/9) { video { width: 100%; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/device-aspect-ratio](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/device-aspect-ratio)

### `device-height`

출력 장치 렌더링 면의 높이를 검사한다.

```css
@media (device-height: 1080px) { body { font-size: 18px; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/device-height](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/device-height)

### `display-mode`

웹 앱이 보통 브라우저 탭에 보이는지, 독립 앱처럼 다른 방식으로 보이는지 검사한다.

```css
@media (display-mode: standalone) { .install { display: none; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/display-mode](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/display-mode)

### `dynamic-range`

사용자 에이전트와 출력 장치가 지원하는 밝기, 명암비, 색 깊이의 조합을 검사한다.

```css
@media (dynamic-range: high) { video { color-scheme: dark; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/dynamic-range](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/dynamic-range)

### `forced-colors`

사용자 에이전트가 사용자가 고른 제한된 색 팔레트를 페이지에 강제하는 모드인지 검사한다.

```css
@media (forced-colors: active) { button { border: 1px solid ButtonText; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors)

### `grid`

출력 장치가 격자 기반 화면을 쓰는지 검사한다.

```css
@media (grid: 1) { body { font-family: monospace; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/grid](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/grid)

### `height`

뷰포트의 높이, 페이지 미디어에서는 페이지 상자의 높이에 따라 스타일을 적용한다.

```css
@media (height < 30rem) { header { position: static; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/height](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/height)

### `horizontal-viewport-segments`

장치가 가로로 나란히 놓인 뷰포트 구간을 지정한 수만큼 가졌는지 검사한다.

```css
@media (horizontal-viewport-segments: 2) { main { columns: 2; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/horizontal-viewport-segments](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/horizontal-viewport-segments)

### `hover`

사용자의 기본 입력 장치가 요소 위에 머무를 수 있는지 검사한다.

```css
@media (hover: hover) { .menu:hover { background: #eee; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/hover](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/hover)

### `inverted-colors`

사용자 에이전트나 운영체제가 모든 색을 반전했는지 검사한다.

```css
@media (inverted-colors: inverted) { img { filter: invert(1); } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/inverted-colors](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/inverted-colors)

### `monochrome`

출력 장치의 단색 프레임 버퍼에서 픽셀당 비트 수를 검사한다.

```css
@media (monochrome) { body { color: black; background: white; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/monochrome](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/monochrome)

### `orientation`

뷰포트, 페이지 미디어에서는 페이지 상자의 방향을 검사한다.

```css
@media (orientation: landscape) { .split { display: flex; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/orientation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/orientation)

### `overflow-block`

출력 장치가 블록 축에서 초기 컨테이닝 블록을 넘치는 내용을 어떻게 다루는지 검사한다.

```css
@media (overflow-block: scroll) { body { scroll-behavior: smooth; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/overflow-block](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/overflow-block)

### `overflow-inline`

출력 장치가 인라인 축에서 초기 컨테이닝 블록을 넘치는 내용을 어떻게 다루는지 검사한다.

```css
@media (overflow-inline: scroll) { pre { white-space: pre; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/overflow-inline](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/overflow-inline)

### `pointer`

포인팅 장치가 있는지, 있다면 기본 포인팅 장치가 얼마나 정확한지 검사한다.

```css
@media (pointer: fine) { .handle { width: 12px; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/pointer](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/pointer)

### `prefers-color-scheme`

사용자가 밝은 색 테마나 어두운 색 테마를 요청했는지 검사한다.

```css
@media (prefers-color-scheme: dark) { body { background: #111; color: #eee; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme)

### `prefers-contrast`

사용자가 웹 내용을 더 낮거나 더 높은 대비로 보여 달라고 요청했는지 검사한다.

```css
@media (prefers-contrast: more) { a { text-decoration: underline; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-contrast](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-contrast)

### `prefers-reduced-data`

사용자가 인터넷 사용량을 줄인 웹 내용을 요청했는지 검사한다.

```css
@media (prefers-reduced-data: reduce) { .hero { background-image: none; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-data](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-data)

### `prefers-reduced-motion`

사용자가 필수적이지 않은 움직임을 줄이도록 기기에서 설정했는지 검사한다.

```css
@media (prefers-reduced-motion: reduce) { * { animation: none; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion)

### `prefers-reduced-transparency`

사용자가 투명하거나 반투명한 층 효과를 줄이도록 기기에서 설정했는지 검사한다.

```css
@media (prefers-reduced-transparency: reduce) { .glass { background: white; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-transparency](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-transparency)

### `resolution`

출력 장치의 픽셀 밀도를 검사한다.

```css
@media (resolution >= 2dppx) { .logo { background-image: url("logo@2x.png"); } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/resolution](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/resolution)

### `scan`

출력 장치의 주사 방식에 따라 스타일을 적용한다.

```css
@media (scan: interlace) { video { image-rendering: auto; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/scan](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/scan)

### `scripting`

JavaScript 같은 스크립트를 쓸 수 있는지 검사한다.

```css
@media (scripting: none) { .js-only { display: none; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/scripting](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/scripting)

### `shape`

직사각형 화면과 둥근 화면을 구분하기 위해 장치의 모양을 검사한다.

```css
@media (shape: round) { body { padding: 2rem; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/shape)

### `update`

내용이 그려진 뒤 출력 장치가 모양을 얼마나 자주, 또는 전혀 바꿀 수 없는지 검사한다.

```css
@media (update: slow) { .ticker { animation: none; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/update](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/update)

### `vertical-viewport-segments`

장치가 세로로 위에서 아래로 놓인 뷰포트 구간을 지정한 수만큼 가졌는지 검사한다.

```css
@media (vertical-viewport-segments: 2) { main { display: grid; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/vertical-viewport-segments](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/vertical-viewport-segments)

### `video-dynamic-range`

비디오 평면이 지원하는 밝기, 명암비, 색 깊이의 조합을 검사한다.

```css
@media (video-dynamic-range: high) { video { filter: none; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/video-dynamic-range](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/video-dynamic-range)

### `width`

뷰포트의 너비, 페이지 미디어에서는 페이지 상자의 너비를 검사한다.

```css
@media (width < 40rem) { nav { display: block; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/width](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/width)

## 사이드바에만 있는 미디어 기능

### `device-posture`

장치의 현재 자세, 즉 뷰포트가 평평한 연속 상태인지 접힌 상태인지 검사한다.

```css
@media (device-posture: folded) { main { display: block; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/device-posture](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/device-posture)

### `device-width`

출력 장치 렌더링 면의 너비를 검사한다.

```css
@media (device-width: 1280px) { body { font-size: 18px; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/device-width](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/device-width)
