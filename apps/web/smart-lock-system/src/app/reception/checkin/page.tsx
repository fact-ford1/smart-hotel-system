"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminFetch";
import toast from "react-hot-toast";

export default function CheckInPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [uid, setUid] = useState("");

  useEffect(() => {
    loadBookings();
  }, []);

  async function loadBookings() {
    const res = await adminFetch("/bookings");
    if (res?.ok) setBookings(res.bookings || []);
  }

  // =========================
  // CHECK-IN (CONFIRMED)
  // =========================
  async function checkIn(bookingId: string) {
    const confirmAction = confirm(
      "Are you sure you want to CHECK-IN this guest?"
    );

    if (!confirmAction) return;

    try {
      const res = await adminFetch(`/checkin/${bookingId}`, {
        method: "POST",
        body: JSON.stringify({ uid }),
      });

      if (res?.ok) {
        toast.success("CHECK-IN SUCCESSFUL");
        loadBookings();
      } else {
        toast.error(res?.message || "Check-in failed");
      }
    } catch (err) {
      toast.error("Server error");
    }
  }

  // =========================
  // DELETE BOOKING (SAFE)
  // =========================
  async function deleteBooking(bookingId: string) {
    const confirmDelete = confirm(
      "⚠ Are you sure you want to DELETE this booking? This cannot be undone."
    );

    if (!confirmDelete) return;

    try {
      const res = await adminFetch(`/bookings/${bookingId}`, {
        method: "DELETE",
      });

      if (res?.ok) {
        toast.success("Booking deleted");
        loadBookings();
      } else {
        toast.error(res?.message || "Delete failed");
      }
    } catch (err) {
      toast.error("Server error");
    }
  }

  // =========================
  // QUICK EDIT RFID
  // =========================
  async function updateUID(bookingId: string) {
    const newUid = prompt("Enter new RFID UID:");

    if (!newUid) return;

    try {
      const res = await adminFetch(`/checkin/${bookingId}`, {
        method: "POST",
        body: JSON.stringify({ uid: newUid }),
      });

      if (res?.ok) {
        toast.success("RFID updated & check-in processed");
        loadBookings();
      } else {
        toast.error(res?.message || "Update failed");
      }
    } catch (err) {
      toast.error("Server error");
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Guest Check-In</h1>

      <input
        placeholder="RFID UID (optional)"
        value={uid}
        onChange={(e) => setUid(e.target.value)}
        style={{
          padding: 10,
          border: "1px solid #ccc",
          borderRadius: 6,
          width: 250,
          marginBottom: 20,
        }}
      />

      {bookings.map((b: any) => (
        <div
          key={b._id}
          style={{
            padding: 15,
            marginBottom: 12,
            border: "1px solid #ddd",
            borderRadius: 10,
            background: "#fff",
            color: "black"
          }}
        >
          <p><b>Guest:</b> {b.guestId?.fullName}</p>
          <p><b>Room:</b> {b.roomId?.roomNumber}</p>
          <p><b>Status:</b> {b.status}</p>

          {/* ================= BUTTONS ================= */}
          <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
            
            {/* CHECK-IN */}
            <button
              onClick={() => checkIn(b._id)}
              style={{
                padding: "8px 12px",
                background: "green",
                color: "white",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              Check-In
            </button>

            {/* UPDATE RFID */}
            <button
              onClick={() => updateUID(b._id)}
              style={{
                padding: "8px 12px",
                background: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              Update RFID
            </button>

            {/* DELETE */}
            <button
              onClick={() => deleteBooking(b._id)}
              style={{
                padding: "8px 12px",
                background: "red",
                color: "white",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}