import type { Metadata } from "next";
import { Frame } from "@/components/storefront/shell";
import { StrategyCallForm } from "@/components/storefront/strategy-call";

export const metadata: Metadata = {
  title: "Book a strategy call",
  description: "Tell loyalties.space about the book. A strategist answers. Nothing is charged on this form.",
};

export default function ApplyPage() {
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Authors</p>
        <h1>Book a strategy call.</h1>
        <p className="ls-lede">
          Say who you are and which book is ready. The house writes back. This form does not charge a card. Seats are paid
          later through Razorpay, in US dollars or Indian rupees, once that desk is connected.
        </p>
      </header>
      <Frame>
        <StrategyCallForm />
      </Frame>
    </section>
  );
}
