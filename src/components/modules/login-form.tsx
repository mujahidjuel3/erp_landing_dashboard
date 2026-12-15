"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

/** UI only. Wire `submit` to your auth provider before going live. */
export function LoginForm() {
  const router = useRouter();
  const [show, setShow] = React.useState(false);
  const [pending, start] = React.useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    start(() => router.push("/"));
  }

  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      <section className="flex flex-col justify-between gap-8 bg-sidebar p-6 text-white sm:p-10">
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-lg bg-sidebar-active font-display text-lg font-extrabold text-sidebar-active-foreground">H</span>
          <span className="font-display text-lg font-bold">Hishab ERP</span>
        </div>
        <h2 className="max-w-md text-3xl font-bold leading-tight sm:text-5xl">Every order, every taka, in one ledger.</h2>
        <p className="hidden max-w-sm text-sidebar-foreground lg:block">Sales, purchase, stock, people and accounts for growing businesses.</p>
      </section>
      <section className="flex items-center justify-center p-6">
        <form onSubmit={submit} className="w-full max-w-sm space-y-4">
          <div>
            <h1 className="text-2xl font-bold">Sign in</h1>
            <p className="text-sm text-muted-foreground">Demo: any email and password will work.</p>
          </div>
          <div className="space-y-1.5"><Label htmlFor="email">Email</Label><Input id="email" type="email" autoComplete="email" required /></div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input id="password" type={show ? "text" : "password"} autoComplete="current-password" required className="pr-10" />
              <Button type="button" variant="ghost" size="icon" className="absolute right-0 top-0" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow(!show)}>
                {show ? <EyeOff /> : <Eye />}
              </Button>
            </div>
          </div>
          <Button type="submit" size="lg" className="w-full" disabled={pending}>{pending ? "Signing in" : "Sign in"}</Button>
        </form>
      </section>
    </main>
  );
}
