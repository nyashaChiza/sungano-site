"use client";

import React from "react";

interface FeatureCardProps {
  icon: string;
  title: string;
  body: string;
}

export default function FeatureCard({ icon, title, body }: FeatureCardProps) {
  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: 16,
        padding: "24px 22px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.transform = "translateY(-2px)";
        el.style.boxShadow = "0 8px 24px rgba(0,0,0,0.12)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.transform = "translateY(0)";
        el.style.boxShadow = "0 2px 8px rgba(0,0,0,0.06)";
      }}
    >
      <div style={{ fontSize: 32, marginBottom: 14, lineHeight: 1 }}>{icon}</div>
      <h3
        style={{
          fontFamily: "var(--font-fraunces), Georgia, serif",
          fontWeight: 600,
          fontSize: 18,
          color: "#1C1C1E",
          margin: "0 0 8px",
          lineHeight: 1.2,
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
          fontWeight: 400,
          fontSize: 14,
          color: "#6B7280",
          margin: 0,
          lineHeight: 1.6,
        }}
      >
        {body}
      </p>
    </div>
  );
}
