import { useQuery } from '@tanstack/react-query'
import { fetchCrews, fetchExtras, fetchHierarchy, fetchItems, fetchLines } from './api'
import type { ItemQuery } from './types'

export function useHierarchy() {
  return useQuery({
    queryKey: ['conditions', 'hierarchy'],
    queryFn: fetchHierarchy,
    staleTime: Infinity,
  })
}

export function useLines(companyCodes: readonly string[], plantCodes: readonly string[], active: boolean) {
  const companies = [...companyCodes].sort()
  const plants = [...plantCodes].sort()
  return useQuery({
    queryKey: ['conditions', 'lines', companies, plants],
    queryFn: () => fetchLines(companies, plants),
    enabled: active && companies.length > 0 && plants.length > 0,
    staleTime: 0,
  })
}

export function useCrews(divisionCodes: readonly string[], lineCodes: readonly string[], active: boolean) {
  const divisions = [...divisionCodes].sort()
  const lines = [...lineCodes].sort()
  return useQuery({
    queryKey: ['conditions', 'crews', divisions, lines],
    queryFn: () => fetchCrews(divisions, lines),
    enabled: active && (divisions.length > 0 || lines.length > 0),
    staleTime: 0,
  })
}

export function useExtras(active: boolean) {
  return useQuery({
    queryKey: ['conditions', 'extras'],
    queryFn: fetchExtras,
    enabled: active,
    staleTime: Infinity,
  })
}

export function useItems(query: ItemQuery, active: boolean) {
  return useQuery({
    queryKey: ['conditions', 'items', query],
    queryFn: () => fetchItems(query),
    enabled: active && query.keyword.trim().length >= 1,
    staleTime: 0,
  })
}
