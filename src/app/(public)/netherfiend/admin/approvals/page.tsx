import type { Metadata } from "next";
import ApprovalsAdmin from "./ui";

export const metadata: Metadata = {
  title: { absolute: "Approvals · Netherfiend" },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ApprovalsAdmin />;
}
