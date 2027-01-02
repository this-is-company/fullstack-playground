# General 컴포넌트

확인일: 2027-01-02

공식 출처:

- https://ant.design/components/float-button/
- https://ant.design/components/icon/
- https://ant.design/components/typography/
- https://ant.design/components/overview/

Overview의 General 묶음에서 Button은 [03-button.md](03-button.md)에 있다. 이 노트는 FloatButton, Icon, Typography를 다룬다.

## FloatButton

[FloatButton](https://ant.design/components/float-button/)은 페이지 위에 떠 있는 버튼이다. 사이트 전역 기능이나, 어디를 둘러보든 보이는 동작에 쓴다.

공식 예는 Basic, Type, Shape, Content, FloatButton with tooltip, FloatButton Group, Menu mode, Controlled mode, placement, draggable, BackTop, Progress ring, badge, Custom semantic dom styling이다.

```tsx
import React from 'react';
import { FloatButton } from 'antd';

const App: React.FC = () => <FloatButton onClick={() => console.log('onClick')} />;

export default App;
```

주요 props는 `icon`, `content`, `tooltip`, `type`, `shape`, `onClick`, `href`, `target`, `badge`, `disabled`다. 맨 위로 가기는 `FloatButton.BackTop`, 여러 버튼은 `FloatButton.Group`이다.

Semantic DOM은 `root`, `content`, `icon`이다. Group은 `root`, `list`, `item`, `trigger` 등을 가진다. 이 페이지에는 Component Token 표가 없다.

## Icon

[Icon](https://ant.design/components/icon/)은 의미가 있는 벡터 그림이다. 쓰기 전에 `@ant-design/icons`를 설치한다. `antd` 6은 `@ant-design/icons` 6을 요구한다.

```bash
npm install @ant-design/icons --save
```

공식 예는 Basic, Two-tone icon and colorful icon, Custom Icon, Use iconfont.cn, Multiple resources from iconfont.cn이다.

```tsx
import React from 'react';
import { HomeOutlined, SettingFilled, SmileOutlined, SyncOutlined, LoadingOutlined } from '@ant-design/icons';
import { Space } from 'antd';

const App: React.FC = () => (
  <Space>
    <HomeOutlined />
    <SettingFilled />
    <SmileOutlined />
    <SyncOutlined spin />
    <SmileOutlined rotate={180} />
    <LoadingOutlined />
  </Space>
);

export default App;
```

주요 props는 `spin`, `rotate`, `twoToneColor`, `style`, `className`이다. 직접 만든 아이콘은 `Icon` 컴포넌트에 SVG를 넣거나 `iconfont.cn` 스크립트를 쓴다.

FAQ는 `layer`를 켜면 아이콘 스타일이 `@layer antd`보다 뒤로 밀려 전체 스타일이 깨질 수 있다고 적는다. `@ant-design/icons@6.x`와 `antd@6.x`를 함께 쓰고, `message`, `Modal`, `notification` 정적 메서드 대신 hooks나 `App`을 쓴다. 정적 메서드를 꼭 써야 하면 `App` 바로 아래에 아무 아이콘이나 둔다.

Icon 페이지에는 Semantic DOM과 Component Token 표가 없다.

## Typography

[Typography](https://ant.design/components/typography/)는 제목, 본문, 목록 같은 기본 글이다. 글, 블로그, 노트에 제목과 단락을 보여 줄 때, 복사·편집·말줄임이 필요할 때 쓴다.

공식 예는 Basic, Title Component, Text and Link Component, Shimmer Text, Editable, Copyable, Ellipsis, Controlled ellipsis expand/collapse, Ellipsis from middle, suffix, Table이다.

```tsx
import React from 'react';
import { Typography } from 'antd';

const { Title, Paragraph, Text, Link } = Typography;

const App: React.FC = () => (
  <Typography>
    <Title>Introduction</Title>
    <Paragraph>
      Ant Design is a design language for background applications.
    </Paragraph>
    <Paragraph>
      <Text strong>uniform the user interface specs</Text>
    </Paragraph>
  </Typography>
);

export default App;
```

위 코드는 공식 Basic 예의 앞부분이다. `Title`의 `level`은 1부터 5까지다. `Text`는 `strong`, `code`, `mark`, `underline`, `delete`, `keyboard`를 받는다. `copyable`, `editable`, `ellipsis`는 객체로 동작을 정한다.

Semantic DOM은 `root`, `actions`, `action`, `textarea`다. Component Token은 `titleMarginTop`, `titleMarginBottom`이다.

## 이 노트가 펼치지 않은 범위

각 페이지 공식 예의 전체 소스, Icon의 iconfont 여러 스크립트 예, Typography ellipsis 객체의 모든 필드는 공식 페이지에서 확인한다.
