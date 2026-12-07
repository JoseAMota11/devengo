import { describe, expect, it, vi } from "vitest";
import { MAX_SCENARIO_STORAGE, MAX_SCENARIOS, scenarioData, scenarioTitle, type ScenarioData } from "@/lib/storage/scenario-schema";
import {
  changeScenarios, decodeScenarios, mutateScenarios, SCENARIO_KEY, scenarioSnapshot, STORAGE_BLOCKED, subscribeScenarios,
} from "@/lib/storage/scenario-storage";

const data = {
  kind: "raise",
  inputs: { date: "2026-01-31", grossMonthly: "50000.00", change: { kind: "percent", value: "10.00" },
    inflation: "5.00", monthlyExpenses: "48000.00" },
} satisfies ScenarioData;
const id = (index: number) => `b49b30e0-7fde-4901-8ace-${String(index).padStart(12, "0")}`;
const first = id(1);
const second = id(2);
const save = { kind: "save", name: "  Aumento al 10 %  ", data } as const;
const payroll = { date: "2026-02-01", frequency: "monthly", minimum: null };
const offer = {
  grossMonthly: "50000.00", netCashBenefitMonthly: "0.00", nonCashBenefitMonthly: "0.00",
  expensesMonthly: "0.00", possibleNetBonus: "0.00", workHoursWeekly: "40", commuteHoursWeekly: null,
};

describe("S04 · contrato y títulos de los escenarios", () => {
  it.each([
    { input: { kind: "payroll", inputs: { ...payroll, mode: "gross", grossMonthly: "50000.00" } }, title: "Bruto a neto" },
    { input: { kind: "payroll", inputs: { ...payroll, mode: "net", targetNetMonthly: "40000.00" } }, title: "Neto a bruto" },
    { input: { kind: "projection", inputs: { grossMonthly: "50000.00", minimum: "18000.00",
      horizon: { type: "rolling-12-months", startMonth: "2026-12" } } }, title: "Proyección anual" },
    { input: { kind: "offers", inputs: { date: "2026-02-01", horizon: "calendar-year", a: offer, b: offer,
      modalityA: "", modalityB: "hibrida" } }, title: "Comparador de ofertas" },
  ])("reconoce el contrato de $title", ({ input, title }) => {
    const parsed = scenarioData.parse(input);
    expect(parsed).toEqual(input);
    expect(scenarioTitle(parsed)).toBe(title);
  });

  it.each([
    { input: { kind: "payroll", inputs: { ...payroll, mode: "net", targetNetMonthly: "40000.00", additionalItems: [] } } },
    { input: { kind: "payroll", inputs: { ...payroll, mode: "gross", grossMonthly: "50000.00", minimum: "0.00" } } },
    { input: { kind: "projection", inputs: { grossMonthly: "50000.00", minimum: null,
      horizon: { type: "rolling-12-months", startMonth: "2026-13" } } } },
    { input: { kind: "offers", inputs: { date: "2026-02-01", horizon: "calendar-year", a: offer, b: offer,
      modalityA: "ocasional", modalityB: "" } } },
    { input: { ...data, result: { net: "45000.00" } } },
  ])("rechaza supuestos fuera del contrato o resultados persistidos", ({ input }) => {
    expect(scenarioData.safeParse(input).success).toBe(false);
  });
});

function memory() {
  const values = new Map([["devengo:theme", "dark"], ["otra-clave", "conservar"]]);
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => { values.set(key, value); },
    removeItem: (key: string) => { values.delete(key); },
  };
}

describe("S04 · almacenamiento versionado", () => {
  it("conserva entradas y fecha en una sola clave y permite copiar y renombrar", () => {
    const storage = memory();
    expect(decodeScenarios(storage.getItem(SCENARIO_KEY))).toEqual({ status: "ok", entries: [] });
    expect(mutateScenarios(storage, save, () => first)).toEqual({ status: "ok" });
    expect(mutateScenarios(storage, { kind: "duplicate", id: first, name: "Copia" }, () => second)).toEqual({ status: "ok" });
    expect(mutateScenarios(storage, { kind: "rename", id: second, name: "Copia de enero" }, () => second)).toEqual({ status: "ok" });
    expect(decodeScenarios(storage.getItem(SCENARIO_KEY))).toEqual({
      status: "ok", entries: [{ id: second, name: "Copia de enero", data }, { id: first, name: "Aumento al 10 %", data }],
    });
    expect(storage.getItem("devengo:theme")).toBe("dark");
  });

  it("borra solo la clave propia al eliminar el último registro o limpiar", () => {
    const storage = memory();
    mutateScenarios(storage, save, () => first);
    expect(mutateScenarios(storage, { kind: "delete", id: first }, () => first)).toEqual({ status: "ok" });
    expect(storage.getItem(SCENARIO_KEY)).toBeNull();
    const broken = "{json inválido";
    storage.setItem(SCENARIO_KEY, broken);
    expect(mutateScenarios(storage, { kind: "clear", expected: broken }, () => first)).toEqual({ status: "ok" });
    expect(storage.getItem(SCENARIO_KEY)).toBeNull();
    expect(storage.getItem("devengo:theme")).toBe("dark");
    expect(storage.getItem("otra-clave")).toBe("conservar");
  });

  it.each([
    { raw: "{malformado", status: "corrupt" },
    { raw: '{"version":2,"scenarios":[]}', status: "unknown-version" },
    { raw: '{"version":1,"scenarios":[{"result":45000}]}', status: "corrupt" },
    { raw: " ".repeat(MAX_SCENARIO_STORAGE + 1), status: "corrupt" },
  ])("conserva el contenido previo si la lectura devuelve $status", ({ raw, status }) => {
    const storage = memory();
    storage.setItem(SCENARIO_KEY, raw);
    expect(decodeScenarios(raw)).toEqual({ status });
    expect(mutateScenarios(storage, save, () => first)).toEqual({ status });
    expect(storage.getItem(SCENARIO_KEY)).toBe(raw);
  });

  it("rechaza entradas inválidas, nombres vacíos y acciones sobre IDs inexistentes", () => {
    const storage = memory();
    expect(mutateScenarios(storage, { ...save, data: { ...data, inputs: { ...data.inputs, date: "2026-02-30" } } }, () => first))
      .toEqual({ status: "invalid" });
    expect(mutateScenarios(storage, { ...save, name: " " }, () => first)).toEqual({ status: "name" });
    expect(mutateScenarios(storage, { kind: "delete", id: first }, () => first)).toEqual({ status: "missing" });
    expect(storage.getItem(SCENARIO_KEY)).toBeNull();
  });

  it("limita la cantidad y conserva el contenido cuando falla una escritura", () => {
    const storage = memory();
    for (let index = 1; index <= MAX_SCENARIOS; index++) {
      expect(mutateScenarios(storage, save, () => id(index))).toEqual({ status: "ok" });
    }
    const before = storage.getItem(SCENARIO_KEY);
    expect(mutateScenarios(storage, save, () => id(MAX_SCENARIOS + 1))).toEqual({ status: "limit" });
    const limited = { ...storage, setItem: () => { throw new DOMException("Espacio", "QuotaExceededError"); } };
    expect(mutateScenarios(limited, { kind: "rename", id: first, name: "Nuevo nombre" }, () => first)).toEqual({ status: "quota" });
    expect(storage.getItem(SCENARIO_KEY)).toBe(before);
  });

  it("detecta bloqueos y evita limpiar cambios hechos desde otra pestaña", () => {
    const storage = memory();
    const blocked = { ...storage, getItem: () => { throw new DOMException("Bloqueado", "SecurityError"); } };
    expect(mutateScenarios(blocked, save, () => first)).toEqual({ status: "blocked" });
    expect(decodeScenarios(STORAGE_BLOCKED)).toEqual({ status: "blocked" });
    mutateScenarios(storage, save, () => first);
    const expected = storage.getItem(SCENARIO_KEY)!;
    mutateScenarios(storage, { ...save, name: "Segunda copia" }, () => second);
    expect(mutateScenarios(storage, { kind: "clear", expected }, () => first)).toEqual({ status: "changed" });
    expect(decodeScenarios(storage.getItem(SCENARIO_KEY))).toMatchObject({ status: "ok", entries: [{ id: second }, { id: first }] });
  });

  it("preserva la colección si cambia justo antes de escribir o falla el borrado", () => {
    const storage = memory();
    mutateScenarios(storage, save, () => first);
    const before = storage.getItem(SCENARIO_KEY);
    let reads = 0;
    const racing = {
      ...storage,
      getItem: () => {
        if (++reads === 2) mutateScenarios(storage, { ...save, name: "Desde otra pestaña" }, () => second);
        return storage.getItem(SCENARIO_KEY);
      },
    };
    expect(mutateScenarios(racing, { kind: "rename", id: first, name: "Cambio tardío" }, () => first)).toEqual({ status: "changed" });
    const after = storage.getItem(SCENARIO_KEY);
    expect(after).not.toBe(before);
    expect(after).not.toContain("Cambio tardío");
    const failed = { ...storage, removeItem: () => { throw new Error("No se puede borrar"); } };
    expect(mutateScenarios(failed, { kind: "clear", expected: after! }, () => first)).toEqual({ status: "failed" });
    expect(storage.getItem(SCENARIO_KEY)).toBe(after);
  });

  it("rechaza un identificador duplicado y conserva la copia si el proveedor rechaza la escritura", () => {
    const storage = memory();
    expect(mutateScenarios(storage, save, () => first)).toEqual({ status: "ok" });
    const before = storage.getItem(SCENARIO_KEY);
    expect(mutateScenarios(storage, { ...save, name: "Otro nombre" }, () => first)).toEqual({ status: "invalid" });
    const limited = { ...storage, setItem: () => { throw new DOMException("Espacio", "NS_ERROR_DOM_QUOTA_REACHED"); } };
    expect(mutateScenarios(limited, { kind: "rename", id: first, name: "Otro nombre" }, () => first)).toEqual({ status: "quota" });
    expect(storage.getItem(SCENARIO_KEY)).toBe(before);
  });

  it("publica el bloqueo de lectura de localStorage sin sobrescribir el valor", () => {
    window.localStorage.setItem(SCENARIO_KEY, '{"version":1,"scenarios":[]}');
    const read = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("Acceso bloqueado", "SecurityError");
    });
    try {
      expect(scenarioSnapshot()).toBe(STORAGE_BLOCKED);
    } finally {
      read.mockRestore();
      expect(window.localStorage.getItem(SCENARIO_KEY)).toBe('{"version":1,"scenarios":[]}');
      window.localStorage.removeItem(SCENARIO_KEY);
    }
  });

  it("usa el bloqueo de la colección y distingue una operación desactualizada de un fallo de acceso", async () => {
    const request = vi.fn(async (_key: string, apply: () => unknown) => apply());
    vi.stubGlobal("navigator", { locks: { request } });
    const changed = vi.fn();
    const unsubscribe = subscribeScenarios(changed);
    try {
      expect(await changeScenarios(save)).toEqual({ status: "ok" });
      expect(request).toHaveBeenCalledWith(SCENARIO_KEY, expect.any(Function));
      const saved = window.localStorage.getItem(SCENARIO_KEY);
      expect(await changeScenarios({ kind: "clear", expected: "registro anterior" })).toEqual({ status: "changed" });
      expect(await changeScenarios({ kind: "delete", id: first })).toEqual({ status: "missing" });
      expect(changed).toHaveBeenCalledTimes(3);

      request.mockRejectedValueOnce(new DOMException("Acceso bloqueado", "SecurityError"));
      expect(await changeScenarios(save)).toEqual({ status: "blocked" });
      expect(changed).toHaveBeenCalledTimes(3);
      expect(window.localStorage.getItem(SCENARIO_KEY)).toBe(saved);
    } finally {
      vi.unstubAllGlobals();
      unsubscribe();
      window.localStorage.removeItem(SCENARIO_KEY);
    }
  });

  it("notifica cambios de la clave propia y libera la suscripción", async () => {
    const changed = vi.fn();
    const unsubscribe = subscribeScenarios(changed);
    try {
      expect(await changeScenarios(save)).toEqual({ status: "ok" });
      expect(changed).toHaveBeenCalledTimes(1);
      window.dispatchEvent(new StorageEvent("storage", { key: "otra-clave" }));
      expect(changed).toHaveBeenCalledTimes(1);
      window.dispatchEvent(new StorageEvent("storage", { key: SCENARIO_KEY }));
      expect(changed).toHaveBeenCalledTimes(2);
      const stored = decodeScenarios(scenarioSnapshot());
      expect(stored).toMatchObject({ status: "ok", entries: [{ data }] });
      if (stored.status === "ok") expect(scenarioTitle(stored.entries[0]!.data)).toBe("Aumento y poder adquisitivo");
    } finally {
      unsubscribe();
      window.localStorage.removeItem(SCENARIO_KEY);
    }
    window.dispatchEvent(new StorageEvent("storage", { key: SCENARIO_KEY }));
    expect(changed).toHaveBeenCalledTimes(2);
  });
});
