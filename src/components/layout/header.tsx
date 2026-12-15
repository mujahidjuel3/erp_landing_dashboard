"use client";
import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Bell, LogOut, Menu, Moon, Settings, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar } from "@/components/ui/avatar";
import { useData } from "@/components/providers/data-provider";
import { CommandSearch } from "./command-search";
import { SidebarNav } from "./sidebar";

export function Header() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const router = useRouter();
  const { db } = useData();
  const low = db.products.filter((p) => p.stock <= p.reorderLevel).length;
  const overdue = db.invoices.filter((i) => i.status === "Overdue").length;

  return (
    <header className="no-print sticky top-0 z-30 flex h-16 items-center gap-2 border-b bg-background/90 px-4 backdrop-blur sm:px-6">
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu"><Menu /></Button>
        </SheetTrigger>
        <SheetContent title="Menu" className="bg-sidebar"><SidebarNav onNavigate={() => setMenuOpen(false)} /></SheetContent>
      </Sheet>
      <CommandSearch />
      <div className="ml-auto flex items-center gap-1">
        <Button variant="ghost" size="icon" aria-label="Toggle dark mode" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
          <Sun className="hidden dark:block" /><Moon className="dark:hidden" />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
              <Bell />
              {low + overdue > 0 && <span className="absolute right-2 top-2 size-2 rounded-full bg-destructive" />}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-64">
            <DropdownMenuLabel>Needs attention</DropdownMenuLabel>
            <DropdownMenuItem asChild><Link href="/inventory">{low} products low on stock</Link></DropdownMenuItem>
            <DropdownMenuItem asChild><Link href="/invoices">{overdue} invoices overdue</Link></DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="ml-1 rounded-full" aria-label="Account menu"><Avatar name="Ayesha Rahman" className="size-9" /></button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Ayesha Rahman<span className="block text-xs font-normal text-muted-foreground">Administrator</span></DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild><Link href="/settings"><Settings />Settings</Link></DropdownMenuItem>
            <DropdownMenuItem onSelect={() => router.push("/login")}><LogOut />Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
