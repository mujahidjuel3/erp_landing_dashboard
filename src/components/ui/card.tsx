import * as React from "react";
import { cn } from "@/lib/utils";

type Div = React.ComponentProps<"div">;
export const Card = ({ className, ...p }: Div) => <div className={cn("min-w-0 rounded-xl border bg-card text-card-foreground", className)} {...p} />;
export const CardHeader = ({ className, ...p }: Div) => <div className={cn("flex flex-wrap items-start justify-between gap-3 p-4 sm:p-5", className)} {...p} />;
export const CardTitle = ({ className, ...p }: React.ComponentProps<"h2">) => <h2 className={cn("text-base font-semibold", className)} {...p} />;
export const CardDescription = ({ className, ...p }: Div) => <p className={cn("text-sm text-muted-foreground", className)} {...p} />;
export const CardContent = ({ className, ...p }: Div) => <div className={cn("p-4 pt-0 sm:p-5 sm:pt-0", className)} {...p} />;
