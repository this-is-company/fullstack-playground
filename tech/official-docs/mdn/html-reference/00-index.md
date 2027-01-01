# HTML 레퍼런스 목록

개념 설명은 [../01-html.md](../01-html.md)에 있다. 이 폴더는 MDN HTML 레퍼런스가 실제로 나열한 요소와 속성을 빠짐없이 옮겨 공부하기 위한 목록이다. 기준 페이지는 2027-01-01에 연 아래 세 곳이다.

- [HTML elements reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)
- [HTML attribute reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes)
- [Global attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes)

## 구성

요소 파일은 MDN 요소 페이지의 묶음 순서를 그대로 따른다. 한 파일은 한 묶음이다. 폐기·사용 중단 요소는 MDN과 같이 마지막 파일에 따로 모았다.

| 파일 | MDN 묶음 | 이 목록의 요소 수 |
| --- | --- | --- |
| [elements-01-main-root.md](elements-01-main-root.md) | Main root | 1 |
| [elements-02-document-metadata.md](elements-02-document-metadata.md) | Document metadata | 6 |
| [elements-03-sectioning-root.md](elements-03-sectioning-root.md) | Sectioning root | 1 |
| [elements-04-content-sectioning.md](elements-04-content-sectioning.md) | Content sectioning | 16 |
| [elements-05-text-content.md](elements-05-text-content.md) | Text content | 14 |
| [elements-06-inline-text.md](elements-06-inline-text.md) | Inline text semantics | 29 |
| [elements-07-image-and-multimedia.md](elements-07-image-and-multimedia.md) | Image and multimedia | 6 |
| [elements-08-embedded-content.md](elements-08-embedded-content.md) | Embedded content | 5 |
| [elements-09-svg-and-mathml.md](elements-09-svg-and-mathml.md) | SVG and MathML | 2 |
| [elements-10-scripting.md](elements-10-scripting.md) | Scripting | 3 |
| [elements-11-demarcating-edits.md](elements-11-demarcating-edits.md) | Demarcating edits | 2 |
| [elements-12-table-content.md](elements-12-table-content.md) | Table content | 10 |
| [elements-13-forms.md](elements-13-forms.md) | Forms | 15 |
| [elements-14-interactive.md](elements-14-interactive.md) | Interactive elements | 4 |
| [elements-15-web-components.md](elements-15-web-components.md) | Web Components | 2 |
| [elements-16-obsolete.md](elements-16-obsolete.md) | Obsolete and deprecated elements | 23 |
| [attributes.md](attributes.md) | 속성 표의 모든 속성 | 126 |
| [global-attributes.md](global-attributes.md) | 전역 속성, 폐기된 XHTML 속성, ARIA, 이벤트 핸들러 | 아래 참고 |

## 실제로 확인한 개수

**요소.** 요소 페이지의 묶음 표에 나온 태그는 **139**개다. 폐기 묶음을 뺀 현재 요소는 **116**개이고, 폐기·사용 중단 요소는 **23**개다. MDN 표는 `<h1>`부터 `<h6>`까지를 한 행에 적는다. 태그는 여섯 개이므로 이 목록은 여섯 요소로 센다. 한 행으로 세면 현재 요소 행은 111개다.

현재 묶음별 개수는 위 표와 같다. 1+6+1+16+14+29+6+5+2+3+2+10+15+4+2 = 116이다.

**속성.** 속성 페이지의 속성 표에 나온 이름은 **126**개다. 같은 이름이 두 번 나오지는 않는다.

**전역 속성.** 전역 속성 페이지의 이름 있는 목록은 **39**개다. 이와 별도로 페이지는 다음을 적는다.

- 폐기된 XHTML 속성 `xml:lang`, `xml:base` 2개
- ARIA `role`과 `aria-*`. `role`은 39개에 포함된다. `aria-*`의 개별 이름은 이 페이지에 나열되어 있지 않다.
- 전역 이벤트 핸들러 속성 **112**개

속성 표의 126개와 전역 속성 39개는 겹친다. `class`, `id`, `hidden`처럼 양쪽에 있는 이름은 두 파일에 모두 있다. 전역 페이지에만 있는 이름은 [global-attributes.md](global-attributes.md) 첫머리에 적어 두었다.

## 요소마다 적은 내용

각 요소에는 태그, 짧은 한국어 역할, 용도, MDN이 목록이나 관련 설명에서 드러낸 주요 속성, 짧은 예시, MDN 주소를 적었다. `<svg>`와 `<math>`의 MDN 링크는 요소 목록이 가리키는 SVG, MathML 레퍼런스다. `<h1>`–`<h6>`의 문서는 [Heading elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements) 하나다.

## 목록에 넣지 않은 사이드바 링크

요소 페이지 사이드바에는 요소 표의 행이 아닌 링크도 있다. `<input>`의 입력 종류, `<meta>`의 `name` 값, `<script>`의 `type` 값, `Heading_Elements`, `contributors.txt`, `install`이 여기에 속한다. 이 목록은 요소 표의 태그만 요소로 센다. 속성 페이지 사이드바의 `rel` 값 문서도 속성 이름이 아니므로 126개에 넣지 않았다.

## 페이지를 다 읽지 못한 항목

세 목록 페이지 자체는 열렸다. 아래는 목록이 비워 두었거나 개별 문서가 없었던 항목이다.

- 속성 표의 설명 칸이 빈 이름: `dirname`, `itemprop`, `shape`, `sizes`, `span`, `srcdoc`, `srclang`, `step`, `summary`, `usemap`. 연결된 문서를 열어 요지를 적었다.
- 개별 속성 문서가 작성되지 않아 404였던 이름: `shape`, `sizes`, `span`, `usemap`. 설명은 적용 요소 문서에서 확인했다. `usemap`은 `<input>` 요소 문서에는 없고, `input type="image"` 문서에 있다.
- 속성 표에 링크가 없고 `/Attributes/` 주소도 404였던 이름: `align`, `background`, `bgcolor`, `border`, `color`, `height`, `loading`. 설명은 속성 표의 문장을 요약했다.
- 속성 표가 아직 작성되지 않은 문서로 표시한 링크가 여럿 있다. 그 경우에도 표의 설명 칸은 있었다. 파일 안의 해당 항목에 표시했다.
- 폐기 요소 `<content>`, `<image>`, `<menuitem>`, `<shadow>`는 요소 표에 이름은 있으나 개별 문서 링크가 없고, `/Elements/` 주소는 404였다. 설명은 요소 목록의 문장을 요약했고, 주소는 요소 목록 페이지로 적었다.
- `xml:base`는 전역 속성 페이지가 이름과 폐기 사실만 적는다.
- `aria-*`의 개별 속성 이름은 세 목록 페이지에 하나씩 나오지 않는다.
- 이벤트 핸들러 112개는 전역 속성 페이지에 이름만 있다. 각 이벤트가 언제 발생하는지는 이 페이지에 없다.

`<input>`의 입력 종류별 문서와 `rel` 값별 문서는 이번 목록의 범위인 세 페이지의 본문 목록이 아니라서 항목으로 펼치지 않았다.
