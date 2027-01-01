# HTML 요소: Forms

MDN [HTML elements reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)의 **Forms** 묶음이다. HTML은 사용자가 작성해 웹사이트나 앱으로 제출하는 폼을 만드는 여러 요소를 제공한다.

이 파일의 요소 수: 15

목록으로 돌아가기: [00-index.md](00-index.md)

## `<button>` — 사용자가 실행하는 버튼

마우스, 키보드, 손가락, 음성 명령, 보조 기술로 사용자가 활성화하는 대화형 요소다. 활성화되면 폼 제출이나 대화 상자 열기 같은 동작을 한다.

**속성.** 동작 종류는 `type`이다. 비활성은 `disabled`, 이름은 `name`, 값은 `value`다. 다른 폼에 붙이려면 `form`을 쓴다. 제출 버튼이면 `formaction`, `formenctype`, `formmethod`, `formnovalidate`, `formtarget`이 폼의 해당 속성을 덮어쓴다.

**예시.**

```html
<button type="submit">주문하기</button>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button)

## `<datalist>` — 입력 후보 목록

다른 컨트롤에서 고를 수 있거나 권하는 선택지를 나타내는 `<option>` 묶음을 담는다.

**속성.** 입력칸의 `list` 속성 값이 이 요소의 `id`와 같아야 연결된다.

**예시.**

```html
<input list="cities" name="city">
<datalist id="cities">
  <option value="서울"></option>
</datalist>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/datalist](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/datalist)

## `<fieldset>` — 폼 컨트롤 묶음

웹 폼 안의 여러 컨트롤과 `<label>`을 한 묶음으로 묶는다.

**속성.** 묶음 전체를 쓰지 못하게 하려면 `disabled`를 쓴다. 다른 폼에 붙이려면 `form`, 이름은 `name`이다. 묶음의 제목은 자식 `<legend>`다.

**예시.**

```html
<fieldset>
  <legend>배송</legend>
  <label><input type="radio" name="ship"> 일반</label>
</fieldset>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/fieldset](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/fieldset)

## `<form>` — 제출할 정보를 담는 구역

정보를 제출하기 위한 대화형 컨트롤을 담는 문서 구역을 나타낸다.

**속성.** 처리 프로그램은 `action`, HTTP 메서드는 `method`, POST일 때 인코딩은 `enctype`이다. 응답을 보여 줄 위치는 `target`, 제출 전 검증을 끄려면 `novalidate`다. 자동 완성은 `autocomplete`, 이름은 `name`이다. 폼이 받을 문자 집합은 `accept-charset`이며, 값이 있으면 `UTF-8`이어야 한다. 파일 입력의 허용 형식은 `<input>`의 `accept`다.

**예시.**

```html
<form action="/orders" method="post">
  <button type="submit">보내기</button>
</form>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form)

## `<input>` — 사용자 입력을 받는 컨트롤

웹 폼에서 사용자 데이터를 받는 대화형 컨트롤을 만든다. 기기와 사용자 에이전트에 따라 입력 종류와 위젯이 매우 많다. MDN은 입력 종류와 속성 조합이 많아 HTML에서 가장 강력하고 복잡한 요소 가운데 하나라고 적는다. 입력 종류별 페이지는 요소 목록의 사이드바에 따로 있으며, 이 목록의 요소 행은 `<input>` 하나다.

**속성.** 종류는 `type`이다. 이름은 `name`, 값은 `value`다. 필수, 읽기 전용, 비활성은 `required`, `readonly`, `disabled`다. 길이 제한은 `minlength`, `maxlength`, 숫자 범위와 간격은 `min`, `max`, `step`이다. 형식 검사는 `pattern`, 후보는 `list`, 힌트는 `placeholder`다. 자동 완성은 `autocomplete`, 여러 값은 `multiple`, 파일 형식은 `accept`, 촬영은 `capture`다. 체크 상태는 `checked`다. 제출 버튼이면 폼 속성을 덮어쓰는 `formaction` 계열을 쓴다. 이미지 버튼의 대체 텍스트는 `alt`, 이미지 맵은 `usemap`이다. 색 입력의 투명도는 `alpha`, 색 공간은 `colorspace`다. 글 방향 제출은 `dirname`이다.

**예시.**

```html
<label>이메일 <input type="email" name="email" required></label>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input)

## `<label>` — 컨트롤의 이름표

사용자 인터페이스 항목의 캡션을 나타낸다.

**속성.** 연결할 컨트롤의 id는 `for`다. 컨트롤을 `<label>` 안에 넣어도 연결된다.

**예시.**

```html
<label for="email">이메일</label>
<input id="email" name="email">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label)

## `<legend>` — fieldset의 제목

부모 `<fieldset>` 내용의 캡션을 나타낸다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<fieldset>
  <legend>결제 수단</legend>
</fieldset>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/legend](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/legend)

## `<meter>` — 알려진 범위 안의 값

알려진 범위 안의 스칼라 값이나 분수 값을 나타낸다.

**속성.** 현재 값은 `value`, 범위는 `min`과 `max`다. 낮은 구간의 상한은 `low`, 높은 구간의 하한은 `high`, 최적값은 `optimum`이다.

**예시.**

```html
<meter min="0" max="100" low="30" high="80" optimum="90" value="72">72%</meter>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meter](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meter)

## `<optgroup>` — select 안의 선택지 묶음

`<select>` 안의 선택지를 묶는다.

**속성.** 사용자에게 보이는 묶음 제목은 `label`이다. 묶음을 고를 수 없게 하려면 `disabled`를 쓴다.

**예시.**

```html
<select>
  <optgroup label="과일">
    <option>사과</option>
  </optgroup>
</select>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/optgroup](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/optgroup)

## `<option>` — 선택 목록의 한 항목

`<select>`, `<optgroup>`, `<datalist>` 안의 한 항목을 정의한다. 팝업 메뉴의 항목이나 다른 항목 목록을 나타낼 수 있다.

**속성.** 제출 값은 `value`, 처음 선택 여부는 `selected`, 비활성은 `disabled`, 보이는 제목은 `label`이다.

**예시.**

```html
<option value="kr" selected>대한민국</option>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/option](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/option)

## `<output>` — 계산이나 동작의 결과

사이트나 앱이 계산 결과나 사용자 동작의 결과를 넣는 컨테이너다.

**속성.** 연결할 입력의 id 목록은 `for`다. 이름은 `name`, 폼 소유자는 `form`이다.

**예시.**

```html
<output for="a b" name="sum">0</output>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/output](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/output)

## `<progress>` — 작업 진행 표시

작업이 얼마나 끝났는지 보여 주는 표시다. 보통 진행 막대로 보인다.

**속성.** 현재 값은 `value`, 최대값은 `max`다. `value`가 없으면 진행량을 알 수 없는 상태로 본다.

**예시.**

```html
<progress max="100" value="40">40%</progress>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/progress](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/progress)

## `<select>` — 선택지 메뉴

선택지 메뉴를 제공하는 컨트롤을 나타낸다.

**속성.** 이름은 `name`, 여러 선택은 `multiple`, 필수는 `required`, 비활성은 `disabled`다. 자동 완성은 `autocomplete`, 보이는 줄 수는 `size`, 폼 소유자는 `form`이다.

**예시.**

```html
<select name="city">
  <option>서울</option>
  <option>부산</option>
</select>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select)

## `<selectedcontent>` — 닫힌 select에 보이는 현재 선택

닫힌 `<select>` 안에서, 현재 선택된 `<option>`의 내용을 보여 준다.

**속성.** 목록 페이지가 따로 강조한 전용 속성은 없다.

**예시.**

```html
<select>
  <button>
    <selectedcontent></selectedcontent>
  </button>
  <option>서울</option>
</select>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/selectedcontent](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/selectedcontent)

## `<textarea>` — 여러 줄 일반 텍스트 입력

여러 줄의 일반 텍스트를 편집하는 컨트롤이다. 후기나 의견처럼 자유로운 글을 꽤 길게 받을 때 쓴다.

**속성.** 이름은 `name`, 보이는 줄과 칸은 `rows`와 `cols`, 줄바꿈 제출 방식은 `wrap`이다. 길이 제한은 `minlength`, `maxlength`, 힌트는 `placeholder`다. 필수, 읽기 전용, 비활성은 `required`, `readonly`, `disabled`다. 자동 완성은 `autocomplete`, 글 방향 제출은 `dirname`, 폼 소유자는 `form`이다.

**예시.**

```html
<label>의견 <textarea name="comment" rows="4"></textarea></label>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/textarea](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/textarea)
