# HTML 요소: Inline text semantics

MDN [HTML elements reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)의 **Inline text semantics** 묶음이다. 인라인 텍스트 의미 요소는 단어, 줄, 임의의 글 조각에 의미, 구조, 또는 스타일을 정의한다.

이 파일의 요소 수: 29

목록으로 돌아가기: [00-index.md](00-index.md)

## `<a>` — 하이퍼링크

`href`와 함께 웹 페이지, 파일, 이메일 주소, 현재 페이지 안의 위치 등 URL이 가리킬 수 있는 곳으로 가는 하이퍼링크를 만든다.

**속성.** 목적지는 `href`다. 연결 문서의 언어는 `hreflang`, 관계는 `rel`, 열 위치는 `target`, 내려받기는 `download`다. 링크를 따라갈 때 알릴 URL 목록은 `ping`이다. 적용 매체는 `media`, 리퍼러 정책은 `referrerpolicy`다. 속성 목록은 `<a>`의 `shape`도 적지만, `<a>` 페이지는 이미지 맵에는 `<area>`를 쓰라고 한다.

**예시.**

```html
<a href="/orders/12">주문 12 보기</a>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a)

## `<abbr>` — 줄임말

줄임말이나 두문자어를 나타낸다.

**속성.** 풀어 쓴 말은 전역 속성 `title`에 두는 방식이 흔하다. 목록 페이지가 전용 속성을 따로 강조하지는 않는다.

**예시.**

```html
<abbr title="HyperText Markup Language">HTML</abbr>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/abbr](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/abbr)

## `<b>` — 다른 중요도 없이 주의를 끄는 글

따로 특별한 중요도를 주지 않은 채 독자의 주의를 내용으로 끈다. 예전 이름은 Boldface였고, 많은 브라우저가 여전히 굵게 그린다. 굵은 모양만 필요하면 CSS `font-weight`를 쓰고, 중요하면 `<strong>`을 쓴다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<p>필수 항목은 <b>이름</b>과 <b>주소</b>입니다.</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/b](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/b)

## `<bdi>` — 방향이 격리된 글

브라우저의 양방향 알고리즘이 이 안의 글을 주변 글과 따로 다루게 한다. 방향을 모르는 글을 동적으로 끼워 넣을 때 유용하다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<p>사용자: <bdi>이름</bdi></p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/bdi](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/bdi)

## `<bdo>` — 글 방향을 뒤집는 요소

현재 글 방향을 덮어써서, 안의 글이 다른 방향으로 그려지게 한다.

**속성.** 방향을 지정하려면 전역 속성 `dir`이 필요하다. 목록 페이지 설명은 방향 재정의만 적는다.

**예시.**

```html
<bdo dir="rtl">왼쪽에서 오른쪽으로 적은 글을 반대로</bdo>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/bdo](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/bdo)

## `<br>` — 줄바꿈

글 안에서 줄을 바꾼다. 시의 행이나 주소처럼 줄 나눔 자체가 의미 있을 때 쓴다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다. 내용이 없는 void element다.

**예시.**

```html
서울특별시<br>중구
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/br](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/br)

## `<cite>` — 창작물의 제목

창작물의 제목을 표시한다. 문맥에 맞는 인용 관례에 따라 줄인 형태일 수 있다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다. 속성 이름 `cite`는 `<blockquote>`, `<del>`, `<ins>`, `<q>`의 출처 URL이며, 이 요소와는 별개다.

**예시.**

```html
<p>참고: <cite>웹 문서 작성 안내</cite></p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/cite](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/cite)

## `<code>` — 짧은 코드 조각

내용이 짧은 컴퓨터 코드 조각임을 나타내는 모양으로 보여 준다. 기본값은 사용자 에이전트의 고정폭 글꼴이다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<p>저장은 <code>localStorage</code>를 씁니다.</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/code](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/code)

## `<data>` — 기계가 읽을 값과 연결된 내용

주어진 내용을 기계가 읽을 수 있는 값과 연결한다. 시간이나 날짜에 관한 내용이면 `<time>`을 쓴다.

**속성.** 기계가 읽을 값은 `value`다. 속성 목록이 `<data>`를 `value`의 적용 요소로 적는다.

**예시.**

```html
<data value="SKU-19">연필</data>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/data](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/data)

## `<dfn>` — 정의되는 용어

정의 문장이나 구 안에서 지금 정의하는 용어를 가리킨다. 조상 `<p>`, `<dt>`/`<dd>` 쌍, 또는 가장 가까운 구역 조상이 그 용어의 정의로 여겨진다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<p><dfn>쿠키</dfn>는 브라우저가 저장하는 작은 데이터다.</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dfn](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dfn)

## `<em>` — 강세 강조

강세로 강조하는 글을 표시한다. 중첩할 수 있고, 중첩할수록 강조 정도가 커진다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<p>오늘은 <em>반드시</em> 제출하세요.</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/em](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/em)

## `<i>` — 주변과 구별되는 글

관용 표현, 기술 용어, 분류학 명칭처럼 어떤 이유로 보통 글과 구별되는 범위를 나타낸다. 역사적으로 기울임꼴로 보여 왔고, 이름 `<i>`도 그에서 왔다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<p>학명은 <i>Homo sapiens</i>입니다.</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/i](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/i)

## `<kbd>` — 사용자가 입력하는 글

키보드, 음성, 다른 입력 장치로 사용자가 넣는 글을 나타내는 인라인 범위다. 표준이 강제하지는 않지만, 사용자 에이전트는 보통 고정폭 글꼴로 그린다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<p>저장하려면 <kbd>Ctrl</kbd>+<kbd>S</kbd>를 누릅니다.</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/kbd](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/kbd)

## `<mark>` — 문맥상 관련 있어 표시한 글

둘러싼 문맥에서 관련성이 있어 참조나 표시 목적으로 강조한 글을 나타낸다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<p>검색어 <mark>쿠키</mark>가 두 번 나옵니다.</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/mark](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/mark)

## `<q>` — 짧은 인라인 인용

둘러싼 글이 짧은 인라인 인용임을 나타낸다. 현대 브라우저는 보통 따옴표로 둘러싼다. 문단을 나눌 만큼 긴 인용은 `<blockquote>`를 쓴다.

**속성.** 출처 URL은 `cite`다.

**예시.**

```html
<p>안내문: <q cite="https://example.com/help">저장 후 닫기</q></p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/q](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/q)

## `<rp>` — 루비를 지원하지 않을 때의 괄호

`<ruby>` 주석을 보여 주지 못하는 브라우저를 위한 대체 괄호다. 주석 글 `<rt>`를 감싸는 여는 괄호와 닫는 괄호를 각각 `<rp>`로 둘러싼다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<ruby>漢<rp>(</rp><rt>한</rt><rp>)</rp></ruby>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/rp](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/rp)

## `<rt>` — 루비 주석 글

동아시아 조판에서 발음, 번역, 음역을 다는 루비 주석의 주석 글이다. 항상 `<ruby>` 안에 둔다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<ruby>漢<rt>한</rt></ruby>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/rt](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/rt)

## `<ruby>` — 루비 주석

바탕 글 위, 아래, 옆에 작게 붙는 주석을 나타낸다. 보통 동아시아 글자의 발음을 보여 줄 때 쓴다. 다른 글에도 달 수 있지만 덜 흔하다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<ruby>東京<rt>도쿄</rt></ruby>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ruby](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ruby)

## `<s>` — 더 이상 맞지 않는 글

글을 취소선으로 그린다. 더 이상 관련 없거나 정확하지 않은 내용을 나타낼 때 쓴다. 문서의 수정 표시는 `<del>`과 `<ins>`를 쓴다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<p><s>재고 있음</s> 품절</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/s](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/s)

## `<samp>` — 프로그램의 샘플 출력

컴퓨터 프로그램의 샘플 출력이나 인용한 출력을 나타내는 인라인 글을 둘러싼다. 보통 브라우저의 기본 고정폭 글꼴로 보인다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<p>결과는 <samp>저장했습니다</samp>입니다.</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/samp](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/samp)

## `<small>` — 곁들임과 작은 활자

저작권과 법적 문구처럼 곁들이는 설명과 작은 활자를, 보이는 크기와 별개로 나타낸다. 기본값은 글자 크기를 한 단계 작게 한다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<p><small>가격에는 부가세가 포함됩니다.</small></p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/small](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/small)

## `<span>` — 의미 없는 인라인 상자

그 자체로는 아무 의미도 나타내지 않는 일반 인라인 상자다. `class`나 `id`로 스타일을 묶거나, `lang`처럼 같은 속성 값을 공유하는 글을 묶을 때 쓴다. 더 알맞은 의미 요소가 없을 때만 쓴다. `<div>`와 비슷하지만 `<div>`는 블록이고 `<span>`은 인라인이다.

**속성.** 목록 페이지는 `class`, `id`, `lang`을 쓰는 예로 든다. 이들은 전역 속성이다.

**예시.**

```html
<p>상태: <span lang="en">pending</span></p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span)

## `<strong>` — 강한 중요도

내용이 강한 중요도, 심각성, 긴급함을 가진다고 나타낸다. 브라우저는 보통 굵게 그린다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<p><strong>경고:</strong> 저장하지 않은 변경이 있습니다.</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/strong](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/strong)

## `<sub>` — 아래 첨자

순전히 조판상의 이유로 아래 첨자로 보여 줄 인라인 글이다. 보통 기준선을 낮추고 더 작은 글자로 그린다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<p>화학식 H<sub>2</sub>O</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/sub](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/sub)

## `<sup>` — 위 첨자

순전히 조판상의 이유로 위 첨자로 보여 줄 인라인 글이다. 보통 기준선을 올리고 더 작은 글자로 그린다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<p>면적 12 m<sup>2</sup></p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/sup](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/sup)

## `<time>` — 특정 시점

특정한 기간이나 시점을 나타낸다. `datetime`으로 기계가 읽을 날짜를 적을 수 있어 검색 결과나 알림 같은 기능에 쓰인다.

**속성.** 기계가 읽을 날짜와 시각은 `datetime`이다.

**예시.**

```html
<time datetime="2027-01-01">2027년 1월 1일</time>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/time](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/time)

## `<u>` — 글자가 아닌 주석이 있는 범위

글자가 아닌 주석이 있음을 나타내는 방식으로 그려야 하는 인라인 글이다. 기본값은 실선 밑줄이며 CSS로 바꿀 수 있다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<p>철자가 틀린 단어 <u>teh</u></p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/u](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/u)

## `<var>` — 변수 이름

수학 식이나 프로그래밍 문맥에서 변수 이름을 나타낸다. 보통 현재 글꼴의 기울임으로 보이지만, 브라우저에 따라 다르다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<p>넓이 = <var>w</var> × <var>h</var></p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/var](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/var)

## `<wbr>` — 줄을 바꿔도 되는 위치

브라우저의 기본 줄바꿈 규칙으로는 그 위치에서 줄이 바뀌지 않더라도, 필요하면 줄을 바꿔도 되는 위치를 나타낸다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<p>아주긴파일<wbr>이름<wbr>예시.txt</p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/wbr](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/wbr)
