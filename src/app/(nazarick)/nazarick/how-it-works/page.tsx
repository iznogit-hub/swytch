import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: "How it works · Nazarick" },
  alternates: { canonical: absoluteUrl("/nazarick/how-it-works") },
};

const STEPS = [
  ["Onboard", "Pen name, book titles, genre, logline, summary, sample chapter, existing links, MailerLite and Telegram preferences, and consent."],
  ["Pick", "Free, Plus, or Pro, then any à-la-carte module. The website stays a preview until Plus, Pro, or a module of $29 or more."],
  ["Provision", "Nazarick stores a config per author and per book, opens the chapter page when the magnet is included, files the welcome sequence, and records Telegram and ARC hooks."],
  ["Confirm readers", "A reader opts in with an unticked box. The file is watermarked and the link expires. Nothing is sent before confirmation."],
  ["Approval log", "Every send or schedule needs a recorded approval: payload hash, approver, timestamp. The gate is on by default. Rules can auto-approve a kind later without deleting the log."],
];

export default function HowPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-serif text-5xl">How it works</h1>
      <ol className="mt-10 space-y-8">
        {STEPS.map(([title, body], index) => (
          <li key={title}>
            <p className="text-[#d4652f]">0{index + 1}</p>
            <h2 className="mt-1 font-serif text-2xl">{title}</h2>
            <p className="mt-2 leading-relaxed text-[#d9cbb8]">{body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
