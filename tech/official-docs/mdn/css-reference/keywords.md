# CSS 키워드

출처는 두 곳이다. CSS reference의 알파벳 색인에 있는 키워드 10개와, [CSS values](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values)의 Index of keywords다. Values 페이지의 키워드 색인에는 `revert-rule`이 없고, reference 색인에는 있다. 이 파일은 reference 색인의 10개를 모두 적는다.

목록으로 돌아가기: [00-index.md](00-index.md)

## `!important`

**역할.** 선언을 중요 표시로 바꾼다.

`!` 뒤에 `important`를 붙이면 그 선언이 캐스케이드에서 선언을 고르는 규칙이 달라진다. MDN은 이 표시가 캐스케이드 안에서 어떤 선언이 선택되는지를 바꾼다고 설명한다.

**예시.**

```css
p { color: navy !important; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/important](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/important)

## `fit-content`

**역할.** 내용에 맞추되 컨테이너 한계 안에 머무는 크기.

요소 크기가 내용에 맞춰지면서도 컨테이너의 한계를 넘지 않게 한다. 요소가 내용보다 작아지거나 컨테이너보다 커지지 않게 하는 크기 키워드다.

**예시.**

```css
.box { width: fit-content; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/fit-content](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/fit-content)

## `inherit`

**역할.** 부모의 계산값을 가져온다.

요소가 부모 요소에서 그 속성의 계산값을 가져오게 한다. 단축 속성 `all`을 포함해 어떤 CSS 속성에나 쓸 수 있다.

**예시.**

```css
button { color: inherit; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/inherit](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/inherit)

## `initial`

**역할.** 속성의 초기값을 적용한다.

속성의 초기값, 즉 기본값을 요소에 적용한다. 어떤 CSS 속성에나 쓸 수 있고, 단축 속성 `all`에도 쓸 수 있다.

**예시.**

```css
p { margin: initial; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/initial](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/initial)

## `max-content`

**역할.** 내용이 필요로 하는 최대 고유 크기.

요소의 최대 고유 크기를 나타낸다. 부드러운 줄바꿈 없이 내용을 보여 주는 데 필요한 가장 큰 크기로 요소를 넓힌다.

**예시.**

```css
.box { width: max-content; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/max-content](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/max-content)

## `min-content`

**역할.** 내용이 필요로 하는 최소 고유 크기.

요소의 최소 고유 크기를 나타낸다. 피할 수 있는 넘침을 만들지 않는 가장 작은 크기로 요소를 줄인다.

**예시.**

```css
.box { width: min-content; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/min-content](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/min-content)

## `revert`

**역할.** 현재 스타일 출처의 변경을 되돌린다.

속성의 캐스케이드 값을, 현재 스타일 출처가 바꾸지 않았다면 가졌을 값으로 되돌린다.

**예시.**

```css
a { color: revert; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/revert](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/revert)

## `revert-layer`

**역할.** 이전 캐스케이드 레이어의 값으로 되돌린다.

캐스케이드 레이어 안에서 속성 값을, 이전 캐스케이드 레이어에서 그 요소에 맞는 규칙이 준 값으로 되돌리는 CSS 전역 키워드다.

**예시.**

```css
.card { color: revert-layer; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/revert-layer](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/revert-layer)

## `revert-rule`

**역할.** 현재 스타일 규칙이 없었을 때의 값으로 되돌린다.

현재 스타일 규칙이 없었다면 가졌을 값으로 속성의 캐스케이드 값을 되돌린다. Values 페이지의 키워드 색인에는 없고, CSS reference 알파벳 색인에 있다.

**예시.**

```css
p { line-height: revert-rule; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/revert-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/revert-rule)

## `unset`

**역할.** 상속 여부에 따라 inherit 또는 initial처럼 동작한다.

속성이 부모에게서 자연히 상속되면 상속값으로, 그렇지 않으면 초기값으로 되돌린다.

**예시.**

```css
.note { color: unset; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/unset](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/unset)
