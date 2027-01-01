# HTML 요소: Interactive elements

MDN [HTML elements reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)의 **Interactive elements** 묶음이다. HTML은 대화형 사용자 인터페이스 객체를 만드는 요소를 제공한다.

이 파일의 요소 수: 4

목록으로 돌아가기: [00-index.md](00-index.md)

## `<details>` — 펼치고 접는 공개 위젯

열린 상태로 바꿨을 때만 정보가 보이는 공개 위젯을 만든다. 요약이나 이름표는 `<summary>`로 제공한다.

**속성.** 처음부터 펼쳐 두려면 `open`을 쓴다.

**예시.**

```html
<details>
  <summary>배송 안내</summary>
  <p>평일 오후에 출발합니다.</p>
</details>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details)

## `<dialog>` — 대화 상자

대화 상자나 닫을 수 있는 알림, 검사기, 하위 창 같은 대화형 구성 요소를 나타낸다.

**속성.** 대화 상자가 활성 상태이고 상호작용할 수 있으면 `open`이 있다.

**예시.**

```html
<dialog open>
  <p>저장했습니다.</p>
</dialog>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog)

## `<geolocation>` — 위치 공유 컨트롤

사용자가 페이지와 위치 데이터를 공유하도록 하는 대화형 컨트롤을 만든다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<geolocation></geolocation>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/geolocation](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/geolocation)

## `<summary>` — details의 요약 줄

`<details>` 공개 상자의 요약, 캡션, 범례를 지정한다. `<summary>`를 누르면 부모 `<details>`가 열리고 닫힌다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다. 속성 이름 `summary`는 폐기된 `<table>` 속성이며, 이 요소와는 별개다.

**예시.**

```html
<details>
  <summary>자세히</summary>
  <p>본문</p>
</details>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/summary](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/summary)
