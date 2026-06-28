"use client";

import { useEffect, useState, useRef } from "react";
import { adminFetch } from "@/lib/adminFetch";

type Booking = {
  _id: string;
  status: string;
  roomId?: { roomNumber?: string };
  guestId?: { fullName?: string };
};

export default function AdminTagsPage() {
  const [uid, setUid] = useState("");
  const [bookingId, setBookingId] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const mounted = useRef(true);

  // ✅ prevent state updates after unmount
  useEffect(() => {
    mounted.current = true;

    return () => {
      mounted.current = false;
    };
  }, []);

  // ---------------- LOAD BOOKINGS ----------------
  async function loadBookings() {
    try {
      const data = await adminFetch("/admin/bookings");

      // 🔐 safety checks
      if (!data || !data.ok) return;

      if (mounted.current) {
        setBookings(data.bookings || []);
      }
    } catch (err) {
      console.error("Load bookings error:", err);
    }
  }

  useEffect(() => {
    loadBookings();
  }, []);

  // ---------------- ASSIGN TAG ----------------
  async function assign() {
    setMsg(null);

    if (!uid || !bookingId) {
      setMsg("Please enter UID and select a booking.");
      return;
    }

    setLoading(true);

    try {
      const data = await adminFetch("/admin/tags/assign", {
        method: "POST",
        body: JSON.stringify({
          uid,
          bookingId,
        }),
      });

      // ✅ safe guard
      if (!data || !data.ok) {
        throw new Error(data?.message || "Assignment failed");
      }

      setMsg(`✅ UID ${data.tag.uid} assigned successfully`);

      setUid("");
      setBookingId("");

      loadBookings(); // refresh
    } catch (e: any) {
      setMsg(`❌ ${e.message}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.wrapper}>
      {/* LEFT */}
      <div style={styles.left}>
        <h1 style={styles.title}>🔐 RFID Tag Assignment</h1>
        <p style={styles.subtitle}>
          Assign RFID tags to guest bookings in real time
        </p>

        <div style={styles.card}>
          <label style={styles.label}>RFID UID</label>
          <input
            style={styles.input}
            value={uid}
            onChange={(e) => setUid(e.target.value)}
            placeholder="Enter UID"
          />

          <label style={styles.label}>Booking</label>
          <select
            style={styles.select}
            value={bookingId}
            onChange={(e) => setBookingId(e.target.value)}
          >
            <option value="">Select booking...</option>

            {bookings.map((b) => (
              <option key={b._id} value={b._id}>
                Room {b.roomId?.roomNumber} — {b.guestId?.fullName} (
                {b.status})
              </option>
            ))}
          </select>

          <button
            onClick={assign}
            disabled={loading}
            style={{
              ...styles.button,
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? "Assigning..." : "Assign Tag"}
          </button>

          {msg && <div style={styles.message}>{msg}</div>}
        </div>
      </div>

      {/* RIGHT */}
      <div style={styles.right}>
        <h2 style={styles.sectionTitle}>📋 Live Bookings</h2>

        <div style={styles.bookingList}>
          {bookings.map((b) => (
            <div key={b._id} style={styles.bookingCard}>
              <div style={styles.row}>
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

              <p>👤 {b.guestId?.fullName || "Walk-in Guest"}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles: any = {
  wrapper: {
    display: "flex",
    minHeight: "100vh",
    background: "linear-gradient(135deg,#0b1220,#111827)",
    color: "white",
  },

  left: { flex: 1, padding: 30 },
  right: {
    flex: 1,
    padding: 30,
    borderLeft: "1px solid rgba(255,255,255,0.1)",
  },

  title: { fontSize: 28 },
  subtitle: { opacity: 0.7, marginBottom: 20 },

  card: {
    background: "#111827",
    padding: 20,
    borderRadius: 12,
  },

  label: { fontSize: 12, opacity: 0.7 },

  input: {
    width: "100%",
    padding: 12,
    margin: "6px 0 12px",
    borderRadius: 8,
    border: "none",
  },

  select: {
    width: "100%",
    padding: 12,
    margin: "6px 0 12px",
    borderRadius: 8,
    background:"#000"
  },

  button: {
    width: "100%",
    padding: 12,
    background: "linear-gradient(90deg,#2563eb,#0ea5e9)",
    border: "none",
    borderRadius: 10,
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },

  message: {
    marginTop: 10,
    padding: 10,
    background: "#1f2937",
    borderRadius: 8,
  },

  bookingList: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },

  bookingCard: {
    background: "#111827",
    padding: 15,
    borderRadius: 10,
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
  },

  badge: {
    padding: "4px 8px",
    borderRadius: 6,
    fontSize: 11,
  },
};