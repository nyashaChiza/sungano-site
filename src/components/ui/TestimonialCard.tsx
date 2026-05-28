import React from "react";

interface TestimonialCardProps {
  quote: string;
  name: string;
  location: string;
}

export default function TestimonialCard({ quote, name, location }: TestimonialCardProps) {
  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: 16,
        padding: "28px 24px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        maxWidth: 480,
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-fraunces), Georgia, serif",
          fontWeight: 700,
          fontStyle: "italic",
          fontSize: 18,
          color: "#1C1C1E",
          margin: "0 0 16px",
          lineHeight: 1.5,
        }}
      >
        &ldquo;{quote}&rdquo;
      </p>
      <div
        style={{
          fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
          fontSize: 14,
          color: "#6B7280",
          fontWeight: 500,
        }}
      >
        {name} · {location}
      </div>
    </div>
  );
}
