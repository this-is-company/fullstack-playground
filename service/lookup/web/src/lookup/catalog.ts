import { CASCADE_KEYS, type CascadeKey, type ConditionKey, type ConditionKind, type LayoutItem, type ResolvedField } from './types'

export type ConditionDef = {
  key: ConditionKey
  label: string
  kind: ConditionKind
  group: 'core' | 'extra'
  description: string
}

export const CATALOG: Record<ConditionKey, ConditionDef> = {
  company: {
    key: 'company',
    label: '법인',
    kind: 'select',
    group: 'core',
    description: '화면을 열 때 받은 계층에서 고릅니다.',
  },
  division: {
    key: 'division',
    label: '사업부',
    kind: 'select',
    group: 'core',
    description: '선택한 법인으로 계층을 거릅니다.',
  },
  plant: {
    key: 'plant',
    label: '공장',
    kind: 'select',
    group: 'core',
    description: '선택한 법인과 사업부로 계층을 거릅니다.',
  },
  line: {
    key: 'line',
    label: '라인',
    kind: 'select',
    group: 'core',
    description: '공장을 고를 때마다 법인과 공장으로 조회합니다.',
  },
  crew: {
    key: 'crew',
    label: '작업조',
    kind: 'select',
    group: 'core',
    description: '사업부 또는 라인을 고를 때마다 다시 조회합니다.',
  },
  item: {
    key: 'item',
    label: '품목',
    kind: 'popup',
    group: 'core',
    description: '팝업에서 앞의 다섯 값과 품목명으로 찾습니다.',
  },
  region: {
    key: 'region',
    label: '지역',
    kind: 'select',
    group: 'extra',
    description: '추가 조건. 원하는 자리에 넣습니다.',
  },
  year: {
    key: 'year',
    label: '연도',
    kind: 'select',
    group: 'extra',
    description: '추가 조건. 원하는 자리에 넣습니다.',
  },
  status: {
    key: 'status',
    label: '상태',
    kind: 'select',
    group: 'extra',
    description: '추가 조건. 원하는 자리에 넣습니다.',
  },
  grade: {
    key: 'grade',
    label: '등급',
    kind: 'select',
    group: 'extra',
    description: '추가 조건. 원하는 자리에 넣습니다.',
  },
}

export const CORE_KEYS = ['company', 'division', 'plant', 'line', 'crew', 'item'] as const satisfies readonly ConditionKey[]

export const EXTRA_KEYS = ['region', 'year', 'status', 'grade'] as const satisfies readonly ConditionKey[]

export const DEFAULT_LAYOUT: LayoutItem[] = CORE_KEYS.map((key) => ({ key }))

export function isExtra(key: ConditionKey): boolean {
  return CATALOG[key].group === 'extra'
}

export function isCascadeKey(key: ConditionKey): key is CascadeKey {
  return (CASCADE_KEYS as readonly string[]).includes(key)
}

export function resolveLayout(layout?: readonly LayoutItem[]): ResolvedField[] {
  const source = layout ?? DEFAULT_LAYOUT
  const seen = new Set<ConditionKey>()
  const resolved: ResolvedField[] = []
  for (const item of source) {
    const def = CATALOG[item.key]
    if (!def || seen.has(item.key) || item.hidden) continue
    seen.add(item.key)
    const label = item.label?.trim()
    resolved.push({
      key: item.key,
      label: label ? label : def.label,
      kind: def.kind,
      multiple: def.kind === 'select' && isCascadeKey(item.key) && Boolean(item.multiple),
    })
  }
  return resolved
}

export function labelFor(layout: readonly LayoutItem[] | undefined, key: ConditionKey): string {
  const item = layout?.find((entry) => entry.key === key)
  const custom = item?.label?.trim()
  return custom ? custom : CATALOG[key].label
}
