"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminFetch";
import toast from "react-hot-toast";

export default function CheckInPage() {
  const [bookings, setBookings] = useState<any[]>([]);

  async function loadBookings() {
    const res = await adminFetch("/bookings");
    if (res?.ok) setBookings(res.bookings || []);
  }

  useEffect(() => {
    void loadBookings();
  }, []);

  async function handleCheckIn(bookingId: string) {
    const res = await adminFetch(`/checkin/${bookingId}`, { method: "POST" });

    if (res?.ok) {
      toast.success("Check-in completed");
      await loadBookings();
    } else {
      toast.error(res?.message || "Check-in failed");
    }
  }

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={styles.hero}>
        <div>
          <p style={styles.eyebrow}>Arrival control</p>
          <h1 style={{ margin: 0 }}>Check-in queue</h1>
          <p style={{ margin: "6px 0 0", color: "#64748b" }}>Confirm bookings and complete arrivals directly from this panel.</p>
        </div>
      </div>

      {bookings.filter((b) => b.status === "CONFIRMED").length === 0 ? (
        <div style={styles.card}>No guests are waiting for check-in.</div>
      ) : (
        bookings.filter((b) => b.status === "CONFIRMED").map((b) => (
          <div key={b._id} style={styles.card}>
            <div>
              <strong>{b.guestId?.fullName || "Guest"}</strong>
              <div style={styles.meta}>Room {b.roomId?.roomNumber || "—"}</div>
              <div style={styles.meta}>Status: {b.status}</div>
            </div>
            <button onClick={() => void handleCheckIn(b._id)} style={styles.primaryBtn}>Check In</button>
          </div>
        ))
      )}
    </div>
  );
}

const styles: Record<string, any> = {
  hero: { background: "white", borderRadius: 18, padding: 20, boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)" },
  eyebrow: { color: "#4169E1", fontWeight: 700, margin: 0, letterSpacing: "0.16em", textTransform: "uppercase", fontSize: 12 },
  card: { background: "white", borderRadius: 18, padding: 18, boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)", display: "flex", justifyContent: "space-between", alignItems: "center" },
  meta: { color: "#64748b", fontSize: 13, marginTop: 4 },
  primaryBtn: { border: "none", background: "#2563eb", color: "white", padding: "8px 12px", borderRadius: 10, cursor: "pointer" },
};