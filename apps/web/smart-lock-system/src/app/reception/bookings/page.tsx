"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminFetch";
import toast from "react-hot-toast";

export default function ReceptionBookings() {
  const [bookings, setBookings] = useState<any[]>([]);

  async function load() {
    const res = await adminFetch("/bookings");
    if (res?.ok) setBookings(res.bookings || []);
  }

  useEffect(() => {
    void load();
  }, []);

  async function checkIn(id: string) {
    const res = await adminFetch(`/checkin/${id}`, { method: "POST" });
    if (res?.ok) {
      toast.success("Check-in completed");
      await load();
    } else {
      toast.error(res?.message || "Check-in failed");
    }
  }

  async function checkOut(id: string) {
    const res = await adminFetch(`/checkout/${id}`, { method: "POST" });
    if (res?.ok) {
      toast.success("Check-out completed");
      await load();
    } else {
      toast.error(res?.message || "Check-out failed");
    }
  }

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={styles.hero}>
        <div>
          <p style={styles.eyebrow}>Reservation control</p>
          <h1 style={{ margin: 0 }}>Reservation center</h1>
        </div>
      </div>

      {bookings.map((b) => (
        <div key={b._id} style={styles.card}>
          <div>
            <strong>{b.guestId?.fullName || "Guest"}</strong>
            <div style={styles.meta}>Room {b.roomId?.roomNumber || "—"}</div>
            <div style={styles.meta}>Status: {b.status}</div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            {b.status === "CONFIRMED" && (
              <button onClick={() => void checkIn(b._id)} style={styles.primaryBtn}>Check In</button>
            )}
            {b.status === "CHECKED_IN" && (
              <button onClick={() => void checkOut(b._id)} style={styles.secondaryBtn}>Check Out</button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

const styles: Record<string, any> = {
  hero: { background: "white", borderRadius: 18, padding: 20, boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)" },
  eyebrow: { color: "#4169E1", fontWeight: 700, margin: 0, letterSpacing: "0.16em", textTransform: "uppercase", fontSize: 12 },
  card: { background: "white", borderRadius: 18, padding: 18, boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)", display: "flex", justifyContent: "space-between", alignItems: "center" },
  meta: { color: "#64748b", fontSize: 13, marginTop: 4 },
  primaryBtn: { border: "none", background: "#2563eb", color: "white", padding: "8px 12px", borderRadius: 10, cursor: "pointer" },
  secondaryBtn: { border: "none", background: "#ef4444", color: "white", padding: "8px 12px", borderRadius: 10, cursor: "pointer" },
};