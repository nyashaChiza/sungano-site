import React from "react";
import SunganoMark from "./SunganoMark";
import SunganoWordmark from "./SunganoWordmark";

interface LogoProps {
  color?: string;
  markSize?: number;
  wordSize?: number;
  gap?: number;
}

export default function Logo({
  color = "#1A7A4A",
  markSize = 36,
  wordSize = 22,
  gap = 10,
}: LogoProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap,
      }}
    >
      <SunganoMark size={markSize} color={color} />
      <SunganoWordmark color={color} size={wordSize} />
    </div>
  );
}
