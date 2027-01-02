# Input

확인일: 2027-01-02

공식 출처:

- https://ant.design/components/input/
- https://ant.design/components/overview/

[Input](https://ant.design/components/input/)은 마우스나 키보드로 내용을 넣는, 가장 기본적인 폼 필드다. Overview의 Data Entry 묶음에 있다.

## 언제 쓰는가

- 폼 필드에 사용자 입력이 필요할 때
- 검색 입력이 필요할 때

## 공식 예

### 기본

```tsx
import React from 'react';
import { Input } from 'antd';

const App: React.FC = () => <Input placeholder="Basic usage" />;

export default App;
```

### 세 가지 크기

문서의 Three sizes 예는 `large`(40px), `medium`(32px), `small`(24px)을 보여 준다.

```tsx
import React from 'react';
import { UserOutlined } from '@ant-design/icons';
import { Flex, Input } from 'antd';

const App: React.FC = () => (
  <Flex vertical gap="medium">
    <Input size="large" placeholder="large size" prefix={<UserOutlined />} />
    <Input placeholder="default size" prefix={<UserOutlined />} />
    <Input size="small" placeholder="small size" prefix={<UserOutlined />} />
  </Flex>
);

export default App;
```

### variant

variant는 `outlined`, `filled`, `borderless`, `underlined` 네 가지다.

```tsx
import React from 'react';
import { Flex, Input } from 'antd';

const App: React.FC = () => (
  <Flex vertical gap={12}>
    <Input placeholder="Outlined" />
    <Input placeholder="Filled" variant="filled" />
    <Input placeholder="Borderless" variant="borderless" />
    <Input placeholder="Underlined" variant="underlined" />
    <Input.Search placeholder="Filled" variant="filled" />
  </Flex>
);

export default App;
```

### 검색

`Input.Search`는 입력과 검색 버튼을 묶는다. 검색 아이콘을 누르거나, 지우기 아이콘을 누르거나, Enter를 누르면 `onSearch`가 호출된다.

```tsx
import React from 'react';
import { Input, Space } from 'antd';
import type { GetProps } from 'antd';

type SearchProps = GetProps<typeof Input.Search>;

const { Search } = Input;

const onSearch: SearchProps['onSearch'] = (value, _e, info) => console.log(info?.source, value);

const App: React.FC = () => (
  <Space vertical>
    <Search placeholder="input search text" onSearch={onSearch} style={{ width: 200 }} />
    <Search placeholder="input search text" allowClear onSearch={onSearch} style={{ width: 200 }} />
    <Search placeholder="input search text" onSearch={onSearch} enterButton />
  </Space>
);

export default App;
```

위 코드는 공식 Search box 예의 앞부분이다. `enterButton`이 `true`이면 primary 색 버튼을 쓰고, 문자열이면 그 글자를 버튼에 넣는다.

여러 줄 입력은 `Input.TextArea`, 비밀번호는 `Input.Password`, 한 글자씩 넣는 코드는 `Input.OTP`다. OTP는 `5.16.0`에서 추가되었다. 기본 `length`는 6이다.

앞뒤 라벨을 붙이던 `addonBefore`, `addonAfter`는 API에서 Space.Compact를 쓰라고 안내한다.

## Input의 주요 props

나머지 props는 원래 [input](https://react.dev/reference/react-dom/components/input)과 같다. `Form.Item` 안에서 `Form.Item`에 `id`가 있으면 Input의 `value`, `defaultValue`, `id`가 자동으로 정해진다.

| 속성 | 설명 | 기본값 |
| --- | --- | --- |
| `value` | 입력 값 | - |
| `defaultValue` | 처음 입력 내용 | - |
| `placeholder` | 원본 input과 같음 | - |
| `onChange` | 사용자가 입력할 때 | - |
| `onPressEnter` | Enter를 누를 때 | - |
| `size` | `large` \| `medium` \| `small`. 폼 안에서는 `medium` | - |
| `variant` | `outlined` \| `borderless` \| `filled` \| `underlined` | `outlined` |
| `disabled` | 비활성 | `false` |
| `allowClear` | 지우기 버튼 | `false` |
| `onClear` | 지우기 버튼을 누를 때. 5.20.0 | - |
| `prefix` | 앞 아이콘 | - |
| `suffix` | 뒤 아이콘 | - |
| `maxLength` | 최대 글자 수 | - |
| `showCount` | 글자 수 표시 | `false` |
| `status` | 검증 상태. `'error'` \| `'warning'` | - |
| `type` | input type. `textarea`는 `Input.TextArea`를 씀 | `text` |
| `id` | input의 ID | - |

`count`는 글자 수 설정이다. 네이티브 `maxLength`와 달리, `count.max`를 넘기면 경고로 표시하고 잘라 내지 않을 수 있다. 자르려면 `exceedFormatter`를 설정한다.

## 함께 쓰는 하위 컴포넌트

| 컴포넌트 | 주요 props |
| --- | --- |
| `Input.TextArea` | Input과 같고 `autoSize`가 더 있다. `true` 또는 `{ minRows, maxRows }` |
| `Input.Search` | Input의 props를 모두 지원. `enterButton`, `loading`, `onSearch`, `searchIcon` |
| `Input.Password` | `visibilityToggle` 기본 `true`. `iconRender`로 보이기 전환 버튼을 바꿈 |
| `Input.OTP` | `length` 기본 6, `mask`, `separator`, `formatter`, `status`, `size` |

## 나머지 공식 예

공식 Input 페이지의 나머지 예는 Compact Style, Search box with loading, TextArea, Autosizing the height to fit the content, OTP, Format Tooltip Input, prefix and suffix, Password box, With clear icon, character counting, Status, Focus, Custom semantic dom styling이다.

Compact Style은 `Space.Compact`로 Input과 Select, Button을 붙인다. OTP 공식 예는 `Input.OTP`에 `formatter`로 숫자만 남긴다. 글자 수 예는 `showCount`와 `maxLength`, 또는 `count`를 쓴다.

## Semantic DOM

- Input: `root`, `input`, `prefix`, `suffix`, `clear`, `count`
- TextArea: `root`, `textarea`, `clear`, `count`
- Search: Input과 같고 `button.root`, `button.icon`, `button.content`가 더 있다
- Password: Input과 같다
- OTP: `root`, `input`, `separator`

## Design Token

| 토큰 | 쓰임 | 기본값 |
| --- | --- | --- |
| `inputFontSize` / `LG` / `SM` | 글자 크기 | 14 / 16 / 14 |
| `paddingInline` / `LG` / `SM` | 가로 여백 | 11 / 11 / 7 |
| `paddingBlock` / `LG` / `SM` | 세로 여백 | 4 / 7 / 0 |
| `activeBorderColor` | 활성 테두리 | `#1677ff` |
| `hoverBorderColor` | hover 테두리 | `#4096ff` |
| `activeBg` / `hoverBg` | 활성·hover 배경 | `#ffffff` |
| `activeShadow` | 활성 그림자 | `0 0 0 2px rgba(5,145,255,0.1)` |
| `errorActiveShadow` | 오류 활성 그림자 | `0 0 0 2px rgba(255,38,5,0.06)` |
| `warningActiveShadow` | 경고 활성 그림자 | `0 0 0 2px rgba(255,215,5,0.1)` |
| `addonBg` | addon 배경 | `rgba(0,0,0,0.02)` |

## FAQ

`prefix`, `suffix`, `showCount`를 동적으로 넣고 빼면 DOM이 다시 만들어져 포커스가 빠진다. 빈 `<span />`으로 구조를 유지한다. 제어 모드의 TextArea는 저장 값과 화면이 같아야 하므로 `maxLength`를 넘는 값이 보일 수 있다.

## 이 노트가 펼치지 않은 범위

나머지 공식 예의 전체 소스, AllowClearConfig와 CountConfig의 모든 필드, Global Token 표는 공식 Input 페이지에서 확인한다.
