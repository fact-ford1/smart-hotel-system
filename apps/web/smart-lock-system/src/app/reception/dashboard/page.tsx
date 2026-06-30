"use client";

import { useEffect, useState, type CSSProperties } from "react";
import useAuthGuard from "@/hooks/useAuthGuard";
import { adminFetch } from "@/lib/adminFetch";
import Link from "next/link";

type BookingRecord = {
  _id: string;
  status?: string;
};

type RoomRecord = {
  _id: string;
  status?: string;
};

type ActivityLog = {
  _id: string;
  uid?: string;
  guestName?: string;
  roomNumber?: string;
  message?: string;
  createdAt?: string;
};

type ActivityStats = {
  actions: number;
  checkIns: number;
  checkOuts: number;
};

export default function ReceptionDashboard() {
  useAuthGuard("receptionist");

  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [rooms, setRooms] = useState<RoomRecord[]>([]);
  const [activityStats, setActivityStats] = useState<ActivityStats>({
    actions: 0,
    checkIns: 0,
    checkOuts: 0,
  });
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);

  async function loadData() {
    try {
      const [bookingsRes, roomsRes, activityRes] = await Promise.all([
        adminFetch("/bookings"),
        adminFetch("/admin/rooms"),
        adminFetch("/admin/reception/activity"),
      ]);

      if (bookingsRes?.ok) setBookings(bookingsRes.bookings || []);
      if (roomsRes?.ok) setRooms(roomsRes.rooms || []);
      if (activityRes?.ok) {
        setActivityStats(activityRes.stats || { actions: 0, checkIns: 0, checkOuts: 0 });
        setActivityLogs(activityRes.logs || []);
      }
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadData();
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const confirmed = bookings.filter((b) => b.status === "CONFIRMED").length;
  const checkedIn = bookings.filter((b) => b.status === "CHECKED_IN").length;
  const checkedOut = bookings.filter((b) => b.status === "CHECKED_OUT").length;
  const occupiedRooms = rooms.filter((room) => room.status === "OCCUPIED").length;
  const availableRooms = rooms.filter((room) => room.status === "AVAILABLE").length;

  return (
    <div style={{ display: "grid", gap: 20 }}>
      <section style={styles.heroCard}>
        <div>
          <p style={styles.eyebrow}>Operations overview</p>
          <h1 style={{ margin: 0, fontSize: 26 }}>Reception dashboard</h1>
          <p style={{ margin: "8px 0 0", color: "#64748b" }}>Monitor arrivals, room availability, and your own front desk activity.</p>
        </div>
        <Link href="/reception/occupancy" style={styles.primaryButton}>Open live occupancy board</Link>
      </section>

      <div style={styles.cardGrid}>
        <div style={styles.highlightCard}><h3>My Actions</h3><p>{activityStats.actions}</p></div>
        <div style={styles.highlightCard}><h3>My Check-Ins</h3><p>{activityStats.checkIns}</p></div>
        <div style={styles.highlightCard}><h3>My Check-Outs</h3><p>{activityStats.checkOuts}</p></div>
        <div style={styles.card}><h3>Confirmed</h3><p>{confirmed}</p></div>
        <div style={styles.card}><h3>Checked In</h3><p>{checkedIn}</p></div>
        <div style={styles.card}><h3>Checked Out</h3><p>{checkedOut}</p></div>
        <div style={styles.card}><h3>Available Rooms</h3><p>{availableRooms}</p></div>
        <div style={styles.card}><h3>Occupied Rooms</h3><p>{occupiedRooms}</p></div>
        <div style={styles.card}><h3>Active Bookings</h3><p>{bookings.length}</p></div>
      </div>

      <div style={styles.actionsGrid}>
        <Link href="/reception/checkin" style={styles.actionCard}>Check-In Queue</Link>
        <Link href="/reception/checkout" style={styles.actionCard}>Check-Out Queue</Link>
        <Link href="/reception/bookings" style={styles.actionCard}>Reservations</Link>
        <Link href="/reception/rooms" style={styles.actionCard}>Room Status</Link>
      </div>

      <section style={styles.activityPanel}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <div>
            <p style={styles.eyebrow}>My activity</p>
            <h2 style={{ margin: 0 }}>Recent front desk actions</h2>
          </div>
          <button onClick={() => void loadData()} style={styles.secondaryButton}>Refresh</button>
        </div>

        <div style={styles.activityList}>
          {activityLogs.length === 0 ? (
            <div style={styles.emptyState}>No check-in or check-out actions recorded for this receptionist yet.</div>
          ) : (
            activityLogs.map((log) => (
              <article key={log._id} style={styles.activityItem}>
                <div>
                  <strong>{log.message || "Reception activity"}</strong>
                  <div style={styles.activityMeta}>
                    Room {log.roomNumber || "Unknown"} - {log.guestName || "Unknown guest"}
                  </div>
                </div>
                <span style={styles.activityTime}>
                  {log.createdAt ? new Date(log.createdAt).toLocaleString() : ""}
                </span>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

const styles: Record<string, CSSProperties> = {
  heroCard: {
    background: "linear-gradient(135deg, #ffffff 0%, #f5f8ff 100%)",
    borderRadius: 20,
    padding: 24,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 12px 30px rgba(15, 23, 42, 0.08)",
  },
  eyebrow: { color: "#4169E1", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", fontSize: 12, marginBottom: 6 },
  primaryButton: { background: "#2563eb", color: "white", textDecoration: "none", padding: "10px 14px", borderRadius: 999, fontWeight: 700 },
  cardGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 },
  card: { background: "white", borderRadius: 16, padding: 18, boxShadow: "0 10px 20px rgba(15, 23, 42, 0.06)" },
  highlightCard: { background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 16, padding: 18, boxShadow: "0 10px 20px rgba(15, 23, 42, 0.06)" },
  actionsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 },
  actionCard: { background: "#0f172a", color: "white", textDecoration: "none", borderRadius: 16, padding: 18, fontWeight: 700 },
  activityPanel: { background: "white", borderRadius: 16, padding: 18, boxShadow: "0 10px 20px rgba(15, 23, 42, 0.06)" },
  secondaryButton: { border: "1px solid #cbd5e1", background: "white", color: "#0f172a", padding: "9px 12px", borderRadius: 999, cursor: "pointer", fontWeight: 700 },
  activityList: { display: "grid", gap: 10, marginTop: 16 },
  activityItem: { display: "flex", justifyContent: "space-between", gap: 12, padding: 12, border: "1px solid #e2e8f0", borderRadius: 12, background: "#f8fafc" },
  activityMeta: { color: "#64748b", marginTop: 4, fontSize: 13 },
  activityTime: { color: "#64748b", fontSize: 12, whiteSpace: "nowrap" },
  emptyState: { border: "1px dashed #cbd5e1", borderRadius: 12, padding: 14, color: "#64748b" },
};
