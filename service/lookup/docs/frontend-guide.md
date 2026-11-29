# 조회조건 프론트를 따라 만드는 법

화면은 두 가지로 만들 수 있습니다. 연쇄, 단일/복수, API 호출은 같고, **값을 어디에 두느냐**만 다릅니다.

| | 경우 A. Form | 경우 B. 상태 |
|---|---|---|
| 편집중인 값 | Ant Design `Form` | `useState`의 `Selection` |
| 조회 | `onFinish`가 그 순간을 복사 | 버튼 `onClick`이 그 순간을 복사 |
| 셀렉트를 바꾸는 동안 | 조회값은 그대로 | 조회값은 그대로 |
| 완성본 | `web/src/lookup/QueryConditions.tsx` | 이 문서의 경우 B. 저장소에는 Form 버전만 있음 |

조회값은 조건 컴포넌트 밖에 둡니다. `App.tsx`의 `submitted`가 그 자리입니다. 조회를 누르기 전에는 `null`입니다.

```tsx
const [submitted, setSubmitted] = useState<Selection | null>(null)

<QueryConditions layout={layout} onSearch={setSubmitted} />
```

`초기화`는 편집 중인 값만 비웁니다. 이미 눌러 둔 조회값은 남깁니다.

## API가 복수를 받는 범위

서버로 코드를 넘기는 조건은 다섯입니다. 법인, 사업부, 공장, 라인, 작업조. 모두 `List<String>`이고, 값을 하나 보내도 한 칸짜리 리스트로 받습니다.

품목은 여섯 번째 조건이지만 **요청 코드가 아닙니다.** 품목 API의 여섯 번째 파라미터는 품목명 `keyword` 하나이고, 응답이 품목 목록입니다. 선택한 품목 코드를 받는 파라미터는 없습니다. 조회 버튼도 여섯 값을 서버로 보내지 않고, 화면의 조회값만 바꿉니다.

같은 이름은 반복해서 붙입니다. 쉼표로 이어서 한 번에 보내지 않습니다.

```
GET /api/conditions/lines?companyCode=C01&companyCode=C02&plantCode=P111&plantCode=P211
GET /api/conditions/crews?divisionCode=D11&divisionCode=D12
GET /api/conditions/items?companyCode=C01&companyCode=C02&keyword=모
```

동작은 이렇게 확인했습니다.

| 요청 | 결과 |
|---|---|
| 라인, 법인 C01+C02, 공장 P111+P211 | 조립1, 조립2, 증착. 3건 |
| 라인, 법인 C01, 공장 P111 한 번씩 | 조립1, 조립2. 단일 값도 그대로 동작 |
| 작업조, 사업부 D11+D12 | 5건 |
| 품목, 법인 둘, 검색어 `모` | 세탁기 모터, 모듈 프레임, 모듈 브라켓 |
| 품목, 검색어 빈 문자열 | 400, `검색어는 1글자 이상이어야 합니다.` |
| 작업조, 파라미터 없음 | 400, `사업부 또는 라인이 필요합니다.` |

거르는 규칙은 파라미터마다 다릅니다.

- 같은 파라미터의 여러 값은 그 목록에 포함되면 통과합니다. 법인 둘이면 둘 중 하나.
- 서로 다른 파라미터는 모두 맞아야 합니다. 라인은 법인 **그리고** 공장. 둘 중 하나라도 비면 400입니다.
- 작업조는 사업부 **또는** 라인 중 하나는 있어야 합니다. 둘 다 있으면 둘 다 맞아야 합니다.
- 품목은 넘긴 부모만 조건이 됩니다. 비어 있는 부모는 건너뜁니다. 넘긴 부모끼리는 모두 맞아야 하고, 품목명에 검색어가 포함되어야 합니다.

프론트에서는 `URLSearchParams.append`로 반복합니다. `set`을 쓰면 마지막 값만 남습니다.

```ts
function appendAll(params: URLSearchParams, name: string, codes: readonly string[] | undefined) {
  for (const code of codes ?? []) {
    if (code) params.append(name, code)
  }
}
```

Spring 쪽은 이 형태입니다.

```java
@GetMapping("/lines")
public OptionsResponse lines(
        @RequestParam List<String> companyCode,
        @RequestParam List<String> plantCode) {
    return conditions.lines(companyCode, plantCode);
}

@GetMapping("/items")
public ItemsResponse items(
        @RequestParam(required = false) List<String> companyCode,
        @RequestParam(required = false) List<String> divisionCode,
        @RequestParam(required = false) List<String> plantCode,
        @RequestParam(required = false) List<String> lineCode,
        @RequestParam(required = false) List<String> crewCode,
        @RequestParam(required = false) String keyword) {
    return conditions.items(companyCode, divisionCode, plantCode, lineCode, crewCode, keyword);
}
```

## 두 경우가 같이 쓰는 것

조건의 정체성은 키입니다. 화면 순서를 바꿔도 의존은 키를 따라갑니다.

| 키 | 기본 라벨 | 입력 | 옵션 |
|---|---|---|---|
| `company` | 법인 | 셀렉트, 단일 또는 복수 | `GET /api/conditions/hierarchy` 한 번 |
| `division` | 사업부 | 셀렉트, 단일 또는 복수 | 그 응답을 법인으로 거름 |
| `plant` | 공장 | 셀렉트, 단일 또는 복수 | 그 응답을 법인과 사업부로 거름 |
| `line` | 라인 | 셀렉트, 단일 또는 복수 | 법인과 공장이 있을 때 `useQuery` |
| `crew` | 작업조 | 셀렉트, 단일 또는 복수 | 사업부 또는 라인이 있을 때 `useQuery` |
| `item` | 품목 | 팝업, 하나 | 검색 버튼을 눌렀고 검색어가 1글자 이상일 때 `useQuery` |
| `region` `year` `status` `grade` | 지역, 연도, 상태, 등급 | 셀렉트, 항상 하나 | 추가 조건이 화면에 있을 때만 `GET /api/conditions/extras` |

파일은 `web/src/lookup/` 아래입니다.

- `types.ts` — 키, `Selection`, `LayoutItem.multiple`
- `catalog.ts` — `resolveLayout`
- `hierarchy.ts` — 법인, 사업부, 공장 옵션
- `selection.ts` — 상위가 바뀌면 맞지 않는 하위를 지움
- `api.ts`, `queries.ts` — 주소와 `useQuery`

### 선택값

앞의 다섯은 `Option[]`입니다. 단일이면 길이가 1입니다. 품목과 추가 조건은 `Option` 하나입니다.

```ts
export type Selection = Partial<Record<CascadeKey, Option[]>> & Partial<Record<SingleKey, Option>>

export type LayoutItem = {
  key: ConditionKey
  label?: string
  hidden?: boolean
  /** 법인·사업부·공장·라인·작업조만. 없으면 단일. */
  multiple?: boolean
}
```

`resolveLayout`은 설정을 필드로 바꿉니다.

- `layout`이 없으면 기본 여섯 개, 전부 단일입니다.
- `hidden`이면 그 칸은 빠지고, 빠져 나간 값은 지웁니다.
- 라벨이 비어 있으면 카탈로그 이름을 씁니다.
- `multiple`은 앞의 다섯 셀렉트에만 적용됩니다. 품목과 추가 조건에 켜져 있어도 무시합니다.

### 상위가 바뀌면

`applySelection`이 방금 고른 키를 쓰고, `alignSelection`이 나머지를 맞춥니다.

1. 복수가 아닌 칸에 값이 둘 이상이면 첫 값만 남깁니다.
2. 계층 응답이 있으면 사업부, 공장을 현재 부모에 맞게 다시 거릅니다. 맞는 값은 유지합니다.
3. 공장이 하나도 없으면 라인을 바로 지웁니다. 공장이 남아 있으면 라인은 지우지 않고, 라인 응답이 도착한 뒤 그 목록에 없는 코드만 뺍니다. 공장을 하나 더 골랐을 때 기존 라인이 새 응답에도 있으면 유지하기 위해서입니다.
4. 사업부와 라인이 둘 다 없으면 작업조를 지웁니다. 하나라도 있으면 작업조 응답으로 맞지 않는 코드만 뺍니다.
5. 다섯 키의 코드 조합이 바뀌면 품목을 지웁니다. 추가 조건은 품목을 지우지 않습니다.

쿼리 키에 넣는 코드는 정렬합니다. 고른 순서가 달라도 같은 요청이 되게 합니다.

품목 검색은 키 입력이 아니라 검색 버튼에서만 `useQuery`의 `enabled`를 켭니다. 검색어를 `trim`한 길이가 1 미만이면 요청하지 않습니다.

## 경우 A. Form으로 감싸기

지금 화면이 이 경우입니다. `formValues.ts`가 Form 값과 `Selection`을 변환합니다.

Form에 넣는 셀렉트는 `labelInValue`입니다. 한 칸의 값은 `{ value: code, label: name }`이고, 복수 칸은 그 객체의 배열입니다. 비울 때는 `null`을 넣어야 Select가 비워집니다. `undefined`는 기존 값을 남깁니다.

### 1. 편집값과 조회를 분리한다

```tsx
const [form] = Form.useForm<ConditionFormValues>()
const watched = Form.useWatch([], form)
const selection = useMemo(() => toSelection(watched), [watched])

<Form
  form={form}
  layout="vertical"
  onValuesChange={handleValuesChange}
  onFinish={() => onSearch?.(toSelection(form.getFieldsValue(true)))}
>
```

`onFinish` 안에만 `onSearch`를 호출합니다. 셀렉트 변경은 이 함수로 가지 않습니다.

`getFieldsValue(true)`를 씁니다. 숨겨서 등록이 풀린 칸까지 읽은 뒤, 아래 효과에서 그 값을 지웁니다.

조회 버튼은 `htmlType="submit"`입니다. 품목 팝업의 검색 버튼은 기본값인 `button`이라 바깥 Form을 제출하지 않습니다.

### 2. 값이 바뀌면 하위를 맞춘다

`onValuesChange`의 첫 인자는 방금 바뀐 칸만 담고 있습니다.

```tsx
function handleValuesChange(changed: ConditionFormValues) {
  const key = Object.keys(changed)[0] as ConditionKey | undefined
  if (!key) return
  const current = toSelection(form.getFieldsValue(true))
  const next = applySelection(current, key, readOptions(changed[key]), rows, multiple)
  const patch = clearedPatch(current, next)
  if (Object.keys(patch).length === 0) return
  form.setFieldsValue(patch)
}
```

`setFieldsValue`는 `onValuesChange`를 다시 부르지 않습니다. 하위를 지우는 패치가 또 다른 정리를 타지 않습니다.

`clearedPatch`는 코드가 달라진 칸만 돌려줍니다. 배열인 칸은 통째로 넣고, 빈 칸은 `null`입니다.

### 3. 배치와 복수가 바뀌면 Form을 다시 투영한다

순서, 숨김, `multiple`이 바뀌면 `projectSelection`으로 보이는 키만 남기고 다시 맞춥니다.

```tsx
useEffect(() => {
  const current = toSelection(form.getFieldsValue(true))
  const next = projectSelection(current, visibleKeys, rows, multiple)
  const patch = clearedPatch(current, next)
  if (Object.keys(patch).length === 0) return
  form.setFieldsValue(patch)
}, [form, layoutSignature, multiple, rows, visibleKeys])
```

`layoutSignature`는 `company:0|division:1`처럼 키와 복수 여부를 이어 붙인 문자열입니다. 내용이 같으면 효과가 다시 돌지 않게 합니다.

### 4. 라인과 작업조는 응답으로 한 번 더 거른다

응답이 성공했을 때, 고른 코드가 그 목록에 없으면 뺍니다. 개수가 줄면 품목도 지웁니다. 부모가 바뀌었기 때문입니다.

공장이 비어 라인이 이미 지워진 경우에는 쿼리의 `enabled`가 꺼지므로 이 효과는 돌지 않습니다.

### 5. 셀렉트

```tsx
<Form.Item label={field.label} name={field.key}>
  <Select
    labelInValue
    allowClear
    showSearch
    optionFilterProp="label"
    mode={field.multiple ? 'multiple' : undefined}
    maxTagCount="responsive"
    options={meta.options.map((option) => ({ value: option.code, label: option.name }))}
    disabled={meta.disabled}
  />
</Form.Item>
```

잠그는 조건은 다음과 같습니다.

- 사업부: 법인이 하나 이상
- 공장: 법인과 사업부가 각각 하나 이상
- 라인: 법인과 공장이 각각 하나 이상
- 작업조: 사업부 또는 라인이 하나 이상
- 추가 조건: 항상 열림, 항상 단일

### 6. 품목 칸

팝업에서 고른 값도 Form 필드라야 `useWatch`와 `onFinish`가 봅니다. `Form.Item`의 자식은 `value`와 `onChange`를 받는 컴포넌트로 둡니다. 안쪽 Select는 `open={false}`로 읽기만 하고, 찾기 버튼이 팝업을 엽니다. 지우기는 `onChange(null)`입니다.

팝업이 품목을 고르면 `setFieldsValue(clearedPatch(...))`로 `item`만 넣고 팝업을 닫습니다. 이때도 조회값은 바뀌지 않습니다.

### 7. 초기화

```tsx
<Button htmlType="button" onClick={() => form.resetFields()}>
  초기화
</Button>
```

## 경우 B. 상태로 들고 있다가 조회에서 복사

Form의 제출, `labelInValue`, `null` 패치가 필요 없으면 선택값을 직접 들고 있습니다. 연쇄 함수와 `useQuery`는 경우 A와 같은 것을 씁니다.

```tsx
function QueryConditions({ layout, onSearch }: QueryConditionsProps) {
  const resolved = useMemo(() => resolveLayout(layout), [layout])
  const visibleKeys = useMemo(() => resolved.map((field) => field.key), [resolved])
  const multiple = useMemo(() => {
    const keys = new Set<CascadeKey>()
    for (const field of resolved) {
      if (field.multiple && isCascadeKey(field.key)) keys.add(field.key)
    }
    return keys
  }, [resolved])

  const [selection, setSelection] = useState<Selection>({})
  const hierarchy = useHierarchy()
  const rows = hierarchy.data ?? []

  function change(key: ConditionKey, value: Option | Option[] | null) {
    setSelection((current) => applySelection(current, key, value, rows, multiple))
  }

  useEffect(() => {
    setSelection((current) => projectSelection(current, visibleKeys, rows, multiple))
  }, [multiple, rows, visibleKeys])

  return (
    <div>
      {resolved.map((field) =>
        field.kind === 'popup' ? (
          <ItemField
            key={field.key}
            label={field.label}
            value={selection.item}
            onChange={(option) => change('item', option)}
          />
        ) : (
          <Select
            key={field.key}
            mode={field.multiple ? 'multiple' : undefined}
            value={toSelectValue(selection, field)}
            options={optionsOf(field).map((option) => ({ value: option.code, label: option.name }))}
            onChange={(_value, option) => change(field.key, fromSelect(option))}
          />
        ),
      )}
      <Button type="primary" onClick={() => onSearch?.(selection)}>
        조회
      </Button>
      <Button onClick={() => setSelection({})}>초기화</Button>
    </div>
  )
}
```

Select의 `onChange` 두 번째 인자가 옵션 객체입니다. 복수면 배열, 단일이면 객체, 비우면 `undefined`입니다. 그걸 `{ code, name }`으로 바꿔 `applySelection`에 넘기면 됩니다. `labelInValue`는 쓰지 않아도 됩니다. `value`에는 코드 문자열, 또는 복수일 때 코드 배열을 넣습니다.

라인과 작업조 응답으로 코드를 빼는 효과도 필요합니다. 경우 A의 `replaceList`와 같고, `setFieldsValue` 대신 `setSelection`을 호출합니다.

```tsx
useEffect(() => {
  if (!lines.isSuccess || !lines.data) return
  setSelection((current) => {
    const allowed = new Set(lines.data.map((option) => option.code))
    const kept = chosenOptions(current, 'line').filter((option) => allowed.has(option.code))
    if (kept.length === chosenOptions(current, 'line').length) return current
    const next = { ...current }
    if (kept.length) next.line = kept
    else delete next.line
    delete next.item
    return next
  })
}, [lines.data, lines.isSuccess])
```

작업조도 같은 모양으로 `crew`에 한 번 더 둡니다.

이 경우의 조회는 Form 제출이 아니므로 버튼에 `htmlType`을 맞출 필요가 없습니다. 팝업 검색이 바깥 조회를 누르는 일도 없습니다.

## 단일과 복수를 바꾸는 자리

호출하는 쪽이 `layout`으로 결정합니다. 화면의 예시 배치에서는 각 행의 **복수** 체크가 `multiple: true`를 넣습니다.

```ts
{ key: 'company', label: '회사', multiple: true }
{ key: 'division', label: '본부', multiple: true }
{ key: 'plant' } // 단일
```

복수를 끄면 `collapseSingle`이 첫 값만 남기고, 이어서 맞지 않는 하위를 지웁니다. 예를 들어 법인을 둘 고른 뒤 단일로 바꾸면 첫 법인만 남고, 그 법인에 없는 사업부와 공장은 빠집니다. 이미 눌러 둔 조회값은 다음 조회까지 이전 복수 값을 보여 줍니다.

## 따라 만들 때의 순서

1. `types.ts`와 `catalog.ts`로 키, 기본 배치, `multiple`을 고정합니다.
2. `hierarchy.ts`로 법인, 사업부, 공장을 한 응답에서 거릅니다.
3. `api.ts`에서 다섯 코드는 `append`, 품목명은 `set('keyword', ...)`로 보냅니다.
4. `queries.ts`의 `enabled`를 부모 코드가 있을 때만 켭니다. 품목은 검색어 길이가 1 이상일 때만 켭니다.
5. `selection.ts`의 `applySelection`으로 하위를 맞춥니다.
6. 경우 A면 Form과 `formValues.ts`를 얹고, 경우 B면 `useState<Selection>`에 같은 함수를 연결합니다.
7. 부모에 `submitted`를 두고, 조회를 눌렀을 때만 `onSearch`로 넘깁니다.

## 화면에서 볼 것

http://localhost:5177

- 기본은 다섯 셀렉트가 단일이고, 법인을 고르기 전에는 사업부가 잠겨 있습니다.
- 한빛전자, 가전사업부, 수원1공장을 고르면 라인은 조립1, 조립2입니다. 라인을 고르기 전 작업조는 가전 기준 4건이고, 조립1을 고르면 주간A, 야간A 2건입니다.
- 조회를 누르기 전에는 조회값이 비어 있습니다. 누른 뒤 법인을 한빛디스플레이로 바꿔도 조회값은 한빛전자로 남아 있고, 편집 중인 하위 값은 비워집니다.
- 예시 배치의 회사, 본부는 복수입니다. 법인 둘을 고르면 사업부는 네 개가 합쳐집니다.
- 공장을 복수로 켜고 수원1과 아산을 고르면 라인은 조립1, 조립2, 증착입니다.
- 품목 팝업은 검색어가 비어 있으면 검색이 꺼지고, `세`로 검색하면 세탁기 제어보드와 세탁기 모터가 나옵니다. 요청 주소에는 `companyCode`가 고른 개수만큼 반복됩니다.
