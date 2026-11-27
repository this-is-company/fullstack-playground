import { useEffect, useRef, useState } from "react";
import { holidaysOn, hasLunarData } from "./holidays";
import {
  addDays,
  eventsOn,
  formatClock,
  formatKoreanClock,
  hourLabel,
  startOfWeek,
  toHm,
  toKey,
  leaveKindOf,
  slicesOnBlock,
  vacationLabel,
  vacationsOn,
  visibleRange,
  weekdayIndex,
  weekdayShort,
} from "./logic";
import type { DayPlan, Diary, Holiday, PlanEvent, PlanSlice, TimeBlock, Vacation } from "./types";

interface CalendarProps {
  cursor: Date;
  selected: string;
  plans: Map<string, DayPlan>;
  events: PlanEvent[];
  vacations: Vacation[];
  diary: Diary;
  selectedEventId: string | null;
  onSelectDate: (date: string) => void;
  onOpenDay: (date: string) => void;
  onSelectEvent: (id: string) => void;
}

function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

function dateTone(date: Date, holidays: Holiday[], today: string): string {
  const key = toKey(date);
  if (key === today) return "is-today";
  if (holidays.some((item) => item.off) || date.getDay() === 0) return "is-red";
  if (date.getDay() === 6) return "is-sat";
  return "";
}

function lanesFor(blocks: TimeBlock[]) {
  const items = blocks.filter((block) => block.tone !== "gap" && block.end > block.start);
  const ends: number[] = [];
  const laneOf = new Map<string, number>();
  const sorted = [...items].sort((a, b) => a.start - b.start || a.end - b.end);
  for (const block of sorted) {
    let lane = ends.findIndex((end) => end <= block.start + 0.1);
    if (lane < 0) {
      lane = ends.length;
      ends.push(block.end);
    } else {
      ends[lane] = block.end;
    }
    laneOf.set(block.id, lane);
  }
  return { laneOf, count: Math.max(1, ends.length) };
}

function sliceRows(slices: PlanSlice[]) {
  const ends: number[] = [];
  const rowOf = new Map<string, number>();
  const sorted = [...slices].sort((a, b) => a.fromMin - b.fromMin || a.toMin - b.toMin);
  for (const slice of sorted) {
    let row = ends.findIndex((end) => end <= slice.fromMin + 0.1);
    if (row < 0) {
      row = ends.length;
      ends.push(slice.toMin);
    } else {
      ends[row] = slice.toMin;
    }
    rowOf.set(slice.id, row);
  }
  return { rowOf, count: Math.max(1, ends.length) };
}

function TimelineColumn({
  plan,
  events,
  hourPx,
  range,
  selectedEventId,
  onSelectEvent,
  now,
  dim,
  vacation,
}: {
  plan: DayPlan;
  events: PlanEvent[];
  hourPx: number;
  range: { start: number; end: number };
  selectedEventId: string | null;
  onSelectEvent: (id: string) => void;
  now: Date;
  dim?: boolean;
  vacation?: boolean;
}) {
  const height = ((range.end - range.start) / 60) * hourPx;
  const hours: number[] = [];
  for (let minute = range.start; minute < range.end; minute += 60) hours.push(minute);
  const { laneOf, count } = lanesFor(plan.blocks);
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const showNow = toKey(now) === plan.date && nowMin >= range.start && nowMin <= range.end;

  const mark = (minute: number) => ((minute - range.start) / 60) * hourPx;

  return (
    <div className={`tp-col${dim ? " is-dim" : ""}${vacation ? " is-vacation" : ""}`} style={{ height }}>
      {hours.map((minute) => (
        <div key={minute} className="tp-hourline" style={{ height: hourPx }} />
      ))}
      {range.start < plan.wake && (
        <div className="tp-sleep" style={{ top: 0, height: mark(Math.min(plan.wake, range.end)) }} />
      )}
      {plan.bed < range.end && (
        <div
          className="tp-sleep"
          style={{ top: mark(Math.max(plan.bed, range.start)), height: mark(range.end) - mark(Math.max(plan.bed, range.start)) }}
        />
      )}
      {plan.blocks
        .filter((block) => block.tone === "gap")
        .map((block) => (
          <div
            key={block.id}
            className="tp-block tp-gap"
            style={{ top: mark(block.start), height: Math.max(mark(block.end) - mark(block.start) - 1, 16) }}
            title={block.detail}
          >
            <strong>{block.label}</strong>
            <span>{block.detail}</span>
          </div>
        ))}
      {plan.blocks
        .filter((block) => block.tone !== "gap")
        .map((block) => {
          const lane = laneOf.get(block.id) ?? 0;
          const event = events.find((item) => item.id === block.eventId);
          const slices = event ? slicesOnBlock(event, block) : [];
          const rows = sliceRows(slices);
          const span = block.end - block.start;
          return (
            <button
              key={block.id}
              type="button"
              className={`tp-block tone-${block.tone} kind-${block.kind ?? "home"}${block.eventId === selectedEventId ? " is-on" : ""}`}
              style={{
                top: mark(block.start),
                height: Math.max(mark(block.end) - mark(block.start) - 2, 20),
                left: `calc(${(lane * 100) / count}% + 4px)`,
                width: `calc(${100 / count}% - 10px)`,
              }}
              onClick={() => block.eventId && onSelectEvent(block.eventId)}
            >
              <strong>{block.label}</strong>
              <span>
                {formatClock(block.start)}–{formatClock(block.end)}
                {block.detail ? ` · ${block.detail}` : ""}
              </span>
              {slices.length > 0 && span > 0 && (
                <span className="tp-slices">
                  {slices.map((slice) => {
                    const row = rows.rowOf.get(slice.id) ?? 0;
                    return (
                      <span
                        key={slice.id}
                        className="tp-slice"
                        style={{
                          top: `${((slice.fromMin - block.start) / span) * 100}%`,
                          height: `${((slice.toMin - slice.fromMin) / span) * 100}%`,
                          left: `${(row * 100) / rows.count}%`,
                          width: `${100 / rows.count}%`,
                        }}
                      >
                        {slice.title}
                      </span>
                    );
                  })}
                </span>
              )}
            </button>
          );
        })}
      <div className="tp-mark tp-wake" style={{ top: mark(plan.wake) }}>
        <span>기상 {formatClock(plan.wake)}</span>
      </div>
      <div className="tp-mark tp-bedline" style={{ top: mark(plan.bed) }}>
        <span>취침 {formatClock(plan.bed)}</span>
      </div>
      {showNow && (
        <div className="tp-now" style={{ top: mark(nowMin) }}>
          <span>{toHm(nowMin)}</span>
        </div>
      )}
    </div>
  );
}

function HourGutter({ range, hourPx }: { range: { start: number; end: number }; hourPx: number }) {
  const hours: number[] = [];
  for (let minute = range.start; minute < range.end; minute += 60) hours.push(minute);
  return (
    <div className="tp-gutter" style={{ height: ((range.end - range.start) / 60) * hourPx }}>
      {hours.map((minute) => (
        <div key={minute} className="tp-gutter-label" style={{ height: hourPx }}>
          <span>{hourLabel(minute / 60)}</span>
        </div>
      ))}
    </div>
  );
}

function AllDayChips({ plan }: { plan: DayPlan }) {
  const weekend = weekdayIndex(plan.date);
  return (
    <div className="tp-chips">
      {weekend === 0 && <em className="tp-pill is-weekend">일요일</em>}
      {weekend === 6 && <em className="tp-pill is-weekend">토요일</em>}
      {plan.holidays.map((holiday) => (
        <em key={holiday.name} className={holiday.off ? "tp-pill is-off" : "tp-pill is-memorial"}>
          {holiday.name}
          {!holiday.off && " · 기념일"}
        </em>
      ))}
      {plan.leaves.map((leave) => (
        <em key={leave.id} className={leaveKindOf(leave) === "full" ? "tp-pill is-vac" : "tp-pill is-half"}>
          {vacationLabel(leave)}
        </em>
      ))}
    </div>
  );
}

export function DayView({ cursor, plans, events, selectedEventId, onSelectEvent }: CalendarProps) {
  const key = toKey(cursor);
  const plan = plans.get(key);
  const now = useNow();
  const scroller = useRef<HTMLDivElement>(null);
  const hourPx = 68;

  useEffect(() => {
    const node = scroller.current;
    if (!node || !plan) return;
    const range = visibleRange(plan);
    const target = Math.max(plan.wake - 60, range.start);
    node.scrollTop = ((target - range.start) / 60) * hourPx;
    // 날짜가 바뀔 때만 기상 시각 근처로 옮긴다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  if (!plan) return <p className="tp-empty">이 날의 시간표를 만들지 못했습니다.</p>;
  const range = visibleRange(plan);

  return (
    <div className="tp-day">
      <div className="tp-allday">
        <span>하루 종일</span>
        <AllDayChips plan={plan} />
      </div>
      <div className="tp-scroll" ref={scroller}>
        <div className="tp-sheet">
          <HourGutter range={range} hourPx={hourPx} />
          <TimelineColumn
            plan={plan}
            events={events}
            hourPx={hourPx}
            range={range}
            selectedEventId={selectedEventId}
            onSelectEvent={onSelectEvent}
            now={now}
            dim={weekdayIndex(plan.date) === 0 || weekdayIndex(plan.date) === 6 || plan.holidays.some((item) => item.off)}
            vacation={!!plan.vacation}
          />
        </div>
      </div>
    </div>
  );
}

export function WeekView({ cursor, selected, plans, events, selectedEventId, onSelectDate, onOpenDay, onSelectEvent }: CalendarProps) {
  const start = startOfWeek(cursor);
  const days = Array.from({ length: 7 }, (_, index) => addDays(start, index));
  const now = useNow();
  const today = toKey(now);
  const hourPx = 48;
  const scroller = useRef<HTMLDivElement>(null);
  const plansForDays = days.map((day) => plans.get(toKey(day))).filter((plan): plan is DayPlan => !!plan);
  const range = plansForDays.reduce(
    (acc, plan) => {
      const next = visibleRange(plan);
      return { start: Math.min(acc.start, next.start), end: Math.max(acc.end, next.end) };
    },
    { start: 4 * 60, end: 24 * 60 },
  );

  const weekKey = toKey(start);
  useEffect(() => {
    const node = scroller.current;
    if (!node) return;
    node.scrollTop = ((Math.max(7 * 60, range.start) - range.start) / 60) * hourPx;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [weekKey]);

  return (
    <div className="tp-week">
      <div className="tp-week-head">
        <div className="tp-gutter-spacer" />
        {days.map((day) => {
          const key = toKey(day);
          const holidays = holidaysOn(key);
          return (
            <button
              key={key}
              type="button"
              className={`tp-dow ${dateTone(day, holidays, today)}${key === selected ? " is-selected" : ""}`}
              onClick={() => onSelectDate(key)}
              onDoubleClick={() => onOpenDay(key)}
            >
              <small>{weekdayShort(day)}</small>
              <b>{day.getDate()}</b>
            </button>
          );
        })}
      </div>
      <div className="tp-allday tp-allday-week">
        <span>하루 종일</span>
        {days.map((day) => {
          const key = toKey(day);
          const plan = plans.get(key);
          return (
            <div key={key} className="tp-allday-cell">
              {plan && <AllDayChips plan={plan} />}
            </div>
          );
        })}
      </div>
      <div className="tp-scroll" ref={scroller}>
        <div className="tp-sheet tp-week-sheet">
          <HourGutter range={range} hourPx={hourPx} />
          {days.map((day) => {
            const key = toKey(day);
            const plan = plans.get(key);
            return plan ? (
              <TimelineColumn
                key={key}
                plan={plan}
                events={events}
                hourPx={hourPx}
                range={range}
                selectedEventId={selectedEventId}
                onSelectEvent={onSelectEvent}
                now={now}
                dim={day.getDay() === 0 || day.getDay() === 6 || plan.holidays.some((item) => item.off)}
                vacation={!!plan.vacation}
              />
            ) : (
              <div key={key} />
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function MonthView({ cursor, selected, events, vacations, diary, onSelectDate, onOpenDay }: CalendarProps) {
  const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
  const start = startOfWeek(first);
  const days = Array.from({ length: 42 }, (_, index) => addDays(start, index));
  const today = toKey(new Date());

  return (
    <div className="tp-month">
      <div className="tp-month-head">
        {["일", "월", "화", "수", "목", "금", "토"].map((name) => (
          <span key={name} className={name === "일" ? "is-red" : name === "토" ? "is-sat" : ""}>
            {name}
          </span>
        ))}
      </div>
      <div className="tp-month-grid">
        {days.map((day) => {
          const key = toKey(day);
          const holidays = holidaysOn(key);
          const dayLeaves = vacationsOn(key, vacations);
          const fullLeave = dayLeaves.find((leave) => leaveKindOf(leave) === "full");
          const dayEvents = eventsOn(key, events);
          const outside = day.getMonth() !== cursor.getMonth();
          return (
            <button
              key={key}
              type="button"
              className={`tp-cell${outside ? " is-out" : ""} ${dateTone(day, holidays, today)}${key === selected ? " is-selected" : ""}${fullLeave ? " is-vacation" : ""}`}
              onClick={() => onSelectDate(key)}
              onDoubleClick={() => onOpenDay(key)}
            >
              <b>{day.getDate()}</b>
              {diary[key]?.trim() && <em className="tp-pill is-diary">일기</em>}
              {dayLeaves.map((leave) => (
                <em key={leave.id} className={leaveKindOf(leave) === "full" ? "tp-pill is-vac" : "tp-pill is-half"}>
                  {vacationLabel(leave)}
                </em>
              ))}
              {holidays.map((holiday) => (
                <em key={holiday.name} className={holiday.off ? "tp-pill is-off" : "tp-pill is-memorial"}>
                  {holiday.name}
                </em>
              ))}
              {dayEvents.slice(0, 3).map((event) => (
                <span key={event.id} className={`tp-chip kind-${event.kind}`}>
                  {event.title}
                  {event.atMin != null ? ` ${formatKoreanClock(event.atMin)}` : ""}
                </span>
              ))}
              {dayEvents.length > 3 && <small className="tp-more">+{dayEvents.length - 3}</small>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function YearView({ cursor, selected, events, vacations, onSelectDate, onOpenDay }: CalendarProps) {
  const year = cursor.getFullYear();
  const today = toKey(new Date());
  const months = Array.from({ length: 12 }, (_, month) => month);

  return (
    <div className="tp-year-wrap">
      {!hasLunarData(year) && (
        <p className="tp-year-note">설날, 추석, 부처님오신날은 2025년과 2026년만 넣어 두었습니다. 이 해는 양력 공휴일과 주말만 표시합니다.</p>
      )}
      <div className="tp-year">
        {months.map((month) => {
          const first = new Date(year, month, 1);
          const count = new Date(year, month + 1, 0).getDate();
          const padCount = first.getDay();
          return (
            <section key={month} className="tp-mini">
              <h3>{month + 1}월</h3>
              <div className="tp-mini-head">
                {["일", "월", "화", "수", "목", "금", "토"].map((name) => (
                  <span key={name}>{name}</span>
                ))}
              </div>
              <div className="tp-mini-grid">
                {Array.from({ length: padCount }, (_, index) => (
                  <span key={`pad-${index}`} />
                ))}
                {Array.from({ length: count }, (_, index) => {
                  const day = new Date(year, month, index + 1);
                  const key = toKey(day);
                  const holidays = holidaysOn(key);
                  const dayLeaves = vacationsOn(key, vacations);
                  const fullLeave = dayLeaves.some((leave) => leaveKindOf(leave) === "full");
                  const halfLeave = dayLeaves.some((leave) => leaveKindOf(leave) !== "full");
                  const hasEvent = events.some((event) => event.date === key);
                  const names = [
                    ...holidays.map((item) => item.name),
                    ...dayLeaves.map((leave) => vacationLabel(leave)),
                    ...events.filter((event) => event.date === key).map((event) => event.title),
                  ].filter(Boolean);
                  return (
                    <button
                      key={key}
                      type="button"
                      title={names.join(", ")}
                      className={`tp-yday ${dateTone(day, holidays, today)}${key === selected ? " is-selected" : ""}${fullLeave ? " is-vacation" : ""}${halfLeave ? " is-half" : ""}`}
                      onClick={() => onSelectDate(key)}
                      onDoubleClick={() => onOpenDay(key)}
                    >
                      {day.getDate()}
                      {hasEvent && <i />}
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

export function Legend() {
  return (
    <footer className="tp-legend">
      <span><i className="swatch is-red" /> 일요일 · 공휴일 · 오늘</span>
      <span><i className="swatch is-sat" /> 토요일</span>
      <span><i className="swatch is-off" /> 쉬는 공휴일</span>
      <span><i className="swatch is-memorial" /> 기념일, 쉬지 않음</span>
      <span><i className="swatch is-vac" /> 휴가</span>
      <span><i className="swatch kind-commute" /> 출근</span>
      <span><i className="swatch kind-outing" /> 외출</span>
      <span><i className="swatch kind-trip" /> 놀러가기</span>
      <span><i className="swatch kind-home" /> 일상</span>
    </footer>
  );
}
