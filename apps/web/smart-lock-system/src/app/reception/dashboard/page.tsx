"use client";

import { useEffect, useState } from "react";
import useAuthGuard from "@/hooks/useAuthGuard";
import { adminFetch } from "@/lib/adminFetch";
import Link from "next/link";

export default function ReceptionDashboard() {
  useAuthGuard("receptionist");

  const [bookings, setBookings] = useState<any[]>([]);
  const [rooms, setRooms] = useState<any[]>([]);

  async function loadData() {
    try {
      const [bookingsRes, roomsRes] = await Promise.all([
        adminFetch("/bookings"),
        adminFetch("/admin/rooms"),
      ]);

      if (bookingsRes?.ok) setBookings(bookingsRes.bookings || []);
      if (roomsRes?.ok) setRooms(roomsRes.rooms || []);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    void loadData();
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
          <p style={{ margin: "8px 0 0", color: "#64748b" }}>Monitor arrivals, room availability, and guest movement in one place.</p>
        </div>
        <Link href="/reception/occupancy" style={styles.primaryButton}>Open live occupancy board</Link>
      </section>

      <div style={styles.cardGrid}>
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
    </div>
  );
}

const styles: Record<string, any> = {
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
  actionsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 },
  actionCard: { background: "#0f172a", color: "white", textDecoration: "none", borderRadius: 16, padding: 18, fontWeight: 700 },
};