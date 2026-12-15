import type { Metadata } from "next";
import { Invoices } from "@/components/modules/invoices";

export const metadata: Metadata = { title: "Invoices" };

export default function Page() {
  return <Invoices />;
}
