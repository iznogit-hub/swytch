import { redirect } from "next/navigation";

export default async function NetherfiendSubscribePage({ searchParams }: { searchParams: Promise<{ result?: string }> }) {
  const result = (await searchParams).result;
  const safe = result && /^[a-z-]+$/.test(result) ? `?result=${result}` : "";
  redirect(`/letters${safe}#letters`);
}
