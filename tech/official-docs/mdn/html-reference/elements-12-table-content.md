# HTML 요소: Table content

MDN [HTML elements reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)의 **Table content** 묶음이다. 여기의 요소는 표 형식 데이터를 만들고 다루는 데 쓴다.

이 파일의 요소 수: 10

목록으로 돌아가기: [00-index.md](00-index.md)

## `<caption>` — 표의 제목

표의 캡션 또는 제목을 지정한다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다. 속성 목록은 오래된 `align`이 `<caption>`에 쓰였다고 적는다.

**예시.**

```html
<table>
  <caption>이번 주 주문</caption>
</table>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/caption](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/caption)

## `<col>` — 열 하나 이상

부모 `<colgroup>`이 나타내는 열 묶음 안의 하나 이상의 열을 정의한다. `span` 속성이 없는 `<colgroup>`의 자식으로만 유효하다.

**속성.** 연속한 열의 개수는 `span`이다. 속성 목록은 오래된 `align`, `bgcolor`도 이 요소에 적는다.

**예시.**

```html
<table>
  <colgroup>
    <col span="2">
  </colgroup>
</table>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/col](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/col)

## `<colgroup>` — 열의 묶음

표 안의 열 묶음을 정의한다.

**속성.** 자식 `<col>`이 없을 때 연속한 열의 개수는 `span`이다. `<col>`이 하나라도 있으면 `span`을 쓸 수 없다.

**예시.**

```html
<table>
  <colgroup span="3"></colgroup>
</table>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/colgroup](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/colgroup)

## `<table>` — 표 데이터

행과 열의 칸으로 된 이차원 표로 보여 주는 표 형식 데이터를 나타낸다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다. 속성 목록은 오래된 `summary`, `align`, `background`, `bgcolor`, `border`를 `<table>`에 적는다. `summary`는 표 내용을 요약하던 대체 텍스트이며, MDN은 `<caption>`을 쓰라고 한다.

**예시.**

```html
<table>
  <caption>재고</caption>
  <tr><th>상품</th><th>수량</th></tr>
  <tr><td>연필</td><td>4</td></tr>
</table>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/table](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/table)

## `<tbody>` — 표의 본문 행

표의 본문 데이터를 이루는 `<tr>` 묶음을 감싼다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다. 속성 목록은 오래된 `align`, `bgcolor`를 적는다.

**예시.**

```html
<table>
  <tbody>
    <tr><td>연필</td></tr>
  </tbody>
</table>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/tbody](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/tbody)

## `<td>` — 표의 데이터 칸

`<tr>`의 자식이며, 데이터를 담는 표의 칸을 정의한다.

**속성.** 가로로 합칠 칸 수는 `colspan`, 세로로 합칠 칸 수는 `rowspan`이다. 이 칸에 해당하는 머리글 `<th>`의 id 목록은 `headers`다.

**예시.**

```html
<tr>
  <td colspan="2">합계</td>
</tr>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/td](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/td)

## `<tfoot>` — 표의 바닥 행

표의 열에 대한 정보를 담는 바닥 부분의 `<tr>` 묶음을 감싼다. 보통 열의 합계처럼 요약이다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<table>
  <tfoot>
    <tr><td>합계</td><td>4</td></tr>
  </tfoot>
</table>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/tfoot](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/tfoot)

## `<th>` — 표의 머리글 칸

`<tr>`의 자식이며, 칸 묶음의 머리글인 칸을 정의한다. 그 묶음의 성격은 `scope`와 `headers`로 명시할 수 있다.

**속성.** 머리글이 가리키는 범위는 `scope`다. 합치기는 `colspan`, `rowspan`, 관련 머리글 id는 `headers`다.

**예시.**

```html
<tr>
  <th scope="col">상품</th>
  <th scope="col">수량</th>
</tr>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/th](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/th)

## `<thead>` — 표의 머리 행

표의 열 정보를 담는 머리 부분의 `<tr>` 묶음을 감싼다. 보통 열 머리글 `<th>`다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<table>
  <thead>
    <tr><th>상품</th></tr>
  </thead>
</table>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/thead](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/thead)

## `<tr>` — 표의 한 행

표의 칸으로 된 한 행을 정의한다. 행의 칸은 데이터 칸 `<td>`와 머리글 칸 `<th>`를 섞어 만들 수 있다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다. 속성 목록은 오래된 `align`, `bgcolor`를 적는다.

**예시.**

```html
<tr>
  <td>연필</td>
  <td>4</td>
</tr>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/tr](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/tr)
