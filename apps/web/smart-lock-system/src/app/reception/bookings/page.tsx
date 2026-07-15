"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { adminFetch } from "@/lib/adminFetch";
import toast from "react-hot-toast";

type BookingRecord = {
  _id: string;
  bookingId?: string;
  status: string;
  paymentStatus?: string;
  checkInAt?: string;
  checkOutAt?: string;
  guestId?: {
    fullName?: string;
    phone?: string;
  };
  roomId?: {
    roomNumber?: string | number;
    type?: string;
  };
};

export default function ReceptionBookings() {
  const router = useRouter();
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    const res = await adminFetch("/bookings");
    if (res?.ok) {
      setBookings(res.bookings || []);
    }
    setLoading(false);
  }

  useEffect(() => {
    void load();
  }, []);

  const summary = useMemo(() => {
    const confirmed = bookings.filter((b) => b.status === "CONFIRMED").length;
    const checkedIn = bookings.filter((b) => b.status === "CHECKED_IN").length;
    const completed = bookings.filter((b) => b.status === "CHECKED_OUT").length;
    return { confirmed, checkedIn, completed };
  }, [bookings]);

  async function checkIn(id: string) {
    setBusyId(id);
    const res = await adminFetch(`/checkin/${id}`, { method: "POST" });
    setBusyId(null);
    if (res?.ok) {
      toast.success("Check-in completed");
      await load();
    } else {
      toast.error(res?.message || "Check-in failed");
    }
  }

  async function checkOut(id: string) {
    setBusyId(id);
    const res = await adminFetch(`/checkout/${id}`, { method: "POST" });
    setBusyId(null);
    if (res?.ok) {
      toast.success("Check-out completed");
      await load();
    } else {
      toast.error(res?.message || "Check-out failed");
    }
  }

  return (
    <div style={styles.page}>
      <section style={styles.hero}>
        <div>
          <p style={styles.eyebrow}>Reservation control</p>
          <h1 style={styles.title}>Reservation center</h1>
          <p style={styles.subtitle}>
            Manage arrivals, departures, and room readiness from one front-desk view.
          </p>
        </div>
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <strong>{summary.confirmed}</strong>
            <span>Awaiting arrival</span>
          </div>
          <div style={styles.statCard}>
            <strong>{summary.checkedIn}</strong>
            <span>Currently checked in</span>
          </div>
          <div style={styles.statCard}>
            <strong>{summary.completed}</strong>
            <span>Completed stays</span>
          </div>
        </div>
      </section>

      {loading ? (
        <div style={styles.emptyState}>Loading reservations…</div>
      ) : bookings.length === 0 ? (
        <div style={styles.emptyState}>No reservations found for the current period.</div>
      ) : (
        <div style={styles.list}>
          {bookings.map((b) => (
            <article key={b._id} style={styles.card}>
              <div style={styles.cardMain}>
                <div>
                  <div style={styles.cardTitle}>{b.guestId?.fullName || "Guest"}</div>
                  <div style={styles.meta}>Room {b.roomId?.roomNumber || "—"}</div>
                  <div style={styles.meta}>Booking ID: {b.bookingId || b._id}</div>
                  <div style={styles.meta}>
                    Stay: {b.checkInAt ? new Date(b.checkInAt).toLocaleDateString() : "—"} → {b.checkOutAt ? new Date(b.checkOutAt).toLocaleDateString() : "—"}
                  </div>
                  <div style={styles.meta}>Payment: {b.paymentStatus || "—"}</div>
                </div>
                <span style={styles.badge}>{b.status}</span>
              </div>

              <div style={styles.actions}>
                {b.status === "CONFIRMED" && (
                  <button onClick={() => void checkIn(b._id)} disabled={busyId === b._id} style={styles.primaryBtn}>
                    {busyId === b._id ? "Working..." : "Check In"}
                  </button>
                )}
                {b.status === "CHECKED_IN" && (
                  <button onClick={() => void checkOut(b._id)} disabled={busyId === b._id} style={styles.secondaryBtn}>
                    {busyId === b._id ? "Working..." : "Check Out"}
                  </button>
                )}
                <button onClick={() => router.push(`/reception/tags?bookingId=${b._id}`)} style={styles.ghostBtn}>
                  Assign Tag
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

const styles: Record<string, any> = {
  page: { display: "grid", gap: 16 },
  hero: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 16,
    background: "white",
    borderRadius: 20,
    padding: 20,
    boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)",
  },
  eyebrow: { color: "#4169E1", fontWeight: 700, margin: 0, letterSpacing: "0.16em", textTransform: "uppercase", fontSize: 12 },
  title: { margin: "4px 0 4px", fontSize: 24 },
  subtitle: { margin: 0, color: "#64748b", maxWidth: 560 },
  statsGrid: { display: "flex", gap: 10, flexWrap: "wrap" },
  statCard: { minWidth: 110, background: "#f8fbff", borderRadius: 14, padding: "10px 12px", display: "flex", flexDirection: "column", gap: 4, color: "#0f172a" },
  list: { display: "grid", gap: 12 },
  card: { background: "white", borderRadius: 18, padding: 18, boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" },
  cardMain: { display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" },
  cardTitle: { fontWeight: 700, fontSize: 16 },
  meta: { color: "#64748b", fontSize: 13, marginTop: 4 },
  badge: { background: "#eaf2ff", color: "#4169E1", padding: "6px 10px", borderRadius: 999, fontWeight: 700, fontSize: 12 },
  actions: { display: "flex", gap: 10, flexWrap: "wrap" },
  primaryBtn: { border: "none", background: "#2563eb", color: "white", padding: "8px 12px", borderRadius: 10, cursor: "pointer" },
  secondaryBtn: { border: "none", background: "#ef4444", color: "white", padding: "8px 12px", borderRadius: 10, cursor: "pointer" },
  ghostBtn: { border: "1px solid #cbd5e1", background: "white", color: "#0f172a", padding: "8px 12px", borderRadius: 10, cursor: "pointer" },
  emptyState: { background: "white", borderRadius: 18, padding: 24, textAlign: "center", color: "#64748b" },
};