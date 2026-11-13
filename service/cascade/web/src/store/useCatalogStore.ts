import { create } from 'zustand'
import {
  fetchDepartments,
  fetchDivisions,
  fetchStats,
  fetchTeams,
  type CatalogOption,
  type CatalogStats,
} from '../api/catalog'

type Slice = {
  options: CatalogOption[]
  serverMs: number
  roundTripMs: number
}

type Status = 'idle' | 'loading' | 'ready' | 'error'
type Source = 'api' | 'store' | null

type CatalogState = {
  stats: CatalogStats | null
  divisions: Slice | null
  departmentsByDivisionId: Record<number, Slice>
  teamsByDepartmentId: Record<number, Slice>
  divisionStatus: Status
  departmentStatus: Status
  teamStatus: Status
  departmentForId: number | null
  teamForId: number | null
  departmentSource: Source
  teamSource: Source
  error: string | null
  trace: string[]
  loadInitial: () => Promise<void>
  loadDepartments: (divisionId: number, force?: boolean) => Promise<void>
  loadTeams: (departmentId: number, force?: boolean) => Promise<void>
}

let divisionSeq = 0
let departmentSeq = 0
let teamSeq = 0
let teamEpoch = 0

function note(set: (partial: Partial<CatalogState> | ((state: CatalogState) => Partial<CatalogState>)) => void, line: string) {
  set((state) => ({ trace: [...state.trace, line].slice(-12) }))
}

export const useCatalogStore = create<CatalogState>((set, get) => ({
  stats: null,
  divisions: null,
  departmentsByDivisionId: {},
  teamsByDepartmentId: {},
  divisionStatus: 'idle',
  departmentStatus: 'idle',
  teamStatus: 'idle',
  departmentForId: null,
  teamForId: null,
  departmentSource: null,
  teamSource: null,
  error: null,
  trace: [],

  loadInitial: async () => {
    const seq = ++divisionSeq
    set({ divisionStatus: 'loading', error: null })
    note(set, `사업부 요청 #${seq} 시작`)
    const started = performance.now()
    try {
      const [stats, body] = await Promise.all([fetchStats(), fetchDivisions()])
      const roundTripMs = Math.round(performance.now() - started)
      if (seq !== divisionSeq) {
        note(set, `사업부 응답 #${seq} 버림 — 이미 #${divisionSeq}`)
        return
      }
      set({
        stats,
        divisions: { options: body.options, serverMs: body.elapsedMs, roundTripMs },
        divisionStatus: 'ready',
      })
      note(set, `사업부 응답 #${seq} 스토어에 저장 ${body.options.length}건 · 서버 ${body.elapsedMs}ms · 왕복 ${roundTripMs}ms`)
    } catch {
      if (seq !== divisionSeq) return
      set({ divisionStatus: 'error', error: '사업부를 가져오지 못했습니다. API(8140)를 확인하세요.' })
      note(set, `사업부 요청 #${seq} 실패`)
    }
  },

  loadDepartments: async (divisionId, force = false) => {
    const seq = ++departmentSeq
    teamEpoch += 1
    const cached = get().departmentsByDivisionId[divisionId]
    set({ teamStatus: 'idle', teamForId: null, teamSource: null })
    if (cached && !force) {
      set({
        departmentStatus: 'ready',
        departmentForId: divisionId,
        departmentSource: 'store',
      })
      note(set, `사업부 ${divisionId} 부서 — 스토어에서 꺼냄 ${cached.options.length}건`)
      return
    }
    set({
      departmentStatus: 'loading',
      departmentForId: divisionId,
      departmentSource: 'api',
      error: null,
    })
    note(set, `부서 요청 #${seq} 시작 (사업부 ${divisionId})`)
    const started = performance.now()
    try {
      const body = await fetchDepartments(divisionId)
      const roundTripMs = Math.round(performance.now() - started)
      if (seq !== departmentSeq) {
        note(set, `부서 응답 #${seq} 버림 — 이미 #${departmentSeq} (사업부 ${divisionId}, 서버 ${body.elapsedMs}ms)`)
        return
      }
      set((state) => ({
        departmentsByDivisionId: {
          ...state.departmentsByDivisionId,
          [divisionId]: { options: body.options, serverMs: body.elapsedMs, roundTripMs },
        },
        departmentStatus: 'ready',
        departmentSource: 'api',
      }))
      note(set, `부서 응답 #${seq} 스토어에 저장 ${body.options.length}건 · 서버 ${body.elapsedMs}ms · 왕복 ${roundTripMs}ms`)
    } catch {
      if (seq !== departmentSeq) return
      set({ departmentStatus: 'error', error: '부서를 가져오지 못했습니다.' })
      note(set, `부서 요청 #${seq} 실패`)
    }
  },

  loadTeams: async (departmentId, force = false) => {
    const seq = ++teamSeq
    const epoch = teamEpoch
    const cached = get().teamsByDepartmentId[departmentId]
    if (cached && !force) {
      set({ teamStatus: 'ready', teamForId: departmentId, teamSource: 'store' })
      note(set, `부서 ${departmentId} 팀 — 스토어에서 꺼냄 ${cached.options.length}건`)
      return
    }
    set({ teamStatus: 'loading', teamForId: departmentId, teamSource: 'api', error: null })
    note(set, `팀 요청 #${seq} 시작 (부서 ${departmentId})`)
    const started = performance.now()
    try {
      const body = await fetchTeams(departmentId)
      const roundTripMs = Math.round(performance.now() - started)
      if (seq !== teamSeq || epoch !== teamEpoch) {
        note(set, `팀 응답 #${seq} 버림 — 상위가 바뀌었거나 이미 #${teamSeq} (부서 ${departmentId}, 서버 ${body.elapsedMs}ms)`)
        return
      }
      set((state) => ({
        teamsByDepartmentId: {
          ...state.teamsByDepartmentId,
          [departmentId]: { options: body.options, serverMs: body.elapsedMs, roundTripMs },
        },
        teamStatus: 'ready',
        teamSource: 'api',
      }))
      note(set, `팀 응답 #${seq} 스토어에 저장 ${body.options.length}건 · 서버 ${body.elapsedMs}ms · 왕복 ${roundTripMs}ms`)
    } catch {
      if (seq !== teamSeq || epoch !== teamEpoch) return
      set({ teamStatus: 'error', error: '팀을 가져오지 못했습니다.' })
      note(set, `팀 요청 #${seq} 실패`)
    }
  },
}))
