# Form

확인일: 2027-01-02

공식 출처:

- https://ant.design/components/form/
- https://ant.design/components/overview/

[Form](https://ant.design/components/form/)은 데이터 영역을 관리하는 고성능 폼 컴포넌트다. 입력, 검증, 그에 맞는 스타일을 포함한다. Overview의 Data Entry 묶음에 있다.

## 언제 쓰는가

- 정보를 모으거나 항목을 만들 때
- 필드를 규칙에 따라 검증할 때

## 기본 사용

기본 예는 레이아웃, 초기값, 검증, 제출을 한 폼에 둔다. `Form.Item`의 `name`이 필드 이름이고, `rules`가 검증 규칙이다. 제출 버튼은 `htmlType="submit"`인 Button이다.

```tsx
import React from 'react';
import type { FormProps } from 'antd';
import { Button, Checkbox, Form, Input } from 'antd';

type FieldType = {
  username?: string;
  password?: string;
  remember?: string;
};

const onFinish: FormProps<FieldType>['onFinish'] = (values) => {
  console.log('Success:', values);
};

const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (errorInfo) => {
  console.log('Failed:', errorInfo);
};

const App: React.FC = () => (
  <Form
    name="basic"
    labelCol={{ span: 8 }}
    wrapperCol={{ span: 16 }}
    style={{ maxWidth: 600 }}
    initialValues={{ remember: true }}
    onFinish={onFinish}
    onFinishFailed={onFinishFailed}
    autoComplete="off"
  >
    <Form.Item<FieldType>
      label="Username"
      name="username"
      rules={[{ required: true, message: 'Please input your username!' }]}
    >
      <Input />
    </Form.Item>

    <Form.Item<FieldType>
      label="Password"
      name="password"
      rules={[{ required: true, message: 'Please input your password!' }]}
    >
      <Input.Password />
    </Form.Item>

    <Form.Item<FieldType> name="remember" valuePropName="checked" label={null}>
      <Checkbox>Remember me</Checkbox>
    </Form.Item>

    <Form.Item label={null}>
      <Button type="primary" htmlType="submit">
        Submit
      </Button>
    </Form.Item>
  </Form>
);

export default App;
```

Checkbox처럼 값이 `value`가 아닌 컨트롤은 `valuePropName`을 바꾼다. 위 예에서는 `checked`다.

## Form.Item이 값을 다루는 방식

`name`이 있는 `Form.Item`으로 감싸면, 자식 컨트롤에 `value`(또는 `valuePropName`이 정한 속성)와 `onChange`(또는 `trigger`가 정한 속성)가 붙는다. 데이터 흐름은 Form이 맡는다. 문서는 다음을 지키라고 적는다.

1. 각 컨트롤의 `onChange`로 데이터를 모으지 않는다. Form의 `onValuesChange`를 쓴다. `onChange`를 듣는 것은 가능하다.
2. 각 컨트롤의 `value`나 `defaultValue`로 값을 넣지 않는다. 기본값은 Form의 `initialValues`로 둔다. `initialValues`는 `setState`로 나중에 바꿔도 반영되지 않으므로, 그때는 `setFieldsValue`를 쓴다.
3. 값을 코드로 바꿀 때는 `setState` 대신 `form.setFieldsValue`를 쓴다.

## Form.useForm

함수 컴포넌트에서는 `Form.useForm`으로 폼 인스턴스를 만든다. 클래스 컴포넌트에서는 `ref`로 받을 수 있다고 문서가 안내한다.

```tsx
const [form] = Form.useForm();

const onReset = () => {
  form.resetFields();
};

const onFill = () => {
  form.setFieldsValue({ note: 'Hello world!', gender: 'male' });
};
```

공식 Form methods 예는 이 인스턴스를 `<Form form={form} ...>`에 넘기고, Select 값이 바뀔 때 `form.setFieldsValue`로 다른 필드를 채운다.

## Form의 주요 props

네이티브 form의 props도 받지만 `onSubmit`은 받지 않는다.

| 속성 | 설명 | 기본값 |
| --- | --- | --- |
| `form` | `Form.useForm()`이 만든 인스턴스. 없으면 자동 생성 | - |
| `name` | 폼 이름. 필드 `id`의 접두 | - |
| `layout` | `horizontal` \| `vertical` \| `inline`. `horizontal`은 뷰포트 너비 `575px` 이하에서 라벨을 컨트롤 위에 쌓음 | `horizontal` |
| `labelCol` | 라벨 레이아웃. `<Col>`처럼 `{ span, offset }` | - |
| `wrapperCol` | 입력 컨트롤 레이아웃. `labelCol`과 같음 | - |
| `labelAlign` | 라벨 정렬. `start` \| `end` | `end` |
| `initialValues` | 초기화나 reset 때의 값 | - |
| `disabled` | 폼 안 antd 컴포넌트를 비활성 | `false` |
| `size` | 필드 컴포넌트 크기. `small` \| `medium` \| `large` | - |
| `variant` | 폼 안 컴포넌트 variant | `outlined` |
| `colon` | Form.Item 라벨 뒤 콜론의 기본값. `horizontal`에서만 적용 | `true` |
| `requiredMark` | 필수 표시. boolean, `optional`, 또는 렌더 함수 | `true` |
| `preserve` | 필드가 사라져도 값을 유지. `getFieldsValue(true)`로 읽을 수 있음 | `true` |
| `validateTrigger` | 필드 검증 시점 | `onChange` |
| `scrollToFirstError` | 제출 실패 시 첫 실패 필드로 스크롤 | `false` |
| `onFinish` | 제출하고 검증에 성공한 뒤 | - |
| `onFinishFailed` | 제출하고 검증에 실패한 뒤 | - |
| `onValuesChange` | 값이 바뀔 때 | - |
| `onFieldsChange` | 필드가 갱신될 때 | - |
| `validateMessages` | 검증 메시지 템플릿 | - |

`validateMessages`는 Form에 직접 주거나, ConfigProvider의 `form={{ validateMessages }}`로 전역 설정할 수 있다.

## Form.Item의 주요 props

Form.Item은 양방향 바인딩, 검증, 레이아웃을 맡는 필드 컴포넌트다.

| 속성 | 설명 | 기본값 |
| --- | --- | --- |
| `name` | 필드 이름. 배열도 지원 | - |
| `label` | 라벨. 라벨은 없고 콜론 정렬만 필요하면 `null` | - |
| `rules` | 검증 규칙 | - |
| `required` | 필수 스타일. 없으면 검증 규칙에서 만들어짐 | - |
| `initialValue` | 필드 기본값. Form의 `initialValues`와 충돌하면 Form이 우선 | - |
| `valuePropName` | 자식의 값 속성. Switch나 Checkbox는 `checked` | `value` |
| `trigger` | 자식 값을 모으는 시점 | `onChange` |
| `validateTrigger` | 자식 값을 검증하는 시점 | `onChange` |
| `dependencies` | 의존 필드. 앞 필드가 바뀌면 이 필드를 다시 검증 | - |
| `shouldUpdate` | 커스텀 갱신. `true`이거나 비교 함수 | `false` |
| `noStyle` | 스타일 없이 필드 제어만 함 | `false` |
| `help` | 안내 문구. 없으면 검증 규칙이 만듦 | - |
| `extra` | 추가 안내. 오류와 안내를 함께 보일 때 | - |
| `hidden` | 숨김. 값은 모으고 검증함 | `false` |
| `tooltip` | 라벨 옆 툴팁 | - |
| `colon` | 라벨 뒤 `:` 표시 | `true` |

`dependencies`는 비밀번호와 비밀번호 확인처럼 필드끼리 의존할 때 쓴다. `shouldUpdate`와 함께 쓰지 말라고 문서가 적는다. 갱신 로직이 충돌할 수 있기 때문이다.

## FormInstance에서 자주 쓰는 메서드

| 이름 | 설명 |
| --- | --- |
| `getFieldValue` | 필드 이름으로 값 읽기 |
| `getFieldsValue` | 여러 필드 값 읽기. 기본은 마운트된 필드. `getFieldsValue(true)`는 모든 값 |
| `setFieldsValue` | 여러 필드 값 설정. 검증 메시지를 지움 |
| `setFieldValue` | 한 필드 값 설정 |
| `resetFields` | `initialValues`로 되돌림 |
| `submit` | 제출 버튼을 누른 것과 같음 |
| `validateFields` | 필드 검증. Promise를 반환 |
| `scrollToField` | 필드로 스크롤 |

관련 Hook으로 `Form.useForm`, `Form.useFormInstance`, `Form.useWatch`, `Form.Item.useStatus`가 있다.

목록을 동적으로 늘리는 입력은 `Form.List`를 쓴다. 이 노트의 기본 범위는 고정 필드 폼이다.

## 나머지 공식 예

공식 Form 페이지의 나머지 예는 레이아웃, 동적 필드, 업무 폼, 검증으로 나뉜다.

- Form Layout, Form mix layout, Form disabled, Form variants, Required style, Form size, label can wrap, No block rule
- Watch Hooks, Validate Trigger, Validate Only, Path Prefix
- Dynamic Form Item, Dynamic Form nest Items, Drag sorting, Complex Dynamic Form Item, Nest
- complex form control, Customized Form Controls, Store Form Data into Upper Component, Control between forms
- Inline Login Form, Login Form, Registration, Advanced search, Form in Modal to Create, Time-related Controls, Handle Form Data Manually
- Customized Validation, Dynamic Rules, Dependencies, getValueProps + normalize, Slide to error field, Other Form Controls
- Custom semantic dom styling

`Form.List`는 `fields`, `operation.add`, `operation.remove`로 목록 필드를 늘리고 줄인다. 오류는 `Form.ErrorList`로 보여 준다. 여러 폼을 묶을 때는 `Form.Provider`의 `onFormFinish`를 쓴다.

로그인 폼의 공식 차이는 아이콘 prefix가 있는 Input과 `htmlType="submit"` 버튼이다. Modal 안의 폼 예는 대화상자가 열릴 때 필드를 채운다.

## Semantic DOM

Form의 Semantic DOM은 `root`, `label`, `content`, `help`, `helpItem`, `extra`다.

## Design Token

| 토큰 | 쓰임 | 기본값 |
| --- | --- | --- |
| `itemMarginBottom` | 항목 아래 여백 | 24 |
| `inlineItemMarginBottom` | inline 항목 아래 여백 | 0 |
| `labelColor` | 라벨 색 | `rgba(0,0,0,0.88)` |
| `labelFontSize` | 라벨 글자 크기 | 14 |
| `labelHeight` | 라벨 높이 | 32 |
| `labelRequiredMarkColor` | 필수 표시 색 | `#ff4d4f` |
| `labelColonMarginInlineStart` | 콜론 앞 여백 | 2 |
| `labelColonMarginInlineEnd` | 콜론 뒤 여백 | 8 |
| `verticalLabelPadding` | vertical 라벨 여백 | `0 0 8px` |
| `verticalLabelMargin` | vertical 라벨 마진 | 0 |

## FAQ

- Segmented는 데이터 표시 컴포넌트로 설계되어 Form의 `disabled`로 꺼지지 않는다. 동작이 Tabs에 가깝다.
- Switch, Checkbox는 값이 `value`가 아니므로 `valuePropName="checked"`를 준다.
- `name`이 배열이면 중첩 경로로 값을 채운다.
- Modal 안에서 `useForm` 경고가 나면 Modal이 열리기 전 필드가 없기 때문이다. `form`을 넘겼는지 확인하고, 필요하면 Modal의 미리 렌더를 쓴다.
- Form.Item 안의 `defaultValue`는 동작하지 않는다. Form의 `initialValues`를 쓴다.
- 첫 렌더에서 Form `ref`를 부를 수 없는 것은 ref가 마운트된 뒤에 붙기 때문이다.
- `resetFields`는 필드 아래 컴포넌트를 다시 마운트해 커스텀 상태를 지운다.
- 기본값은 Form `initialValues`가 Item `initialValue`보다 우선한다.
- 첫 렌더의 `getFieldsValue()`는 아직 모이지 않은 값을 빼므로, 모두 읽으려면 `getFieldsValue(true)`를 쓴다.
- `setFieldsValue`로 `undefined`를 주면 비제어로 바뀌어 화면 값이 안 바뀔 수 있다.
- `rules`가 있으면 `onFieldsChange`가 검증 때문에 여러 번 호출된다.
- Form.List는 render props라 `label`을 직접 갖지 않는다. 오류는 ErrorList로 보여 준다.
- Form.List 필드에 `dependencies`를 쓰려면 경로에 List의 `name`을 넣는다. 예: `['users', 0, 'name']`.
- `normalize`는 비동기를 지원하지 않는다.
- 커스텀 컨트롤이 ref를 지원하지 않으면 스크롤이 안 될 수 있다. Form은 `id`로 요소를 찾는다.
- `setFieldsValue`는 `onFieldsChange`, `onValuesChange`를 호출하지 않는다. 사용자 입력만 그 이벤트를 낸다.
- `dependencies`는 사용자 입력으로 앞 필드가 바뀔 때 다시 검증한다.
- Form.Item의 자식을 한 겹 더 감싸면 `value`와 `onChange`가 실제 컨트롤에 닿지 않는다.
- 라벨을 누르면 연결된 컨트롤이 반응할 수 있다.

## 이 노트가 펼치지 않은 범위

나머지 공식 예의 전체 소스, Rule 인터페이스의 모든 필드, Global Token 표는 공식 Form 페이지에서 확인한다.
