import { describe, it, expect } from "vitest";
import { TelemetryEngine } from "./telemetry";
import { OutreachLead } from "./types";

describe("AAA Enterprise: Analytics & Telemetry Engine", () => {
  const mockLeads: OutreachLead[] = [
    {
      id: "l1",
      businessName: "Studio A",
      nicheKey: "tattoo",
      city: "Delhi",
      phone: "919811111111",
      status: "sent",
      leadScore: 90,
      draftMessage: "Test",
      intentStatus: "NONE",
      createdAt: new Date().toISOString(),
      source: "google_maps",
    },
    {
      id: "l2",
      businessName: "Studio B",
      nicheKey: "tattoo",
      city: "Mumbai",
      phone: "919822222222",
      status: "replied",
      leadScore: 95,
      draftMessage: "Test",
      intentStatus: "DEMO_REQUESTED",
      createdAt: new Date().toISOString(),
      source: "google_maps",
    },
    {
      id: "l3",
      businessName: "Studio C",
      nicheKey: "tattoo",
      city: "Bangalore",
      phone: "919833333333",
      status: "replied",
      leadScore: 98,
      draftMessage: "Test",
      intentStatus: "PAYMENT_INITIATED",
      createdAt: new Date().toISOString(),
      source: "google_maps",
    },
  ];

  it("calculates real-time conversion rates and funnel stages", () => {
    const metrics = TelemetryEngine.calculateMetrics(mockLeads);

    expect(metrics.totalIngested).toBe(3);
    expect(metrics.totalDispatched).toBe(3);
    expect(metrics.totalReplied).toBe(2);
    expect(metrics.totalDemosDelivered).toBe(1);
    expect(metrics.totalPaymentsInitiated).toBe(1);

    expect(metrics.replyRatePercent).toBe(66.7);
    expect(metrics.demoConversionRatePercent).toBe(50);
    expect(metrics.paymentConversionRatePercent).toBe(50);

    expect(metrics.baileysStatus).toBe("ONLINE");
    expect(metrics.activeSenderNodesCount).toBeGreaterThanOrEqual(1);
  });
});
