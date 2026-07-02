"use client";

import { adminThemeStyles, useAdminTheme } from "@/hooks/useAdminTheme";

export default function ReportPage() {
  const theme = useAdminTheme();
  const tokens = adminThemeStyles(theme);

  return (
    <div style={{ minHeight: "100vh", padding: 24, ...tokens.page }}>
      <section style={{ borderRadius: 8, padding: 20, ...tokens.surface }}>
        <p style={{ margin: "0 0 6px", color: "#4169e1", fontWeight: 800, textTransform: "uppercase", fontSize: 12 }}>
          Reports
        </p>
        <h1 style={{ margin: 0 }}>Report center</h1>
        <p style={{ margin: "8px 0 0", ...tokens.muted }}>Payment, booking, and room reports will appear here.</p>
      </section>
    </div>
  );
}
