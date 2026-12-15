import type { Metadata } from "next";
import { Crm } from "@/components/modules/crm";

export const metadata: Metadata = { title: "CRM" };

export default function Page() {
  return <Crm />;
}
