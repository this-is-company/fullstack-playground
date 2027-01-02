# Modal

확인일: 2027-01-02

공식 출처:

- https://ant.design/components/modal/
- https://ant.design/components/overview/

[Modal](https://ant.design/components/modal/)은 제목, 내용, 동작 버튼이 있는 모달 대화상자다. Overview의 Feedback 묶음에 있다.

## 언제 쓰는가

사용자가 애플리케이션과 상호작용해야 하지만, 새 페이지로 옮기지 않고 현재 작업 흐름을 유지해야 할 때 쓴다. 현재 페이지 위에 떠 있는 층을 만들어 피드백을 받거나 정보를 보여 준다.

단순한 확인 대화상자가 필요하면 [`App.useApp`](https://ant.design/components/app/) hooks를 쓸 수 있다고 문서가 안내한다.

## 공식 예

### 기본

`open`으로 보이거나 숨긴다. OK는 `onOk`, 취소·마스크·닫기 버튼은 `onCancel`로 받는다.

```tsx
import React, { useState } from 'react';
import { Button, Modal } from 'antd';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <Button type="primary" onClick={showModal}>
        Open Modal
      </Button>
      <Modal
        title="Basic Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
      </Modal>
    </>
  );
};

export default App;
```

### 비동기로 닫기

OK를 누른 뒤 제출처럼 시간이 걸리면 `confirmLoading`을 켜 두고, 끝난 뒤 `open`을 `false`로 바꾼다.

```tsx
const handleOk = () => {
  setModalText('The modal will be closed after two seconds');
  setConfirmLoading(true);
  setTimeout(() => {
    setOpen(false);
    setConfirmLoading(false);
  }, 2000);
};

<Modal
  title="Title"
  open={open}
  onOk={handleOk}
  confirmLoading={confirmLoading}
  onCancel={handleCancel}
>
  <p>{modalText}</p>
</Modal>
```

위 조각은 공식 Asynchronously close 예의 핵심이다.

### 정적 메서드

내용의 성격에 따라 다섯 메서드가 있다.

- `Modal.info`
- `Modal.success`
- `Modal.error`
- `Modal.warning`
- `Modal.confirm`

```tsx
import React from 'react';
import { Button, Modal, Space } from 'antd';

const info = () => {
  Modal.info({
    title: 'This is a notification message',
    content: (
      <div>
        <p>some messages...some messages...</p>
        <p>some messages...some messages...</p>
      </div>
    ),
    onOk() {},
  });
};

const App: React.FC = () => (
  <Space wrap>
    <Button onClick={info}>Info</Button>
  </Space>
);

export default App;
```

정적 메서드는 `ConfigProvider`가 준 Context를 쓰지 못한다. `layer`를 켜면 스타일 오류가 날 수도 있다. 문서는 hooks 방식이나 `App`이 제공하는 인스턴스를 먼저 쓰라고 한다. `Modal.useModal()`은 모달 엔티티와 `contextHolder`를 돌려준다. `contextHolder`를 화면에 넣어야 context를 읽는다.

`Modal.method()`는 참조를 반환한다. `update`로 내용을 바꾸고 `destroy`로 닫을 수 있다. `Modal.destroyAll()`은 확인 대화상자(`Modal.confirm|success|info|error|warning`)를 모두 없앤다. 라우트가 바뀔 때 쓸 수 있다.

## Modal의 주요 props

| 속성 | 설명 | 기본값 |
| --- | --- | --- |
| `open` | 대화상자가 보이는지 | `false` |
| `title` | 제목 | - |
| `onOk` | OK 버튼을 누를 때 | - |
| `onCancel` | 마스크, 오른쪽 위 닫기, Cancel을 누를 때 | - |
| `okText` | OK 버튼 글자 | `OK` |
| `cancelText` | Cancel 버튼 글자 | `Cancel` |
| `okType` | OK 버튼의 `type` | `primary` |
| `confirmLoading` | OK 버튼에 로딩 표시 | `false` |
| `footer` | 바닥. 기본 버튼이 필요 없으면 `footer={null}` | OK와 Cancel 버튼 |
| `centered` | 가운데 배치 | `false` |
| `width` | 너비. 문자열, 숫자, Breakpoint | `520` |
| `closable` | 오른쪽 위 닫기 버튼 | `true` |
| `mask` | 마스크. boolean 또는 `{ enabled, blur, closable }` | `true` |
| `keyboard` | Esc로 닫기 | `true` |
| `destroyOnHidden` | 닫을 때 자식을 언마운트. 5.25.0 | `false` |
| `afterClose` | 완전히 닫힌 뒤 | - |
| `getContainer` | 마운트 노드 | `document.body` |
| `zIndex` | `z-index` | `1000` |
| `loading` | 스켈레톤 표시. 5.18.0 | - |

문서는 Modal 상태가 기본적으로 컴포넌트 생명주기 동안 유지된다고 적는다. 열 때마다 새 상태로 열려면 `destroyOnHidden`을 켠다. Modal 안의 Form은 `destroyOnHidden`을 켜도 필드 값이 지워지지 않을 수 있다. 그때는 `<Form preserve={false} />`를 쓴다.

`destroyOnClose`는 `destroyOnHidden`으로 바뀌었다. 마스크를 눌러 닫는 설정은 `maskClosable` 대신 `mask.closable`을 쓴다.

## 나머지 공식 예

공식 Modal 페이지의 나머지 예는 Customized Footer, mask, Loading, Customized Footer render function, Use hooks to get context, Internationalization, Manual to update destroy, To customize the position of modal, Customize footer buttons props, Custom modal content render 등이다.

hooks 예는 `Modal.useModal()`이 돌려주는 `modal.confirm`과 `contextHolder`를 쓴다. 위치 예는 `style`이나 `centered`로 대화상자 자리를 바꾼다. 국제화 예는 `okText`, `cancelText`를 바꾼다.

## Semantic DOM

`root`, `mask`, `wrapper`, `container`, `header`, `title`, `body`, `footer`, `close`.

## Design Token

| 토큰 | 쓰임 | 기본값 |
| --- | --- | --- |
| `contentBg` | 내용 배경 | `#ffffff` |
| `headerBg` | 헤더 배경 | `transparent` |
| `footerBg` | 바닥 배경 | `transparent` |
| `titleColor` | 제목 색 | `rgba(0,0,0,0.88)` |
| `titleFontSize` | 제목 크기 | 16 |
| `titleLineHeight` | 제목 줄 높이 | 1.5 |

## FAQ

- 닫힌 뒤에도 내용이 바로 바뀌지 않는 것은 닫힐 때 내용이 튀지 않게 memo하기 때문이다. Modal 안 Form은 `resetFields`로 초기값을 다시 맞출 수 있다.
- `Modal.xxx` 안에서는 context, redux, ConfigProvider의 `locale`과 `prefixCls`를 읽지 못한다. `Modal.useModal`이나 `App.useApp`을 쓴다.
- 정적 메서드의 `prefixCls`는 `ConfigProvider.config`로 정한다.

## 이 노트가 펼치지 않은 범위

나머지 공식 예의 전체 소스, ClosableType의 모든 필드, Global Token 표는 공식 Modal 페이지에서 확인한다.
