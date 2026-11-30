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

export type LayoutItem = {
  key: string
  label?: string
  hidden?: boolean
  /** 앞의 다섯 셀렉트만 쓴다. 없으면 단일. */
  multiple?: boolean
  kind?: 'select' | 'popup'
  placeholder?: string
  options?: { code: string; name: string }[]
  extra?: string
}