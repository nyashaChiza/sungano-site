"use client";

import React from "react";
import Logo from "../brand/Logo";

function GooglePlayIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      style={{ flexShrink: 0 }}
    >
      <path d="M3.18 23.76c.37.2.8.22 1.2.03l13.15-7.57-2.87-2.87L3.18 23.76z" />
      <path d="M22.29 10.45L19.5 8.87l-3.21 3.13 3.22 3.22 2.78-1.6c.8-.46.8-1.7 0-2.17z" />
      <path d="M2.08 1.5C2.03 1.67 2 1.86 2 2.08v19.84c0 .22.03.41.08.58L14.62 12 2.08 1.5z" />
      <path d="M4.38.21C4 .02 3.57.04 3.2.24L14.62 12 17.49 9.13 4.38.21z" />
    </svg>
  );
}

export default function DownloadSection() {
  return (
    <section
      id="download"
      style={{
        backgroundColor: "white",
        padding: "96px 48px",
      }}
    >
      <div
        style={{
          maxWidth: 560,
          margin: "0 auto",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        {/* Logo */}
        <Logo color="#1A7A4A" markSize={48} wordSize={28} gap={12} />

        {/* Heading */}
        <h2
          style={{
            fontFamily: "var(--font-fraunces), Georgia, serif",
            fontWeight: 700,
            fontSize: "clamp(36px, 5vw, 48px)",
            color: "#1C1C1E",
            margin: 0,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
          }}
        >
          Get Sungano
        </h2>

        {/* Sub */}
        <p
          style={{
            fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
            fontWeight: 400,
            fontSize: 18,
            color: "#6B7280",
            margin: 0,
            lineHeight: 1.55,
          }}
        >
          Available for Android. Free to download.
        </p>

        {/* CTA buttons */}
        <div
          style={{
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
            justifyContent: "center",
            marginTop: 8,
          }}
        >
          <a
            href="#"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
              fontWeight: 600,
              fontSize: 16,
              color: "white",
              backgroundColor: "#1A7A4A",
              padding: "14px 28px",
              borderRadius: 50,
              textDecoration: "none",
              transition: "transform 0.15s ease, box-shadow 0.15s ease",
              boxShadow: "0 4px 16px rgba(26,122,74,0.3)",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.transform = "scale(1.02)";
              el.style.boxShadow = "0 8px 24px rgba(26,122,74,0.4)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.transform = "scale(1)";
              el.style.boxShadow = "0 4px 16px rgba(26,122,74,0.3)";
            }}
          >
            <GooglePlayIcon />
            Download for Android
          </a>

          <a
            href="#"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
              fontWeight: 600,
              fontSize: 16,
              color: "#6B7280",
              backgroundColor: "#F3F4F6",
              padding: "14px 28px",
              borderRadius: 50,
              textDecoration: "none",
              transition: "background-color 0.15s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#E5E7EB";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#F3F4F6";
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22C6.48 22 2 17.52 2 12S6.48 2 12 2s10 4.48 10 10-4.48 10-10 10z" />
              <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
            </svg>
            Notify me for iOS
          </a>
        </div>

        {/* Tagline */}
        <p
          style={{
            fontFamily: "var(--font-fraunces), Georgia, serif",
            fontWeight: 400,
            fontStyle: "italic",
            fontSize: 16,
            color: "#9CA3AF",
            margin: "8px 0 0",
          }}
        >
          Sungano — Keep your word.
        </p>
      </div>
    </section>
  );
}
