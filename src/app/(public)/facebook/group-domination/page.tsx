import type { Metadata } from "next";
import { DeskScreen } from "@/components/studio/desk-screen";
import { DESKS } from "@/components/studio/desk-catalog";

const RECORD = DESKS["/facebook/group-domination"];

export const metadata: Metadata = {
  title: RECORD?.title ?? "Desk",
  description: RECORD?.lede ?? "A house desk.",
};

export default function DeskPage() {
  return <DeskScreen route="/facebook/group-domination" />;
}
