# Data Entry 컴포넌트

확인일: 2027-01-02

공식 출처:

- https://ant.design/components/auto-complete/
- https://ant.design/components/cascader/
- https://ant.design/components/checkbox/
- https://ant.design/components/color-picker/
- https://ant.design/components/date-picker/
- https://ant.design/components/input-number/
- https://ant.design/components/mentions/
- https://ant.design/components/radio/
- https://ant.design/components/rate/
- https://ant.design/components/slider/
- https://ant.design/components/switch/
- https://ant.design/components/time-picker/
- https://ant.design/components/transfer/
- https://ant.design/components/tree-select/
- https://ant.design/components/upload/
- https://ant.design/components/overview/

Overview의 Data Entry 묶음에서 Form, Input, Select는 앞 노트에 있다. 이 노트는 나머지 입력 컴포넌트를 다룬다. 날짜 라이브러리를 바꾸는 방법은 [20-css-ssr-i18n.md](20-css-ssr-i18n.md)에 있다.

## AutoComplete

[AutoComplete](https://ant.design/components/auto-complete/)는 입력하면서 후보를 보여 준다. 선택 상자보다 입력창이 필요할 때 쓴다.

공식 예는 Basic Usage, Customized, Customize Input Component, Non-case-sensitive AutoComplete, Lookup-Patterns, Status, Variants, Customize clear button, Custom semantic dom styling이다.

주요 props는 `options`, `value`, `onChange`, `onSearch`, `allowClear`, `backfill`, `disabled`, `popupMatchSelectWidth`다. 예전 `dataSource`는 `options`로 바뀌었다.

Semantic DOM은 `root`, `prefix`, `input`, `content`, `clear`, `placeholder`, `popup.root`, `popup.list`, `popup.listItem`이다. Component Token은 Select와 같은 계열이며, 예를 들어 `optionSelectedBg`는 `#e6f4ff`, `zIndexPopup`은 1050이다.

FAQ는 제어 모드에서 한글 조합 입력과 `onSearch`가 잘 안 맞을 수 있고, `options`가 비어 있으면 제어된 열린 상태에서도 목록이 안 나온다고 적는다.

## Cascader

[Cascader](https://ant.design/components/cascader/)는 이어진 자료를 고르는 상자다. 시·도·구, 회사 단계, 분류처럼 연관된 선택에 쓴다.

공식 예는 Basic, Default value, Custom trigger, Hover, Disabled option, Change on select, Multiple, ShowCheckedStrategy, Size, Custom render, Search, Load Options Lazily 등이다.

```tsx
<Cascader options={options} onChange={onChange} placeholder="Please select" />
```

주요 props는 `options`, `value`, `onChange`, `changeOnSelect`, `multiple`, `showSearch`, `loadData`, `displayRender`, `fieldNames`, `expandTrigger`다.

Semantic DOM은 `root`, `prefix`, `suffix`, `input`, `content`, `clear`, `item`, `placeholder`, `popup.root`, `popup.list`, `popup.listItem`이다. Component Token은 `controlWidth` 184, `controlItemWidth` 111, `optionSelectedBg` `#e6f4ff` 등이다.

## Checkbox

[Checkbox](https://ant.design/components/checkbox/)는 여러 선택지에서 값을 고른다. 여러 값을 고를 때 쓴다.

공식 예는 Basic, Disabled, Controlled Checkbox, Checkbox Group, Check all, Use with Grid, Custom semantic dom styling이다.

주요 props는 `checked`, `defaultChecked`, `disabled`, `indeterminate`, `onChange`다. 묶음은 `Checkbox.Group`의 `options`와 `value`를 쓴다. Form 안에서는 `valuePropName="checked"`를 준다.

Semantic DOM은 `root`, `icon`, `label`이다. Group은 `root`, `item`, `itemIcon`, `itemLabel`이다. Component Token 표는 없다.

FAQ는 Form.Item 안에서 값이 안 묶이면 `checked`를 쓰는지 확인하라고 적는다.

## ColorPicker

[ColorPicker](https://ant.design/components/color-picker/)는 사용자가 색을 고를 때 쓴다.

공식 예는 Basic Usage, Trigger size, controlled mode, Line Gradient, Rendering Trigger Text, Disable, Disabled Alpha, Clear Color, Custom Trigger, Color Format, Preset Colors 등이다.

주요 props는 `value`, `defaultValue`, `onChange`, `format`, `disabledAlpha`, `allowClear`, `presets`, `mode`다. `mode`는 단색과 그라데이션을 고른다.

Semantic DOM은 `root`, `body`, `content`, `popup.root` 등이다. Component Token 표는 없다.

FAQ는 색 값을 대입할 때 생기는 질문을 다룬다.

## DatePicker

[DatePicker](https://ant.design/components/date-picker/)는 날짜를 고르거나 입력한다. 입력칸을 누르면 달력이 나온다.

공식 예는 Basic, Range Picker, Multiple, Need Confirm, Switchable picker, Date Format, Choose Time, Mask Format, Limit Date Range, Disabled, Disabled Date & Time, Allow Empty 등이다.

주요 props는 `value`, `onChange`, `picker` (`date` \| `week` \| `month` \| `quarter` \| `year`), `format`, `showTime`, `disabledDate`, `allowClear`, `needConfirm`, `multiple`이다. 기간은 `DatePicker.RangePicker`다.

Semantic DOM은 `root`, `input`, `prefix`, `suffix`, `popup`, `popup.item` 등이다. Component Token은 입력 활성 색과 칸 크기 등이다.

FAQ는 `mode`가 YearPicker와 같지 않다는 점, 사용자 정의 날짜 라이브러리, dayjs locale, 주의 시작 요일, `disabledDate`와 `disabledTime`을 다룬다.

## InputNumber

[InputNumber](https://ant.design/components/input-number/)는 범위 안의 숫자를 마우스나 키보드로 넣는다. 숫자 값이 필요할 때 쓴다.

공식 예는 Basic, Sizes, Disabled, Allow clear, High precision decimals, Formatter, Keyboard, Wheel, Variants, Spinner, Out of range, Prefix / Suffix 등이다.

주요 props는 `value`, `onChange`, `min`, `max`, `step`, `precision`, `formatter`, `parser`, `controls`, `changeOnWheel`, `keyboard`다. 예전 `addonBefore`는 `Space.Compact`를 쓴다.

Semantic DOM은 `root`, `input`, `prefix`, `suffix`, `action`, `actions`, `clear`다. Component Token은 `controlWidth` 90, `handleWidth` 22, `activeBorderColor` `#1677ff` 등이다.

FAQ는 제어 모드에서 값이 `min`/`max`를 넘을 수 있는 이유, `min`/`max`를 바꿔도 `onChange`가 안 나는 이유, `onBlur`에서 값이 기대와 다른 이유, `changeOnWheel`을 다룬다.

## Mentions

[Mentions](https://ant.design/components/mentions/)는 입력 중에 사람이나 사물을 언급할 때 쓴다.

공식 예는 Basic, Size, Variants, Asynchronous loading, With Form, Customize Trigger Token, disabled or readOnly, Placement, Customize Popup, With clear icon, autoSize, Status 등이다.

주요 props는 `options`, `prefix`, `onSearch`, `onSelect`, `filterOption`, `placement`, `loading`, `notFoundContent`다. 예전 `Mentions.Option`은 `options`로 바뀌었다.

Semantic DOM은 `root`, `textarea`, `popup`, `suffix`다. Component Token은 입력 활성 색 등이다.

## Radio

[Radio](https://ant.design/components/radio/)는 여러 선택지에서 상태 하나를 고른다. Select 문서도 선택지가 다섯보다 적으면 Radio를 권한다.

공식 예는 Basic, disabled, Radio Group, Vertical Radio.Group, Block Radio.Group, radio style, Size, Solid radio button, Custom semantic dom styling 등이다.

주요 props는 `checked`, `value`, `disabled`다. `Radio.Group`은 `options`, `value`, `onChange`, `optionType`, `buttonStyle`을 받는다. Form에서는 Checkbox와 같이 `checked`를 값으로 쓴다.

Semantic DOM은 `root`, `icon`, `label`이다. Group은 `root`, `item` 등이다. Component Token은 버튼형 라디오의 배경과 글자색이다.

## Rate

[Rate](https://ant.design/components/rate/)는 평가를 보여 주고 고른다.

공식 예는 Basic, Sizes, Half star, Show copywriting, Read only, Clear star, Other Character, Customize character다.

주요 props는 `value`, `defaultValue`, `count`, `allowHalf`, `allowClear`, `disabled`, `character`, `tooltips`, `onChange`다.

Rate 페이지에는 Semantic DOM 절이 없다. Component Token은 `starColor`, `starSize`, `starBg` 등이다.

## Slider

[Slider](https://ant.design/components/slider/)는 범위 안의 현재 값과 구간을 보여 주고 고른다.

공식 예는 Basic, Slider with InputNumber, Slider with icon, Customize tooltip, Event, Graduated slider, Vertical, Control visibility of Tooltip, Reverse, Draggable track, Multiple handles, Dynamic edit nodes 등이다.

주요 props는 `min`, `max`, `step`, `value`, `range`, `marks`, `dots`, `disabled`, `tooltip`, `onChange`, `onChangeComplete`, `orientation`이다. 예전 `tipFormatter`는 `tooltip.formatter`로 바뀌었다.

Semantic DOM은 `root`, `rail`, `track`, `tracks`, `handle`이다. Component Token은 손잡이 크기와 색이다.

## Switch

[Switch](https://ant.design/components/switch/)는 두 상태, 켜짐과 꺼짐을 나타낸다.

공식 예는 Basic, Disabled, Text & icon, Two sizes, Loading, Custom semantic dom styling이다.

주요 props는 `checked`, `defaultChecked`, `disabled`, `loading`, `size`, `checkedChildren`, `unCheckedChildren`, `onChange`다. Form에서는 `valuePropName="checked"`를 준다.

Semantic DOM은 `root`, `content`, `indicator`다. Component Token은 `handleSize`, `trackHeight` 등이다.

FAQ는 Form.Item에서 값이 안 묶이면 `checked`를 쓰는지 확인하라고 적는다.

## TimePicker

[TimePicker](https://ant.design/components/time-picker/)는 시간을 고르거나 입력한다. 입력칸을 누르면 시간 패널이 나온다.

공식 예는 Basic, Under Control, Three Sizes, Need Confirm, disabled, Hour and minute, interval option, Addon, 12 hours, Change on scroll, Time Range Picker, Variants 등이다.

주요 props는 `value`, `onChange`, `format`, `use12Hours`, `hourStep`, `minuteStep`, `secondStep`, `disabledTime`, `needConfirm`, `changeOnScroll`다. 기간은 `TimePicker.RangePicker`다. 예전 `addon`은 `renderExtraFooter`다.

Semantic DOM은 DatePicker와 비슷하게 `root`, `input`, `popup`이다. Component Token도 DatePicker와 같은 계열이다.

FAQ는 사용자 정의 날짜 라이브러리로 TimePicker를 쓰는 방법을 [Use custom date library](https://ant.design/docs/react/use-custom-date-library/)로 안내한다.

## Transfer

[Transfer](https://ant.design/components/transfer/)는 두 칸 사이에서 여러 항목을 옮기는 선택 상자다.

공식 예는 Basic, One Way, Search, Advanced, Custom datasource, Custom Actions, Pagination, Table Transfer, Tree Transfer, Status, Custom semantic dom styling이다.

Transfer는 제어 컴포넌트이며 비제어 모드는 없다. 주요 props는 `dataSource`, `targetKeys`, `selectedKeys`, `onChange`, `render`, `showSearch`, `oneWay`, `pagination`, `actions`, `disabled`다. 예전 `operations`는 `actions`다.

Semantic DOM은 원본·대상의 `section`, `header`, `list`, `item`과 `actions`다. Component Token은 `listWidth`, `listHeight`, `itemHeight` 등이다.

FAQ는 원격 서버에서 자료를 받아 보여 주는 방법을 적는다.

## TreeSelect

[TreeSelect](https://ant.design/components/tree-select/)는 Select와 비슷하지만 값이 나무 구조다. 계층이 있는 자료를 고를 때 쓴다.

공식 예는 Basic, Multiple Selection, Generate from tree data, Checkable, Asynchronous loading, Show Tree Line, Placement, Variants, Status, Max Count, Prefix and Suffix, Custom semantic dom styling이다.

주요 props는 `treeData`, `value`, `onChange`, `treeCheckable`, `showSearch`, `loadData`, `fieldNames`, `treeDefaultExpandAll`, `multiple`, `labelInValue`다.

Semantic DOM은 `root`, `input`, `popup.root`, `popup.item` 등이다. Component Token은 `indentSize`, `nodeSelectedBg`, `titleHeight` 등이다.

FAQ는 `onChange`에서 부모 노드를 얻는 방법, 커스텀 항목 높이로 스크롤이 깨지는 경우, 검색 중 `loadData`가 안 불리는 경우, 팝업 가로 스크롤을 다룬다.

## Upload

[Upload](https://ant.design/components/upload/)는 파일을 고르거나 끌어다 올린다.

공식 예는 Upload by clicking, Avatar, Default Files, Pictures Wall, Drag and Drop, Paste, Upload directory, Upload manually, Upload png file only, Pictures with list style 등이다.

```tsx
<Upload action="https://example.com/upload">
  <Button>Click to Upload</Button>
</Upload>
```

주요 props는 `action`, `fileList`, `defaultFileList`, `onChange`, `beforeUpload`, `customRequest`, `accept`, `multiple`, `directory`, `listType`, `maxCount`, `disabled`다. `beforeUpload`가 `false`나 거절된 Promise를 반환하면 올리지 않는다.

Semantic DOM은 `root`, `list`, `item`, `trigger`다. Component Token은 `actionsColor`, `pictureCardSize`다.

FAQ는 서버 구현, 다운로드 링크, `customRequest`, 제어 `fileList`의 상태 갱신, `onChange`가 File과 `{ originFileObj }`를 섞어 주는 이유, Chrome 파일 선택, Safari 폴더 업로드를 다룬다.

## 이 노트가 펼치지 않은 범위

각 페이지 공식 예의 전체 소스, DatePicker와 TimePicker의 패널 커스터마이즈 전체, Upload의 서버 응답 형식 세부는 공식 페이지에서 확인한다.
