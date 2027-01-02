# Ant Design 학습 노트

확인일: 2027-01-02

공식 출처:

- https://ant.design/
- https://ant.design/docs/react/introduce/
- https://ant.design/docs/react/getting-started/
- https://ant.design/docs/react/customize-theme/
- https://ant.design/components/overview/
- https://ant.design/components/config-provider/

이 폴더는 Ant Design의 React 구현 `antd`를 공부하는 노트다. 소개와 설치, 첫 사용, 테마와 `ConfigProvider`, Components Overview의 컴포넌트 페이지, 개발 문서의 용도·주요 props·공식 예를 한국어로 적는다. React 언어 문서는 [../react/](../react/)에 있다.

확인 시점 사이트와 npm의 안정 버전 표기는 6.7.5였다.

주간 변경 확인 때 다시 읽을 공식 주소:

- https://ant.design/
- https://ant.design/docs/react/introduce/
- https://ant.design/docs/react/getting-started/
- https://ant.design/docs/react/use-with-vite/
- https://ant.design/docs/react/use-with-next/
- https://ant.design/docs/react/use-with-umi/
- https://ant.design/docs/react/use-with-rsbuild/
- https://ant.design/docs/react/use-with-farm/
- https://ant.design/docs/react/use-with-refine/
- https://ant.design/docs/react/customize-theme/
- https://ant.design/docs/react/compatible-style/
- https://ant.design/docs/react/server-side-rendering/
- https://ant.design/docs/react/i18n/
- https://ant.design/docs/react/common-props/
- https://ant.design/docs/react/use-custom-date-library/
- https://ant.design/docs/react/migration-v6/
- https://ant.design/docs/react/faq/
- https://ant.design/docs/react/recommendation/
- https://ant.design/components/overview/

## 파일

| 파일 | 공부하는 것 |
| --- | --- |
| [01-introduce.md](01-introduce.md) | 소개, 설치, 첫 사용, Vite 첫 사용, 트리 셰이킹, TypeScript |
| [02-theme-and-config-provider.md](02-theme-and-config-provider.md) | Design Token, `theme`, `ConfigProvider`, Seed·Map·Alias, FAQ |
| [03-button.md](03-button.md) | Button의 종류, 주요 props, 공식 예, Semantic DOM, Design Token, FAQ |
| [04-form.md](04-form.md) | Form, Form.Item, 검증과 제출, 공식 예, Semantic DOM, Design Token, FAQ |
| [05-input.md](05-input.md) | Input, TextArea, Search, Password, OTP, Semantic DOM, Design Token, FAQ |
| [06-table.md](06-table.md) | Table의 `dataSource`, `columns`, 정렬·필터·페이지, Semantic DOM, Design Token, FAQ |
| [07-modal.md](07-modal.md) | Modal 대화상자와 확인 메서드, Semantic DOM, Design Token, FAQ |
| [08-select.md](08-select.md) | Select의 선택, 검색, 다중 선택, Semantic DOM, Design Token, FAQ |
| [09-menu.md](09-menu.md) | Menu의 상단·측면 탐색, Semantic DOM, Design Token, FAQ |
| [10-layout.md](10-layout.md) | Layout, Header, Sider, Content, Footer, Semantic DOM, Design Token |
| [11-overview.md](11-overview.md) | Components Overview와 Third-Party Libraries |
| [12-general.md](12-general.md) | FloatButton, Icon, Typography |
| [13-layout-components.md](13-layout-components.md) | Divider, Flex, Grid, Masonry, Space, Splitter |
| [14-navigation.md](14-navigation.md) | Anchor, Breadcrumb, Dropdown, Pagination, Steps, Tabs |
| [15-data-entry.md](15-data-entry.md) | AutoComplete, Cascader, Checkbox, ColorPicker, DatePicker, InputNumber, Mentions, Radio, Rate, Slider, Switch, TimePicker, Transfer, TreeSelect, Upload |
| [16-data-display.md](16-data-display.md) | Avatar, Badge, Calendar, Card, Carousel, Collapse, Descriptions, Empty, Image, List, Listy, Popover, QRCode, Segmented, Statistic, Tag, Timeline, Tooltip, Tour, Tree |
| [17-feedback.md](17-feedback.md) | Alert, Drawer, Message, Notification, Popconfirm, Progress, Result, Skeleton, Spin, Watermark |
| [18-other.md](18-other.md) | Affix, App, BorderBeam, Util |
| [19-frameworks.md](19-frameworks.md) | Next.js, Umi, Rsbuild, Farm, Refine에서 `antd` 쓰기 |
| [20-css-ssr-i18n.md](20-css-ssr-i18n.md) | CSS Compatible, Server Side Rendering, Internationalization, Common Props, 사용자 정의 날짜 라이브러리 |
| [21-faq-migration.md](21-faq-migration.md) | FAQ, Migration From v5 to v6 |

이전의 짧은 `01-introduce.md`, `02-button.md`는 위 학습 노트로 바꿨다. Usage with Vite는 [01-introduce.md](01-introduce.md)의 Vite 첫 사용 절에 본문이 있다.

## Pro Components

[Components Overview](https://ant.design/components/overview/) 화면의 Others에 있는 ProLayout, ProForm, ProTable, ProDescriptions, ProList, EditableProTable은 **별도 제품인 Pro Components** 안내다. 이 노트는 `antd` 본문만 다루고, Pro Components 페이지는 링크로만 남긴다.

- https://procomponents.ant.design/

## 펼치지 않은 범위

- Angular, Vue 등 다른 구현의 본문
- 디자인 언어 명세(`/docs/spec/`), 블로그, Changelog 본문
- Ant Design CLI, MCP, For Agents, DESIGN.md, LLMs, Contributing, Sponsor처럼 소개·Getting Started가 개발 다음 단계로 가리키지 않은 React 문서
- 각 컴포넌트 공식 데모의 전체 소스 코드. 노트는 용도, 주요 props, 대표 공식 예를 적는다
- Design Token의 타입 열과 Global Token 표 전체. 노트는 Seed·Map·Alias의 이름과 쓰임, 컴포넌트 토큰의 이름과 기본값을 적는다
