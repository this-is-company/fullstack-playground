import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { DayView, Legend, MonthView, WeekView, YearView } from "./CalendarViews";
import { addDays, addDaysKey, formatHeading, parseDate, planRange, startOfDay, startOfWeek, toKey, weekdayLong } from "./logic";
import { SidePanel } from "./SidePanel";
import { loadStore, saveStore } from "./storage";
import type { PlanEvent, Vacation, ViewMode } from "./types";
import "./planner.css";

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

export function PlannerPage() {
  const [store, setStore] = useState(loadStore);
  const [view, setView] = useState<ViewMode>("month");
  const [cursor, setCursor] = useState(() => startOfDay(new Date()));
  const [selected, setSelected] = useState(() => toKey(new Date()));
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    saveStore(store);
  }, [store]);

  useEffect(() => {
    const previous = document.title;
    document.title = "시간 계산";
    return () => {
      document.title = previous;
    };
  }, []);

  const bounds = useMemo(() => visibleBounds(view, cursor, selected), [view, cursor, selected]);
  const plans = useMemo(() => {
    const from = addDaysKey(bounds.start, -21);
    return planRange(from, daySpan(from, bounds.end), store.events, store.vacations, store.sleep);
  }, [bounds, store]);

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
    events: store.events,
    vacations: store.vacations,
    selectedEventId: editingId,
    onSelectDate: (date: string) => {
      setSelected(date);
      if (view === "day") setCursor(parseDate(date));
    },
    onOpenDay: openDay,
    onSelectEvent: (id: string) => {
      const event = store.events.find((item) => item.id === id);
      if (!event) return;
      setEditingId(id);
      setSelected(event.date);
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
          events={store.events}
          vacations={store.vacations}
          sleep={store.sleep}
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
          onOpenDay={() => openDay(selected)}
        />
      </div>
    </div>
  );
}
