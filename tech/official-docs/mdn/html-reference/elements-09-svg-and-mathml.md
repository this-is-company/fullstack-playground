# HTML 요소: SVG and MathML

MDN [HTML elements reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)의 **SVG and MathML** 묶음이다. SVG와 MathML 내용은 `<svg>`와 `<math>` 요소로 HTML 문서 안에 직접 넣을 수 있다. MDN 요소 목록의 링크는 HTML 요소 페이지가 아니라 SVG, MathML 레퍼런스로 간다.

이 파일의 요소 수: 2

목록으로 돌아가기: [00-index.md](00-index.md)

## `<svg>` — SVG 좌표계와 뷰포트

새 좌표계와 뷰포트를 정의하는 컨테이너다. SVG 문서의 가장 바깥 요소로 쓰이며, SVG 또는 HTML 문서 안에 SVG 조각을 넣을 때도 쓴다.

**속성.** HTML 요소 목록 페이지가 따로 강조한 전용 속성은 없다. 자세한 속성은 SVG 레퍼런스에 있다.

**예시.**

```html
<svg width="80" height="40" role="img" aria-label="표시">
  <circle cx="20" cy="20" r="12"></circle>
</svg>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/svg](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/svg)

## `<math>` — MathML의 최상위 요소

MathML의 최상위 요소다. 올바른 MathML 인스턴스는 모두 이 요소로 감싸야 한다. `<math>` 안에 다시 `<math>`를 넣지는 않으며, 다른 자식 요소는 얼마든지 둘 수 있다.

**속성.** HTML 요소 목록 페이지가 따로 강조한 전용 속성은 없다. 자세한 내용은 MathML 레퍼런스에 있다.

**예시.**

```html
<math>
  <mi>x</mi>
</math>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/MathML/Reference/Element/math](https://developer.mozilla.org/en-US/docs/Web/MathML/Reference/Element/math)
