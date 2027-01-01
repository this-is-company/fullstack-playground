# HTML 전역 속성

출처는 MDN [Global attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)다. 전역 속성은 모든 HTML 요소에 공통인 속성이다. 어떤 요소에서는 효과가 없을 수 있다. 표준에 없는 요소에도 지정할 수 있다.

이 페이지의 **List of global attributes**에 이름이 따로 설명된 항목은 **39**개다. 속성 목록 페이지에도 전역 속성으로 표시된 이름이 있지만, `anchor`, `autocorrect`, `autofocus`, `containertiming`, `containertimingignore`, `exportparts`, `headingoffset`, `headingreset`, `inert`, `is`, `itemid`, `itemref`, `itemscope`, `itemtype`, `nonce`, `part`, `popover`, `virtualkeyboardpolicy`, `writingsuggestions`는 전역 속성 페이지에만 있다. 속성 목록의 `aria-*`와, 속성 목록에는 있으나 전역 목록에는 없는 `elementtiming`은 속성 파일에 있다.

목록으로 돌아가기: [00-index.md](00-index.md)

## 전역 속성 39개

## `accesskey`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

현재 요소의 키보드 단축키를 만들기 위한 힌트다. 값은 공백으로 구분한 글자 목록이다. 브라우저는 컴퓨터 키보드 배열에 있는 첫 글자를 써야 한다.

**예시.**

```html
<button accesskey="s">저장</button>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/accesskey](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/accesskey)

## `anchor`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

위치를 정한 요소를 앵커 요소와 연결한다. 값은 앵커로 쓸 요소의 `id`다. 그다음 CSS anchor positioning으로 위치를 정할 수 있다.

**예시.**

```html
<div anchor="tip-anchor">설명</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/anchor](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/anchor)

## `autocapitalize`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

입력한 글을 자동으로 대문자로 바꿀지, 바꾼다면 어떤 방식으로 바꿀지 제어한다.

**예시.**

```html
<input name="name" autocapitalize="words">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/autocapitalize](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/autocapitalize)

## `autocorrect`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

입력 글의 맞춤법 오류를 자동으로 고칠지 제어한다. 편집 가능한 글에 적용할 수 있다. `type`이 `password`, `email`, `url`인 `<input>`에는 적용하지 않는다.

**예시.**

```html
<textarea autocorrect="on"></textarea>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/autocorrect](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/autocorrect)

## `autofocus`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

페이지를 불러올 때, 또는 이 요소가 들어 있는 `<dialog>`가 표시되는 즉시 초점을 받게 한다. 불리언 속성이며 처음 값은 거짓이다.

**예시.**

```html
<input name="q" autofocus>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/autofocus](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/autofocus)

## `class`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

요소의 클래스 이름을 공백으로 구분한 목록이다. CSS의 클래스 선택자나 `Document.getElementsByClassName()`으로 요소를 고를 수 있다.

**예시.**

```html
<p class="note warn">주의</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/class](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/class)

## `containertiming`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

`PerformanceObserver`가 `"container"` 종류로 관찰할 컨테이너 루트로 요소를 표시하는 문자열이다. 값이 그 컨테이너를 식별한다.

**예시.**

```html
<section containertiming="results">...</section>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/containertiming](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/containertiming)

## `containertimingignore`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

이 요소와 그 자손이, `containertiming`으로 표시된 조상 요소의 시간 측정에 기여하지 않게 하는 불리언 속성이다.

**예시.**

```html
<div containertimingignore>광고</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/containertimingignore](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/containertimingignore)

## `contenteditable`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

사용자가 요소를 편집할 수 있는지 나타내는 열거 속성이다. 값은 `true` 또는 빈 문자열이면 편집 가능, `false`이면 편집 불가, `plaintext-only`이면 날글자만 편집하고 서식은 끈다.

**예시.**

```html
<div contenteditable="plaintext-only">메모</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/contenteditable](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/contenteditable)

## `data-*`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

사용자 정의 데이터 속성이다. HTML과 DOM 사이에서 스크립트가 쓸 정보를 주고받게 한다. 값은 `HTMLElement.dataset`으로 읽을 수 있다.

**예시.**

```html
<article data-id="12">...</article>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/data-*](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/data-*)

## `dir`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

요소 글의 방향을 나타내는 열거 속성이다. `ltr`은 왼쪽에서 오른쪽, `rtl`은 오른쪽에서 왼쪽, `auto`는 사용자 에이전트가 글자를 보고 방향을 정하게 한다.

**예시.**

```html
<p dir="auto">...</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/dir](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/dir)

## `draggable`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

Drag and Drop API로 요소를 끌 수 있는지 나타내는 열거 속성이다. 값은 `true` 또는 `false`다.

**예시.**

```html
<img src="a.png" alt="" draggable="true">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/draggable](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/draggable)

## `enterkeyhint`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

가상 키보드의 Enter 키에 보여 줄 동작 이름이나 아이콘의 힌트다.

**예시.**

```html
<input enterkeyhint="search" name="q">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/enterkeyhint](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/enterkeyhint)

## `exportparts`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

중첩된 섀도 트리의 shadow part를 감싸는 light tree로 넘겨 내보내게 한다.

**예시.**

```html
<my-card exportparts="title"></my-card>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/exportparts](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/exportparts)

## `headingoffset`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

안에 있는 제목 요소의 계산된 제목 단계를 올린다. 작성할 때 쓰는 태그 이름은 바뀌지 않는다.

**예시.**

```html
<section headingoffset="1"><h1>소제목</h1></section>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/headingoffset](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/headingoffset)

## `headingreset`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

조상 요소의 `headingoffset` 값이 이 요소 안의 제목에 적용되지 않게 하는 불리언 속성이다.

**예시.**

```html
<aside headingreset><h2>관련 글</h2></aside>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/headingreset](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/headingreset)

## `hidden`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

요소가 아직, 또는 더 이상 관련이 없음을 나타내는 열거 속성이다. 브라우저는 그런 요소를 그리지 않는다. 정당하게 보여 줄 수 있는 내용을 숨기는 데 쓰면 안 된다.

**예시.**

```html
<div hidden>로그인 뒤에 표시</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/hidden](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/hidden)

## `id`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

문서 전체에서 유일해야 하는 식별자다. 프래그먼트 링크, 스크립트, CSS에서 요소를 가리킬 때 쓴다.

**예시.**

```html
<section id="cart">...</section>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/id](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/id)

## `inert`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

브라우저가 그 요소에 대한 사용자 입력 이벤트를 무시하게 하는 불리언 값이다.

**예시.**

```html
<main inert>...</main>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inert](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inert)

## `inputmode`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

이 요소나 그 내용을 편집할 때 쓸 가상 키보드 구성의 힌트를 브라우저에 준다. 주로 `<input>`에 쓰지만, `contenteditable` 상태인 어떤 요소에도 쓸 수 있다.

**예시.**

```html
<input name="pin" inputmode="numeric">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode)

## `is`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

표준 HTML 요소가 등록된 customized built-in element처럼 동작하게 지정한다.

**예시.**

```html
<button is="expand-button">더 보기</button>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/is](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/is)

## `itemid`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

항목의 전역적으로 유일한 식별자다. `item*` 속성은 WHATWG HTML의 Microdata 기능이다.

**예시.**

```html
<div itemscope itemid="https://example.com/item/1"></div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/itemid](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/itemid)

## `itemprop`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

항목에 속성을 더한다. 모든 HTML 요소에 `itemprop`을 지정할 수 있고, 이름과 값의 쌍으로 이루어진다.

**예시.**

```html
<span itemprop="name">연필</span>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/itemprop](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/itemprop)

## `itemref`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

`itemscope`가 있는 요소의 자손이 아닌 속성을 그 항목에 연결한다. 값은 문서 다른 곳에 있는 요소의 id 목록이며, `itemid`가 아니다.

**예시.**

```html
<div itemscope itemref="extra"></div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/itemref](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/itemref)

## `itemscope`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

보통 `itemtype`과 함께, 이 블록의 HTML이 특정 항목에 관한 것임을 지정한다. `itemscope`는 항목을 만들고 `itemtype`의 범위를 정한다.

**예시.**

```html
<div itemscope itemtype="https://schema.org/Product"></div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/itemscope](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/itemscope)

## `itemtype`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

`itemprop`을 정의할 어휘의 URL을 지정한다. `itemscope`가 그 어휘가 적용될 범위를 정한다.

**예시.**

```html
<div itemscope itemtype="https://schema.org/Product"></div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/itemtype](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/itemtype)

## `lang`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

요소의 언어를 정의한다. 편집할 수 없는 요소의 언어이거나, 사용자가 편집 가능한 요소에 써야 하는 언어다. 값은 올바른 BCP 47 언어 태그여야 한다. `xml:lang`이 있으면 그쪽이 우선한다.

**예시.**

```html
<html lang="ko">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/lang](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/lang)

## `nonce`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

한 번만 쓰는 암호학적 nonce다. Content Security Policy가 해당 fetch를 허용할지 판단할 때 쓸 수 있다.

**예시.**

```html
<script nonce="r4nd0m" src="app.js"></script>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/nonce](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/nonce)

## `part`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

요소의 part 이름을 공백으로 구분한 목록이다. CSS는 `::part` 의사 요소로 섀도 트리 안의 특정 요소를 고르고 꾸밀 수 있다.

**예시.**

```html
<span part="label">이름</span>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/part](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/part)

## `popover`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

요소를 popover 요소로 지정한다. 열기 전까지 `display: none`으로 숨겨진다. `popovertarget`이 있는 `<button>`이나 `<input type="button">`, 또는 `HTMLElement.showPopover()`로 연다.

**예시.**

```html
<div id="menu" popover>메뉴</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/popover](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/popover)

## `role`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

내용의 의미 역할을 정의한다. 화면 낭독기와 다른 도구가 그 종류의 객체에 기대되는 방식으로 내용을 보여 주고 상호작용을 돕게 한다. 값은 ARIA 명세의 역할 이름이다.

**예시.**

```html
<div role="tablist">...</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/role](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/role)

## `slot`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

섀도 DOM 트리의 슬롯에 요소를 배정한다. `slot` 값이 `<slot>`의 `name`과 같으면 그 슬롯에 들어간다.

**예시.**

```html
<h2 slot="title">상품</h2>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/slot](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/slot)

## `spellcheck`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

요소의 맞춤법 오류를 검사해도 되는지 정의하는 열거 속성이다. 빈 문자열 또는 `true`이면 가능하면 검사하고, `false`이면 검사하지 않는다.

**예시.**

```html
<textarea spellcheck="false"></textarea>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/spellcheck](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/spellcheck)

## `style`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

요소에 적용할 CSS 선언을 담는다. MDN은 스타일을 별도 파일에 두는 편을 권하고, 이 속성과 `<style>`은 시험처럼 빠른 스타일에 주로 쓴다고 적는다.

**예시.**

```html
<p style="color: navy">안내</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/style](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/style)

## `tabindex`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

요소가 입력 초점을 받을 수 있는지, 순차 키보드 탐색에 참여하는지, 참여한다면 어느 위치인지를 나타내는 정수 속성이다. 음수는 초점은 받지만 순차 탐색으로는 닿지 않는다. `0`은 초점을 받고 순차 탐색에도 들어가며, 상대 순서는 플랫폼 관례를 따른다. 양수는 값이 커지는 순서로 초점을 옮긴다.

**예시.**

```html
<div tabindex="0">패널</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/tabindex](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/tabindex)

## `title`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

요소와 관련된 조언 정보를 담은 글이다. 흔히 툴팁으로 보여 주지만, 반드시 그렇게 보여 줄 필요는 없다.

**예시.**

```html
<p title="부가세 포함">12,000원</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/title](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/title)

## `translate`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

페이지를 현지화할 때 속성 값과 자식 텍스트 노드를 번역할지 지정하는 열거 속성이다. 빈 문자열 또는 `yes`이면 번역하고, `no`이면 번역하지 않는다.

**예시.**

```html
<p translate="no">MDN</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/translate](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/translate)

## `virtualkeyboardpolicy`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

태블릿이나 휴대전화처럼 하드웨어 키보드가 없을 수 있는 기기에서, 내용이 편집 가능한 요소의 화면 가상 키보드 동작을 제어하는 열거 속성이다. `auto` 또는 빈 문자열이면 초점을 받거나 탭할 때 키보드를 자동으로 보여 준다. `manual`이면 초점과 탭을 가상 키보드 상태와 분리한다.

**예시.**

```html
<div contenteditable virtualkeyboardpolicy="manual">메모</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/virtualkeyboardpolicy](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/virtualkeyboardpolicy)

## `writingsuggestions`

**적용 요소.** 모든 요소. MDN은 전역 속성을 모든 HTML 요소에 쓸 수 있다고 한다.

브라우저가 제공하는 글쓰기 제안을 이 요소의 범위에서 켤지 나타내는 열거 속성이다. `false`이면 끄고, `true` 또는 빈 문자열이면 켠다.

**예시.**

```html
<textarea writingsuggestions="false"></textarea>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/writingsuggestions](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/writingsuggestions)

## 폐기된 XHTML 속성

전역 속성 페이지는 기본 목록과 별도로, XHTML 명세에서 물려받았고 호환을 위해 남아 있지만 폐기된 속성으로 `xml:lang`과 `xml:base`를 적는다. 이 두 이름은 39개 목록의 개별 설명 항목에는 없다.

## `xml:lang`

**적용 요소.** 페이지는 이 이름을 전역적으로 남은 XHTML 속성으로 소개한다. 개별 적용 범위의 추가 설명은 이 페이지에 없다.

언어를 나타내는 XHTML 속성이다. 전역 속성 `lang`의 설명은 `xml:lang`이 `lang`보다 우선한다고 적는다.

**예시.**

```html
<p xml:lang="ko">안내</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

## `xml:base`

**적용 요소.** 페이지는 이 이름을 전역적으로 남은 XHTML 속성으로 소개한다. 개별 설명 문단은 이 페이지에 없다.

페이지는 이름만 적고, `xml:lang`과 함께 폐기되었지만 호환을 위해 유지된다고만 설명한다. 값의 형식과 세부 동작은 이 전역 속성 페이지에 나와 있지 않다.

**예시.**

```html
<p xml:base="https://example.com/">이름만 남은 속성</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

## ARIA `role`과 `aria-*`

페이지는 ARIA `role` 속성과 여러 `aria-*` 상태 및 속성이 접근성을 위해 존재한다고 적는다. `role`은 위 39개 목록에 설명이 있다. `aria-*`의 개별 이름은 이 페이지에 나열되어 있지 않다. 속성 목록 페이지는 `aria-*`를 모든 요소에 해당한다고 적고, 적용 가능 여부는 개별 ARIA 속성에 따른다고 한다.

- 이름: `aria-*`
- 적용 요소: 모든 요소. 개별 속성의 적용 범위는 그 ARIA 속성에 따라 다르다.
- 하는 일: 접근성 트리에서 요소의 상태나 속성을 바꾼다.
- 예시: `<button aria-expanded="false">메뉴</button>`
- MDN: [ARIA attributes](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes)

## 전역 이벤트 핸들러 속성

MDN은 아래 이름을 **List of global event handler attributes**로 따로 적는다. 개수는 **112**개다. HTML 이벤트 핸들러 속성은 권하지 않는다. 동작 방식은 속성 목록 페이지를 가리킨다.

이 속성들은 모든 요소에 적용되지만, 모든 요소에서 쓸모 있는 것은 아니다. 예를 들어 `onvolumechange`는 모든 요소가 받아들이고 `volumechange` 리스너를 붙이지만, 브라우저가 그 이벤트를 발생시키는 것은 미디어 요소뿐이다. 다른 요소에서는 `EventTarget.dispatchEvent()`로 직접 보내야 한다. 일부 속성은 `<body>`에 적어도 `window`의 이벤트를 듣는다.

각 핸들러는 속성 값 문자열로 JavaScript 함수를 만든다. 대부분의 핸들러는 `event` 하나만 받고, `onerror`는 `event`, `source`, `lineno`, `colno`, `error` 다섯 개를 받는다. 아래 각 항목의 설명은 전역 속성 페이지가 이름만 나열하고 개별 사건 설명은 적지 않았기 때문에, 이름에 들어 있는 이벤트와 MDN이 설명한 핸들러 동작만 적는다. 개별 이벤트의 자세한 발생 조건은 이 페이지를 벗어난다.

### `onabort`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `abort` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onabort="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onanimationcancel`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `animationcancel` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onanimationcancel="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onanimationend`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `animationend` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onanimationend="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onanimationiteration`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `animationiteration` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onanimationiteration="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onanimationstart`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `animationstart` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onanimationstart="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onauxclick`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `auxclick` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onauxclick="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onbeforeinput`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `beforeinput` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onbeforeinput="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onbeforematch`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `beforematch` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onbeforematch="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onbeforetoggle`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `beforetoggle` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onbeforetoggle="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onblur`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `blur` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onblur="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `oncancel`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `cancel` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div oncancel="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `oncanplay`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `canplay` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div oncanplay="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `oncanplaythrough`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `canplaythrough` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div oncanplaythrough="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onchange`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `change` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onchange="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onclick`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `click` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onclick="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onclose`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `close` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onclose="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `oncommand`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `command` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div oncommand="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `oncontentvisibilityautostatechange`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `contentvisibilityautostatechange` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div oncontentvisibilityautostatechange="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `oncontextlost`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `contextlost` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div oncontextlost="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `oncontextmenu`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `contextmenu` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div oncontextmenu="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `oncontextrestored`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `contextrestored` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div oncontextrestored="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `oncopy`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `copy` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div oncopy="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `oncuechange`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `cuechange` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div oncuechange="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `oncut`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `cut` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div oncut="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ondblclick`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `dblclick` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ondblclick="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ondrag`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `drag` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ondrag="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ondragend`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `dragend` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ondragend="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ondragenter`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `dragenter` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ondragenter="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ondragleave`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `dragleave` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ondragleave="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ondragover`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `dragover` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ondragover="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ondragstart`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `dragstart` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ondragstart="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ondrop`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `drop` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ondrop="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ondurationchange`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `durationchange` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ondurationchange="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onemptied`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `emptied` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onemptied="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onended`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `ended` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onended="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onerror`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `error` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onerror="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onfocus`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `focus` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onfocus="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onfocusin`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `focusin` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onfocusin="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onfocusout`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `focusout` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onfocusout="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onformdata`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `formdata` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onformdata="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onfullscreenchange`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `fullscreenchange` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onfullscreenchange="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onfullscreenerror`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `fullscreenerror` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onfullscreenerror="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ongesturechange`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `gesturechange` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ongesturechange="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ongestureend`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `gestureend` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ongestureend="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ongesturestart`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `gesturestart` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ongesturestart="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ongotpointercapture`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `gotpointercapture` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ongotpointercapture="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `oninput`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `input` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div oninput="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `oninvalid`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `invalid` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div oninvalid="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onkeydown`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `keydown` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onkeydown="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onkeypress`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `keypress` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onkeypress="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onkeyup`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `keyup` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onkeyup="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onload`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `load` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onload="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onloadeddata`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `loadeddata` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onloadeddata="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onloadedmetadata`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `loadedmetadata` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onloadedmetadata="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onloadstart`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `loadstart` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onloadstart="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onlostpointercapture`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `lostpointercapture` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onlostpointercapture="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onmousedown`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `mousedown` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onmousedown="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onmouseenter`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `mouseenter` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onmouseenter="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onmouseleave`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `mouseleave` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onmouseleave="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onmousemove`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `mousemove` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onmousemove="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onmouseout`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `mouseout` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onmouseout="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onmouseover`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `mouseover` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onmouseover="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onmouseup`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `mouseup` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onmouseup="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onmousewheel`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `mousewheel` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onmousewheel="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onpaste`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `paste` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onpaste="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onpause`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `pause` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onpause="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onplay`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `play` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onplay="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onplaying`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `playing` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onplaying="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onpointercancel`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `pointercancel` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onpointercancel="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onpointerdown`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `pointerdown` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onpointerdown="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onpointerenter`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `pointerenter` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onpointerenter="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onpointerleave`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `pointerleave` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onpointerleave="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onpointermove`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `pointermove` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onpointermove="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onpointerout`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `pointerout` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onpointerout="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onpointerover`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `pointerover` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onpointerover="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onpointerrawupdate`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `pointerrawupdate` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onpointerrawupdate="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onpointerup`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `pointerup` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onpointerup="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onprogress`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `progress` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onprogress="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onratechange`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `ratechange` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onratechange="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onreset`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `reset` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onreset="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onresize`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `resize` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onresize="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onscroll`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `scroll` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onscroll="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onscrollend`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `scrollend` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onscrollend="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onscrollsnapchange`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `scrollsnapchange` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onscrollsnapchange="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onscrollsnapchanging`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `scrollsnapchanging` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onscrollsnapchanging="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onsecuritypolicyviolation`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `securitypolicyviolation` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onsecuritypolicyviolation="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onseeked`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `seeked` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onseeked="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onseeking`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `seeking` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onseeking="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onselect`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `select` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onselect="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onselectionchange`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `selectionchange` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onselectionchange="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onselectstart`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `selectstart` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onselectstart="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onslotchange`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `slotchange` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onslotchange="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onstalled`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `stalled` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onstalled="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onsubmit`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `submit` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onsubmit="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onsuspend`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `suspend` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onsuspend="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ontimeupdate`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `timeupdate` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ontimeupdate="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ontoggle`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `toggle` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ontoggle="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ontouchcancel`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `touchcancel` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ontouchcancel="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ontouchend`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `touchend` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ontouchend="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ontouchmove`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `touchmove` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ontouchmove="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ontouchstart`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `touchstart` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ontouchstart="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ontransitioncancel`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `transitioncancel` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ontransitioncancel="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ontransitionend`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `transitionend` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ontransitionend="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ontransitionrun`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `transitionrun` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ontransitionrun="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `ontransitionstart`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `transitionstart` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div ontransitionstart="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onvolumechange`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `volumechange` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onvolumechange="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onwaiting`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `waiting` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onwaiting="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onwebkitmouseforcechanged`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `webkitmouseforcechanged` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onwebkitmouseforcechanged="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onwebkitmouseforcedown`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `webkitmouseforcedown` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onwebkitmouseforcedown="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onwebkitmouseforceup`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `webkitmouseforceup` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onwebkitmouseforceup="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onwebkitmouseforcewillbegin`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `webkitmouseforcewillbegin` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onwebkitmouseforcewillbegin="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

### `onwheel`

**적용 요소.** 모든 요소. 실제 이벤트가 발생하는 요소는 이벤트마다 다를 수 있다.

요소에서 `wheel` 이벤트를 처리하는 전역 이벤트 핸들러 내용 속성이다. 속성 값은 그 이벤트가 왔을 때 실행할 스크립트 문자열이다.

**예시.**

```html
<div onwheel="console.log(event.type)">대상</div>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)
