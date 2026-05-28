import React from "react";

const members = [
  { name: "Chipo M.", initials: "CM", status: "paid", amount: "$50" },
  { name: "Tendai R.", initials: "TR", status: "pending", amount: "$50" },
  { name: "Farai N.", initials: "FN", status: "overdue", amount: "$50" },
];

const statusColors: Record<string, { bg: string; text: string; label: string }> = {
  paid: { bg: "#E8F8F0", text: "#1A7A4A", label: "Paid" },
  pending: { bg: "#FEF3C7", text: "#92400E", label: "Pending" },
  overdue: { bg: "#FEE2E2", text: "#991B1B", label: "Overdue" },
};

export default function PhoneMockup() {
  return (
    <div
      style={{
        width: 260,
        aspectRatio: "375 / 812",
        borderRadius: 48,
        border: "8px solid #2a2a2a",
        backgroundColor: "#111",
        boxShadow: "0 40px 80px rgba(0,0,0,0.4)",
        overflow: "hidden",
        position: "relative",
        flexShrink: 0,
      }}
    >
      {/* Status bar */}
      <div
        style={{
          backgroundColor: "#1A7A4A",
          padding: "10px 16px 6px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ color: "white", fontSize: 11, fontWeight: 600 }}>9:41</span>
        <div
          style={{
            width: 60,
            height: 16,
            backgroundColor: "#111",
            borderRadius: 20,
          }}
        />
        <span style={{ color: "white", fontSize: 11, fontWeight: 600 }}>100%</span>
      </div>

      {/* App header */}
      <div
        style={{
          backgroundColor: "#1A7A4A",
          padding: "16px 16px 20px",
        }}
      >
        {/* Mini rings */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
          <svg width={20} height={20} viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="35" r="22" stroke="rgba(255,255,255,0.7)" strokeWidth="6" />
            <circle cx="33.5" cy="61" r="22" stroke="rgba(255,255,255,0.7)" strokeWidth="6" />
            <circle cx="66.5" cy="61" r="22" stroke="rgba(255,255,255,0.7)" strokeWidth="6" />
          </svg>
          <span style={{ color: "white", fontSize: 12, fontWeight: 700, fontFamily: "var(--font-fraunces), Georgia, serif" }}>
            Sungano
          </span>
        </div>

        <div style={{ color: "white", fontSize: 13, fontWeight: 700, fontFamily: "var(--font-fraunces), Georgia, serif" }}>
          Family Round
        </div>
        <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 11, marginTop: 2 }}>
          July 2026 · Round 3 of 6
        </div>

        {/* Progress bar */}
        <div
          style={{
            marginTop: 10,
            backgroundColor: "rgba(255,255,255,0.2)",
            borderRadius: 10,
            height: 5,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: "66%",
              height: "100%",
              backgroundColor: "#2ECC71",
              borderRadius: 10,
            }}
          />
        </div>
        <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 10, marginTop: 4 }}>
          2 of 3 paid · $100 collected
        </div>
      </div>

      {/* Member list */}
      <div style={{ backgroundColor: "#f8f9fa", flex: 1, padding: "8px 12px" }}>
        <div style={{ color: "#6B7280", fontSize: 10, fontWeight: 600, letterSpacing: "0.08em", marginBottom: 8, textTransform: "uppercase" }}>
          Members
        </div>

        {members.map((member, i) => {
          const st = statusColors[member.status];
          return (
            <div
              key={i}
              style={{
                backgroundColor: "white",
                borderRadius: 10,
                padding: "10px 12px",
                marginBottom: 6,
                display: "flex",
                alignItems: "center",
                gap: 10,
                boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
              }}
            >
              {/* Avatar */}
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  backgroundColor: "#E8F8F0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <span style={{ fontSize: 10, fontWeight: 700, color: "#1A7A4A" }}>
                  {member.initials}
                </span>
              </div>

              {/* Name + amount */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: "#1C1C1E", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {member.name}
                </div>
                <div style={{ fontSize: 10, color: "#6B7280", fontFamily: "var(--font-jetbrains-mono), monospace" }}>
                  {member.amount}
                </div>
              </div>

              {/* Status badge */}
              <div
                style={{
                  backgroundColor: st.bg,
                  color: st.text,
                  fontSize: 9,
                  fontWeight: 700,
                  padding: "3px 7px",
                  borderRadius: 20,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  flexShrink: 0,
                }}
              >
                {st.label}
              </div>
            </div>
          );
        })}

        {/* Ledger note */}
        <div
          style={{
            backgroundColor: "#E8F8F0",
            borderRadius: 8,
            padding: "8px 10px",
            marginTop: 8,
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span style={{ fontSize: 12 }}>🔒</span>
          <span style={{ fontSize: 9, color: "#1A7A4A", fontWeight: 600 }}>
            Ledger verified · Tamper-proof
          </span>
        </div>
      </div>
    </div>
  );
}
