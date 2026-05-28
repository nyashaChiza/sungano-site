"use client";

import React from "react";

const productLinks = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Download", href: "#download" },
  { label: "Trust Score", href: "#" },
];

const companyLinks = [
  { label: "About", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms", href: "#" },
];

const linkStyle: React.CSSProperties = {
  fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
  fontWeight: 400,
  fontSize: 14,
  color: "rgba(255,255,255,0.7)",
  textDecoration: "none",
  display: "block",
  lineHeight: 1,
  transition: "color 0.15s ease",
};

function FooterLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <a
      href={href}
      style={linkStyle}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.color = "white";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.7)";
      }}
    >
      {label}
    </a>
  );
}

export default function FooterSection() {
  return (
    <footer
      style={{
        backgroundColor: "#111827",
        padding: "64px 48px 32px",
      }}
    >
      <div
        style={{
          maxWidth: 1040,
          margin: "0 auto",
        }}
      >
        {/* Main columns */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr",
            gap: 48,
            marginBottom: 48,
          }}
          className="footer-grid"
        >
          {/* Column 1 — Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <svg width="32" height="32" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="35" r="22" stroke="white" strokeWidth="5" />
                <circle cx="33.5" cy="61" r="22" stroke="white" strokeWidth="5" />
                <circle cx="66.5" cy="61" r="22" stroke="white" strokeWidth="5" />
              </svg>
              <span
                style={{
                  fontFamily: "var(--font-fraunces), Georgia, serif",
                  fontWeight: 700,
                  fontSize: 20,
                  color: "white",
                  letterSpacing: "-0.02em",
                }}
              >
                Sungano
              </span>
            </div>
            <p
              style={{
                fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                fontWeight: 400,
                fontSize: 14,
                color: "rgba(255,255,255,0.6)",
                margin: 0,
                lineHeight: 1.65,
                maxWidth: 300,
              }}
            >
              Sungano brings trust and transparency to group savings across Africa.
            </p>
          </div>

          {/* Column 2 — Product */}
          <div>
            <div
              style={{
                fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                fontWeight: 600,
                fontSize: 12,
                color: "rgba(255,255,255,0.4)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              Product
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {productLinks.map((link) => (
                <FooterLink key={link.label} href={link.href} label={link.label} />
              ))}
            </div>
          </div>

          {/* Column 3 — Company */}
          <div>
            <div
              style={{
                fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                fontWeight: 600,
                fontSize: 12,
                color: "rgba(255,255,255,0.4)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              Company
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {companyLinks.map((link) => (
                <FooterLink key={link.label} href={link.href} label={link.label} />
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: 28,
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
              fontWeight: 400,
              fontSize: 12,
              color: "rgba(255,255,255,0.4)",
              margin: 0,
            }}
          >
            © 2026 Sungano. Keep your word.
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
        }
      `}</style>
    </footer>
  );
}
