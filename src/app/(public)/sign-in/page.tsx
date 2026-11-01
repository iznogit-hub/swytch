import type { Metadata } from "next";
import Link from "next/link";
import { NativeAuthCard } from "@/components/auth/native-auth-modal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { 
  title: "Sign in · Loyalties Space", 
  description: "Sign in or continue as a sovereign guest to access your books, modules, and syndicate." 
};

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ error?: string; callbackUrl?: string }> }) {
  const params = await searchParams;
  const callback = params.callbackUrl || "/account";

  return (
    <section className="min-h-[80vh] flex flex-col items-center justify-center py-12 px-4">
      <NativeAuthCard callbackUrl={callback} />

      <div className="flex items-center gap-4 mt-8 text-xs font-semibold text-slate-400">
        <Link href="/" className="hover:text-sky-300 transition-colors">
          Home
        </Link>
        <span>·</span>
        <Link href="/sagas" className="hover:text-sky-300 transition-colors">
          Dual Sagas
        </Link>
        <span>·</span>
        <Link href="/linker" className="hover:text-sky-300 transition-colors">
          Linker
        </Link>
        <span>·</span>
        <Link href="/library" className="hover:text-sky-300 transition-colors">
          Free Library
        </Link>
      </div>
    </section>
  );
}
