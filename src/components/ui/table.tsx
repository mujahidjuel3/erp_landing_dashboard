import * as React from "react";
import { cn } from "@/lib/utils";

export const Table = ({ className, ...p }: React.ComponentProps<"table">) => (
  <div className="w-full overflow-x-auto"><table className={cn("w-full text-sm", className)} {...p} /></div>
);
export const TableHeader = (p: React.ComponentProps<"thead">) => <thead className="bg-muted/70" {...p} />;
export const TableBody = (p: React.ComponentProps<"tbody">) => <tbody className="divide-y" {...p} />;
export const TableRow = ({ className, ...p }: React.ComponentProps<"tr">) => <tr className={cn("hover:bg-muted/40", className)} {...p} />;
export const TableHead = ({ className, ...p }: React.ComponentProps<"th">) => <th className={cn("h-10 whitespace-nowrap px-4 text-left font-medium text-muted-foreground", className)} {...p} />;
export const TableCell = ({ className, ...p }: React.ComponentProps<"td">) => <td className={cn("px-4 py-3 align-middle", className)} {...p} />;
