"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminFetch";
import toast from "react-hot-toast";

export default function CheckOutPage() {
  const [bookings, setBookings] = useState<any[]>([]);

  useEffect(() => {
    loadBookings();
  }, []);

  async function loadBookings() {
    const res = await adminFetch("/bookings");
    if (res?.ok) setBookings(res.bookings || []);
  }

  async function checkOut(bookingId: string) {
    const confirmAction = confirm(
      "Are you sure you want to CHECK-OUT this guest?"
    );

    if (!confirmAction) return;

    try {
      const res = await adminFetch(`/checkout/${bookingId}`, {
        method: "POST",
      });

      if (res?.ok) {
        toast.success("CHECK-OUT SUCCESSFUL");
        loadBookings();
      } else {
        toast.error(res?.message || "Failed");
      }
    } catch (err) {
      toast.error("Server error");
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Guest Check-Out</h1>

      {bookings
        .filter((b: any) => b.status === "CHECKED_IN")
        .map((b: any) => (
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

            <button
              onClick={() => checkOut(b._id)}
              style={{
                marginTop: 10,
                padding: "8px 12px",
                background: "red",
                color: "white",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              Check-Out
            </button>
          </div>
        ))}
    </div>
  );
}