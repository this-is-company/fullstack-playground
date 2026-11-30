import { applyHolidayFiles } from "./holidays";
import { isStore, normalizeStore } from "./storage";
import type { Diary, Holiday, PlanEvent, Store, WeatherDay } from "./types";

export const PLANNER_FILE = "planner.json";
export const DIARY_DIR = "일기";
export const HOLIDAY_DIR = "공휴일";
export const WEATHER_DIR = "날씨";

const HOLIDAY_FILE = /^(\d{4})\.json$/;

const DIARY_FILE = /^(\d{4}-\d{2}-\d{2})\.md$/;

type DirectoryEntries = FileSystemDirectoryHandle & {
  entries(): AsyncIterable<[string, FileSystemHandle]>;
  removeEntry(name: string): Promise<void>;
};

export interface SyncFile extends Store {
  revision: number;
  savedAt: string;
}

const DB_NAME = "planner-vault";
const STORE_NAME = "handles";
const HANDLE_KEY = "vault";

type DirectoryPicker = (options?: { mode?: "readwrite"; id?: string }) => Promise<FileSystemDirectoryHandle>;

type PermissionedHandle = FileSystemDirectoryHandle & {
  queryPermission(descriptor: { mode: "readwrite" }): Promise<PermissionState>;
  requestPermission(descriptor: { mode: "readwrite" }): Promise<PermissionState>;
};

function directoryPicker(): DirectoryPicker | undefined {
  return (window as Window & { showDirectoryPicker?: DirectoryPicker }).showDirectoryPicker;
}

function permissioned(handle: FileSystemDirectoryHandle): PermissionedHandle {
  return handle as PermissionedHandle;
}

export function canConnectVault(): boolean {
  return typeof directoryPicker() === "function";
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(STORE_NAME)) request.result.createObjectStore(STORE_NAME);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function loadVaultHandle(): Promise<FileSystemDirectoryHandle | null> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const request = tx.objectStore(STORE_NAME).get(HANDLE_KEY);
    request.onsuccess = () => resolve((request.result as FileSystemDirectoryHandle | undefined) ?? null);
    request.onerror = () => reject(request.error);
  });
}

export async function saveVaultHandle(handle: FileSystemDirectoryHandle): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).put(handle, HANDLE_KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function pickVaultFolder(): Promise<FileSystemDirectoryHandle> {
  const pick = directoryPicker();
  if (!pick) throw new Error("폴더 선택을 지원하지 않는 브라우저입니다.");
  return pick({ mode: "readwrite", id: "planner-vault" });
}

export async function vaultPermission(handle: FileSystemDirectoryHandle): Promise<PermissionState> {
  return permissioned(handle).queryPermission({ mode: "readwrite" });
}

export async function requestVaultPermission(handle: FileSystemDirectoryHandle): Promise<PermissionState> {
  return permissioned(handle).requestPermission({ mode: "readwrite" });
}

function asSyncFile(value: unknown): SyncFile | null {
  if (!isStore(value)) return null;
  const file = value as Partial<SyncFile>;
  const store = normalizeStore({
    events: file.events ?? [],
    vacations: file.vacations ?? [],
    sleep: file.sleep ?? {},
    diary: file.diary ?? {},
  });
  return {
    ...store,
    revision: typeof file.revision === "number" ? file.revision : 0,
    savedAt: typeof file.savedAt === "string" ? file.savedAt : "",
  };
}

export async function readVaultFile(dir: FileSystemDirectoryHandle): Promise<SyncFile | null> {
  try {
    const handle = await dir.getFileHandle(PLANNER_FILE);
    const file = await handle.getFile();
    const text = await file.text();
    if (!text.trim()) return null;
    return asSyncFile(JSON.parse(text) as unknown);
  } catch {
    return null;
  }
}

export async function writeVaultFile(dir: FileSystemDirectoryHandle, file: SyncFile): Promise<void> {
  const handle = await dir.getFileHandle(PLANNER_FILE, { create: true });
  const writable = await handle.createWritable();
  await writable.write(JSON.stringify(file, null, 2));
  await writable.close();
}

export function toStore(file: SyncFile): Store {
  return normalizeStore(file);
}

/** 이 브라우저에 넣어 둔 일정을 남기고, 파일에만 있는 일정을 더한다. */
export function mergeStores(local: Store, file: Store | null): Store {
  if (!file) return local;
  const events = [...local.events];
  const eventIds = new Set(events.map((event) => event.id));
  for (const event of file.events) {
    if (!eventIds.has(event.id)) events.push(event);
  }
  const vacations = [...local.vacations];
  const vacationIds = new Set(vacations.map((item) => item.id));
  for (const vacation of file.vacations) {
    if (!vacationIds.has(vacation.id)) vacations.push(vacation);
  }
  return {
    events,
    vacations,
    sleep: { ...file.sleep, ...local.sleep },
    diary: { ...(file.diary ?? {}), ...(local.diary ?? {}) },
  };
}

export function normalizeDiaryNote(raw: string): string {
  return raw.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\n$/, "");
}

/** 노트에 있는 날짜는 노트가 이긴다. baseline과 다른 로컬 수정은 유지한다. */
export function applyDiaryNotes(local: Diary, notes: Diary, baseline: Diary | null): { diary: Diary; changed: boolean } {
  const diary = { ...local };
  let changed = false;
  for (const [date, raw] of Object.entries(notes)) {
    if (!DIARY_FILE.test(`${date}.md`)) continue;
    const text = normalizeDiaryNote(raw);
    const current = diary[date] ?? "";
    if (current === text) continue;
    if (baseline && (local[date] ?? "") !== (baseline[date] ?? "")) continue;
    if (text) diary[date] = text;
    else delete diary[date];
    changed = true;
  }
  if (baseline) {
    for (const date of Object.keys(baseline)) {
      if (date in notes) continue;
      if ((local[date] ?? "") !== (baseline[date] ?? "")) continue;
      if (!diary[date]) continue;
      delete diary[date];
      changed = true;
    }
  }
  return { diary, changed };
}

export const PROJECT_DIR = "프로젝트";
export const SCHEDULE_DIR = "일정";

function asScheduleEvent(raw: unknown, projectId: string): PlanEvent | null {
  if (!raw || typeof raw !== "object") return null;
  const event = raw as PlanEvent;
  if (typeof event.id !== "string" || typeof event.date !== "string" || typeof event.title !== "string") return null;
  return { ...event, projectId: event.projectId || projectId };
}

/** 시작일이 가장 늦은 프로젝트의 일정만 가져온다. */
export async function readLatestProjectSchedule(dir: FileSystemDirectoryHandle): Promise<PlanEvent[]> {
  try {
    const projects = (await dir.getDirectoryHandle(PROJECT_DIR)) as DirectoryEntries;
    const folder = (await projects.getDirectoryHandle(SCHEDULE_DIR)) as DirectoryEntries;
    let best: { start: string; end: string; events: PlanEvent[] } | null = null;
    for await (const [name, handle] of folder.entries()) {
      if (!name.endsWith(".json") || handle.kind !== "file") continue;
      const text = await (await (handle as FileSystemFileHandle).getFile()).text();
      if (!text.trim()) continue;
      const parsed = JSON.parse(text) as { projectId?: string; start?: string; end?: string; events?: unknown[] };
      if (!Array.isArray(parsed.events)) continue;
      const projectId = typeof parsed.projectId === "string" && parsed.projectId ? parsed.projectId : name.slice(0, -5);
      const events = parsed.events.flatMap((item) => {
        const event = asScheduleEvent(item, projectId);
        return event ? [event] : [];
      });
      const start = typeof parsed.start === "string" ? parsed.start : "";
      const end = typeof parsed.end === "string" ? parsed.end : "";
      if (!best || start > best.start || (start === best.start && end > best.end)) best = { start, end, events };
    }
    return best?.events ?? [];
  } catch {
    return [];
  }
}

/** 같은 날 같은 제목이 이미 있으면 프로젝트 일정은 겹쳐 그리지 않는다. */
export function omitProjectSchedule(personal: PlanEvent[], schedule: PlanEvent[]): PlanEvent[] {
  const ids = new Set(schedule.map((event) => event.id));
  const titles = new Set(schedule.map((event) => `${event.date}\0${event.title}`));
  return personal.filter((event) => !ids.has(event.id) && !titles.has(`${event.date}\0${event.title}`));
}

export function overlayProjectSchedule(personal: PlanEvent[], schedule: PlanEvent[]): PlanEvent[] {
  const ids = new Set(personal.map((event) => event.id));
  const titles = new Set(personal.map((event) => `${event.date}\0${event.title}`));
  const extra = schedule.filter((event) => !ids.has(event.id) && !titles.has(`${event.date}\0${event.title}`));
  return extra.length === 0 ? personal : [...personal, ...extra];
}

function asHoliday(raw: unknown): Holiday | null {
  if (!raw || typeof raw !== "object") return null;
  const item = raw as Holiday;
  if (typeof item.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(item.date)) return null;
  if (typeof item.name !== "string" || !item.name.trim()) return null;
  if (typeof item.off !== "boolean") return null;
  return { date: item.date, name: item.name.trim(), off: item.off };
}

/** 공휴일/2026.json 처럼 연도 파일이 있으면 그 해를 그 파일로 본다. */
export async function loadVaultHolidays(dir: FileSystemDirectoryHandle): Promise<void> {
  const byYear = new Map<number, Holiday[]>();
  try {
    const folder = (await dir.getDirectoryHandle(HOLIDAY_DIR)) as DirectoryEntries;
    for await (const [name, handle] of folder.entries()) {
      const matched = HOLIDAY_FILE.exec(name);
      if (!matched || handle.kind !== "file") continue;
      const year = Number(matched[1]);
      const text = await (await (handle as FileSystemFileHandle).getFile()).text();
      if (!text.trim()) continue;
      const parsed = JSON.parse(text) as { holidays?: unknown[] };
      if (!Array.isArray(parsed.holidays)) continue;
      const holidays = parsed.holidays.flatMap((item) => {
        const holiday = asHoliday(item);
        return holiday && holiday.date.startsWith(`${year}-`) ? [holiday] : [];
      });
      byYear.set(year, holidays);
    }
  } catch {
    // 공휴일 폴더가 없으면 코드에 있는 표를 쓴다.
  }
  applyHolidayFiles(byYear);
}

function asNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function clockOf(value: unknown): string {
  return typeof value === "string" && /^\d{2}:\d{2}$/.test(value) ? value : "";
}

export function parseWeather(raw: unknown): WeatherDay[] {
  if (!raw || typeof raw !== "object") return [];
  const days = (raw as { days?: unknown }).days;
  if (!Array.isArray(days)) return [];
  return days.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const day = item as Partial<WeatherDay>;
    if (typeof day.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(day.date)) return [];
    const min = asNumber(day.min);
    const max = asNumber(day.max);
    const rainMm = asNumber(day.rainMm);
    const snowCm = asNumber(day.snowCm);
    const wind = asNumber(day.wind);
    const uv = asNumber(day.uv);
    const humidity = asNumber(day.humidity);
    if (min == null || max == null || rainMm == null || snowCm == null || wind == null || uv == null || humidity == null) return [];
    if (typeof day.sky !== "string" || !day.sky.trim()) return [];
    return [
      {
        date: day.date,
        sky: day.sky.trim(),
        rainMm,
        rainFrom: clockOf(day.rainFrom),
        snowCm,
        snowFrom: clockOf(day.snowFrom),
        wind,
        min,
        max,
        uv,
        humidity,
        dust: typeof day.dust === "string" ? day.dust.trim() : "",
        pm10: asNumber(day.pm10),
        pm25: asNumber(day.pm25),
      },
    ];
  });
}

function mergeWeather(days: WeatherDay[]): WeatherDay[] {
  const byDate = new Map<string, WeatherDay>();
  for (const day of days) byDate.set(day.date, day);
  return [...byDate.values()].sort((left, right) => left.date.localeCompare(right.date));
}

/** 날씨 폴더의 json을 모두 합친다. 같은 날짜는 파일 이름 순으로 나중 것이 남는다. */
export async function readVaultWeather(dir: FileSystemDirectoryHandle): Promise<WeatherDay[]> {
  try {
    const folder = (await dir.getDirectoryHandle(WEATHER_DIR)) as DirectoryEntries;
    const files: { name: string; handle: FileSystemFileHandle }[] = [];
    for await (const [name, handle] of folder.entries()) {
      if (handle.kind !== "file" || !name.endsWith(".json")) continue;
      files.push({ name, handle: handle as FileSystemFileHandle });
    }
    files.sort((left, right) => left.name.localeCompare(right.name));
    const days: WeatherDay[] = [];
    for (const file of files) {
      const text = await (await file.handle.getFile()).text();
      if (!text.trim()) continue;
      days.push(...parseWeather(JSON.parse(text)));
    }
    return mergeWeather(days);
  } catch {
    return [];
  }
}

/** 보관함이 없을 때 쓰는 시험 파일. 올해와 앞뒤 해의 날씨/YYYY.json 을 읽는다. */
export async function readPublicWeather(): Promise<WeatherDay[]> {
  const year = new Date().getFullYear();
  const lists = await Promise.all(
    [year - 1, year, year + 1].map(async (item) => {
      try {
        const response = await fetch(`/날씨/${item}.json`);
        if (!response.ok) return [];
        return parseWeather(await response.json());
      } catch {
        return [];
      }
    }),
  );
  return mergeWeather(lists.flat());
}

export async function readDiaryNotes(dir: FileSystemDirectoryHandle): Promise<Diary> {
  try {
    const folder = (await dir.getDirectoryHandle(DIARY_DIR)) as DirectoryEntries;
    const notes: Diary = {};
    for await (const [name, handle] of folder.entries()) {
      const matched = DIARY_FILE.exec(name);
      if (!matched || handle.kind !== "file") continue;
      const file = await (handle as FileSystemFileHandle).getFile();
      notes[matched[1]] = await file.text();
    }
    return notes;
  } catch {
    return {};
  }
}

export async function writeDiaryNotes(dir: FileSystemDirectoryHandle, diary: Diary, removeDates: string[]): Promise<void> {
  const folder = (await dir.getDirectoryHandle(DIARY_DIR, { create: true })) as DirectoryEntries;
  for (const [date, text] of Object.entries(diary)) {
    if (!text || !DIARY_FILE.test(`${date}.md`)) continue;
    const handle = await folder.getFileHandle(`${date}.md`, { create: true });
    const existing = normalizeDiaryNote(await (await handle.getFile()).text());
    if (existing === normalizeDiaryNote(text)) continue;
    const writable = await handle.createWritable();
    await writable.write(text.endsWith("\n") ? text : `${text}\n`);
    await writable.close();
  }
  for (const date of removeDates) {
    if (diary[date] || !DIARY_FILE.test(`${date}.md`)) continue;
    try {
      await folder.removeEntry(`${date}.md`);
    } catch {
      // 이미 없는 노트는 그대로 둔다.
    }
  }
}
