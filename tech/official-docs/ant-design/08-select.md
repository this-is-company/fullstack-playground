# Select

확인일: 2027-01-02

공식 출처:

- https://ant.design/components/select/
- https://ant.design/components/overview/

[Select](https://ant.design/components/select/)는 선택지를 보여 주는 드롭다운이다. Overview의 Data Entry 묶음에 있다. 네이티브 `<select>`를 대신하는 선택 입력이다.

## 언제 쓰는가

- 선택지를 드롭다운으로 보여 줄 때
- 선택지가 다섯 개보다 적으면 [Radio](https://ant.design/components/radio/)를 권한다
- 입력하면서 고를 수 있는 입력창이 필요하면 [AutoComplete](https://ant.design/components/auto-complete/)를 본다

## 공식 예

### 기본

`options`에 `{ value, label }` 배열을 준다. 문서가 JSX로 Option을 나열하는 것보다 성능이 낫다고 적는다.

```tsx
import React from 'react';
import { Select, Space } from 'antd';

const handleChange = (value: string) => {
  console.log(`selected ${value}`);
};

const App: React.FC = () => (
  <Space wrap>
    <Select
      defaultValue="lucy"
      style={{ width: 120 }}
      onChange={handleChange}
      options={[
        { value: 'jack', label: 'Jack' },
        { value: 'lucy', label: 'Lucy' },
        { value: 'Yiminghe', label: 'yiminghe' },
        { value: 'disabled', label: 'Disabled', disabled: true },
      ]}
    />
    <Select
      defaultValue="lucy"
      style={{ width: 120 }}
      disabled
      options={[{ value: 'lucy', label: 'Lucy' }]}
    />
    <Select
      defaultValue="lucy"
      style={{ width: 120 }}
      loading
      options={[{ value: 'lucy', label: 'Lucy' }]}
    />
    <Select
      defaultValue="lucy"
      style={{ width: 120 }}
      allowClear
      options={[{ value: 'lucy', label: 'Lucy' }]}
      placeholder="select it"
    />
  </Space>
);

export default App;
```

### 검색

펼친 목록에서 선택지를 찾는다. `options`를 쓰면 `showSearch`의 `optionFilterProp`을 `label`로 둔다.

```tsx
import React from 'react';
import { Select } from 'antd';

const onChange = (value: string) => {
  console.log(`selected ${value}`);
};

const onSearch = (value: string) => {
  console.log('search:', value);
};

const App: React.FC = () => (
  <Select
    showSearch={{ optionFilterProp: 'label', onSearch }}
    placeholder="Select a person"
    onChange={onChange}
    options={[
      {
        value: 'jack',
        label: 'Jack',
      },
      {
        value: 'lucy',
        label: 'Lucy',
      },
      {
        value: 'tom',
        label: 'Tom',
      },
    ]}
  />
);

export default App;
```

### 다중 선택

기존 항목에서 여러 개를 고르려면 `mode="multiple"`을 쓴다.

```tsx
<Select
  mode="multiple"
  allowClear
  style={{ width: '100%' }}
  placeholder="Please select"
  defaultValue={['a10', 'c12']}
  onChange={handleChange}
  options={options}
/>
```

`mode="tags"`는 목록에 없는 값을 태그로 넣을 수 있다. `tokenSeparators`는 `tags` 또는 `multiple`에서 입력을 나누는 구분자다.

## 주요 props

드롭다운이 페이지와 함께 스크롤되거나, 다른 팝업 안에서 Select를 써야 하면 `getPopupContainer={triggerNode => triggerNode.parentElement}`로 팝업을 트리거 부모에 붙이라고 문서가 안내한다.

| 속성 | 설명 | 기본값 |
| --- | --- | --- |
| `options` | 선택지. `{ label, value }[]` | - |
| `value` | 현재 선택. 불변 배열로 다룸 | - |
| `defaultValue` | 처음 선택 | - |
| `onChange` | 선택하거나 입력 값이 바뀔 때 | - |
| `placeholder` | 자리 표시 | - |
| `disabled` | 비활성 | `false` |
| `loading` | 로딩 상태 | `false` |
| `allowClear` | 지우기 버튼 | `false` |
| `mode` | `multiple` \| `tags` | - |
| `showSearch` | 검색 가능 여부. boolean 또는 객체. 단일 선택의 기본은 `false`, multiple의 기본은 `true` | - |
| `size` | `large` \| `medium` \| `small` | `medium` |
| `variant` | `outlined` \| `borderless` \| `filled` \| `underlined` | `outlined` |
| `status` | `'error'` \| `'warning'` | - |
| `fieldNames` | label, value, options, groupLabel 필드 이름 | `{ label: 'label', value: 'value', options: 'options', groupLabel: 'label' }` |
| `labelInValue` | 값을 `{ value, label }`로 받음 | `false` |
| `maxCount` | multiple 또는 tags에서 고를 수 있는 최대 개수 | - |
| `maxTagCount` | 보여 줄 태그 수. `responsive`도 가능 | - |
| `notFoundContent` | 맞는 결과가 없을 때 | `No data` |
| `open` | 드롭다운이 열린 상태를 제어 | - |
| `onOpenChange` | 드롭다운이 열리거나 닫힐 때 | - |
| `onSelect` | 항목을 고를 때 | - |
| `onClear` | 지울 때 | - |
| `placement` | `bottomLeft` `bottomRight` `topLeft` `topRight` | `bottomLeft` |
| `popupMatchSelectWidth` | 팝업과 입력 너비를 맞출지 | `true` |
| `getPopupContainer` | 팝업을 붙일 부모 | `() => document.body` |
| `virtual` | `false`이면 가상 스크롤을 끔 | `true` |
| `listHeight` | 팝업 높이 | `256` |

`showSearch`를 객체로 줄 때 학습에 쓰는 필드는 다음과 같다.

| 속성 | 설명 | 기본값 |
| --- | --- | --- |
| `filterOption` | `true`이면 입력으로 거르고, 함수이면 그 함수로 거름 | `true` |
| `optionFilterProp` | 필터에 쓸 속성. `options`를 쓰면 `label`로 둠 | `value` |
| `onSearch` | 입력이 바뀔 때 | - |
| `searchValue` | 현재 검색 글자 | - |

예전에 쓰던 `filterOption`, `onSearch`, `optionFilterProp`는 API에서 `showSearch` 쪽으로 옮겨졌다고 표시되어 있다. 새 코드는 공식 Select with search field 예처럼 `showSearch={{ optionFilterProp: 'label', onSearch }}`를 쓴다.

Option을 JSX로 쓸 때의 Option props와 OptGroup props도 공식 페이지에 있다. `options`의 항목에는 `disabled`를 줄 수 있다. 기본 예가 그 사용을 보여 준다.

## 나머지 공식 예

공식 Select 페이지의 나머지 예는 Custom Search, Multi field search, multiple selection, Sizes, Custom dropdown options, Search with sort, Tags, Option Group, coordinate, Get value of selected item, Automatic tokenization, Search and Select Users, Custom dropdown, Variants, Big Data, Status, Placement, Max Count 등이다.

Option Group은 `options` 항목에 `options` 배열을 넣어 묶는다. Tags 예는 `mode="tags"`다. Big Data 예는 많은 선택지를 가상 스크롤로 보여 준다. Custom dropdown은 `popupRender`로 목록 아래에 내용을 더한다.

## Semantic DOM

`root`, `prefix`, `suffix`, `input`, `content`, `clear`, `item`, `itemContent`, `itemRemove`, `placeholder`, `popup.root`, `popup.list`, `popup.listItem`.

## Design Token

| 토큰 | 쓰임 | 기본값 |
| --- | --- | --- |
| `activeBorderColor` | 활성 테두리 | `#1677ff` |
| `hoverBorderColor` | hover 테두리 | `#4096ff` |
| `activeOutlineColor` | 활성 외곽선 | `rgba(5,145,255,0.1)` |
| `clearBg` | 지우기 버튼 배경 | `#ffffff` |
| `multipleItemBg` | 다중 선택 태그 배경 | `rgba(0,0,0,0.06)` |
| `multipleItemHeight` / `LG` / `SM` | 태그 높이 | 24 / 32 / 16 |

나머지 토큰 행은 공식 Select 페이지에서 확인한다.

## FAQ

- `tags`에서 같은 항목이 두 번 보이면 `label`과 `value`가 다른 경우다. `optionFilterProp`을 `label`로 둔다.
- `popupRender` 안을 눌러도 닫히게 하려면 `open`으로 제어한다.
- 팝업 안 클릭으로 닫히지 않게 하려면 포커스를 유지한다.
- 커스텀 Option 높이가 기본과 다르면 가상 스크롤이 깨질 수 있다.
- 접근성 검사의 `aria-` 경고는 Select를 연 뒤 다시 보거나 `aria-label`을 준다.
- 커스텀 태그의 닫기를 눌러 드롭다운이 열리면 그 요소에서 `mouseDown` 전파를 막는다.

## 이 노트가 펼치지 않은 범위

나머지 공식 예의 전체 소스, Option과 OptGroup props 전체, Select Methods, Global Token 표는 공식 Select 페이지에서 확인한다.
