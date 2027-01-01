# HTML 요소: Obsolete and deprecated elements

MDN [HTML elements reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)의 **Obsolete and deprecated elements** 묶음이다. MDN은 이 요소들을 오래되어 폐기된 HTML 요소로 따로 적는다. 새 프로젝트에서는 쓰지 말고, 옛 프로젝트에서도 가능한 한 빨리 바꾸라고 경고한다. 완전성을 위해 목록에만 남겨 둔 항목이다. 아래 설명은 그 목록의 요지다.

이 파일의 요소 수: 23

목록으로 돌아가기: [00-index.md](00-index.md)

## `<acronym>` — 폐기: 두문자어 표시

어떤 낱말의 두문자어나 줄임말을 이루는 글자 순서를 분명히 나타내던 요소다. 지금은 `<abbr>`가 줄임말과 두문자어를 함께 나타낸다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<!-- 새 문서에서는 <abbr>를 쓴다 -->
<abbr title="HyperText Markup Language">HTML</abbr>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/acronym](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/acronym)

## `<big>` — 폐기: 한 단계 큰 글자

둘러싼 글보다 글자 크기를 한 단계 크게 그리던 요소다. 예를 들어 `medium`이 `large`가 된다. 크기는 브라우저가 허용하는 최대 글자 크기에서 멈춘다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<!-- 폐기. 크기는 CSS font-size로 정한다 -->
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/big](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/big)

## `<center>` — 폐기: 가로 가운데 정렬

블록 또는 인라인 내용을 담는 요소 안에서 가로 가운데로 보여 주던 요소다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<!-- 폐기. 가운데 정렬은 CSS로 한다 -->
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/center](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/center)

## `<content>` — 폐기: 옛 Shadow DOM 삽입 지점

Web Components의 폐기된 일부다. Shadow DOM 안의 삽입 지점으로 쓰였고, 보통 HTML에서 쓰라고 만든 요소가 아니었다. 지금은 섀도 DOM을 끼워 넣는 자리를 만드는 `<slot>`이 대신한다.

**속성.** 요소 목록의 이 행에는 개별 문서 링크가 없다. `/Elements/content`는 2027-01-01에 404였다.

**예시.**

```html
<!-- 폐기. 대신 <slot>을 쓴다 -->
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)

## `<dir>` — 폐기: 파일 목록 상자

파일이나 폴더의 목록을 담던 상자다. 사용자 에이전트가 스타일과 아이콘을 붙일 수 있었다. 파일 목록을 포함한 목록에는 `<ul>`을 쓴다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다. 전역 속성 `dir`과는 다른 이름이다.

**예시.**

```html
<!-- 폐기. 목록은 <ul>을 쓴다 -->
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dir](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dir)

## `<fencedframe>` — 폐기 목록에 오른 중첩 탐색 맥락

MDN은 이 요소를 폐기·사용 중단 목록에 넣는다. 같은 행의 설명은 `<iframe>`처럼 중첩 탐색 맥락을 나타내며, 개인정보 보호 기능이 더 기본으로 들어 있다고 적는다. 목록 맨 위의 경고는 이 묶음의 요소를 새 프로젝트에 쓰지 말라고 한다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<!-- MDN 폐기 목록에 있다. 개별 페이지는 존재한다 -->
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/fencedframe](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/fencedframe)

## `<font>` — 폐기: 글꼴 크기, 색, 서체

내용의 글자 크기, 색, 서체를 정의하던 요소다.

**속성.** 속성 목록은 폐기된 `color`가 `<font>`에 쓰였다고 적는다.

**예시.**

```html
<!-- 폐기. 글꼴은 CSS로 정한다 -->
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/font](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/font)

## `<frame>` — 폐기: 프레임 한 칸

다른 HTML 문서를 보여 줄 한 영역을 정의하던 요소다. `<frameset>` 안에서 쓰였다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<!-- 폐기. 문서를 넣을 때는 <iframe>을 검토한다 -->
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/frame](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/frame)

## `<frameset>` — 폐기: frame의 묶음

`<frame>` 요소를 담던 요소다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<!-- 폐기 -->
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/frameset](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/frameset)

## `<image>` — 폐기: img의 옛 전신

`<img>`의 오래되고 지원이 빈약한 전신이다. 쓰지 말아야 한다.

**속성.** 요소 목록의 이 행에는 개별 문서 링크가 없다. `/Elements/image`는 2027-01-01에 404였다. 속성 `elementtiming`의 설명은 SVG 안의 `<image>`를 따로 언급한다.

**예시.**

```html
<!-- 폐기. 이미지는 <img>를 쓴다 -->
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)

## `<marquee>` — 폐기: 흐르는 글

글이 흐르는 영역을 넣던 요소다. 글이 내용 영역의 가장자리에 닿았을 때의 동작은 속성으로 조절했다.

**속성.** 속성 목록은 `bgcolor`와 `loop`의 적용 요소에 `<marquee>`를 적는다.

**예시.**

```html
<!-- 폐기 -->
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/marquee](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/marquee)

## `<menuitem>` — 폐기: 팝업 메뉴의 명령

팝업 메뉴로 사용자가 실행할 수 있는 명령을 나타내던 요소다. 컨텍스트 메뉴와 메뉴 버튼에 붙은 메뉴가 여기에 해당했다.

**속성.** 요소 목록의 이 행에는 개별 문서 링크가 없다. `/Elements/menuitem`은 2027-01-01에 404였다.

**예시.**

```html
<!-- 폐기 -->
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)

## `<nobr>` — 폐기: 줄바꿈 금지

안의 글이 여러 줄로 자동 줄바꿈되지 않게 하던 요소다. 글 전체를 보려면 가로로 스크롤해야 할 수 있다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<!-- 폐기. 줄바꿈은 CSS white-space로 다룬다 -->
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/nobr](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/nobr)

## `<noembed>` — 폐기: embed의 대체 내용

`<embed>` 또는 그 안의 콘텐츠 종류를 지원하지 않는 브라우저를 위한 대체 내용을 주던, 폐기되고 표준이 아닌 방식이다. HTML 4.01 이상에서는 `<object>`의 여는 태그와 닫는 태그 사이에 대체 내용을 두는 방식으로 대체되었다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<!-- 폐기 -->
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/noembed](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/noembed)

## `<noframes>` — 폐기: frame을 지원하지 않을 때의 내용

`<frame>`을 지원하지 않거나 끈 브라우저에 보여 줄 내용을 제공하던 요소다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<!-- 폐기 -->
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/noframes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/noframes)

## `<param>` — 폐기: object의 매개변수

`<object>` 요소의 매개변수를 정의하던 요소다. MDN 요소 목록은 이 요소를 폐기 묶음에 둔다.

**속성.** 속성 목록은 `name`과 `value`의 적용 요소에 `<param>`을 적는다.

**예시.**

```html
<!-- 폐기 목록에 있다 -->
<param name="autoplay" value="false">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/param](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/param)

## `<plaintext>` — 폐기: 이후 내용을 전부 글자로

시작 태그 뒤의 모든 내용을 이후 HTML을 무시하고 날글자로 그리던 요소다. 닫는 태그가 없고, 그 뒤는 모두 날글자로 여겨진다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<!-- 폐기. 코드를 그대로 보여 줄 때는 <pre>와 <code>를 쓴다 -->
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/plaintext](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/plaintext)

## `<rb>` — 폐기: 루비의 바탕 글

루비 주석에서 주석이 달리는 바탕 글을 구분하던 요소다. 바탕 글의 각 단위를 `<rb>`로 감쌌다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<!-- 폐기. 바탕 글은 <ruby> 안에 직접 둔다 -->
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/rb](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/rb)

## `<rtc>` — 폐기: 루비의 의미 주석 묶음

`<ruby>` 안의 `<rb>`에 대한 의미 주석을 감싸던 요소다. `<rb>`에는 발음 주석 `<rt>`와 의미 주석 `<rtc>`를 함께 달 수 있었다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<!-- 폐기 -->
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/rtc](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/rtc)

## `<shadow>` — 폐기: 여러 shadow root의 삽입 지점

섀도 DOM 삽입 지점으로 쓰려던 Web Components의 폐기된 일부다. 섀도 호스트 아래에 섀도 루트가 여러 개일 때 썼을 수 있다. 대신 `<slot>`을 쓴다.

**속성.** 요소 목록의 이 행에는 개별 문서 링크가 없다. `/Elements/shadow`는 2027-01-01에 404였다.

**예시.**

```html
<!-- 폐기. 대신 <slot>을 쓴다 -->
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)

## `<strike>` — 폐기: 취소선

글 위에 가로 취소선을 긋던 요소다. 지금 목록의 `<s>`가 더 이상 맞지 않는 글을 나타낸다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<!-- 폐기. 현재 목록의 요소는 <s>다 -->
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/strike](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/strike)

## `<tt>` — 폐기: 고정폭 글꼴

사용자 에이전트의 기본 고정폭 글꼴로 인라인 글을 보여 주던 요소다. 텔레타이프, 글자만 있는 화면, 라인 프린터처럼 고정 폭 표시에 나온 글처럼 보이게 하려고 만들어졌다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<!-- 폐기. 코드 조각은 <code>를 쓴다 -->
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/tt](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/tt)

## `<xmp>` — 폐기: HTML을 해석하지 않는 고정폭 글

시작 태그와 끝 태그 사이의 글을 HTML로 해석하지 않고 고정폭 글꼴로 그리던 요소다. HTML2 명세는 한 줄에 80글자가 들어갈 만큼 넓게 그리라고 권했다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<!-- 폐기 -->
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/xmp](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/xmp)
