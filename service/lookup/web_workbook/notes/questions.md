# 연습 중 질문

`web_workbook`을 직접 만들면서 나온 질문과 답입니다.

## 무엇부터 하나

처음에는 `src/lookup/types.ts`부터 적는 순서였습니다. 그 다음 이야기는 설정 파일을 먼저 직접 만드는 쪽이 낫다는 것이었습니다.

설정 순서는 이렇습니다.

1. `package.json`을 적고 `npm install`
2. `tsconfig.json`
3. `vite.config.ts` — 포트 5178, `/api`는 `http://localhost:8142`
4. `index.html`
5. `src/main.tsx` — `QueryClient`로 앱을 감쌈
6. 그 다음 화면과 `types.ts`

이미 만들어 둔 설정 파일은 `web/`의 같은 파일과 비교하면 됩니다.

## 화면은 어디에 적나

보이는 페이지는 `src/App.tsx`입니다. 조회조건 카드를 둔 것은 맞는 자리입니다. 카드 아래에는 조회값 카드가 하나 더 있습니다. 셀렉트와 조회 버튼은 나중에 그 조회조건 카드 안에 넣습니다.

## QueryClient가 무엇인가

서버에서 받아 온 결과를 기억해 두는 저장소입니다. `useQuery`는 이 저장소를 통해 같은 요청을 다시 보내지 않고 이미 받아 둔 데이터를 돌려줍니다. 고른 값 자체는 `QueryClient`가 아니라 Form이 들고 있습니다.

`src/main.tsx`에서 앱 전체에 하나를 만들고 `QueryClientProvider`로 감쌉니다. 지금 설정은 실패하면 한 번만 다시 시도하고, 창으로 다시 들어와도 자동으로 다시 받지 않습니다.

## types.ts에는 무엇을 넣나

빈 파일이 아닙니다. 함수 없이 조건의 이름과 값 모양만 적습니다.

- `CONDITION_KEYS`: company, division, plant, line, crew, item, region, year, status, grade
- `Option`: `code`, `name`
- `CASCADE_KEYS`: 앞의 다섯 셀렉트. 단일이면 길이 1, 복수면 여러 개
- `Selection`: 다섯 셀렉트는 `Option[]`, 품목과 추가 조건은 `Option` 하나
- `LayoutItem`: 키, 라벨, 숨김, 복수
- `HierarchyRow`: 법인, 사업부, 공장 한 줄
- `ItemQuery`: 다섯 코드는 배열, `keyword`는 문자열 하나
- `Extras`: 지역, 연도, 상태, 등급 목록

완성본은 `web/src/lookup/types.ts`입니다.

## Form.useForm은 왜 배열인가

`Form.useForm()`은 Form 객체를 그대로 주지 않고, 원소가 하나인 배열로 줍니다. `useState`가 `[값, 바꾸는 함수]`를 주는 것과 같은 방식입니다. 지금은 form만 들어 있으므로 첫 칸만 꺼냅니다.

```tsx
const [form] = Form.useForm()
```

`let form = Form.useForm()`처럼 배열 전체를 넣으면 `Form`의 `form` 속성과 타입이 맞지 않아 빨간색이 납니다.

## API가 실행되지 않을 때

8142 포트에 조회 API가 이미 떠 있으면 `./gradlew bootRun`이 포트 사용 중으로 멈춥니다. 이미 응답하면 다시 켜지 않아도 됩니다. 주소는 `http://localhost:8142/api/conditions/hierarchy`입니다.

새로 띄울 때만 기존 Java 프로세스를 끝낸 뒤 `service/lookup/api`에서 `./gradlew bootRun`을 합니다.

## WebStorm을 터미널에서 여는 법

현재 폴더를 열 때는 다음을 씁니다.

```bash
open -a WebStorm .
```

앱만 열 때는 `open -a WebStorm`입니다.

## 12월 1일

이 날의 방향은 `layout`과 `children`을 같이 쓰는 것이다.

### layout과 children

칸마다 옵션이 고정인지 `useQuery`인지 다를 때는 `children`이 맞다. `layout`은 컴포넌트 하나만 만들면 칸이 늘어나서 개발이 짧고, `children`은 부모가 어떤 칸을 넣었는지 JSX만 봐도 보인다.

여섯 칸을 컴포넌트 안에 둔 채로 숨기고, 그 사이에 칸을 끼우려면 `layout`이 맞다. `children`만으로는 안에 고정된 칸 사이에 넣을 자리가 없다.

둘을 같이 쓴다. `layout`이 전체 순서, 숨김, 중간 삽입이다. `children`은 그 키에 바깥 값을 더할 때만 넣는다. 내부 칸을 기본 그대로 쓰면 자식 없이 `layout`만으로 충분하다.

```tsx
type QueryConditionsProps = {
  form: FormInstance
  layout?: LayoutItem[]
  columns?: number
  onSearch?: (values: Record<string, unknown>) => void
}
```

`layout`을 안 넘기면 내부 여섯 칸의 기본 순서를 쓴다.

### 키를 비교하는 방법

`children`을 `name`으로 모아 두고, 그리는 순서는 `layout`을 따른다. React의 `key`는 비교에 쓰지 않는다.

- `layout`의 키와 자식의 `name`이 같으면 그 자식을 그 자리에 그린다.
- 자식이 없고 키가 내부 여섯 개면 안의 셀렉트를 쓴다.
- 키가 내부에 없으면 밖에서 넘긴 칸을 쓴다.
- `hidden`이면 내부 칸이든 자식이든 뺀다.
- 맞는 키도 `label`을 주면 기본 이름 대신 그 글을 쓴다. 라벨이 비면 법인, 사업부 같은 기본 이름을 쓴다.

내부 키의 `label`만, 또는 `options`만 바꿔도 된다. 안 넘긴 쪽은 내부 값을 유지한다.

```tsx
const label = item.label ?? injected?.props.label
const options = injected?.props.options
```

### 필터 값과 useQuery

`options`는 이미 받아 둔 목록이다. `useQuery` 자체는 `layout` 객체 안에 넣지 않는다. 다시 받아야 하는 칸은 부모가 훅을 호출해서 `options`로 넘기거나, 칸 컴포넌트 안에서 호출한다.

걸러내는 기준은 셀렉트 목록이 아니라 지금 Form에 들어 있는 값이다. 그 값이 `queryKey`에 들어가면, 값이 바뀔 때 목록을 다시 받는다.

```tsx
const company = Form.useWatch('company', form)

useQuery({
  queryKey: ['warehouses', company],
  queryFn: () => fetchWarehouses(company),
  enabled: !!company,
})
```

내부에 `useQuery`가 있어도, `layout`에 그 키가 없거나 숨겨져 있으면 `enabled`를 `false`로 두어 요청을 나가지 않게 할 수 있다. 훅 호출 자체는 빼지 않는다.

쿼리 키는 응답에서 뽑는 값이 아니다. 조회조건을 바꾸면 키도 같이 바뀌므로, 직전에 검색한 조건을 남겨 두는 용도가 아니다. 검색 버튼을 누른 순간의 Form 값을 state에 복사해 두면 다음 검색까지 남는다.

### 팝업

팝업 조회는 칸이 보일 때가 아니라, 팝업을 연 뒤 검색을 눌렀을 때 호출한다. 같은 화면의 창으로 만들면 되고 새 페이지는 아니다.

- 메인 칸에는 고른 값과 찾기 버튼만 둔다.
- 창이 열려 있고 검색어가 한 글자 이상일 때만 `enabled`를 켠다.
- 목록에서 고르면 호출이 아니라 그 값을 Form에 넣고 창을 닫는다.
- `extra` 안내 문구는 필수가 아니다. 바깥에서 바꾸고 싶을 때만 `layout`에 선택 값으로 둔다.

### 화면에서 정한 것

한 줄에 몇 칸인지는 `columns`로 받는다. Ant Design 가로는 24칸이라 6개면 `Col`은 `24 / 6`인 4다. 페이지 폭은 `src/index.css`의 `.page` `max-width`를 늘린다. 좁은 화면에서 여섯 칸이 너무 좁아지지 않게 하려면 `md` 대신 `xl`을 쓴다.

검색 버튼과 초기화 버튼은 셀렉트와 같은 `Row`에 넣지 않는다. 조건 영역과 버튼을 옆으로 나누고 바깥을 `alignItems: 'center'`로 두면, 줄 수와 상관없이 버튼이 세로 가운데에 있다. 검색은 `htmlType="submit"`이라 `Form`의 `onFinish`로 값을 올리고, 초기화는 `htmlType="button"`에 `form.resetFields()`다.

검색 결과로 보고 싶은 값은 `onSearch`로 받은 객체를 아래에 `JSON.stringify`로 찍으면 된다.

### 실행

API는 다음으로 켠다. 포트는 8142다.

```bash
cd service/lookup/api && ./gradlew bootRun
```

WebStorm으로 현재 폴더를 열 때는 `open -a WebStorm .`이다.
