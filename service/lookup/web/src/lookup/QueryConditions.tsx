import { ReloadOutlined, SearchOutlined } from '@ant-design/icons'
import { Button, Col, Form, Row, Select, Space, Tag, Typography } from 'antd'
import { useEffect, useMemo, useState } from 'react'
import { crewsPath, linesPath } from './api'
import { isCascadeKey, isExtra, labelFor, resolveLayout } from './catalog'
import { clearedPatch, readOptions, toSelection, type ConditionFormValues, type FieldValue } from './formValues'
import { companyOptions, divisionOptions, plantOptions } from './hierarchy'
import { ItemPopup } from './ItemPopup'
import { useCrews, useExtras, useHierarchy, useLines } from './queries'
import { applySelection, chosenCodes, chosenOptions, projectSelection } from './selection'
import type { CascadeKey, ConditionKey, HierarchyRow, LayoutItem, Option, Selection } from './types'

export type QueryConditionsProps = {
  /** 없으면 기본 6개 순서와 라벨, 전부 단일 셀렉트. */
  layout?: LayoutItem[]
  onSearch?: (selection: Selection) => void
}

export function QueryConditions({ layout, onSearch }: QueryConditionsProps) {
  const resolved = useMemo(() => resolveLayout(layout), [layout])
  const visibleKeys = useMemo(() => resolved.map((field) => field.key), [resolved])
  const layoutSignature = resolved.map((field) => `${field.key}:${field.multiple ? 1 : 0}`).join('|')
  const multiple = useMemo(() => {
    const keys = new Set<CascadeKey>()
    for (const field of resolved) {
      if (field.multiple && isCascadeKey(field.key)) keys.add(field.key)
    }
    return keys
  }, [resolved])

  const [form] = Form.useForm<ConditionFormValues>()
  const watched = Form.useWatch([], form) as ConditionFormValues | undefined
  const selection = useMemo(() => toSelection(watched), [watched])
  const [itemOpen, setItemOpen] = useState(false)

  const showLine = visibleKeys.includes('line')
  const showCrew = visibleKeys.includes('crew')
  const showExtra = visibleKeys.some((key) => isExtra(key))
  const companyCodes = chosenCodes(selection, 'company')
  const divisionCodes = chosenCodes(selection, 'division')
  const plantCodes = chosenCodes(selection, 'plant')
  const lineCodes = chosenCodes(selection, 'line')

  const hierarchy = useHierarchy()
  const lines = useLines(companyCodes, plantCodes, showLine)
  const crews = useCrews(divisionCodes, lineCodes, showCrew)
  const extras = useExtras(showExtra)
  const rows = hierarchy.data ?? []

  useEffect(() => {
    const current = toSelection(form.getFieldsValue(true))
    const next = projectSelection(current, visibleKeys, rows, multiple)
    const patch = clearedPatch(current, next)
    if (Object.keys(patch).length === 0) return
    form.setFieldsValue(patch)
  }, [form, layoutSignature, multiple, rows, visibleKeys])

  useEffect(() => {
    if (!lines.isSuccess || !lines.data) return
    replaceList(form, 'line', lines.data)
  }, [form, lines.data, lines.isSuccess])

  useEffect(() => {
    if (!crews.isSuccess || !crews.data) return
    replaceList(form, 'crew', crews.data)
  }, [form, crews.data, crews.isSuccess])

  useEffect(() => {
    if (!visibleKeys.includes('item')) setItemOpen(false)
  }, [visibleKeys])

  function handleValuesChange(changed: ConditionFormValues) {
    const key = Object.keys(changed)[0] as ConditionKey | undefined
    if (!key) return
    const current = toSelection(form.getFieldsValue(true))
    const next = applySelection(current, key, readOptions(changed[key]), rows, multiple)
    const patch = clearedPatch(current, next)
    if (Object.keys(patch).length === 0) return
    form.setFieldsValue(patch)
  }

  const parentLabels = {
    company: labelFor(layout, 'company'),
    division: labelFor(layout, 'division'),
    plant: labelFor(layout, 'plant'),
    line: labelFor(layout, 'line'),
    crew: labelFor(layout, 'crew'),
  }
  const itemField = resolved.find((field) => field.key === 'item')

  return (
    <section className="panel" aria-label="조회조건">
      <Form
        form={form}
        layout="vertical"
        onValuesChange={handleValuesChange}
        onFinish={() => onSearch?.(toSelection(form.getFieldsValue(true)))}
      >
        {resolved.length === 0 ? (
          <Typography.Text type="secondary">표시할 조회조건이 없습니다.</Typography.Text>
        ) : (
          <Row gutter={[16, 0]}>
            {resolved.map((field) => {
              if (field.kind === 'popup') {
                return (
                  <Col key={field.key} xs={24} md={16}>
                    <Form.Item
                      label={field.label}
                      name={field.key}
                      extra={`다섯 조건과 ${field.label}명. 검색어는 1글자 이상`}
                    >
                      <ItemValue onOpen={() => setItemOpen(true)} />
                    </Form.Item>
                  </Col>
                )
              }

              const meta = describeSelect(field.key, {
                rows,
                selection,
                multiple: field.multiple,
                hierarchyLoading: hierarchy.isLoading,
                hierarchyError: hierarchy.isError ? errorMessage(hierarchy.error) : undefined,
                lines,
                crews,
                extrasLoading: extras.isFetching,
                extrasError: extras.isError ? errorMessage(extras.error) : undefined,
                extraOptions: isExtra(field.key) ? (extras.data?.[field.key as ExtraKey] ?? []) : [],
              })
              return (
                <Col key={field.key} xs={24} md={8}>
                  <Form.Item
                    label={field.label}
                    name={field.key}
                    extra={<Typography.Text type={toneOf(meta.tone)}>{meta.hint}</Typography.Text>}
                  >
                    <Select
                      id={`condition-${field.key}`}
                      data-testid={`condition-${field.key}`}
                      labelInValue
                      allowClear
                      showSearch
                      optionFilterProp="label"
                      mode={field.multiple ? 'multiple' : undefined}
                      maxTagCount="responsive"
                      placeholder={meta.placeholder}
                      disabled={meta.disabled}
                      loading={meta.busy}
                      status={meta.tone === 'error' ? 'error' : undefined}
                      options={meta.options.map((option) => ({ value: option.code, label: option.name }))}
                    />
                  </Form.Item>
                </Col>
              )
            })}
          </Row>
        )}

        <Space wrap>
          <Button type="primary" htmlType="submit" icon={<SearchOutlined />} data-testid="search">
            조회
          </Button>
          <Button htmlType="button" icon={<ReloadOutlined />} onClick={() => form.resetFields()}>
            초기화
          </Button>
          <Typography.Text type="secondary">셀렉트를 바꿔도 조회값은 조회를 눌러야 바뀝니다.</Typography.Text>
        </Space>
      </Form>

      <Space wrap style={{ marginTop: 16 }} aria-label="useQuery 상태">
        <Tag>hierarchy {watch(true, hierarchy.isFetching, hierarchy.isError, hierarchy.isSuccess, rows.length ? `${rows.length}행` : undefined)}</Tag>
        <Tag>
          lines{' '}
          {watch(
            showLine && companyCodes.length > 0 && plantCodes.length > 0,
            lines.isFetching,
            lines.isError,
            lines.isSuccess,
            lines.data ? `${lines.data.length}건` : undefined,
          )}
        </Tag>
        <Tag>
          crews{' '}
          {watch(
            showCrew && (divisionCodes.length > 0 || lineCodes.length > 0),
            crews.isFetching,
            crews.isError,
            crews.isSuccess,
            crews.data ? `${crews.data.length}건` : undefined,
          )}
        </Tag>
        <Tag>extras {watch(showExtra, extras.isFetching, extras.isError, extras.isSuccess)}</Tag>
        <Tag>items 팝업에서 검색</Tag>
      </Space>

      <ItemPopup
        open={itemOpen}
        title={itemField?.label ?? '품목'}
        labels={parentLabels}
        selection={selection}
        onClose={() => setItemOpen(false)}
        onPick={(option) => {
          const next = applySelection(selection, 'item', option, rows, multiple)
          form.setFieldsValue(clearedPatch(selection, next))
          setItemOpen(false)
        }}
      />
    </section>
  )
}

function ItemValue({
  value,
  onChange,
  onOpen,
}: {
  value?: FieldValue | null
  onChange?: (next: FieldValue | null) => void
  onOpen: () => void
}) {
  return (
    <Space.Compact style={{ width: '100%' }}>
      <Select
        data-testid="item-selected"
        open={false}
        suffixIcon={null}
        placeholder="선택된 값 없음"
        value={value?.value ? value : undefined}
        options={value?.value ? [value] : []}
      />
      <Button data-testid="open-item" onClick={onOpen}>
        찾기
      </Button>
      {value?.value && <Button onClick={() => onChange?.(null)}>지우기</Button>}
    </Space.Compact>
  )
}

function replaceList(
  form: ReturnType<typeof Form.useForm<ConditionFormValues>>[0],
  key: 'line' | 'crew',
  options: readonly Option[],
) {
  const current = toSelection(form.getFieldsValue(true))
  const allowed = new Set(options.map((option) => option.code))
  const kept = chosenOptions(current, key).filter((option) => allowed.has(option.code))
  if (kept.length === chosenOptions(current, key).length) return
  const next: Selection = { ...current }
  if (kept.length) next[key] = kept
  else delete next[key]
  delete next.item
  form.setFieldsValue(clearedPatch(current, next))
}

type ExtraKey = 'region' | 'year' | 'status' | 'grade'

type SelectMeta = {
  options: Option[]
  disabled: boolean
  busy: boolean
  placeholder: string
  hint: string
  tone: 'idle' | 'busy' | 'error' | 'ready'
}

type QuerySlice = {
  isFetching: boolean
  isError: boolean
  isSuccess: boolean
  data?: Option[]
}

function describeSelect(
  key: ConditionKey,
  ctx: {
    rows: readonly HierarchyRow[]
    selection: Selection
    multiple: boolean
    hierarchyLoading: boolean
    hierarchyError?: string
    lines: QuerySlice
    crews: QuerySlice
    extrasLoading: boolean
    extrasError?: string
    extraOptions: Option[]
  },
): SelectMeta {
  const companies = chosenCodes(ctx.selection, 'company')
  const divisions = chosenCodes(ctx.selection, 'division')
  const plants = chosenCodes(ctx.selection, 'plant')
  const lineCodes = chosenCodes(ctx.selection, 'line')
  const mode = ctx.multiple ? '복수' : '단일'

  if (key === 'company' || key === 'division' || key === 'plant') {
    if (ctx.hierarchyLoading) return busy('계층을 불러오는 중')
    if (ctx.hierarchyError) return failed(ctx.hierarchyError)
  }
  if (key === 'division' && companies.length === 0) {
    return locked('법인을 먼저 선택', `법인으로 목록을 거릅니다 · ${mode}`)
  }
  if (key === 'plant' && (companies.length === 0 || divisions.length === 0)) {
    return locked('사업부를 먼저 선택', `법인·사업부로 목록을 거릅니다 · ${mode}`)
  }
  if (key === 'line') {
    if (companies.length === 0 || plants.length === 0) return locked('공장을 먼저 선택', `공장 선택 시 법인·공장으로 조회 · ${mode}`)
    if (ctx.lines.isFetching) return busy(linesPath(companies, plants))
    if (ctx.lines.isError) return failed('라인 조회에 실패했습니다.')
    const options = ctx.lines.data ?? []
    return ready(options, options.length === 0 ? '라인 없음' : '선택', `법인·공장 조회 · ${options.length}건 · ${mode}`)
  }
  if (key === 'crew') {
    if (divisions.length === 0 && lineCodes.length === 0) {
      return locked('사업부 또는 라인 필요', `둘 중 하나를 고르면 다시 조회 · ${mode}`)
    }
    if (ctx.crews.isFetching) return busy(crewsPath(divisions, lineCodes))
    if (ctx.crews.isError) return failed('작업조 조회에 실패했습니다.')
    const options = ctx.crews.data ?? []
    const basis = divisions.length && lineCodes.length ? '사업부·라인' : divisions.length ? '사업부' : '라인'
    return ready(options, options.length === 0 ? '작업조 없음' : '선택', `${basis} 기준 · ${options.length}건 · ${mode}`)
  }
  if (key === 'region' || key === 'year' || key === 'status' || key === 'grade') {
    if (ctx.extrasLoading) return busy('추가 조건을 불러오는 중')
    if (ctx.extrasError) return failed(ctx.extrasError)
    return ready(ctx.extraOptions, '선택', `추가 조건 · ${ctx.extraOptions.length}건`)
  }

  const options =
    key === 'company'
      ? companyOptions(ctx.rows)
      : key === 'division'
        ? divisionOptions(ctx.rows, companies)
        : plantOptions(ctx.rows, companies, divisions)
  const source = key === 'company' ? '로딩 데이터' : key === 'division' ? '법인 기준' : '법인·사업부 기준'
  return ready(options, options.length === 0 ? '없음' : '선택', `${source} · ${options.length}건 · ${mode}`)
}

function locked(placeholder: string, hint: string): SelectMeta {
  return { options: [], disabled: true, busy: false, placeholder, hint, tone: 'idle' }
}

function busy(hint: string): SelectMeta {
  return { options: [], disabled: true, busy: true, placeholder: '불러오는 중', hint, tone: 'busy' }
}

function failed(hint: string): SelectMeta {
  return { options: [], disabled: true, busy: false, placeholder: '조회 실패', hint, tone: 'error' }
}

function ready(options: Option[], placeholder: string, hint: string): SelectMeta {
  return { options, disabled: options.length === 0, busy: false, placeholder, hint, tone: 'ready' }
}

function watch(enabled: boolean, fetching: boolean, error: boolean, success: boolean, detail?: string): string {
  if (!enabled) return '대기'
  if (fetching) return '조회 중'
  if (error) return '실패'
  if (success) return detail ? `완료 · ${detail}` : '완료'
  return '대기'
}

function toneOf(tone: SelectMeta['tone']): 'secondary' | 'warning' | 'danger' {
  if (tone === 'error') return 'danger'
  if (tone === 'busy') return 'warning'
  return 'secondary'
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : '조회에 실패했습니다.'
}
