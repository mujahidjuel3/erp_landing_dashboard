import type { Metadata } from "next";
import { Purchase } from "@/components/modules/purchase";

export const metadata: Metadata = { title: "Purchase" };

export default function Page() {
  return <Purchase />;
}
