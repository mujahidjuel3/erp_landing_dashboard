"use client";
import { PageHeader } from "@/components/shared/page-header";
import { ResourceTable } from "@/components/shared/resource-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useData } from "@/components/providers/data-provider";
import { formatDate, money } from "@/lib/utils";

export function Purchase() {
  const { db } = useData();
  return (
    <>
      <PageHeader title="Purchase" description="Orders to suppliers and what you owe them." />
      <Tabs defaultValue="orders">
        <TabsList><TabsTrigger value="orders">Purchase orders</TabsTrigger><TabsTrigger value="suppliers">Suppliers</TabsTrigger></TabsList>
        <TabsContent value="orders">
          <ResourceTable collection="purchases" noun="purchase order" plural="purchase orders" prefix="PO" filterKey="status"
            columns={[
              { key: "id", header: "Order" },
              { key: "supplier", header: "Supplier" },
              { key: "date", header: "Ordered on", render: (r) => formatDate(r.date) },
              { key: "expected", header: "Expected", render: (r) => formatDate(r.expected) },
              { key: "total", header: "Total", align: "right", render: (r) => money(r.total) },
              { key: "status", header: "Status", render: (r) => <StatusBadge value={r.status} /> },
            ]}
            fields={[
              { name: "supplier", label: "Supplier", type: "select", options: db.suppliers.map((s) => s.name), full: true },
              { name: "date", label: "Order date", type: "date" },
              { name: "expected", label: "Expected date", type: "date" },
              { name: "total", label: "Total (৳)", type: "number" },
              { name: "status", label: "Status", type: "select", options: ["Draft", "Ordered", "Received", "Cancelled"] },
            ]}
          />
        </TabsContent>
        <TabsContent value="suppliers">
          <ResourceTable collection="suppliers" noun="supplier" plural="suppliers" prefix="SUP" filterKey="status"
            columns={[
              { key: "name", header: "Supplier" },
              { key: "contact", header: "Contact person" },
              { key: "phone", header: "Phone" },
              { key: "city", header: "City" },
              { key: "payable", header: "Payable", align: "right", render: (r) => money(r.payable) },
              { key: "status", header: "Status", render: (r) => <StatusBadge value={r.status} /> },
            ]}
            fields={[
              { name: "name", label: "Company name", full: true },
              { name: "contact", label: "Contact person" },
              { name: "phone", label: "Phone", type: "tel" },
              { name: "city", label: "City" },
              { name: "payable", label: "Payable (৳)", type: "number" },
              { name: "status", label: "Status", type: "select", options: ["Active", "Inactive"] },
            ]}
          />
        </TabsContent>
      </Tabs>
    </>
  );
}
