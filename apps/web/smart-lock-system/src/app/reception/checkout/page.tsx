"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminFetch";
import toast from "react-hot-toast";

export default function CheckOutPage() {
  const [bookings, setBookings] = useState<any[]>([]);

  async function loadBookings() {
    const res = await adminFetch("/bookings");
    if (res?.ok) setBookings(res.bookings || []);
  }

  useEffect(() => {
    void loadBookings();
  }, []);

  async function handleCheckout(bookingId: string) {
    const res = await adminFetch(`/checkout/${bookingId}`, { method: "POST" });

    if (res?.ok) {
      toast.success("Check-out completed");
      await loadBookings();
    } else {
      toast.error(res?.message || "Check-out failed");
    }
  }

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={styles.hero}>
        <div>
          <p style={styles.eyebrow}>Departure control</p>
          <h1 style={{ margin: 0 }}>Check-out queue</h1>
          <p style={{ margin: "6px 0 0", color: "#64748b" }}>Release rooms and complete departures from a single action panel.</p>
        </div>
      </div>

      {bookings.filter((b) => b.status === "CHECKED_IN").length === 0 ? (
        <div style={styles.card}>No guests are currently checked in.</div>
      ) : (
        bookings.filter((b) => b.status === "CHECKED_IN").map((b) => (
          <div key={b._id} style={styles.card}>
            <div>
              <strong>{b.guestId?.fullName || "Guest"}</strong>
              <div style={styles.meta}>Room {b.roomId?.roomNumber || "—"}</div>
              <div style={styles.meta}>Status: {b.status}</div>
            </div>
            <button onClick={() => void handleCheckout(b._id)} style={styles.secondaryBtn}>Check Out</button>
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
  secondaryBtn: { border: "none", background: "#ef4444", color: "white", padding: "8px 12px", borderRadius: 10, cursor: "pointer" },
};