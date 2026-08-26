import { describe, it, expect } from "vitest";
import { ZeroCostIngestionEngine } from "./zero-cost-ingest";

describe("Module 2: Zero-Cost Lead Ingestion Stack", () => {
  it("generates 100% free Google Dork queries for Instagram and Facebook bio harvesting", () => {
    const dorks = ZeroCostIngestionEngine.generateDorkQueries("Interior Designer", "South Delhi");
    
    expect(dorks.length).toBe(3);
    expect(dorks[0].query).toContain("site:instagram.com");
    expect(dorks[0].query).toContain("+91");
    expect(dorks[1].query).toContain("site:facebook.com");
  });

  it("parses Apify free actor dataset into structured OutreachLeads", () => {
    const mockApify = [
      {
        title: "Aura Living Design",
        phone: "+91 98112 23344",
        city: "South Delhi",
        totalScore: 4.9,
        reviewsCount: 110,
        website: "https://auraliving.in",
      },
    ];

    const leads = ZeroCostIngestionEngine.parseApifyDataset(mockApify, "interior_design");
    expect(leads.length).toBe(1);
    expect(leads[0].businessName).toBe("Aura Living Design");
    expect(leads[0].phone).toBe("919811223344");
    expect(leads[0].mapsRating).toBe(4.9);
  });

  it("transforms Apollo.io free B2B contacts into OutreachLeads", () => {
    const apolloLead = ZeroCostIngestionEngine.transformApolloLead({
      first_name: "Aman",
      organization: {
        name: "Vanguard Decor Labs",
        website_url: "https://vanguarddecor.in",
        primary_phone: { number: "+91 98765 43210" },
      },
      city: "Gurugram",
    }, "interior_design");

    expect(apolloLead.businessName).toBe("Vanguard Decor Labs");
    expect(apolloLead.phone).toBe("919876543210");
    expect(apolloLead.city).toBe("Gurugram");
  });
});
