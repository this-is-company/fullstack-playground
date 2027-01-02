# Data Display 컴포넌트

확인일: 2027-01-02

공식 출처:

- https://ant.design/components/avatar/
- https://ant.design/components/badge/
- https://ant.design/components/calendar/
- https://ant.design/components/card/
- https://ant.design/components/carousel/
- https://ant.design/components/collapse/
- https://ant.design/components/descriptions/
- https://ant.design/components/empty/
- https://ant.design/components/image/
- https://ant.design/components/list/
- https://ant.design/components/listy/
- https://ant.design/components/popover/
- https://ant.design/components/qr-code/
- https://ant.design/components/segmented/
- https://ant.design/components/statistic/
- https://ant.design/components/tag/
- https://ant.design/components/timeline/
- https://ant.design/components/tooltip/
- https://ant.design/components/tour/
- https://ant.design/components/tree/
- https://ant.design/components/overview/

Overview의 Data Display 묶음에서 Table은 [06-table.md](06-table.md)에 있다. 이 노트는 나머지 표시 컴포넌트를 다룬다. List는 폐기 예정이고 Listy를 쓰라고 페이지가 적는다.

## Avatar

[Avatar](https://ant.design/components/avatar/)는 사용자나 사물을 그림, 아이콘, 글자로 나타낸다. 크기 세 가지와 모양 두 가지가 있다.

공식 예는 Basic, Type, Autoset Font Size, With Badge, Avatar.Group, maxCount includes overflow, Responsive Size다.

주요 props는 `src`, `icon`, `shape` (`circle` \| `square`), `size`, `alt`, `gap`이다. 여러 아바타는 `Avatar.Group`이다. 예전 `size="default"`는 `medium`이다.

Avatar 페이지에는 Semantic DOM 절이 없다. Component Token은 `containerSize` 32, `containerSizeLG` 40, `containerSizeSM` 24, `textFontSize` 14 등이다.

## Badge

[Badge](https://ant.design/components/badge/)는 작은 숫자나 상태 표시다. 알림이나 아바타 옆에 읽지 않은 메시지 수를 보여 줄 때 쓴다.

공식 예는 Basic, Standalone, Overflow Count, Red badge, Dynamic, Clickable, Offset, Size, Status, Colorful Badge, Ribbon, Custom semantic dom styling이다.

주요 props는 `count`, `overflowCount`, `dot`, `showZero`, `status`, `color`, `offset`, `size`다. `Badge.Ribbon`은 모서리 리본이다.

Semantic DOM은 `root`, `indicator`다. Ribbon은 `root`, `indicator`, `content`다. Component Token은 `dotSize` 6, `indicatorHeight` 20, `statusSize` 6 등이다.

## Calendar

[Calendar](https://ant.design/components/calendar/)는 자료를 달력 형태로 보여 준다. 일정, 시간표, 가격 달력처럼 날짜 자료에 쓰고, 연·월 전환을 지원한다.

공식 예는 Basic, Notice Calendar, Event Range, Card, Selectable Calendar, Lunar Calendar, Show Week, Customize Header, Custom semantic dom styling이다.

주요 props는 `value`, `defaultValue`, `mode`, `fullscreen`, `cellRender`, `fullCellRender`, `headerRender`, `onSelect`, `onPanelChange`다. 예전 `dateCellRender`는 `cellRender`다.

Semantic DOM은 `root`, `header`, `body`, `content`, `item`, `itemContent`다. Component Token은 `fullBg`, `itemActiveBg`, `miniContentHeight` 등이다.

FAQ는 사용자 정의 날짜 라이브러리, 날짜 컴포넌트 locale, 패널에서 날을 고를 때 날짜를 얻는 방법을 다룬다.

## Card

[Card](https://ant.design/components/card/)는 한 주제에 관한 정보를 담는 상자다. 종류와 크기가 다른 여러 요소를 담을 수 있다.

공식 예는 Basic card, No border, Simple card, Customized content, Card in column, Loading card, Grid card, Inner card, With tabs, Support more content configuration, Custom semantic dom styling이다.

```tsx
<Card title="Default size card" extra={<a href="#">More</a>} style={{ width: 300 }}>
  <p>Card content</p>
</Card>
```

주요 props는 `title`, `extra`, `cover`, `actions`, `loading`, `variant`, `size`, `hoverable`, `tabList`, `activeTabKey`다. 예전 `bordered`는 `variant`, `headStyle`/`bodyStyle`은 `styles.header`/`styles.body`다.

Semantic DOM은 `root`, `header`, `body`, `extra`, `title`, `actions`, `cover`다. `Card.Meta`는 `root`, `section`, `avatar`, `title`, `description`이다. Component Token은 `headerHeight` 56, `bodyPadding` 24 등이다.

## Carousel

[Carousel](https://ant.design/components/carousel/)은 같은 층의 내용을 돌려 보여 준다. 공간이 부족할 때 그림이나 카드를 돌리는 데 쓴다.

공식 예는 Basic, Position, Scroll automatically, Fade in, Arrows for switching, Progress of dots다.

주요 props는 `autoplay`, `dots`, `dotPlacement`, `arrows`, `effect`, `infinite`, `afterChange`, `beforeChange`다. 예전 `dotPosition`은 `dotPlacement`다.

Carousel 페이지에는 Semantic DOM 절이 없다. Component Token은 `arrowSize` 16, `dotWidth` 16, `dotActiveWidth` 24 등이다.

FAQ는 직접 만든 화살표를 붙이는 방법을 적는다.

## Collapse

[Collapse](https://ant.design/components/collapse/)는 접었다 펼치는 내용 구역이다. 복잡한 구역을 묶어 페이지를 단순하게 할 때 쓴다. Accordion은 한 번에 패널 하나만 연다.

공식 예는 Collapse, Size, Accordion, Nested panel, Borderless, Custom Panel, Panel with icon, No arrow, Extra node, Ghost Collapse, Collapsible, Custom semantic dom styling이다.

주요 props는 `items`, `accordion`, `activeKey`, `defaultActiveKey`, `bordered`, `ghost`, `expandIconPlacement`, `destroyOnHidden`, `collapsible`다. 예전 `Collapse.Panel`과 `expandIconPosition`은 `items`와 `expandIconPlacement`로 바뀌었다.

Semantic DOM은 `root`, `header`, `title`, `body`, `icon`이다. Component Token은 `headerBg`, `contentPadding`, `borderlessContentPadding` 등이다.

## Descriptions

[Descriptions](https://ant.design/components/descriptions/)는 읽기 전용 필드를 묶어 보여 준다. 상세 페이지에서 흔히 쓴다.

```tsx
const items = [
  { key: '1', label: 'UserName', children: <p>Zhou Maomao</p> },
  { key: '2', label: 'Telephone', children: <p>1810000000</p> },
];

<Descriptions title="User Info" items={items} />;
```

위 조각은 문서의 권장 `items` 형태다. 주요 props는 `items`, `title`, `extra`, `bordered`, `column`, `layout`, `size`, `colon`이다. 예전 `children`은 `items`다. `size`의 예전 `default`/`middle`은 `large`/`medium`이다.

Semantic DOM은 `root`, `header`, `title`, `extra`, `label`, `content`다. Component Token은 `labelColor`, `titleMarginBottom` 등이다.

## Empty

[Empty](https://ant.design/components/empty/)는 자료가 없을 때의 빈 상태다. 자료가 없을 때 안내를 보여 주거나, 새로 만들라는 안내에 쓴다.

공식 예는 Basic, Choose image, Customize, ConfigProvider, Custom semantic dom styling, No description이다.

```tsx
import React from 'react';
import { Empty } from 'antd';

const App: React.FC = () => <Empty />;

export default App;
```

주요 props는 `image`, `description`, `imageStyle` 대신 `styles.image`, `children`이다. `Empty.PRESENTED_IMAGE_SIMPLE`은 작은 그림이다.

Semantic DOM은 `root`, `image`, `description`, `footer`다. Component Token 표는 없다.

## Image

[Image](https://ant.design/components/image/)는 미리 볼 수 있는 그림이다. 그림을 보여 주거나, 큰 그림을 불러오는 동안이나 실패했을 때 대체 처리를 한다.

공식 예는 Basic Usage, Progressive Loading, Fault tolerant, Multiple image preview, Preview from one image, Custom preview image, Controlled Preview, Custom toolbar render, Custom preview render, preview mask, Custom semantic dom styling, nested다.

주요 props는 `src`, `alt`, `width`, `height`, `preview`, `placeholder`, `fallback`이다. 여러 장은 `Image.PreviewGroup`이다. 예전 `visible`은 `open`이다.

Semantic DOM은 `root`, `image`, `cover`, `popup.root`, `popup.mask`, `popup.body`, `popup.footer`, `popup.actions`, `popup.close`다. Component Token은 `previewOperationSize` 18, `zIndexPopup` 1080 등이다.

## List

[List](https://ant.design/components/list/)는 글, 목록, 그림, 단락을 담는 기본 목록이다. 페이지는 List가 폐기 예정이고 다음 메이저에서 제거되며 Listy를 쓰라고 적는다.

공식 예는 Simple list, Basic list, Load more, Vertical, Pagination Settings, Grid, Responsive grid list, Scrolling loaded, Drag sorting, virtual list 등이다.

주요 props는 `dataSource`, `renderItem`, `header`, `footer`, `bordered`, `split`, `pagination`, `grid`, `loading`, `loadMore`다.

Semantic DOM은 `List.Item`의 `extra`, `actions`다. Component Token은 `itemPadding`, `avatarMarginRight` 등이다.

FAQ는 List의 대체와 Listy로의 이전을 적는다.

## Listy

[Listy](https://ant.design/components/listy/)는 묶음을 지원하고 긴 자료를 가상화할 수 있는 고성능 목록이다. 6.6.0부터 있다.

공식 예는 Basic, Virtual scrolling, Horizontal scrolling, Grouping and sticky headers, Rich content, Drag sorting, Infinite loading, Custom semantic dom styling이다.

주요 props는 `items`, `rowKey`, `itemRender`, `virtual`, `height`, `group`, `sticky`, `scrollWidth`, `onScroll`이다. `virtual`을 켜면 보이는 줄만 그리고, `height`가 필요하다.

Semantic DOM은 `root`, `item`, `groupHeader`다. Component Token은 `itemPaddingBlock` 12, `itemPaddingInline` 16이다.

## Popover

[Popover](https://ant.design/components/popover/)는 요소를 누르거나 올리면 뜨는 카드다. Tooltip과 달리 링크나 버튼 같은 동작을 담을 수 있다.

공식 예는 Basic, Three ways to trigger, Placement, Arrow, Auto Shift, Controlling the close of the dialog, Hover with click popover, Custom semantic dom styling이다.

주요 props는 `title`, `content`, `trigger`, `placement`, `open`, `arrow`, `onOpenChange`다.

Semantic DOM은 `root`, `container`, `arrow`, `title`, `content`다. Component Token은 `titleMinWidth` 177, `zIndexPopup` 1030이다. FAQ는 Tooltip FAQ를 가리킨다.

## QRCode

[QRCode](https://ant.design/components/qr-code/)는 글을 QR 코드로 바꾸고, 색과 로고를 바꿀 수 있다.

공식 예는 base, With Icon, other status, custom status render, Custom Render Type, Custom Size, Custom Color, Download QRCode, Error Level, Advanced Usage, Custom semantic dom styling이다.

주요 props는 `value`, `icon`, `size`, `color`, `bgColor`, `errorLevel`, `status`, `statusRender`, `bordered`, `type`이다.

Semantic DOM은 `root`, `cover`다. Component Token 표는 없다.

FAQ는 ErrorLevel과, 스캔이 안 될 때의 확인을 적는다.

## Segmented

[Segmented](https://ant.design/components/segmented/)는 여러 선택지를 보여 주고 하나를 고르게 한다. 고른 값에 따라 옆 구역 내용이 바뀔 때 쓴다.

공식 예는 Basic, Vertical Direction, Block Segmented, Round shape, Disabled, Controlled mode, Custom Render, Dynamic, Three sizes of Segmented, With Icon, With Icon only, With name, Custom semantic dom styling이다.

```tsx
<Segmented<string>
  options={['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly']}
  onChange={(value) => {
    console.log(value);
  }}
/>
```

주요 props는 `options`, `value`, `defaultValue`, `onChange`, `block`, `disabled`, `size`, `vertical`, `shape`다.

Semantic DOM은 `root`, `item`, `icon`, `label`이다. Component Token은 `trackBg`, `itemSelectedBg` 등이다.

Form FAQ는 Segmented를 자료 표시로 설계했고 Form의 `disabled`가 Segmented를 끄지 않는다고 적는다.

## Statistic

[Statistic](https://ant.design/components/statistic/)은 통계 숫자를 보여 준다. 어떤 자료를 강조하거나 설명이 붙은 숫자를 보여 줄 때 쓴다.

공식 예는 Basic, Unit, Animated number, In Card, Timer, Custom semantic dom styling이다.

주요 props는 `title`, `value`, `precision`, `prefix`, `suffix`, `formatter`, `loading`이다. 카운트다운은 `Statistic.Timer`의 `type="countdown"`이다. 예전 `valueStyle`은 `styles.content`다.

Semantic DOM은 `root`, `header`, `title`, `content`, `value`, `prefix`, `suffix`다. Component Token은 `contentFontSize` 24, `titleFontSize` 14다.

## Tag

[Tag](https://ant.design/components/tag/)는 표시와 분류에 쓴다. 차원이나 속성으로 표시하거나 분류할 때 쓴다.

공식 예는 Basic, Colorful Tag, Add & Remove Dynamically, Checkable, Animate, Icon, Status Tag, Draggable Tag, Custom semantic dom styling이다.

주요 props는 `color`, `variant`, `closable`, `icon`, `onClose`, `bordered` 대신 `variant`다. `Tag.CheckableTag`는 고를 수 있는 태그다.

Semantic DOM은 `root`, `icon`, `content`, `close`다. 묶음은 `root`, `item`이다. Component Token은 `defaultBg`, `defaultColor`, `solidTextColor`다.

## Timeline

[Timeline](https://ant.design/components/timeline/)는 시간 순서로 정보를 세로로 보여 준다.

공식 예는 Basic, Variant, Loading and Reversing, Alternate, Horizontal, Custom, End alternate, Title, Title Offset, Semantic Sample, Custom semantic dom styling이다.

주요 props는 `items`, `mode`, `orientation`, `reverse`, `variant`다. 예전 `Timeline.Item`과 `pending`은 `items`로 바뀌었고, 로딩 노드는 `item.loading`이다. `items`의 `content`, `title`, `icon`, `placement`가 예전 children/label/dot/position을 대신한다.

Semantic DOM은 `root`, `item`, `itemWrapper`, `itemIcon`, `itemHeader`, `itemTitle`, `itemSection`, `itemContent`, `itemRail`이다. Component Token은 `itemPaddingBottom` 20, `tailWidth` 2 등이다.

## Tooltip

[Tooltip](https://ant.design/components/tooltip/)는 간단한 글 팝업이다. 올리면 보이고 떼면 숨는다. 복잡한 글이나 동작은 담지 않는다. HTML `title` 대신 버튼·글·동작의 설명을 줄 때 쓴다.

공식 예는 Basic, Smooth Transition, Placement, Arrow, Auto Shift, Realign after layout changes, Colorful Tooltip, Disabled, Wrap custom component, Custom semantic dom styling이다.

```tsx
import React from 'react';
import { Tooltip } from 'antd';

const App: React.FC = () => (
  <Tooltip title="prompt text">
    <span>Tooltip will show on mouse enter.</span>
  </Tooltip>
);

export default App;
```

주요 props는 `title`, `placement`, `trigger`, `open`, `arrow`, `color`, `destroyOnHidden`이다. 예전 `overlayClassName`은 `classNames.root`다.

Semantic DOM은 `root`, `container`, `arrow`다. Component Token은 `maxWidth` 250, `zIndexPopup` 1070이다.

FAQ는 HOC가 가끔 동작하지 않는 이유, 닫힌 뒤 내용이 안 바뀌는 이유, 레이아웃이 바뀐 뒤 위치가 안 맞는 이유를 다룬다. 감싼 자식은 ref를 받을 수 있어야 한다.

## Tour

[Tour](https://ant.design/components/tour/)는 제품을 안내하는 팝업이다.

공식 예는 Basic, Non-modal, Placement, Custom mask style, Custom indicator, Custom action, Custom highlighted area style, Custom semantic dom styling이다.

주요 props는 `steps`, `open`, `current`, `onChange`, `onClose`, `mask`, `type`, `placement`다. `steps`의 `target`은 안내할 요소다.

Semantic DOM은 `root`, `mask`, `cover`, `close`, `header`, `title`, `description`, `section`, `footer`, `actions`, `indicators`, `indicator`다. Component Token은 `closeBtnSize` 22, `zIndexPopup` 1070 등이다.

## Tree

[Tree](https://ant.design/components/tree/)는 여러 단계 목록이다. 폴더, 조직, 분류처럼 계층이 있는 관계를 보여 주고, 펼치고 접고 고를 수 있다.

공식 예는 Basic, Controlled Tree, draggable, load data asynchronously, Searchable, Tree with line, Customize Icon, directory, Customize collapse/expand icon, Virtual scroll, Scroll to nested node, Block Node, Custom semantic dom styling이다.

주요 props는 `treeData`, `checkable`, `selectable`, `draggable`, `showLine`, `loadData`, `defaultExpandAll`, `expandedKeys`, `selectedKeys`, `checkedKeys`, `virtual`, `height`다. `Tree.DirectoryTree`는 폴더 모양이다.

Semantic DOM은 `root`, `item`, `itemTitle`, `itemIcon`, `itemSwitcher`다. Component Token은 `indentSize` 24, `titleHeight` 24, `nodeSelectedBg` 등이다.

FAQ는 비동기 자료에서 `defaultExpandAll`이 안 되는 이유, 가상 스크롤 제한, 비활성 노드의 동작을 다룬다.

## 이 노트가 펼치지 않은 범위

각 페이지 공식 예의 전체 소스, Calendar의 음력 예 전체, List에서 Listy로 옮기는 대응표 전체, Global Token 표는 공식 페이지에서 확인한다.
