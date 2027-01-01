# Button

확인일: 2027-01-01

공식 출처:

- https://ant.design/components/button/

[Button](https://ant.design/components/button/)은 동작 하나를 일으키는 버튼이다. 가져오기는 다음과 같다.

```jsx
import { Button } from 'antd';
```

문서는 버튼 종류를 다섯 가지로 나눈다.

- Primary: 한 구역의 주 동작. 한 구역에 많아야 하나다.
- Default: 우선순위가 없는 여러 동작.
- Dashed: 동작을 더할 때 흔히 쓴다.
- Text: 가장 보조적인 동작.
- Link: 외부 링크.

추가로 `danger`(삭제나 권한처럼 위험한 동작), `ghost`(배경이 복잡한 화면), `disabled`(쓸 수 없는 동작), `loading`(로딩 표시와 중복 제출 방지)이 있다.

```jsx
<Button type="primary">Primary</Button>
<Button>Default</Button>
<Button type="dashed">Dashed</Button>
<Button type="text">Text</Button>
<Button type="link">Link</Button>
```

`type`의 기본값은 `default`다. 크기는 `large`, `medium`, `small`이며, `size`를 생략하면 `medium`이다. 여러 버튼이 필요하면 primary 하나와 secondary 여러 개를 권하고, 동작이 셋보다 많으면 일부를 Dropdown으로 묶으라고 한다.

API 표는 권장 순서를 `type`, `shape`, `size`, `loading`, `disabled`로 적는다. `type`은 색과 variant의 문법 설탕이며, `color`와 `variant`가 함께 있으면 그쪽이 우선한다. 문서 FAQ의 동등한 예는 다음과 같다.

```jsx
<Button type="primary">click</Button>
```

```jsx
<Button color="primary" variant="solid">
```

Button의 디자인 토큰 표 전체와 Semantic DOM 설명은 공식 페이지에서 확인한다.
