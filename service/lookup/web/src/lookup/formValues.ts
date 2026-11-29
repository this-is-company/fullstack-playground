import { isCascadeKey } from './catalog'
import { chosenOptions } from './selection'
import { CONDITION_KEYS, type ConditionKey, type Option, type Selection } from './types'

/** antd Select `labelInValue` 값. */
export type FieldValue = {
  value: string
  label: string
}

export type ConditionFormValues = Partial<Record<ConditionKey, FieldValue | FieldValue[] | null>>

export function toSelection(values: ConditionFormValues | undefined): Selection {
  const next: Selection = {}
  if (!values) return next
  for (const key of CONDITION_KEYS) {
    const options = readOptions(values[key])
    if (options.length === 0) continue
    if (isCascadeKey(key)) next[key] = options
    else next[key] = options[0]
  }
  return next
}

/** 바뀐 칸만 덮어쓴다. 빈 값은 null이라 antd Select가 비운다. */
export function clearedPatch(before: Selection, after: Selection): ConditionFormValues {
  const patch: ConditionFormValues = {}
  for (const key of CONDITION_KEYS) {
    const left = chosenOptions(before, key).map((option) => option.code).join('\0')
    const right = chosenOptions(after, key)
    if (left === right.map((option) => option.code).join('\0')) continue
    if (right.length === 0) {
      patch[key] = null
      continue
    }
    const fields = right.map(toField)
    patch[key] = isCascadeKey(key) ? fields : fields[0]
  }
  return patch
}

export function readOptions(field: FieldValue | FieldValue[] | null | undefined): Option[] {
  if (!field) return []
  const list = Array.isArray(field) ? field : [field]
  return list.flatMap((item) => {
    if (!item?.value) return []
    return [{ code: String(item.value), name: readName(item.label) }]
  })
}

function toField(option: Option): FieldValue {
  return { value: option.code, label: option.name }
}

function readName(label: unknown): string {
  if (typeof label === 'string' || typeof label === 'number') return String(label)
  return ''
}
