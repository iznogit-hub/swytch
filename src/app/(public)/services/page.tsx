import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/storefront/shell";
import { SERVICES } from "@/config/storefront";

export const metadata: Metadata = {
  title: "Services",
  description: "MailerLite funnels, BookFunnel, Kindle and KDP, Telegram, ARC teams, and launch campaigns.",
};

export default function ServicesPage() {
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">The pipeline</p>
        <h1>Six rooms of a launch.</h1>
        <p className="ls-lede">
          The house automates the path from a finished book to the readers who asked for it. A room marked coming soon
          is described so you can see the shape of the work. It is not yet taking orders.
        </p>
      </header>
      <div className="ls-grid">
        {SERVICES.map((service) => (
          <Frame key={service.key}>
            <p className="ls-mark">Coming soon</p>
            <h2 className="ls-card-title">{service.name}</h2>
            <p className="ls-lede">{service.detail}</p>
          </Frame>
        ))}
      </div>
      <div className="ls-actions">
        <Link className="ls-btn" href="/tiers">
          See the seats
        </Link>
        <Link className="ls-btn ls-btn-ghost" href="/nazarick/contact">
          Write to the house
        </Link>
      </div>
    </section>
  );
}
