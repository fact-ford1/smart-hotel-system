"use client";

import { useEffect, useMemo, useState } from "react";
import { adminFetch } from "@/lib/adminFetch";

type BookingRecord = {
  _id: string;
  status?: string;
  checkInAt?: string;
  checkOutAt?: string;
  amount?: number;
  paymentStatus?: string;
  roomId?: {
    roomNumber?: string | number;
  };
};

export default function ReportsPage() {
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const res = await adminFetch("/bookings");
      if (res?.ok) {
        setBookings(res.bookings || []);
      }
      setLoading(false);
    }

    void load();
  }, []);

  const summary = useMemo(() => {
    const confirmed = bookings.filter((b) => b.status === "CONFIRMED").length;
    const checkedIn = bookings.filter((b) => b.status === "CHECKED_IN").length;
    const checkedOut = bookings.filter((b) => b.status === "CHECKED_OUT").length;
    const paid = bookings.filter((b) => b.paymentStatus === "PAID").length;
    const revenue = bookings.reduce((sum, b) => sum + Number(b.amount || 0), 0);
    const occupancy = bookings.length ? Math.round((checkedIn / bookings.length) * 100) : 0;

    return { confirmed, checkedIn, checkedOut, paid, revenue, occupancy };
  }, [bookings]);

  return (
    <div style={styles.page}>
      <section style={styles.hero}>
        <div>
          <p style={styles.eyebrow}>Reports</p>
          <h1 style={styles.title}>Operational reports</h1>
          <p style={styles.subtitle}>Daily, weekly, and occupancy insights for the front desk team.</p>
        </div>
        <div style={styles.statsGrid}>
          <div style={styles.statCard}><strong>{summary.confirmed}</strong><span>Confirmed</span></div>
          <div style={styles.statCard}><strong>{summary.checkedIn}</strong><span>Checked in</span></div>
          <div style={styles.statCard}><strong>{summary.checkedOut}</strong><span>Completed</span></div>
          <div style={styles.statCard}><strong>{summary.occupancy}%</strong><span>Occupancy</span></div>
        </div>
      </section>

      <section style={styles.grid}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Revenue snapshot</h3>
          <p style={styles.metric}>GH¢{summary.revenue.toFixed(2)}</p>
          <p style={styles.helper}>Total booking value currently in the system.</p>
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Payments settled</h3>
          <p style={styles.metric}>{summary.paid}</p>
          <p style={styles.helper}>Bookings marked as paid.</p>
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Daily arrival outlook</h3>
          <p style={styles.metric}>{summary.confirmed}</p>
          <p style={styles.helper}>Reservations awaiting arrival today.</p>
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Current occupancy</h3>
          <p style={styles.metric}>{summary.checkedIn}</p>
          <p style={styles.helper}>Guests currently checked in.</p>
        </div>
      </section>

      <section style={styles.card}>
        <h3 style={styles.cardTitle}>Recent reservations</h3>
        {loading ? (
          <p style={styles.helper}>Loading reservation data…</p>
        ) : bookings.length === 0 ? (
          <p style={styles.helper}>No reservations available.</p>
        ) : (
          <div style={styles.table}>
            {bookings.slice(0, 8).map((booking) => (
              <div key={booking._id} style={styles.row}>
                <span>Room {booking.roomId?.roomNumber || "—"}</span>
                <span>{booking.status || "—"}</span>
                <span>{booking.paymentStatus || "—"}</span>
                <span>GH¢{Number(booking.amount || 0).toFixed(2)}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

const styles: Record<string, any> = {
  page: { display: "grid", gap: 16 },
  hero: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, background: "white", borderRadius: 20, padding: 20, boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)" },
  eyebrow: { color: "#4169E1", fontWeight: 700, margin: 0, letterSpacing: "0.16em", textTransform: "uppercase", fontSize: 12 },
  title: { margin: "4px 0 4px", fontSize: 24 },
  subtitle: { margin: 0, color: "#64748b", maxWidth: 560 },
  statsGrid: { display: "flex", gap: 10, flexWrap: "wrap" },
  statCard: { minWidth: 110, background: "#f8fbff", borderRadius: 14, padding: "10px 12px", display: "flex", flexDirection: "column", gap: 4, color: "#0f172a" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 },
  card: { background: "white", borderRadius: 18, padding: 18, boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)" },
  cardTitle: { margin: "0 0 8px", fontSize: 16 },
  metric: { fontSize: 28, fontWeight: 800, margin: "0 0 6px", color: "#0f172a" },
  helper: { margin: 0, color: "#64748b" },
  table: { display: "grid", gap: 8 },
  row: { display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr 1fr", gap: 8, padding: "10px 0", borderBottom: "1px solid #eef2f7", color: "#334155" },
};
