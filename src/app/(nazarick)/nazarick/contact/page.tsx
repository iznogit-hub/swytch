import type { Metadata } from "next";
import { ContactForm } from "@/components/nazarick/contact-form";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: "Contact · Nazarick" },
  alternates: { canonical: absoluteUrl("/nazarick/contact") },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-xl px-5 py-16">
      <h1 className="font-serif text-5xl">Contact</h1>
      <p className="mt-4 text-[#d9cbb8]">
        Write to the agency. There is no published phone number on this page, and no claim of a news placement.
      </p>
      <ContactForm />
    </div>
  );
}
