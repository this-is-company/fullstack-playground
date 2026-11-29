import type { HierarchyRow, Option } from './types'

export function companyOptions(rows: readonly HierarchyRow[]): Option[] {
  return distinct(rows, (row) => row.companyCode, (row) => row.companyName)
}

export function divisionOptions(rows: readonly HierarchyRow[], companyCodes: readonly string[]): Option[] {
  if (companyCodes.length === 0) return []
  const allowed = new Set(companyCodes)
  return distinct(
    rows.filter((row) => allowed.has(row.companyCode)),
    (row) => row.divisionCode,
    (row) => row.divisionName,
  )
}

export function plantOptions(
  rows: readonly HierarchyRow[],
  companyCodes: readonly string[],
  divisionCodes: readonly string[],
): Option[] {
  if (companyCodes.length === 0 || divisionCodes.length === 0) return []
  const companies = new Set(companyCodes)
  const divisions = new Set(divisionCodes)
  return distinct(
    rows.filter((row) => companies.has(row.companyCode) && divisions.has(row.divisionCode)),
    (row) => row.plantCode,
    (row) => row.plantName,
  )
}

function distinct(
  rows: readonly HierarchyRow[],
  codeOf: (row: HierarchyRow) => string,
  nameOf: (row: HierarchyRow) => string,
): Option[] {
  const map = new Map<string, string>()
  for (const row of rows) {
    const code = codeOf(row)
    if (!map.has(code)) map.set(code, nameOf(row))
  }
  return [...map].map(([code, name]) => ({ code, name }))
}
