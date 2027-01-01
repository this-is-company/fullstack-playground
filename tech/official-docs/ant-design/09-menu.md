# Menu

확인일: 2027-01-01

공식 출처:

- https://ant.design/components/menu/
- https://ant.design/components/overview/
- https://ant.design/components/layout/

[Menu](https://ant.design/components/menu/)는 탐색용 메뉴다. Overview의 Navigation 묶음에 있다.

## 언제 쓰는가

탐색은 사용자가 사이트 안을 빠르고 효율적으로 옮기게 한다. Ant Design은 위쪽 탐색과 옆쪽 탐색을 제공한다. 위쪽 탐색은 사이트의 분류와 기능을 보여 주고, 옆쪽 탐색은 여러 단계의 구조를 보여 준다. 탐색이 있는 레이아웃은 [Layout](https://ant.design/components/layout/)을 본다.

## 개발할 때 알아 둘 점

- Menu는 `ul`로 그려지므로, 자식으로는 `li`와 script를 지원하는 요소만 둔다. 직접 만든 노드는 `Menu.Item`으로 감싼다.
- Menu는 노드 구조를 모아야 하므로, 자식은 `Menu.*`이거나 그것을 감싼 HOC여야 한다.

현재 공식 예는 `items` 배열로 메뉴를 만든다. 각 항목은 `key`와 `label`을 가진다. 하위 메뉴는 `children`을 둔다. 묶음은 `type: 'group'`, 구분선은 `type: 'divider'`다.

## 공식 예

### 위쪽 탐색

가로 상단 메뉴다. `mode="horizontal"`이고, 선택된 키는 `selectedKeys`로 제어한다.

```tsx
import React, { useState } from 'react';
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Menu } from 'antd';

type MenuItem = Required<MenuProps>['items'][number];

const items: MenuItem[] = [
  {
    label: 'Navigation One',
    key: 'mail',
    icon: <MailOutlined />,
  },
  {
    label: 'Navigation Two',
    key: 'app',
    icon: <AppstoreOutlined />,
    disabled: true,
  },
  {
    label: 'Navigation Three - Submenu',
    key: 'SubMenu',
    icon: <SettingOutlined />,
    children: [
      {
        type: 'group',
        label: 'Item 1',
        children: [
          { label: 'Option 1', key: 'setting:1' },
          { label: 'Option 2', key: 'setting:2' },
        ],
      },
      {
        type: 'group',
        label: 'Item 2',
        children: [
          { label: 'Option 3', key: 'setting:3' },
          { label: 'Option 4', key: 'setting:4' },
        ],
      },
    ],
  },
  {
    key: 'alipay',
    label: (
      <a href="https://ant.design" target="_blank" rel="noopener noreferrer">
        Navigation Four - Link
      </a>
    ),
  },
];

const App: React.FC = () => {
  const [current, setCurrent] = useState('mail');

  const onClick: MenuProps['onClick'] = (e) => {
    console.log('click ', e);
    setCurrent(e.key);
  };

  return <Menu onClick={onClick} selectedKeys={[current]} mode="horizontal" items={items} />;
};

export default App;
```

### 인라인 메뉴

세로 메뉴에서 하위 메뉴를 그 자리에 펼친다. `mode="inline"`이다.

```tsx
<Menu
  onClick={onClick}
  style={{ width: 256 }}
  defaultSelectedKeys={['1']}
  defaultOpenKeys={['sub1']}
  mode="inline"
  items={items}
/>
```

공식 Inline menu 예의 `items`에는 `children`으로 하위 메뉴, `type: 'group'`인 묶음, `type: 'divider'`인 구분선이 들어 있다.

`mode`는 `vertical`, `horizontal`, `inline`이다. 옆 메뉴를 접으려면 inline에서 `inlineCollapsed`를 쓴다. 색 테마는 `theme`의 `light` 또는 `dark`다. Layout의 어두운 Header 예는 `theme="dark"`인 가로 Menu를 둔다.

## 주요 props

더 많은 옵션은 문서가 안내하는 `@rc-component/menu` API에 있다.

| 속성 | 설명 | 기본값 |
| --- | --- | --- |
| `items` | 메뉴 항목. `ItemType[]`. 4.20.0 | - |
| `mode` | `vertical` \| `horizontal` \| `inline` | `vertical` |
| `theme` | `light` \| `dark` | `light` |
| `selectedKeys` | 현재 선택된 항목 키 | - |
| `defaultSelectedKeys` | 처음 선택된 항목 키 | - |
| `openKeys` | 현재 열린 하위 메뉴 키 | - |
| `defaultOpenKeys` | 처음 열린 하위 메뉴 키 | - |
| `inlineCollapsed` | inline일 때 접힘 상태 | - |
| `inlineIndent` | inline에서 단계마다 들여쓰기(px) | `24` |
| `selectable` | 항목 선택 허용 | `true` |
| `multiple` | 여러 항목 선택 | `false` |
| `triggerSubMenuAction` | 하위 메뉴를 여는 동작. `hover` \| `click` | `hover` |
| `onClick` | 항목을 클릭할 때 | - |
| `onSelect` | 항목을 선택할 때 | - |
| `onOpenChange` | 하위 메뉴가 열리거나 닫힐 때 | - |
| `expandIcon` | 하위 메뉴 펼침 아이콘 | - |
| `tooltip` | inline이 접혔을 때 항목 툴팁. `false`이면 끔. 6.3.0 | - |

### ItemType

`ItemType`은 메뉴 항목, 하위 메뉴, 그룹, 구분선이다.

메뉴 항목의 주요 필드는 다음과 같다.

| 속성 | 설명 | 기본값 |
| --- | --- | --- |
| `key` | 고유 ID | - |
| `label` | 메뉴 글자 | - |
| `icon` | 아이콘 | - |
| `disabled` | 비활성 | `false` |
| `danger` | 위험 스타일 | `false` |
| `title` | 접힌 항목의 표시 제목 | - |
| `extra` | 항목의 추가 내용. 5.21.0 | - |

하위 메뉴는 `children`을 가진다. `theme`를 주면 그 하위 메뉴만의 색 테마가 되고, 기본은 Menu의 테마를 따른다.

그룹은 반드시 `type: 'group'`을 둔다.

```ts
const groupItem = {
  type: 'group', // 반드시 필요
  label: 'My Group',
  children: [],
};
```

## 이 노트가 펼치지 않은 범위

Collapsed inline menu, Menu tooltip, Open current submenu only, Vertical menu, Menu Themes, Sub-menu theme, Switch the menu type, Custom Submenu Render, Semantic DOM, Design Token 표, FAQ는 공식 Menu 페이지에서 확인한다.
