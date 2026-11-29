export const CONDITION_KEYS = [
  'company',
  'division',
  'plant',
  'line',
  'crew',
  'item',
  'region',
  'year',
  'status',
  'grade',
] as const

export type ConditionKey = (typeof CONDITION_KEYS)[number]

export type ConditionKind = 'select' | 'popup'

export type Option = {
  code: string
  name: string
}

/** 법인·사업부·공장·라인·작업조. 단일이면 배열 길이 1, 복수면 여러 개. */
export const CASCADE_KEYS = ['company', 'division', 'plant', 'line', 'crew'] as const

export type CascadeKey = (typeof CASCADE_KEYS)[number]

export type SingleKey = Exclude<ConditionKey, CascadeKey>

export type Selection = Partial<Record<CascadeKey, Option[]>> & Partial<Record<SingleKey, Option>>

export type LayoutItem = {
  key: ConditionKey
  label?: string
  hidden?: boolean
  /** 앞의 다섯 셀렉트만 쓴다. 없으면 단일. */
  multiple?: boolean
}

export type ResolvedField = {
  key: ConditionKey
  label: string
  kind: ConditionKind
  multiple: boolean
}

export type HierarchyRow = {
  companyCode: string
  companyName: string
  divisionCode: string
  divisionName: string
  plantCode: string
  plantName: string
}

export type ItemQuery = {
  companyCode?: string[]
  divisionCode?: string[]
  plantCode?: string[]
  lineCode?: string[]
  crewCode?: string[]
  keyword: string
}

export type Extras = {
  region: Option[]
  year: Option[]
  status: Option[]
  grade: Option[]
}
