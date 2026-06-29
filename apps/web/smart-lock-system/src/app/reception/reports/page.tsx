"use client";

export default function ReportsPage() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={styles.hero}>
        <div>
          <p style={styles.eyebrow}>Reports</p>
          <h1 style={{ margin: 0 }}>Operational reports</h1>
        </div>
      </div>
      <div style={styles.card}>Daily, weekly, and occupancy reports will be shown here.</div>
    </div>
  );
}

const styles: Record<string, any> = {
  hero: { background: "white", borderRadius: 18, padding: 20, boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)" },
  eyebrow: { color: "#4169E1", fontWeight: 700, margin: 0, letterSpacing: "0.16em", textTransform: "uppercase", fontSize: 12 },
  card: { background: "white", borderRadius: 18, padding: 18, boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)" },
};
