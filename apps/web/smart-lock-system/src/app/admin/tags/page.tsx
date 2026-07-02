"use client";

import { useEffect, useRef, useState, type CSSProperties, type SVGProps } from "react";
import { adminFetch } from "@/lib/adminFetch";
import { adminThemeStyles, useAdminTheme } from "@/hooks/useAdminTheme";

type Booking = {
  _id: string;
  status: string;
  bookingId?: string;
  roomId?: { roomNumber?: string } | string;
  roomNumber?: string | number;
  roomName?: string;
  guestId?: { fullName?: string } | string;
  guestName?: string;
};

export default function AdminTagsPage() {
  const theme = useAdminTheme();
  const tokens = adminThemeStyles(theme);
  const [uid, setUid] = useState("");
  const [bookingId, setBookingId] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;

    return () => {
      mounted.current = false;
    };
  }, []);

  async function loadBookings() {
    try {
      const data = await adminFetch("/admin/bookings");

      if (!data || !data.ok) {
        setMsg(data?.message || "Unable to load bookings.");
        return;
      }

      if (mounted.current) {
        setBookings(data.bookings || []);
      }
    } catch (err) {
      console.error("Load bookings error:", err);
      setMsg("Unable to load bookings.");
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadBookings();
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  async function assign() {
    setMsg(null);

    if (!uid.trim() || !bookingId) {
      setMsg("Please enter UID and select a booking.");
      return;
    }

    setLoading(true);

    try {
      const data = await adminFetch("/admin/tags/assign", {
        method: "POST",
        body: JSON.stringify({
          uid: uid.trim(),
          bookingId,
        }),
      });

      if (!data || !data.ok) {
        throw new Error(data?.message || "Assignment failed");
      }

      setMsg(`UID ${data.tag.uid} assigned successfully.`);
      setUid("");
      setBookingId("");
      await loadBookings();
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : "Assignment failed";
      setMsg(`Assignment failed: ${message}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ ...styles.wrapper, ...tokens.page }}>
      <section style={styles.left}>
        <div style={styles.titleRow}>
          <KeyIcon />
          <div>
            <h1 style={styles.title}>RFID Tag Assignment</h1>
            <p style={styles.subtitle}>Assign room access tags to active guest bookings.</p>
          </div>
        </div>

        <div style={{ ...styles.card, ...tokens.surface }}>
          <label style={styles.label}>RFID UID</label>
          <input
            style={{ ...styles.input, ...tokens.input }}
            value={uid}
            onChange={(event) => setUid(event.target.value)}
            placeholder="Enter UID"
          />

          <label style={styles.label}>Booking</label>
          <select
            style={{ ...styles.select, ...tokens.input }}
            value={bookingId}
            onChange={(event) => setBookingId(event.target.value)}
          >
            <option value="">Select booking...</option>
            {bookings.map((booking) => (
              <option key={booking._id} value={booking._id}>
                Room {getRoomLabel(booking)} - {getGuestLabel(booking)} ({booking.status})
              </option>
            ))}
          </select>

          <button
            onClick={() => void assign()}
            disabled={loading}
            style={{
              ...styles.button,
              opacity: loading ? 0.65 : 1,
            }}
          >
            <KeyIcon />
            <span>{loading ? "Assigning..." : "Assign tag"}</span>
          </button>

          {msg ? <div style={{ ...styles.message, ...tokens.subtleSurface }}>{msg}</div> : null}
        </div>
      </section>

      <section style={styles.right}>
        <div style={styles.sectionTitleRow}>
          <ClipboardIcon />
          <h2 style={styles.sectionTitle}>Live bookings</h2>
        </div>

        <div style={styles.bookingList}>
          {bookings.length === 0 ? (
            <div style={{ ...styles.emptyState, ...tokens.subtleSurface }}>No bookings available for tag assignment.</div>
          ) : (
            bookings.map((booking) => (
              <article key={booking._id} style={{ ...styles.bookingCard, ...tokens.surface }}>
                <div style={styles.row}>
                  <strong>Room {getRoomLabel(booking)}</strong>
                  <span style={{ ...styles.badge, background: statusColor(booking.status) }}>
                    {booking.status}
                  </span>
                </div>

                <div style={styles.guestRow}>
                  <UserIcon />
                  <span>{getGuestLabel(booking)}</span>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

function getRoomLabel(booking: Booking) {
  if (booking.roomNumber) return String(booking.roomNumber);
  if (booking.roomName) return booking.roomName;
  if (typeof booking.roomId === "object" && booking.roomId?.roomNumber) return String(booking.roomId.roomNumber);
  return "Unknown";
}

function getGuestLabel(booking: Booking) {
  if (booking.guestName) return booking.guestName;
  if (typeof booking.guestId === "object" && booking.guestId?.fullName) return booking.guestId.fullName;
  return "Walk-in Guest";
}

function statusColor(status: string) {
  if (status === "CONFIRMED") return "#2563eb";
  if (status === "CHECKED_IN") return "#16a34a";
  if (status === "CHECKED_OUT") return "#6b7280";
  return "#475569";
}

function KeyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="7.5" cy="15.5" r="5.5" />
      <path d="m12 11 8-8" />
      <path d="m17 3 4 4" />
      <path d="m15 5 4 4" />
    </svg>
  );
}

function ClipboardIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="16" height="18" x="4" y="4" rx="2" />
      <path d="M9 2h6a1 1 0 0 1 1 1v2H8V3a1 1 0 0 1 1-1Z" />
      <path d="M8 11h8" />
      <path d="M8 16h5" />
    </svg>
  );
}

function UserIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M20 21a8 8 0 0 0-16 0" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

const styles: Record<string, CSSProperties> = {
  wrapper: {
    display: "flex",
    minHeight: "100vh",
    background: "#0b1220",
    color: "white",
  },
  left: { flex: 1, padding: 30 },
  right: {
    flex: 1,
    padding: 30,
    borderLeft: "1px solid rgba(255,255,255,0.1)",
  },
  titleRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 20,
  },
  title: { fontSize: 28, margin: 0 },
  subtitle: { opacity: 0.72, margin: "6px 0 0" },
  card: {
    background: "#111827",
    padding: 20,
    borderRadius: 8,
    border: "1px solid rgba(255,255,255,0.08)",
  },
  label: { display: "block", fontSize: 12, opacity: 0.72, marginBottom: 6 },
  input: {
    width: "100%",
    padding: 12,
    marginBottom: 12,
    borderRadius: 8,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "#0b1220",
    color: "white",
  },
  select: {
    width: "100%",
    padding: 12,
    marginBottom: 12,
    borderRadius: 8,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "#0b1220",
    color: "white",
  },
  button: {
    width: "100%",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 12,
    background: "#2563eb",
    border: "none",
    borderRadius: 8,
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
  sectionTitleRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    marginBottom: 14,
  },
  sectionTitle: { margin: 0, fontSize: 22 },
  bookingList: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  bookingCard: {
    background: "#111827",
    padding: 15,
    borderRadius: 8,
    border: "1px solid rgba(255,255,255,0.08)",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    gap: 12,
  },
  badge: {
    padding: "4px 8px",
    borderRadius: 8,
    fontSize: 11,
  },
  guestRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    marginTop: 10,
    color: "#cbd5e1",
  },
  emptyState: {
    border: "1px dashed rgba(255,255,255,0.2)",
    borderRadius: 8,
    padding: 16,
    color: "#cbd5e1",
  },
};
