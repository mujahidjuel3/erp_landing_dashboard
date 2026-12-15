"use client";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { compactMoney, money } from "@/lib/utils";

const tooltipStyle = { background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--popover-foreground)", fontSize: 13 };

export function RevenueChart({ data }: { data: { month: string; revenue: number; expense: number }[] }) {
  return (
    <>
      <div className="mb-2 flex gap-4 text-sm">
        <span className="flex items-center gap-2"><i className="size-2.5 rounded-sm bg-chart-1" />Revenue</span>
        <span className="flex items-center gap-2"><i className="size-2.5 rounded-sm bg-chart-2" />Expense</span>
      </div>
      <div className="h-64 w-full sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ left: 0, right: 8, top: 8 }}>
            <CartesianGrid stroke="var(--border)" vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
            <YAxis width={62} tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} tickFormatter={compactMoney} />
            <Tooltip contentStyle={tooltipStyle} formatter={(v) => money(Number(v))} />
            <Area isAnimationActive={false} name="Revenue" dataKey="revenue" type="monotone" stroke="var(--chart-1)" strokeWidth={2.5} fill="var(--chart-1)" fillOpacity={0.12} />
            <Area isAnimationActive={false} name="Expense" dataKey="expense" type="monotone" stroke="var(--chart-2)" strokeWidth={2.5} fill="var(--chart-2)" fillOpacity={0.08} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}

export function CategoryBars({ data }: { data: { name: string; value: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <ul className="space-y-4">
      {data.map((d) => (
        <li key={d.name} className="space-y-1.5 text-sm">
          <div className="flex justify-between gap-2"><span>{d.name}</span><span className="tabular-nums text-muted-foreground">{compactMoney(d.value)}</span></div>
          <div className="h-2 rounded-full bg-muted"><div className="h-full rounded-full bg-chart-1" style={{ width: `${(d.value / max) * 100}%` }} /></div>
        </li>
      ))}
    </ul>
  );
}
