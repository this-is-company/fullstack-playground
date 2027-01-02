# Table

확인일: 2027-01-02

공식 출처:

- https://ant.design/components/table/
- https://ant.design/components/overview/

[Table](https://ant.design/components/table/)은 행으로 데이터를 보여 주는 표다. Overview의 Data Display 묶음에 있다.

## 언제 쓰는가

- 구조화된 데이터 모음을 보여 줄 때
- 데이터를 정렬, 검색, 페이지 나누기, 필터할 때

## 어떻게 쓰는가

Table의 `dataSource`에 데이터 배열을 넣고, `columns`로 열을 설명한다. 공식 How To Use는 다음과 같다.

```jsx
const dataSource = [
  {
    key: '1',
    name: 'Mike',
    age: 32,
    address: '10 Downing Street',
  },
  {
    key: '2',
    name: 'John',
    age: 42,
    address: '10 Downing Street',
  },
];

const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Age',
    dataIndex: 'age',
    key: 'age',
  },
  {
    title: 'Address',
    dataIndex: 'address',
    key: 'address',
  },
];

<Table dataSource={dataSource} columns={columns} />;
```

각 행에는 고유한 `key`가 필요하다. `rowKey`의 기본값은 `key`다. 데이터에 `key`가 없으면 `rowKey`에 필드 이름이나 함수를 준다.

열의 `dataIndex`는 레코드에서 보여 줄 필드다. 중첩 경로는 문자열 배열로 줄 수 있다. 셀을 직접 그리려면 `render`를 쓴다. `render`는 `(value, record, index)`를 받고 ReactNode를 반환한다.

## 공식 예

Basic Usage는 동작 열이 있는 표다. Tags 열은 배열을 Tag로 그리고, Action 열은 그 행의 `name`을 쓴다.

```tsx
import React from 'react';
import { Flex, Space, Table, Tag } from 'antd';
import type { TableProps } from 'antd';

interface DataType {
  key: string;
  name: string;
  age: number;
  address: string;
  tags: string[];
}

const columns: TableProps<DataType>['columns'] = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
    render: (text) => <a>{text}</a>,
  },
  {
    title: 'Age',
    dataIndex: 'age',
    key: 'age',
  },
  {
    title: 'Address',
    dataIndex: 'address',
    key: 'address',
  },
  {
    title: 'Tags',
    key: 'tags',
    dataIndex: 'tags',
    render: (_, { tags }) => (
      <Flex gap="small" align="center" wrap>
        {tags.map((tag) => {
          let color = tag.length > 5 ? 'geekblue' : 'green';
          if (tag === 'kawaii') {
            color = 'volcano';
          }
          return (
            <Tag color={color} key={tag}>
              {tag.toUpperCase()}
            </Tag>
          );
        })}
      </Flex>
    ),
  },
  {
    title: 'Action',
    key: 'action',
    render: (_, record) => (
      <Space size="medium">
        <a>Invite {record.name}</a>
        <a>Delete</a>
      </Space>
    ),
  },
];

const data: DataType[] = [
  {
    key: '1',
    name: 'John Brown',
    age: 32,
    address: 'New York No. 1 Lake Park',
    tags: ['nice', 'developer'],
  },
  {
    key: '2',
    name: 'Jim Green',
    age: 42,
    address: 'London No. 1 Lake Park',
    tags: ['kawaii'],
  },
  {
    key: '3',
    name: 'Joe Black',
    age: 32,
    address: 'Sydney No. 1 Lake Park',
    tags: ['cool', 'teacher'],
  },
];

const App: React.FC = () => <Table<DataType> columns={columns} dataSource={data} />;

export default App;
```

JSX 스타일 API도 있다. `Table.Column`과 `Table.ColumnGroup`은 `columns`의 문법 설탕이다. 다른 컴포넌트와 섞어 쓸 수 없다고 문서가 적는다.

로컬 정렬은 열의 `sorter`에 비교 함수를 준다. 서버 정렬이면 `sorter`를 `true`로 둔다. 필터는 열의 `filters`와 `onFilter`를 쓴다. 페이지, 필터, 정렬이 바뀌면 `onChange`가 호출된다. 페이지를 숨기려면 `pagination={false}`를 준다.

## Table의 주요 props

| 속성 | 설명 | 기본값 |
| --- | --- | --- |
| `dataSource` | 보여 줄 데이터 배열 | - |
| `columns` | 열 정의 | - |
| `rowKey` | 행의 고유 키. 문자열 또는 함수 | `key` |
| `pagination` | 페이지 설정. `false`이면 숨김 | - |
| `loading` | 로딩 상태. boolean 또는 Spin props | `false` |
| `bordered` | 모든 테두리 표시 | `false` |
| `size` | `large` \| `medium` \| `small` | `large` |
| `showHeader` | 헤더 표시 | `true` |
| `rowSelection` | 행 선택 설정 | - |
| `expandable` | 펼칠 수 있는 행 설정 | - |
| `scroll` | 스크롤 설정 | - |
| `sticky` | 헤더와 스크롤 막대를 고정 | - |
| `onChange` | 페이지, 필터, 정렬이 바뀔 때 | - |
| `onRow` | 행마다 props 설정. `onClick` 등을 반환 | - |
| `title` | 표 제목 렌더러 | - |
| `footer` | 표 바닥 렌더러 | - |
| `locale` | 필터, 정렬, 빈 문구 등 | 기본 로케일 |
| `rowClassName` | 행 className | - |
| `virtual` | 가상 목록. 5.9.0 | - |
| `tableLayout` | `auto` \| `fixed`. 헤더나 열이 고정되거나 `column.ellipsis`이면 `fixed` | - |

`column`은 열에 같은 속성이 없을 때 열 전체에 적용하는 공통 props다. 6.4.0부터다.

## Column의 주요 props

| 속성 | 설명 | 기본값 |
| --- | --- | --- |
| `title` | 열 제목 | - |
| `dataIndex` | 보여 줄 필드 | - |
| `key` | 열의 고유 키. `dataIndex`가 고유하면 생략 가능 | - |
| `render` | 셀 렌더러 | - |
| `align` | `left` \| `right` \| `center` | `left` |
| `width` | 열 너비 | - |
| `sorter` | 로컬 정렬 함수, 서버 정렬이면 `true`, 다중 정렬이면 `{ compare, multiple }` | - |
| `sortOrder` | 제어 정렬. `ascend` \| `descend` \| `null` | - |
| `defaultSortOrder` | 기본 정렬 | - |
| `filters` | 필터 메뉴 | - |
| `onFilter` | 필터할 때 행을 보여 줄지 결정 | - |
| `filteredValue` | 제어 필터 값 | - |
| `ellipsis` | 셀 내용 말줄임. sorter, filters와는 아직 함께 동작하지 않음 | `false` |
| `fixed` | 열 고정. `true`, `'start'`, `'end'` | `false` |
| `hidden` | 열 숨김. 5.13.0 | `false` |
| `responsive` | 이 열을 보여 줄 breakpoint | - |

페이지 위치는 `pagination.placement`로 정한다. 값은 `topStart`, `topCenter`, `topEnd`, `bottomStart`, `bottomCenter`, `bottomEnd`, `none`이고, 기본은 `bottomEnd`다. 나머지 페이지 속성은 Pagination 문서를 본다.

## 나머지 공식 예

공식 Table 페이지의 나머지 예는 선택, 필터와 정렬, 원격 데이터, 펼침, 고정, 편집, 가상 목록이다.

- selection, Selection and operation, Custom selection
- Filter and sorter, Filter in Tree, Filter search, Multiple sorter, Reset filters and sorters, Customized filter panel
- Ajax, size, border, title and footer
- Expandable Row, Expand all rows, Order Specific Column, colSpan and rowSpan, Tree data
- Fixed Header, Auto height, Fixed Columns, Stack Fixed Columns, Fixed Columns and Header, Hidden Columns, Grouping table head
- Editable Cells, Editable Rows, Nested tables
- Drag sorting, Drag Column sorting, Drag sorting with handler
- ellipsis column, Shared column props, ellipsis column custom tooltip, Custom empty, Summary
- Virtual list, Responsive, Pagination Settings, Fixed header and scroll bar with the page, Dynamic Settings
- Custom semantic dom styling

JSX 스타일 API 예는 `Table.Column`을 쓴다. Ajax 예는 `onChange`에서 페이지와 정렬을 서버에 다시 요청한다. 고급 표는 문서가 안내하는 ProTable과 S2를 본다. ProTable은 별도 제품인 Pro Components다.

## Semantic DOM

`root`, `section`, `title`, `header.wrapper`, `header.row`, `header.cell`, `body.wrapper`, `body.row`, `body.cell`, `footer`, `content`, `pagination.root`, `pagination.item`.

## Design Token

자주 쓰는 Component Token과 확인 시점 기본값은 다음과 같다.

| 토큰 | 쓰임 | 기본값 |
| --- | --- | --- |
| `headerBg` | 헤더 배경 | `#fafafa` |
| `headerBorderRadius` | 헤더 모서리 | 8 |
| `borderColor` | 테두리 | `#f0f0f0` |
| `footerBg` | 바닥 배경 | `#fafafa` |
| `bodySortBg` | 정렬된 열 배경 | `#fafafa` |
| `cellPaddingBlock` / `MD` / `SM` | 셀 세로 여백 | 16 / 12 / 8 |
| `cellPaddingInline` / `MD` / `SM` | 셀 가로 여백 | 16 / 8 / 8 |
| `cellFontSize` | 셀 글자 크기 | 14 |
| `filterDropdownBg` | 필터 드롭다운 배경 | `#ffffff` |

나머지 토큰 행과 Global Token 표는 공식 페이지에서 확인한다.

## FAQ

- 한 페이지일 때 페이지를 숨기려면 `pagination`에 `hideOnSinglePage`를 준다.
- 필터하면 전체 페이지 수가 줄어 기본으로 첫 페이지로 돌아간다. 원격 데이터에서 현재 페이지를 유지하려면 공식 FAQ의 우회 데모를 본다.
- `total > 50`이면 페이지 크기 변경기가 기본으로 보인다. 끄려면 `showSizeChanger={false}`를 준다.
- Table은 `columns.render`가 어떤 상태를 쓰는지 알 수 없어, 상태가 바뀌면 전체를 다시 그린다. `column.shouldCellUpdate`로 렌더를 조절할 수 있다.
- 복잡한 표를 프로파일할 때 React DevTools가 느려 보이게 할 수 있다. 느리면 DevTools를 끄고 다시 본다.
- 고정 열이 마스크 위에 보이면 z-index를 확인한다.
- 선택 체크박스에 Tooltip을 달려면 `rowSelection.renderCell`을 쓴다.
- `virtual`일 때 `components.body.wrapper`나 `components.body.row`를 바꾸면 오류가 날 수 있다.

## 이 노트가 펼치지 않은 범위

나머지 공식 예의 전체 소스, pagination·expandable·rowSelection·scroll의 모든 필드, Table ref의 `scrollTo`, Global Token 표는 공식 Table 페이지에서 확인한다.
