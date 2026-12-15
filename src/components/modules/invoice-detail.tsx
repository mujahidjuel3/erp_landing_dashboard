"use client";
import Link from "next/link";
import { ArrowLeft, Check, Printer } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/status-badge";
import { useData } from "@/components/providers/data-provider";
import { formatDate, money } from "@/lib/utils";

export function InvoiceDetail({ id }: { id: string }) {
  const { db, save } = useData();
  const invoice = db.invoices.find((i) => i.id === id);

  if (!invoice) {
    return (
      <Card className="p-10 text-center">
        <p className="mb-4">Invoice {id} was not found. It may have been deleted.</p>
        <Button asChild><Link href="/invoices">Back to invoices</Link></Button>
      </Card>
    );
  }
  const customer = db.customers.find((c) => c.name === invoice.customer);
  return (
    <div className="mx-auto w-full max-w-3xl space-y-4">
      <div className="no-print flex flex-wrap justify-between gap-2">
        <Button variant="ghost" asChild><Link href="/invoices"><ArrowLeft />Invoices</Link></Button>
        <div className="flex gap-2">
          {invoice.status !== "Paid" && (
            <Button variant="outline" onClick={() => { save("invoices", { ...invoice, status: "Paid" }); toast.success(`${id} marked as paid`); }}><Check />Mark as paid</Button>
          )}
          <Button onClick={() => window.print()}><Printer />Print</Button>
        </div>
      </div>
      <Card className="p-5 sm:p-10">
        <div className="flex flex-wrap justify-between gap-4 border-b pb-6">
          <div><h1 className="text-2xl font-bold">Hishab Trading Ltd</h1><p className="text-sm text-muted-foreground">Demo company, Dhaka</p></div>
          <div className="sm:text-right"><p className="font-display text-xl font-semibold">{invoice.id}</p><StatusBadge value={invoice.status} /></div>
        </div>
        <dl className="grid gap-4 py-6 text-sm sm:grid-cols-3">
          <div><dt className="text-muted-foreground">Billed to</dt><dd className="font-medium">{invoice.customer}</dd><dd>{customer?.city}</dd></div>
          <div><dt className="text-muted-foreground">Issued</dt><dd className="font-medium">{formatDate(invoice.date)}</dd></div>
          <div><dt className="text-muted-foreground">Due</dt><dd className="font-medium">{formatDate(invoice.due)}</dd></div>
        </dl>
        <table className="w-full text-sm">
          <thead className="border-y text-muted-foreground"><tr><th className="py-2 text-left font-medium">Description</th><th className="py-2 text-right font-medium">Amount</th></tr></thead>
          <tbody><tr className="border-b"><td className="py-3">Goods and services as per order</td><td className="py-3 text-right tabular-nums">{money(invoice.amount)}</td></tr></tbody>
          <tfoot><tr><td className="pt-4 text-right font-medium">Total</td><td className="pt-4 text-right font-display text-xl font-bold tabular-nums">{money(invoice.amount)}</td></tr></tfoot>
        </table>
      </Card>
    </div>
  );
}
