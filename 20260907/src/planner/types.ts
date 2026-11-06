export type ViewMode = "day" | "week" | "month" | "year";

export type EventKind = "home" | "commute" | "outing" | "trip";

export type Transport = "car" | "transit" | "basic";

export interface PlanEvent {
  id: string;
  title: string;
  date: string;
  kind: EventKind;
  /** 출근·외출·여행은 도착 시각, 일상은 시작 시각. 비우면 앞 일정 뒤에 붙는다. */
  atMin: number | null;
  stayMin: number;
  transport: Transport;
  exercise: boolean;
  note: string;
}

export interface Vacation {
  id: string;
  title: string;
  start: string;
  end: string;
}

/** 취침 시각. 해당 날짜 0시 기준 분. 음수는 전날 저녁. */
export type SleepInput = Record<string, number>;

export interface Store {
  events: PlanEvent[];
  vacations: Vacation[];
  sleep: SleepInput;
}

export interface Holiday {
  date: string;
  name: string;
  /** 쉬는 공휴일. 국군의 날·제헌절은 기념일이라 false. */
  off: boolean;
}

export type BlockTone = "prep" | "exercise" | "travel" | "stay" | "settle" | "gap";

export interface TimeBlock {
  id: string;
  eventId?: string;
  label: string;
  detail?: string;
  start: number;
  end: number;
  tone: BlockTone;
  kind?: EventKind;
}

export interface CheckItem {
  when: string;
  text: string;
}

export interface CheckGroup {
  eventId: string;
  title: string;
  kind: EventKind;
  items: CheckItem[];
}

export type BedSource = "input" | "previous" | "default";

export interface DayPlan {
  date: string;
  wake: number;
  bed: number;
  recommendedBed: number;
  /** 오늘 아침까지 잔 시간 */
  sleepLastNight: number;
  /** 오늘 밤부터 내일 기상까지 */
  sleepTonight: number;
  bedSource: BedSource;
  blocks: TimeBlock[];
  warnings: string[];
  checklist: CheckGroup[];
  vacation: Vacation | null;
  holidays: Holiday[];
}
