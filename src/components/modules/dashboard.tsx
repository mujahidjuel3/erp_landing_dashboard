"use client";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { SummaryStrip } from "@/components/shared/summary-strip";
import { StatusBadge } from "@/components/shared/status-badge";
import { useData } from "@/components/providers/data-provider";
import { monthly } from "@/lib/seed";
import { compactMoney, formatDate, money } from "@/lib/utils";
import { CategoryBars, RevenueChart } from "./charts";
import { OrderPipeline } from "./pipeline";

export function Dashboard() {
  const { db } = useData();
  const current = monthly[monthly.length - 1];
  const receivable = db.invoices.filter((i) => i.status !== "Paid").reduce((s, i) => s + i.amount, 0);
  const overdue = db.invoices.filter((i) => i.status === "Overdue").reduce((s, i) => s + i.amount, 0);
  const low = db.products.filter((p) => p.stock <= p.reorderLevel);
  const categories = Object.entries(
    db.products.reduce<Record<string, number>>((acc, p) => ({ ...acc, [p.category]: (acc[p.category] ?? 0) + p.stock * p.cost }), {}),
  ).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);

  return (
    <>
      <PageHeader title="Dashboard" description="December 2026, month to date.">
        <Button asChild><Link href="/sales"><Plus />New sales order</Link></Button>
      </PageHeader>

      <OrderPipeline orders={db.orders} />

      <SummaryStrip items={[
        { label: "Revenue", value: compactMoney(current.revenue), note: "1–14 December" },
        { label: "Expense", value: compactMoney(current.expense), note: "1–14 December" },
        { label: "Receivable", value: compactMoney(receivable), note: "Unpaid and overdue" },
        { label: "Overdue", value: compactMoney(overdue), note: "Follow up today", tone: "danger" },
      ]} />

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <div><CardTitle>Revenue and expense</CardTitle><CardDescription>Last six months. December is partial.</CardDescription></div>
          </CardHeader>
          <CardContent><RevenueChart data={monthly} /></CardContent>
        </Card>
        <Card>
          <CardHeader><div><CardTitle>Stock value by category</CardTitle><CardDescription>At cost price</CardDescription></div></CardHeader>
          <CardContent><CategoryBars data={categories} /></CardContent>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader><CardTitle>Recent orders</CardTitle><Button variant="link" size="sm" asChild><Link href="/sales">View all</Link></Button></CardHeader>
          <ul className="divide-y border-t">
            {db.orders.slice(0, 6).map((o) => (
              <li key={o.id} className="flex items-center justify-between gap-3 px-4 py-3 text-sm sm:px-5">
                <div className="min-w-0"><p className="truncate font-medium">{o.customer}</p><p className="text-xs text-muted-foreground">{o.id}, {formatDate(o.date)}</p></div>
                <div className="flex flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-4">
                  <span className="font-medium tabular-nums">{money(o.total)}</span><StatusBadge value={o.status} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <CardHeader><CardTitle>Reorder soon</CardTitle><Button variant="link" size="sm" asChild><Link href="/inventory">Inventory</Link></Button></CardHeader>
          <ul className="divide-y border-t">
            {low.map((p) => (
              <li key={p.id} className="space-y-2 px-4 py-3 text-sm sm:px-5">
                <div className="flex justify-between gap-2"><span className="font-medium">{p.name}</span><span className="whitespace-nowrap tabular-nums text-muted-foreground">{p.stock} left</span></div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-destructive" style={{ width: `${Math.min(100, (p.stock / p.reorderLevel) * 100)}%` }} />
                </div>
              </li>
            ))}
            {!low.length && <li className="p-6 text-center text-sm text-muted-foreground">All products are above reorder level.</li>}
          </ul>
        </Card>
      </div>
    </>
  );
}
