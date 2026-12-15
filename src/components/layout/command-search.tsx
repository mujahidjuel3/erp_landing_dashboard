"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useData } from "@/components/providers/data-provider";
import { navigation } from "@/lib/nav";

export function CommandSearch() {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const router = useRouter();
  const { db } = useData();

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const all = [
    ...navigation.flatMap((g) => g.items.map((i) => ({ label: i.label, hint: "Page", href: i.href }))),
    ...db.products.map((p) => ({ label: p.name, hint: "Product", href: `/inventory?q=${encodeURIComponent(p.name)}` })),
    ...db.customers.map((c) => ({ label: c.name, hint: "Customer", href: `/crm?q=${encodeURIComponent(c.name)}` })),
    ...db.invoices.map((i) => ({ label: `${i.id} ${i.customer}`, hint: "Invoice", href: `/invoices/${i.id}` })),
  ];
  const results = all.filter((r) => r.label.toLowerCase().includes(query.toLowerCase())).slice(0, 8);
  const go = (href: string) => { setOpen(false); setQuery(""); router.push(href); };

  return (
    <>
      <button onClick={() => setOpen(true)} aria-label="Search"
        className="flex h-9 items-center gap-2 rounded-md border border-input bg-card px-2.5 text-sm text-muted-foreground sm:w-80">
        <Search className="size-4" />
        <span className="hidden truncate sm:inline">Search products, customers</span>
        <kbd className="ml-auto hidden whitespace-nowrap rounded border px-1.5 text-xs sm:inline">Ctrl K</kbd>
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent title="Search">
          <form onSubmit={(e) => { e.preventDefault(); if (results[0]) go(results[0].href); }}>
            <Input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Type a name or number" aria-label="Search term" />
          </form>
          <ul className="mt-3 space-y-0.5">
            {results.map((r) => (
              <li key={r.hint + r.label}>
                <button onClick={() => go(r.href)} className="flex w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-sm hover:bg-accent">
                  <span className="truncate">{r.label}</span><span className="text-xs text-muted-foreground">{r.hint}</span>
                </button>
              </li>
            ))}
            {!results.length && <li className="px-3 py-6 text-center text-sm text-muted-foreground">Nothing matches “{query}”. Try a shorter word.</li>}
          </ul>
        </DialogContent>
      </Dialog>
    </>
  );
}
