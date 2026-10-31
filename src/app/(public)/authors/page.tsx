import { notFound, redirect } from "next/navigation";
import { directoryEnabled } from "@/lib/flags";

export const dynamic = "force-dynamic";

export default function AuthorsAliasPage() {
  if (!directoryEnabled()) {
    notFound();
  }
  redirect("/directory");
}
