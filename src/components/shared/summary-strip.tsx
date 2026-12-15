import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface Summary { label: string; value: string; note?: string; tone?: "danger" | "success" }

/** A single joined panel of key figures. */
export function SummaryStrip({ items }: { items: Summary[] }) {
  return (
    <Card className="grid grid-cols-2 gap-px overflow-hidden bg-border lg:grid-cols-4">
      {items.map((i) => (
        <div key={i.label} className="bg-card p-4 sm:p-5">
          <p className="text-sm text-muted-foreground">{i.label}</p>
          <p className={cn("mt-1 font-display text-2xl font-bold tabular-nums", i.tone === "danger" && "text-destructive", i.tone === "success" && "text-success")}>{i.value}</p>
          {i.note && <p className="mt-0.5 text-xs text-muted-foreground">{i.note}</p>}
        </div>
      ))}
    </Card>
  );
}
