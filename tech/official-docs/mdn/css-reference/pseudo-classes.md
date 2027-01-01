# CSS 의사 클래스

출처는 [Pseudo-classes](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-classes)다. 앞부분은 그 페이지의 묶음을 따른다. Alphabetical index에는 표준 의사 클래스 **81**개, Non-standard pseudo-classes에는 **15**개가 있다. 합은 reference 알파벳 색인의 의사 클래스 **96**개와 같다.

묶음 목록에 없고 알파벳 색인에만 있는 표준 이름은 `:interest-source`, `:interest-target`, `:target-after`, `:target-before`다. Page pseudo-classes 묶음의 `:blank`는 인쇄된 빈 페이지를 뜻하며, 입력용 `:blank`와 reference 문서 URL이 다르다. 페이지 묶음의 `:blank`는 이 Pseudo-classes 페이지의 해당 절로만 연결된다.

목록으로 돌아가기: [00-index.md](00-index.md)

## Elemental pseudo-classes

### `:defined`

**역할.** 정의된 요소

브라우저에 내장된 표준 요소와, 성공적으로 정의된 사용자 정의 요소를 포함해 정의된 요소를 나타낸다.

**예시.**

```css
my-card:defined { display: block; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:defined](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:defined)

### `:heading`

**역할.** 모든 제목

문서의 모든 제목 요소에 맞는다.

**예시.**

```css
:heading { line-height: 1.2; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:heading](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:heading)

## Element display state pseudo-classes

### `:open`

**역할.** 열린 상태

열림과 닫힘 상태가 있는 요소가 현재 열린 상태일 때 나타낸다.

**예시.**

```css
details:open { border-color: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:open](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:open)

### `:popover-open`

**역할.** 열린 팝오버

`popover` 속성이 있고 보이는 상태인 팝오버 요소를 나타낸다.

**예시.**

```css
[popover]:popover-open { opacity: 1; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:popover-open](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:popover-open)

### `:modal`

**역할.** 모달 상태

바깥 요소와의 상호작용을 닫을 때까지 막는 상태의 요소에 맞는다. 여러 요소가 맞을 수 있지만, 입력을 받는 것은 하나다.

**예시.**

```css
dialog:modal { border: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:modal](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:modal)

### `:fullscreen`

**역할.** 전체 화면

현재 전체 화면 모드인 모든 요소에 맞는다.

**예시.**

```css
video:fullscreen { background: black; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:fullscreen](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:fullscreen)

### `:picture-in-picture`

**역할.** 화면 속 화면

현재 화면 속 화면 모드인 요소에 맞는다.

**예시.**

```css
video:picture-in-picture { outline: 2px solid navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:picture-in-picture](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:picture-in-picture)

### `:xr-overlay`

**역할.** XR 오버레이

몰입형 AR 또는 VR에서 페이지를 볼 때 DOM 오버레이 요소에 맞는다.

MDN 표시: experimental.

**예시.**

```css
#overlay:xr-overlay { background: transparent; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:xr-overlay](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:xr-overlay)

## Input pseudo-classes

### `:enabled`

**역할.** 사용 가능

선택, 클릭, 입력, 초점처럼 활성화할 수 있는 요소를 나타낸다.

**예시.**

```css
input:enabled { background: white; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:enabled](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:enabled)

### `:disabled`

**역할.** 사용 불가

활성화하거나 초점을 받을 수 없는 요소를 나타낸다.

**예시.**

```css
input:disabled { opacity: 0.5; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:disabled](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:disabled)

### `:read-only`

**역할.** 읽기 전용

사용자가 편집할 수 없는 요소를 고른다. `:read-write`에 맞지 않는 요소에도 맞는다.

**예시.**

```css
input:read-only { background: #f4f4f4; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:read-only](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:read-only)

### `:read-write`

**역할.** 편집 가능

사용자가 편집할 수 있는 입력이나 텍스트 영역을 나타낸다.

**예시.**

```css
textarea:read-write { background: white; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:read-write](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:read-write)

### `:placeholder-shown`

**역할.** 자리표시 문구 표시

현재 자리표시 텍스트를 보여 주는 `input` 또는 `textarea`를 나타낸다.

**예시.**

```css
input:placeholder-shown { color: #666; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:placeholder-shown](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:placeholder-shown)

### `:autofill`

**역할.** 자동 채움

브라우저가 `input` 값을 자동으로 채웠을 때 맞는다. 사용자가 필드를 고치면 더 이상 맞지 않는다.

**예시.**

```css
input:autofill { background: #eef; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:autofill](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:autofill)

### `:default`

**역할.** 기본 폼 요소

관련된 요소 묶음에서 기본값인 폼 요소를 고른다.

**예시.**

```css
input:default { outline: 1px solid navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:default](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:default)

### `:checked`

**역할.** 선택된 상태

켜진 라디오, 체크박스, 또는 `select` 안의 선택된 `option`을 나타낸다.

**예시.**

```css
input:checked { accent-color: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:checked](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:checked)

### `:indeterminate`

**역할.** 중간 상태

상태가 중간인 폼 요소를 나타낸다. 스크립트로 중간 상태가 된 체크박스, 모두 해제된 라디오 묶음, 값 속성이 없는 `progress` 등이 여기에 해당한다.

**예시.**

```css
input:indeterminate { outline: 1px dashed #666; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:indeterminate](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:indeterminate)

### `:blank`

**역할.** 빈 입력

`input`이나 `textarea`처럼 사용자 입력이 비어 있는 요소를 고른다.

MDN 표시: experimental.

**예시.**

```css
input:blank { border-color: #ccc; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:blank](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:blank)

### `:valid`

**역할.** 유효한 값

내용이 검증을 통과한 `input`이나 다른 폼 요소를 나타낸다.

**예시.**

```css
input:valid { border-color: green; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:valid](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:valid)

### `:invalid`

**역할.** 유효하지 않은 값

내용이 검증에 실패한 `form`, `fieldset`, `input` 등을 나타낸다.

**예시.**

```css
input:invalid { border-color: #a00; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:invalid](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:invalid)

### `:in-range`

**역할.** 범위 안

현재 값이 `min`과 `max`가 정한 범위 안에 있는 `input`을 나타낸다.

**예시.**

```css
input:in-range { border-color: green; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:in-range](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:in-range)

### `:out-of-range`

**역할.** 범위 밖

현재 값이 `min`과 `max` 범위 밖에 있는 `input`을 나타낸다.

**예시.**

```css
input:out-of-range { border-color: #a00; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:out-of-range](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:out-of-range)

### `:required`

**역할.** 필수 입력

`required` 속성이 있는 `input`, `select`, `textarea`를 나타낸다.

**예시.**

```css
input:required { border-inline-start: 3px solid navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:required](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:required)

### `:optional`

**역할.** 선택 입력

`required` 속성이 없는 `input`, `select`, `textarea`를 나타낸다.

**예시.**

```css
input:optional { border-inline-start: 3px solid #ccc; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:optional](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:optional)

### `:user-valid`

**역할.** 사용자 조작 뒤 유효

사용자가 조작한 뒤, 검증 제약에 맞게 값이 유효한 폼 요소를 나타낸다. `:valid`와 달리 사용자가 상호작용한 뒤에만 맞는다.

**예시.**

```css
input:user-valid { border-color: green; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:user-valid](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:user-valid)

### `:user-invalid`

**역할.** 사용자 조작 뒤 무효

사용자가 상호작용한 뒤, 검증 제약에 맞지 않는 폼 요소를 나타낸다.

**예시.**

```css
input:user-invalid { border-color: #a00; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:user-invalid](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:user-invalid)

## Linguistic pseudo-classes

### `:dir()`

**역할.** 글 방향

요소 안 텍스트의 방향에 따라 요소에 맞는다.

**예시.**

```css
p:dir(rtl) { text-align: right; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:dir](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:dir)

### `:lang()`

**역할.** 언어

요소가 어떤 언어로 판단되는지에 따라 맞는다.

**예시.**

```css
p:lang(ko) { line-break: strict; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:lang](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:lang)

## Location pseudo-classes

### `:any-link`

**역할.** 모든 하이퍼링크

방문 여부와 관계없이 하이퍼링크의 출발 앵커인 요소를 나타낸다. `href`가 있는 `a`와 `area`에 맞는다.

**예시.**

```css
a:any-link { color: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:any-link](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:any-link)

### `:link`

**역할.** 방문하지 않은 링크

아직 방문하지 않은 링크를 나타낸다. `href`가 있는 방문하지 않은 `a`와 `area`에 맞는다.

**예시.**

```css
a:link { color: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:link](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:link)

### `:visited`

**역할.** 방문한 링크

사용자가 링크를 방문한 뒤에 적용된다. 개인정보 보호 때문에 이 선택자로 바꿀 수 있는 스타일은 매우 제한된다.

**예시.**

```css
a:visited { color: purple; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:visited](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:visited)

### `:local-link`

**역할.** 같은 문서 링크

같은 문서로의 링크를 나타낸다. 대상의 절대 URL이 현재 문서 URL과 같은 하이퍼링크의 출발 앵커다.

MDN 표시: experimental.

**예시.**

```css
a:local-link { font-weight: 600; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:local-link](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:local-link)

### `:target`

**역할.** URL 대상

문서의 대상 요소를 고른다. 문서를 불러올 때 URL 프래그먼트로 대상이 정해진다.

**예시.**

```css
:target { outline: 2px solid navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:target](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:target)

### `:scope`

**역할.** 선택 범위 기준

선택자가 맞춰 볼 기준점, 즉 범위가 되는 요소를 나타낸다.

**예시.**

```css
:scope { padding: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:scope](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:scope)

## Resource state pseudo-classes

### `:playing`

**역할.** 재생 중

`audio`나 `video`처럼 재생 가능한 요소가 재생 중일 때의 상태를 나타낸다. 사용자 의도 없이 잠시 멈춘 경우도 재생 중으로 본다.

**예시.**

```css
video:playing { outline: 2px solid green; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:playing](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:playing)

### `:paused`

**역할.** 일시 정지

재생 가능한 요소가 일시 정지, 즉 재생 중이 아닐 때를 나타낸다.

**예시.**

```css
video:paused { opacity: 0.8; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:paused](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:paused)

### `:seeking`

**역할.** 탐색 중

재생 위치를 찾는 중인 재생 가능 요소를 나타낸다. 사용자가 특정 위치의 재생을 요청했지만 아직 그 위치에 도달하지 않은 상태다.

**예시.**

```css
video:seeking { outline: 2px dashed navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:seeking](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:seeking)

### `:buffering`

**역할.** 버퍼링

재생 가능한 요소가 미디어 자원을 버퍼링하고 있을 때를 나타낸다.

**예시.**

```css
video:buffering { opacity: 0.7; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:buffering](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:buffering)

### `:stalled`

**역할.** 재생 정체

재생이 정체된 재생 가능 요소를 나타낸다. 데이터를 한동안 받지 못한 상태이며, `:buffering`과는 다르다.

**예시.**

```css
video:stalled { outline: 2px solid #a00; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:stalled](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:stalled)

### `:muted`

**역할.** 음소거

소리를 낼 수 있지만 음소거된 `audio`나 `video`를 나타낸다.

**예시.**

```css
video:muted { outline: 2px solid #666; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:muted](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:muted)

### `:volume-locked`

**역할.** 음량 잠금

소리를 낼 수 있지만 미디어 요소의 음량이 사용자에 의해 잠긴 상태를 나타낸다.

**예시.**

```css
video:volume-locked { opacity: 0.8; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:volume-locked](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:volume-locked)

## Time-dimensional pseudo-classes

### `:current`

**역할.** 현재 표시 구간

현재 표시되거나 강조되는 요소, 또는 그 조상을 나타낸다.

MDN 표시: experimental.

**예시.**

```css
p:current { background: #ffd; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:current](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:current)

### `:past`

**역할.** 지난 구간

`:current`에 맞는 요소보다 완전히 앞에 나타나는 요소에 맞는 시간 차원 의사 클래스다. WebVTT 자막 같은 경우에 쓴다.

**예시.**

```css
p:past { opacity: 0.6; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:past](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:past)

### `:future`

**역할.** 이후 구간

`:current`에 맞는 요소보다 완전히 뒤에 나타나는 요소에 맞는다.

**예시.**

```css
p:future { opacity: 0.6; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:future](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:future)

## Tree-structural pseudo-classes

### `:root`

**역할.** 문서 루트

문서를 나타내는 트리의 루트 요소에 맞는다. HTML에서는 `html` 요소이며, 명시도는 `html`보다 높다.

**예시.**

```css
:root { --brand: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:root](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:root)

### `:empty`

**역할.** 자식 없음

자식이 없는 요소를 나타낸다. 자식은 요소 노드나 텍스트일 수 있다. 주석과 CSS `content`는 비어 있음 판단에 영향을 주지 않는다.

**예시.**

```css
p:empty { display: none; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:empty](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:empty)

### `:nth-child()`

**역할.** 앞에서 센 형제 순번

부모의 자식 목록에서 요소의 순번에 따라 맞춘다.

**예시.**

```css
li:nth-child(odd) { background: #f6f6f6; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:nth-child](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:nth-child)

### `:nth-last-child()`

**역할.** 뒤에서 센 형제 순번

형제 묶음에서 끝에서부터 센 위치에 따라 맞춘다.

**예시.**

```css
li:nth-last-child(1) { font-weight: 600; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:nth-last-child](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:nth-last-child)

### `:first-child`

**역할.** 첫 자식

형제 요소 가운데 첫 요소를 나타낸다.

**예시.**

```css
li:first-child { margin-top: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:first-child](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:first-child)

### `:last-child`

**역할.** 마지막 자식

형제 요소 가운데 마지막 요소를 나타낸다.

**예시.**

```css
li:last-child { margin-bottom: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:last-child](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:last-child)

### `:only-child`

**역할.** 유일한 자식

형제가 없는 요소를 나타낸다.

**예시.**

```css
p:only-child { margin: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:only-child](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:only-child)

### `:heading()`

**역할.** 지정한 제목 수준

쉼표로 나눈 정수 목록과 수준이 맞는 제목 요소를 나타낸다. 여러 제목 수준을 한꺼번에 스타일링할 수 있다.

MDN 표시: experimental.

**예시.**

```css
:heading(2, 3) { color: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:heading_function](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:heading_function)

### `:nth-of-type()`

**역할.** 같은 타입 순번

같은 타입, 즉 같은 태그 이름의 형제 가운데 위치에 따라 맞춘다.

**예시.**

```css
p:nth-of-type(2) { margin-top: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:nth-of-type](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:nth-of-type)

### `:nth-last-of-type()`

**역할.** 같은 타입 뒤에서 센 순번

같은 타입의 형제 가운데 끝에서부터 센 위치에 따라 맞춘다.

**예시.**

```css
p:nth-last-of-type(1) { margin-bottom: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:nth-last-of-type](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:nth-last-of-type)

### `:first-of-type`

**역할.** 같은 타입의 첫 요소

형제 가운데 그 타입의 첫 요소를 나타낸다.

**예시.**

```css
p:first-of-type { margin-top: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:first-of-type](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:first-of-type)

### `:last-of-type`

**역할.** 같은 타입의 마지막 요소

형제 가운데 그 타입의 마지막 요소를 나타낸다.

**예시.**

```css
p:last-of-type { margin-bottom: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:last-of-type](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:last-of-type)

### `:only-of-type`

**역할.** 같은 타입의 유일한 요소

같은 타입의 형제가 없는 요소를 나타낸다.

**예시.**

```css
img:only-of-type { display: block; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:only-of-type](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:only-of-type)

## Shadow-structural pseudo-classes

### `:host`

**역할.** 섀도 호스트

이 CSS가 들어 있는 섀도 DOM의 섀도 호스트를 고른다. 섀도 DOM 안에서 사용자 정의 요소를 고를 때 쓴다.

**예시.**

```css
:host { display: block; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:host](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:host)

### `:host()`

**역할.** 조건이 맞는 섀도 호스트

매개변수로 준 선택자가 섀도 호스트에 맞을 때만 그 호스트를 고른다. 섀도 DOM 밖에서는 효과가 없다.

**예시.**

```css
:host(.wide) { display: grid; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:host_function](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:host_function)

### `:host-context()`

**역할.** 호스트 조상 조건

섀도 호스트와 그 DOM 조상의 선택자에 따라 섀도 DOM 안의 요소를 다르게 스타일링하게 한다.

MDN 표시: deprecated.

**예시.**

```css
:host-context(.theme-dark) { color: white; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:host-context](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:host-context)

### `:has-slotted`

**역할.** 슬롯에 내용 있음

`slot` 요소의 내용이 비어 있지 않거나 기본값을 쓰지 않을 때 맞는다.

**예시.**

```css
slot:has-slotted { display: block; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:has-slotted](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:has-slotted)

## User action pseudo-classes

### `:hover`

**역할.** 포인터 올림

포인팅 장치로 사용자가 요소와 상호작용할 때 맞는다. 보통 마우스 버튼을 누르지 않고 포인터를 요소 위에 올릴 때다.

**예시.**

```css
a:hover { text-decoration: underline; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:hover](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:hover)

### `:active`

**역할.** 누르는 중

사용자가 활성화하고 있는 요소를 나타낸다. 마우스를 쓰면 보통 기본 버튼을 누르는 동안이다.

**예시.**

```css
button:active { translate: 0 1px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:active](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:active)

### `:focus`

**역할.** 초점

초점을 받은 요소를 나타낸다. 클릭, 탭, Tab 키 선택으로 보통 일어난다.

**예시.**

```css
input:focus { outline: 2px solid navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus)

### `:focus-visible`

**역할.** 보여야 하는 초점

요소가 `:focus`에 맞고, 사용자 에이전트가 초점을 드러내야 한다고 판단할 때 적용된다.

**예시.**

```css
button:focus-visible { outline: 2px solid navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible)

### `:focus-within`

**역할.** 자신 또는 자손 초점

요소 자신이나 그 자손 가운데 초점이 있으면 맞는다. 섀도 트리 안의 자손도 포함한다.

**예시.**

```css
form:focus-within { border-color: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-within](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-within)

### `:target-current`

**역할.** 현재 스크롤 마커

스크롤 마커 그룹에서 현재 스크롤된 활성 스크롤 마커를 고른다.

MDN 표시: experimental.

**예시.**

```css
a:target-current { font-weight: 700; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:target-current](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:target-current)

## Functional pseudo-classes

### `:is()`

**역할.** 선택자 목록 가운데 하나

선택자 목록을 받아, 그 목록의 선택자 하나로 고를 수 있는 요소를 모두 고른다. 긴 선택자를 짧게 쓸 때 유용하다.

**예시.**

```css
:is(h1, h2, h3) { line-height: 1.2; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:is](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:is)

### `:not()`

**역할.** 선택자 부정

선택자 목록에 맞지 않는 요소를 나타낸다. 특정 항목이 선택되지 않게 하므로 부정 의사 클래스라고 한다.

**예시.**

```css
li:not(.done) { color: inherit; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:not](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:not)

### `:where()`

**역할.** 명시도 없는 목록 선택

`:is()`처럼 선택자 목록 가운데 하나에 맞는 요소를 고른다.

**예시.**

```css
:where(h1, h2) { margin: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:where](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:where)

### `:has()`

**역할.** 관계 선택

이 요소를 기준으로 인자로 준 상대 선택자가 하나 이상의 요소에 맞으면 그 요소를 나타낸다. 기준 요소에 대한 부모나 이전 형제를 고를 수 있다.

**예시.**

```css
.card:has(img) { display: grid; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:has](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:has)

## Custom state pseudo-classes

### `:state()`

**역할.** 사용자 정의 상태

지정한 사용자 정의 상태를 가진 사용자 정의 요소에 맞는다.

**예시.**

```css
fancy-toggle:state(on) { color: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:state](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:state)

## Page pseudo-classes

### `:left`

**역할.** 왼쪽 페이지

`@page`와 함께 쓰이며, 인쇄 문서의 모든 왼쪽 페이지를 나타낸다.

**예시.**

```css
@page :left { margin-left: 2cm; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:left](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:left)

### `:right`

**역할.** 오른쪽 페이지

`@page`와 함께 쓰이며, 인쇄 문서의 모든 오른쪽 페이지를 나타낸다.

**예시.**

```css
@page :right { margin-right: 2cm; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:right](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:right)

### `:first`

**역할.** 첫 페이지

`@page`와 함께 쓰이며, 인쇄 문서의 첫 페이지를 나타낸다. 일반 요소의 첫 자식은 `:first-child`다.

**예시.**

```css
@page :first { margin-top: 3cm; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:first](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:first)

### `:blank` (인쇄 페이지)

**역할.** 인쇄 문서의 빈 페이지.

인쇄 문서에서 빈 페이지를 나타낸다. Page pseudo-classes 묶음이 이 뜻을 적는다. 입력 요소의 `:blank`와는 쓰임이 다르다.

**예시.**

```css
@page :blank { margin: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-classes#blank_2](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-classes#blank_2)

## View transition pseudo-classes

### `:active-view-transition`

**역할.** 진행 중인 뷰 전환

뷰 전환이 진행 중일 때 문서의 루트 요소에 맞고, 전환이 끝나면 더 이상 맞지 않는다.

**예시.**

```css
:active-view-transition { overflow: hidden; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:active-view-transition](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:active-view-transition)

### `:active-view-transition-type()`

**역할.** 특정 종류의 뷰 전환

지정한 종류 하나 이상의 뷰 전환이 진행 중일 때 요소에 맞고, 전환이 끝나면 더 이상 맞지 않는다.

**예시.**

```css
:active-view-transition-type(slide) { view-transition-name: none; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:active-view-transition-type](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:active-view-transition-type)

## Alphabetical index에만 있는 의사 클래스

### `:interest-source`

**역할.** 관심이 표시된 호출 요소

관심이 표시된 interest invoker 요소를 나타낸다.

MDN 표시: experimental.

**예시.**

```css
button:interest-source { outline: 2px solid navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:interest-source](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:interest-source)

### `:interest-target`

**역할.** 관심 대상

interest invoker에 관심이 표시되었을 때, 그 호출 요소에 연결된 대상 요소를 나타낸다.

MDN 표시: experimental.

**예시.**

```css
.tip:interest-target { opacity: 1; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:interest-target](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:interest-target)

### `:target-after`

**역할.** 현재 마커 뒤

스크롤 마커 그룹에서 활성 스크롤 마커, 즉 `:target-current` 뒤에 오는 스크롤 마커를 고른다.

MDN 표시: experimental.

**예시.**

```css
a:target-after { opacity: 0.6; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:target-after](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:target-after)

### `:target-before`

**역할.** 현재 마커 앞

스크롤 마커 그룹에서 활성 스크롤 마커 앞에 오는 스크롤 마커를 고른다.

MDN 표시: experimental.

**예시.**

```css
a:target-before { opacity: 0.6; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:target-before](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:target-before)

## Non-standard pseudo-classes

### `:-moz-broken`

**역할.** 깨진 이미지

깨진 이미지 링크를 나타내는 요소에 맞는 Mozilla 확장이다.

MDN 표시: deprecated, nonstandard.

**예시.**

```css
img:-moz-broken { outline: 1px solid #a00; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-broken](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-broken)

### `:-moz-drag-over`

**역할.** 드래그 오버

요소에 dragover 이벤트가 호출될 때 맞는 Mozilla 확장이다.

MDN 표시: nonstandard.

**예시.**

```css
.drop:-moz-drag-over { background: #eef; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-drag-over](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-drag-over)

### `:-moz-first-node`

**역할.** 첫 자식 노드

다른 요소의 첫 자식 노드인 요소를 나타내는 Mozilla 확장이다. 앞에 공백이 아닌 텍스트가 있으면 `:first-child`와 달리 맞지 않는다.

MDN 표시: experimental, nonstandard.

**예시.**

```css
p:-moz-first-node { margin-top: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-first-node](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-first-node)

### `:-moz-handler-blocked`

**역할.** 핸들러 차단

핸들러가 차단되어 표시할 수 없는 요소에 맞는 Mozilla 확장이다.

MDN 표시: nonstandard.

**예시.**

```css
object:-moz-handler-blocked { outline: 1px solid #a00; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-handler-blocked](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-handler-blocked)

### `:-moz-handler-crashed`

**역할.** 플러그인 충돌

그리기를 맡은 플러그인이 충돌해 표시할 수 없는 요소에 맞는 Mozilla 확장이다.

MDN 표시: nonstandard.

**예시.**

```css
object:-moz-handler-crashed { outline: 1px solid #a00; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-handler-crashed](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-handler-crashed)

### `:-moz-handler-disabled`

**역할.** 핸들러 사용 중지

사용자가 핸들러를 사용 중지해 표시할 수 없는 요소에 맞는 Mozilla 확장이다.

MDN 표시: nonstandard.

**예시.**

```css
object:-moz-handler-disabled { opacity: 0.6; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-handler-disabled](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-handler-disabled)

### `:-moz-last-node`

**역할.** 마지막 자식 노드

다른 요소의 마지막 자식 노드인 요소를 나타내는 Mozilla 확장이다. 뒤에 공백이 아닌 텍스트가 있으면 `:last-child`와 달리 맞지 않는다.

MDN 표시: experimental, nonstandard.

**예시.**

```css
p:-moz-last-node { margin-bottom: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-last-node](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-last-node)

### `:-moz-loading`

**역할.** 아직 불러오지 않음

아직 불러오기 시작하지 않아 표시할 수 없는 요소에 맞는 Mozilla 확장이다. 불러오는 중인 이미지는 맞지 않는다.

MDN 표시: nonstandard.

**예시.**

```css
img:-moz-loading { background: #eee; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-loading](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-loading)

### `:-moz-locale-dir(ltr)`

**역할.** 왼쪽에서 오른쪽 UI

사용자 인터페이스가 왼쪽에서 오른쪽으로 표시될 때 요소에 맞는 Mozilla 확장이다.

MDN 표시: nonstandard.

**예시.**

```css
:-moz-locale-dir(ltr) { direction: ltr; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-locale-dir_ltr](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-locale-dir_ltr)

### `:-moz-locale-dir(rtl)`

**역할.** 오른쪽에서 왼쪽 UI

사용자 인터페이스가 오른쪽에서 왼쪽으로 표시될 때 요소에 맞는 Mozilla 확장이다.

MDN 표시: nonstandard.

**예시.**

```css
:-moz-locale-dir(rtl) { direction: rtl; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-locale-dir_rtl](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-locale-dir_rtl)

### `:-moz-only-whitespace`

**역할.** 공백만 있는 요소

공백만 있는 텍스트 노드만 담은 요소에 맞는다. 빈 텍스트 노드만 있거나 자식이 없는 요소도 포함한다.

MDN 표시: nonstandard.

**예시.**

```css
p:-moz-only-whitespace { display: none; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-only-whitespace](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-only-whitespace)

### `:-moz-submit-invalid`

**역할.** 유효하지 않은 폼의 제출 버튼

내용이 검증 제약에 맞지 않는 폼의 제출 `button`을 나타내는 Mozilla 확장이다.

MDN 표시: nonstandard.

**예시.**

```css
button:-moz-submit-invalid { opacity: 0.6; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-submit-invalid](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-submit-invalid)

### `:-moz-suppressed`

**역할.** 차단된 사이트의 이미지

지정한 사이트의 이미지 불러오기가 차단되어 억제된 이미지를 나타내는 요소에 맞는 Mozilla 확장이다.

MDN 표시: nonstandard.

**예시.**

```css
img:-moz-suppressed { outline: 1px dashed #666; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-suppressed](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-suppressed)

### `:-moz-user-disabled`

**역할.** 이미지 사용 중지

사용자 설정으로 이미지가 완전히 꺼져 불러오지 않은 이미지를 나타내는 요소에 맞는 Mozilla 확장이다.

MDN 표시: nonstandard.

**예시.**

```css
img:-moz-user-disabled { outline: 1px dashed #666; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-user-disabled](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-user-disabled)

### `:-moz-window-inactive`

**역할.** 비활성 창

요소가 비활성 창 안에 있을 때 맞는 Mozilla 확장이다.

MDN 표시: nonstandard.

**예시.**

```css
:-moz-window-inactive { opacity: 0.7; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-window-inactive](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:-moz-window-inactive)
