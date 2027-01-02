# Button

확인일: 2027-01-02

공식 출처:

- https://ant.design/components/button/
- https://ant.design/components/overview/

[Button](https://ant.design/components/button/)은 동작 하나를 일으키는 버튼이다. Overview의 General 묶음에 있다. 클릭하면 그에 맞는 업무 로직이 실행된다.

## 언제 쓰는가

문서는 버튼 종류를 다섯 가지로 나눈다.

- Primary: 한 구역의 주 동작. 한 구역에 많아야 하나다.
- Default: 우선순위가 없는 여러 동작.
- Dashed: 동작을 더할 때 흔히 쓴다.
- Text: 가장 보조적인 동작.
- Link: 외부 링크.

추가로 네 속성이 있다.

- `danger`: 삭제나 권한처럼 위험한 동작
- `ghost`: 배경이 복잡한 화면, 보통 홈
- `disabled`: 쓸 수 없는 동작
- `loading`: 로딩 표시와 중복 제출 방지

여러 버튼이 필요하면 primary 버튼 하나와 secondary 버튼 여러 개를 권한다. 동작이 셋보다 많으면 일부를 Dropdown으로 묶을 수 있다.

## 공식 예

### 다섯 가지 type

`type`은 미리 정한 버튼 스타일을 쓰는 문법 설탕이다.

```tsx
import React from 'react';
import { Button, Flex } from 'antd';

const App: React.FC = () => (
  <Flex gap="small" wrap>
    <Button type="primary">Primary Button</Button>
    <Button>Default Button</Button>
    <Button type="dashed">Dashed Button</Button>
    <Button type="text">Text Button</Button>
    <Button type="link">Link Button</Button>
  </Flex>
);

export default App;
```

### 아이콘

`icon`으로 아이콘을 넣는다.

```tsx
import React from 'react';
import { SearchOutlined } from '@ant-design/icons';
import { Button, Flex, Tooltip } from 'antd';

const App: React.FC = () => (
  <Flex gap="small" vertical>
    <Flex wrap gap="small">
      <Tooltip title="search">
        <Button type="primary" shape="circle" icon={<SearchOutlined />} />
      </Tooltip>
      <Button type="primary" shape="circle">
        A
      </Button>
      <Button type="primary" icon={<SearchOutlined />}>
        Search
      </Button>
      <Tooltip title="search">
        <Button shape="circle" icon={<SearchOutlined />} />
      </Tooltip>
      <Button icon={<SearchOutlined />}>Search</Button>
    </Flex>
    <Flex wrap gap="small">
      <Tooltip title="search">
        <Button shape="circle" icon={<SearchOutlined />} />
      </Tooltip>
      <Button icon={<SearchOutlined />}>Search</Button>
      <Tooltip title="search">
        <Button type="dashed" shape="circle" icon={<SearchOutlined />} />
      </Tooltip>
      <Button type="dashed" icon={<SearchOutlined />}>
        Search
      </Button>
      <Button icon={<SearchOutlined />} href="https://www.google.com" target="_blank" />
    </Flex>
  </Flex>
);

export default App;
```

### 여러 버튼

```tsx
import React from 'react';
import { EllipsisOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Button, Dropdown, Flex, Space } from 'antd';

const onMenuClick: MenuProps['onClick'] = (e) => {
  console.log('click', e);
};

const items = [
  {
    key: '1',
    label: '1st item',
  },
  {
    key: '2',
    label: '2nd item',
  },
  {
    key: '3',
    label: '3rd item',
  },
];

const App: React.FC = () => (
  <Flex align="flex-start" gap="small" vertical>
    <Button type="primary">primary</Button>
    <Button>secondary</Button>
    <Space.Compact>
      <Button>Actions</Button>
      <Dropdown menu={{ items, onClick: onMenuClick }} placement="bottomRight">
        <Button icon={<EllipsisOutlined />} />
      </Dropdown>
    </Space.Compact>
  </Flex>
);

export default App;
```

### 크기, 비활성, 로딩

크기는 `large`, `medium`, `small`이다. `size`를 생략하면 `medium`이다. `disabled`는 누를 수 없게 하고, `loading`은 로딩 표시를 넣는다. `loading`은 `{ delay: number, icon: ReactNode }` 객체도 받는다.

폼 안에서 제출 버튼으로 쓸 때는 `htmlType="submit"`을 쓴다. Form의 기본 예가 이 값을 쓴다.

## 주요 props

API 표는 권장 순서를 `type` -> `shape` -> `size` -> `loading` -> `disabled`로 적는다. 공통 props는 [Common Props](https://ant.design/docs/react/common-props)를 본다. Button은 네이티브 button이 받는 props도 받는다.

| 속성 | 설명 | 기본값 |
| --- | --- | --- |
| `type` | 버튼 종류 문법 설탕. `color`와 `variant`가 있으면 그쪽을 따름. `primary` \| `dashed` \| `link` \| `text` \| `default` | `default` |
| `color` | 버튼 색. `default` \| `primary` \| `danger` \| PresetColors. `variant="solid"`일 때 기본은 `primary` | - |
| `variant` | 버튼 variant. `outlined` \| `dashed` \| `solid` \| `filled` \| `text` \| `link` | `outlined` |
| `shape` | 모양. `default` \| `circle` \| `round` | `default` |
| `size` | 크기. `large` \| `medium` \| `small` | `medium` |
| `icon` | 아이콘 | - |
| `iconPlacement` | 아이콘 위치. `start` \| `end` | `start` |
| `loading` | 로딩 상태. boolean 또는 `{ delay, icon }` | `false` |
| `disabled` | 비활성 | `false` |
| `danger` | 위험 상태 문법 설탕. `color`가 있으면 그쪽을 따름 | `false` |
| `ghost` | 배경을 투명하게 하고 글자와 테두리 색을 반전 | `false` |
| `block` | 부모 너비에 맞춤 | `false` |
| `href` | link 버튼의 이동 주소 | - |
| `target` | `href`가 있을 때 `a`의 target과 같음 | - |
| `htmlType` | 원래 html `type`. `submit` \| `reset` \| `button` | `button` |
| `onClick` | click 처리 | - |
| `autoInsertSpace` | 한자 두 글자 사이에 공백을 넣음. `false`이면 넣지 않음 | `true` |

PresetColors는 `'blue' | 'purple' | 'cyan' | 'green' | 'magenta' | 'pink' | 'red' | 'orange' | 'yellow' | 'volcano' | 'geekblue' | 'lime' | 'gold'`다.

`color`와 `variant`를 함께 주면 더 많은 조합을 만들 수 있다. 공식 Color & Variant 예는 `color="primary" variant="solid"`처럼 쓴다.

## type과 color·variant

FAQ는 `type`이 색과 variant의 문법 설탕이라고 적는다. 둘 다 있으면 color와 variant가 우선한다.

```jsx
<Button type="primary">click</Button>
```

위와 같은 결과는 다음과 같다.

```jsx
<Button color="primary" variant="solid">
  click
</Button>
```

클릭 wave 효과를 끄려면 ConfigProvider에 `wave={{ disabled: true }}`를 준다.

```jsx
<ConfigProvider wave={{ disabled: true }}>
  <Button>click</Button>
</ConfigProvider>
```

## 나머지 공식 예

공식 페이지의 나머지 예는 다음과 같다.

- Color & Variant: `color`와 `variant`를 함께 써서 solid, outlined, dashed, filled, text, link를 만든다.
- Icon Placement: `iconPlacement`로 아이콘을 앞이나 뒤에 둔다.
- Size, Disabled, Loading: 크기, 비활성, 로딩.
- Ghost Button: 배경이 복잡한 화면에서 `ghost`.
- Danger Buttons: 위험한 동작에 `danger`.
- Block Button: `block`으로 부모 너비에 맞춘다.
- Gradient Button: 그라데이션 배경.
- Custom Wave: ConfigProvider의 `wave`로 클릭 효과를 바꾼다.
- Custom disabled backgroundColor: `defaultBgDisabled`, `dashedBgDisabled` 토큰으로 비활성 배경을 바꾼다.
- Custom semantic dom styling: `classNames`와 `styles`로 Semantic DOM을 꾸민다.

## Semantic DOM

Button의 Semantic DOM은 `root`, `content`, `icon`이다. `root`는 테두리, 배경, 여백을 가진 버튼 자신이고, `content`는 글자, `icon`은 아이콘이다. `classNames`와 `styles`에 이 이름을 키로 준다.

## Design Token

Component Token의 이름과 확인 시점 기본값은 다음과 같다.

| 토큰 | 쓰임 | 기본값 |
| --- | --- | --- |
| `contentFontSize` / `LG` / `SM` | 글자 크기 | 14 / 16 / 14 |
| `paddingInline` / `LG` / `SM` | 가로 여백 | 15 / 15 / 7 |
| `iconGap` | 아이콘과 글자 간격 | 8 |
| `fontWeight` | 글자 굵기 | 400 |
| `primaryColor` | primary 글자색 | `#fff` |
| `dangerColor` | danger 글자색 | `#fff` |
| `defaultBg` | default 배경 | `#ffffff` |
| `defaultColor` | default 글자색 | `rgba(0,0,0,0.88)` |
| `defaultBorderColor` | default 테두리 | `#d9d9d9` |
| `defaultHoverColor` | default hover 글자 | `#4096ff` |
| `defaultBgDisabled` | default 비활성 배경 | `rgba(0,0,0,0.04)` |
| `dashedBgDisabled` | dashed 비활성 배경 | `rgba(0,0,0,0.04)` |
| `ghostBg` | ghost 배경 | `transparent` |
| `textHoverBg` | text 버튼 hover 배경 | `rgba(0,0,0,0.04)` |
| `onlyIconSize` | 아이콘만 있는 버튼의 아이콘 크기 | `inherit` |

hover, active 색 토큰과 Global Token 표의 타입 열은 공식 Button 페이지에서 확인한다. 자주 건드리는 Global Token은 `colorPrimary`, `borderRadius`, `controlHeight`, `colorBgContainer`다.

## FAQ

`type`은 `color`와 `variant`의 문법 설탕이다. 둘 다 있으면 color와 variant가 우선한다. 클릭 wave를 끄려면 ConfigProvider에 `wave={{ disabled: true }}`를 준다. 위 FAQ 절에 같은 공식 예가 있다.

## 이 노트가 펼치지 않은 범위

나머지 공식 예의 전체 소스, Component Token의 hover·active 행 전체, Global Token 표 전체는 공식 Button 페이지에서 확인한다. Design Guide 링크는 공식 페이지에 있다.
