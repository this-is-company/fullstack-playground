import { isCascadeKey } from './catalog'
import { divisionOptions, plantOptions } from './hierarchy'
import { CASCADE_KEYS, CONDITION_KEYS, type CascadeKey, type ConditionKey, type HierarchyRow, type Option, type Selection } from './types'

/** 화면 순서와 별개로, 값이 바뀌면 더 이상 맞지 않는 하위 선택만 지운다. */
export function applySelection(
  current: Selection,
  key: ConditionKey,
  value: Option | Option[] | null,
  rows: readonly HierarchyRow[],
  multiple: ReadonlySet<CascadeKey>,
): Selection {
  const next: Selection = { ...current }
  const list = normalizeList(value)
  if (isCascadeKey(key)) {
    if (list.length) next[key] = list
    else delete next[key]
  } else if (list[0]) {
    next[key] = list[0]
  } else {
    delete next[key]
  }
  return alignSelection(next, rows, multiple, current)
}

export function alignSelection(
  selection: Selection,
  rows: readonly HierarchyRow[],
  multiple: ReadonlySet<CascadeKey>,
  previous: Selection = selection,
): Selection {
  const collapsed = collapseSingle(selection, multiple)
  return retainValid(collapsed, rows, previous)
}

export function projectSelection(
  selection: Selection,
  visible: readonly ConditionKey[],
  rows: readonly HierarchyRow[],
  multiple: ReadonlySet<CascadeKey>,
): Selection {
  const allowed = new Set(visible)
  const picked: Selection = {}
  for (const key of CONDITION_KEYS) {
    if (!allowed.has(key)) continue
    const value = selection[key]
    if (value == null) continue
    if (isCascadeKey(key)) picked[key] = chosenOptions(selection, key)
    else picked[key] = value as Option
  }
  return alignSelection(picked, rows, multiple, selection)
}

export function chosenOptions(selection: Selection, key: ConditionKey): Option[] {
  const value = selection[key]
  if (!value) return []
  return Array.isArray(value) ? value : [value]
}

export function chosenCodes(selection: Selection, key: ConditionKey): string[] {
  return chosenOptions(selection, key).map((option) => option.code)
}

export function sameSelection(left: Selection, right: Selection): boolean {
  return signature(left) === signature(right)
}

export function formatOptions(options: readonly Option[] | undefined): string {
  if (!options || options.length === 0) return '미선택'
  return options.map((option) => `${option.name} (${option.code})`).join(', ')
}

function collapseSingle(selection: Selection, multiple: ReadonlySet<CascadeKey>): Selection {
  const next: Selection = { ...selection }
  for (const key of CASCADE_KEYS) {
    if (multiple.has(key)) continue
    const list = next[key]
    if (list && list.length > 1) next[key] = [list[0]]
  }
  return next
}

function retainValid(selection: Selection, rows: readonly HierarchyRow[], previous: Selection): Selection {
  const next: Selection = { ...selection }
  if (rows.length > 0) {
    const companies = chosenOptions(next, 'company')
    const divisions = keepKnown(
      chosenOptions(next, 'division'),
      divisionOptions(rows, companies.map((option) => option.code)),
    )
    const plants = keepKnown(
      chosenOptions(next, 'plant'),
      plantOptions(
        rows,
        companies.map((option) => option.code),
        divisions.map((option) => option.code),
      ),
    )
    writeList(next, 'company', companies)
    writeList(next, 'division', divisions)
    writeList(next, 'plant', plants)
    if (plants.length === 0) delete next.line
  }
  if (chosenOptions(next, 'division').length === 0 && chosenOptions(next, 'line').length === 0) {
    delete next.crew
  }
  if (cascadeSignature(previous) !== cascadeSignature(next)) delete next.item
  return next
}

function keepKnown(selected: readonly Option[], allowed: readonly Option[]): Option[] {
  const codes = new Set(allowed.map((option) => option.code))
  return selected.filter((option) => codes.has(option.code))
}

function writeList(selection: Selection, key: CascadeKey, options: Option[]) {
  if (options.length === 0) delete selection[key]
  else selection[key] = options
}

function normalizeList(value: Option | Option[] | null): Option[] {
  if (!value) return []
  return Array.isArray(value) ? value.filter((option) => option.code) : value.code ? [value] : []
}

function codeKey(options: readonly Option[]): string {
  return options.map((option) => option.code).join('\0')
}

function cascadeSignature(selection: Selection): string {
  return CASCADE_KEYS.map((key) => codeKey(chosenOptions(selection, key))).join('|')
}

function signature(selection: Selection): string {
  return cascadeSignature(selection) + '#' + chosenOptions(selection, 'item').map((option) => option.code).join(',')
    + '#' + (['region', 'year', 'status', 'grade'] as const).map((key) => selection[key]?.code ?? '').join(',')
}
