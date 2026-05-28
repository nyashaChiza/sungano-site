"use client";

import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

const sizeStyles: Record<string, React.CSSProperties> = {
  sm: {
    padding: "8px 18px",
    fontSize: 14,
  },
  md: {
    padding: "12px 24px",
    fontSize: 15,
  },
  lg: {
    padding: "14px 28px",
    fontSize: 16,
  },
};

const variantStyles: Record<string, React.CSSProperties> = {
  primary: {
    backgroundColor: "#1A7A4A",
    color: "#ffffff",
    border: "none",
  },
  secondary: {
    backgroundColor: "transparent",
    color: "#1A7A4A",
    border: "2px solid #1A7A4A",
  },
  ghost: {
    backgroundColor: "transparent",
    color: "#6B7280",
    border: "none",
  },
};

export default function Button({
  variant = "primary",
  size = "md",
  children,
  style,
  ...props
}: ButtonProps) {
  return (
    <button
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        borderRadius: 50,
        fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
        fontWeight: 600,
        cursor: "pointer",
        transition: "transform 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease",
        outline: "none",
        textDecoration: "none",
        ...sizeStyles[size],
        ...variantStyles[variant],
        ...style,
      }}
      onMouseEnter={(e) => {
        if (variant === "primary") {
          (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)";
        }
        props.onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
        props.onMouseLeave?.(e);
      }}
      {...props}
    >
      {children}
    </button>
  );
}
