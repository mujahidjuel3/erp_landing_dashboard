import { BarChart3, Boxes, LayoutDashboard, Receipt, Settings, ShoppingCart, Truck, UserRoundCog, Users, Wallet } from "lucide-react";

export const navigation = [
  { group: "Overview", items: [{ href: "/", label: "Dashboard", icon: LayoutDashboard }] },
  { group: "Operations", items: [
    { href: "/sales", label: "Sales orders", icon: ShoppingCart },
    { href: "/invoices", label: "Invoices", icon: Receipt },
    { href: "/purchase", label: "Purchase", icon: Truck },
    { href: "/inventory", label: "Inventory", icon: Boxes },
  ] },
  { group: "People", items: [
    { href: "/crm", label: "CRM", icon: Users },
    { href: "/hr", label: "HR and payroll", icon: UserRoundCog },
  ] },
  { group: "Finance", items: [
    { href: "/accounts", label: "Accounts", icon: Wallet },
    { href: "/reports", label: "Reports", icon: BarChart3 },
    { href: "/settings", label: "Settings", icon: Settings },
  ] },
];
