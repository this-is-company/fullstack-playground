import type { Extras, HierarchyRow, ItemQuery, Option } from './types'

type OptionsResponse = { options: Option[] }
type ItemsResponse = { items: Option[] }
type HierarchyResponse = { rows: HierarchyRow[] }

export function linesPath(companyCodes: readonly string[], plantCodes: readonly string[]): string {
  const params = new URLSearchParams()
  appendAll(params, 'companyCode', companyCodes)
  appendAll(params, 'plantCode', plantCodes)
  return `/api/conditions/lines?${params.toString()}`
}

export function crewsPath(divisionCodes: readonly string[], lineCodes: readonly string[]): string {
  const params = new URLSearchParams()
  appendAll(params, 'divisionCode', divisionCodes)
  appendAll(params, 'lineCode', lineCodes)
  return `/api/conditions/crews?${params.toString()}`
}

export function itemsPath(query: ItemQuery): string {
  const params = new URLSearchParams()
  appendAll(params, 'companyCode', query.companyCode)
  appendAll(params, 'divisionCode', query.divisionCode)
  appendAll(params, 'plantCode', query.plantCode)
  appendAll(params, 'lineCode', query.lineCode)
  appendAll(params, 'crewCode', query.crewCode)
  params.set('keyword', query.keyword)
  return `/api/conditions/items?${params.toString()}`
}

export function fetchHierarchy(): Promise<HierarchyRow[]> {
  return request<HierarchyResponse>('/api/conditions/hierarchy').then((body) => body.rows)
}

export function fetchLines(companyCodes: readonly string[], plantCodes: readonly string[]): Promise<Option[]> {
  return request<OptionsResponse>(linesPath(companyCodes, plantCodes)).then((body) => body.options)
}

export function fetchCrews(divisionCodes: readonly string[], lineCodes: readonly string[]): Promise<Option[]> {
  return request<OptionsResponse>(crewsPath(divisionCodes, lineCodes)).then((body) => body.options)
}

export function fetchItems(query: ItemQuery): Promise<Option[]> {
  return request<ItemsResponse>(itemsPath(query)).then((body) => body.items)
}

export function fetchExtras(): Promise<Extras> {
  return request<Extras>('/api/conditions/extras')
}

function appendAll(params: URLSearchParams, name: string, codes: readonly string[] | undefined) {
  for (const code of codes ?? []) {
    if (code) params.append(name, code)
  }
}

async function request<T>(path: string): Promise<T> {
  const response = await fetch(path)
  if (!response.ok) {
    let message = `요청에 실패했습니다. (${response.status})`
    try {
      const body = (await response.json()) as { message?: string }
      if (body.message) message = body.message
    } catch {
      // 본문이 없으면 상태 코드만 보여 준다.
    }
    throw new Error(message)
  }
  return response.json() as Promise<T>
}
