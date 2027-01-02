# Layout 묶음의 나머지 컴포넌트

확인일: 2027-01-02

공식 출처:

- https://ant.design/components/divider/
- https://ant.design/components/flex/
- https://ant.design/components/grid/
- https://ant.design/components/masonry/
- https://ant.design/components/space/
- https://ant.design/components/splitter/
- https://ant.design/components/overview/

Overview의 Layout 묶음에서 Layout 자체는 [10-layout.md](10-layout.md)에 있다. 이 노트는 Divider, Flex, Grid, Masonry, Space, Splitter를 다룬다.

## Divider

[Divider](https://ant.design/components/divider/)는 내용을 나누는 선이다. 글의 구역을 나누거나, 표의 동작 열처럼 인라인 글과 링크를 나눌 때 쓴다.

공식 예는 Horizontal, Divider with title, Set the spacing size of the divider, Text without heading style, Vertical, Variant, Custom semantic dom styling이다.

```tsx
import React from 'react';
import { Divider } from 'antd';

const App: React.FC = () => (
  <>
    <p>Lorem ipsum dolor sit amet.</p>
    <Divider />
    <p>Lorem ipsum dolor sit amet.</p>
    <Divider dashed />
  </>
);

export default App;
```

주요 props는 `orientation` (`horizontal` \| `vertical`, 기본 `horizontal`), `variant` (`solid` \| `dashed` \| `dotted`, 기본 `solid`), `titlePlacement`, `plain`, `size`, `children`이다. 예전 `type`은 `orientation`으로 바뀌었다. 공식 Horizontal 예는 실선과 `dashed` 선을 보여 준다.

Semantic DOM은 `root`, `content`, `rail`이다. Component Token은 `orientationMargin`, `textPaddingInline`, `verticalMarginInline`이다.

## Flex

[Flex](https://ant.design/components/flex/)는 정렬을 위한 flex 레이아웃 상자다. 요소 사이 간격과 가로·세로 정렬에 쓴다. Space는 인라인 요소 사이 간격을 주고 자식마다 감싸개를 더한다. Flex는 블록 요소의 배치를 다루고 감싸개를 더하지 않는다.

공식 예는 Basic, align, gap, Wrap, combination이다.

```tsx
import React from 'react';
import { Flex } from 'antd';

const App: React.FC = () => (
  <Flex gap="medium" vertical>
    <div>item</div>
    <div>item</div>
  </Flex>
);

export default App;
```

주요 props는 `vertical`, `orientation`, `wrap`, `justify`, `align`, `flex`, `gap`, `component`다. Flex 페이지에는 Semantic DOM과 Component Token 표가 없다.

## Grid

[Grid](https://ant.design/components/grid/)는 24칸 그리드다. 디자인 영역을 24등분해 정보 배치를 맞춘다.

공식 예는 Basic Grid, Grid Gutter, Column offset, Grid sort, Typesetting, Alignment, Order, Flex Stretch, Responsive, Flex Responsive, More responsive, Playground, useBreakpoint Hook이다.

```tsx
import React from 'react';
import { Col, Row } from 'antd';

const App: React.FC = () => (
  <Row>
    <Col span={12}>col-12</Col>
    <Col span={12}>col-12</Col>
  </Row>
);

export default App;
```

`Row`의 주요 props는 `gutter`, `align`, `justify`, `wrap`이다. `Col`은 `span`, `offset`, `order`, `flex`, 그리고 `xs`부터 `xxxl`까지의 반응형 값을 받는다. `Grid.useBreakpoint()`는 현재 breakpoint 객체를 돌려준다.

Grid 페이지에는 Semantic DOM과 Component Token 표가 없다.

## Masonry

[Masonry](https://ant.design/components/masonry/)는 높이가 다른 내용을 칸에 쌓는 레이아웃이다. 6.0.0부터다. 높이가 들쭉날쭉한 이미지나 카드를 보여 줄 때, 내용을 칸에 고르게 나눌 때, 칸 수를 반응형으로 바꿀 때 쓴다.

공식 예는 Basic, Responsive, Image, Dynamic, Custom semantic dom styling이다.

주요 props는 `items`, `columns`, `gutter`, `itemRender`, `fresh`, `onLayoutChange`다. Semantic DOM은 `root`, `item`이다. Component Token 표는 없다.

## Space

[Space](https://ant.design/components/space/)는 컴포넌트 사이 간격을 준다. 컴포넌트가 서로 붙지 않게 같은 간격을 둘 때 쓴다. 폼 컨트롤을 붙여 테두리를 합치려면 `Space.Compact`를 쓴다.

공식 예는 Basic Usage, Vertical Space, Space Size, Align, Wrap, separator, Compact Mode for form component, Button Compact Mode, Vertical Compact Mode, Custom semantic dom styling이다.

```tsx
import React from 'react';
import { Button, Space } from 'antd';

const App: React.FC = () => (
  <Space>
    <Button type="primary">Button</Button>
    <Button>Button</Button>
  </Space>
);

export default App;
```

주요 props는 `orientation`, `size`, `align`, `wrap`, `separator`다. 예전 `direction`은 `orientation`, `split`은 `separator`로 바뀌었다.

Semantic DOM은 `root`, `item`, `separator`다. Component Token 표는 없다.

## Splitter

[Splitter](https://ant.design/components/splitter/)는 가로 또는 세로로 구역을 나누고, 손잡이를 끌어 크기를 바꾼다.

공식 예는 Basic, Control mode, Vertical, Collapsible, Control collapsible icons, Multiple panels, Complex combination, Lazy, Customize, Custom semantic dom styling, Double-clicked reset이다.

```tsx
import React from 'react';
import { Splitter } from 'antd';

const App: React.FC = () => (
  <Splitter style={{ height: 200 }}>
    <Splitter.Panel defaultSize="40%" min="20%" max="70%">
      First
    </Splitter.Panel>
    <Splitter.Panel>Second</Splitter.Panel>
  </Splitter>
);

export default App;
```

위 조각은 공식 Basic 예의 패널 설정이다.

주요 props는 `orientation`, `onResize`, `lazy`다. `Splitter.Panel`은 `defaultSize`, `min`, `max`, `collapsible`, `resizable`을 받는다. 예전 `layout`은 `orientation`으로 바뀌었다.

Semantic DOM은 `root`, `panel`, `dragger`다. Component Token 표는 없다.

## 이 노트가 펼치지 않은 범위

각 페이지 공식 예의 전체 소스, Grid Playground의 모든 조작, Splitter Panel props 전체는 공식 페이지에서 확인한다.
