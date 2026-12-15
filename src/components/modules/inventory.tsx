"use client";
import { PageHeader } from "@/components/shared/page-header";
import { ResourceTable } from "@/components/shared/resource-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { SummaryStrip } from "@/components/shared/summary-strip";
import { useData } from "@/components/providers/data-provider";
import { compactMoney, money } from "@/lib/utils";

export function Inventory() {
  const { db } = useData();
  const p = db.products;
  return (
    <>
      <PageHeader title="Inventory" description="Products, stock levels and prices across warehouses." />
      <SummaryStrip items={[
        { label: "Products", value: String(p.length) },
        { label: "Stock value", value: compactMoney(p.reduce((s, x) => s + x.stock * x.cost, 0)), note: "At cost" },
        { label: "Low stock", value: String(p.filter((x) => x.stock > 0 && x.stock <= x.reorderLevel).length) },
        { label: "Out of stock", value: String(p.filter((x) => x.stock === 0).length), tone: "danger" },
      ]} />
      <ResourceTable collection="products" noun="product" plural="products" prefix="PRD" filterKey="category"
        columns={[
          { key: "name", header: "Product", render: (r) => <div><p className="font-medium">{r.name}</p><p className="text-xs text-muted-foreground">{r.id}</p></div> },
          { key: "category", header: "Category" },
          { key: "warehouse", header: "Warehouse" },
          { key: "stock", header: "Stock", align: "right" },
          { key: "cost", header: "Cost", align: "right", render: (r) => money(r.cost) },
          { key: "price", header: "Price", align: "right", render: (r) => money(r.price) },
          { key: "reorderLevel", header: "Level", render: (r) => <StatusBadge value={r.stock === 0 ? "Out of stock" : r.stock <= r.reorderLevel ? "Low stock" : "In stock"} /> },
        ]}
        fields={[
          { name: "name", label: "Product name", full: true },
          { name: "category", label: "Category", type: "select", options: ["Electronics", "Accessories", "Furniture", "Networking", "Power", "Stationery"] },
          { name: "warehouse", label: "Warehouse", type: "select", options: ["Dhaka central", "Chattogram depot", "Gazipur store"] },
          { name: "stock", label: "Stock quantity", type: "number" },
          { name: "reorderLevel", label: "Reorder level", type: "number" },
          { name: "cost", label: "Cost price (৳)", type: "number" },
          { name: "price", label: "Selling price (৳)", type: "number" },
        ]}
      />
    </>
  );
}
