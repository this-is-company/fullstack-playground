# Other 컴포넌트

확인일: 2027-01-02

공식 출처:

- https://ant.design/components/affix/
- https://ant.design/components/app/
- https://ant.design/components/border-beam/
- https://ant.design/components/config-provider/
- https://ant.design/components/_util/
- https://ant.design/components/overview/

Overview의 Other 묶음에서 ConfigProvider는 [02-theme-and-config-provider.md](02-theme-and-config-provider.md)에 있다. 이 노트는 Affix, App, BorderBeam, Util을 다룬다.

## Affix

[Affix](https://ant.design/components/affix/)는 요소를 화면에 붙인다. 긴 페이지에서 메뉴나 동작을 뷰포트에 붙일 때 쓴다. 뷰포트가 작을 때 다른 내용을 가리면 안 된다고 문서가 적는다.

공식 예는 Basic, Callback, Container to scroll.다.

주요 props는 `offsetTop`, `offsetBottom`, `target`, `onChange`다. 5.10.0 이후 함수 컴포넌트로 다시 쓰여, 예전처럼 ref로 내부 인스턴스 메서드를 부르는 방식은 동작하지 않는다.

Affix 페이지에는 Semantic DOM과 Component Token 표가 없다.

FAQ는 `target` 컨테이너를 묶었을 때 요소가 컨테이너 밖으로 나가는 경우, 가로 스크롤 컨테이너에서 `left`가 틀리는 경우를 다룬다. Affix는 세로 스크롤에 맞추고, 가로에서는 `position: sticky`를 권한다.

## App

[App](https://ant.design/components/app/)는 전역 쓰임을 위한 애플리케이션 감싸다. `.ant-app`을 기준으로 리셋 스타일을 주고, `useApp`으로 `message`/`notification`/`Modal`을 `contextHolder` 없이 쓰게 한다.

공식 예는 Basic, Hooks config다.

```tsx
const Page: React.FC = () => {
  const { message, modal, notification } = App.useApp();

  const showMessage = () => {
    message.success('Success!');
  };
};
```

주요 props는 `component`, `message`, `notification`이다. `component={false}`이면 DOM 노드를 만들지 않는다. ConfigProvider 안에 두는 순서가 문서에 있다. 꼭 필요하지 않으면 겹쳐 쓰지 말라고 한다.

App 페이지에는 Semantic DOM과 Component Token 표가 없다.

FAQ는 v6가 기본으로 CSS 변수를 쓰므로, `component={false}`이면 App 루트 클래스와 기본 스타일이 붙지 않는다고 적는다. `className`, `rootClassName`, `style`도 이 모드에서는 적용되지 않는다.

## BorderBeam

[BorderBeam](https://ant.design/components/border-beam/)는 컨테이너 테두리를 따라 움직이는 빛을 그리는 장식이다. 6.4.0부터 있다.

문서가 적는 쓰임은 다음과 같다.

- 업무 상태 의미 없이 컨테이너를 더 강조할 때
- 로그인 패널, 추천 카드, AI 모듈, 주요 CTA
- 장식이므로 포커스 링, 검증 테두리, 상태 피드백을 대신하지 않는다

공식 예는 Basic, Show on hover, Multiple beams, Custom container, Gradients, Duration, Size, Line width다.

주요 props는 `children`, `color`, `count`, `duration`(기본 6초), `items`, `lineWidth`(기본 `1px`), `outset`, `size`(기본 100)다. `items`가 있으면 개수는 배열 길이를 따르고 `count`보다 우선한다.

BorderBeam 페이지에는 Semantic DOM과 Component Token 표가 없다.

FAQ는 `prefers-reduced-motion: reduce`이면 빛을 숨긴다는 점, `color`의 `percent`가 0~100이라는 점, `size` 제한, BorderBeam이 동작하지 않을 때, 컨테이너 모서리와 맞추는 방법을 다룬다.

## Util

[Util](https://ant.design/components/_util/)는 개발을 돕는 공통 유틸 메서드다. 5.13.0부터 있다. Overview의 Other 묶음에 있다.

### GetRef

컴포넌트의 `ref` 정의를 가져온다. 직접 내보내지 않은 컴포넌트나 하위 컴포넌트에 쓴다.

```tsx
import { Select } from 'antd';
import type { GetRef } from 'antd';

type SelectRefType = GetRef<typeof Select>;
```

### GetProps

컴포넌트의 `props` 정의를 가져온다. `React.Context`의 값 타입도 가져올 수 있다. `React.ComponentProps`와 달리 내장 요소 이름은 지원하지 않는다.

```tsx
import { Checkbox } from 'antd';
import type { GetProps } from 'antd';

type CheckboxGroupType = GetProps<typeof Checkbox.Group>;
```

### GetProp

한 속성의 타입을 가져온다. 세 번째 인자로 `'Return'`을 주면 함수 속성의 반환 타입을 가져온다.

Util 페이지에는 Semantic DOM, Design Token, FAQ 절이 없다.

## 이 노트가 펼치지 않은 범위

Affix FAQ의 CodeSandbox 전체, App의 redux 전역 예 전체, BorderBeam FAQ의 `size` 숫자 제한, Util의 나머지 타입 예는 공식 페이지에서 확인한다.
