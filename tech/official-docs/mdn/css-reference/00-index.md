# CSS reference 전체 목록

이 목록은 2027-01-01에 연 [CSS reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference)와, 그 페이지가 연결하는 색인 페이지를 기준으로 한다. 이름은 MDN에 나온 것만 적었다. 각 항목에는 한국어 역할, 하는 일, 짧은 예시, MDN 주소가 있다.

CSS reference 알파벳 색인에서 센 항목은 **1001**개다.

| 구분 | 개수 |
| --- | ---: |
| 속성 (`--*` 포함) | 596 |
| 함수 | 116 |
| 의사 클래스 | 96 |
| 타입 | 66 |
| 의사 요소 | 53 |
| at-rule 서술자 | 33 |
| at-rule | 22 |
| 키워드 | 10 |
| 선택자 색인에 따로 있는 이름 | 9 |

선택자 9개는 reference 알파벳 색인에 속성·함수와 함께 올라 있는 선택자 항목이다. 의사 클래스와 의사 요소는 위 표에서 따로 센다.

## 파일

- [properties-01-misc-a-b.md](properties-01-misc-a-b.md) — Properties 색인의 Misc, A, B. **42**개 (`--*` 1, A 24, B 17)
- [properties-02-border.md](properties-02-border.md) — Border-*. **61**개
- [properties-03-b-c.md](properties-03-b-c.md) — B - C. **74**개
- [properties-04-d-f.md](properties-04-d-f.md) — D - F. **50**개
- [properties-05-g-i.md](properties-05-g-i.md) — G - I. **40**개
- [properties-06-j-m.md](properties-06-j-m.md) — J - M. **59**개
- [properties-07-o-p.md](properties-07-o-p.md) — O - P. **62**개
- [properties-08-q-s.md](properties-08-q-s.md) — Q - S. **64**개
- [properties-09-t-z.md](properties-09-t-z.md) — T - Z. **75**개
- [properties-10-non-standard.md](properties-10-non-standard.md) — Non-standard properties. **20**개
- [properties-11-reference-index-only.md](properties-11-reference-index-only.md) — Properties 색인 묶음에는 없고 reference 알파벳 색인에만 있는 속성. **49**개
- [selectors.md](selectors.md) — Selectors 색인 11개, reference 페이지의 결합자 5개, 의사 클래스·의사 요소 색인으로 가는 항목
- [pseudo-classes.md](pseudo-classes.md) — 의사 클래스. 표준 알파벳 색인 **81**개, 비표준 **15**개. 합 **96**개. 인쇄 페이지용 `:blank`는 별도 문서가 없어 이 파일에 따로 적었다
- [pseudo-elements.md](pseudo-elements.md) — 의사 요소. **53**개. 페이지 알파벳 색인 29개, 비표준 23개, 묶음에만 있는 `::search-text` 1개
- [at-rules.md](at-rules.md) — at-rule **22**개, 서술자 **33**개
- [media-features.md](media-features.md) — At-rules 페이지의 미디어 기능 색인 **40**개, 사이드바에만 있는 이름 **2**개
- [functions.md](functions.md) — Functions 페이지 묶음과 알파벳 색인 **115**개, 글꼴 함수 **6**개, reference 색인에만 있는 `param()` **1**개
- [data-types.md](data-types.md) — Data types 묶음과 알파벳 색인 **63**개, 묶음에만 있는 문법 이름 **7**개, reference 색인에만 있는 타입 **3**개
- [keywords.md](keywords.md) — reference 색인의 키워드 **10**개. Values 페이지의 Index of keywords는 **9**개이며 `revert-rule`이 빠져 있다
- [concepts-and-cssom.md](concepts-and-cssom.md) — reference 페이지의 Concepts **26**개, DOM-CSS / CSSOM **11**개
- [deprecated.md](deprecated.md) — reference 색인이 deprecated로 표시한 항목 **24**개

## 속성 개수를 맞추는 방법

[CSS properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties)의 Alphabetical index of properties는 Misc부터 T - Z까지와 Non-standard properties를 합쳐 **547**개다. 여기에 reference 알파벳 색인에만 있는 속성 **49**개를 더하면 **596**개다. 596개에는 사용자 정의 속성 `--*`가 들어 있다.

## 색인끼리 다른 점

- Functions 알파벳 색인에는 `param()`이 없다. reference 색인에는 있다.
- Functions 페이지의 Font functions 묶음에 있는 `stylistic()`, `styleset()`, `character-variant()`, `swash()`, `ornaments()`, `annotation()`은 개별 함수 문서가 아니라 `font-variant-alternates`의 해당 절로 연결된다. Functions 알파벳 색인에는 없다.
- Data types 알파벳 색인에는 `<animation-action>`, `<random-key>`, `<rule-list>`가 없다. reference 색인에는 있다.
- Data types의 Images 묶음과 Calculation 묶음에는 별도 문서 없이 이름만 있는 항목이 있다. `<color-stop-list>`, `<linear-color-stop>`, `<linear-color-hint>`, `<ending-shape>`, `<size>`, `<calc-product>`, `<calc-value>`다.
- Pseudo-elements 페이지의 Alphabetical index에는 `::search-text`가 없고, Highlight pseudo-elements 묶음과 reference 색인에는 있다.
- At-rules 페이지의 서술자 목록에는 `font-width`가 없고, reference 색인에는 있다.
- MDN은 `@charset`의 첫 글자가 `@`여도 at-rule이 아니라고 적는다. reference 색인에는 at-rule로 올라 있어 [at-rules.md](at-rules.md)에 넣었다.
- Selectors 색인에는 결합자가 없다. 결합자 다섯 개는 reference 페이지의 Combinators 구역에서 가져왔다.
- reference 페이지 사이드바의 미디어 기능은 42개다. At-rules 색인의 미디어 기능은 40개다. 사이드바에만 있는 이름은 `device-posture`와 `device-width`다.

## 따라간 페이지

- [CSS properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties)
- [CSS selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors)
- [Pseudo-classes](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-classes)
- [Pseudo-elements](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-elements)
- [CSS at-rules](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules)
- [CSS values](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values)
- [CSS functions](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Functions)
- [CSS data types](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Data_types)

reference 페이지의 Selectors, Concepts, DOM-CSS / CSSOM 구역도 같은 목록에 넣었다.
