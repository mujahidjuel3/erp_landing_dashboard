import Link from "next/link";
import type { OrderStatus, SalesOrder } from "@/lib/types";
import { compactMoney } from "@/lib/utils";

const stages: { status: OrderStatus; label: string }[] = [
  { status: "Quotation", label: "Quoted" },
  { status: "Confirmed", label: "To deliver" },
  { status: "Delivered", label: "To invoice" },
  { status: "Invoiced", label: "To collect" },
  { status: "Paid", label: "Collected" },
];

/** Shows where money sits between quotation and collection. */
export function OrderPipeline({ orders }: { orders: SalesOrder[] }) {
  const data = stages.map((s) => {
    const list = orders.filter((o) => o.status === s.status);
    return { ...s, count: list.length, total: list.reduce((sum, o) => sum + o.total, 0) };
  });
  const grand = data.reduce((s, d) => s + d.total, 0) || 1;

  return (
    <section aria-label="Order to cash" className="rounded-xl bg-sidebar p-4 text-white sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold">Where your money is</h2>
        <p className="text-sm text-sidebar-foreground">{compactMoney(grand)} across {orders.length} orders</p>
      </div>
      <div className="mt-4 flex h-2.5 gap-1" aria-hidden>
        {data.map((d, i) => (
          <span key={d.status} className="rounded-full bg-sidebar-active" style={{ width: `${(d.total / grand) * 100}%`, opacity: 0.3 + i * 0.175 }} />
        ))}
      </div>
      <ol className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {data.map((d) => (
          <li key={d.status} className="last:col-span-2 sm:last:col-span-1">
            <Link href="/sales" className="block rounded-lg bg-white/7 p-3 transition-colors hover:bg-white/14">
              <p className="text-sm text-sidebar-foreground">{d.label}</p>
              <p className="mt-1 font-display text-xl font-bold tabular-nums sm:text-2xl">{compactMoney(d.total)}</p>
              <p className="text-xs text-sidebar-foreground">{d.count} {d.count === 1 ? "order" : "orders"}</p>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
