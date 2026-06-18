"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminFetch";
import toast from "react-hot-toast";

export default function ReceptionPage() {
  const [bookings, setBookings] = useState<any[]>([]);

  async function loadBookings() {
    const res = await adminFetch("/bookings");

    if (res?.ok) {
      setBookings(res.bookings || []);
    }
  }

  useEffect(() => {
    loadBookings();
  }, []);






  

  async function handleCheckIn(id: string) {
    const res = await adminFetch(`/checkin/${id}`, {
      method: "POST",
    });

    if (res?.ok) {
      toast.success("Check-in successful");
      loadBookings();
    } else {
      toast.error(res?.message || "Failed");
    }
  }

  async function handleCheckOut(id: string) {
    const res = await adminFetch(`/checkout/${id}`, {
      method: "POST",
    });

    if (res?.ok) {
      toast.success("Check-out successful");
      loadBookings();
    } else {
      toast.error(res?.message || "Failed");
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Reception Dashboard</h1>

      {bookings.map((b) => (
        <div
          key={b._id}
          style={{
            padding: 15,
            marginBottom: 10,
            border: "1px solid #ddd",
            borderRadius: 10,
          }}
        >
          <p><b>Guest:</b> {b.guestId?.fullName}</p>
          <p><b>Room:</b> {b.roomId?.roomNumber}</p>
          <p><b>Status:</b> {b.status}</p>

          {/* CHECK IN BUTTON */}
          {b.status === "CONFIRMED" && (
            <button
              onClick={() => handleCheckIn(b._id)}
              style={{
                marginTop: 10,
                padding: "8px 12px",
                background: "green",
                color: "white",
                border: "none",
                borderRadius: 6,
              }}
            >
              Check In
            </button>
          )}

          {/* CHECK OUT BUTTON */}
          {b.status === "CHECKED_IN" && (
            <button
              onClick={() => handleCheckOut(b._id)}
              style={{
                marginTop: 10,
                padding: "8px 12px",
                background: "red",
                color: "white",
                border: "none",
                borderRadius: 6,
                marginLeft: 10,
              }}
            >
              Check Out
            </button>
          )}
        </div>
      ))}
    </div>
  );
}