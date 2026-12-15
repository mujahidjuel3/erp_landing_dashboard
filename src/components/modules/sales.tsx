"use client";
import { PageHeader } from "@/components/shared/page-header";
import { ResourceTable } from "@/components/shared/resource-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { useData } from "@/components/providers/data-provider";
import { formatDate, money } from "@/lib/utils";
import { OrderPipeline } from "./pipeline";

export function Sales() {
  const { db } = useData();
  return (
    <>
      <PageHeader title="Sales orders" description="Move each order from quotation to payment by changing its status." />
      <OrderPipeline orders={db.orders} />
      <ResourceTable collection="orders" noun="order" plural="orders" prefix="SO" filterKey="status"
        columns={[
          { key: "id", header: "Order" },
          { key: "customer", header: "Customer" },
          { key: "date", header: "Date", render: (r) => formatDate(r.date) },
          { key: "items", header: "Items", align: "right" },
          { key: "total", header: "Total", align: "right", render: (r) => money(r.total) },
          { key: "status", header: "Status", render: (r) => <StatusBadge value={r.status} /> },
        ]}
        fields={[
          { name: "customer", label: "Customer", type: "select", options: db.customers.map((c) => c.name), full: true },
          { name: "date", label: "Order date", type: "date" },
          { name: "status", label: "Status", type: "select", options: ["Quotation", "Confirmed", "Delivered", "Invoiced", "Paid"] },
          { name: "items", label: "Number of items", type: "number" },
          { name: "total", label: "Total (৳)", type: "number" },
        ]}
      />
    </>
  );
}
