# HTML 요소: Demarcating edits

MDN [HTML elements reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)의 **Demarcating edits** 묶음이다. 이 요소들은 글의 특정 부분이 바뀌었음을 표시한다.

이 파일의 요소 수: 2

목록으로 돌아가기: [00-index.md](00-index.md)

## `<del>` — 문서에서 지운 글

문서에서 삭제된 글의 범위를 나타낸다. 변경 추적이나 소스 코드 차이 정보를 보여 줄 때 쓸 수 있다. 추가된 글은 `<ins>`로 나타낸다.

**속성.** 변경의 출처 URL은 `cite`, 관련 날짜와 시각은 `datetime`이다.

**예시.**

```html
<p>가격 <del datetime="2027-01-01">12,000원</del> <ins>9,000원</ins></p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/del](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/del)

## `<ins>` — 문서에 넣은 글

문서에 추가된 글의 범위를 나타낸다. 삭제된 글은 `<del>`로 나타낸다.

**속성.** 변경의 출처 URL은 `cite`, 관련 날짜와 시각은 `datetime`이다.

**예시.**

```html
<p><ins cite="https://example.com/changelog">새 배송 옵션</ins></p>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ins](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ins)
