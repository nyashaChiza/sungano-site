import React from "react";

const steps = [
  {
    number: "1",
    icon: "🤝",
    title: "Form your group",
    body: "Invite members, set contribution terms, generate a digital contract. Everyone signs before the round begins.",
  },
  {
    number: "2",
    icon: "📋",
    title: "Record every payment",
    body: "Members upload proof of each deposit. The recipient confirms. The ledger is permanent and shared.",
  },
  {
    number: "3",
    icon: "🏆",
    title: "Build trust",
    body: "Every completed round adds to your Trust Score. Your reputation is portable — it travels with you to future rounds.",
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      style={{
        backgroundColor: "white",
        padding: "96px 48px",
      }}
    >
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        {/* Section header */}
        <div style={{ textAlign: "center", marginBottom: 64 }}>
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
            Simple · Transparent · Accountable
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
            How it works
          </h2>
        </div>

        {/* Steps */}
        <div
          style={{
            display: "flex",
            gap: 0,
            alignItems: "flex-start",
            position: "relative",
          }}
          className="steps-container"
        >
          {steps.map((step, index) => (
            <React.Fragment key={step.number}>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  padding: "0 24px",
                }}
              >
                {/* Number circle */}
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    backgroundColor: "#1A7A4A",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-fraunces), Georgia, serif",
                    fontWeight: 700,
                    fontSize: 20,
                    color: "white",
                    marginBottom: 16,
                    flexShrink: 0,
                    position: "relative",
                    zIndex: 2,
                  }}
                >
                  {step.number}
                </div>

                {/* Icon */}
                <div style={{ fontSize: 36, marginBottom: 14, lineHeight: 1 }}>
                  {step.icon}
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontFamily: "var(--font-fraunces), Georgia, serif",
                    fontWeight: 600,
                    fontSize: 20,
                    color: "#1C1C1E",
                    margin: "0 0 10px",
                    lineHeight: 1.2,
                  }}
                >
                  {step.title}
                </h3>

                {/* Body */}
                <p
                  style={{
                    fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                    fontWeight: 400,
                    fontSize: 15,
                    color: "#6B7280",
                    margin: 0,
                    lineHeight: 1.65,
                  }}
                >
                  {step.body}
                </p>
              </div>

              {/* Connector line (between steps) */}
              {index < steps.length - 1 && (
                <div
                  className="step-connector"
                  style={{
                    marginTop: 24,
                    borderTop: "2px dashed #C6EDD8",
                    flexShrink: 0,
                    alignSelf: "flex-start",
                    width: 40,
                  }}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .steps-container {
            flex-direction: column !important;
            align-items: center !important;
            gap: 40px !important;
          }
          .step-connector {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
