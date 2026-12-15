"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input, Label, NativeSelect } from "@/components/ui/input";

export interface Field {
  name: string;
  label: string;
  type?: "text" | "number" | "date" | "select" | "tel";
  options?: string[];
  full?: boolean;
}

export type Values = Record<string, string | number>;

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  fields: Field[];
  initial?: object;
  onSubmit: (values: Values) => void;
}

export function RecordDialog({ open, onOpenChange, title, fields, initial, onSubmit }: Props) {
  function handle(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const values: Values = {};
    for (const f of fields) {
      const raw = String(data.get(f.name) ?? "").trim();
      values[f.name] = f.type === "number" ? Number(raw) : raw;
    }
    onSubmit(values);
    onOpenChange(false);
  }

  const defaults = (initial ?? {}) as Values;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title={title}>
        <form onSubmit={handle} className="grid gap-3 sm:grid-cols-2">
          {fields.map((f) => (
            <div key={f.name} className={f.full ? "space-y-1.5 sm:col-span-2" : "space-y-1.5"}>
              <Label htmlFor={f.name}>{f.label}</Label>
              {f.type === "select" ? (
                <NativeSelect id={f.name} name={f.name} required defaultValue={defaults[f.name] ?? f.options?.[0]}>
                  {f.options?.map((o) => <option key={o}>{o}</option>)}
                </NativeSelect>
              ) : (
                <Input id={f.name} name={f.name} type={f.type ?? "text"} required min={f.type === "number" ? 0 : undefined}
                  pattern={!f.type || f.type === "text" ? ".*\\S.*" : undefined} defaultValue={defaults[f.name] ?? ""} />
              )}
            </div>
          ))}
          <div className="flex justify-end gap-2 pt-2 sm:col-span-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit">Save</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
