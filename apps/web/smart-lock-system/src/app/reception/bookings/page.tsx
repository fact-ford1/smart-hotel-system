"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminFetch";

export default function ReceptionBookings() {
  const [bookings, setBookings] = useState([]);

  async function load() {
    const res = await adminFetch("/bookings");
    if (res?.ok) setBookings(res.bookings);
  }

  useEffect(() => {
    load();
  }, []);

  async function checkIn(id: string) {
    await adminFetch(`/checkin/${id}/checkin`, {
      method: "POST",
    });

    load();
  }

  async function checkOut(id: string) {
    await adminFetch(`/checkin/${id}/checkout`, {
      method: "POST",
    });

    load();
  }

  return (
    <div>
      <h1>Reception Check-in Panel</h1>

      {bookings.map((b: any) => (
        <div key={b._id} style={{ padding: 10, border: "1px solid #ddd", borderRadius: 8, marginBottom: 10, background: "#fff", color:"#2c487f", fontWeight:"bolder" }}>
          <p>Guest: {b.guestId?.fullName}</p>
          <p>Room: {b.roomId?.roomNumber}</p>
          <p>Status: {b.status}</p>

          {b.status === "CONFIRMED" && (
            <button onClick={() => checkIn(b._id)}>
              Check In
            </button>
          )}

          {b.status === "CHECKED_IN" && (
            <button onClick={() => checkOut(b._id)}>
              Check Out
            </button>
          )}
        </div>
      ))}
    </div>
  );
}