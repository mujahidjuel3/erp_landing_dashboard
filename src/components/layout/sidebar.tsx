"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function Brand() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-lg bg-sidebar-active font-display text-lg font-extrabold text-sidebar-active-foreground">H</span>
      <span className="font-display text-lg font-bold text-white">Hishab ERP</span>
    </Link>
  );
}

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <div className="flex min-h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="px-5 py-4"><Brand /></div>
      <nav aria-label="Main" className="flex-1 space-y-5 px-3 pb-6 pt-2">
        {navigation.map((section) => (
          <div key={section.group}>
            <p className="px-3 pb-1.5 text-xs text-sidebar-foreground/55">{section.group}</p>
            <ul className="space-y-0.5">
              {section.items.map(({ href, label, icon: Icon }) => {
                const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                        active ? "bg-sidebar-active text-sidebar-active-foreground" : "hover:bg-white/8 hover:text-white",
                      )}
                    >
                      <Icon className="size-4" />{label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  );
}
