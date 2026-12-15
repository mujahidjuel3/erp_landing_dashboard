"use client";
import * as React from "react";
import { Dialog as D } from "radix-ui";
import { cn } from "@/lib/utils";

export const Sheet = D.Root;
export const SheetTrigger = D.Trigger;

export function SheetContent({ title, className, children, ...props }:
  React.ComponentProps<typeof D.Content> & { title: string }) {
  return (
    <D.Portal>
      <D.Overlay className="fixed inset-0 z-50 bg-black/50 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
      <D.Content
        aria-describedby={undefined}
        className={cn("fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] overflow-y-auto data-[state=open]:animate-in data-[state=open]:slide-in-from-left", className)}
        {...props}
      >
        <D.Title className="sr-only">{title}</D.Title>
        {children}
      </D.Content>
    </D.Portal>
  );
}
