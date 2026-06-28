"use client";

import type { ButtonHTMLAttributes } from "react";
import { styles } from "../styles";

type GlassButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export default function GlassButton({
  variant = "primary",
  style,
  children,
  ...props
}: GlassButtonProps) {
  return (
    <button
      {...props}
      style={{
        ...(variant === "primary" ? styles.button : styles.buttonSecondary),
        ...(style as object),
      }}
    >
      {children}
    </button>
  );
}
