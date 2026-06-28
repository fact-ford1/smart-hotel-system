"use client";

import type { InputHTMLAttributes, ReactNode } from "react";
import { styles } from "../styles";

type GlassInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  icon?: ReactNode;
};

export default function GlassInput({
  label,
  error,
  icon,
  style,
  ...props
}: GlassInputProps) {
  return (
    <div style={styles.inputWrap}>
      {label ? <label style={styles.label}>{label}</label> : null}
      <div style={{ position: "relative" }}>
        {icon ? (
          <span
            style={{
              position: "absolute",
              left: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "#64748b",
              display: "flex",
              alignItems: "center",
            }}
          >
            {icon}
          </span>
        ) : null}
        <input
          {...props}
          style={{
            ...styles.input,
            ...(icon ? { paddingLeft: "42px" } : {}),
            ...(error ? styles.inputError : {}),
            ...(style as object),
          }}
        />
      </div>
      {error ? <span style={styles.errorText}>{error}</span> : null}
    </div>
  );
}
