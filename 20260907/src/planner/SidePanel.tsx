import { useEffect, useState, type FormEvent } from "react";
import {
  formatClock,
  formatDuration,
  fromHm,
  kindLabel,
  leaveKindOf,
  sliceHost,
  straySlices,
  leaveWindow,
  toHm,
  weekdayLong,
  parseDate,
  RULES,
  dayAdvice,
} from "./logic";
import type { DayPlan, Diary, EventKind, LeaveKind, PlanEvent, PlanSlice, SlicePlace, SleepInput, Transport, Vacation } from "./types";

interface Draft {
  title: string;
  date: string;
  kind: EventKind;
  at: string;
  timed: boolean;
  stayH: number;
  stayM: number;
  transport: Transport;
  exercise: boolean;
  note: string;
}

function blank(date: string, kind: EventKind = "commute"): Draft {
  const stayH = kind === "home" ? 1 : kind === "outing" ? 2 : kind === "trip" ? 6 : 9;
  const transport: Transport = kind === "commute" ? "car" : "basic";
  const at = kind === "commute" ? "09:00" : kind === "home" ? "08:00" : "14:00";
  return { title: "", date, kind, at, timed: true, stayH, stayM: 0, transport, exercise: false, note: "" };
}

function toDraft(event: PlanEvent): Draft {
  return {
    title: event.title,
    date: event.date,
    kind: event.kind,
    at: event.atMin == null ? "09:00" : toHm(event.atMin),
    timed: event.atMin != null,
    stayH: Math.floor(event.stayMin / 60),
    stayM: event.stayMin % 60,
    transport: event.transport,
    exercise: event.exercise,
    note: event.note,
  };
}

function uid(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

const KINDS: EventKind[] = ["home", "commute", "outing", "trip"];

interface SidePanelProps {
  date: string;
  plan?: DayPlan;
  events: PlanEvent[];
  vacations: Vacation[];
  sleep: SleepInput;
  diary: Diary;
  editing: PlanEvent | null;
  onSave: (event: PlanEvent) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
  onCancelEdit: () => void;
  onAddVacation: (vacation: Vacation) => void;
  onDeleteVacation: (id: string) => void;
  onSetSleep: (date: string, bed: number) => void;
  onClearSleep: (date: string) => void;
  onSetDiary: (date: string, text: string) => void;
  onAddSlice: (eventId: string, slice: PlanSlice) => void;
  onDeleteSlice: (eventId: string, sliceId: string) => void;
  onOpenDay: () => void;
}

export function SidePanel({
  date,
  plan,
  events,
  vacations,
  sleep,
  diary,
  editing,
  onSave,
  onDelete,
  onEdit,
  onCancelEdit,
  onAddVacation,
  onDeleteVacation,
  onSetSleep,
  onClearSleep,
  onSetDiary,
  onAddSlice,
  onDeleteSlice,
  onOpenDay,
}: SidePanelProps) {
  const [draft, setDraft] = useState<Draft>(() => blank(date));
  const [error, setError] = useState("");
  const [vacTitle, setVacTitle] = useState("휴가");
  const [vacLeave, setVacLeave] = useState<LeaveKind>("full");
  const [vacStart, setVacStart] = useState(date);
  const [vacEnd, setVacEnd] = useState(date);
  const [vacFrom, setVacFrom] = useState("09:00");
  const [vacTo, setVacTo] = useState("13:00");
  const [vacError, setVacError] = useState("");
  const [sleepOn, setSleepOn] = useState(false);
  const [sleepAt, setSleepAt] = useState("22:00");
  const [afterMidnight, setAfterMidnight] = useState(false);
  const [sliceFor, setSliceFor] = useState<string | null>(null);
  const [sliceTitle, setSliceTitle] = useState("");
  const [slicePlace, setSlicePlace] = useState<SlicePlace>("stay");
  const [sliceFrom, setSliceFrom] = useState("11:00");
  const [sliceTo, setSliceTo] = useState("12:00");
  const [sliceError, setSliceError] = useState("");

  useEffect(() => {
    if (editing) {
      setDraft(toDraft(editing));
      setError("");
      return;
    }
    setDraft(blank(date));
    setError("");
  }, [editing, date]);

  useEffect(() => {
    const stored = sleep[date];
    if (stored == null || !Number.isFinite(stored)) {
      setSleepOn(false);
      setSleepAt("22:00");
      setAfterMidnight(false);
      return;
    }
    setSleepOn(true);
    setAfterMidnight(stored >= 0);
    setSleepAt(toHm(stored >= 0 ? stored : stored + 1440));
  }, [date, sleep]);

  useEffect(() => {
    setVacStart(date);
    setVacEnd(date);
  }, [date]);

  const dayEvents = events.filter((event) => event.date === date);
  const day = parseDate(date);

  function changeKind(kind: EventKind) {
    setDraft((current) => {
      const next = blank(current.date, kind);
      return { ...next, title: current.title, note: current.note };
    });
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const title = draft.title.trim();
    if (!title) {
      setError("이름을 적어 주세요.");
      return;
    }
    const stayMin = Number(draft.stayH) * 60 + Number(draft.stayM);
    if (!Number.isFinite(stayMin) || stayMin <= 0) {
      setError("하는 시간을 1분 이상 적어 주세요.");
      return;
    }
    let atMin: number | null = null;
    if (draft.timed) {
      atMin = fromHm(draft.at);
      if (atMin == null) {
        setError("시각은 09:00처럼 적어 주세요.");
        return;
      }
    }
    onSave({
      id: editing?.id ?? uid(),
      title,
      date: draft.date,
      kind: draft.kind,
      atMin,
      stayMin,
      transport: draft.kind === "home" ? "basic" : draft.transport,
      exercise: draft.kind === "commute" && draft.exercise,
      note: draft.note.trim(),
      slices: editing?.slices,
    });
    setError("");
  }

  function saveSleep() {
    const clock = fromHm(sleepAt);
    if (clock == null) return;
    onSetSleep(date, afterMidnight ? clock : clock - 1440);
  }

  function pickLeave(kind: LeaveKind) {
    setVacLeave(kind);
    setVacError("");
    if (kind === "morning") {
      setVacFrom("09:00");
      setVacTo("13:00");
      setVacEnd(vacStart);
      if (vacTitle === "휴가" || vacTitle === "오후 반차") setVacTitle("오전 반차");
      return;
    }
    if (kind === "afternoon") {
      setVacFrom("14:00");
      setVacTo("18:00");
      setVacEnd(vacStart);
      if (vacTitle === "휴가" || vacTitle === "오전 반차") setVacTitle("오후 반차");
      return;
    }
    if (vacTitle === "오전 반차" || vacTitle === "오후 반차") setVacTitle("휴가");
  }

  function addVacation(event: FormEvent) {
    event.preventDefault();
    if (!vacStart) {
      setVacError("날짜를 정해 주세요.");
      return;
    }
    if (vacLeave === "full") {
      if (!vacEnd || vacEnd < vacStart) {
        setVacError("끝나는 날이 시작보다 앞섭니다.");
        return;
      }
      onAddVacation({
        id: uid(),
        title: vacTitle.trim() || "휴가",
        start: vacStart,
        end: vacEnd,
        leave: "full",
      });
      setVacError("");
      setVacTitle("휴가");
      return;
    }
    const fromMin = fromHm(vacFrom);
    const toMin = fromHm(vacTo);
    if (fromMin == null || toMin == null || toMin <= fromMin) {
      setVacError("끝나는 시각이 시작 시각보다 뒤여야 합니다.");
      return;
    }
    onAddVacation({
      id: uid(),
      title: vacTitle.trim() || (vacLeave === "morning" ? "오전 반차" : "오후 반차"),
      start: vacStart,
      end: vacStart,
      leave: vacLeave,
      fromMin,
      toMin,
    });
    setVacError("");
  }

  function vacationWhen(vacation: Vacation): string {
    const window = leaveWindow(vacation);
    if (!window) return vacation.start === vacation.end ? vacation.start : `${vacation.start} – ${vacation.end}`;
    return `${vacation.start} ${formatClock(window.from)}–${formatClock(window.to)}`;
  }

  function openSlice(event: PlanEvent) {
    const blocks = plan?.blocks ?? [];
    const canTravel = blocks.some((block) => block.eventId === event.id && block.tone === "travel");
    setSliceFor(event.id);
    setSliceTitle("");
    setSlicePlace(canTravel ? "travel" : "stay");
    setSliceFrom(canTravel ? "08:20" : "11:00");
    setSliceTo(canTravel ? "09:00" : "12:00");
    setSliceError("");
  }

  function addSlice(event: FormEvent, item: PlanEvent) {
    event.preventDefault();
    const title = sliceTitle.trim();
    if (!title) {
      setSliceError("이름을 적어 주세요.");
      return;
    }
    const fromMin = fromHm(sliceFrom);
    const toMin = fromHm(sliceTo);
    if (fromMin == null || toMin == null || toMin <= fromMin) {
      setSliceError("끝나는 시각이 시작보다 뒤여야 합니다.");
      return;
    }
    const host = sliceHost(plan?.blocks ?? [], item.id, slicePlace, fromMin, toMin);
    if (!host) {
      setSliceError(slicePlace === "travel" ? "가는 길이나 오는 길 안에 다 들어가야 합니다." : "머무는 시간 안에 다 들어가야 합니다.");
      return;
    }
    onAddSlice(item.id, { id: uid(), title, place: slicePlace, fromMin, toMin });
    setSliceTitle("");
    setSliceError("");
  }

  const stayLabel = draft.kind === "home" ? "하는 시간" : draft.kind === "commute" ? "회사에 있는 시간" : "그곳에 있는 시간";
  const atLabel = draft.kind === "home" ? "시작 시각" : "도착 시각";

  return (
    <aside className="tp-side">
      <header className="tp-side-head">
        <div>
          <p>{date.replace(/-/g, ". ")}</p>
          <h2>
            {day.getMonth() + 1}월 {day.getDate()}일 {weekdayLong(day)}
          </h2>
        </div>
        <button type="button" className="tp-text-btn" onClick={onOpenDay}>
          하루 시간표
        </button>
      </header>

      <section className="tp-card tp-diary">
        <h3>하루 일기</h3>
        <textarea
          value={diary[date] ?? ""}
          placeholder="이 날의 일을 적어 둡니다."
          onChange={(event) => onSetDiary(date, event.target.value)}
        />
        <p>보관함을 연결하면 아이폰 Obsidian의 일기 폴더에 {date}.md 로 같은 글이 보입니다.</p>
      </section>

      {plan && (
        <section className="tp-card">
          <h3>수면</h3>
          <dl className="tp-sleep-grid">
            <div>
              <dt>지난밤</dt>
              <dd>
                {formatClock(plan.wake - plan.sleepLastNight)} · {formatDuration(plan.sleepLastNight)}
              </dd>
            </div>
            <div>
              <dt>오늘 기상</dt>
              <dd>{formatClock(plan.wake)}</dd>
            </div>
            <div>
              <dt>권장 취침</dt>
              <dd>{formatClock(plan.recommendedBed)}</dd>
            </div>
            <div>
              <dt>일정 반영 취침</dt>
              <dd>{formatClock(plan.bed)}</dd>
            </div>
            <div>
              <dt>오늘 밤 수면</dt>
              <dd>{formatDuration(plan.sleepTonight)}</dd>
            </div>
          </dl>
          <p className="tp-note">
            {plan.bedSource === "input"
              ? "지난밤 취침은 직접 적은 시각입니다."
              : plan.bedSource === "previous"
                ? "지난밤 취침은 전날 계산을 이어 받았습니다."
                : "지난밤 기록이 없어 22:00에 잔 것으로 봤습니다."}{" "}
            {plan.sleepLastNight < RULES.sleepTargetMin
              ? `7시간보다 ${formatDuration(RULES.sleepTargetMin - plan.sleepLastNight)} 모자라, 취침을 앞당겼습니다.`
              : "지난밤은 7시간이 됩니다."}
          </p>
          <label className="tp-checkline">
            <input
              type="checkbox"
              checked={sleepOn}
              onChange={(event) => {
                if (!event.target.checked) {
                  setSleepOn(false);
                  onClearSleep(date);
                  return;
                }
                setSleepOn(true);
              }}
            />
            지난밤 취침을 직접 적기
          </label>
          {sleepOn && (
            <div className="tp-inline">
              <select value={afterMidnight ? "after" : "before"} onChange={(event) => setAfterMidnight(event.target.value === "after")}>
                <option value="before">전날 저녁</option>
                <option value="after">오늘 새벽</option>
              </select>
              <input type="time" value={sleepAt} onChange={(event) => setSleepAt(event.target.value)} />
              <button type="button" onClick={saveSleep}>
                반영
              </button>
            </div>
          )}
        </section>
      )}

      {plan && dayAdvice(plan).length > 0 && (
        <section className="tp-card" aria-label="오늘 권유">
          <h3>오늘 권유</h3>
          {dayAdvice(plan).map((line) => (
            <p key={line} className="tp-note">
              {line}
            </p>
          ))}
        </section>
      )}

      {plan && plan.warnings.length > 0 && (
        <section className="tp-warn" aria-label="시간 경고">
          {plan.warnings.map((warning) => (
            <p key={warning}>{warning}</p>
          ))}
        </section>
      )}

      {plan && (
        <section className="tp-card">
          <h3>계산된 시간</h3>
          {plan.blocks.some((block) => block.tone === "gap") && (
            <p className="tp-note">
              다른 일정과 반차와 식사와 집안일을 빼고 남은 여유는{" "}
              {formatDuration(
                plan.blocks.filter((block) => block.tone === "gap").reduce((sum, block) => sum + block.end - block.start, 0),
              )}
              입니다.
            </p>
          )}
          <ol className="tp-times">
            <li>
              <b>{formatClock(plan.wake)}</b>
              <span>기상</span>
            </li>
            {plan.blocks.map((block) => (
              <li key={block.id} className={`tone-${block.tone}`}>
                <b>
                  {formatClock(block.start)}–{formatClock(block.end)}
                </b>
                <button type="button" className="tp-link" disabled={!block.eventId} onClick={() => block.eventId && onEdit(block.eventId)}>
                  {block.label}
                </button>
                {block.detail && <small>{block.detail}</small>}
              </li>
            ))}
            <li>
              <b>{formatClock(plan.bed)}</b>
              <span>취침 · 내일 기상까지 {formatDuration(plan.sleepTonight)}</span>
            </li>
          </ol>
        </section>
      )}

      {plan && plan.checklist.length > 0 && (
        <section className="tp-card">
          <h3>준비</h3>
          {plan.checklist.map((group) => (
            <div key={group.eventId} className="tp-check">
              <h4>
                {kindLabel(group.kind)} · {group.title}
              </h4>
              <ol>
                {group.items.map((item, index) => (
                  <li key={`${group.eventId}-${index}`}>
                    {item.when && <b>{item.when}</b>}
                    <span>{item.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </section>
      )}

      <section className="tp-card">
        <h3>이 날의 일정</h3>
        {dayEvents.length === 0 && <p className="tp-note">아직 없습니다. 아래 칸에 출근, 외출, 놀러가기, 일상을 넣으면 준비와 이동이 붙습니다.</p>}
        <ul className="tp-event-list">
          {dayEvents.map((event) => {
            const blocks = plan?.blocks ?? [];
            const canTravel = blocks.some((block) => block.eventId === event.id && block.tone === "travel");
            const canStay = blocks.some((block) => block.eventId === event.id && block.tone === "stay");
            const outside = straySlices(event, blocks);
            const fromProject = event.projectId != null;
            return (
              <li key={event.id} className="tp-event-item">
                <div className="tp-event-row">
                  {fromProject ? (
                    <div>
                      <b>{event.title}</b>
                      <small>
                        프로젝트
                        {event.atMin != null ? ` · 일과 시작 ${formatClock(event.atMin)}` : ""}
                      </small>
                    </div>
                  ) : (
                    <button type="button" onClick={() => onEdit(event.id)}>
                      <b>{event.title}</b>
                      <small>
                        {kindLabel(event.kind)}
                        {event.atMin != null ? ` · ${event.kind === "home" ? "시작" : "도착"} ${formatClock(event.atMin)}` : " · 앞 일정에 이어서"}
                      </small>
                    </button>
                  )}
                  {!fromProject && (
                    <button type="button" className="tp-danger" onClick={() => onDelete(event.id)} aria-label={`${event.title} 삭제`}>
                      삭제
                    </button>
                  )}
                </div>
                {(event.slices ?? []).length > 0 && (
                  <ul className="tp-slice-list">
                    {(event.slices ?? []).map((slice) => (
                      <li key={slice.id}>
                        <span>
                          {slice.title} · {slice.place === "travel" ? "이동" : "머무는 시간"} · {formatClock(slice.fromMin)}–{formatClock(slice.toMin)}
                          {outside.some((item) => item.id === slice.id) ? " · 구간 밖" : ""}
                        </span>
                        <button type="button" className="tp-danger" onClick={() => onDeleteSlice(event.id, slice.id)} aria-label={`${slice.title} 삭제`}>
                          삭제
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                {!fromProject && (canTravel || canStay) && sliceFor !== event.id && (
                  <button type="button" className="tp-text-btn" onClick={() => openSlice(event)}>
                    이 안에 넣기
                  </button>
                )}
                {sliceFor === event.id && (
                  <form className="tp-form tp-slice-form" onSubmit={(formEvent) => addSlice(formEvent, event)}>
                    <label>
                      이름
                      <input value={sliceTitle} onChange={(input) => setSliceTitle(input.target.value)} placeholder="영화, 회의, 티타임" />
                    </label>
                    {canTravel && canStay && (
                      <div className="tp-kinds" role="group" aria-label="겹치는 구간">
                        <button type="button" aria-pressed={slicePlace === "travel"} className={slicePlace === "travel" ? "is-on" : ""} onClick={() => setSlicePlace("travel")}>
                          이동
                        </button>
                        <button type="button" aria-pressed={slicePlace === "stay"} className={slicePlace === "stay" ? "is-on" : ""} onClick={() => setSlicePlace("stay")}>
                          머무는 시간
                        </button>
                      </div>
                    )}
                    <div className="tp-split">
                      <label>
                        시작
                        <input type="time" value={sliceFrom} onChange={(input) => setSliceFrom(input.target.value)} />
                      </label>
                      <label>
                        끝
                        <input type="time" value={sliceTo} onChange={(input) => setSliceTo(input.target.value)} />
                      </label>
                    </div>
                    {sliceError && <p className="tp-form-error">{sliceError}</p>}
                    <div className="tp-form-actions">
                      <button type="submit">넣기</button>
                      <button type="button" className="tp-ghost" onClick={() => setSliceFor(null)}>
                        취소
                      </button>
                    </div>
                  </form>
                )}
              </li>
            );
          })}
        </ul>

        <form id="planner-form" className="tp-form" onSubmit={submit}>
          <h4>{editing ? "일정 수정" : "일정 추가"}</h4>
          <div className="tp-kinds" role="group" aria-label="일정 종류">
            {KINDS.map((kind) => (
              <button key={kind} type="button" aria-pressed={draft.kind === kind} className={draft.kind === kind ? "is-on" : ""} onClick={() => changeKind(kind)}>
                {kindLabel(kind)}
              </button>
            ))}
          </div>
          <label>
            이름
            <input value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} placeholder={draft.kind === "commute" ? "회사" : draft.kind === "trip" ? "나들이" : "이름"} />
          </label>
          <label>
            날짜
            <input type="date" value={draft.date} onChange={(event) => setDraft({ ...draft, date: event.target.value })} />
          </label>
          <label className="tp-checkline">
            <input type="checkbox" checked={draft.timed} onChange={(event) => setDraft({ ...draft, timed: event.target.checked })} />
            {atLabel}을 정한다. 끄면 앞 일정이 끝난 뒤 1시간 뒤에 붙습니다.
          </label>
          {draft.timed && (
            <label>
              {atLabel}
              <input type="time" value={draft.at} onChange={(event) => setDraft({ ...draft, at: event.target.value })} />
            </label>
          )}
          <div className="tp-split">
            <label>
              {stayLabel}
              <span className="tp-inline">
                <input type="number" min={0} max={18} value={draft.stayH} onChange={(event) => setDraft({ ...draft, stayH: Number(event.target.value) })} />
                시간
                <input type="number" min={0} max={59} value={draft.stayM} onChange={(event) => setDraft({ ...draft, stayM: Number(event.target.value) })} />
                분
              </span>
            </label>
          </div>
          {draft.kind !== "home" && (
            <fieldset>
              <legend>이동</legend>
              <label>
                <input type="radio" name="transport" checked={draft.transport === "car"} onChange={() => setDraft({ ...draft, transport: "car" })} />
                차 1시간
              </label>
              <label>
                <input type="radio" name="transport" checked={draft.transport === "transit"} onChange={() => setDraft({ ...draft, transport: "transit" })} />
                대중교통 2시간
              </label>
              <label>
                <input type="radio" name="transport" checked={draft.transport === "basic"} onChange={() => setDraft({ ...draft, transport: "basic" })} />
                이동 1시간
              </label>
              <label>
                <input type="radio" name="transport" checked={draft.transport === "near"} onChange={() => setDraft({ ...draft, transport: "near" })} />
                이동 30분
              </label>
            </fieldset>
          )}
          {draft.kind === "commute" && (
            <label className="tp-checkline">
              <input type="checkbox" checked={draft.exercise} onChange={(event) => setDraft({ ...draft, exercise: event.target.checked })} />
              아침 운동 1시간
            </label>
          )}
          <label>
            메모
            <input value={draft.note} onChange={(event) => setDraft({ ...draft, note: event.target.value })} placeholder="챙길 것" />
          </label>
          {error && <p className="tp-form-error">{error}</p>}
          <div className="tp-form-actions">
            <button type="submit">{editing ? "수정 반영" : "추가"}</button>
            {editing && (
              <button type="button" className="tp-ghost" onClick={onCancelEdit}>
                취소
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="tp-card">
        <h3>휴가</h3>
        <form onSubmit={addVacation} className="tp-form">
          <div className="tp-kinds" role="group" aria-label="휴가 종류">
            {(
              [
                ["full", "종일"],
                ["morning", "오전 반차"],
                ["afternoon", "오후 반차"],
              ] as const
            ).map(([kind, label]) => (
              <button key={kind} type="button" aria-pressed={vacLeave === kind} className={vacLeave === kind ? "is-on" : ""} onClick={() => pickLeave(kind)}>
                {label}
              </button>
            ))}
          </div>
          <label>
            이름
            <input value={vacTitle} onChange={(event) => setVacTitle(event.target.value)} />
          </label>
          {vacLeave === "full" ? (
            <div className="tp-split">
              <label>
                시작
                <input type="date" value={vacStart} onChange={(event) => setVacStart(event.target.value)} />
              </label>
              <label>
                끝
                <input type="date" value={vacEnd} onChange={(event) => setVacEnd(event.target.value)} />
              </label>
            </div>
          ) : (
            <>
              <label>
                날짜
                <input type="date" value={vacStart} onChange={(event) => setVacStart(event.target.value)} />
              </label>
              <div className="tp-split">
                <label>
                  시작
                  <input type="time" value={vacFrom} onChange={(event) => setVacFrom(event.target.value)} />
                </label>
                <label>
                  끝
                  <input type="time" value={vacTo} onChange={(event) => setVacTo(event.target.value)} />
                </label>
              </div>
            </>
          )}
          {vacError && <p className="tp-form-error">{vacError}</p>}
          <button type="submit">{vacLeave === "full" ? "휴가로 표시" : "반차로 표시"}</button>
        </form>
        <ul className="tp-event-list">
          {vacations.map((vacation) => (
            <li key={vacation.id}>
              <span>
                <b>{vacation.title}</b>
                <small>
                  {leaveKindOf(vacation) === "full" ? "종일 · " : leaveKindOf(vacation) === "morning" ? "오전 반차 · " : "오후 반차 · "}
                  {vacationWhen(vacation)}
                </small>
              </span>
              <button type="button" className="tp-danger" onClick={() => onDeleteVacation(vacation.id)}>
                삭제
              </button>
            </li>
          ))}
        </ul>
      </section>

      <details className="tp-rules">
        <summary>시간 규칙</summary>
        <ul>
          <li>행동과 행동 사이는 1시간입니다. 한 번의 외출 안에서는 준비, 가는 길, 머무는 시간, 오는 길, 정리를 이어서 붙입니다.</li>
          <li>기상은 05:00입니다. 준비가 그보다 이르면 그만큼 일찍 일어나야 한다고 표시합니다.</li>
          <li>수면 목표는 7시간입니다. 전날 늦게 자서 모자라지면 다음 취침을 부족한 만큼, 한 번에 최대 2시간 앞당깁니다. 5시간만 잔 날은 20:00이 권장이고, 저녁 6시보다 일찍은 잡지 않습니다.</li>
          <li>출근 준비는 1시간입니다. 운동하는 날은 준비 뒤에 1시간을 더합니다.</li>
          <li>차는 1시간, 이동은 1시간 또는 30분, 대중교통은 기다리는 시간까지 넣어 2시간입니다. 오는 길도 같습니다.</li>
          <li>외출과 놀러가기는 준비 1시간, 가는 길, 머무는 시간, 오는 길, 정리 1시간입니다.</li>
          <li>집에서 하는 일상에는 이동을 붙이지 않습니다.</li>
          <li>아침은 08:00, 점심은 12:00, 저녁은 18:00에 1시간입니다. 외출이나 출근이나 놀러가기와 겹치면 그 끼니는 넣지 않습니다. 아침 7:00–9:00이나 저녁 19:00–21:00이 통째로 막히지 않았을 때만 아침과 저녁을 따로 두며, 기본 시각이 겹치면 그 일정 앞에 붙입니다.</li>
          <li>집에서 저녁을 먹으면 그 뒤에 집안일을 둡니다. 평일은 30분, 주말과 휴일과 종일 휴가는 1시간입니다. 저녁이 외출이나 출근이나 놀러가기와 겹치면 저녁과 집안일은 넣지 않습니다. 일요일 20:00에는 가족회의 1시간을 둡니다. 그 시각에 밖에 있으면 넣지 않습니다.</li>
          <li>종일 휴가는 그 날 전체를 쉽니다. 오전 반차와 오후 반차는 정한 시각만 쉬고, 그 시간과 출근이 겹치면 알려 줍니다.</li>
        </ul>
      </details>
    </aside>
  );
}
