import { Frame } from "@/components/storefront/shell";

export interface TechDummyItem {
  number: string;
  question: string;
  theOldHeadache: string;
  theAgentSolution: string;
  agentName: string;
  agentOffice: string;
  tagColor: "coral" | "blue" | "amber" | "emerald";
}

export const DUMMY_GUIDE: TechDummyItem[] = [
  {
    number: "01",
    question: "Why does Amazon mangle my EPUB formatting and file size?",
    theOldHeadache:
      "You spend 8 hours fighting Vellum or Calibre, only for Amazon to add 'delivery fees' on large files or render fonts sideways.",
    theAgentSolution:
      "Agent Fennick automates BookFunnel-grade file generation, dynamic watermarking, and instant in-browser reading in sub-20ms.",
    agentName: "Agent Fennick",
    agentOffice: "The Courier",
    tagColor: "coral",
  },
  {
    number: "02",
    question: "What on earth are DKIM, SPF, and why do my emails land in spam?",
    theOldHeadache:
      "Configuring DNS TXT records makes authors feel like IT helpdesk workers. One bad setting and your readers never see your letters.",
    theAgentSolution:
      "Agent Nyxa handles automated MailerLite double opt-in, domain authentication, and list hygiene with 60%+ open rates.",
    agentName: "Agent Nyxa",
    agentOffice: "The Letter-Hall",
    tagColor: "blue",
  },
  {
    number: "03",
    question: "How do I launch on Kindle without blowing $2,000 on pay-per-click ads?",
    theOldHeadache:
      "Amazon ads eat 50% of your earnings, and the second you turn them off, your sales rank collapses into oblivion.",
    theAgentSolution:
      "Agent Bramwell automates Amazon/KDP keyword placement, bisac category indexing, and coordinates launch day surges without ad dependency.",
    agentName: "Agent Bramwell",
    agentOffice: "The Herald",
    tagColor: "amber",
  },
  {
    number: "04",
    question: "How do I get 50 honest reviews without buying fake bot reviews?",
    theOldHeadache:
      "Begging strangers on Facebook results in zero reviews, while paid review services will get your author account banned.",
    theAgentSolution:
      "Agent Ottoline vets a private ARC team of passionate genre readers, watermarks individual copies, and handles gentle automated reminders.",
    agentName: "Agent Ottoline",
    agentOffice: "The Analyst",
    tagColor: "emerald",
  },
  {
    number: "05",
    question: "How do I find readers who love my specific niche subgenre?",
    theOldHeadache:
      "Mainstream social media ads blast everyone and convert nobody, wasting hundreds of dollars on uninterested scrollers.",
    theAgentSolution:
      "Agent Corvinus scans organic reading subcultures, matching your exact tropes and themes to dedicated micro-audiences.",
    agentName: "Agent Corvinus",
    agentOffice: "The Strategist",
    tagColor: "blue",
  },
  {
    number: "06",
    question: "How do I write emails that sound authentic when I'm burned out?",
    theOldHeadache:
      "Staring at a blank newsletter template after writing 4,000 words for your chapter makes you want to throw your laptop out the window.",
    theAgentSolution:
      "Agent Thessaly drafts warm, conversational dispatches in your exact voice, extracted from your book lore, ready for 1-click approval.",
    agentName: "Agent Thessaly",
    agentOffice: "The Scribe",
    tagColor: "coral",
  },
];

export function TechGuide() {
  return (
    <section id="tech-guide" className="ls-wrap ls-section">
      <header>
        <span className="ls-kicker ls-kicker-blue">The Author&apos;s Field Guide</span>
        <h2>Tech for Dummies: Author Edition.</h2>
        <p className="ls-lede">
          You didn&apos;t become a novelist to debug DNS records or fight Amazon keyword algorithms. Here is how
          the house keeps the letters, the file, and the launch desk beside you.
        </p>
      </header>

      {/* Side-by-Side Comparison */}
      <div className="ls-compare">
        <div className="ls-compare-bad">
          <span className="ls-mark" style={{ backgroundColor: "#ef4444" }}>The Old Way</span>
          <h3 style={{ marginTop: 8 }}>The 80% Admin Trap</h3>
          <ul className="ls-compare-list">
            <li>❌ <strong>Wrestling KDP:</strong> Reformatting EPUBs for 6 hours after work.</li>
            <li>❌ <strong>Ad Treadmill:</strong> Spending $1,500/mo on ads just to stay visible.</li>
            <li>❌ <strong>Zero Reader Ownership:</strong> Amazon hides all buyer emails.</li>
            <li>❌ <strong>Begging for Reviews:</strong> Chasing friends and strangers for stars.</li>
            <li>❌ <strong>Panic & Burnout:</strong> Forcing 60-day rapid releases to stay relevant.</li>
          </ul>
        </div>

        <div className="ls-compare-good">
          <span className="ls-mark" style={{ backgroundColor: "var(--color-primary, #38bdf8)", color: "#000000" }}>The Loyalties Way</span>
          <h3 style={{ marginTop: 8 }}>The house desk</h3>
          <ul className="ls-compare-list">
            <li>✅ <strong>100% Automated Pipelines:</strong> BookFunnel, MailerLite & KDP on autopilot.</li>
            <li>✅ <strong>Direct Revenue (95%+):</strong> Money hits your bank directly in US dollars.</li>
            <li>✅ <strong>Owned Reader Coven:</strong> Every buyer joins your private mailing list.</li>
            <li>✅ <strong>Automated ARC Legion:</strong> 150 vetted, watermarked reviewers managed for you.</li>
            <li>✅ <strong>Pure Creative Freedom:</strong> You write the stories. The agents run the machine.</li>
          </ul>
        </div>
      </div>

      {/* 6 Step-by-Step Problem Cards */}
      <div className="ls-grid ls-grid-3" style={{ marginTop: 40 }}>
        {DUMMY_GUIDE.map((item) => {
          const isAmber = item.tagColor === "amber" || item.tagColor === "coral";
          return (
            <Frame
              key={item.number}
              className="ls-frame"
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                backgroundColor: "var(--color-bg-card, #0f141f)",
                border: "1px solid var(--color-border-glass, rgba(255, 255, 255, 0.08))",
                boxShadow: "var(--card-shadow)",
                borderRadius: 14,
                padding: 22,
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <span style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--color-primary, #38bdf8)" }}>#{item.number}</span>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 800,
                      textTransform: "uppercase",
                      padding: "3px 10px",
                      borderRadius: 999,
                      backgroundColor: isAmber ? "var(--wash-amber)" : "var(--wash-blue)",
                      color: isAmber ? "var(--color-amber, #ff9b21)" : "var(--color-primary, #38bdf8)",
                      border: isAmber
                        ? "1px solid var(--color-border-amber, rgba(255, 155, 33, 0.25))"
                        : "1px solid var(--color-border-cyan, rgba(56, 189, 248, 0.25))",
                    }}
                  >
                    {item.agentName}
                  </span>
                </div>
                <h3 style={{ fontSize: "1.2rem", marginBottom: 10, color: "var(--color-text-primary, #f8fafc)", fontWeight: 700 }}>{item.question}</h3>
                <p style={{ fontSize: "0.95rem", color: "var(--color-text-secondary, #94a3b8)", marginBottom: 14, lineHeight: 1.55 }}>
                  <strong style={{ color: "var(--color-text-primary, #f8fafc)" }}>The Headache:</strong> {item.theOldHeadache}
                </p>
              </div>
              <div
                style={{
                  backgroundColor: "var(--wash-blue, rgba(56, 189, 248, 0.05))",
                  borderLeft: "3px solid var(--color-primary, #38bdf8)",
                  borderTop: "1px solid var(--color-border-glass, rgba(255, 255, 255, 0.08))",
                  borderRight: "1px solid var(--color-border-glass, rgba(255, 255, 255, 0.08))",
                  borderBottom: "1px solid var(--color-border-glass, rgba(255, 255, 255, 0.08))",
                  borderRadius: 10,
                  padding: "12px 14px",
                  marginTop: 12,
                }}
              >
                <p style={{ fontSize: "0.9rem", color: "var(--color-text-primary, #f8fafc)", fontWeight: 500, margin: 0, lineHeight: 1.5 }}>
                  💡 <strong style={{ color: "var(--color-primary, #38bdf8)" }}>The house fix:</strong> {item.theAgentSolution}
                </p>
              </div>
            </Frame>
          );
        })}
      </div>
    </section>
  );
}
