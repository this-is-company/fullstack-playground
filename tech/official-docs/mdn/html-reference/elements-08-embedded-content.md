# HTML 요소: Embedded content

MDN [HTML elements reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)의 **Embedded content** 묶음이다. 일반 멀티미디어 말고도 HTML은 다른 내용을 넣을 수 있다. 그 내용과 상호작용하기가 항상 쉽지는 않다.

이 파일의 요소 수: 5

목록으로 돌아가기: [00-index.md](00-index.md)

## `<embed>` — 외부 콘텐츠 삽입

문서의 지정한 위치에 외부 콘텐츠를 넣는다. 그 콘텐츠는 브라우저나 외부 애플리케이션이 처리한다.

**속성.** 주소는 `src`, 종류는 `type`, 크기는 `width`와 `height`다.

**예시.**

```html
<embed src="/manual.pdf" type="application/pdf" width="400" height="300">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/embed](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/embed)

## `<iframe>` — 다른 문서를 넣는 중첩 탐색 맥락

현재 문서 안에 다른 문서를 넣는 중첩 탐색 맥락을 나타낸다.

**속성.** 주소는 `src`, 넣을 HTML 문서는 `srcdoc`다. `srcdoc`이 있으면 `src`보다 우선하고, 지원하지 않는 브라우저는 `src`로 대체한다. 기능 제한은 `sandbox`, 기능 정책은 `allow`, 넣을 문서가 지킬 CSP는 `csp`다. 늦은 로딩은 `loading`, 리퍼러 정책은 `referrerpolicy`, 크기는 `width`와 `height`다. 이름은 `name`이다.

**예시.**

```html
<iframe src="/help.html" title="도움말" width="400" height="240"></iframe>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe)

## `<object>` — 외부 자원

이미지, 중첩 탐색 맥락, 또는 플러그인이 처리할 자원으로 다룰 수 있는 외부 자원을 나타낸다.

**속성.** 자원 URL은 `data`, 종류는 `type`, 이름은 `name`이다. 크기는 `width`와 `height`, 이미지 맵은 `usemap`이다. 폼 소유자는 `form`이다.

**예시.**

```html
<object data="/chart.svg" type="image/svg+xml" width="300" height="160">차트</object>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/object](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/object)

## `<picture>` — 상황별 이미지 후보

0개 이상의 `<source>`와 하나의 `<img>`를 담아, 화면이나 기기 상황에 맞는 이미지 대안을 제공한다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다. 후보는 자식 `<source>`의 `srcset`, `media`, `sizes`, `type`으로 고른다.

**예시.**

```html
<picture>
  <source srcset="wide.jpg" media="(width >= 800px)">
  <img src="narrow.jpg" alt="매장 전경">
</picture>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/picture](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/picture)

## `<source>` — 미디어 자원의 후보

`<picture>`, `<audio>`, `<video>`에 여러 미디어 자원을 지정한다. 내용이 없고 닫는 태그가 없는 void element다. 브라우저마다 지원하는 형식이 다를 때 같은 내용을 여러 파일 형식으로 제공하는 데 흔히 쓴다.

**속성.** 주소는 `src`, 종류는 `type`이다. 그림 후보는 `srcset`과 `sizes`, 적용 조건은 `media`다. `<picture>` 안의 `<source>`에만 `sizes`를 쓸 수 있고, 부모가 `<audio>`나 `<video>`이면 쓸 수 없다.

**예시.**

```html
<video controls>
  <source src="/clip.webm" type="video/webm">
  <source src="/clip.mp4" type="video/mp4">
</video>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/source](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/source)
