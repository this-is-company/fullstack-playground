# CSS reference의 개념과 CSSOM

출처는 [CSS reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference) 페이지의 **Concepts**와 **DOM-CSS / CSSOM** 구역이다. 개념 항목은 26개, CSSOM 항목은 11개다. 이 항목들은 속성·선택자·함수 이름과 달리, reference가 공부를 위해 따로 모아 둔 안내 목록이다.

값 처리의 여섯 이름은 같은 가이드 페이지의 서로 다른 절로 연결된다. 그 절의 설명을 열어서 요약했다.

목록으로 돌아가기: [00-index.md](00-index.md)

## Syntax and semantics

### CSS syntax

CSS의 기본 목표는 브라우저 엔진이 색, 위치, 장식 같은 특정 모습으로 페이지 요소를 그리게 하는 것이다. CSS 문법은 그 목표를 반영한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Syntax/Introduction](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Syntax/Introduction)

### At-rules

at-rule은 CSS가 어떻게 동작할지 지시하는 CSS 문장이다. 스타일 규칙과 다른 at-rule을 묶고 구조화하며, 선택된 내용에 직접 붙지 않는 스타일 정보를 선언한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules)

### Cascade

캐스케이드는 여러 출처에서 온 속성 값을 사용자 에이전트가 어떻게 합칠지 정하는 알고리즘이다. 둘 이상의 출처에 선언이 있을 때 어느 출처와 레이어가 우선하는지를 정한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Introduction](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Introduction)

### Comments

CSS 주석은 코드에 설명을 달거나, 스타일시트의 특정 부분을 브라우저가 해석하지 않게 할 때 쓴다. 주석은 문서 레이아웃에 영향을 주지 않는다.

```css
/* 카드 간격 */
.card { gap: 1rem; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Syntax/Comments](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Syntax/Comments)

### Descriptor

CSS 서술자는 at-rule의 특성을 정의한다. at-rule은 서술자를 하나 또는 여러 개 가질 수 있다.

MDN: [https://developer.mozilla.org/en-US/docs/Glossary/CSS_Descriptor](https://developer.mozilla.org/en-US/docs/Glossary/CSS_Descriptor)

### Inheritance

상속은 요소에 어떤 속성의 값이 지정되지 않았을 때 무슨 일이 일어나는지를 제어한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Inheritance](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Inheritance)

### Shorthand properties

단축 속성은 여러 CSS 속성의 값을 한 선언으로 정하게 하는 속성이다. 스타일시트를 더 짧고 읽기 쉽게 쓸 수 있다.

```css
.card { margin: 8px 12px; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Shorthand_properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Shorthand_properties)

### Specificity

명시도는 브라우저가 캐스케이드 알고리즘에서 요소에 가장 관련 있는 선언을 고를 때 쓰는 가중치다. 그 선언이 요소에 적용할 속성 값을 정한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity)

### Values

CSS 값은 CSS 속성에 지정할 수 있는 값이다. 키워드, 데이터 타입, 함수가 여기에 속한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values)

### Value definition syntax

값 정의 문법은 CSS 속성이나 함수의 유효한 값 집합을 정의하는 형식 문법이다. 의미 제약으로 유효한 값이 더 좁혀질 수도 있다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Values_and_units/Value_definition_syntax](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Values_and_units/Value_definition_syntax)

### CSS values and units

모든 CSS 선언은 속성과 값의 쌍이다. 값은 속성에 따라 정수, 키워드, 함수, 여러 항목의 조합일 수 있고, 어떤 값에는 단위가 붙는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Values_and_units](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Values_and_units)

### CSS functional notations

CSS 값 함수는 특별한 데이터 처리나 계산을 호출해 CSS 속성에 줄 CSS 값을 돌려주는 표현이다. 더 복잡한 데이터 타입을 나타내며 입력 인수를 받을 수 있다.

```css
.box { width: calc(100% - 2rem); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Functions](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Functions)

## Values

### Specified value

지정값은 기본값 결정 과정의 결과다. 모든 요소의 모든 속성에 지정값이 있다. 캐스케이드 값이 있으면 그 값이 지정값이다. 캐스케이드 값이 없고 속성이 상속되면, 지정값은 부모의 계산값이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#specified_value](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#specified_value)

### Computed value

계산값은 상속 과정에서 부모에서 자식으로 전달되는 값이다. 상대 단위와 사용자 정의 속성 같은 것을 절대값으로 푼 뒤, 레이아웃에만 해당하는 정보는 아직 반영하지 않은 결과다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#computed_value](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#computed_value)

### Used value

사용값은 계산값에 모든 계산을 하고, 백분율을 실제 픽셀로 푸는 것처럼 레이아웃 세부 정보로 다듬은 뒤의 값이다. 모든 CSS 속성에 사용값이 있다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#used_value](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#used_value)

### Actual value

실제값은 필요한 근사를 적용한 뒤의 사용값이다. 브라우저가 실제로 그리는 최종 값이며, 렌더링 한계에 따른 조정을 포함한다. 예를 들어 테두리 너비를 정수 픽셀로만 그릴 수 있으면 두께를 반올림할 수 있다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#actual_value](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#actual_value)

### Resolved value

해석값은 활성 스타일시트를 적용하고, 그 값에 들어 있는 기본 계산을 푼 뒤의 값이다. `getComputedStyle()`은 지정한 요소에 적용된 모든 CSS 속성의 해석값을 담은 살아 있는 `CSSStyleDeclaration`을 돌려준다.

```js
getComputedStyle(document.body).width;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#resolved_value](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#resolved_value)

### Initial value

초기값은 명세의 정의 표에 적힌 기본값이다. 상속 속성은 부모가 없는 루트 요소에서 캐스케이드 값이 없을 때 초기값을 쓴다. 상속되지 않는 속성은 캐스케이드 값이 없을 때 모든 요소에서 초기값을 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#initial_value](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#initial_value)

## Layout

### Block formatting context

블록 서식 맥락은 웹 페이지의 시각적 CSS 렌더링의 한 부분이다. 블록 상자의 레이아웃이 일어나고, 플로트가 다른 요소와 상호작용하는 영역이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Display/Block_formatting_context](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Display/Block_formatting_context)

### Box model

문서를 배치할 때 브라우저의 렌더링 엔진은 표준 CSS 기본 박스 모델에 따라 각 요소를 직사각형 상자로 나타낸다. CSS가 크기, 위치, 색과 배경 같은 속성을 정한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model/Introduction](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model/Introduction)

### Containing block

요소의 크기와 위치는 종종 그 요소의 컨테이닝 블록의 영향을 받는다. 가장 흔한 컨테이닝 블록은 가장 가까운 블록 수준 조상의 내용 영역이지만, 항상 그렇지는 않다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Display/Containing_block](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Display/Containing_block)

### Layout mode

레이아웃 모드, 또는 레이아웃은 요소 상자가 형제 상자와 조상 상자와 상호작용하는 방식에 따라 위치와 크기를 정하는 CSS 알고리즘이다.

MDN: [https://developer.mozilla.org/en-US/docs/Glossary/Layout_mode](https://developer.mozilla.org/en-US/docs/Glossary/Layout_mode)

### Margin collapsing

블록의 위아래 여백은 때로 하나의 여백으로 합쳐진다. 합쳐진 여백의 크기는 개별 여백 가운데 가장 큰 값이다. 값이 같으면 그중 하나다. 이 동작을 마진 병합이라고 한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model/Margin_collapsing](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model/Margin_collapsing)

### Replaced elements

대체 요소는 내용이 외부 자원이나 문서 구조 밖에서 정의된 내용으로 바뀌는 HTML 요소다. CSS 렌더링 모델에서는 그 내용을 직접 고려하지 않는다.

MDN: [https://developer.mozilla.org/en-US/docs/Glossary/Replaced_elements](https://developer.mozilla.org/en-US/docs/Glossary/Replaced_elements)

### Stacking context

쌓임 맥락은 뷰포트를 바라보는 사용자를 기준으로, 가상의 z축을 따라 HTML 요소를 삼차원으로 생각하는 방식이다. 쌓임 맥락은 요소가 앞뒤로 어떻게 겹치는지를 정한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Positioned_layout/Stacking_context](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Positioned_layout/Stacking_context)

### Visual formatting model

시각 서식 모델은 사용자 에이전트가 문서 트리를 받아 시각 매체에 맞게 처리하고 표시하는 방식을 설명한다. 컴퓨터 화면 같은 연속 매체와 책처럼 페이지로 나뉜 매체가 여기에 포함된다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Display/Visual_formatting_model](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Display/Visual_formatting_model)

## DOM-CSS / CSSOM

### Major object types

**`Document.styleSheets`.** 문서에 명시적으로 연결되거나 들어 있는 스타일시트에 대한 `CSSStyleSheet` 객체의 `StyleSheetList`를 돌려주는 읽기 전용 속성이다.  
MDN: [styleSheets](https://developer.mozilla.org/en-US/docs/Web/API/Document/styleSheets)

**`HTMLElement.style`.** 요소의 인라인 스타일을 살아 있는 `CSSStyleProperties` 객체로 돌려주는 읽기 전용 속성이다. 이 객체로 인라인 스타일을 읽고 쓸 수 있다.  
MDN: [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style)

**`Element.className`.** 요소의 `class` 내용 속성을 반영한다.  
MDN: [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className)

**`Element.classList`.** 요소의 `class` 속성을 나타내는 살아 있는 `DOMTokenList`다. 클래스 목록을 조작할 때 쓴다.  
MDN: [classList](https://developer.mozilla.org/en-US/docs/Web/API/Element/classList)

**`StyleSheetList`.** `CSSStyleSheet` 객체의 목록이다. `Document.styleSheets`가 이 객체를 돌려줄 수 있다.  
MDN: [StyleSheetList](https://developer.mozilla.org/en-US/docs/Web/API/StyleSheetList)

**`CSSRuleList`.** 읽기 전용 `CSSRule` 객체의 순서가 있는 모음이다.  
MDN: [CSSRuleList](https://developer.mozilla.org/en-US/docs/Web/API/CSSRuleList)

**`CSSRule`.** CSS 규칙 하나를 나타낸다. `CSSRule`의 속성을 물려받는 규칙 종류가 여러 가지 있다.  
MDN: [CSSRule](https://developer.mozilla.org/en-US/docs/Web/API/CSSRule)

**`CSSStyleRule`.** CSS 스타일 규칙 하나를 나타낸다.  
MDN: [CSSStyleRule](https://developer.mozilla.org/en-US/docs/Web/API/CSSStyleRule)

**`CSSStyleDeclaration`.** 서로 다른 CSS 스타일 정보 집합을 지원하는 CSS 선언 블록을 나타내는 객체의 기반 클래스다.  
MDN: [CSSStyleDeclaration](https://developer.mozilla.org/en-US/docs/Web/API/CSSStyleDeclaration)

```js
document.styleSheets[0].cssRules[0];
```

### Important methods

**`CSSStyleSheet.insertRule()`.** 현재 스타일시트에 새 CSS 규칙을 넣는다.

```js
document.styleSheets[0].insertRule("p { color: navy; }", 0);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/API/CSSStyleSheet/insertRule](https://developer.mozilla.org/en-US/docs/Web/API/CSSStyleSheet/insertRule)

**`CSSStyleSheet.deleteRule()`.** 스타일시트 객체에서 규칙을 제거한다.

```js
document.styleSheets[0].deleteRule(0);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/API/CSSStyleSheet/deleteRule](https://developer.mozilla.org/en-US/docs/Web/API/CSSStyleSheet/deleteRule)
