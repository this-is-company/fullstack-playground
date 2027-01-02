# FAQ와 v6 이전

확인일: 2027-01-02

공식 출처:

- https://ant.design/docs/react/faq/
- https://ant.design/docs/react/migration-v6/

소개 문서의 Links는 FAQ를 안내한다. 이 노트는 공통 FAQ와 v5에서 v6로 옮기는 문서를 다룬다. 컴포넌트별 FAQ는 해당 컴포넌트 노트에 있다.

## FAQ에서 자주 보는 항목

[FAQ](https://ant.design/docs/react/faq/)는 커뮤니티에 묻기 전에 보는 질문이다.

- 제어 컴포넌트에서 `undefined`는 비제어, `null`은 빈 값의 제어다. React의 input은 둘 다 비제어로 본다. Select류 `options`의 `value`에는 `undefined`/`null`을 쓰지 말고 `string | number`를 쓴다.
- 빈 내용에도 DOM이 남는 이유는 `isReactRenderable`이 `null`, `undefined`, `false`, `''`만 빈 내용으로 보기 때문이다. `0`과 `true`는 내용으로 본다.
- 문서에 없는 내부 API는 권하지 않는다.
- 팝업이 다른 팝업 안에서 스크롤과 함께 움직이면 `getPopupContainer`로 스크롤 영역 안에 그린다. 전역은 `ConfigProvider`다. 부모는 `position: relative` 또는 `absolute`여야 한다.
- 기본 테마는 Customize Theme을 본다. 컴포넌트 기본 스타일을 덮는 것은 권하지 않는다.
- 마이너·패치에서는 공식 데모와 FAQ 안내를 따르면 깨지지 않게 한다고 한다. 버그를 기능처럼 쓰는 것은 피한다.
- 다른 날짜 라이브러리는 Use custom date library를 본다.
- `defaultValue`는 첫 렌더에만 쓰인다. props를 가변으로 바꾸면 얕은 비교 때문에 다시 그리지 않을 수 있다.
- `value`를 준 뒤 사용자가 값을 못 바꾸면 `onChange`로 `value`를 갱신한다.
- 한 줄에 둔 컴포넌트가 세로로 안 맞으면 Space를 쓴다.
- `antd`는 전역 스타일 일부를 덮는다.
- `message`와 `notification`이 소문자인 이유는 컴포넌트가 아니라 함수이기 때문이다.
- 모바일은 Ant Design Mobile을 본다.
- 내보내지 않은 타입은 `GetProps`, `GetProp`, `GetRef`로 가져온다. [18-other.md](18-other.md)의 Util을 본다.
- 날짜 locale이 안 먹으면 dayjs locale import와 dayjs 중복 설치를 확인한다.
- CSP에서는 ConfigProvider의 `nonce`를 쓴다.
- `DatePicker`의 `mode="year"`는 YearPicker가 아니다. `mode`는 보이는 패널만 바꾼다.
- `prefixCls`를 바꾼 뒤 정적 `message`/`notification`/`Modal.confirm` 스타일이 빠지면 hooks나 `App.useApp`을 쓴다.
- ref로는 공식 문서의 API만 쓴다. 내부 props나 state에 기대지 않는다.
- `:where`와 Tailwind, Shadow DOM은 CSS Compatible을 본다.
- 움직임을 끄려면 Seed Token `motion: false`를 준다.
- SSR은 Server Side Rendering을 본다.
- `colorPrimary`와 `colorInfo`는 서로 독립인 Seed이고, `colorLink`는 기본으로 `colorInfo`를 따르는 Alias다.
- 표기는 디자인 언어 **Ant Design**, React 라이브러리 `antd`, 사이트 `ant.design`이다.
- Form `setFieldsValue`에서 `null` 타입 오류가 나면 `strictNullChecks`를 확인한다.
- Next.js App Router에서 `Select.Option` 같은 점 접근이 서버에서 실패하면 래퍼나 `use client`를 쓴다. [19-frameworks.md](19-frameworks.md)를 본다.

## Migration From v5 to v6

[From v5 to v6](https://ant.design/docs/react/migration-v6/)는 5.x에서 6.x로 올리는 안내다. 이번 메이저는 기술 업그레이드이고, 대부분의 컴포넌트 API는 호환된다고 적는다.

올리기 전에 할 일은 다음과 같다.

1. 먼저 최신 v5로 올리고 콘솔의 폐기 경고를 고친다.
2. React 18 이상이어야 한다. v6는 React 17 이하를 지원하지 않는다.
3. v6는 모던 브라우저만 지원하고 CSS 변수를 기본으로 쓰며 IE를 지원하지 않는다.

```bash
npm install --save antd@6
```

`antd@6`은 `@ant-design/icons` 6 이상을 요구한다. `@ant-design/icons@6`은 `antd@5`와 맞지 않으므로 함께 올린다. React 19용 `@ant-design/v5-patch-for-react-19`는 더 이상 필요 없다.

v6는 여러 컴포넌트의 DOM을 바꿨다. 표준 스타일만 쓰는 프로젝트는 영향이 적고, 내부 노드를 겨냥한 커스텀 CSS는 다시 확인해야 한다.

폐기된 API는 지금은 동작하지만 콘솔 경고가 나고 7.0에서 제거된다. 노트에 이미 적은 대표 대응은 다음과 같다.

- `Alert.message` → `title`, 닫기는 `closable`
- `Button.Group`, `Input.Group` → `Space.Compact`
- `Dropdown.Button` → `Space.Compact` + `Dropdown` + `Button`
- `bordered` → `variant`
- 팝업 class/style → `classNames`/`styles`
- `destroyOnClose` → `destroyOnHidden`
- Drawer `width`/`height` → `size`
- `maskClosable` → `mask.closable`
- Steps `description` → `content`, `direction` → `orientation`
- Tabs `TabPane` → `items`, `tabPosition` → `tabPlacement`
- 크기 열거: `default`/`middle` → `medium` (Descriptions의 예전 `default`는 `large`)

Modal, Drawer 같은 오버레이는 `mask` 옵션과 blur를 지원한다. v6.3.0부터 blur는 기본으로 꺼져 있다. 켜려면 ConfigProvider의 `modal.mask.blur`, `drawer.mask.blur`를 `true`로 둔다.

v6는 Tag의 기본 끝 여백을 없앴다. 예전 간격이 필요하면 `ConfigProvider`의 `tag.styles`로 `marginInlineEnd`를 준다.

v5의 Form.List는 등록되지 않은 자식 값까지 `onFinish`에 넣었다. v6는 등록된 필드만 넣으므로 `getFieldsValue({ strict: true })`가 필요 없다.

패키지 alias로 v6를 옆에 설치하는 atomic migration은 권장 경로가 아니라고 문서가 적는다.

업그레이드 점검은 React 버전, icons 버전, 브라우저, 커스텀 스타일, 오버레이 mask, 빌드, 콘솔 경고다. 올리기 전에 Ant Design CLI로 폐기 API를 점검할 수 있다고 문서가 적는다. CLI 본문은 이 노트의 펼치지 않은 범위다.

## 이 노트가 펼치지 않은 범위

FAQ의 기부 안내와 중국 미러 URL 표, Migration 문서의 컴포넌트별 폐기 목록 전체, Ant Design CLI 사용법은 공식 페이지에서 확인한다.
