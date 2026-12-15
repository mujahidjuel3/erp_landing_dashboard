"use client";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { ResourceTable } from "@/components/shared/resource-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { SummaryStrip } from "@/components/shared/summary-strip";
import { useData } from "@/components/providers/data-provider";
import { compactMoney, formatDate, money } from "@/lib/utils";

export function Invoices() {
  const { db } = useData();
  const sum = (status?: string) => db.invoices.filter((i) => !status || i.status === status).reduce((s, i) => s + i.amount, 0);
  return (
    <>
      <PageHeader title="Invoices" description="Open an invoice number to view and print it." />
      <SummaryStrip items={[
        { label: "Billed", value: compactMoney(sum()), note: `${db.invoices.length} invoices` },
        { label: "Paid", value: compactMoney(sum("Paid")), tone: "success" },
        { label: "Unpaid", value: compactMoney(sum("Unpaid")) },
        { label: "Overdue", value: compactMoney(sum("Overdue")), tone: "danger" },
      ]} />
      <ResourceTable collection="invoices" noun="invoice" plural="invoices" prefix="INV" filterKey="status"
        columns={[
          { key: "id", header: "Invoice", render: (r) => <Link className="font-medium text-primary hover:underline" href={`/invoices/${r.id}`}>{r.id}</Link> },
          { key: "customer", header: "Customer" },
          { key: "date", header: "Issued", render: (r) => formatDate(r.date) },
          { key: "due", header: "Due", render: (r) => formatDate(r.due) },
          { key: "amount", header: "Amount", align: "right", render: (r) => money(r.amount) },
          { key: "status", header: "Status", render: (r) => <StatusBadge value={r.status} /> },
        ]}
        fields={[
          { name: "customer", label: "Customer", type: "select", options: db.customers.map((c) => c.name), full: true },
          { name: "date", label: "Issue date", type: "date" },
          { name: "due", label: "Due date", type: "date" },
          { name: "amount", label: "Amount (৳)", type: "number" },
          { name: "status", label: "Status", type: "select", options: ["Unpaid", "Paid", "Overdue"] },
        ]}
      />
    </>
  );
}
