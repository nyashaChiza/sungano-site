import React from "react";

function TrustScoreRing() {
  const radius = 68;
  const circumference = 2 * Math.PI * radius;
  const score = 94;
  const progress = (score / 100) * circumference;

  return (
    <div
      style={{
        position: "relative",
        width: 160,
        height: 160,
        flexShrink: 0,
      }}
    >
      <svg width="160" height="160" viewBox="0 0 160 160">
        {/* Background ring */}
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="10"
        />
        {/* Progress ring */}
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="#2ECC71"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          transform="rotate(-90 80 80)"
        />
      </svg>
      {/* Score text in center */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-fraunces), Georgia, serif",
            fontWeight: 700,
            fontSize: 40,
            color: "white",
            lineHeight: 1,
          }}
        >
          94
        </span>
        <span
          style={{
            fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
            fontWeight: 500,
            fontSize: 11,
            color: "rgba(255,255,255,0.7)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Trust Score
        </span>
      </div>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#2ECC71"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0 }}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

const stats = [
  "47/48 payments on time",
  "0 defaults",
  "8 rounds completed",
];

export default function TrustSection() {
  return (
    <section
      style={{
        backgroundColor: "#1A7A4A",
        padding: "96px 48px",
      }}
    >
      <div
        style={{
          maxWidth: 960,
          margin: "0 auto",
          display: "flex",
          gap: 80,
          alignItems: "center",
        }}
        className="trust-content"
      >
        {/* Left — quote */}
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: "var(--font-fraunces), Georgia, serif",
              fontWeight: 700,
              fontStyle: "italic",
              fontSize: "clamp(24px, 3vw, 32px)",
              color: "white",
              lineHeight: 1.45,
              marginBottom: 24,
            }}
          >
            &ldquo;Before Sungano, half our group had dropped out by month three.
            Now everyone stays because there&apos;s a record.&rdquo;
          </div>
          <div
            style={{
              fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
              fontWeight: 400,
              fontSize: 14,
              color: "rgba(255,255,255,0.8)",
            }}
          >
            Chipo M., Harare
          </div>

          {/* Decorative line */}
          <div
            style={{
              width: 48,
              height: 3,
              backgroundColor: "#2ECC71",
              borderRadius: 4,
              marginTop: 20,
            }}
          />
        </div>

        {/* Right — trust score */}
        <div
          style={{
            flex: "0 0 auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
          }}
        >
          <TrustScoreRing />

          {/* Stats */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {stats.map((stat) => (
              <div
                key={stat}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <CheckIcon />
                <span
                  style={{
                    fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                    fontWeight: 500,
                    fontSize: 14,
                    color: "white",
                  }}
                >
                  {stat}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .trust-content {
            flex-direction: column !important;
            gap: 48px !important;
            text-align: center;
          }
          .trust-content > div:last-child {
            align-items: center;
          }
        }
      `}</style>
    </section>
  );
}
