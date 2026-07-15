"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { adminFetch } from "@/lib/adminFetch";
import toast from "react-hot-toast";

type BookingRecord = {
  _id: string;
  bookingId?: string;
  guestId?: {
    fullName?: string;
  };
  roomId?: {
    roomNumber?: string | number;
  };
};

export default function ReceptionTagsPage() {
  return (
    <Suspense fallback={<div style={styles.loadingState}>Loading tag assignment...</div>}>
      <ReceptionTagsPageContent />
    </Suspense>
  );
}

function ReceptionTagsPageContent() {
  const searchParams = useSearchParams();
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [bookingId, setBookingId] = useState("");
  const [uid, setUid] = useState("");
  const [assigning, setAssigning] = useState(false);

  useEffect(() => {
    async function load() {
      const res = await adminFetch("/bookings");
      if (res?.ok) {
        setBookings(res.bookings || []);
        const initialBookingId = searchParams.get("bookingId") || "";
        if (initialBookingId) {
          setBookingId(initialBookingId);
        }
      }
    }

    void load();
  }, [searchParams]);

  async function handleAssign(e: React.FormEvent) {
    e.preventDefault();
    if (!bookingId || !uid.trim()) {
      toast.error("Select a reservation and enter a tag UID.");
      return;
    }

    setAssigning(true);
    const res = await adminFetch("/tags/assign", {
      method: "POST",
      body: JSON.stringify({ bookingId, uid: uid.trim() }),
    });
    setAssigning(false);

    if (res?.ok) {
      toast.success("Tag assigned successfully");
      setUid("");
    } else {
      toast.error(res?.message || "Unable to assign tag");
    }
  }

  return (
    <div style={styles.page}>
      <section style={styles.hero}>
        <div>
          <p style={styles.eyebrow}>Tag assignment</p>
          <h1 style={styles.title}>RFID / access tag control</h1>
          <p style={styles.subtitle}>
            Link a guest reservation to a key card or RFID tag so the door system can recognize the stay.
          </p>
        </div>
      </section>

      <form onSubmit={handleAssign} style={styles.card}>
        <label style={styles.label}>
          Reservation
          <select value={bookingId} onChange={(e) => setBookingId(e.target.value)} style={styles.input}>
            <option value="">Select reservation</option>
            {bookings.map((booking) => (
              <option key={booking._id} value={booking._id}>
                {booking.guestId?.fullName || "Guest"} • Room {booking.roomId?.roomNumber || "—"}
              </option>
            ))}
          </select>
        </label>

        <label style={styles.label}>
          Tag UID
          <input value={uid} onChange={(e) => setUid(e.target.value)} placeholder="Enter RFID / tag UID" style={styles.input} />
        </label>

        <button type="submit" disabled={assigning} style={styles.primaryBtn}>
          {assigning ? "Assigning..." : "Assign tag"}
        </button>
      </form>

      <section style={styles.card}>
        <h3 style={styles.sectionTitle}>How this works</h3>
        <ul style={styles.list}>
          <li>Receptionists attach the tag to the reservation during check-in.</li>
          <li>The tag is stored against the booking so access can be verified automatically.</li>
          <li>Use the reservation center to jump straight into tag assignment for a selected stay.</li>
        </ul>
      </section>
    </div>
  );
}

const styles: Record<string, any> = {
  loadingState: { padding: 24, color: "#475569" },
  page: { display: "grid", gap: 16 },
  hero: { background: "white", borderRadius: 20, padding: 20, boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)" },
  eyebrow: { color: "#4169E1", fontWeight: 700, margin: 0, letterSpacing: "0.16em", textTransform: "uppercase", fontSize: 12 },
  title: { margin: "4px 0 4px", fontSize: 24 },
  subtitle: { margin: 0, color: "#64748b", maxWidth: 600 },
  card: { background: "white", borderRadius: 18, padding: 18, boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)", display: "grid", gap: 12 },
  label: { display: "grid", gap: 6, fontWeight: 600, color: "#0f172a" },
  input: { padding: "10px 12px", borderRadius: 10, border: "1px solid #cbd5e1", fontSize: 14 },
  primaryBtn: { border: "none", background: "#2563eb", color: "white", padding: "10px 12px", borderRadius: 10, cursor: "pointer", width: "fit-content" },
  sectionTitle: { margin: 0, fontSize: 18 },
  list: { margin: 0, paddingLeft: 18, color: "#64748b", display: "grid", gap: 6 },
};