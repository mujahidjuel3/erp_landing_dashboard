"use client";
import { PageHeader } from "@/components/shared/page-header";
import { ResourceTable } from "@/components/shared/resource-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { SummaryStrip } from "@/components/shared/summary-strip";
import { Avatar } from "@/components/ui/avatar";
import { useData } from "@/components/providers/data-provider";
import { compactMoney, formatDate, money } from "@/lib/utils";

export function Hr() {
  const { db } = useData();
  const e = db.employees;
  const count = (s: string) => String(e.filter((x) => x.status === s).length);
  return (
    <>
      <PageHeader title="HR and payroll" description="Employee records, today's attendance and monthly salary." />
      <SummaryStrip items={[
        { label: "Present today", value: count("Present"), note: `of ${e.length} employees`, tone: "success" },
        { label: "On leave", value: count("On leave") },
        { label: "Absent", value: count("Absent"), tone: "danger" },
        { label: "Monthly payroll", value: compactMoney(e.reduce((s, x) => s + x.salary, 0)), note: "Gross salary" },
      ]} />
      <ResourceTable collection="employees" noun="employee" plural="employees" prefix="EMP" filterKey="department"
        columns={[
          { key: "name", header: "Employee", render: (r) => <div className="flex items-center gap-3"><Avatar name={r.name} /><div><p className="font-medium">{r.name}</p><p className="text-xs text-muted-foreground">{r.designation}</p></div></div> },
          { key: "department", header: "Department" },
          { key: "joined", header: "Joined", render: (r) => formatDate(r.joined) },
          { key: "salary", header: "Salary", align: "right", render: (r) => money(r.salary) },
          { key: "status", header: "Today", render: (r) => <StatusBadge value={r.status} /> },
        ]}
        fields={[
          { name: "name", label: "Full name", full: true },
          { name: "department", label: "Department", type: "select", options: ["Management", "Sales", "Accounts", "Warehouse", "HR", "Purchase", "IT"] },
          { name: "designation", label: "Designation" },
          { name: "joined", label: "Joining date", type: "date" },
          { name: "salary", label: "Monthly salary (৳)", type: "number" },
          { name: "status", label: "Attendance", type: "select", options: ["Present", "On leave", "Absent"] },
        ]}
      />
    </>
  );
}
