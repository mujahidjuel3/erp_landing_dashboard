import type { Metadata } from "next";
import { Sales } from "@/components/modules/sales";

export const metadata: Metadata = { title: "Sales orders" };

export default function Page() {
  return <Sales />;
}
