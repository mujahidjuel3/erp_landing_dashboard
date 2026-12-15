"use client";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { ResourceTable } from "@/components/shared/resource-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { useData } from "@/components/providers/data-provider";
import type { Lead } from "@/lib/types";
import { compactMoney, money } from "@/lib/utils";

const stages: Lead["stage"][] = ["New", "Contacted", "Proposal", "Won"];

function LeadBoard() {
  const { db, save } = useData();
  const move = (lead: Lead, step: number) => {
    const stage = stages[stages.indexOf(lead.stage) + step];
    save("leads", { ...lead, stage });
    toast.success(`${lead.company} moved to ${stage}`);
  };
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {stages.map((stage, i) => {
        const leads = db.leads.filter((l) => l.stage === stage);
        return (
          <section key={stage} className="rounded-xl bg-secondary p-3">
            <div className="mb-3 flex justify-between text-sm">
              <h2 className="font-semibold">{stage} ({leads.length})</h2>
              <span className="tabular-nums text-muted-foreground">{compactMoney(leads.reduce((s, l) => s + l.value, 0))}</span>
            </div>
            <ul className="space-y-2">
              {leads.map((l) => (
                <li key={l.id}>
                  <Card className="p-3">
                    <p className="font-medium">{l.company}</p>
                    <p className="text-sm text-muted-foreground">{l.contact}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-sm font-semibold tabular-nums">{money(l.value)}</span>
                      <span>
                        <Button variant="ghost" size="icon" disabled={i === 0} aria-label={`Move ${l.company} back`} onClick={() => move(l, -1)}><ChevronLeft /></Button>
                        <Button variant="ghost" size="icon" disabled={i === stages.length - 1} aria-label={`Move ${l.company} forward`} onClick={() => move(l, 1)}><ChevronRight /></Button>
                      </span>
                    </div>
                  </Card>
                </li>
              ))}
              {!leads.length && <li className="py-6 text-center text-sm text-muted-foreground">No leads here yet.</li>}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

export function Crm() {
  const searched = useSearchParams().get("q");
  return (
    <>
      <PageHeader title="CRM" description="Your customers and the deals you are working on." />
      <Tabs key={searched ?? ""} defaultValue={searched ? "customers" : "leads"}>
        <TabsList><TabsTrigger value="leads">Lead pipeline</TabsTrigger><TabsTrigger value="customers">Customers</TabsTrigger></TabsList>
        <TabsContent value="leads"><LeadBoard /></TabsContent>
        <TabsContent value="customers">
          <ResourceTable collection="customers" noun="customer" plural="customers" prefix="CUS" filterKey="status"
            columns={[
              { key: "name", header: "Customer" },
              { key: "contact", header: "Contact person" },
              { key: "phone", header: "Phone" },
              { key: "city", header: "City" },
              { key: "balance", header: "Balance due", align: "right", render: (r) => money(r.balance) },
              { key: "status", header: "Status", render: (r) => <StatusBadge value={r.status} /> },
            ]}
            fields={[
              { name: "name", label: "Business name", full: true },
              { name: "contact", label: "Contact person" },
              { name: "phone", label: "Phone", type: "tel" },
              { name: "city", label: "City" },
              { name: "balance", label: "Balance due (৳)", type: "number" },
              { name: "status", label: "Status", type: "select", options: ["Active", "Inactive"] },
            ]}
          />
        </TabsContent>
      </Tabs>
    </>
  );
}
