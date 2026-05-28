"use client";

import React from "react";
import PhoneMockup from "../ui/PhoneMockup";

function RingsBackground() {
  return (
    <svg
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        opacity: 0.15,
        pointerEvents: "none",
      }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="ringsPattern"
          width="100"
          height="100"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="50" cy="35" r="22" stroke="white" strokeWidth="2.5" fill="none" />
          <circle cx="33.5" cy="61" r="22" stroke="white" strokeWidth="2.5" fill="none" />
          <circle cx="66.5" cy="61" r="22" stroke="white" strokeWidth="2.5" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#ringsPattern)" />
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export default function HeroSection() {
  return (
    <section
      style={{
        minHeight: "100vh",
        backgroundColor: "#1A7A4A",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <RingsBackground />

      {/* Nav bar */}
      <nav
        style={{
          position: "relative",
          zIndex: 10,
          padding: "20px 48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <svg width={32} height={32} viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="35" r="22" stroke="white" strokeWidth="5" />
            <circle cx="33.5" cy="61" r="22" stroke="white" strokeWidth="5" />
            <circle cx="66.5" cy="61" r="22" stroke="white" strokeWidth="5" />
          </svg>
          <span
            style={{
              fontFamily: "var(--font-fraunces), Georgia, serif",
              fontWeight: 700,
              fontSize: 22,
              color: "white",
              letterSpacing: "-0.02em",
            }}
          >
            Sungano
          </span>
        </div>

        <a
          href="#download"
          style={{
            fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
            fontWeight: 600,
            fontSize: 14,
            color: "#1A7A4A",
            backgroundColor: "white",
            padding: "8px 20px",
            borderRadius: 50,
            textDecoration: "none",
            transition: "transform 0.15s ease",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1.02)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1)";
          }}
        >
          Download
        </a>
      </nav>

      {/* Main content */}
      <div
        style={{
          flex: 1,
          position: "relative",
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          padding: "40px 48px 80px",
          gap: 60,
        }}
        className="hero-content"
      >
        {/* Left column */}
        <div
          style={{
            flex: "1 1 0",
            maxWidth: 560,
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          {/* Label */}
          <div
            style={{
              fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
              fontWeight: 600,
              fontSize: 11,
              letterSpacing: "3px",
              color: "#C6EDD8",
              textTransform: "uppercase",
            }}
          >
            Savings · Accountability · Trust
          </div>

          {/* Heading */}
          <h1
            style={{
              fontFamily: "var(--font-fraunces), Georgia, serif",
              fontWeight: 700,
              fontSize: "clamp(36px, 5vw, 56px)",
              color: "white",
              lineHeight: 1.1,
              margin: 0,
              letterSpacing: "-0.02em",
            }}
          >
            Your round, your rules, on record.
          </h1>

          {/* Subheading */}
          <p
            style={{
              fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
              fontWeight: 400,
              fontSize: 18,
              color: "rgba(255,255,255,0.85)",
              lineHeight: 1.65,
              margin: 0,
              maxWidth: 480,
            }}
          >
            Sungano brings trust and transparency to mukando, rounds, and group
            savings. No more disputes. No more excuses.
          </p>

          {/* CTA row */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a
              href="#download"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                fontWeight: 600,
                fontSize: 16,
                color: "#1A7A4A",
                backgroundColor: "white",
                padding: "14px 28px",
                borderRadius: 50,
                textDecoration: "none",
                transition: "transform 0.15s ease, box-shadow 0.15s ease",
                boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.transform = "scale(1.02)";
                el.style.boxShadow = "0 8px 24px rgba(0,0,0,0.25)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.transform = "scale(1)";
                el.style.boxShadow = "0 4px 16px rgba(0,0,0,0.2)";
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 17l-5-5h3V5h4v7h3l-5 5z" />
                <path d="M19 21H5" />
              </svg>
              Download for Android
            </a>

            <a
              href="#how-it-works"
              style={{
                display: "inline-flex",
                alignItems: "center",
                fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                fontWeight: 600,
                fontSize: 16,
                color: "white",
                backgroundColor: "transparent",
                padding: "14px 28px",
                borderRadius: 50,
                border: "2px solid white",
                textDecoration: "none",
                transition: "background-color 0.15s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(255,255,255,0.1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "transparent";
              }}
            >
              See How It Works
            </a>
          </div>

          {/* Trust signal */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
              fontWeight: 400,
              fontSize: 13,
              color: "rgba(255,255,255,0.7)",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            We never touch your money
          </div>
        </div>

        {/* Right column — phone mockup */}
        <div
          style={{
            flex: "0 0 auto",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
          }}
          className="hero-phone"
        >
          <PhoneMockup />

          {/* Floating trust badge */}
          <div
            style={{
              position: "absolute",
              top: "12%",
              right: "-16px",
              backgroundColor: "white",
              borderRadius: 50,
              padding: "8px 14px",
              display: "flex",
              alignItems: "center",
              gap: 6,
              boxShadow: "0 4px 20px rgba(0,0,0,0.18)",
              transform: "rotate(-4deg)",
              zIndex: 20,
              whiteSpace: "nowrap",
            }}
          >
            <span style={{ fontSize: 14 }}>✓</span>
            <span
              style={{
                fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                fontWeight: 700,
                fontSize: 13,
                color: "#1A7A4A",
              }}
            >
              94% Trust Score
            </span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: 24,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
        }}
        className="animate-bounce-slow"
      >
        <ChevronDown />
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-content {
            flex-direction: column !important;
            padding: 32px 24px 80px !important;
            align-items: center !important;
            text-align: center;
          }
          .hero-content > div:first-child {
            align-items: center;
            max-width: 100% !important;
          }
          .hero-content > div:first-child p {
            text-align: center;
          }
          .hero-phone {
            order: 2;
          }
        }
      `}</style>
    </section>
  );
}
