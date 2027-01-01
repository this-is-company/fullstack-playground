# CSS at-rules와 서술자

출처는 CSS reference 알파벳 색인과 [CSS at-rules](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules)의 "Index of at-rules and at-rule descriptors"다. at-rule은 **22**개다. 서술자는 reference 색인에 **33**개가 있다. at-rules 색인 페이지에는 `font-width` 서술자가 빠져 있고, reference 색인에는 있다. 미디어 기능은 [media-features.md](media-features.md)에 있다.

목록으로 돌아가기: [00-index.md](00-index.md)

## At-rules

### `@charset`

스타일시트에 쓰는 문자 인코딩을 지정한다. `content`처럼 일부 속성에 ASCII가 아닌 글자를 쓸 때 의미가 있다. MDN은 첫 글자가 `@`여도 at-rule이 아니라고 적는다. 스타일시트 맨 앞에만 둘 수 있는 특정 바이트 순서이며, 유니코드 BOM을 제외하면 그 앞에 다른 글자를 둘 수 없다.

```css
@charset "UTF-8";
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@charset](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@charset)

### `@color-profile`

나중에 `color()` 함수에서 쓸 수 있도록 색 프로필을 정의하고 이름을 붙인다.

```css
@color-profile --swop { src: url("swop.icc"); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@color-profile](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@color-profile)

### `@container`

컨테인먼트 맥락에 스타일을 적용하는 조건부 그룹 규칙이다. 조건으로 선언을 걸러, 조건에 맞는 요소에 적용한다.

```css
@container (width > 30rem) { .card { display: grid; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@container](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@container)

### `@counter-style`

미리 정의된 목록 스타일을 확장하고, 미리 정의된 집합에 없는 카운터 스타일을 직접 정의하게 한다.

```css
@counter-style thumbs { system: cyclic; symbols: "👍"; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@counter-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@counter-style)

### `@custom-media`

길거나 복잡한 미디어 쿼리의 별칭을 정의한다. 같은 조건을 여러 `@media`에 반복해서 적지 않게 한다. reference 색인은 이 항목에 experimental 표시를 붙인다.

```css
@custom-media --narrow (width < 40rem);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@custom-media](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@custom-media)

### `@document`

문서 URL에 따라 안의 스타일 규칙을 제한한다. 주로 사용자 스타일시트를 위해 설계되었다. MDN은 deprecated와 non-standard 표시를 붙인다.

```css
@document url("https://example.com/") { body { color: navy; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@document](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@document)

### `@font-face`

텍스트를 표시할 사용자 정의 글꼴을 지정한다. 원격 서버나 사용자 컴퓨터에 설치된 글꼴에서 불러올 수 있다.

```css
@font-face { font-family: "Body"; src: url("/body.woff2"); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face)

### `@font-feature-values`

OpenType에서 활성화 방식이 다른 기능에 `font-variant-alternates`가 공통 이름을 쓰게 한다.

```css
@font-feature-values "Body" { @styleset { nice: 1; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-feature-values](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-feature-values)

### `@font-palette-values`

글꼴 제작자가 만든 `font-palette`의 기본값을 사용자가 바꾸게 한다.

```css
@font-palette-values --brand { font-family: "ColorFont"; base-palette: 1; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-palette-values](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-palette-values)

### `@function`

CSS 사용자 정의 함수를 정의한다. 정의한 뒤에는 `<dashed-function>` 문법으로 호출한다. at-rules 색인 페이지는 experimental 표시를 붙인다.

```css
@function --double(--x) { result: calc(var(--x) * 2); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@function](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@function)

### `@import`

다른 유효한 스타일시트에서 스타일 규칙을 가져온다. `@charset`과 `@layer`를 제외하면, 다른 at-rule보다 앞에 와야 한다.

```css
@import url("theme.css");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@import](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@import)

### `@keyframes`

애니메이션 순서의 중간 단계인 키프레임 스타일을 정의한다.

```css
@keyframes fade { from { opacity: 0; } to { opacity: 1; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@keyframes](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@keyframes)

### `@layer`

캐스케이드 레이어를 선언하고, 레이어가 여러 개일 때 우선순위 순서를 정할 수 있다.

```css
@layer reset, theme;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@layer](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@layer)

### `@media`

하나 이상의 미디어 쿼리 결과에 따라 스타일시트 일부를 적용한다.

```css
@media (width < 40rem) { nav { display: block; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media)

### `@namespace`

CSS 스타일시트에서 쓸 XML 네임스페이스를 정의한다.

```css
@namespace svg url("http://www.w3.org/2000/svg");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@namespace](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@namespace)

### `@page`

인쇄 페이지의 크기, 방향, 여백 같은 면을 바꾼다.

```css
@page { margin: 2cm; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@page](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@page)

### `@position-try`

앵커로 위치를 정한 요소의 위치와 정렬에 쓸 사용자 정의 대체 위치 옵션을 정의한다.

```css
@position-try --flip { top: anchor(bottom); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@position-try](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@position-try)

### `@property`

CSS 사용자 정의 속성을 명시적으로 정의한다. 타입 검사와 제약, 기본값, 상속 여부를 정할 수 있다.

```css
@property --gap { syntax: "<length>"; inherits: false; initial-value: 0px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@property](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@property)

### `@scope`

특정 DOM 하위 트리 안의 요소를 고른다. 덮어쓰기 어려운 과도한 선택자 없이 범위를 좁힐 수 있다.

```css
@scope (.card) { p { margin: 0; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@scope](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@scope)

### `@starting-style`

요소가 첫 스타일 갱신을 받을 때 전환의 출발점으로 쓸 속성 시작값을 정의한다.

```css
@starting-style { dialog { opacity: 0; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@starting-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@starting-style)

### `@supports`

브라우저가 특정 CSS 기능을 지원하는지에 따라 선언을 적용한다. 흔히 feature query라고 부른다.

```css
@supports (display: grid) { .layout { display: grid; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@supports](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@supports)

### `@view-transition`

문서 사이를 이동할 때 현재 문서와 목적지 문서가 뷰 전환을 하도록 선택한다.

```css
@view-transition { navigation: auto; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@view-transition](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@view-transition)

## At-rule descriptors

### `@counter-style` 서술자

**`additive-symbols`.** `@counter-style`의 `system` 서술자 값이 additive일 때 카운터 기호를 지정한다.  
MDN: [additive-symbols](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@counter-style/additive-symbols)

**`fallback`.** 정의 중인 카운터 스타일을 만들 수 없을 때 대신 쓸 카운터 스타일을 지정한다.  
MDN: [fallback](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@counter-style/fallback)

**`negative`.** 사용자 정의 카운터에서 음수 값을 어떻게 나타낼지 정의한다.  
MDN: [negative](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@counter-style/negative)

**`pad`.** 마커 표현의 최소 길이를 정한다.  
MDN: [pad](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@counter-style/pad)

**`prefix`.** 카운터 마커 표현의 앞에 붙일 내용을 지정한다.  
MDN: [prefix](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@counter-style/prefix)

**`range`.** 그 스타일을 적용할 카운터 값의 범위를 하나 이상 지정한다.  
MDN: [range](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@counter-style/range)

**`speak-as`.** 그 `@counter-style`로 만든 카운터 기호를 음성으로 어떻게 읽을지 지정한다.  
MDN: [speak-as](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@counter-style/speak-as)

**`suffix`.** 마커 표현의 끝에 붙일 내용을 지정한다.  
MDN: [suffix](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@counter-style/suffix)

**`symbols`.** 지정한 체계에서 카운터 표현을 만들 기호를 지정한다.  
MDN: [symbols](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@counter-style/symbols)

**`system`.** 카운터의 정수 값을 문자열 표현으로 바꾸는 알고리즘을 지정한다.  
MDN: [system](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@counter-style/system)

```css
@counter-style pad-num { system: numeric; symbols: "0" "1" "2" "3" "4" "5" "6" "7" "8" "9"; pad: 2 "0"; }
```

### `@font-face` 서술자

**`ascent-override`.** 글꼴의 ascent 메트릭, 즉 기준선 위 높이를 정의한다.  
MDN: [ascent-override](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/ascent-override)

**`descent-override`.** 글꼴의 descent 메트릭, 즉 기준선 아래 높이를 정의한다.  
MDN: [descent-override](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/descent-override)

**`font-display`.** 글꼴이 내려받아졌는지와 시점에 따라 글꼴 면을 어떻게 보여 줄지 정한다.  
MDN: [font-display](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/font-display)

**`font-family`.** `@font-face`로 지정한 글꼴의 글꼴 가족을 정한다.  
MDN: [font-family](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/font-family)

**`font-feature-settings`.** `@font-face`로 정의한 글꼴의 초기 기능 설정을 정의한다.  
MDN: [font-feature-settings](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/font-feature-settings)

**`font-stretch`.** 보통, 좁은, 넓은 글꼴 면을 지정한다.  
MDN: [font-stretch](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/font-stretch)

**`font-style`.** `@font-face` 글꼴의 스타일을 지정한다.  
MDN: [font-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/font-style)

**`font-variation-settings`.** `@font-face` 규칙에서 OpenType 또는 TrueType의 낮은 수준 변형을 지정한다.  
MDN: [font-variation-settings](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/font-variation-settings)

**`font-weight`.** 하나의 굵기 또는 굵기 범위를 지정한다.  
MDN: [font-weight](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/font-weight)

**`font-width`.** 보통, 좁은, 넓은 글꼴 면을 지정한다. reference 색인에는 있으나, 이번에 연 at-rules 색인 페이지의 서술자 목록에는 없었다.  
MDN: [font-width](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/font-width)

**`line-gap-override`.** 글꼴의 line-gap 메트릭을 정의한다.  
MDN: [line-gap-override](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/line-gap-override)

**`size-adjust`.** 이 글꼴의 글리프 윤곽과 메트릭에 곱할 배율을 정의한다.  
MDN: [size-adjust](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/size-adjust)

**`src`.** 글꼴 데이터가 들어 있는 자원을 지정한다. `@font-face` 규칙이 유효하려면 필요하다.  
MDN: [src](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/src)

**`unicode-range`.** `@font-face`로 정의한 글꼴에서 사용할 문자 범위를 정한다.  
MDN: [unicode-range](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/unicode-range)

```css
@font-face { font-family: "Body"; src: url("/body.woff2"); font-display: swap; }
```

### `@font-feature-values` 서술자

**`font-display`.** 글꼴 면이 내려받아졌는지에 따라 기본 표시 방식을 정한다.  
MDN: [font-display](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-feature-values/font-display)

### `@font-palette-values` 서술자

**`base-palette`.** 새 팔레트를 만들 때 쓸 미리 정의된 팔레트의 이름이나 번호를 지정한다.  
MDN: [base-palette](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-palette-values/base-palette)

**`font-family`.** 팔레트 값을 적용할 글꼴 가족을 지정한다.  
MDN: [font-family](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-palette-values/font-family)

**`override-colors`.** 고른 `base-palette`의 색을 덮어쓴다.  
MDN: [override-colors](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-palette-values/override-colors)

### `@page` 서술자

**`page-orientation`.** 인쇄 페이지의 회전을 제어한다.  
MDN: [page-orientation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@page/page-orientation)

**`size`.** 페이지를 나타내는 상자의 크기와 방향을 정의한다.  
MDN: [size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@page/size)

### `@property` 서술자

**`inherits`.** 등록한 사용자 정의 속성이 기본적으로 상속되는지 제어한다.  
MDN: [inherits](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@property/inherits)

**`initial-value`.** 등록한 사용자 정의 속성의 초기값을 지정한다. 필수 서술자다.  
MDN: [initial-value](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@property/initial-value)

**`syntax`.** 등록한 사용자 정의 속성에 허용되는 값의 타입을 정의한다.  
MDN: [syntax](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@property/syntax)
