import React from "react";

interface SunganoMarkProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export default function SunganoMark({
  size = 48,
  color = "#1A7A4A",
  strokeWidth = 3.5,
}: SunganoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="50"
        cy="35"
        r="22"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        fill="none"
      />
      <circle
        cx="33.5"
        cy="61"
        r="22"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        fill="none"
      />
      <circle
        cx="66.5"
        cy="61"
        r="22"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
