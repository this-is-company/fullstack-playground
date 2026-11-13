import { isStore } from "./storage";
import type { Store } from "./types";

export const PLANNER_FILE = "planner.json";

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
  return {
    events: file.events ?? [],
    vacations: file.vacations ?? [],
    sleep: file.sleep ?? {},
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
  return { events: file.events, vacations: file.vacations, sleep: file.sleep };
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
  return { events, vacations, sleep: { ...file.sleep, ...local.sleep } };
}
