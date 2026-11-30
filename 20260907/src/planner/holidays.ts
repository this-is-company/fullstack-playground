import type { Holiday } from "./types";

/**
 * 2025·2026은 발표된 공휴일표를 그대로 넣었다.
 * 2026년 국군의 날(10월 1일)과 제헌절은 기념일이고 쉬는 날이 아니다.
 * 현충일이 토요일이어도 2026년 공휴일표에는 대체공휴일이 없다.
 * 그 외 해는 양력 공휴일과 주말 대체만 계산하고, 설날·추석·부처님오신날은 빠진다.
 */

const Y2025: Holiday[] = [
  { date: "2025-01-01", name: "신정", off: true },
  { date: "2025-01-27", name: "임시공휴일", off: true },
  { date: "2025-01-28", name: "설날 연휴", off: true },
  { date: "2025-01-29", name: "설날", off: true },
  { date: "2025-01-30", name: "설날 연휴", off: true },
  { date: "2025-03-01", name: "삼일절", off: true },
  { date: "2025-03-03", name: "대체공휴일(삼일절)", off: true },
  { date: "2025-05-05", name: "어린이날", off: true },
  { date: "2025-05-05", name: "부처님오신날", off: true },
  { date: "2025-05-06", name: "대체공휴일(부처님오신날)", off: true },
  { date: "2025-06-03", name: "임시공휴일(대통령 선거)", off: true },
  { date: "2025-06-06", name: "현충일", off: true },
  { date: "2025-07-17", name: "제헌절", off: false },
  { date: "2025-08-15", name: "광복절", off: true },
  { date: "2025-10-01", name: "국군의 날", off: false },
  { date: "2025-10-03", name: "개천절", off: true },
  { date: "2025-10-05", name: "추석 연휴", off: true },
  { date: "2025-10-06", name: "추석", off: true },
  { date: "2025-10-07", name: "추석 연휴", off: true },
  { date: "2025-10-08", name: "대체공휴일(추석)", off: true },
  { date: "2025-10-09", name: "한글날", off: true },
  { date: "2025-12-25", name: "크리스마스", off: true },
];

const Y2026: Holiday[] = [
  { date: "2026-01-01", name: "신정", off: true },
  { date: "2026-02-16", name: "설날 연휴", off: true },
  { date: "2026-02-17", name: "설날", off: true },
  { date: "2026-02-18", name: "설날 연휴", off: true },
  { date: "2026-03-01", name: "삼일절", off: true },
  { date: "2026-03-02", name: "대체공휴일(삼일절)", off: true },
  { date: "2026-05-01", name: "노동절", off: true },
  { date: "2026-05-05", name: "어린이날", off: true },
  { date: "2026-05-24", name: "부처님오신날", off: true },
  { date: "2026-05-25", name: "대체공휴일(부처님오신날)", off: true },
  { date: "2026-06-06", name: "현충일", off: true },
  { date: "2026-07-17", name: "제헌절", off: false },
  { date: "2026-08-15", name: "광복절", off: true },
  { date: "2026-08-17", name: "대체공휴일(광복절)", off: true },
  { date: "2026-09-24", name: "추석 연휴", off: true },
  { date: "2026-09-25", name: "추석", off: true },
  { date: "2026-09-26", name: "추석 연휴", off: true },
  { date: "2026-10-01", name: "국군의 날", off: false },
  { date: "2026-10-03", name: "개천절", off: true },
  { date: "2026-10-05", name: "대체공휴일(개천절)", off: true },
  { date: "2026-10-09", name: "한글날", off: true },
  { date: "2026-12-25", name: "크리스마스", off: true },
];

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function keyOf(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function solarForYear(year: number): Holiday[] {
  const specs: { m: number; d: number; name: string; off: boolean; sub: "both" | "sun" | "none" }[] = [
    { m: 1, d: 1, name: "신정", off: true, sub: "both" },
    { m: 3, d: 1, name: "삼일절", off: true, sub: "both" },
    { m: 5, d: 5, name: "어린이날", off: true, sub: "both" },
    { m: 6, d: 6, name: "현충일", off: true, sub: "none" },
    { m: 7, d: 17, name: "제헌절", off: false, sub: "none" },
    { m: 8, d: 15, name: "광복절", off: true, sub: "both" },
    { m: 10, d: 1, name: "국군의 날", off: false, sub: "none" },
    { m: 10, d: 3, name: "개천절", off: true, sub: "both" },
    { m: 10, d: 9, name: "한글날", off: true, sub: "both" },
    { m: 12, d: 25, name: "크리스마스", off: true, sub: "sun" },
  ];
  if (year >= 2026) specs.push({ m: 5, d: 1, name: "노동절", off: true, sub: "both" });

  const list: Holiday[] = specs.map((spec) => ({
    date: `${year}-${pad(spec.m)}-${pad(spec.d)}`,
    name: spec.name,
    off: spec.off,
  }));
  const offDates = new Set(list.filter((item) => item.off).map((item) => item.date));

  for (const spec of specs) {
    if (!spec.off || spec.sub === "none") continue;
    const date = new Date(year, spec.m - 1, spec.d);
    const day = date.getDay();
    const needs = spec.sub === "both" ? day === 0 || day === 6 : day === 0;
    if (!needs) continue;
    const cursor = new Date(date);
    for (let i = 0; i < 10; i += 1) {
      cursor.setDate(cursor.getDate() + 1);
      const key = keyOf(cursor);
      const dow = cursor.getDay();
      if (dow === 0 || dow === 6 || offDates.has(key)) continue;
      list.push({ date: key, name: `대체공휴일(${spec.name})`, off: true });
      offDates.add(key);
      break;
    }
  }
  return list;
}

const cache = new Map<number, Holiday[]>();
const fileYears = new Map<number, Holiday[]>();

function sortHolidays(list: Holiday[]): Holiday[] {
  return [...list].sort((a, b) => a.date.localeCompare(b.date) || a.name.localeCompare(b.name, "ko"));
}

/** 보관함의 연도별 공휴일 파일이 그 해의 표를 대신한다. */
export function applyHolidayFiles(byYear: Map<number, Holiday[]>): void {
  fileYears.clear();
  for (const [year, list] of byYear) fileYears.set(year, sortHolidays(list));
  cache.clear();
}

export function hasLunarData(year: number): boolean {
  return holidaysInYear(year).some((item) => /설날|추석|부처님오신날/.test(item.name));
}

export function holidaysInYear(year: number): Holiday[] {
  const fromFile = fileYears.get(year);
  if (fromFile) return fromFile;
  const hit = cache.get(year);
  if (hit) return hit;
  const list = year === 2025 ? Y2025 : year === 2026 ? Y2026 : solarForYear(year);
  const sorted = sortHolidays(list);
  cache.set(year, sorted);
  return sorted;
}

export function holidaysOn(date: string): Holiday[] {
  const year = Number(date.slice(0, 4));
  if (!Number.isFinite(year)) return [];
  return holidaysInYear(year).filter((item) => item.date === date);
}
