export type CatalogOption = {
  id: number
  code: string
  name: string
}

export type CatalogResponse = {
  elapsedMs: number
  optionCount: number
  options: CatalogOption[]
}

export type CatalogStats = {
  divisions: number
  departments: number
  teamsPerDepartment: number
  repeatsPerTeam: number
  teamRows: number
  teamCodes: number
  probeDivisionMs: number
  probeDepartmentMs: number
  probeTeamMs: number
}

const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:8140'

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`)
  if (!response.ok) {
    throw new Error(`${response.status}`)
  }
  return response.json() as Promise<T>
}

export function fetchStats(): Promise<CatalogStats> {
  return getJson('/api/catalog/stats')
}

export function fetchDivisions(): Promise<CatalogResponse> {
  return getJson('/api/catalog/divisions')
}

export function fetchDepartments(divisionId: number): Promise<CatalogResponse> {
  return getJson(`/api/catalog/divisions/${divisionId}/departments`)
}

export function fetchTeams(departmentId: number): Promise<CatalogResponse> {
  return getJson(`/api/catalog/departments/${departmentId}/teams`)
}
