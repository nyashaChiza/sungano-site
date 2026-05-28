import React from "react";

interface SunganoWordmarkProps {
  color?: string;
  size?: number;
}

export default function SunganoWordmark({
  color = "#1A7A4A",
  size = 24,
}: SunganoWordmarkProps) {
  return (
    <span
      style={{
        fontFamily: "var(--font-fraunces), Georgia, serif",
        fontWeight: 700,
        fontSize: size,
        color,
        letterSpacing: "-0.02em",
      }}
    >
      Sungano
    </span>
  );
}
