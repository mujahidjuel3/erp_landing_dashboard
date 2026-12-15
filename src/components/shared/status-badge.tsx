import { Badge, type BadgeVariant } from "@/components/ui/badge";

const tones: Record<string, BadgeVariant> = {
  Paid: "success", Received: "success", Active: "success", Present: "success", Won: "success", Income: "success", "In stock": "success",
  Unpaid: "warning", Ordered: "warning", "On leave": "warning", Confirmed: "warning", "Low stock": "warning",
  Overdue: "danger", Cancelled: "danger", Absent: "danger", Expense: "danger", "Out of stock": "danger",
  Delivered: "info", Invoiced: "info", Proposal: "info", Contacted: "info",
};

export function StatusBadge({ value }: { value: string }) {
  return (
    <Badge variant={tones[value] ?? "neutral"}>
      <span className="size-1.5 rounded-full bg-current" />{value}
    </Badge>
  );
}
