import { nazarickDb } from "@/lib/nazarick/db";
import { confirmSubscribe } from "@/lib/nazarick/delivery";
import { redirect } from "next/navigation";

export default async function ConfirmPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  if (!token) return <p className="px-5 py-16">Missing confirmation token.</p>;
  const result = await confirmSubscribe(token, {});
  if (!result.ok) return <p className="px-5 py-16">That link is not valid anymore. Request a new one from the chapter page.</p>;
  redirect(`/netherfiend/read/download/${result.grantId}`);
}
