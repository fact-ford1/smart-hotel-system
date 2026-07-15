"use client";

import { useEffect, useState } from "react";

type ProfileData = {
  fullName?: string;
  firstName?: string;
  surname?: string;
  email?: string;
  phone?: string;
  role?: string;
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<ProfileData>({});

  useEffect(() => {
    try {
      const storedUser = window.localStorage.getItem("user");
      if (storedUser) {
        const parsed = JSON.parse(storedUser) as ProfileData;
        setProfile(parsed);
      }
    } catch (error) {
      console.error("Failed to read receptionist profile", error);
    }
  }, []);

  const displayName = profile.fullName || [profile.firstName, profile.surname].filter(Boolean).join(" ") || "Receptionist";
  const roleLabel = profile.role === "admin" ? "Admin" : profile.role === "receptionist" ? "Receptionist" : "Staff";

  return (
    <div style={styles.page}>
      <section style={styles.hero}>
        <div>
          <p style={styles.eyebrow}>Profile</p>
          <h1 style={styles.title}>Reception profile</h1>
          <p style={styles.subtitle}>Your assigned receptionist account details and active front-desk preferences.</p>
        </div>
      </section>

      <div style={styles.grid}>
        <section style={styles.card}>
          <h3 style={styles.cardTitle}>Staff details</h3>
          <div style={styles.infoRow}><strong>Name:</strong><span>{displayName}</span></div>
          <div style={styles.infoRow}><strong>Role:</strong><span>{roleLabel}</span></div>
          <div style={styles.infoRow}><strong>Email:</strong><span>{profile.email || "Not provided"}</span></div>
          <div style={styles.infoRow}><strong>Phone:</strong><span>{profile.phone || "Not provided"}</span></div>
        </section>

        <section style={styles.card}>
          <h3 style={styles.cardTitle}>Preferences</h3>
          <div style={styles.infoRow}><strong>Account status:</strong><span>Signed in</span></div>
          <div style={styles.infoRow}><strong>Assigned desk:</strong><span>Front desk operations</span></div>
          <div style={styles.infoRow}><strong>Quick actions:</strong><span>Check-in, payments, support</span></div>
          <div style={styles.actions}>
            <button style={styles.primaryBtn}>Update profile</button>
            <button style={styles.ghostBtn}>Change availability</button>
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
  infoRow: { display: "flex", justifyContent: "space-between", gap: 12, padding: "8px 0", borderBottom: "1px solid #eef2f7", color: "#334155" },
  actions: { display: "flex", gap: 10, flexWrap: "wrap", marginTop: 4 },
  primaryBtn: { border: "none", background: "#2563eb", color: "white", padding: "8px 12px", borderRadius: 10, cursor: "pointer" },
  ghostBtn: { border: "1px solid #cbd5e1", background: "white", color: "#0f172a", padding: "8px 12px", borderRadius: 10, cursor: "pointer" },
};
