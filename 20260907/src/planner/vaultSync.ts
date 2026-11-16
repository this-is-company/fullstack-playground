import { isStore, normalizeStore } from "./storage";
import type { Diary, Store } from "./types";

export const PLANNER_FILE = "planner.json";
export const DIARY_DIR = "일기";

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
