import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: "Publishing 101 · Netherfiend" },
  alternates: { canonical: absoluteUrl("/netherfiend/publishing-101") },
};

export default function PublishingPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-5 py-16 text-[#d9cbb8]">
      <h1 className="font-serif text-5xl text-[#f4efe6]">Publishing 101</h1>
      <p>A short orientation for authors new to the trade. It is not legal advice.</p>
      <h2 className="font-serif text-2xl text-[#f4efe6]">KDP and wide</h2>
      <p>Kindle Direct Publishing can enroll a book in Kindle Unlimited, which is exclusive to Amazon for the ebook. Wide means the ebook is also at other retailers. Pick one path per book and say so in your retailer links.</p>
      <h2 className="font-serif text-2xl text-[#f4efe6]">ISBN</h2>
      <p>Amazon can assign an ASIN without you buying an ISBN. An ISBN matters if you publish wide or in print under your own imprint.</p>
      <h2 className="font-serif text-2xl text-[#f4efe6]">ARC</h2>
      <p>An advance copy may be given free. A review must stay voluntary and honest. Do not offer gifts, and do not ask for five stars. Ask readers to disclose that they received a free copy.</p>
    </div>
  );
}
