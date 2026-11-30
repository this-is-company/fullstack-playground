import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { DayView, Legend, MonthView, WeekView, YearView } from "./CalendarViews";
import { addDays, addDaysKey, formatHeading, parseDate, planRange, startOfDay, startOfWeek, toKey, weekdayLong } from "./logic";
import { SidePanel } from "./SidePanel";
import { loadStore, saveStore } from "./storage";
import type { Diary, PlanEvent, PlanSlice, Store, Vacation, ViewMode, WeatherDay } from "./types";
import {
  applyDiaryNotes,
  canConnectVault,
  loadVaultHandle,
  loadVaultHolidays,
  mergeStores,
  omitProjectSchedule,
  pickVaultFolder,
  overlayProjectSchedule,
  readDiaryNotes,
  readLatestProjectSchedule,
  readPublicWeather,
  readVaultFile,
  readVaultWeather,
  requestVaultPermission,
  saveVaultHandle,
  toStore,
  vaultPermission,
  writeDiaryNotes,
  writeVaultFile,
  type SyncFile,
} from "./vaultSync";
import "./planner.css";

function syncText(label: SyncLabel, vaultName: string): string {
  if (label === "checking") return "보관함 확인 중";
  if (label === "saving") return "저장 중";
  if (label === "saved") return vaultName ? `${vaultName}에 일정과 일기 자동 저장` : "일정과 일기 자동 저장";
  if (label === "error") return "보관함 저장 실패";
  if (label === "unsupported") return "이 브라우저는 폴더 자동 저장을 지원하지 않습니다";
  return "";
}

function daySpan(start: string, end: string): number {
  return Math.round((parseDate(end).getTime() - parseDate(start).getTime()) / 86400000) + 1;
}

function visibleBounds(view: ViewMode, cursor: Date, selected: string): { start: string; end: string } {
  let start = startOfDay(cursor);
  let end = startOfDay(cursor);
  if (view === "week") {
    start = startOfWeek(cursor);
    end = addDays(start, 6);
  } else if (view === "month") {
    start = startOfWeek(new Date(cursor.getFullYear(), cursor.getMonth(), 1));
    end = addDays(start, 41);
  } else if (view === "year") {
    start = new Date(cursor.getFullYear(), 0, 1);
    end = new Date(cursor.getFullYear(), 11, 31);
  }
  const picked = parseDate(selected);
  if (picked < start) start = picked;
  if (picked > end) end = picked;
  return { start: toKey(start), end: toKey(end) };
}

type SyncLabel = "checking" | "need-connect" | "need-permission" | "saving" | "saved" | "error" | "unsupported";

export function PlannerPage() {
  const [store, setStore] = useState(loadStore);
  const [scheduleEvents, setScheduleEvents] = useState<PlanEvent[]>([]);
  const [weather, setWeather] = useState<WeatherDay[]>([]);
  const [view, setView] = useState<ViewMode>("month");
  const [cursor, setCursor] = useState(() => startOfDay(new Date()));
  const [selected, setSelected] = useState(() => toKey(new Date()));
  const [editingId, setEditingId] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [syncLabel, setSyncLabel] = useState<SyncLabel>("checking");
  const [vaultName, setVaultName] = useState("");
  const vaultRef = useRef<FileSystemDirectoryHandle | null>(null);
  const revisionRef = useRef(0);
  const applyingRemote = useRef(false);
  const savingRef = useRef(false);
  const pendingUpload = useRef(false);
  const sawHydrated = useRef(false);
  const storeRef = useRef(store);
  const diaryBaseline = useRef<Diary | null>(null);
  storeRef.current = store;
  const syncLabelRef = useRef<SyncLabel>("checking");
  syncLabelRef.current = syncLabel;

  async function refreshWeather(dir: FileSystemDirectoryHandle | null) {
    let next = await readPublicWeather();
    if (dir) {
      const fromVault = await readVaultWeather(dir);
      if (fromVault.length) next = fromVault;
    }
    setWeather((current) => (JSON.stringify(current) === JSON.stringify(next) ? current : next));
  }

  useEffect(() => {
    let cancel = false;
    async function hydrate() {
      void refreshWeather(null);
      if (!canConnectVault()) {
        if (!cancel) {
          setSyncLabel("unsupported");
          setHydrated(true);
        }
        return;
      }
      try {
        const handle = await loadVaultHandle();
        if (cancel) return;
        if (!handle) {
          setSyncLabel("need-connect");
          setHydrated(true);
          return;
        }
        vaultRef.current = handle;
        setVaultName(handle.name);
        const permission = await vaultPermission(handle);
        if (permission !== "granted") {
          setSyncLabel("need-permission");
          setHydrated(true);
          return;
        }
        await loadVaultHolidays(handle);
        void refreshWeather(handle);
        const schedule = await readLatestProjectSchedule(handle);
        if (!cancel) setScheduleEvents(schedule);
        const file = await readVaultFile(handle);
        if (cancel) return;
        const local = loadStore();
        const notes = await readDiaryNotes(handle);
        if (cancel) return;
        const merged = mergeStores(local, file ? toStore(file) : null);
        merged.events = omitProjectSchedule(merged.events, schedule);
        merged.diary = applyDiaryNotes(merged.diary, notes, null).diary;
        diaryBaseline.current = { ...merged.diary };
        revisionRef.current = file?.revision ?? 0;
        if (JSON.stringify(merged) !== JSON.stringify(local)) {
          applyingRemote.current = true;
          setStore(merged);
        }
        const fileStore = file ? toStore(file) : null;
        if (!fileStore || JSON.stringify(fileStore) !== JSON.stringify(merged)) pendingUpload.current = true;
        setSyncLabel("saved");
      } catch {
        if (!cancel) setSyncLabel("need-connect");
      } finally {
        if (!cancel) setHydrated(true);
      }
    }
    void hydrate();
    return () => {
      cancel = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const upload = pendingUpload.current;
    const justHydrated = !sawHydrated.current;
    sawHydrated.current = true;
    if (applyingRemote.current) {
      applyingRemote.current = false;
      saveStore(store);
      if (!upload) return;
    } else if (justHydrated && !upload) {
      saveStore(store);
      return;
    } else {
      saveStore(store);
    }
    if (upload) pendingUpload.current = false;
    const dir = vaultRef.current;
    const label = syncLabelRef.current;
    if (!dir || label === "checking" || label === "need-connect" || label === "need-permission" || label === "unsupported") return;
    const handle = window.setTimeout(() => {
      void saveToVault(dir, store);
    }, 400);
    return () => window.clearTimeout(handle);
  }, [store, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    const id = window.setInterval(() => {
      void pullVault();
    }, 4000);
    return () => window.clearInterval(id);
  }, [hydrated]);

  const scheduleRef = useRef<PlanEvent[]>([]);
  scheduleRef.current = scheduleEvents;

  async function saveToVault(dir: FileSystemDirectoryHandle, current: Store) {
    savingRef.current = true;
    setSyncLabel("saving");
    revisionRef.current += 1;
    const file: SyncFile = {
      ...current,
      events: omitProjectSchedule(current.events, scheduleRef.current),
      revision: revisionRef.current,
      savedAt: new Date().toISOString(),
    };
    try {
      await writeVaultFile(dir, file);
      const previous = diaryBaseline.current ?? {};
      const removeDates = Object.keys(previous).filter((date) => !current.diary?.[date]);
      await writeDiaryNotes(dir, current.diary ?? {}, removeDates);
      diaryBaseline.current = { ...(current.diary ?? {}) };
      setSyncLabel("saved");
    } catch {
      revisionRef.current -= 1;
      setSyncLabel("error");
    } finally {
      savingRef.current = false;
    }
  }

  async function pullVault() {
    const dir = vaultRef.current;
    if (!dir || savingRef.current) return;
    const permission = await vaultPermission(dir);
    if (permission !== "granted") return;
    await loadVaultHolidays(dir);
    void refreshWeather(dir);
    const schedule = await readLatestProjectSchedule(dir);
    setScheduleEvents((current) =>
      current.length === schedule.length &&
      current.every((event, index) => event.id === schedule[index]?.id && event.atMin === schedule[index]?.atMin && event.date === schedule[index]?.date)
        ? current
        : schedule,
    );
    const notes = await readDiaryNotes(dir);
    const file = await readVaultFile(dir);
    if (file && file.revision > revisionRef.current) {
      const remote = toStore(file);
      remote.diary = applyDiaryNotes(remote.diary, notes, null).diary;
      diaryBaseline.current = { ...remote.diary };
      applyingRemote.current = true;
      revisionRef.current = file.revision;
      setStore(remote);
      setSyncLabel("saved");
      return;
    }
    const applied = applyDiaryNotes(storeRef.current.diary ?? {}, notes, diaryBaseline.current);
    if (!applied.changed) return;
    diaryBaseline.current = { ...applied.diary };
    applyingRemote.current = true;
    pendingUpload.current = true;
    setStore((current) => ({ ...current, diary: applied.diary }));
    setSyncLabel("saved");
  }

  async function connectVault(options?: { change?: boolean }) {
    if (!canConnectVault()) {
      setSyncLabel("unsupported");
      return;
    }
    const change = options?.change === true;
    try {
      let dir = change ? null : vaultRef.current;
      if (!dir) {
        dir = await pickVaultFolder();
        vaultRef.current = dir;
        await saveVaultHandle(dir);
      }
      setVaultName(dir.name);
      const permission = await requestVaultPermission(dir);
      if (permission !== "granted") {
        setSyncLabel("need-permission");
        return;
      }
      await loadVaultHolidays(dir);
      void refreshWeather(dir);
    const schedule = await readLatestProjectSchedule(dir);
      setScheduleEvents(schedule);
      const existing = await readVaultFile(dir);
      const notes = await readDiaryNotes(dir);
      const merged = mergeStores(store, existing ? toStore(existing) : null);
      merged.events = omitProjectSchedule(merged.events, schedule);
      merged.diary = applyDiaryNotes(merged.diary, notes, null).diary;
      diaryBaseline.current = { ...merged.diary };
      revisionRef.current = existing?.revision ?? revisionRef.current;
      if (JSON.stringify(merged) !== JSON.stringify(store)) {
        applyingRemote.current = true;
        setStore(merged);
      }
      await saveToVault(dir, merged);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setSyncLabel("error");
    }
  }

  useEffect(() => {
    const previous = document.title;
    document.title = "시간 계산";
    return () => {
      document.title = previous;
    };
  }, []);

  const bounds = useMemo(() => visibleBounds(view, cursor, selected), [view, cursor, selected]);
  const events = useMemo(() => overlayProjectSchedule(store.events, scheduleEvents), [store.events, scheduleEvents]);
  const plans = useMemo(() => {
    const from = addDaysKey(bounds.start, -21);
    return planRange(from, daySpan(from, bounds.end), events, store.vacations, store.sleep);
  }, [bounds, events, store.vacations, store.sleep]);

  const editing = store.events.find((event) => event.id === editingId) ?? null;

  function shift(direction: number) {
    const next = new Date(cursor);
    if (view === "day") next.setDate(next.getDate() + direction);
    else if (view === "week") next.setDate(next.getDate() + direction * 7);
    else if (view === "month") next.setMonth(next.getMonth() + direction);
    else next.setFullYear(next.getFullYear() + direction);
    const day = startOfDay(next);
    setCursor(day);
    if (view === "day") setSelected(toKey(day));
  }

  function goToday() {
    const today = startOfDay(new Date());
    setCursor(today);
    setSelected(toKey(today));
  }

  function openDay(date: string) {
    setSelected(date);
    setCursor(parseDate(date));
    setView("day");
  }

  function changeView(next: ViewMode) {
    if (next === "day") setCursor(parseDate(selected));
    setView(next);
  }

  function saveEvent(event: PlanEvent) {
    setStore((current) => {
      const exists = current.events.some((item) => item.id === event.id);
      const events = exists ? current.events.map((item) => (item.id === event.id ? event : item)) : [...current.events, event];
      return { ...current, events };
    });
    setSelected(event.date);
    setEditingId(null);
  }

  const viewProps = {
    cursor,
    selected,
    plans,
    events,
    vacations: store.vacations,
    weather,
    diary: store.diary,
    selectedEventId: editingId,
    onSelectDate: (date: string) => {
      setSelected(date);
      if (view === "day") setCursor(parseDate(date));
    },
    onOpenDay: openDay,
    onSelectEvent: (id: string) => {
      const event = events.find((item) => item.id === id);
      if (!event) return;
      setSelected(event.date);
      if (event.projectId) return;
      setEditingId(id);
    },
  };

  return (
    <div className="tp">
      <header className="tp-header">
        <div className="tp-brand">
          <p className="tp-kicker">시간 계산</p>
          <h1>{formatHeading(view, cursor)}</h1>
          {view === "day" && <p className="tp-sub">{weekdayLong(cursor)}</p>}
        </div>
        <div className="tp-tools">
          <div className="tp-seg" role="tablist" aria-label="달력 단위">
            {(
              [
                ["day", "일"],
                ["week", "주"],
                ["month", "월"],
                ["year", "년"],
              ] as const
            ).map(([key, label]) => (
              <button key={key} type="button" role="tab" aria-selected={view === key} className={view === key ? "is-on" : ""} onClick={() => changeView(key)}>
                {label}
              </button>
            ))}
          </div>
          <div className="tp-nav">
            <button type="button" onClick={() => shift(-1)} aria-label="이전">
              ‹
            </button>
            <button type="button" onClick={goToday}>
              오늘
            </button>
            <button type="button" onClick={() => shift(1)} aria-label="다음">
              ›
            </button>
          </div>
          <Link to="/production" className="tp-back">
            조회 화면
          </Link>
          <div className="tp-sync">
            {syncLabel === "need-connect" ? (
              <button type="button" onClick={() => void connectVault({ change: true })}>
                보관함 연결
              </button>
            ) : syncLabel === "need-permission" ? (
              <>
                <button type="button" onClick={() => void connectVault()}>
                  보관함 허용
                </button>
                <button type="button" className="tp-sync-change" onClick={() => void connectVault({ change: true })}>
                  바꾸기
                </button>
              </>
            ) : syncLabel === "unsupported" ? (
              <span>{syncText(syncLabel, vaultName)}</span>
            ) : (
              <>
                <span>{syncText(syncLabel, vaultName)}</span>
                <button type="button" className="tp-sync-change" onClick={() => void connectVault({ change: true })}>
                  바꾸기
                </button>
              </>
            )}
          </div>
        </div>
      </header>
      <div className="tp-body">
        <div className="tp-cal">
          {view === "day" && <DayView {...viewProps} />}
          {view === "week" && <WeekView {...viewProps} />}
          {view === "month" && <MonthView {...viewProps} />}
          {view === "year" && <YearView {...viewProps} />}
          <Legend />
        </div>
        <SidePanel
          date={selected}
          plan={plans.get(selected)}
          events={events}
          vacations={store.vacations}
          sleep={store.sleep}
          diary={store.diary}
          editing={editing}
          onSave={saveEvent}
          onDelete={(id) => {
            setStore((current) => ({ ...current, events: current.events.filter((event) => event.id !== id) }));
            if (editingId === id) setEditingId(null);
          }}
          onEdit={setEditingId}
          onCancelEdit={() => setEditingId(null)}
          onAddVacation={(vacation: Vacation) => setStore((current) => ({ ...current, vacations: [...current.vacations, vacation] }))}
          onDeleteVacation={(id) => setStore((current) => ({ ...current, vacations: current.vacations.filter((item) => item.id !== id) }))}
          onSetSleep={(date, bed) => setStore((current) => ({ ...current, sleep: { ...current.sleep, [date]: bed } }))}
          onClearSleep={(date) =>
            setStore((current) => {
              const sleep = { ...current.sleep };
              delete sleep[date];
              return { ...current, sleep };
            })
          }
          onSetDiary={(date, text) =>
            setStore((current) => {
              const diary = { ...(current.diary ?? {}) };
              if (text) diary[date] = text;
              else delete diary[date];
              return { ...current, diary };
            })
          }
          onAddSlice={(eventId, slice: PlanSlice) =>
            setStore((current) => ({
              ...current,
              events: current.events.map((event) =>
                event.id === eventId ? { ...event, slices: [...(event.slices ?? []), slice] } : event,
              ),
            }))
          }
          onDeleteSlice={(eventId, sliceId) =>
            setStore((current) => ({
              ...current,
              events: current.events.map((event) =>
                event.id === eventId ? { ...event, slices: (event.slices ?? []).filter((slice) => slice.id !== sliceId) } : event,
              ),
            }))
          }
          onOpenDay={() => openDay(selected)}
        />
      </div>
    </div>
  );
}
