"use client";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PageHeader } from "@/components/shared/page-header";
import { useData } from "@/components/providers/data-provider";
import { monthly } from "@/lib/seed";
import { downloadCsv, money } from "@/lib/utils";
import { RevenueChart } from "./charts";

export function Reports() {
  const { db } = useData();
  const reports = [
    { name: "Sales orders", rows: db.orders }, { name: "Invoices", rows: db.invoices }, { name: "Stock", rows: db.products },
    { name: "Payroll", rows: db.employees }, { name: "Transactions", rows: db.transactions },
  ];
  return (
    <>
      <PageHeader title="Reports" description="Six month profit summary and data downloads." />
      <Card>
        <CardHeader><CardTitle>Revenue and expense</CardTitle></CardHeader>
        <CardContent><RevenueChart data={monthly} /></CardContent>
      </Card>
      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="overflow-hidden xl:col-span-2">
          <CardHeader><CardTitle>Profit by month</CardTitle></CardHeader>
          <Table>
            <TableHeader><tr><TableHead>Month</TableHead><TableHead className="text-right">Revenue</TableHead><TableHead className="text-right">Expense</TableHead><TableHead className="text-right">Profit</TableHead></tr></TableHeader>
            <TableBody>
              {monthly.map((m) => (
                <TableRow key={m.month}>
                  <TableCell>{m.month} 2026</TableCell>
                  <TableCell className="text-right tabular-nums">{money(m.revenue)}</TableCell>
                  <TableCell className="text-right tabular-nums">{money(m.expense)}</TableCell>
                  <TableCell className="text-right font-semibold tabular-nums">{money(m.revenue - m.expense)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
        <Card>
          <CardHeader><CardTitle>Download</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {reports.map((r) => (
              <Button key={r.name} variant="outline" className="w-full justify-between"
                onClick={() => downloadCsv(`${r.name.toLowerCase().replace(/ /g, "-")}.csv`, r.rows as unknown as Record<string, unknown>[])}>
                {r.name} CSV<Download />
              </Button>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
