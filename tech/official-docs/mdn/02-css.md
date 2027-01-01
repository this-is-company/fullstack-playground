# CSS 학습 노트

CSS reference의 전체 목록은 [css-reference/00-index.md](css-reference/00-index.md)에 있다. 속성, 선택자, at-rule, 함수, 값과 타입을 MDN 색인 단위로 모아 두었다.

상단 메뉴 **CSS**는 문서가 화면, 인쇄, 음성 등에서 어떻게 보일지를 다루는 입구다. 허브는 [CSS: Cascading Style Sheets](https://developer.mozilla.org/en-US/docs/Web/CSS)이고, 찾아보는 사전은 [CSS reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference)다. 드롭다운 패널 제목은 **CSS: Styling language**이다.

MDN은 CSS를 HTML 또는 XML 문서의 presentation을 기술하는 언어라고 설명한다. HTML이 “이것은 버튼”이라고 말하면, CSS는 “그 버튼은 파란 배경에 가로로 놓인다”고 말한다. 구조와 표현을 나누면, 같은 HTML을 두고 테마만 바꾸거나 화면 너비에 따라 배치만 바꿀 수 있다.

CSS1, CSS2.1, CSS3처럼 **언어 전체의 버전 번호**는 더 이상 쓰지 않는다. 지금은 모듈마다 Level이 붙는다. 예를 들어 색은 CSS Color Module의 특정 Level로 발전한다. 허브 페이지가 이 점을 설명한다.

## 규칙 한 줄이 만들어지는 방식

CSS의 기본 단위는 **규칙(rule)** 이다. 선택자가 어떤 요소를 고르고, 중괄호 안의 선언이 그 요소의 모양을 정한다. 선언은 `property: value` 한 쌍이다.

```css
/* p 요소를 모두 고르고, 글자색과 줄 간격을 정한다 */
p {
  color: #1b1b1b;
  line-height: 1.6;
}
```

속성 이름은 [CSS properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties)에서 찾는다. 값은 키워드(`block`), 숫자와 단위(`1rem`, `100%`), 함수(`calc()`, `var()`)가 될 수 있다. 값의 종류는 [CSS values](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values)에 있다.

규칙 안에 문법 오류가 있으면 브라우저는 **그 규칙 전체**를 버린다. 세미콜론을 빠뜨리거나 중괄호를 닫지 않으면, 바로 아래의 멀쩡한 선언까지 함께 무시될 수 있다. CSS reference도 문법 오류가 규칙 전체를 무효로 만든다고 적는다.

스타일은 세 곳에 둘 수 있다. 외부 파일, `<style>` 요소, 요소의 `style` 속성이다. 공부와 실무 모두 외부 파일이 기본이다. HTML에 모양을 잔뜩 섞으면 구조를 읽기 어렵고, 여러 페이지가 같은 파일을 공유하기도 어렵다.

```html
<link rel="stylesheet" href="notes.css" />
```

## 선택자: 어떤 요소에 적용할지

선택자는 요소를 고르는 패턴이다. 종류별 목록은 [CSS selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors)에 있다. 처음에는 아래 네 가지면 대부분의 HTML을 집을 수 있다.

- 타입 선택자: `p`, `button`처럼 태그 이름
- 클래스 선택자: `.menu-tab`
- ID 선택자: `#list`
- 속성 선택자: `input[type="email"]`

상태나 일부를 집을 때는 의사 클래스와 의사 요소를 쓴다. `:hover`는 포인터가 올라간 **상태**이고, `::before`는 요소 앞에 만들어지는 **부분**이다. 콜론 개수가 다르다.

```html
<nav class="tabs">
  <a class="tab" href="#html">HTML</a>
  <a class="tab is-current" href="#css">CSS</a>
</nav>
```

```css
/* 클래스 tab을 가진 링크 */
.tab {
  color: #0b57d0;
  text-decoration: none;
}

/* 현재 탭만 더 굵게 */
.tab.is-current {
  font-weight: 700;
}

/* 마우스를 올렸을 때 */
.tab:hover {
  text-decoration: underline;
}

/* 링크 앞에 표시를 붙인다. HTML에는 이 글자가 없다 */
.tab::before {
  content: "· ";
}
```

자손 선택자 `.tabs .tab`은 `.tabs` 안의 모든 `.tab`을 고른다. 자식 선택자 `.tabs > .tab`은 바로 아래 자식만 고른다. 공백과 `>`를 헷갈리면 의도보다 넓은 범위에 스타일이 퍼진다.

선택자 문자열은 JavaScript의 `querySelector`에서도 그대로 쓴다. CSS를 공부하면 DOM에서 요소를 찾는 문법도 같이 익숙해진다.

## 캐스케이드, 명시도, 상속

같은 요소의 같은 속성에 규칙이 여러 개 걸리면, 브라우저는 최종 값 하나를 골라야 한다. 그 결정 절차가 **cascade**이다. CSS라는 이름의 앞 글자가 여기서 나온다. 자세한 순서는 [Introduction to the CSS cascade](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Introduction)에 있다.

대략의 흐름은 이렇다. 먼저 선택자가 맞고 현재 media 조건에 해당하는 선언만 남긴다. 그다음 출처와 `!important`를 비교한다. 브라우저 기본 스타일, 사용자가 넣은 스타일, 작성자(개발자) 스타일이 서로 다른 출처다. 그래도 남으면 명시도, 그다음 나중에 나온 선언을 본다.

**Specificity(명시도)** 는 선택자가 얼마나 구체적인지다. 보통 ID 선택자가 클래스보다, 클래스가 태그 이름보다 강하다. 그래서 아래에서는 `#list`의 색이 `.list`보다 이긴다.

```css
.list {
  color: navy;
}

#list {
  color: teal; /* ID가 클래스보다 구체적이라 이 색이 적용된다 */
}
```

**Inheritance(상속)** 는 부모의 일부 값이 자식에게 전달되는 성질이다. `color`와 `font-family`는 상속되는 편이고, `margin`과 `border`는 상속되지 않는 편이다. 부모에 `margin`을 줬는데 자식 간격이 안 바뀌는 것은 오류가 아니라 상속 규칙이다.

흔한 실수는 스타일이 안 먹을 때마다 `!important`를 붙이는 것이다. 당장은 이기지만, 다음 수정에서 더 강한 `!important`가 필요해지고 캐스케이드를 읽기 어려워진다. 개발자 도구의 Inspector에서 취소선이 그어진 선언을 보면, 어떤 규칙이 졌는지 확인할 수 있다. CSS 허브도 Firefox Inspector를 안내한다.

브라우저마다 기본 스타일이 조금 다르다. 그래서 많은 프로젝트가 처음에 reset 또는 normalize 스타일로 출발점을 맞춘 뒤 작성자 스타일을 올린다. 캐스케이드 문서도 user-agent stylesheet와 reset을 함께 설명한다.

## 박스 모델: 요소는 상자다

브라우저는 각 요소를 사각형 상자로 배치한다. 상자 안쪽부터 content, padding, border, margin이다. 설명은 [Introduction to the CSS box model](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model/Introduction)에 있다. 메뉴의 CSS guides 바로가기에도 Box model이 있다.

- content: 글자와 이미지
- padding: content와 테두리 사이의 안쪽 여백
- border: 테두리
- margin: 이웃 상자와 떨어뜨리는 바깥 여백

`box-sizing`의 기본값은 `content-box`이다. 이때 `width: 200px`는 content 너비만 200px이고, padding과 border는 그 바깥에 더해진다. 그래서 “200px로 맞췄는데 상자가 더 넓다”는 일이 생긴다. `border-box`로 바꾸면 `width`가 padding과 border까지 포함한 너비가 되어 계산이 단순해진다.

```css
/* 많은 코드베이스가 처음부터 border-box로 맞춘다 */
*,
*::before,
*::after {
  box-sizing: border-box;
}

.card {
  width: 20rem;
  padding: 1rem;
  border: 1px solid #ccc;
  margin: 1rem;
}
```

세로 방향의 margin은 이웃 상자와 겹쳐 하나로 합쳐질 수 있다. 이를 margin collapsing이라고 한다. 위 요소의 `margin-bottom: 24px`와 아래 요소의 `margin-top: 16px`가 있으면, 사이 간격이 40px가 아니라 더 큰 쪽인 24px가 될 수 있다. 간격이 예상과 다르면 padding과 gap을 먼저 의심하는 편이 안전하다.

`margin`은 shorthand이다. `margin: 1rem`은 네 방향을 한 번에 정한다. shorthand는 관련 longhand를 묶어 주지만, 나중에 한쪽만 덮어쓸 때는 순서를 생각해야 한다. `margin: 1rem` 다음에 `margin-top: 2rem`을 쓰면 위쪽만 바뀐다. 반대 순서면 shorthand가 다시 네 방향을 덮는다.

## 배치: 보통 흐름, Flexbox, Grid

요소는 기본적으로 문서 흐름을 따른다. `display: block`인 상자는 한 줄을 차지하고, `inline`은 글자처럼 옆에 붙는다. `display`의 값 목록은 [display](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/display)에 있다.

한 줄 또는 한 열로 아이템을 나누고 남는 공간을 배분하려면 Flexbox가 맞다. 메뉴의 CSS guides 바로가기 이름도 Flexbox이다. 부모에 `display: flex`를 주면 그 부모가 flex container가 되고, 자식들이 flex item이 된다.

```html
<header class="topbar">
  <strong>MDN 노트</strong>
  <nav class="topbar-nav">
    <a href="#html">HTML</a>
    <a href="#css">CSS</a>
    <a href="#js">JS</a>
  </nav>
</header>
```

```css
.topbar {
  display: flex;
  justify-content: space-between; /* 로고와 메뉴를 양끝으로 */
  align-items: center; /* 세로 가운데 */
  gap: 1rem;
  padding: 0.75rem 1rem;
}

.topbar-nav {
  display: flex;
  gap: 0.75rem;
}
```

`justify-content`는 주축 방향의 배치, `align-items`는 교차축 방향의 정렬이다. `flex-direction: column`으로 바꾸면 주축이 세로가 되므로, 두 속성이 맡는 방향도 함께 바뀐다. 이 점을 잊으면 “가운데 정렬이 갑자기 반대로 동작한다”고 느끼기 쉽다.

페이지를 행과 열의 격자로 나눌 때는 Grid가 맞다. Flexbox는 한 방향, Grid는 두 방향에 강하다. 둘 다 guides 목록에 모듈로 있다. 자주 쓰는 배치 패턴의 시작 코드는 메뉴의 **Layout cookbook**에 있다. 가운데 정렬, 열 레이아웃, 카드가 바로가기로 나와 있다. [Layout cookbook](https://developer.mozilla.org/en-US/docs/Web/CSS/How_to/Layout_cookbook)

`position: absolute`는 흐름에서 상자를 빼내 좌표로 올린다. 기준은 보통 `position: relative` 등을 가진 조상이다. 기준 조상이 없으면 예상과 다른 위치에 붙는다. 위치 지정은 CSS positioned layout 모듈에서 더 본다.

## 단위, 색, 글꼴

`px`는 화면 픽셀에 가깝고, `rem`은 루트 요소의 글자 크기를 기준으로 한다. 사용자가 기본 글자 크기를 키우면 `rem`으로 적은 여백과 글자가 함께 커진다. `em`은 현재 요소의 글자 크기를 기준으로 해서, 중첩되면 계산이 곱해질 수 있다.

색은 이름, hex, `rgb()`, `hsl()` 등으로 적는다. 투명도는 `opacity` 또는 색 함수의 alpha로 준다. 메뉴의 CSS guides 바로가기에 Colors가 있고, Tools 메뉴에는 Color format converter와 Color mixer가 있다.

글꼴은 `font-family`로 후보를 나열한다. 웹 글꼴 파일을 쓰려면 `@font-face`로 파일을 등록한다. `@`로 시작하는 문장을 **at-rule**이라고 한다. 목록은 [CSS at-rules](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules)에 있다.

## 조건에 따라 스타일 바꾸기

화면 너비, 인쇄 여부, 사용자가 어두운 테마를 선호하는지에 따라 규칙을 켜고 끌 수 있다. 가장 많이 쓰는 입구가 `@media`이다.

```css
/* 기본: 좁은 화면에서는 메뉴를 세로로 */
.topbar {
  flex-direction: column;
  align-items: stretch;
}

/* 넓은 화면에서만 가로 배치 */
@media (min-width: 48rem) {
  .topbar {
    flex-direction: row;
    align-items: center;
  }
}
```

컨테이너 자신의 너비를 기준으로 바꾸려면 `@container`를 쓴다. 뷰포트가 아니라 카드가 놓인 칸의 너비에 반응해야 할 때 필요하다. 미디어 기능 목록은 at-rules 페이지 아래쪽에도 이어진다.

## 움직임과 변수

상태 사이의 부드러운 변화는 `transition`, 여러 단계의 움직임은 `@keyframes`와 `animation`으로 만든다. 메뉴 바로가기에 Animations가 있다. 성능을 생각하면 위치를 직접 흔들기보다 `transform`과 `opacity`를 움직이는 편이 브라우저가 처리하기 쉬운 경우가 많다. 성능 쪽 설명은 [Web performance](https://developer.mozilla.org/en-US/docs/Web/Performance)의 애니메이션 문서와 연결된다.

반복되는 색과 간격은 custom property로 이름을 붙인다. `--brand`처럼 두 개의 하이픈으로 시작하고, `var(--brand)`로 읽는다.

```css
:root {
  --brand: #0b57d0;
  --space: 1rem;
}

.tab {
  color: var(--brand);
  padding: var(--space);
}
```

변수 이름을 잘못 쓰면 그 선언이 무효가 될 수 있다. `var(--brand, #0b57d0)`처럼 대체 값을 주면, 변수가 없을 때 두 번째 값을 쓴다.

## CSS와 스크립트

스크립트가 스타일을 읽고 고칠 때 쓰는 객체 모델이 **CSSOM**이다. [CSS reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference) 아래쪽에 `HTMLElement.style`, `Element.classList`, `CSSStyleSheet`가 소개되어 있다. `element.style.color = "teal"`은 그 요소의 인라인 스타일을 바꾼다. 여러 상태를 오갈 때는 인라인 스타일보다 클래스를 붙였다 떼는 편이 CSS 파일의 규칙과 캐스케이드를 유지하기 쉽다.

```js
// 현재 탭 표시를 클래스 하나로 바꾼다
document.querySelector(".tab")?.classList.add("is-current");
```

## 공부 순서

1. [CSS 허브](https://developer.mozilla.org/en-US/docs/Web/CSS)에서 Reference, Guides, Layout cookbook의 차이를 본다.
2. HTML 노트에서 만든 페이지에 선택자, 박스 모델, Flexbox를 차례로 적용한다.
3. 스타일이 기대와 다르면 개발자 도구에서 이긴 규칙과 진 규칙을 본다.
4. 속성 값이나 기본값이 궁금하면 [CSS reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference)와 개별 속성 페이지의 Baseline을 확인한다.
5. 새 CSS 기능을 블로그에서 봤다면, 글만 믿지 말고 해당 Reference로 이동한다. 블로그 읽는 법은 [06-blog.md](./06-blog.md)에 있다.

CSS는 속성 이름을 많이 외우는 과목이 아니다. **누구를 고르고, 상자 크기를 어떻게 계산하며, 충돌하는 규칙 중 무엇을 남길지**를 설명할 수 있으면 나머지 속성은 Reference에서 찾아 붙일 수 있다.
