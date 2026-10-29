import type { Metadata } from "next";
import Link from "next/link";
import { SagaWalk } from "@/components/comic/saga-walk";
import { GUARDIANS, SERVICES } from "@/config/storefront";

export const metadata: Metadata = {
  title: "Services",
  description: "Saga VI, then the desks the house sets for the first three founding authors: letters, delivery, advance readers, and the retail week.",
};

export default function ServicesPage() {
  return (
    <>
      <SagaWalk
        sagaId="saga-6"
        lede="Saga VI. Honest readers, not a bought star. The desks below are what the house sets for the first three founding authors."
      />
      <section className="cb-issue">
        <header className="cb-mast">
          <p className="cb-kicker">The desks</p>
          <h2>What the house keeps.</h2>
        </header>
        <div className="cb-note-stack">
          {SERVICES.map((service) => (
            <p key={service.key} className="cb-caption">
              <strong>{service.name}.</strong> {service.detail}
            </p>
          ))}
        </div>
        <h2>The offices</h2>
        <div className="cb-note-stack">
          {GUARDIANS.map((guardian) => (
            <p key={guardian.key} className="cb-caption">
              <strong>
                {guardian.name}, {guardian.office}.
              </strong>{" "}
              {guardian.duty}
            </p>
          ))}
        </div>
        <div className="cb-actions">
          <Link className="ls-btn" href="/netherfiend/authors/apply">
            Book a strategy call
          </Link>
          <Link className="ls-btn ls-btn-ghost" href="/seats">
            Saga II, the seats
          </Link>
        </div>
      </section>
    </>
  );
}
