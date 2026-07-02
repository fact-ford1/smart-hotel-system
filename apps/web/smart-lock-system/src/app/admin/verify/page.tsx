"use client";

import { adminThemeStyles, useAdminTheme } from "@/hooks/useAdminTheme";

export default function VerifyPage() {
  const theme = useAdminTheme();
  const tokens = adminThemeStyles(theme);

  return (
    <div style={{ minHeight: "100vh", padding: 24, ...tokens.page }}>
      <section style={{ borderRadius: 8, padding: 20, ...tokens.surface }}>
        <p style={{ margin: "0 0 6px", color: "#4169e1", fontWeight: 800, textTransform: "uppercase", fontSize: 12 }}>
          Verification
        </p>
        <h1 style={{ margin: 0 }}>Access verification</h1>
        <p style={{ margin: "8px 0 0", ...tokens.muted }}>RFID and booking verification tools will appear here.</p>
      </section>
    </div>
  );
}
