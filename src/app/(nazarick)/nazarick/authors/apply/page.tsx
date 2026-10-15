import type { Metadata } from "next";
import { ApplyForm } from "@/components/nazarick/apply-form";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: "Onboarding · Nazarick" },
  alternates: { canonical: absoluteUrl("/nazarick/authors/apply") },
};

export default function ApplyPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-serif text-5xl">Author onboarding</h1>
      <p className="mt-4 text-[#d9cbb8]">
        This creates your config and provisions the pages your tier includes. It does not charge a card.
      </p>
      <ApplyForm />
    </div>
  );
}
