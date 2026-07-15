"use client";

import { useState } from "react";

const quickActions = [
  { title: "Room issue", detail: "Handle maintenance or room readiness problems." },
  { title: "Check-in delay", detail: "Escalate arrivals waiting for room access." },
  { title: "Billing concern", detail: "Assist with payment confirmation or settlement questions." },
  { title: "Guest request", detail: "Coordinate extra amenities or special service needs." },
];

export default function SupportPage() {
  const [selected, setSelected] = useState(quickActions[0].title);

  return (
    <div style={styles.page}>
      <section style={styles.hero}>
        <div>
          <p style={styles.eyebrow}>Support</p>
          <h1 style={styles.title}>Front-desk support</h1>
          <p style={styles.subtitle}>Respond quickly to guest needs and escalate operational issues from a single panel.</p>
        </div>
      </section>

      <div style={styles.grid}>
        <section style={styles.card}>
          <h3 style={styles.cardTitle}>Support queue</h3>
          <div style={styles.list}>
            {quickActions.map((item) => (
              <button key={item.title} onClick={() => setSelected(item.title)} style={{ ...styles.item, ...(selected === item.title ? styles.itemActive : {}) }}>
                <strong>{item.title}</strong>
                <span style={styles.itemText}>{item.detail}</span>
              </button>
            ))}
          </div>
        </section>

        <section style={styles.card}>
          <h3 style={styles.cardTitle}>Escalation view</h3>
          <p style={styles.helper}>Selected issue: <strong>{selected}</strong></p>
          <div style={styles.panel}>
            <p style={styles.helper}>Assign priority, notify housekeeping, engineering, or management, and track the resolution status.</p>
            <div style={styles.actions}>
              <button style={styles.primaryBtn}>Escalate now</button>
              <button style={styles.ghostBtn}>Call supervisor</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

const styles: Record<string, any> = {
  page: { display: "grid", gap: 16 },
  hero: { background: "white", borderRadius: 20, padding: 20, boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)" },
  eyebrow: { color: "#4169E1", fontWeight: 700, margin: 0, letterSpacing: "0.16em", textTransform: "uppercase", fontSize: 12 },
  title: { margin: "4px 0 4px", fontSize: 24 },
  subtitle: { margin: 0, color: "#64748b", maxWidth: 600 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 },
  card: { background: "white", borderRadius: 18, padding: 18, boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)", display: "grid", gap: 12 },
  cardTitle: { margin: 0, fontSize: 18 },
  list: { display: "grid", gap: 10 },
  item: { borderWidth: 1, borderStyle: "solid", borderColor: "#e2e8f0", borderRadius: 12, padding: 12, textAlign: "left", background: "#fbfdff", cursor: "pointer", display: "grid", gap: 4 },
  itemActive: { borderColor: "#4169E1", background: "#f2f7ff" },
  itemText: { color: "#64748b", fontSize: 13 },
  helper: { margin: 0, color: "#64748b" },
  panel: { borderWidth: 1, borderStyle: "solid", borderColor: "#e2e8f0", borderRadius: 14, padding: 14, display: "grid", gap: 10 },
  actions: { display: "flex", gap: 10, flexWrap: "wrap" },
  primaryBtn: { border: "none", background: "#2563eb", color: "white", padding: "8px 12px", borderRadius: 10, cursor: "pointer" },
  ghostBtn: { border: "1px solid #cbd5e1", background: "white", color: "#0f172a", padding: "8px 12px", borderRadius: 10, cursor: "pointer" },
};
