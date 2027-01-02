# Components Overview

확인일: 2027-01-02

공식 출처:

- https://ant.design/components/overview/
- https://ant.design/docs/react/recommendation/

[Components Overview](https://ant.design/components/overview/)는 `antd`가 웹 애플리케이션을 풍부하게 하는 UI 컴포넌트를 제공한다고 적고, 컴포넌트 경험을 계속 개선한다고 한다. 추가로 권하는 서드파티 라이브러리는 [Third-Party Libraries](https://ant.design/docs/react/recommendation/)로 안내한다.

## 목록의 묶음

확인 시점 Overview는 컴포넌트를 다음 묶음으로 나눈다.

- General: Button, FloatButton, Icon, Typography
- Layout: Divider, Flex, Grid, Layout, Masonry, Space, Splitter
- Navigation: Anchor, Breadcrumb, Dropdown, Menu, Pagination, Steps, Tabs
- Data Entry: AutoComplete, Cascader, Checkbox, ColorPicker, DatePicker, Form, Input, InputNumber, Mentions, Radio, Rate, Select, Slider, Switch, TimePicker, Transfer, TreeSelect, Upload
- Data Display: Avatar, Badge, Calendar, Card, Carousel, Collapse, Descriptions, Empty, Image, List (Deprecated), Listy, Popover, QRCode, Segmented, Statistic, Table, Tag, Timeline, Tooltip, Tour, Tree
- Feedback: Alert, Drawer, Message, Modal, Notification, Popconfirm, Progress, Result, Skeleton, Spin, Watermark
- Other: Affix, App, BorderBeam, ConfigProvider, Util

List는 폐기 예정이고, 다음 메이저에서 제거되며 Listy를 쓰라고 List 페이지가 적는다. Masonry는 6.0.0, BorderBeam은 6.4.0, Listy는 6.6.0 표기가 있다.

이 폴더의 노트는 위 목록의 각 공식 컴포넌트 페이지를 다룬다. Button, Form, Input, Table, Modal, Select, Menu, Layout, ConfigProvider는 앞 파일에 있고, 나머지는 묶음별 파일에 있다.

## Others와 Pro Components

Overview 화면의 Others에는 ProLayout, ProForm, ProTable, ProDescriptions, ProList, EditableProTable이 있다. 이들은 **별도 제품인 Pro Components** 안내이며, 이 노트에서 본문을 펼치지 않는다.

- https://procomponents.ant.design/

## Third-Party Libraries

[Third-Party Libraries](https://ant.design/docs/react/recommendation/)는 한 패키지에 모든 유용한 컴포넌트를 넣을 수 없으므로 React 생태계의 다른 라이브러리를 권한다고 적는다. 확인 시점 표의 예는 다음과 같다.

- 시각화: Ant Design Charts, AntV, reactflow
- Hooks: ahooks
- 폼: ProForm, Formily, react-hook-form, formik
- 라우터: react-router
- 드래그: dnd-kit
- 국제화: FormatJS, react-i18next
- 애플리케이션 프레임워크: umi, remix, refine
- AI 채팅: Ant Design X
- CLI: Ant Design CLI

문서·아이콘·플레이그라운드 제품으로 Yuque, Iconfont, Kitchen, CodeSandbox, CodePen, TinyPNG도 적는다.

## 이 노트가 펼치지 않은 범위

Overview 카드의 미리보기 그림, Pro Components 각 페이지 본문, Third-Party Libraries가 링크한 외부 라이브러리 문서는 펼치지 않았다.
