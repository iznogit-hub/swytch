import type { Metadata } from "next";
import { absoluteUrl, LEGAL_PLACEHOLDERS } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: "Privacy · Nazarick" },
  alternates: { canonical: absoluteUrl("/nazarick/privacy") },
  robots: { index: true, follow: true },
};

export default function NazarickPrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 text-[#d9cbb8]">
      <h1 className="font-serif text-5xl text-[#f4efe6]">Privacy</h1>
      <p className="mt-6 leading-relaxed">
        Nazarick stores the pen name, contact email, book metadata, consent text, a hash of the IP address, and the
        files you upload. Sample chapters stay in private storage. Watermarks show a masked email and a short id.
      </p>
      <p className="mt-4 leading-relaxed">
        The lawful basis for reader mail is consent. The checkbox is not pre-ticked. Double opt-in is required before
        a file is delivered. Processors, when configured, are the host (Vercel or this app), MailerLite, and private
        file storage.
      </p>
      <p className="mt-4 leading-relaxed">
        Marketing email needs a postal address and an unsubscribe link before it is sent. ARC operational mail is
        separate from the marketing opt-in.
      </p>
      <p className="mt-4 leading-relaxed">{LEGAL_PLACEHOLDERS.jurisdiction}</p>
      <p className="mt-4 leading-relaxed">
        To ask for access or erasure, use the contact form. This page does not replace the existing Swytch privacy
        page.
      </p>
    </div>
  );
}
