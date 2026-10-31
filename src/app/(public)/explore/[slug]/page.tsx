import type { Metadata } from "next";
import { DeskScreen } from "@/components/studio/desk-screen";

export const metadata: Metadata = {
  title: "Desk",
  description: "A house desk. Private records are not printed on this page.",
};

export default async function DeskDynamicPage({ params }: { params: Promise<Record<string, string>> }) {
  const resolved = await params;
  const label = Object.values(resolved).join(" · ");
  return (
    <DeskScreen
      route=""
      title="Desk"
      lede="This page names a record. Private notes, keys, and addresses are not shown."
      items={[{ title: label || "Record", detail: "Open the directory or the library for the public list.", href: "/directory" }]}
    />
  );
}
