"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminFetch";
import { socket } from "@/lib/socket";

export default function BookingsPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ---------------- LOAD BOOKINGS ----------------
  async function load() {
    try {
      setLoading(true);
      setError(null);

      const res = await adminFetch("/bookings");

      if (res?.ok) {
        setBookings(res.bookings || []);
      } else {
        setError(res?.message || "Failed to load bookings");
        setBookings([]);
      }
    } catch {
      setError("Server error while fetching bookings");
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }

  // ---------------- INIT + SOCKET ----------------
  useEffect(() => {
    load();

    // 🔴 REAL TIME LISTENER
    socket.on("booking-updated", (data) => {
      console.log("LIVE UPDATE:", data);

      if (data.type === "NEW_BOOKING") {
        setBookings((prev) => [data.booking, ...prev]);
      }

      if (data.type === "CHECK_IN" || data.type === "CHECK_OUT") {
        load(); // refresh safest approach
      }
    });

    return () => {
      socket.off("booking-updated");
    };
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>🏨 Live Bookings Dashboard</h1>
        <p style={styles.subtitle}>
          Real-time hotel reservation system
        </p>
      </div>

      {/* STATES */}
      {loading && <p style={styles.info}>Loading bookings...</p>}
      {error && <p style={styles.error}>{error}</p>}

      {/* GRID */}
      <div style={styles.grid}>
        {bookings.map((b) => (
          <div key={b._id} style={styles.card}>
            <div style={styles.topRow}>
              <b>Room {b.roomId?.roomNumber}</b>

              <span
                style={{
                  ...styles.badge,
                  background:
                    b.status === "CONFIRMED"
                      ? "#2563eb"
                      : b.status === "CHECKED_IN"
                      ? "#16a34a"
                      : "#6b7280",
                }}
              >
                {b.status}
              </span>
            </div>

            <p style={styles.text}>👤 {b.guestId?.fullName}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================= UI ================= */

const styles: any = {
  page: {
    padding: 24,
    minHeight: "100vh",
    background: "linear-gradient(135deg,#0b1220,#111827)",
    color: "white",
  },

  header: {
    marginBottom: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
  },

  subtitle: {
    opacity: 0.7,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: 12,
    marginTop: 20,
  },

  card: {
    background: "#111827",
    padding: 15,
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.05)",
  },

  topRow: {
    display: "flex",
    justifyContent: "space-between",
  },

  badge: {
    padding: "4px 8px",
    borderRadius: 6,
    fontSize: 11,
    color: "white",
  },

  text: {
    marginTop: 8,
    opacity: 0.8,
  },

  error: {
    color: "#ff6b6b",
  },

  info: {
    opacity: 0.7,
  },
};