import { notFound, redirect } from "next/navigation";
import { bookBankEnabled } from "@/lib/flags";

export const dynamic = "force-dynamic";

export default function BookBankAliasPage() {
  if (!bookBankEnabled()) {
    notFound();
  }
  redirect("/library");
}
