# Feedback 컴포넌트

확인일: 2027-01-02

공식 출처:

- https://ant.design/components/alert/
- https://ant.design/components/drawer/
- https://ant.design/components/message/
- https://ant.design/components/notification/
- https://ant.design/components/popconfirm/
- https://ant.design/components/progress/
- https://ant.design/components/result/
- https://ant.design/components/skeleton/
- https://ant.design/components/spin/
- https://ant.design/components/watermark/
- https://ant.design/components/overview/

Overview의 Feedback 묶음에서 Modal은 [07-modal.md](07-modal.md)에 있다. 이 노트는 나머지 피드백 컴포넌트를 다룬다.

## Alert

[Alert](https://ant.design/components/alert/)는 주의가 필요한 경고 문구를 보여 준다. 사용자가 닫을 수 있는 고정 안내가 필요할 때 쓴다.

공식 예는 Basic, More types, Filled, Closable, Description, Icon, Banner, Loop Banner, Smoothly Unmount, ErrorBoundary, Custom action, Custom title alignment, Custom semantic dom styling이다.

```tsx
import React from 'react';
import { Alert } from 'antd';

const App: React.FC = () => <Alert title="Success Text" type="success" />;

export default App;
```

주요 props는 `title`, `description`, `type` (`success` \| `info` \| `warning` \| `error`, 기본 `info`, `banner`이면 `warning`), `showIcon`, `closable`, `banner`, `action`, `variant` (`outlined` \| `filled`, 기본 `outlined`)다. 예전 `message`는 `title`로 바뀌었다.

Semantic DOM은 `root`, `section`, `icon`, `title`, `description`, `actions`, `close`다. Component Token은 `containerBorderRadius`, `defaultPadding`, `withDescriptionIconSize`, `withDescriptionPadding`이다.

## Drawer

[Drawer](https://ant.design/components/drawer/)는 화면 가장자리에서 나오는 패널이다. 페이지 위에 겹쳐 정보나 동작을 보여 준다.

공식 예는 Basic, Custom Placement, Resizable, Loading, Extra Actions, Render in current dom, Submit form in drawer, Preview drawer, Multi-level drawer, Preset size, mask, Closable placement 등이다.

주요 props는 `open`, `title`, `placement`, `size`, `onClose`, `footer`, `extra`, `closable`, `mask`, `destroyOnHidden`, `loading`이다. 예전 `width`/`height`는 `size`, `maskClosable`은 `mask.closable`로 바뀌었다.

Semantic DOM은 `root`, `mask`, `wrapper`, `section`, `header`, `body`, `footer`, `title`, `extra`, `dragger`, `close`다. Component Token은 `zIndexPopup`, `draggerSize`, `footerPaddingBlock`, `footerPaddingInline`이다.

## Message

[Message](https://ant.design/components/message/)는 사용자 동작에 대한 전역 피드백을 보여 준다. 성공, 경고, 오류 같은 짧은 안내에 쓴다.

공식 예는 Hooks usage (recommended), Other types of message, Customize duration, Stack, Message with loading indicator, Promise interface, Custom semantic styles, Update Message Content, Static method (deprecated)다.

```tsx
const [messageApi, contextHolder] = message.useMessage();

const info = () => {
  messageApi.info('Hello, Ant Design!');
};

return (
  <>
    {contextHolder}
    <Button type="primary" onClick={info}>
      Display normal message
    </Button>
  </>
);
```

권장 사용은 `message.useMessage()`다. `contextHolder`를 화면에 넣어야 ConfigProvider context를 읽는다. 주요 설정은 `content`, `duration`(기본 3초, 0이면 자동으로 닫지 않음), `onClose`다. `message`는 컴포넌트가 아니라 함수라서 소문자다.

Semantic DOM은 `list`, `listContent`, `root`, `wrapper`, `icon`, `title`이다. Component Token은 `contentBg`, `contentPadding`, `zIndexPopup`이다.

FAQ는 context를 정적 메서드에서 읽지 못하는 이유와, 정적 메서드의 `prefixCls`를 `ConfigProvider.config`로 정하는 방법을 적는다.

## Notification

[Notification](https://ant.design/components/notification/)은 화면 네 모서리 가운데 하나에 알림을 띄운다.

공식 예는 Hooks usage (recommended), Duration, Notification with icon, Custom close button, Customized Icon, Placement, Update Message Content, Stack, Show with progress, Static Method (deprecated), Customize progress bar color, Custom semantic styles다.

권장 사용은 `notification.useNotification()`이다. 주요 설정은 `title`, `description`, `duration`, `placement`, `closable`, `showProgress`, `pauseOnHover`, `actions`, `icon`이다. 예전 `message`는 `title`, `btn`은 `actions`다.

Semantic DOM은 `list`, `root`, `icon`, `title`, `description`, `actions`, `close`, `progress` 등이다. Component Token은 상태 배경과 `width`, `zIndexPopup`이다.

FAQ는 context, `prefixCls`, `style={{ width: 'max-content' }}`가 안 먹는 이유를 다룬다.

## Popconfirm

[Popconfirm](https://ant.design/components/popconfirm/)은 동작을 확인하는 작은 말풍선이다.

공식 예는 Basic, Locale text, Placement, Auto Shift, Conditional trigger, Customize icon, Asynchronously close, Asynchronously close on Promise, Custom semantic dom styling이다.

주요 props는 `title`, `description`, `onConfirm`, `onCancel`, `okText`, `cancelText`, `okType`, `disabled`, `icon`, `placement`다.

Semantic DOM은 `root`, `container`, `icon`, `arrow`, `title`, `content`다. Component Token은 `zIndexPopup` 1060이다. FAQ는 Tooltip FAQ를 함께 가리킨다.

## Progress

[Progress](https://ant.design/components/progress/)는 작업의 현재 진행을 보여 준다. 끝나기까지 오래 걸리는 동작에 쓴다.

공식 예는 Progress bar, Circular progress bar, Mini size, Dynamic, Custom text format, Dashboard, success segment, Stroke Linecap, Custom line gradient, Progress bar with steps 등이다.

주요 props는 `percent`, `status`, `type` (`line` \| `circle` \| `dashboard`), `showInfo`, `strokeColor`, `railColor`, `format`, `success`, `size`다. 예전 `trailColor`는 `railColor`다.

Semantic DOM은 `root`, `body`, `rail`, `track`, `indicator`다. Component Token은 `defaultColor`, `remainingColor`, `circleTextColor` 등이다.

## Result

[Result](https://ant.design/components/result/)는 여러 동작의 처리 결과를 알려 준다. 중요한 일의 결과를 사용자가 이어서 처리해야 하고 피드백이 복잡할 때 쓴다.

공식 예는 Success, Info, Warning, 403, 404, 500, Error, Custom icon, Custom semantic dom styling이다.

주요 props는 `status`, `title`, `subTitle`, `extra`, `icon`이다.

Semantic DOM은 `root`, `icon`, `title`, `subTitle`, `body`, `extra`다. Component Token은 `titleFontSize`, `subtitleFontSize`, `iconFontSize`, `extraMargin`이다.

## Skeleton

[Skeleton](https://ant.design/components/skeleton/)은 내용이 아직 없거나 불러오는 동안 자리를 보여 준다. 자원을 오래 불러올 때 쓴다.

공식 예는 Basic, Complex combination, Active Animation, Button/Avatar/Input/Image/Node, Contains sub component, List, Custom semantic dom styling이다.

주요 props는 `loading`, `active`, `avatar`, `title`, `paragraph`, `round`다. 하위 컴포넌트로 `Skeleton.Button`, `Skeleton.Avatar`, `Skeleton.Input`, `Skeleton.Image`, `Skeleton.Node`가 있다.

Semantic DOM은 `root`, `header`, `avatar`, `title`, `paragraph`, `section`이다. Component Token은 `gradientFromColor`, `titleHeight`, `paragraphLiHeight` 등이다.

## Spin

[Spin](https://ant.design/components/spin/)은 페이지나 구역의 로딩 상태를 보여 준다. 비동기 자료를 기다리거나 그리는 동안 쓴다.

공식 예는 Basic Usage, Size, Embedded mode, Customized description, Delay, Custom spinning indicator, Progress, Custom semantic dom styling, Fullscreen이다.

주요 props는 `spinning`, `size`, `delay`, `description`, `indicator`, `percent`, `fullscreen`이다. 예전 `tip`은 `description`이다.

Semantic DOM은 `root`, `section`, `indicator`, `description`, `container`다. Component Token은 `dotSize`, `dotSizeLG`, `dotSizeSM`, `contentHeight`다.

## Watermark

[Watermark](https://ant.design/components/watermark/)는 페이지에 글이나 무늬를 넣어 저작권을 표시한다.

공식 예는 Basic, Multi-line watermark, Image watermark, Custom configuration, Modal or Drawer다.

주요 props는 `content`, `image`, `width`, `height`, `rotate`, `gap`, `offset`, `font`, `zIndex`, `inherit`다. `inherit`이 참이면 Modal, Drawer 같은 팝업에도 워터마크를 넘긴다.

Watermark 페이지에는 Semantic DOM과 Component Token 표가 없다.

FAQ는 이미지 워터마크가 이상할 때의 처리와, 5.18.0부터 `overflow: hidden`이 붙는 이유를 적는다.

## 이 노트가 펼치지 않은 범위

각 페이지 공식 예의 전체 소스, Notification과 Drawer의 나머지 배치 값, Global Token 표는 공식 페이지에서 확인한다.
