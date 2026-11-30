import { holidaysOn } from "./holidays";
import type {
  BedSource,
  BlockTone,
  CheckGroup,
  DayPlan,
  EventKind,
  PlanEvent,
  PlanSlice,
  SlicePlace,
  SleepInput,
  TimeBlock,
  Transport,
  LeaveKind,
  Vacation,
  ViewMode,
} from "./types";

export const RULES = {
  bufferMin: 60,
  wakeMin: 5 * 60,
  sleepTargetMin: 7 * 60,
  prepMin: 60,
  settleMin: 60,
  exerciseMin: 60,
  carMin: 60,
  transitMin: 120,
  basicMin: 60,
  nearMin: 30,
  maxEarlyShiftMin: 120,
  earliestBedMin: 18 * 60,
};

const WEEKDAY_SHORT = ["일", "월", "화", "수", "목", "금", "토"];
const WEEKDAY_LONG = ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];

export function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function toKey(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function parseDate(key: string): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function addDays(date: Date, amount: number): Date {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  next.setDate(next.getDate() + amount);
  return next;
}

export function addDaysKey(key: string, amount: number): string {
  return toKey(addDays(parseDate(key), amount));
}

export function startOfWeek(date: Date): Date {
  const day = startOfDay(date);
  day.setDate(day.getDate() - day.getDay());
  return day;
}

export function weekdayIndex(key: string): number {
  return parseDate(key).getDay();
}

export function weekdayShort(date: Date): string {
  return WEEKDAY_SHORT[date.getDay()];
}

export function weekdayLong(date: Date): string {
  return WEEKDAY_LONG[date.getDay()];
}

export function isSameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

export function formatHeading(view: ViewMode, cursor: Date): string {
  if (view === "year") return `${cursor.getFullYear()}년`;
  if (view === "day") return `${cursor.getFullYear()}년 ${cursor.getMonth() + 1}월 ${cursor.getDate()}일`;
  if (view === "week") {
    const start = startOfWeek(cursor);
    const end = addDays(start, 6);
    const year = `${start.getFullYear()}년 `;
    if (start.getMonth() === end.getMonth()) return `${year}${start.getMonth() + 1}월`;
    return `${year}${start.getMonth() + 1}월 – ${end.getMonth() + 1}월`;
  }
  return `${cursor.getFullYear()}년 ${cursor.getMonth() + 1}월`;
}

export function formatClock(min: number): string {
  const day = Math.floor(min / 1440);
  let rest = min - day * 1440;
  if (rest < 0) rest += 1440;
  const h = Math.floor(rest / 60);
  const m = rest % 60;
  const prefix = day < 0 ? "전날 " : day > 0 ? "다음날 " : "";
  return `${prefix}${pad(h)}:${pad(m)}`;
}

export function formatKoreanClock(min: number): string {
  const day = Math.floor(min / 1440);
  let rest = min - day * 1440;
  if (rest < 0) rest += 1440;
  const h = Math.floor(rest / 60);
  const m = rest % 60;
  const ap = h < 12 ? "오전" : "오후";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  const body = m === 0 ? `${ap} ${h12}시` : `${ap} ${h12}:${pad(m)}`;
  if (day < 0) return `전날 ${body}`;
  if (day > 0) return `다음날 ${body}`;
  return body;
}

export function hourLabel(hour: number): string {
  const day = Math.floor(hour / 24);
  const h = ((hour % 24) + 24) % 24;
  const ap = h < 12 ? "오전" : "오후";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  const text = `${ap} ${h12}시`;
  return day > 0 ? `다음날 ${text}` : text;
}

export function formatDuration(min: number): string {
  const rounded = Math.abs(Math.round(min));
  const h = Math.floor(rounded / 60);
  const m = rounded % 60;
  if (h && m) return `${h}시간 ${m}분`;
  if (h) return `${h}시간`;
  return `${m}분`;
}

export function toHm(min: number): string {
  const rest = ((min % 1440) + 1440) % 1440;
  return `${pad(Math.floor(rest / 60))}:${pad(rest % 60)}`;
}

export function fromHm(value: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value);
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h > 23 || m > 59) return null;
  return h * 60 + m;
}

export function travelMinutes(event: Pick<PlanEvent, "kind" | "transport">): number {
  if (event.kind === "home") return 0;
  if (event.transport === "transit") return RULES.transitMin;
  if (event.transport === "car") return RULES.carMin;
  if (event.transport === "near") return RULES.nearMin;
  return RULES.basicMin;
}

export function transportLabel(transport: Transport): string {
  if (transport === "transit") return "대중교통 2시간";
  if (transport === "car") return "차 1시간";
  if (transport === "near") return "이동 30분";
  return "이동 1시간";
}

export function leaveKindOf(vacation: Vacation): LeaveKind {
  return vacation.leave ?? "full";
}

export function leaveWindow(vacation: Vacation): { from: number; to: number } | null {
  const kind = leaveKindOf(vacation);
  if (kind === "full") return null;
  const from = vacation.fromMin ?? (kind === "afternoon" ? 14 * 60 : 9 * 60);
  const to = vacation.toMin ?? (kind === "afternoon" ? 18 * 60 : 13 * 60);
  return { from, to };
}

export function vacationLabel(vacation: Vacation): string {
  const kind = leaveKindOf(vacation);
  const name = vacation.title || (kind === "morning" ? "오전 반차" : kind === "afternoon" ? "오후 반차" : "휴가");
  const window = leaveWindow(vacation);
  if (!window) return name;
  return `${name} ${formatClock(window.from)}–${formatClock(window.to)}`;
}

export function vacationsOn(date: string, vacations: Vacation[]): Vacation[] {
  return vacations.filter((item) => item.start <= date && date <= item.end);
}

export function vacationOn(date: string, vacations: Vacation[]): Vacation | null {
  return vacationsOn(date, vacations).find((item) => leaveKindOf(item) === "full") ?? null;
}

export function visibleRange(plan: DayPlan): { start: number; end: number } {
  let start = 4 * 60;
  let end = 24 * 60;
  const points = [plan.wake, plan.bed, ...plan.blocks.flatMap((block) => [block.start, block.end])];
  for (const point of points) {
    if (point < start) start = Math.floor(point / 60) * 60;
    if (point > end) end = Math.ceil(point / 60) * 60;
  }
  return { start, end };
}

interface StepTemplate {
  key: string;
  label: string;
  minutes: number;
  tone: BlockTone;
}

interface Chain {
  event: PlanEvent;
  steps: StepTemplate[];
  naturalStart: number | null;
  fixed: boolean;
  wakeNeeded: number;
}

function buildChain(event: PlanEvent): Chain {
  if (event.kind === "home") {
    return {
      event,
      steps: [{ key: "stay", label: event.title, minutes: event.stayMin, tone: "stay" }],
      naturalStart: event.atMin,
      fixed: event.atMin != null,
      wakeNeeded: event.atMin ?? RULES.wakeMin,
    };
  }

  const travel = travelMinutes(event);
  const steps: StepTemplate[] = [{ key: "prep", label: `${event.title} · 준비`, minutes: RULES.prepMin, tone: "prep" }];
  if (event.kind === "commute" && event.exercise) {
    steps.push({ key: "exercise", label: "아침 운동", minutes: RULES.exerciseMin, tone: "exercise" });
  }
  steps.push(
    { key: "go", label: `${event.title} · 가는 길`, minutes: travel, tone: "travel" },
    { key: "stay", label: event.title, minutes: event.stayMin, tone: "stay" },
    { key: "back", label: `${event.title} · 오는 길`, minutes: travel, tone: "travel" },
    { key: "settle", label: `${event.title} · 정리`, minutes: RULES.settleMin, tone: "settle" },
  );

  let naturalStart: number | null = null;
  let wakeNeeded = RULES.wakeMin;
  if (event.atMin != null) {
    const head = steps.slice(0, steps.findIndex((step) => step.key === "stay"));
    const headMin = head.reduce((sum, step) => sum + step.minutes, 0);
    naturalStart = event.atMin - headMin;
    wakeNeeded = naturalStart;
  }
  return { event, steps, naturalStart, fixed: event.atMin != null, wakeNeeded };
}

function requiredWake(date: string, events: PlanEvent[]): number {
  let wake = RULES.wakeMin;
  for (const event of events) {
    if (event.date !== date) continue;
    const chain = buildChain(event);
    if (chain.fixed && chain.wakeNeeded < wake) wake = chain.wakeNeeded;
  }
  return wake;
}

interface Placement {
  blocks: TimeBlock[];
  warnings: string[];
  cursor: number;
  placed: boolean;
}

function placeChains(chains: Chain[], wake: number): Placement {
  const warnings: string[] = [];
  const blocks: TimeBlock[] = [];
  const ordered = [
    ...chains.filter((chain) => chain.naturalStart != null).sort((a, b) => a.naturalStart! - b.naturalStart!),
    ...chains.filter((chain) => chain.naturalStart == null),
  ];

  let cursor = wake;
  let placed = false;

  if (wake < RULES.wakeMin) {
    warnings.push(`기본 기상은 05:00인데, 이 날은 ${formatClock(wake)}에 일어나야 합니다.`);
  }

  for (const chain of ordered) {
    const earliest = placed ? cursor + RULES.bufferMin : wake;
    let start = chain.naturalStart ?? earliest;
    let pushed = false;
    if (chain.naturalStart == null) {
      start = earliest;
    } else if (chain.naturalStart < earliest) {
      if (chain.fixed) {
        start = chain.naturalStart;
        warnings.push(`${chain.event.title}: 앞 행동과의 간격이 1시간보다 짧습니다.`);
      } else {
        start = earliest;
        pushed = true;
      }
    }

    let time = start;
    for (const step of chain.steps) {
      const detail =
        step.key === "go" || step.key === "back"
          ? transportLabel(chain.event.transport)
          : step.key === "prep"
            ? "준비 1시간"
            : step.key === "settle"
              ? "돌아와서 정리 1시간"
              : step.key === "exercise"
                ? "아침 운동 1시간"
                : undefined;
      blocks.push({
        id: `${chain.event.id}-${step.key}`,
        eventId: chain.event.id,
        label: step.label,
        detail,
        start: time,
        end: time + step.minutes,
        tone: step.tone,
        kind: chain.event.kind,
      });
      time += step.minutes;
    }

    if (pushed) {
      const stay = blocks.find((block) => block.id === `${chain.event.id}-stay`);
      if (stay && chain.event.atMin != null && chain.event.kind !== "home") {
        warnings.push(
          `${chain.event.title}: 1시간 텀을 맞추느라 도착이 ${formatClock(chain.event.atMin)}에서 ${formatClock(stay.start)}로 밀립니다.`,
        );
      } else if (stay && chain.event.atMin != null) {
        warnings.push(
          `${chain.event.title}: 1시간 텀을 맞추느라 시작이 ${formatClock(chain.event.atMin)}에서 ${formatClock(stay.start)}로 밀립니다.`,
        );
      }
    }

    cursor = Math.max(cursor, time);
    placed = true;
  }

  return { blocks, warnings, cursor, placed };
}

function batchim(word: string): boolean {
  const code = word.codePointAt([...word].length - 1) ?? 0;
  return code >= 0xac00 && code <= 0xd7a3 && (code - 0xac00) % 28 !== 0;
}

function freeBlock(start: number, end: number, before: string | null, after: string | null, untilBed: boolean): TimeBlock {
  const span = end - start;
  let detail: string;
  const join = before ? `${before}${batchim(before) ? "과" : "와"}` : "";
  if (untilBed && before) detail = `${before} 이후, 취침 전까지 남은 시간입니다.`;
  else if (before && after) detail = `${join} ${after} 사이에 남은 시간입니다.`;
  else if (after) detail = `${after} 전까지, 다른 일정을 빼고 남은 시간입니다.`;
  else detail = "다른 일정을 빼고 남은 시간입니다.";
  if (before && after && span < RULES.bufferMin) detail = `${detail} 1시간 텀보다 짧습니다.`;
  else if (before && after) detail = `${detail} 행동 사이 1시간이 들어 있습니다.`;
  return {
    id: `gap-${start}-${end}`,
    label: `여유 ${formatDuration(span)}`,
    detail,
    start,
    end,
    tone: "gap",
  };
}

const MEAL_MIN = 60;
const BREAKFAST_AT = 8 * 60;
const LUNCH_AT = 12 * 60;
const DINNER_AT = 18 * 60;

const MORNING_MEAL_FROM = 7 * 60;
const MORNING_MEAL_TO = 9 * 60;
const EVENING_MEAL_FROM = 19 * 60;
const EVENING_MEAL_TO = 21 * 60;

function busyOut(blocks: TimeBlock[]): TimeBlock[] {
  return blocks.filter((block) => block.kind === "commute" || block.kind === "outing" || block.kind === "trip");
}

function overlapsBusy(items: TimeBlock[], start: number, end: number): boolean {
  return items.some((block) => block.start < end && start < block.end);
}

function windowCovered(items: TimeBlock[], from: number, to: number): boolean {
  const pieces = items
    .map((block) => ({ start: Math.max(block.start, from), end: Math.min(block.end, to) }))
    .filter((block) => block.end > block.start)
    .sort((a, b) => a.start - b.start || a.end - b.end);
  let cursor = from;
  for (const piece of pieces) {
    if (piece.start > cursor) return false;
    cursor = Math.max(cursor, piece.end);
    if (cursor >= to) return true;
  }
  return cursor >= to;
}

/** 7~9시가 통째로 막히면 끼니를 넣지 않는다. 아니면 기본 시각, 그게 겹치면 일정 시작 전, 그것도 안 되면 창 안의 빈 시간에 둔다. */
function placeEdgeMeal(blocks: TimeBlock[], windowStart: number, windowEnd: number, preferred: number, wake: number, bed: number): number | null {
  const busy = busyOut(blocks);
  if (windowCovered(busy, windowStart, windowEnd)) return null;
  const fits = (start: number) => start >= wake && start + MEAL_MIN <= bed && !overlapsBusy(busy, start, start + MEAL_MIN);
  if (fits(preferred)) return preferred;
  const cutting = busy
    .filter((block) => block.start < windowEnd && windowStart < block.end)
    .sort((a, b) => a.start - b.start);
  if (cutting.length > 0 && fits(cutting[0].start - MEAL_MIN)) return cutting[0].start - MEAL_MIN;
  for (let start = windowStart; start + MEAL_MIN <= windowEnd; start += 15) {
    if (fits(start)) return start;
  }
  return null;
}

/** 외출, 출근, 놀러가기와 겹치는 끼니는 올리지 않는다. */
function mealBlocks(blocks: TimeBlock[], wake: number, bed: number): TimeBlock[] {
  const busy = busyOut(blocks);
  const wanted: { id: string; label: string; start: number; detail: string }[] = [];
  const breakfast = placeEdgeMeal(blocks, MORNING_MEAL_FROM, MORNING_MEAL_TO, BREAKFAST_AT, wake, bed);
  if (breakfast != null) {
    wanted.push({
      id: "meal-breakfast",
      label: "아침",
      start: breakfast,
      detail: breakfast === BREAKFAST_AT ? "집에서 먹는 식사" : "일정 전에 먹는 식사",
    });
  }
  if (LUNCH_AT >= wake && LUNCH_AT + MEAL_MIN <= bed && !overlapsBusy(busy, LUNCH_AT, LUNCH_AT + MEAL_MIN)) {
    wanted.push({ id: "meal-lunch", label: "점심", start: LUNCH_AT, detail: "집에서 먹는 점심" });
  }
  const dinner = placeEdgeMeal(blocks, EVENING_MEAL_FROM, EVENING_MEAL_TO, DINNER_AT, wake, bed);
  if (dinner != null) {
    wanted.push({
      id: "meal-dinner",
      label: "저녁",
      start: dinner,
      detail: dinner === DINNER_AT ? "집에서 먹는 식사" : dinner < DINNER_AT ? "일정 전에 먹는 식사" : "집에서 먹는 식사",
    });
  }
  return wanted.map((meal) => ({
    id: meal.id,
    label: meal.label,
    detail: meal.detail,
    start: meal.start,
    end: meal.start + MEAL_MIN,
    tone: "meal" as const,
  }));
}

const MEETING_AT = 20 * 60;

function spans(block: TimeBlock, start: number, end: number): boolean {
  return block.start < end && start < block.end;
}

/** 집에서 먹은 저녁 뒤에 집안일을 두고, 일요일 20:00에는 가족회의를 둔다. 그 시각에 밖에 있으면 넣지 않는다. */
function choreBlocks(day: string, blocks: TimeBlock[], fullOff: boolean, wake: number, bed: number): TimeBlock[] {
  const dinner = blocks.find((block) => block.id === "meal-dinner");
  const away = blocks.filter(
    (block) => (block.kind === "outing" || block.kind === "trip") && (block.tone === "travel" || block.tone === "stay") && block.end > block.start,
  );
  const weekend = weekdayIndex(day) === 0 || weekdayIndex(day) === 6;
  const holiday = holidaysOn(day).some((item) => item.off);
  const homeDay = weekend || holiday || fullOff;
  const duties: TimeBlock[] = [];
  const dinnerHome = dinner != null && !away.some((block) => spans(block, dinner.start, dinner.end));
  if (dinner && dinnerHome) {
    const minutes = homeDay ? 60 : 30;
    const start = Math.max(dinner.end, wake);
    let end = Math.min(dinner.end + minutes, bed);
    if (weekdayIndex(day) === 0) end = Math.min(end, MEETING_AT);
    if (end - start >= 15 && !away.some((block) => spans(block, start, end))) {
      duties.push({
        id: "duty-house",
        label: "집안일",
        detail: "설거지, 청소, 쓰레기",
        start,
        end,
        tone: "chore",
      });
    }
  }
  if (weekdayIndex(day) === 0 && !away.some((block) => spans(block, MEETING_AT, MEETING_AT + 60))) {
    const start = Math.max(MEETING_AT, wake);
    const end = Math.min(MEETING_AT + 60, bed);
    if (end - start >= 15) {
      duties.push({
        id: "duty-meeting",
        label: "가족회의",
        detail: "일요일 저녁 회의",
        start,
        end,
        tone: "chore",
      });
    }
  }
  return duties;
}

/** 기상부터 취침까지, 일정과 반차와 식사가 차지한 시간을 빼고 남는 구간만 여유로 만든다. */
function fillFreeTime(blocks: TimeBlock[], wake: number, bed: number): TimeBlock[] {
  const occupied = blocks
    .filter((block) => block.tone !== "gap" && block.end > block.start)
    .map((block) => ({
      start: Math.max(block.start, wake),
      end: Math.min(block.end, bed),
      label: block.label,
    }))
    .filter((block) => block.end - block.start >= 1)
    .sort((a, b) => a.start - b.start || a.end - b.end);
  if (occupied.length === 0 || bed <= wake) return [];

  const merged: { start: number; end: number; label: string; close: string }[] = [];
  for (const block of occupied) {
    const last = merged[merged.length - 1];
    if (last && block.start <= last.end) {
      if (block.end > last.end) {
        last.end = block.end;
        last.close = block.label;
      }
    } else merged.push({ ...block, close: block.label });
  }

  const gaps: TimeBlock[] = [];
  let cursor = wake;
  merged.forEach((block, index) => {
    if (block.start - cursor >= 15) {
      const previous = index > 0 ? merged[index - 1].close : null;
      gaps.push(freeBlock(cursor, block.start, previous, block.label, false));
    }
    cursor = Math.max(cursor, block.end);
  });
  if (bed - cursor >= 15) gaps.push(freeBlock(cursor, bed, merged[merged.length - 1].close, null, true));
  return gaps;
}

function checklistFor(chain: Chain, blocks: TimeBlock[], wake: number): CheckGroup {
  const find = (key: string) => blocks.find((block) => block.id === `${chain.event.id}-${key}`);
  const prep = find("prep");
  const exercise = find("exercise");
  const go = find("go");
  const stay = find("stay");
  const back = find("back");
  const settle = find("settle");
  const items: CheckGroup["items"] = [];

  if (chain.event.kind === "home") {
    items.push({
      when: stay ? formatClock(stay.start) : "",
      text: `${chain.event.title}은 집에서 하는 일입니다. 준비·이동·정리 시간은 붙이지 않았고, 앞뒤 일정과 1시간을 둡니다.`,
    });
    if (chain.event.note) items.push({ when: "메모", text: chain.event.note });
    return { eventId: chain.event.id, title: chain.event.title, kind: "home", items };
  }

  if (chain.event.kind === "commute") {
    items.push({
      when: "전날",
      text:
        chain.event.transport === "transit"
          ? "옷, 가방, 지갑, 사원증, 충전기를 꺼내 둡니다. 교통카드와 우산을 확인합니다. 배차를 기다리는 시간까지 넣어 가는 길과 오는 길을 각각 2시간으로 봅니다."
          : chain.event.transport === "car"
            ? "옷, 가방, 지갑, 사원증을 꺼내 둡니다. 차 키, 연료, 경로를 확인합니다. 가는 길과 오는 길은 각각 1시간입니다."
            : chain.event.transport === "near"
              ? "옷과 가방을 꺼내 둡니다. 가는 길과 오는 길은 각각 30분으로 봅니다."
              : "옷과 가방을 꺼내 둡니다. 가는 길과 오는 길은 각각 1시간으로 봅니다.",
    });
  } else if (chain.event.kind === "trip") {
    items.push({
      when: "전날",
      text: "여벌, 충전기, 상비약, 예약, 날씨를 확인합니다. 출발 당일 준비 1시간 안에 짐을 마무리합니다.",
    });
  } else {
    items.push({
      when: "나가기 전",
      text: "옷, 날씨, 지갑, 휴대폰을 챙깁니다. 집을 나서기 전 준비에 1시간을 둡니다.",
    });
  }

  if (wake < RULES.wakeMin) {
    items.push({ when: formatClock(wake), text: "기본 기상 05:00보다 일찍 일어납니다." });
  } else if (prep && prep.start > wake) {
    items.push({
      when: formatClock(wake),
      text: `기상. 준비는 ${formatClock(prep.start)}에 시작하면 됩니다.`,
    });
  } else {
    items.push({ when: formatClock(wake), text: "기상과 함께 준비를 시작합니다." });
  }

  if (prep) items.push({ when: formatClock(prep.start), text: `준비 1시간. ${formatClock(prep.end)}까지 세면, 옷, 식사를 마칩니다.` });
  if (exercise) {
    items.push({
      when: formatClock(exercise.start),
      text: `아침 운동 1시간. 운동복과 물을 준비하고 ${formatClock(exercise.end)}에 끝내고 바로 출발합니다.`,
    });
  }
  if (go) {
    items.push({
      when: formatClock(go.start),
      text: `출발 (${transportLabel(chain.event.transport)}). ${formatClock(go.end)} 도착.`,
    });
  }
  if (stay) {
    const place = chain.event.kind === "commute" ? "머무는 시간" : chain.event.kind === "trip" ? "그곳에서의 시간" : "외출한 시간";
    items.push({
      when: formatClock(stay.start),
      text: `${place} ${formatDuration(stay.end - stay.start)}. ${formatClock(stay.end)}에 마무리하고 돌아옵니다.`,
    });
  }
  if (back) items.push({ when: formatClock(back.start), text: `오는 길 ${formatDuration(back.end - back.start)}. ${formatClock(back.end)}에 집에 도착.` });
  if (settle) {
    const text =
      chain.event.kind === "trip"
        ? `정리 1시간. 짐을 풀고, 빨래와 다음날 일정을 봅니다. ${formatClock(settle.end)}에 끝.`
        : `정리 1시간. 가방과 옷을 두고 다음 일정을 확인합니다. ${formatClock(settle.end)}에 끝.`;
    items.push({ when: formatClock(settle.start), text });
  }
  if (prep && settle) {
    items.push({
      when: `${formatClock(prep.start)}–${formatClock(settle.end)}`,
      text: `준비부터 정리까지 ${formatDuration(settle.end - prep.start)}입니다.`,
    });
  }
  if (chain.event.note) items.push({ when: "메모", text: chain.event.note });
  return { eventId: chain.event.id, title: chain.event.title, kind: chain.event.kind, items };
}

function pushWarning(warnings: string[], text: string) {
  if (!warnings.includes(text)) warnings.push(text);
}

export function planRange(
  start: string,
  count: number,
  events: PlanEvent[],
  vacations: Vacation[],
  sleepInputs: SleepInput,
): Map<string, DayPlan> {
  const days = Array.from({ length: count }, (_, index) => addDaysKey(start, index));
  const wakes = new Map<string, number>();
  for (const day of days) wakes.set(day, requiredWake(day, events));
  const after = addDaysKey(start, count);
  wakes.set(after, requiredWake(after, events));

  const plans = new Map<string, DayPlan>();
  let previous: DayPlan | undefined;

  for (const day of days) {
    const wake = wakes.get(day) ?? RULES.wakeMin;
    const tomorrowWake = wakes.get(addDaysKey(day, 1)) ?? RULES.wakeMin;
    let bedLast: number;
    let bedSource: BedSource;
    if (Number.isFinite(sleepInputs[day])) {
      bedLast = sleepInputs[day];
      bedSource = "input";
    } else if (previous) {
      bedLast = previous.bed - 1440;
      bedSource = "previous";
    } else {
      bedLast = RULES.wakeMin - RULES.sleepTargetMin;
      bedSource = "default";
    }

    const sleepLastNight = wake - bedLast;
    const shortfall = Math.max(0, RULES.sleepTargetMin - sleepLastNight);
    const shift = Math.min(shortfall, RULES.maxEarlyShiftMin);
    let recommended = tomorrowWake - RULES.sleepTargetMin + 1440 - shift;
    if (recommended < RULES.earliestBedMin) recommended = RULES.earliestBedMin;

    const dayEvents = events.filter((event) => event.date === day);
    const chains = dayEvents.map(buildChain);
    const placement = placeChains(chains, wake);
    const warnings = [...placement.warnings];

    const earliestBed = placement.placed ? placement.cursor + RULES.bufferMin : recommended;
    const bed = Math.max(recommended, earliestBed);

    const sleepTonight = tomorrowWake + 1440 - bed;
    if (bed > recommended) {
      pushWarning(warnings, `일찍 자려면 ${formatClock(recommended)}인데, 일정 때문에 ${formatClock(bed)}에 잡힙니다.`);
    }
    if (sleepTonight < RULES.sleepTargetMin) {
      pushWarning(warnings, `오늘 밤 수면은 ${formatDuration(sleepTonight)}입니다. 목표 7시간보다 짧습니다.`);
    }

    const holidays = holidaysOn(day);
    const leaves = vacationsOn(day, vacations);
    const vacation = leaves.find((item) => leaveKindOf(item) === "full") ?? null;
    if (vacation && dayEvents.some((event) => event.kind === "commute")) {
      pushWarning(warnings, "휴가로 표시된 날인데 출근이 있습니다.");
    }
    const commuteIds = new Set(dayEvents.filter((event) => event.kind === "commute").map((event) => event.id));
    for (const leave of leaves) {
      const window = leaveWindow(leave);
      if (!window) continue;
      placement.blocks.push({
        id: `leave-${leave.id}`,
        label: vacationLabel(leave),
        detail: "반차",
        start: window.from,
        end: window.to,
        tone: "leave",
      });
      const overlaps = placement.blocks.some(
        (block) =>
          block.eventId != null &&
          commuteIds.has(block.eventId) &&
          block.start < window.to &&
          window.from < block.end,
      );
      if (overlaps) pushWarning(warnings, `${vacationLabel(leave)} 시간과 출근이 겹칩니다.`);
    }
    placement.blocks.push(...mealBlocks(placement.blocks, wake, bed));
    placement.blocks.push(...choreBlocks(day, placement.blocks, vacation != null, wake, bed));
    placement.blocks.push(...fillFreeTime(placement.blocks, wake, bed));
    placement.blocks.sort((a, b) => a.start - b.start || a.end - b.end);
    if (holidays.some((item) => item.off) && dayEvents.some((event) => event.kind === "commute")) {
      pushWarning(warnings, "공휴일인데 출근이 있습니다.");
    }
    const dow = weekdayIndex(day);
    if ((dow === 0 || dow === 6) && dayEvents.some((event) => event.kind === "commute")) {
      pushWarning(warnings, "주말인데 출근이 있습니다.");
    }

    const plan: DayPlan = {
      date: day,
      wake,
      bed,
      recommendedBed: recommended,
      sleepLastNight,
      sleepTonight,
      bedSource,
      blocks: placement.blocks,
      warnings,
      checklist: chains.map((chain) => checklistFor(chain, placement.blocks, wake)),
      vacation,
      leaves,
      holidays,
    };
    plans.set(day, plan);
    previous = plan;
  }

  return plans;
}

export function plansForYear(
  year: number,
  events: PlanEvent[],
  vacations: Vacation[],
  sleepInputs: SleepInput,
): Map<string, DayPlan> {
  const start = `${year}-01-01`;
  const end = new Date(year + 1, 0, 1);
  const count = Math.round((end.getTime() - parseDate(start).getTime()) / 86400000);
  return planRange(start, count, events, vacations, sleepInputs);
}

export function eventsOn(date: string, events: PlanEvent[]): PlanEvent[] {
  return events
    .filter((event) => event.date === date)
    .sort((a, b) => (a.atMin ?? 24 * 60) - (b.atMin ?? 24 * 60));
}

export function sliceHost(blocks: TimeBlock[], eventId: string, place: SlicePlace, fromMin: number, toMin: number): TimeBlock | null {
  if (!Number.isFinite(fromMin) || !Number.isFinite(toMin) || toMin <= fromMin) return null;
  const tone = place === "travel" ? "travel" : "stay";
  return (
    blocks.find((block) => block.eventId === eventId && block.tone === tone && fromMin >= block.start && toMin <= block.end) ?? null
  );
}

export function slicesOnBlock(event: PlanEvent, block: TimeBlock): PlanSlice[] {
  return (event.slices ?? []).filter((slice) => sliceHost([block], event.id, slice.place, slice.fromMin, slice.toMin)?.id === block.id);
}

export function straySlices(event: PlanEvent, blocks: TimeBlock[]): PlanSlice[] {
  return (event.slices ?? []).filter((slice) => !sliceHost(blocks, event.id, slice.place, slice.fromMin, slice.toMin));
}

export function assignLanes(blocks: TimeBlock[]): { laneOf: Map<string, number>; count: number } {
  const items = blocks.filter((block) => block.tone !== "gap" && block.tone !== "leave" && block.end > block.start);
  const grouped = new Map<string, TimeBlock[]>();
  const loose: TimeBlock[] = [];
  for (const block of items) {
    if (block.tone === "meal" || block.tone === "chore" || !block.eventId) {
      loose.push(block);
      continue;
    }
    const list = grouped.get(block.eventId) ?? [];
    list.push(block);
    grouped.set(block.eventId, list);
  }
  const groups = [...grouped.values()].sort(
    (a, b) => Math.min(...a.map((block) => block.start)) - Math.min(...b.map((block) => block.start)),
  );
  const lanes: TimeBlock[][] = [];
  const laneOf = new Map<string, number>();
  const hits = (lane: TimeBlock[], block: TimeBlock) => lane.some((other) => other.start < block.end && block.start < other.end);
  for (const group of groups) {
    let lane = lanes.findIndex((column) => group.every((block) => !hits(column, block)));
    if (lane < 0) {
      lane = lanes.length;
      lanes.push([]);
    }
    for (const block of group) {
      lanes[lane].push(block);
      laneOf.set(block.id, lane);
    }
  }
  for (const block of [...loose].sort((a, b) => a.start - b.start || a.end - b.end)) {
    let lane = lanes.findIndex((column) => !hits(column, block));
    if (lane < 0) {
      lane = lanes.length;
      lanes.push([]);
    }
    lanes[lane].push(block);
    laneOf.set(block.id, lane);
  }
  return { laneOf, count: Math.max(1, lanes.length) };
}

/** 수면이 짧거나 취침이 밀리면 가장 긴 여유를 쉬라고 하고, 운동이 없으면 다른 1시간을 제안합니다. 제안은 일정으로 넣지 않습니다. */
export function dayAdvice(plan: DayPlan): string[] {
  const lines: string[] = [];
  const gaps = plan.blocks
    .filter((block) => block.tone === "gap" && block.end - block.start >= 30)
    .sort((a, b) => b.end - b.start - (a.end - a.start) || a.start - b.start);
  const needsRest = plan.sleepLastNight < RULES.sleepTargetMin || plan.sleepTonight < RULES.sleepTargetMin || plan.bed > plan.recommendedBed;
  const restGap = needsRest ? gaps[0] : undefined;
  if (needsRest) {
    lines.push(
      restGap
        ? `오늘은 쉬는 편이 좋습니다. ${formatClock(restGap.start)}–${formatClock(restGap.end)}은 비워 두십시오.`
        : "오늘은 쉬는 편이 좋지만, 30분 이상 빈 시간이 없습니다.",
    );
  } else if (gaps.length === 0) {
    lines.push("빈 시간이 없습니다. 오늘은 일정을 더 넣지 않는 편이 좋습니다.");
  }
  const exercise = plan.blocks.find((block) => block.tone === "exercise");
  if (exercise) {
    lines.push(`운동은 ${formatClock(exercise.start)}–${formatClock(exercise.end)}에 들어 있습니다.`);
  } else {
    const slot = gaps.find((block) => block !== restGap && block.end - block.start >= RULES.exerciseMin);
    lines.push(
      slot
        ? `운동 1시간은 ${formatClock(slot.start)}부터 둘 수 있습니다. 일정으로 넣기 전에는 제안만 합니다.`
        : "운동 1시간을 둘 빈 시간이 없습니다.",
    );
  }
  return lines;
}

export function kindLabel(kind: EventKind): string {
  if (kind === "home") return "일상";
  if (kind === "commute") return "출근";
  if (kind === "outing") return "외출";
  return "놀러가기";
}

export function selfCheck(): string | null {
  const date = "2026-10-28";
  const car: PlanEvent = {
    id: "car",
    title: "출근",
    date,
    kind: "commute",
    atMin: 9 * 60,
    stayMin: 8 * 60,
    transport: "car",
    exercise: false,
    note: "",
  };
  const carPlan = planRange(date, 1, [car], [], {}).get(date);
  const ready = carPlan?.blocks.find((block) => block.id === "car-prep");
  const back = carPlan?.blocks.find((block) => block.id === "car-back");
  if (!carPlan || carPlan.wake !== 5 * 60) return "car wake";
  if (!ready || ready.start !== 7 * 60 || ready.end !== 8 * 60) return `car ready ${ready?.start}`;
  if (!back || back.start !== 17 * 60 || back.end !== 18 * 60) return "car back";
  if (carPlan.bed !== 22 * 60 || carPlan.sleepTonight !== 7 * 60) return `car bed ${carPlan.bed} sleep ${carPlan.sleepTonight}`;
  const carDinner = carPlan.blocks.find((block) => block.id === "meal-dinner");
  if (carPlan.blocks.some((block) => block.id === "meal-breakfast" || block.id === "meal-lunch")) return "workday extra meal";
  if (!carDinner || carDinner.start !== 19 * 60 || carDinner.end !== 20 * 60) return `work dinner ${carDinner?.start}`;
  const carHouse = carPlan.blocks.find((block) => block.id === "duty-house");
  if (!carHouse || carHouse.start !== 20 * 60 || carHouse.end !== 20 * 60 + 30) return `work house ${carHouse?.start}`;

  const transit: PlanEvent = {
    ...car,
    id: "bus",
    transport: "transit",
    exercise: true,
  };
  const busPlan = planRange(date, 1, [transit], [], {}).get(date);
  const busReady = busPlan?.blocks.find((block) => block.id === "bus-prep");
  const busGo = busPlan?.blocks.find((block) => block.id === "bus-go");
  const busSettle = busPlan?.blocks.find((block) => block.id === "bus-settle");
  if (!busReady || busReady.start !== 5 * 60) return "bus ready";
  if (!busGo || busGo.start !== 7 * 60 || busGo.end !== 9 * 60) return "bus go";
  if (!busSettle || busSettle.end !== 20 * 60) return `bus settle ${busSettle?.end}`;
  const busAdvice = dayAdvice(busPlan!);
  if (!busAdvice.some((line) => line.startsWith("운동은"))) return `bus exercise advice ${busAdvice.join("|")}`;

  const early: PlanEvent = { ...transit, id: "early", atMin: 8 * 60 };
  const earlyPlan = planRange(date, 1, [early], [], {}).get(date);
  if (!earlyPlan || earlyPlan.wake !== 4 * 60) return `early wake ${earlyPlan?.wake}`;
  if (!earlyPlan.warnings.some((warning) => warning.includes("04:00"))) return "early warning";

  const outing: PlanEvent = {
    id: "out",
    title: "약속",
    date,
    kind: "outing",
    atMin: 14 * 60,
    stayMin: 2 * 60,
    transport: "basic",
    exercise: false,
    note: "",
  };
  const outPlan = planRange(date, 1, [outing], [], {}).get(date);
  const outPrep = outPlan?.blocks.find((block) => block.id === "out-prep");
  const outSettle = outPlan?.blocks.find((block) => block.id === "out-settle");
  if (!outPrep || outPrep.start !== 12 * 60) return "outing prep";
  if (!outSettle || outSettle.start !== 17 * 60 || outSettle.end !== 18 * 60) return "outing settle";

  const near: PlanEvent = { ...outing, id: "near", transport: "near" };
  const nearPlan = planRange(date, 1, [near], [], {}).get(date);
  const nearGo = nearPlan?.blocks.find((block) => block.id === "near-go");
  const nearBack = nearPlan?.blocks.find((block) => block.id === "near-back");
  if (!nearGo || nearGo.start !== 13 * 60 + 30 || nearGo.end !== 14 * 60) return "near go";
  if (!nearBack || nearBack.start !== 16 * 60 || nearBack.end !== 16 * 60 + 30) return "near back";

  const debt = planRange("2026-10-29", 1, [], [], { "2026-10-29": 0 }).get("2026-10-29");
  if (!debt || debt.sleepLastNight !== 5 * 60) return `debt sleep ${debt?.sleepLastNight}`;
  if (debt.bed !== 20 * 60 || debt.sleepTonight !== 9 * 60) return `debt bed ${debt.bed} tonight ${debt.sleepTonight}`;
  const debtAdvice = dayAdvice(debt);
  if (!debtAdvice.some((line) => line.includes("쉬는 편이 좋습니다") && line.includes("13:00"))) return `debt rest ${debtAdvice.join("|")}`;

  const home: PlanEvent = {
    id: "home",
    title: "일상",
    date,
    kind: "home",
    atMin: 5 * 60 + 30,
    stayMin: 30,
    transport: "basic",
    exercise: false,
    note: "",
  };
  const both = planRange(date, 1, [home, car], [], {}).get(date);
  if (both?.warnings.some((warning) => warning.includes("짧"))) return `false short ${both.warnings.join("|")}`;

  const tight: PlanEvent = { ...home, id: "tight", atMin: 5 * 60, stayMin: 90 };
  const tightPlan = planRange(date, 1, [tight, car], [], {}).get(date);
  if (!tightPlan?.warnings.some((warning) => warning.includes("짧"))) return "missing short gap";

  if (!holidaysOn("2026-10-03").some((item) => item.off && item.name === "개천절")) return "개천절";
  if (!holidaysOn("2026-10-05").some((item) => item.off)) return "대체공휴일";
  if (!holidaysOn("2026-10-09").some((item) => item.name === "한글날")) return "한글날";
  if (!holidaysOn("2026-10-01").some((item) => item.name === "국군의 날" && !item.off)) return "국군의 날";
  if (holidaysOn("2026-10-31").some((item) => item.off)) return "10월 31일";
  if (!holidaysOn("2026-08-17").some((item) => item.off)) return "광복절 대체";
  const weekend = planRange("2026-11-28", 1, [{ ...car, id: "sat", date: "2026-11-28" }], [], {}).get("2026-11-28");
  if (!weekend?.warnings.some((warning) => warning === "주말인데 출근이 있습니다.")) return "weekend commute";

  const morningLeave: Vacation = {
    id: "am",
    title: "오전 반차",
    start: date,
    end: date,
    leave: "morning",
    fromMin: 9 * 60,
    toMin: 13 * 60,
  };
  const halfOverlap = planRange(date, 1, [car], [morningLeave], {}).get(date);
  const halfBlock = halfOverlap?.blocks.find((block) => block.id === "leave-am");
  if (!halfBlock || halfBlock.start !== 9 * 60 || halfBlock.end !== 13 * 60) return "half block";
  const halfOnly = planRange(date, 1, [], [morningLeave], {}).get(date);
  const halfFree = halfOnly?.blocks.filter((block) => block.tone === "gap") ?? [];
  if (
    halfFree.length !== 3 ||
    halfFree[0].start !== 5 * 60 ||
    halfFree[0].end !== 8 * 60 ||
    halfFree[1].start !== 13 * 60 ||
    halfFree[1].end !== 18 * 60 ||
    halfFree[2].start !== 19 * 60 + 30
  ) {
    return `half free ${halfFree.map((block) => `${block.start}-${block.end}`).join(",")}`;
  }
  const breakfast = halfOnly?.blocks.find((block) => block.id === "meal-breakfast");
  const lunch = halfOnly?.blocks.find((block) => block.id === "meal-lunch");
  const dinner = halfOnly?.blocks.find((block) => block.id === "meal-dinner");
  if (!breakfast || breakfast.start !== 8 * 60 || breakfast.end !== 9 * 60) return "morning breakfast";
  if (!lunch || lunch.start !== 12 * 60 || lunch.end !== 13 * 60) return "morning lunch";
  if (!dinner || dinner.start !== 18 * 60 || dinner.end !== 19 * 60) return "morning dinner";
  const weekdayHouse = halfOnly?.blocks.find((block) => block.id === "duty-house");
  if (!weekdayHouse || weekdayHouse.start !== 19 * 60 || weekdayHouse.end !== 19 * 60 + 30) return "weekday house";
  if (halfOnly?.blocks.some((block) => block.id === "duty-meeting")) return "weekday meeting";
  const afternoonLeave: Vacation = {
    id: "pm",
    title: "오후 반차",
    start: date,
    end: date,
    leave: "afternoon",
    fromMin: 14 * 60,
    toMin: 18 * 60,
  };
  const afternoonOnly = planRange(date, 1, [], [afternoonLeave], {}).get(date);
  if (!afternoonOnly?.blocks.some((block) => block.id === "meal-breakfast" && block.start === 8 * 60)) return "afternoon breakfast";
  if (!afternoonOnly?.blocks.some((block) => block.id === "meal-lunch" && block.start === 12 * 60)) return "afternoon lunch";
  if (!afternoonOnly?.blocks.some((block) => block.id === "meal-dinner" && block.start === 18 * 60)) return "afternoon dinner";
  const afternoonWork = planRange(date, 1, [car], [afternoonLeave], {}).get(date);
  if (afternoonWork?.blocks.some((block) => block.id === "meal-breakfast" || block.id === "meal-lunch")) return "afternoon leave still overlaps work meal";
  if (!afternoonWork?.blocks.some((block) => block.id === "meal-dinner" && block.start === 19 * 60)) return "afternoon leave dinner";
  const vacationMeals = planRange(date, 1, [car], [{ id: "off", title: "휴가", start: date, end: date }], {}).get(date);
  if (vacationMeals?.blocks.some((block) => block.id === "meal-breakfast" || block.id === "meal-lunch")) return "vacation commute still has daytime meal";
  if (!vacationMeals?.blocks.some((block) => block.id === "meal-dinner" && block.start === 19 * 60)) return "vacation dinner";
  if (halfOverlap?.vacation) return "half painted as full day";
  if (!halfOverlap?.warnings.some((warning) => warning.includes("겹칩니다"))) return "half overlap";

  const later: PlanEvent = { ...car, id: "later", atMin: 15 * 60, stayMin: 4 * 60 };
  const halfClear = planRange(date, 1, [later], [morningLeave], {}).get(date);
  if (halfClear?.warnings.some((warning) => warning.includes("겹칩니다") || warning.includes("휴가로"))) {
    return `false half ${halfClear.warnings.join("|")}`;
  }

  const legacy = planRange(date, 1, [car], [{ id: "old", title: "휴가", start: date, end: date }], {}).get(date);
  if (!legacy?.vacation || !legacy.warnings.some((warning) => warning.includes("휴가로"))) return "legacy vacation";

  const layered: PlanEvent = {
    ...car,
    slices: [
      { id: "movie", title: "영화", place: "travel", fromMin: 8 * 60 + 10, toMin: 8 * 60 + 50 },
      { id: "meet", title: "회의", place: "stay", fromMin: 11 * 60, toMin: 12 * 60 },
      { id: "tea", title: "티타임", place: "stay", fromMin: 11 * 60 + 30, toMin: 12 * 60 },
    ],
  };
  const layeredPlan = planRange(date, 1, [layered], [], {}).get(date);
  if (!layeredPlan || layeredPlan.wake !== carPlan.wake || layeredPlan.bed !== carPlan.bed) return "slice moved the day";
  const go = layeredPlan.blocks.find((block) => block.id === "car-go");
  const stay = layeredPlan.blocks.find((block) => block.id === "car-stay");
  if (!go || !stay) return "slice blocks";
  if (sliceHost(layeredPlan.blocks, "car", "travel", 8 * 60 + 10, 8 * 60 + 50)?.id !== "car-go") return "movie host";
  if (sliceHost(layeredPlan.blocks, "car", "stay", 11 * 60, 12 * 60)?.id !== "car-stay") return "meeting host";
  if (sliceHost(layeredPlan.blocks, "car", "travel", 8 * 60 + 20, 9 * 60 + 40)) return "movie crossed stay";
  if (straySlices(layered, layeredPlan.blocks).length !== 0) return "fitted slices look stray";

  const sunday = planRange("2026-11-29", 1, [], [], {}).get("2026-11-29");
  const sundayHouse = sunday?.blocks.find((block) => block.id === "duty-house");
  const sundayMeet = sunday?.blocks.find((block) => block.id === "duty-meeting");
  if (!sundayHouse || sundayHouse.start !== 19 * 60 || sundayHouse.end !== 20 * 60) return `sunday house ${sundayHouse?.start}-${sundayHouse?.end}`;
  if (!sundayMeet || sundayMeet.start !== 20 * 60 || sundayMeet.end !== 21 * 60) return "sunday meeting";
  const sundayAdvice = dayAdvice(sunday!);
  if (sundayAdvice.some((line) => line.includes("쉬는 편"))) return `sunday rest ${sundayAdvice.join("|")}`;
  if (!sundayAdvice.some((line) => line.includes("13:00부터"))) return `sunday exercise ${sundayAdvice.join("|")}`;
  const gone: PlanEvent = {
    id: "gone",
    title: "나들이",
    date: "2026-11-29",
    kind: "trip",
    atMin: 14 * 60,
    stayMin: 6 * 60,
    transport: "car",
    exercise: false,
    note: "",
  };
  const awaySunday = planRange("2026-11-29", 1, [gone], [], {}).get("2026-11-29");
  if (awaySunday?.blocks.some((block) => block.id === "meal-dinner" || block.id === "duty-house" || block.id === "duty-meeting")) {
    return "sunday away still has home duty";
  }
  const kimjang: PlanEvent = {
    id: "kim",
    title: "김장",
    date: "2026-11-29",
    kind: "outing",
    atMin: 10 * 60,
    stayMin: 4 * 60,
    transport: "near",
    exercise: false,
    note: "",
  };
  const afterOuting = planRange("2026-11-29", 1, [kimjang], [], {}).get("2026-11-29");
  const afterHouse = afterOuting?.blocks.find((block) => block.id === "duty-house");
  if (!afterOuting?.blocks.some((block) => block.id === "meal-dinner" && block.start === 18 * 60)) return "kimjang dinner";
  if (!afterOuting?.blocks.some((block) => block.id === "meal-breakfast" && block.start === 7 * 60 + 30)) return "kimjang breakfast";
  if (!afterHouse || afterHouse.start !== 19 * 60 || afterHouse.end !== 20 * 60) return `kimjang house ${afterHouse?.start}`;
  if (!afterOuting?.blocks.some((block) => block.id === "duty-meeting" && block.start === 20 * 60)) return "kimjang meeting";
  const earlyHome: PlanEvent = {
    id: "early-home",
    title: "낮외출",
    date,
    kind: "outing",
    atMin: 13 * 60,
    stayMin: 4 * 60,
    transport: "near",
    exercise: false,
    note: "",
  };
  const settled = planRange(date, 1, [earlyHome], [], {}).get(date);
  const settledDinner = settled?.blocks.find((block) => block.id === "meal-dinner");
  const settledHouse = settled?.blocks.find((block) => block.id === "duty-house");
  if (!settledDinner || settledDinner.start !== 19 * 60) return `early home dinner ${settledDinner?.start}`;
  if (!settledHouse || settledHouse.start !== 20 * 60) return `early home house ${settledHouse?.start}`;

  const seoul: PlanEvent = {
    id: "seoul",
    title: "서울역",
    date,
    kind: "trip",
    atMin: 13 * 60 + 30,
    stayMin: 4 * 60,
    transport: "transit",
    exercise: false,
    note: "",
  };
  const crowded = planRange(date, 1, [{ ...car, id: "hynix", title: "하이닉스" }, seoul], [afternoonLeave], {}).get(date);
  if (!crowded) return "crowded day";
  const lanes = assignLanes(crowded.blocks);
  const hynixLane = lanes.laneOf.get("hynix-prep");
  if (hynixLane == null || hynixLane !== lanes.laneOf.get("hynix-stay") || hynixLane !== lanes.laneOf.get("hynix-back")) return "hynix split lanes";
  const seoulLane = lanes.laneOf.get("seoul-stay");
  if (seoulLane == null || seoulLane === hynixLane || seoulLane !== lanes.laneOf.get("seoul-go")) return "seoul split lanes";
  const lunchLane = lanes.laneOf.get("meal-lunch");
  const dinnerLane = lanes.laneOf.get("meal-dinner");
  if (lunchLane != null || dinnerLane != null) return "crowded meals overlap";
  if (lanes.count !== 2) return `crowded lanes ${lanes.count}`;
  const morningOut: PlanEvent = {
    id: "am-out",
    title: "오전",
    date,
    kind: "outing",
    atMin: 10 * 60,
    stayMin: 60,
    transport: "near",
    exercise: false,
    note: "",
  };
  const eveningOut: PlanEvent = {
    id: "pm-out",
    title: "저녁약속",
    date,
    kind: "outing",
    atMin: 16 * 60,
    stayMin: 60,
    transport: "near",
    exercise: false,
    note: "",
  };
  const quiet = planRange(date, 1, [morningOut, eveningOut], [], {}).get(date);
  const quietLanes = assignLanes(quiet?.blocks ?? []);
  if (quietLanes.laneOf.get("am-out-stay") == null || quietLanes.laneOf.get("am-out-stay") !== quietLanes.laneOf.get("pm-out-stay")) {
    return "nonoverlapping events split lanes";
  }
  if (quietLanes.count !== 1) return `quiet lanes ${quietLanes.count}`;
  return null;
}

if (import.meta.env.DEV) {
  const problem = selfCheck();
  if (problem) console.error(`시간 계산 검증 실패: ${problem}`);
}
