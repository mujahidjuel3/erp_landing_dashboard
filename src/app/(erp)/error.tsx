"use client";
import { Button } from "@/components/ui/button";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="py-20 text-center">
      <h1 className="text-xl font-bold">This page could not load</h1>
      <p className="mb-4 mt-1 text-sm text-muted-foreground">Try again. If it keeps happening, contact your administrator.</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
