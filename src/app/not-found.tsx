import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center p-6 text-center">
      <div>
        <h1 className="text-3xl font-bold">Page not found</h1>
        <p className="mb-5 mt-2 text-muted-foreground">The address may be wrong, or the page has moved.</p>
        <Button asChild><Link href="/">Go to dashboard</Link></Button>
      </div>
    </main>
  );
}
