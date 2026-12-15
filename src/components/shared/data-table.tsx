"use client";
import * as React from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Download, MoreHorizontal, Pencil, Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, NativeSelect } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn, downloadCsv } from "@/lib/utils";
import type { Row } from "@/lib/types";

export interface Column<T> {
  key: keyof T & string;
  header: string;
  render?: (row: T) => React.ReactNode;
  align?: "right";
}

interface Props<T extends Row> {
  rows: T[];
  columns: Column<T>[];
  name: string;
  filterKey?: keyof T & string;
  initialQuery?: string;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  pageSize?: number;
}

export function DataTable<T extends Row>({ rows, columns, name, filterKey, initialQuery = "", onEdit, onDelete, pageSize = 8 }: Props<T>) {
  const [query, setQuery] = React.useState(initialQuery);
  const [filter, setFilter] = React.useState("");
  const [sort, setSort] = React.useState<{ key: keyof T; dir: 1 | -1 } | null>(null);
  const [page, setPage] = React.useState(0);

  const options = filterKey ? [...new Set(rows.map((r) => String(r[filterKey])))] : [];

  const filtered = rows
    .filter((r) => !filter || !filterKey || String(r[filterKey]) === filter)
    .filter((r) => Object.values(r).join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  if (sort) {
    filtered.sort((a, b) => {
      const x = a[sort.key], y = b[sort.key];
      return (typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y))) * sort.dir;
    });
  }
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, pages - 1);
  const visible = filtered.slice(current * pageSize, (current + 1) * pageSize);
  const hasActions = Boolean(onEdit || onDelete);
  const cell = (row: T, c: Column<T>) => (c.render ? c.render(row) : String(row[c.key]));

  const actions = (row: T) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={`Actions for ${row.id}`}><MoreHorizontal /></Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {onEdit && <DropdownMenuItem onSelect={() => onEdit(row)}><Pencil />Edit</DropdownMenuItem>}
        {onDelete && <DropdownMenuItem className="text-destructive" onSelect={() => onDelete(row)}><Trash2 />Delete</DropdownMenuItem>}
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col gap-2 border-b p-3 sm:flex-row">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input value={query} onChange={(e) => { setQuery(e.target.value); setPage(0); }} placeholder={`Search ${name}`} aria-label={`Search ${name}`} className="pl-9" />
        </div>
        {filterKey && (
          <NativeSelect value={filter} onChange={(e) => { setFilter(e.target.value); setPage(0); }} aria-label={`Filter by ${filterKey}`} className="sm:w-44">
            <option value="">All {filterKey === "status" ? "statuses" : filterKey === "category" ? "categories" : `${filterKey}s`}</option>
            {options.map((o) => <option key={o}>{o}</option>)}
          </NativeSelect>
        )}
        <Button variant="outline" className="sm:ml-auto" disabled={!filtered.length}
          onClick={() => downloadCsv(`${name.replace(/\s+/g, "-")}.csv`, filtered as unknown as Record<string, unknown>[])}>
          <Download />Export CSV
        </Button>
      </div>

      {/* Desktop and tablet */}
      <div className="hidden md:block">
        <Table>
          <TableHeader>
            <tr>
              {columns.map((c) => {
                const active = sort?.key === c.key;
                const Icon = !active ? ArrowUpDown : sort.dir === 1 ? ArrowUp : ArrowDown;
                return (
                  <TableHead key={c.key} className={cn(c.align === "right" && "text-right")} aria-sort={active ? (sort.dir === 1 ? "ascending" : "descending") : "none"}>
                    <button className="inline-flex items-center gap-1 hover:text-foreground" onClick={() => setSort({ key: c.key, dir: active && sort.dir === 1 ? -1 : 1 })}>
                      {c.header}<Icon className={cn("size-3", !active && "opacity-40")} />
                    </button>
                  </TableHead>
                );
              })}
              {hasActions && <TableHead className="w-12"><span className="sr-only">Actions</span></TableHead>}
            </tr>
          </TableHeader>
          <TableBody>
            {visible.map((row) => (
              <TableRow key={row.id}>
                {columns.map((c) => <TableCell key={c.key} className={cn(c.align === "right" && "text-right tabular-nums")}>{cell(row, c)}</TableCell>)}
                {hasActions && <TableCell className="py-1">{actions(row)}</TableCell>}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Phones: one card per record */}
      <ul className="divide-y md:hidden">
        {visible.map((row) => (
          <li key={row.id} className="p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 font-medium">{cell(row, columns[0])}</div>
              {hasActions && <div className="-mr-2 -mt-2">{actions(row)}</div>}
            </div>
            <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {columns.slice(1).map((c) => (
                <div key={c.key} className="min-w-0">
                  <dt className="text-xs text-muted-foreground">{c.header}</dt>
                  <dd className="break-words">{cell(row, c)}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>

      {!visible.length && <p className="p-10 text-center text-sm text-muted-foreground">No {name} found. Clear the search or add a new one.</p>}

      <div className="flex items-center justify-between gap-2 border-t px-4 py-2 text-sm text-muted-foreground">
        <span>{filtered.length ? `${current * pageSize + 1}–${current * pageSize + visible.length} of ${filtered.length}` : "0 results"}</span>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Previous page" disabled={current === 0} onClick={() => setPage(current - 1)}><ChevronLeft /></Button>
          <span>Page {current + 1} of {pages}</span>
          <Button variant="ghost" size="icon" aria-label="Next page" disabled={current >= pages - 1} onClick={() => setPage(current + 1)}><ChevronRight /></Button>
        </div>
      </div>
    </Card>
  );
}
