import { notFound, redirect } from "next/navigation";
import { bookBankEnabled } from "@/lib/flags";

export const dynamic = "force-dynamic";

export default async function BookBankDetailAliasPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!bookBankEnabled()) {
    notFound();
  }
  const { id } = await params;
  redirect(`/library/${id}`);
}
