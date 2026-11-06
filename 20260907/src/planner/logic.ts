import { holidaysOn } from "./holidays";
import type {
  BedSource,
  BlockTone,
  CheckGroup,
  DayPlan,
  EventKind,
  PlanEvent,
  SleepInput,
  TimeBlock,
  Transport,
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
  return RULES.basicMin;
}

export function transportLabel(transport: Transport): string {
  if (transport === "transit") return "대중교통 2시간";
  if (transport === "car") return "차 1시간";
  return "이동 1시간";
}

export function vacationOn(date: string, vacations: Vacation[]): Vacation | null {
  return vacations.find((item) => item.start <= date && date <= item.end) ?? null;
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

    if (start - cursor >= 15) {
      const gap = start - cursor;
      blocks.push({
        id: `gap-${cursor}-${start}`,
        label: `여유 ${formatDuration(gap)}`,
        detail: placed ? "다음 행동 전 1시간 텀이 들어 있습니다." : "일어난 뒤, 준비를 시작하기 전까지입니다.",
        start: cursor,
        end: start,
        tone: "gap",
      });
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
    if (placement.placed && bed - placement.cursor >= 15) {
      placement.blocks.push({
        id: `gap-bed-${day}`,
        label: `여유 ${formatDuration(bed - placement.cursor)}`,
        detail: "취침 전 여유입니다. 마지막 행동 뒤 1시간 텀이 들어 있습니다.",
        start: placement.cursor,
        end: bed,
        tone: "gap",
      });
    }

    const sleepTonight = tomorrowWake + 1440 - bed;
    if (bed > recommended) {
      pushWarning(warnings, `일찍 자려면 ${formatClock(recommended)}인데, 일정 때문에 ${formatClock(bed)}에 잡힙니다.`);
    }
    if (sleepTonight < RULES.sleepTargetMin) {
      pushWarning(warnings, `오늘 밤 수면은 ${formatDuration(sleepTonight)}입니다. 목표 7시간보다 짧습니다.`);
    }

    const holidays = holidaysOn(day);
    const vacation = vacationOn(day, vacations);
    if (vacation && dayEvents.some((event) => event.kind === "commute")) {
      pushWarning(warnings, "휴가로 표시된 날인데 출근이 있습니다.");
    }
    if (holidays.some((item) => item.off) && dayEvents.some((event) => event.kind === "commute")) {
      pushWarning(warnings, "공휴일인데 출근이 있습니다.");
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

  const debt = planRange("2026-10-29", 1, [], [], { "2026-10-29": 0 }).get("2026-10-29");
  if (!debt || debt.sleepLastNight !== 5 * 60) return `debt sleep ${debt?.sleepLastNight}`;
  if (debt.bed !== 20 * 60 || debt.sleepTonight !== 9 * 60) return `debt bed ${debt.bed} tonight ${debt.sleepTonight}`;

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
  return null;
}

if (import.meta.env.DEV) {
  const problem = selfCheck();
  if (problem) console.error(`시간 계산 검증 실패: ${problem}`);
}
