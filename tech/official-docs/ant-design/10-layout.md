# Layout

확인일: 2027-01-02

공식 출처:

- https://ant.design/components/layout/
- https://ant.design/components/overview/
- https://ant.design/components/menu/

[Layout](https://ant.design/components/layout/)은 페이지의 전체 배치를 다룬다. Overview의 Layout 묶음에 있다.

## 구성 요소

- `Layout`: 레이아웃 감싸개. 안에 `Header`, `Sider`, `Content`, `Footer`, 또는 `Layout` 자신을 넣을 수 있고, 어떤 부모 컨테이너에나 둘 수 있다.
- `Header`: 기본 스타일이 있는 위쪽. 어떤 요소나 넣을 수 있고, `Layout` 안에 둔다.
- `Sider`: 기본 스타일과 기본 기능이 있는 옆줄. 어떤 요소나 넣을 수 있고, `Layout` 안에 둔다.
- `Content`: 기본 스타일이 있는 내용 영역. 어떤 요소나 넣을 수 있고, `Layout` 안에 둔다.
- `Footer`: 기본 스타일이 있는 아래쪽. 어떤 요소나 넣을 수 있고, `Layout` 안에 둔다.

flex layout을 바탕으로 하므로 호환성을 확인하라고 문서가 적는다.

명세는 위쪽 1단 탐색 높이 `64px`, 2단 `48px`, 옆 탐색 너비 계산 `200+8n` 등을 적는다. 현재 항목은 시각적으로 가장 우선하고, 왼쪽 옆줄은 아코디언과 펼침 스타일을 모두 지원한다.

## 공식 예

### 기본 구조

```tsx
import React from 'react';
import { Flex, Layout } from 'antd';

const { Header, Footer, Sider, Content } = Layout;

const headerStyle: React.CSSProperties = {
  textAlign: 'center',
  color: '#fff',
  height: 64,
  paddingInline: 48,
  lineHeight: '64px',
  backgroundColor: '#4096ff',
};

const contentStyle: React.CSSProperties = {
  textAlign: 'center',
  minHeight: 120,
  lineHeight: '120px',
  color: '#fff',
  backgroundColor: '#0958d9',
};

const siderStyle: React.CSSProperties = {
  textAlign: 'center',
  lineHeight: '120px',
  color: '#fff',
  backgroundColor: '#1677ff',
};

const footerStyle: React.CSSProperties = {
  textAlign: 'center',
  color: '#fff',
  backgroundColor: '#4096ff',
};

const layoutStyle = {
  borderRadius: 8,
  overflow: 'hidden',
  width: 'calc(50% - 8px)',
  maxWidth: 'calc(50% - 8px)',
};

const App: React.FC = () => (
  <Flex gap="medium" wrap>
    <Layout style={layoutStyle}>
      <Header style={headerStyle}>Header</Header>
      <Content style={contentStyle}>Content</Content>
      <Footer style={footerStyle}>Footer</Footer>
    </Layout>

    <Layout style={layoutStyle}>
      <Header style={headerStyle}>Header</Header>
      <Layout>
        <Sider width="25%" style={siderStyle}>
          Sider
        </Sider>
        <Content style={contentStyle}>Content</Content>
      </Layout>
      <Footer style={footerStyle}>Footer</Footer>
    </Layout>
  </Flex>
);

export default App;
```

공식 Basic Structure 예는 위 구조에 Header-Sider, Sider-오른쪽 배치, Sider만 왼쪽에 두는 배치를 더 보여 준다.

### Header-Content-Footer

가장 기본적인 위-내용-아래 배치다. 주 탐색은 페이지 위에 두고, 로고, 1단 탐색, 2단 메뉴를 왼쪽에서 오른쪽으로 둔다. 내용은 고정 너비(예: `1200px`) 안에 두는 패턴을 문서가 설명한다. 1단 탐색 항목이 많으면 가로 공간이 부족해 이 패턴이 맞지 않을 수 있다.

```tsx
import React from 'react';
import { Breadcrumb, Layout, Menu, theme } from 'antd';

const { Header, Content, Footer } = Layout;

const items = Array.from({ length: 15 }).map((_, index) => ({
  key: index + 1,
  label: `nav ${index + 1}`,
}));

const App: React.FC = () => {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const currentYear = new Date().getFullYear();

  return (
    <Layout>
      <Header style={{ display: 'flex', alignItems: 'center' }}>
        <div className="demo-logo" />
        <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={['2']}
          items={items}
          style={{ flex: 1, minWidth: 0 }}
        />
      </Header>
      <Content style={{ padding: '0 48px' }}>
        <Breadcrumb
          style={{ margin: '16px 0' }}
          items={[{ title: 'Home' }, { title: 'List' }, { title: 'App' }]}
        />
        <div
          style={{
            background: colorBgContainer,
            minHeight: 280,
            padding: 24,
            borderRadius: borderRadiusLG,
          }}
        >
          Content
        </div>
      </Content>
      <Footer style={{ textAlign: 'center' }}>Ant Design ©{currentYear} Created by Ant UED</Footer>
    </Layout>
  );
};

export default App;
```

API 페이지의 중첩 예는 다음과 같다.

```jsx
<Layout>
  <Header>header</Header>
  <Layout>
    <Sider>left sidebar</Sider>
    <Content>main content</Content>
    <Sider>right sidebar</Sider>
  </Layout>
  <Footer>footer</Footer>
</Layout>
```

옆줄을 접으려면 `Sider`에 `collapsible`을 준다. 접힌 너비 `collapsedWidth`의 기본은 `80`이고, `0`으로 두면 특별한 트리거가 나타난다. 반응형으로 접으려면 `breakpoint`를 준다. breakpoint 너비는 `xs: 480px`, `sm: 576px`, `md: 768px`, `lg: 992px`, `xl: 1200px`, `xxl: 1600px`, `xxxl: 1920px`다.

## Layout의 주요 props

| 속성 | 설명 | 기본값 |
| --- | --- | --- |
| `hasSider` | 자식에 Sider가 있는지. 보통은 지정하지 않아도 됨. SSR에서 스타일 깜빡임을 피할 때 씀 | - |

## Layout.Sider의 주요 props

| 속성 | 설명 | 기본값 |
| --- | --- | --- |
| `width` | 옆줄 너비 | `200` |
| `theme` | `light` \| `dark` | `dark` |
| `collapsible` | 접을 수 있는지 | `false` |
| `collapsed` | 현재 접힘 상태 | - |
| `defaultCollapsed` | 처음 접힘 상태 | `false` |
| `collapsedWidth` | 접힌 너비. `0`이면 특별한 트리거가 나타남 | `80` |
| `trigger` | 직접 만든 트리거. `null`이면 트리거를 숨김 | - |
| `reverseArrow` | 오른쪽에서 펼치는 옆줄의 화살표 방향 반전 | `false` |
| `breakpoint` | 반응형 breakpoint. `xs` \| `sm` \| `md` \| `lg` \| `xl` \| `xxl` \| `xxxl` | - |
| `onCollapse` | 트리거를 누르거나 반응형 배치가 동작할 때 | - |
| `onBreakpoint` | breakpoint가 바뀔 때 | - |
| `zeroWidthTriggerStyle` | `collapsedWidth`가 `0`일 때 나타나는 트리거 스타일 | - |

Header, Content, Footer의 개별 API 표는 공식 페이지에 Layout과 Sider만 있다. 이들은 `style`, `className` 같은 공통 props로 모양을 맞추는 예가 많다.

## 나머지 공식 예

공식 Layout 페이지의 나머지 예는 Header-Sider, Header Sider 2, Sider, Custom trigger, Collapsible overlay, Responsive, Fixed Header, Fixed Sider다.

옆줄 레이아웃 예는 Header 아래에 Sider와 Content를 둔다. Custom trigger 예는 `trigger`에 직접 만든 버튼을 넣는다. Responsive 예는 `breakpoint="lg"`로 좁은 화면에서 접는다. Fixed Header와 Fixed Sider는 `position: sticky`나 `fixed`로 탐색을 붙인다.

## Semantic DOM

Layout의 Semantic DOM은 `root`, `body`다.

## Design Token

확인 시점 Component Token과 기본값은 다음과 같다.

| 토큰 | 쓰임 | 기본값 |
| --- | --- | --- |
| `headerHeight` | 헤더 높이 | 64 |
| `headerBg` | 헤더 배경 | `#001529` |
| `headerPadding` | 헤더 여백 | `0 50px` |
| `headerColor` | 헤더 글자색 | `rgba(0,0,0,0.88)` |
| `siderBg` | 옆줄 배경 | `#001529` |
| `triggerBg` | 접기 트리거 배경 | `#002140` |
| `triggerColor` | 접기 트리거 색 | `#fff` |
| `triggerHeight` | 접기 트리거 높이 | 48 |
| `lightSiderBg` | 밝은 옆줄 배경 | `#ffffff` |
| `lightTriggerBg` | 밝은 트리거 배경 | `#ffffff` |
| `bodyBg` | 본문 배경 | `#f5f5f5` |
| `footerBg` | 바닥 배경 | `#f5f5f5` |
| `footerPadding` | 바닥 여백 | `24px 50px` |
| `zeroTriggerWidth` / `Height` | 너비 0일 때 트리거 | 40 / 40 |

Global Token 표는 공식 Layout 페이지에서 확인한다.

Layout 페이지에는 FAQ 절이 없다.

## 이 노트가 펼치지 않은 범위

Specification의 상호작용·시각 규칙 전체, 나머지 공식 예의 전체 소스, Design Token 표의 모든 행은 공식 Layout 페이지에서 확인한다.
