"use client";
import { PageHeader } from "@/components/shared/page-header";
import { ResourceTable } from "@/components/shared/resource-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { SummaryStrip } from "@/components/shared/summary-strip";
import { useData } from "@/components/providers/data-provider";
import { compactMoney, formatDate, money } from "@/lib/utils";

export function Accounts() {
  const { db } = useData();
  const total = (type: string) => db.transactions.filter((t) => t.type === type).reduce((s, t) => s + t.amount, 0);
  const net = total("Income") - total("Expense");
  return (
    <>
      <PageHeader title="Accounts" description="Money in and out through bank, cash and mobile banking." />
      <SummaryStrip items={[
        { label: "Money in", value: compactMoney(total("Income")), tone: "success" },
        { label: "Money out", value: compactMoney(total("Expense")), tone: "danger" },
        { label: "Net movement", value: compactMoney(net), tone: net < 0 ? "danger" : "success" },
        { label: "Entries", value: String(db.transactions.length) },
      ]} />
      <ResourceTable collection="transactions" noun="entry" plural="transactions" prefix="TXN" filterKey="type"
        columns={[
          { key: "description", header: "Description", render: (r) => <div><p className="font-medium">{r.description}</p><p className="text-xs text-muted-foreground">{r.id}</p></div> },
          { key: "date", header: "Date", render: (r) => formatDate(r.date) },
          { key: "account", header: "Account" },
          { key: "type", header: "Type", render: (r) => <StatusBadge value={r.type} /> },
          { key: "amount", header: "Amount", align: "right", render: (r) => <span className={r.type === "Income" ? "text-success" : "text-destructive"}>{r.type === "Income" ? "+" : "−"}{money(r.amount)}</span> },
        ]}
        fields={[
          { name: "description", label: "Description", full: true },
          { name: "date", label: "Date", type: "date" },
          { name: "account", label: "Account", type: "select", options: ["Bank", "Cash", "Mobile banking"] },
          { name: "type", label: "Type", type: "select", options: ["Income", "Expense"] },
          { name: "amount", label: "Amount (৳)", type: "number" },
        ]}
      />
    </>
  );
}
