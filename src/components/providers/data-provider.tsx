"use client";
import * as React from "react";
import { seed } from "@/lib/seed";
import type { Database, Row } from "@/lib/types";

interface Store {
  db: Database;
  save: <K extends keyof Database>(key: K, row: Database[K][number]) => void;
  remove: (key: keyof Database, id: string) => void;
}

const Ctx = React.createContext<Store | null>(null);

/**
 * In-memory store. Changes survive navigation but reset on reload.
 * To connect a backend, replace `save` and `remove` with API calls.
 */
export function DataProvider({ children }: { children: React.ReactNode }) {
  const [db, setDb] = React.useState<Database>(seed);

  const save = React.useCallback<Store["save"]>((key, row) => {
    setDb((prev) => {
      const list = prev[key] as Row[];
      const exists = list.some((r) => r.id === row.id);
      return { ...prev, [key]: exists ? list.map((r) => (r.id === row.id ? row : r)) : [row, ...list] };
    });
  }, []);

  const remove = React.useCallback<Store["remove"]>((key, id) => {
    setDb((prev) => ({ ...prev, [key]: (prev[key] as Row[]).filter((r) => r.id !== id) }));
  }, []);

  const value = React.useMemo(() => ({ db, save, remove }), [db, save, remove]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useData() {
  const ctx = React.useContext(Ctx);
  if (!ctx) throw new Error("useData must be used inside <DataProvider>");
  return ctx;
}

export function nextId(rows: Row[], prefix: string) {
  const max = rows.reduce((m, r) => Math.max(m, Number(r.id.split("-")[1]) || 0), 0);
  return `${prefix}-${String(max + 1).padStart(3, "0")}`;
}
