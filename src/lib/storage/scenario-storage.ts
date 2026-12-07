import { MAX_SCENARIO_STORAGE, MAX_SCENARIOS, savedScenario, scenarioCollection, scenarioName } from "./scenario-schema";
import type { SavedScenario, ScenarioData } from "./scenario-schema";

export const SCENARIO_KEY = "devengo:scenarios:v1";
const STORAGE_EVENT = "devengo:scenarios-changed";
export const STORAGE_BLOCKED = Symbol("scenario-storage-blocked");

export type ScenarioSnapshot = string | null | typeof STORAGE_BLOCKED;
type StoragePort = Pick<Storage, "getItem" | "setItem" | "removeItem">;

type LoadResult =
  | { status: "ok"; entries: SavedScenario[] }
  | { status: "blocked" | "corrupt" | "unknown-version" };

type StorageError = Exclude<LoadResult["status"], "ok"> | "quota" | "failed" | "limit" | "changed" | "missing" | "name" | "invalid";
type MutationResult = { status: "ok" } | { status: StorageError };

export type ScenarioAction =
  | { kind: "save"; name: string; data: ScenarioData }
  | { kind: "rename" | "duplicate"; id: string; name: string }
  | { kind: "delete"; id: string }
  | { kind: "clear"; expected: string };

export const scenarioErrors: Record<StorageError, string> = {
  blocked: "El navegador bloqueó el almacenamiento de simulaciones. Puedes seguir calculando.",
  corrupt: "Los datos guardados están dañados o superan el tamaño admitido. Se conservarán hasta que confirmes su eliminación.",
  "unknown-version": "Esta versión de Devengo no puede abrir los datos guardados. Se conservarán hasta que confirmes su eliminación.",
  quota: "El navegador se quedó sin espacio. Tus simulaciones guardadas se conservaron.",
  failed: "No se pudo completar la operación de almacenamiento. Comprueba el acceso e inténtalo de nuevo.",
  limit: `Ya alcanzaste el límite de ${MAX_SCENARIOS} simulaciones. Elimina una para guardar otra.`,
  changed: "Los datos guardados cambiaron mientras realizabas la operación. Vuelve a revisar la lista.",
  missing: "La simulación ya no está en la lista.",
  name: "Ingresa un nombre válido.",
  invalid: "No se pudieron validar las entradas de la simulación.",
};

export function decodeScenarios(raw: ScenarioSnapshot): LoadResult {
  if (raw === STORAGE_BLOCKED) return { status: "blocked" };
  if (raw === null) return { status: "ok", entries: [] };
  if (raw.length > MAX_SCENARIO_STORAGE) return { status: "corrupt" };
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return { status: "corrupt" };
  }
  if (data !== null && typeof data === "object" && "version" in data &&
      Number.isInteger(data.version) && data.version !== 1) {
    return { status: "unknown-version" };
  }
  const parsed = scenarioCollection.safeParse(data);
  return parsed.success ? { status: "ok", entries: parsed.data.scenarios } : { status: "corrupt" };
}

function storageFailure(error: unknown): MutationResult {
  const name = error !== null && typeof error === "object" && "name" in error ? error.name : "";
  if (name === "SecurityError") return { status: "blocked" };
  if (name === "QuotaExceededError" || name === "NS_ERROR_DOM_QUOTA_REACHED") return { status: "quota" };
  return { status: "failed" };
}

export function mutateScenarios(storage: StoragePort, action: ScenarioAction, createId: () => string): MutationResult {
  try {
    const raw = storage.getItem(SCENARIO_KEY);
    if (action.kind === "clear") {
      if (raw !== action.expected) return { status: "changed" };
      storage.removeItem(SCENARIO_KEY);
      return { status: "ok" };
    }
    const stored = decodeScenarios(raw);
    if (stored.status !== "ok") return stored;
    const { entries } = stored;
    const current = "id" in action ? entries.find((entry) => entry.id === action.id) : undefined;
    if ("id" in action && !current) return { status: "missing" };

    let next = entries;
    if (action.kind === "delete") {
      next = entries.filter(({ id }) => id !== action.id);
    } else {
      const name = scenarioName.safeParse(action.name);
      if (!name.success) return { status: "name" };
      if (action.kind === "rename") {
        next = entries.map((entry) => entry.id === action.id ? { ...entry, name: name.data } : entry);
      } else {
        if (entries.length >= MAX_SCENARIOS) return { status: "limit" };
        const record = savedScenario.safeParse({
          id: createId(), name: name.data, data: action.kind === "save" ? action.data : current?.data,
        });
        if (!record.success) return { status: "invalid" };
        next = [record.data, ...entries];
      }
    }

    const envelope = scenarioCollection.safeParse({ version: 1, scenarios: next });
    if (!envelope.success) return { status: "invalid" };
    const serialized = JSON.stringify(envelope.data);
    if (serialized.length > MAX_SCENARIO_STORAGE) return { status: "quota" };
    if (storage.getItem(SCENARIO_KEY) !== raw) return { status: "changed" };
    if (next.length) storage.setItem(SCENARIO_KEY, serialized);
    else storage.removeItem(SCENARIO_KEY);
    return { status: "ok" };
  } catch (error) {
    return storageFailure(error);
  }
}

export function scenarioSnapshot(): ScenarioSnapshot {
  try {
    return window.localStorage.getItem(SCENARIO_KEY);
  } catch {
    return STORAGE_BLOCKED;
  }
}

export function subscribeScenarios(onChange: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === null || event.key === SCENARIO_KEY) onChange();
  }
  window.addEventListener("storage", onStorage);
  window.addEventListener(STORAGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(STORAGE_EVENT, onChange);
  };
}

export async function changeScenarios(action: ScenarioAction): Promise<MutationResult> {
  try {
    const apply = () => mutateScenarios(window.localStorage, action, () => window.crypto.randomUUID());
    const result = navigator.locks ? await navigator.locks.request(SCENARIO_KEY, apply) : apply();
    if (result.status === "ok" || result.status === "changed" || result.status === "missing") {
      window.dispatchEvent(new Event(STORAGE_EVENT));
    }
    return result;
  } catch (error) {
    return storageFailure(error);
  }
}
