# CSS 선택자

이 파일은 CSS reference 페이지의 Selectors 구역과 [CSS selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors) 색인에 나온 선택자 항목을 적는다. 의사 클래스와 의사 요소의 개별 이름은 [pseudo-classes.md](pseudo-classes.md)와 [pseudo-elements.md](pseudo-elements.md)에 있다.

Selectors 색인에는 11개 항목이 있다. reference 페이지의 Selectors 구역은 Basic selectors, Grouping selectors, Combinators, Pseudo로 나뉜다. 결합자 다섯 개는 reference 페이지 구역에만 있고, Selectors 색인에는 없다. 키프레임 선택자와 네임스페이스 구분자는 Selectors 색인에 있고, reference 페이지의 Selectors 구역 링크 목록에는 없다.

목록으로 돌아가기: [00-index.md](00-index.md)

## Basic selectors

### Universal selector `*`

**역할.** 모든 타입의 요소.

어떤 타입이든 요소에 맞는다.

**예시.**

```css
* { box-sizing: border-box; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Universal_selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Universal_selectors)

### Type selector

**역할.** 노드 이름으로 요소를 고른다.

주어진 타입의 요소를 문서에서 모두 고른다.

**예시.**

```css
p { line-height: 1.5; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Type_selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Type_selectors)

### Class selector `.classname`

**역할.** class 속성으로 요소를 고른다.

요소의 `class` 속성 내용에 따라 요소를 고른다.

**예시.**

```css
.note { color: #333; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Class_selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Class_selectors)

### ID selector `#idname`

**역할.** id 속성으로 요소를 고른다.

요소의 `id` 값이 선택자에 적은 값과 정확히 같아야 선택된다.

**예시.**

```css
#cart { margin-top: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/ID_selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/ID_selectors)

### Attribute selector `[attr=value]`

**역할.** 속성 존재와 값으로 요소를 고른다.

주어진 속성이 명시되어 있는 요소를 고른다. 속성 값이나 부분 문자열 일치를 지정할 수도 있다.

**예시.**

```css
input[required] { outline-color: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Attribute_selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Attribute_selectors)

## Grouping selectors

### Selector list `,`

**역할.** 쉼표로 이은 선택자 목록.

쉼표로 구분한 선택자 목록이며, 그중 하나에라도 맞는 노드를 모두 고른다.

**예시.**

```css
h1, h2 { font-weight: 700; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Selector_list](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Selector_list)

## Combinators

reference 페이지의 Combinators 구역에 있는 다섯 항목이다.

### Next-sibling combinator `+`

**역할.** 바로 다음 형제.

앞 요소의 바로 다음 형제 요소를 고른다.

**예시.**

```css
h2 + p { margin-top: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Next-sibling_combinator](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Next-sibling_combinator)

### Subsequent-sibling combinator `~`

**역할.** 뒤에 오는 형제.

앞 요소 뒤에 오는 형제 요소를 고른다.

**예시.**

```css
h2 ~ p { color: #444; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Subsequent-sibling_combinator](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Subsequent-sibling_combinator)

### Child combinator `>`

**역할.** 바로 아래 자식.

부모의 바로 아래 자식 요소를 고른다.

**예시.**

```css
ul > li { list-style: square; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Child_combinator](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Child_combinator)

### Descendant combinator

**역할.** 자손 요소.

공백으로 나타내며, 앞 요소의 안쪽에 있는 자손 요소를 고른다.

**예시.**

```css
article p { max-width: 40rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Descendant_combinator](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Descendant_combinator)

### Column combinator `||`

**역할.** 열 안의 요소.

열과 그 열에 속한 요소의 관계를 나타내는 결합자다. MDN 선택자 구역이 이 이름을 목록에 올린다.

**예시.**

```css
col || td { background: #f6f6f6; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Column_combinator](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Column_combinator)

## Selectors 색인에만 더 있는 항목

### `&` nesting selector

**역할.** 중첩 규칙에서 부모 선택자를 가리킨다.

CSS 중첩을 쓸 때 부모 규칙과 자식 규칙의 관계를 명시한다. 중첩된 자식 선택자가 부모 선택자를 기준으로 해석되게 한다.

**예시.**

```css
.card { & p { margin: 0; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Nesting_selector](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Nesting_selector)

### Keyframe selectors

**역할.** 애니메이션 타임라인의 특정 지점.

`@keyframes` 안에서만 쓰이며, 키프레임 스타일을 적용할 애니메이션 타임라인의 지점을 가리킨다.

**예시.**

```css
@keyframes fade { from { opacity: 0; } to { opacity: 1; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Keyframe_selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Keyframe_selectors)

### Namespace separator `|`

**역할.** 선택자와 네임스페이스를 나눈다.

타입 선택자가 어느 네임스페이스에 속하는지, 또는 네임스페이스가 없는지를 나타낸다.

**예시.**

```css
svg|a { fill: navy; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Namespace_separator](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Namespace_separator)

## Pseudo

Selectors 색인의 11개 항목에는 Pseudo-class selectors와 Pseudo-element selectors가 들어 있다. 개별 이름은 각 색인 페이지의 묶음을 따라 별도 파일에 적었다.

### Pseudo-class selectors

**역할.** 요소의 상태나 문서 안 위치를 기준으로 고른다.

의사 클래스는 요소가 방문되었는지, 초점을 가졌는지, 형제 가운데 몇 번째인지처럼 문서 트리만으로는 드러나지 않는 상태를 선택자에 붙인다. 이름은 콜론 하나로 시작한다.

**예시.**

```css
a:visited { color: purple; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-classes](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-classes)

### Pseudo-element selectors

**역할.** 요소의 특정 부분을 고른다.

의사 요소는 첫 줄, 선택 영역, 목록 마커처럼 요소의 일부를 나타낸다. 이름은 콜론 두 개로 시작한다.

**예시.**

```css
p::first-line { font-weight: 600; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-elements](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-elements)

reference 페이지는 Pseudo classes와 Pseudo elements로 연결한다.

- [Pseudo-classes](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-classes) — [pseudo-classes.md](pseudo-classes.md)
- [Pseudo-elements](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-elements) — [pseudo-elements.md](pseudo-elements.md)
