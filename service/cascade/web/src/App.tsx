import { useEffect, useState } from 'react'
import { useCatalogStore } from './store/useCatalogStore'
import type { CatalogOption } from './api/catalog'

function optionLabel(option: CatalogOption) {
  return `${option.code} ${option.name}`
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function App() {
  const stats = useCatalogStore((s) => s.stats)
  const divisions = useCatalogStore((s) => s.divisions)
  const divisionStatus = useCatalogStore((s) => s.divisionStatus)
  const departmentsByDivisionId = useCatalogStore((s) => s.departmentsByDivisionId)
  const teamsByDepartmentId = useCatalogStore((s) => s.teamsByDepartmentId)
  const departmentStatus = useCatalogStore((s) => s.departmentStatus)
  const teamStatus = useCatalogStore((s) => s.teamStatus)
  const departmentForId = useCatalogStore((s) => s.departmentForId)
  const teamForId = useCatalogStore((s) => s.teamForId)
  const departmentSource = useCatalogStore((s) => s.departmentSource)
  const teamSource = useCatalogStore((s) => s.teamSource)
  const error = useCatalogStore((s) => s.error)
  const trace = useCatalogStore((s) => s.trace)
  const loadInitial = useCatalogStore((s) => s.loadInitial)
  const loadDepartments = useCatalogStore((s) => s.loadDepartments)
  const loadTeams = useCatalogStore((s) => s.loadTeams)

  const [divisionId, setDivisionId] = useState<number | null>(null)
  const [departmentId, setDepartmentId] = useState<number | null>(null)
  const [teamId, setTeamId] = useState<number | null>(null)
  const [racing, setRacing] = useState(false)

  useEffect(() => {
    void loadInitial()
  }, [loadInitial])

  const divisionOptions = divisionStatus === 'ready' ? divisions?.options ?? [] : []
  const departmentSlice = divisionId == null ? undefined : departmentsByDivisionId[divisionId]
  const departmentOptions =
    departmentStatus === 'ready' && departmentForId === divisionId ? departmentSlice?.options ?? [] : []
  const teamSlice = departmentId == null ? undefined : teamsByDepartmentId[departmentId]
  const teamOptions = teamStatus === 'ready' && teamForId === departmentId ? teamSlice?.options ?? [] : []

  function onDivision(next: number) {
    setDivisionId(next)
    setDepartmentId(null)
    setTeamId(null)
    void loadDepartments(next)
  }

  function onDepartment(next: number) {
    setDepartmentId(next)
    setTeamId(null)
    void loadTeams(next)
  }

  async function onRace() {
    if (divisionOptions.length < 2 || racing) return
    const first = divisionOptions[0]
    const second = divisionOptions[1]
    setRacing(true)
    setDepartmentId(null)
    setTeamId(null)
    setDivisionId(first.id)
    const late = loadDepartments(first.id, true)
    await wait(70)
    setDivisionId(second.id)
    await loadDepartments(second.id, true)
    await late
    setRacing(false)
  }

  return (
    <main className="page">
      <header className="mast">
        <p className="eyebrow">service / cascade</p>
        <h1>연쇄 셀렉트</h1>
        <p className="lead">
          옵션은 API에서 받아 Zustand store에 넣고, 셀렉트는 store만 읽습니다. 고른 값 자체는 이 화면의 state입니다.
          상위가 정해져야 다음 목록을 호출합니다.
        </p>
        {stats && (
          <p className="meta">
            팀 테이블 {stats.teamRows.toLocaleString('ko-KR')}행 · 셀렉트에 쓰는 팀 코드{' '}
            {stats.teamCodes.toLocaleString('ko-KR')}개 · 기동 측정 사업부 {stats.probeDivisionMs}ms / 부서{' '}
            {stats.probeDepartmentMs}ms / 팀 {stats.probeTeamMs}ms
          </p>
        )}
      </header>

      <section className="panel" aria-label="조회 조건">
        <div className="fields">
          <Field
            id="division"
            label="사업부"
            status={divisionStatus}
            source="api"
            slice={divisions}
            value={divisionId}
            placeholder={divisionStatus === 'loading' ? '불러오는 중' : '선택'}
            disabled={divisionStatus !== 'ready' || racing}
            options={divisionOptions}
            onChange={onDivision}
          />
          <Field
            id="department"
            label="부서"
            status={divisionId == null ? 'idle' : departmentStatus}
            source={departmentSource}
            slice={departmentStatus === 'ready' && departmentForId === divisionId ? departmentSlice ?? null : null}
            value={departmentId}
            placeholder={
              divisionId == null ? '사업부를 먼저 고르세요' : departmentStatus === 'loading' ? '불러오는 중' : '선택'
            }
            disabled={divisionId == null || departmentStatus === 'loading' || racing}
            options={departmentOptions}
            onChange={onDepartment}
          />
          <Field
            id="team"
            label="팀"
            status={departmentId == null ? 'idle' : teamStatus}
            source={teamSource}
            slice={teamStatus === 'ready' && teamForId === departmentId ? teamSlice ?? null : null}
            value={teamId}
            placeholder={
              departmentId == null ? '부서를 먼저 고르세요' : teamStatus === 'loading' ? '불러오는 중' : '선택'
            }
            disabled={departmentId == null || teamStatus === 'loading'}
            options={teamOptions}
            onChange={setTeamId}
          />
        </div>

        <div className="actions">
          <button type="button" onClick={() => void onRace()} disabled={divisionOptions.length < 2 || racing}>
            {racing ? '응답을 기다리는 중' : '끝나기 전에 다음 사업부로 바꾸기'}
          </button>
          <p className="hint">
            첫 사업부 요청이 돌아오기 전에 두 번째 사업부로 바꿉니다. 먼저 도착해도 화면에는 넣지 않습니다. 같은 사업부를
            다시 고르면 store에 있던 목록을 그대로 씁니다.
          </p>
        </div>
        {error && <p className="error">{error}</p>}
      </section>

      <section className="trace" aria-live="polite">
        <h2>store에 들어간 순서</h2>
        {trace.length === 0 ? (
          <p className="empty">아직 요청이 없습니다.</p>
        ) : (
          <ol>
            {trace.map((line, index) => (
              <li key={`${index}-${line}`}>{line}</li>
            ))}
          </ol>
        )}
      </section>
    </main>
  )
}

function Field(props: {
  id: string
  label: string
  status: 'idle' | 'loading' | 'ready' | 'error'
  source: 'api' | 'store' | null
  slice: { options: CatalogOption[]; serverMs: number; roundTripMs: number } | null
  value: number | null
  placeholder: string
  disabled: boolean
  options: CatalogOption[]
  onChange: (id: number) => void
}) {
  const detail =
    props.status === 'loading'
      ? 'API 응답을 기다리는 중'
      : props.status === 'ready' && props.slice && props.source === 'store'
        ? `스토어에서 꺼냄 · 저장해 둔 서버 ${props.slice.serverMs}ms`
        : props.status === 'ready' && props.slice && props.source === 'api'
          ? `방금 저장 · 서버 ${props.slice.serverMs}ms · 왕복 ${props.slice.roundTripMs}ms · ${props.slice.options.length}건`
          : props.status === 'error'
            ? '실패'
            : '아직 없음'

  return (
    <label className="field" htmlFor={props.id}>
      <span className="field-label">{props.label}</span>
      <select
        id={props.id}
        value={props.value ?? ''}
        disabled={props.disabled}
        aria-busy={props.status === 'loading'}
        onChange={(event) => {
          if (event.target.value === '') return
          props.onChange(Number(event.target.value))
        }}
      >
        <option value="">{props.placeholder}</option>
        {props.options.map((option) => (
          <option key={option.id} value={option.id}>
            {optionLabel(option)}
          </option>
        ))}
      </select>
      <span className={`detail detail-${props.status}`}>{detail}</span>
    </label>
  )
}
