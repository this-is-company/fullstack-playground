import { addDaysKey, weekdayIndex } from "./logic";
import { holidaysOn } from "./holidays";
import type { PlanEvent } from "./types";

export const HYNIX_TITLE = "하이닉스 프로젝트";
const PROJECT_ID = "hynix";
const START = "2026-07-20";
const END = "2027-12-31";
const DAY_START = 8 * 60 + 30;
const STAY = 9 * 60;

export function isProjectSchedule(event: Pick<PlanEvent, "title" | "projectId">, projectTitle = ""): boolean {
  return Boolean(event.projectId) || event.title === HYNIX_TITLE || (projectTitle !== "" && event.title === projectTitle);
}

/** 평일 프로젝트 일정 중, 그 날짜에 아직 없는 것만 만든다. */
export function missingHynixEvents(existing: PlanEvent[]): PlanEvent[] {
  const taken = new Set(existing.filter((event) => isProjectSchedule(event)).map((event) => event.date));
  const events: PlanEvent[] = [];
  let date = START;
  while (date <= END) {
    const weekend = weekdayIndex(date) === 0 || weekdayIndex(date) === 6;
    const holidayOff = holidaysOn(date).some((holiday) => holiday.off);
    if (!weekend && !holidayOff && !taken.has(date)) {
      events.push({
        id: `project-${PROJECT_ID}-${date}`,
        title: HYNIX_TITLE,
        date,
        kind: "commute",
        atMin: DAY_START,
        stayMin: STAY,
        transport: "car",
        exercise: false,
        note: "",
        projectId: PROJECT_ID,
      });
    }
    date = addDaysKey(date, 1);
  }
  return events;
}
