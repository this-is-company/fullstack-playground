# Navigation 컴포넌트

확인일: 2027-01-02

공식 출처:

- https://ant.design/components/anchor/
- https://ant.design/components/breadcrumb/
- https://ant.design/components/dropdown/
- https://ant.design/components/pagination/
- https://ant.design/components/steps/
- https://ant.design/components/tabs/
- https://ant.design/components/overview/

Overview의 Navigation 묶음에서 Menu는 [09-menu.md](09-menu.md)에 있다. 이 노트는 Anchor, Breadcrumb, Dropdown, Pagination, Steps, Tabs를 다룬다.

## Anchor

[Anchor](https://ant.design/components/anchor/)는 한 페이지 안의 위치로 뛰는 링크다.

공식 예는 Basic, Horizontal Anchor, Static Anchor, Customize the onClick event, Customize the anchor highlight, Set Anchor scroll offset, Listening for anchor link change, Replace href in history, Custom semantic dom styling이다.

```tsx
<Anchor
  items={[
    { key: 'part-1', href: '#part-1', title: 'Part 1' },
    { key: 'part-2', href: '#part-2', title: 'Part 2' },
    { key: 'part-3', href: '#part-3', title: 'Part 3' },
  ]}
/>
```

위 조각은 공식 Basic 예의 `items`다. 주요 props는 `items`, `affix`, `offsetTop`, `targetOffset`, `bounds`, `getContainer`, `getCurrentAnchor`, `onChange`, `onClick`이다. 예전 children은 `items`로 바뀌었다.

Semantic DOM은 `root`, `item`, `itemTitle`, `indicator`다. Component Token은 `linkPaddingBlock`, `linkPaddingInlineStart`다.

FAQ는 5.25.0 이후 앵커 이동 뒤 목적지 요소의 `:target`이 기대대로 동작하지 않을 수 있다고 적는다.

## Breadcrumb

[Breadcrumb](https://ant.design/components/breadcrumb/)은 계층 안의 현재 위치를 보여 주고, 위 단계로 돌아가게 한다. 계층이 두 단계보다 깊을 때 쓴다.

공식 예는 Basic Usage, With an Icon, With Params, Configuring the Separator, Bread crumbs with drop down menu, Configuring the Separator Independently, Custom semantic dom styling이다.

```tsx
import React from 'react';
import { Breadcrumb } from 'antd';

const App: React.FC = () => (
  <Breadcrumb
    items={[
      { title: 'Home' },
      { title: <a href="">Application Center</a> },
      { title: <a href="">Application List</a> },
      { title: 'An Application' },
    ]}
  />
);

export default App;
```

주요 props는 `items`, `separator`, `itemRender`, `params`, `dropdownIcon`이다. 예전 `routes`, `Breadcrumb.Item`은 `items`로 바뀌었다.

Semantic DOM은 `root`, `item`, `separator`다. Component Token은 `itemColor`, `lastItemColor`, `linkColor`, `linkHoverColor`, `separatorColor`, `separatorMargin`, `iconFontSize`다.

## Dropdown

[Dropdown](https://ant.design/components/dropdown/)은 드롭다운 목록이다. 고를 항목이 몇 개보다 많을 때 트리거를 감싼다. 올리거나 누르면 목록이 나온다.

공식 예는 Basic, Extra node, Placement, Arrow, Other elements, Arrow pointing at the center, Trigger mode, Click event, Button with dropdown menu, Custom dropdown, Cascading menu, The way of hiding menu 등이다.

주요 props는 `menu`, `trigger`, `placement`, `arrow`, `disabled`, `open`, `onOpenChange`, `popupRender`, `getPopupContainer`다. `Dropdown.Button`은 `Space.Compact`와 `Dropdown`, `Button`으로 바뀌었다.

Semantic DOM은 `root`, `menu`, `item`, `itemTitle`, `itemContent`, `itemIcon`이다. Component Token은 `paddingBlock`, `zIndexPopup`이다.

FAQ는 드롭다운이 화면 가로를 넘칠 때 찌그러지지 않게 하는 방법을 적는다.

## Pagination

[Pagination](https://ant.design/components/pagination/)은 긴 목록을 여러 쪽으로 나누고, 한 번에 한 쪽만 불러온다. 모든 항목을 불러오거나 그리는 데 오래 걸릴 때 쓴다.

공식 예는 Basic, Align, More, Changer, Jumper, Size, Simple mode, Controlled, Total number, Show All, Prev and next, Custom component 등이다.

```tsx
import React from 'react';
import { Pagination } from 'antd';

const App: React.FC = () => <Pagination defaultCurrent={1} total={50} />;

export default App;
```

주요 props는 `current`, `defaultCurrent`, `pageSize`, `defaultPageSize`, `total`, `onChange`, `showSizeChanger`, `showQuickJumper`, `hideOnSinglePage`, `simple`, `disabled`, `itemRender`, `align`이다.

Semantic DOM은 `root`, `item`이다. Component Token은 `itemSize`, `itemActiveColor`, `itemBg` 등이다.

## Steps

[Steps](https://ant.design/components/steps/)는 일의 단계를 안내하는 탐색이다. 할 일이 복잡하거나 하위 작업에 순서가 있을 때 여러 단계로 나눈다.

공식 예는 Basic, Error status, Vertical, Clickable, Panel Steps, With icon, Title Placement and Progress, Max Count, Dot Style, Navigation Steps, Inline Steps, Inline Style Combination 등이다.

주요 props는 `items`, `current`, `status`, `orientation`, `size`, `percent`, `maxCount`, `responsive`, `onChange`다. `items`의 `content`가 예전 `description`을 대신한다. 예전 `direction`은 `orientation`, `labelPlacement`는 `titlePlacement`다.

Semantic DOM은 `root`, `item`, `itemWrapper`, `itemIcon`, `itemHeader`, `itemTitle`, `itemSubtitle`, `itemSection`, `itemContent`, `itemRail`이다. Component Token은 `iconSize` 32, `dotSize` 8, `customIconSize` 32 등이다.

## Tabs

[Tabs](https://ant.design/components/tabs/)는 여러 보기를 쉽게 오가게 한다. 문서가 적는 종류는 기본 탭, 카드 탭, 편집 가능한 카드 탭이다.

공식 예는 Basic, Disabled, Centered, Icon, Indicator, Slide, Extra content, Size, Placement, Custom Popup Search, Card type tab, Add & close tab 등이다.

```tsx
import React from 'react';
import { Tabs } from 'antd';

const App: React.FC = () => (
  <Tabs
    defaultActiveKey="1"
    items={[
      { key: '1', label: 'Tab 1', children: 'Content of Tab Pane 1' },
      { key: '2', label: 'Tab 2', children: 'Content of Tab Pane 2' },
    ]}
  />
);

export default App;
```

주요 props는 `items`, `activeKey`, `defaultActiveKey`, `onChange`, `type`, `tabPlacement`, `centered`, `size`, `destroyOnHidden`, `tabBarExtraContent`다. 예전 `Tabs.TabPane`은 `items`, `tabPosition`은 `tabPlacement`로 바뀌었다.

Semantic DOM은 `root`, `header`, `item`, `indicator`, `body`, `content`, `remove`, `popup.root`다. Component Token은 `cardBg`, `cardHeight`, `horizontalItemGutter` 등이다.

## 이 노트가 펼치지 않은 범위

각 페이지 공식 예의 전체 소스, Pagination과 Steps와 Tabs의 나머지 props, Global Token 표는 공식 페이지에서 확인한다.
