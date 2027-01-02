# React DOM 컴포넌트

확인일: 2027-01-02

공식 출처:

- https://react.dev/reference/react-dom/components
- https://react.dev/reference/react-dom/components/common
- https://react.dev/reference/react-dom/components/form
- https://react.dev/reference/react-dom/components/input
- https://react.dev/reference/react-dom/components/select
- https://react.dev/reference/react-dom/components/textarea
- https://react.dev/reference/react-dom/components/option
- https://react.dev/reference/react-dom/components/progress
- https://react.dev/reference/react-dom/components/img
- https://react.dev/reference/react-dom/components/link
- https://react.dev/reference/react-dom/components/meta
- https://react.dev/reference/react-dom/components/script
- https://react.dev/reference/react-dom/components/style
- https://react.dev/reference/react-dom/components/title

[React DOM Components](https://react.dev/reference/react-dom/components)는 브라우저의 내장 HTML·SVG 컴포넌트를 모두 지원한다고 적는다. `<input>`의 제어·비제어 사용은 [17-reference-components-and-apis.md](17-reference-components-and-apis.md)에 있다.

## 공통 props

모든 내장 브라우저 컴포넌트는 공통 props와 이벤트를 받는다. React 전용 props는 다음과 같다.

- `children`: 컴포넌트 안의 내용. JSX에서는 태그를 중첩해 암시적으로 넘긴다.
- `dangerouslySetInnerHTML`: `{ __html: '...' }` 형태로 원시 HTML을 넣는다. 신뢰하지 않는 HTML, 예를 들어 사용자 데이터에 기반한 HTML이면 XSS 위험이 있다.
- `ref`: `useRef`/`createRef` 객체, ref 콜백, 레거시 문자열 ref. 그 DOM 요소가 채워진다.
- `style`: CSS 속성 이름을 camelCase로 적은 객체. 숫자 `width: 100`에는 단위 없는 속성이 아니면 `px`가 붙는다. 값을 미리 알 수 없는 동적 스타일에만 쓰고, 그 밖에는 `className`이 더 효율적이라고 적는다.
- `suppressContentEditableWarning`, `suppressHydrationWarning`: 각각 contentEditable 경고와 하이드레이션 불일치 경고를 한 단계만 끈다. 하이드레이션 경고를 끄는 것은 탈출구이며 남용하지 않는다.

표준 DOM props로는 `className`, `aria-*`, `data-*`, `id`, `hidden`, `tabIndex` 등이 있다. `aria-*`와 `data-*`는 HTML처럼 대시를 쓴다. 그 밖의 속성은 camelCase다. 이벤트는 `onClick`, `onChange`처럼 `on` 뒤에 이름을 붙인다.

## 폼 컴포넌트

`<form>`, `<input>`, `<select>`, `<textarea>`는 사용자 입력을 받는다. `value`를 넘기면 제어 컴포넌트가 된다.

[`<form>`](https://react.dev/reference/react-dom/components/form)의 `action`에는 URL 문자열이나 함수를 넘길 수 있다.

```jsx
<form action={search}>
  <input name="query" />
  <button type="submit">Search</button>
</form>
```

함수를 넘기면 폼이 제출될 때 그 함수가 호출되고, `FormData`를 받는다. 이 함수는 Action이다. 제출 중 pending은 `useFormStatus`나 `useActionState`로 본다. 기본 제출을 막을 때는 이전처럼 `onSubmit`에서 `preventDefault`를 호출할 수도 있다.

[`<select>`](https://react.dev/reference/react-dom/components/select)는 `value` 또는 `defaultValue`로 선택된 옵션을 정한다. `multiple={true}`이면 문자열 배열이다. `value`를 넘기면 그 값을 갱신하는 `onChange`도 넘긴다.

```jsx
<select value={selected} onChange={e => setSelected(e.target.value)}>
  <option value="someOption">Some option</option>
  <option value="otherOption">Other option</option>
</select>
```

[`<textarea>`](https://react.dev/reference/react-dom/components/textarea)도 `value`/`defaultValue`와 `onChange`를 쓴다. `<textarea>`는 children을 받지 않는다. 초기값은 `defaultValue`로 준다.

[`<option>`](https://react.dev/reference/react-dom/components/option)은 `<select>` 안의 선택지다. [`<progress>`](https://react.dev/reference/react-dom/components/progress)는 진행 표시줄이며 `<progress value={0.5} />`처럼 쓴다. `value`를 생략하면 불확정 진행이 된다.

## 리소스와 메타데이터

[`<img>`](https://react.dev/reference/react-dom/components/img), [`<link>`](https://react.dev/reference/react-dom/components/link), [`<meta>`](https://react.dev/reference/react-dom/components/meta), [`<script>`](https://react.dev/reference/react-dom/components/script), [`<style>`](https://react.dev/reference/react-dom/components/style), [`<title>`](https://react.dev/reference/react-dom/components/title)는 외부 리소스를 불러오거나 문서 메타데이터를 적는다. React는 이들을 문서 head에 넣고, 리소스 로딩 동안 suspend할 수 있다.

```jsx
<img src="photo.jpg" alt="A person walking through a park" />
<link rel="icon" href="favicon.ico" />
<title>My page</title>
<style>{` p { color: red; } `}</style>
<script src="script.js" />
```

`<img>`의 `alt`는 대체 텍스트다. 장식용 이미지는 빈 문자열을 준다. `loading="lazy"`나 `fetchPriority="low"`는 서버 렌더 때 React가 이미지를 자동으로 preload하지 않게 한다.

`<link rel="stylesheet">`는 다른 link와 다르게 다룬다. 스타일시트가 로드될 때까지 React가 기다릴 수 있다. `<script>`와 `<style>`는 같은 리소스를 중복해서 넣지 않도록 처리할 수 있다. `<title>`과 `<meta>`는 문서 제목과 메타데이터를 컴포넌트 트리 어디서든 적을 수 있게 한다.

## 커스텀 HTML 요소와 SVG

대시가 있는 태그, 예를 들어 `<my-element>`는 커스텀 HTML 요소로 본다. `is` 속성이 있는 내장 요소도 커스텀 요소로 다룬다. 기본으로는 JSX 값이 속성(문자열)으로 전달된다. 생성 시점에 클래스에 그 속성 이름이 있으면 React는 임의 JavaScript 값을 프로퍼티로 넘긴다. 커스텀 요소의 `CustomEvent`는 `on` 접두어로 듣는다. 이벤트 이름은 대소문자를 지키고 대시를 유지한다.

React는 내장 SVG 컴포넌트도 모두 지원한다. 이름공간 속성은 콜론 없이 쓴다. `xlink:href`는 `xlinkHref`, `xml:lang`은 `xmlLang`이다.

## 이 노트에서 펼치지 않은 공식 페이지

- Common components 페이지의 이벤트 전체 목록과 각 이벤트 세부
- form, input, select, textarea, img, link, meta, script, style, title의 Usage와 Troubleshooting 샌드박스 전체
- 개별 HTML·SVG 태그의 MDN 레퍼런스 본문. 공식 React 문서는 이 태그들을 MDN으로 연결한다
