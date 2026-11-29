import { Button, Checkbox, Flex, Input, Select, Space, Typography } from 'antd'
import { useState } from 'react'
import { CATALOG, EXTRA_KEYS, isCascadeKey, type ConditionKey, type LayoutItem } from '../lookup'

type LayoutEditorProps = {
  layout: LayoutItem[]
  onChange: (layout: LayoutItem[]) => void
  onReset: () => void
}

export function LayoutEditor({ layout, onChange, onReset }: LayoutEditorProps) {
  const available = EXTRA_KEYS.filter((key) => !layout.some((item) => item.key === key))
  const [extraKey, setExtraKey] = useState<ConditionKey | ''>('')
  const [after, setAfter] = useState('end')
  const chosen = available.find((key) => key === extraKey) ?? available[0] ?? ''

  function move(index: number, direction: -1 | 1) {
    const target = index + direction
    if (target < 0 || target >= layout.length) return
    const next = layout.slice()
    const [item] = next.splice(index, 1)
    next.splice(target, 0, item)
    onChange(next)
  }

  function patch(index: number, item: LayoutItem) {
    const next = layout.slice()
    next[index] = item
    onChange(next)
  }

  function insert() {
    if (!chosen) return
    const next = layout.slice()
    const item: LayoutItem = { key: chosen }
    if (after === 'start') next.unshift(item)
    else if (after === 'end') next.push(item)
    else next.splice(Number(after) + 1, 0, item)
    onChange(next)
  }

  return (
    <Flex vertical gap={12} style={{ marginTop: 16 }}>
      <Flex justify="space-between" align="flex-start" gap={12} wrap="wrap">
        <Typography.Text type="secondary">
          라벨을 비우면 기본 이름이 나옵니다. 숨긴 조건은 값을 비웁니다. 법인·사업부·공장·라인·작업조는 복수를 켤 수
          있습니다.
        </Typography.Text>
        <Button onClick={onReset}>예시로 되돌리기</Button>
      </Flex>
      {layout.map((item, index) => {
        const def = CATALOG[item.key]
        return (
          <Flex key={item.key} gap={8} align="center" wrap="wrap" style={{ opacity: item.hidden ? 0.5 : 1 }}>
            <Typography.Text style={{ width: 24 }}>{index + 1}</Typography.Text>
            <div style={{ width: 88 }}>
              <div>{def.label}</div>
              <Typography.Text type="secondary">
                {def.group === 'extra' ? '추가' : def.kind === 'popup' ? '팝업' : '셀렉트'}
              </Typography.Text>
            </div>
            <Input
              aria-label={`${def.label} 라벨`}
              style={{ width: 160 }}
              value={item.label ?? ''}
              placeholder={def.label}
              onChange={(event) => {
                const label = event.target.value
                patch(index, { ...item, label: label.length > 0 ? label : undefined })
              }}
            />
            <Checkbox
              checked={Boolean(item.hidden)}
              onChange={(event) => patch(index, { ...item, hidden: event.target.checked || undefined })}
            >
              숨김
            </Checkbox>
            {isCascadeKey(item.key) && (
              <Checkbox
                checked={Boolean(item.multiple)}
                onChange={(event) => patch(index, { ...item, multiple: event.target.checked || undefined })}
              >
                복수
              </Checkbox>
            )}
            <Space.Compact>
              <Button onClick={() => move(index, -1)} disabled={index === 0}>
                위로
              </Button>
              <Button onClick={() => move(index, 1)} disabled={index === layout.length - 1}>
                아래로
              </Button>
              {def.group === 'extra' && (
                <Button onClick={() => onChange(layout.filter((entry) => entry.key !== item.key))}>빼기</Button>
              )}
            </Space.Compact>
          </Flex>
        )
      })}
      <Space wrap>
        <Select
          aria-label="넣을 추가 조건"
          style={{ minWidth: 180 }}
          disabled={available.length === 0}
          placeholder={available.length === 0 ? '추가 조건이 모두 들어가 있음' : '추가 조건'}
          value={chosen || undefined}
          options={available.map((key) => ({ value: key, label: CATALOG[key].label }))}
          onChange={(value) => setExtraKey(value)}
        />
        <Select
          aria-label="넣을 위치"
          style={{ minWidth: 180 }}
          value={after}
          onChange={setAfter}
          options={[
            { value: 'start', label: '맨 앞' },
            ...layout.map((item, index) => ({
              value: String(index),
              label: `${index + 1}. ${item.label?.trim() || CATALOG[item.key].label} 다음`,
            })),
            { value: 'end', label: '맨 뒤' },
          ]}
        />
        <Button onClick={insert} disabled={!chosen}>
          넣기
        </Button>
      </Space>
    </Flex>
  )
}
