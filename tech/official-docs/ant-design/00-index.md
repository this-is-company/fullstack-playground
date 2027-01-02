# Ant Design 학습 노트

확인일: 2027-01-01

공식 출처:

- https://ant.design/
- https://ant.design/docs/react/introduce/
- https://ant.design/docs/react/getting-started/
- https://ant.design/docs/react/customize-theme/
- https://ant.design/components/overview/
- https://ant.design/components/config-provider/

이 폴더는 Ant Design의 React 구현 `antd`를 공부하는 노트다. 소개와 설치, 첫 사용, 테마와 `ConfigProvider`, 학습자가 먼저 쓰는 컴포넌트의 용도·주요 props·공식 예를 적는다. React 언어 문서는 [../react/](../react/)에 있다.

확인 시점 사이트와 npm의 안정 버전 표기는 6.7.5였다.

주간 변경 확인 때 다시 읽을 공식 주소:

- https://ant.design/
- https://ant.design/docs/react/introduce/
- https://ant.design/docs/react/getting-started/
- https://ant.design/docs/react/customize-theme/
- https://ant.design/components/overview/
- https://ant.design/components/config-provider/
- https://ant.design/components/button/
- https://ant.design/components/form/
- https://ant.design/components/input/
- https://ant.design/components/table/
- https://ant.design/components/modal/
- https://ant.design/components/select/
- https://ant.design/components/menu/
- https://ant.design/components/layout/

## 파일

| 파일 | 공부하는 것 |
| --- | --- |
| [01-introduce.md](01-introduce.md) | 소개, 설치, 첫 사용, 트리 셰이킹, TypeScript |
| [02-theme-and-config-provider.md](02-theme-and-config-provider.md) | Design Token, `theme`, `ConfigProvider` |
| [03-button.md](03-button.md) | Button의 종류, 주요 props, 공식 예 |
| [04-form.md](04-form.md) | Form, Form.Item, 검증과 제출 |
| [05-input.md](05-input.md) | Input, TextArea, Search, Password |
| [06-table.md](06-table.md) | Table의 `dataSource`, `columns`, 정렬·필터·페이지 |
| [07-modal.md](07-modal.md) | Modal 대화상자와 확인 메서드 |
| [08-select.md](08-select.md) | Select의 선택, 검색, 다중 선택 |
| [09-menu.md](09-menu.md) | Menu의 상단·측면 탐색 |
| [10-layout.md](10-layout.md) | Layout, Header, Sider, Content, Footer |

이전의 짧은 `01-introduce.md`, `02-button.md`는 위 학습 노트로 바꿨다.

## 펼치지 않은 범위

[Components Overview](https://ant.design/components/overview/)의 컴포넌트 목록은 요청한 집합보다 크다. 이 폴더에서 본문을 펼친 컴포넌트 페이지는 Button, Form, Input, Table, Modal, Select, Menu, Layout, ConfigProvider다. 목록에 있으나 개별 사용법을 펼치지 않은 공식 컴포넌트 페이지는 다음과 같다.

- General: [FloatButton](https://ant.design/components/float-button/), [Icon](https://ant.design/components/icon/), [Typography](https://ant.design/components/typography/)
- Layout: [Divider](https://ant.design/components/divider/), [Flex](https://ant.design/components/flex/), [Grid](https://ant.design/components/grid/), [Masonry](https://ant.design/components/masonry/), [Space](https://ant.design/components/space/), [Splitter](https://ant.design/components/splitter/)
- Navigation: [Anchor](https://ant.design/components/anchor/), [Breadcrumb](https://ant.design/components/breadcrumb/), [Dropdown](https://ant.design/components/dropdown/), [Pagination](https://ant.design/components/pagination/), [Steps](https://ant.design/components/steps/), [Tabs](https://ant.design/components/tabs/)
- Data Entry: [AutoComplete](https://ant.design/components/auto-complete/), [Cascader](https://ant.design/components/cascader/), [Checkbox](https://ant.design/components/checkbox/), [ColorPicker](https://ant.design/components/color-picker/), [DatePicker](https://ant.design/components/date-picker/), [InputNumber](https://ant.design/components/input-number/), [Mentions](https://ant.design/components/mentions/), [Radio](https://ant.design/components/radio/), [Rate](https://ant.design/components/rate/), [Slider](https://ant.design/components/slider/), [Switch](https://ant.design/components/switch/), [TimePicker](https://ant.design/components/time-picker/), [Transfer](https://ant.design/components/transfer/), [TreeSelect](https://ant.design/components/tree-select/), [Upload](https://ant.design/components/upload/)
- Data Display: [Avatar](https://ant.design/components/avatar/), [Badge](https://ant.design/components/badge/), [Calendar](https://ant.design/components/calendar/), [Card](https://ant.design/components/card/), [Carousel](https://ant.design/components/carousel/), [Collapse](https://ant.design/components/collapse/), [Descriptions](https://ant.design/components/descriptions/), [Empty](https://ant.design/components/empty/), [Image](https://ant.design/components/image/), [List](https://ant.design/components/list/) (Deprecated), [Listy](https://ant.design/components/listy/), [Popover](https://ant.design/components/popover/), [QRCode](https://ant.design/components/qr-code/), [Segmented](https://ant.design/components/segmented/), [Statistic](https://ant.design/components/statistic/), [Tag](https://ant.design/components/tag/), [Timeline](https://ant.design/components/timeline/), [Tooltip](https://ant.design/components/tooltip/), [Tour](https://ant.design/components/tour/), [Tree](https://ant.design/components/tree/)
- Feedback: [Alert](https://ant.design/components/alert/), [Drawer](https://ant.design/components/drawer/), [Message](https://ant.design/components/message/), [Notification](https://ant.design/components/notification/), [Popconfirm](https://ant.design/components/popconfirm/), [Progress](https://ant.design/components/progress/), [Result](https://ant.design/components/result/), [Skeleton](https://ant.design/components/skeleton/), [Spin](https://ant.design/components/spin/), [Watermark](https://ant.design/components/watermark/)
- Other: [Affix](https://ant.design/components/affix/), [App](https://ant.design/components/app/), [BorderBeam](https://ant.design/components/border-beam/), [Util](https://ant.design/components/_util/)

Overview 화면의 Others에 있는 ProLayout, ProForm, ProTable, ProDescriptions, ProList, EditableProTable은 Pro Components 안내이며, 이 노트에서 펼치지 않았다.

개발 문서에서 펼치지 않은 페이지도 있다. Usage with Vite, Next.js, Umi, Rsbuild, Farm, Refine, CSS Compatible, Server Side Rendering, Internationalization, Common Props, Migration From v5 to v6, FAQ의 본문은 소개와 Getting Started가 가리키는 다음 단계로만 적었다. Customize Theme의 Seed·Map·Alias 토큰 표 전체, 각 컴포넌트의 Semantic DOM과 Design Token 표 전체도 공식 페이지에서 확인한다.
