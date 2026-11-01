import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Author Modules — Loyalties",
  description: "À la carte infrastructure and audience syndicates for sovereign authors.",
};

export default function TiersPage() {
  redirect("/modules");
}
