"use client";
import * as React from "react";
import { useSearchParams } from "next/navigation";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { nextId, useData } from "@/components/providers/data-provider";
import type { Database, Row } from "@/lib/types";
import { DataTable, type Column } from "./data-table";
import { RecordDialog, type Field, type Values } from "./record-dialog";

interface Props<K extends keyof Database> {
  collection: K;
  noun: string;
  plural: string;
  prefix: string;
  columns: Column<Database[K][number]>[];
  fields: Field[];
  filterKey?: keyof Database[K][number] & string;
}

/** Table with add, edit and delete for one collection. */
export function ResourceTable<K extends keyof Database>({ collection, noun, plural, prefix, columns, fields, filterKey }: Props<K>) {
  type T = Database[K][number];
  const { db, save, remove } = useData();
  const initialQuery = useSearchParams().get("q") ?? "";
  const rows = db[collection] as T[];
  const [editing, setEditing] = React.useState<T | null>(null);
  const [formOpen, setFormOpen] = React.useState(false);
  const [deleting, setDeleting] = React.useState<T | null>(null);

  function submit(values: Values) {
    const id = editing?.id ?? nextId(rows as Row[], prefix);
    save(collection, { ...editing, ...values, id } as unknown as T);
    toast.success(`${id} saved`);
  }

  return (
    <div className="min-w-0 space-y-3">
      <div className="flex justify-end">
        <Button onClick={() => { setEditing(null); setFormOpen(true); }}><Plus />Add {noun}</Button>
      </div>
      <DataTable key={initialQuery} rows={rows} columns={columns} name={plural} filterKey={filterKey} initialQuery={initialQuery}
        onEdit={(row) => { setEditing(row); setFormOpen(true); }} onDelete={setDeleting} />
      <RecordDialog open={formOpen} onOpenChange={setFormOpen} fields={fields} initial={editing ?? undefined} onSubmit={submit}
        title={editing ? `Edit ${editing.id}` : `Add ${noun}`} />
      <Dialog open={!!deleting} onOpenChange={(o) => !o && setDeleting(null)}>
        <DialogContent title={`Delete ${deleting?.id}?`} description={`This ${noun} will be removed from the list.`}>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setDeleting(null)}>Keep it</Button>
            <Button variant="destructive" onClick={() => {
              if (deleting) { remove(collection, deleting.id); toast.success(`${deleting.id} deleted`); }
              setDeleting(null);
            }}>Delete</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
