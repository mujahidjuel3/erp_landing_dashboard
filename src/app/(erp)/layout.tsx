import { Suspense } from "react";
import { DataProvider } from "@/components/providers/data-provider";
import { Header } from "@/components/layout/header";
import { SidebarNav } from "@/components/layout/sidebar";

export default function ErpLayout({ children }: { children: React.ReactNode }) {
  return (
    <DataProvider>
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2">Skip to content</a>
      <div className="flex min-h-dvh">
        <aside className="no-print sticky top-0 hidden h-dvh w-64 shrink-0 overflow-y-auto bg-sidebar lg:block"><SidebarNav /></aside>
        <div className="min-w-0 flex-1">
          <Header />
          <main id="content" className="mx-auto flex w-full max-w-[1400px] flex-col gap-4 p-4 sm:gap-5 sm:p-6">
            <Suspense fallback={<div className="h-64 animate-pulse rounded-xl bg-muted" />}>{children}</Suspense>
          </main>
        </div>
      </div>
    </DataProvider>
  );
}
