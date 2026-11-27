export type ViewMode = "day" | "week" | "month" | "year";

export type EventKind = "home" | "commute" | "outing" | "trip";

export type Transport = "car" | "transit" | "basic";

/** 바깥 일정의 이동 구간 또는 머무는 시간 안에 겹쳐 놓는 구간. */
export type SlicePlace = "travel" | "stay";

export interface PlanSlice {
  id: string;
  title: string;
  place: SlicePlace;
  fromMin: number;
  toMin: number;
}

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
  slices?: PlanSlice[];
}

/** full은 월차·연차처럼 하루 종일. 반차는 시각이 있다. */
export type LeaveKind = "full" | "morning" | "afternoon";

export interface Vacation {
  id: string;
  title: string;
  start: string;
  end: string;
  /** 없으면 예전에 저장한 종일 휴가. */
  leave?: LeaveKind;
  /** 반차 시작. 자정부터의 분. */
  fromMin?: number;
  /** 반차 끝. 자정부터의 분. */
  toMin?: number;
}

/** 취침 시각. 해당 날짜 0시 기준 분. 음수는 전날 저녁. */
export type SleepInput = Record<string, number>;

/** 날짜별 하루 일기. 일정 계산에는 쓰지 않는다. */
export type Diary = Record<string, string>;

export interface Store {
  events: PlanEvent[];
  vacations: Vacation[];
  sleep: SleepInput;
  diary: Diary;
}

export interface Holiday {
  date: string;
  name: string;
  /** 쉬는 공휴일. 국군의 날·제헌절은 기념일이라 false. */
  off: boolean;
}

export type BlockTone = "prep" | "exercise" | "travel" | "stay" | "settle" | "gap" | "leave";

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
  /** 종일 휴가. 칸 전체를 쉬는 날로 칠할 때 쓴다. */
  vacation: Vacation | null;
  /** 이 날의 휴가와 반차. */
  leaves: Vacation[];
  holidays: Holiday[];
}
