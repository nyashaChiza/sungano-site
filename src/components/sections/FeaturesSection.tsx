import React from "react";
import FeatureCard from "../ui/FeatureCard";

const features = [
  {
    icon: "📜",
    title: "Digital Contracts",
    body: "Auto-generated PDF agreement. Every member signs before the round starts.",
  },
  {
    icon: "📸",
    title: "Proof of Payment",
    body: "Photo, screenshot, or bank statement — uploaded for every deposit.",
  },
  {
    icon: "🛡",
    title: "Trust Score",
    body: "Your payment history follows you. Build a reputation that opens doors.",
  },
  {
    icon: "⚡",
    title: "Real-time Ledger",
    body: "See who's paid and who hasn't, instantly. No more chasing people for updates.",
  },
  {
    icon: "🎯",
    title: "Savings Goals",
    body: "Solo or group goals alongside your rounds. Save for anything.",
  },
  {
    icon: "🔔",
    title: "Smart Reminders",
    body: "Never miss a payment. Reminders go out 3 days before, the morning of, and after a missed deadline.",
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      style={{
        backgroundColor: "#F3F4F6",
        padding: "96px 48px",
      }}
    >
      <div style={{ maxWidth: 1040, margin: "0 auto" }}>
        {/* Section header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div
            style={{
              fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
              fontWeight: 600,
              fontSize: 11,
              letterSpacing: "3px",
              color: "#1A7A4A",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            Built for real groups
          </div>
          <h2
            style={{
              fontFamily: "var(--font-fraunces), Georgia, serif",
              fontWeight: 700,
              fontSize: "clamp(32px, 4vw, 40px)",
              color: "#1C1C1E",
              margin: 0,
              letterSpacing: "-0.02em",
            }}
          >
            Everything your round needs
          </h2>
        </div>

        {/* Feature grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 20,
          }}
          className="features-grid"
        >
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              body={feature.body}
            />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .features-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 560px) {
          .features-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
