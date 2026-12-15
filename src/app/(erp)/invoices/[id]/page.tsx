import type { Metadata } from "next";
import { InvoiceDetail } from "@/components/modules/invoice-detail";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await params).id };
}

export default async function Page({ params }: Props) {
  return <InvoiceDetail id={(await params).id} />;
}
