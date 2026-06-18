"use client";

import { useEffect, useState } from "react";
import useAuthGuard from "@/hooks/useAuthGuard";
import { adminFetch } from "@/lib/adminFetch";
import Link from "next/link";

export default function ReceptionDashboard() {
  useAuthGuard("receptionist");

  const [bookings, setBookings] = useState<any[]>([]);

  async function loadBookings() {
    try {
      const res = await adminFetch("/bookings");

      console.log("BOOKINGS:", res);

      if (res?.ok) {
        setBookings(res.bookings || []);
      }
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadBookings();
  }, []);

  const activeBookings = bookings.filter(
    (b) => b.status === "CONFIRMED" || b.status === "CHECKED_IN"
  ).length;

  const checkedInToday = bookings.filter(
    (b) => b.status === "CHECKED_IN"
  ).length;

  const checkedOutToday = bookings.filter(
    (b) => b.status === "CHECKED_OUT"
  ).length;

  return (
    <div style={{ padding: 20 }}>
      <h1>Reception Dashboard</h1>

      <div
        style={{
          display: "flex",
          gap: 20,
          marginTop: 20,
        }}
      >
        <div style={cardStyle}>
          <h3>Today's Check-ins</h3>
          <p>{checkedInToday}</p>
        </div>

        <div style={cardStyle}>
          <h3>Today's Check-outs</h3>
          <p>{checkedOutToday}</p>
        </div>

        <div style={cardStyle}>
          <h3>Active Bookings</h3>
          <p>{activeBookings}</p>
        </div>
      </div>

      <Link href="/reception/occupancy">
      <button
        style={{
          marginTop: 25,
          padding: "12px 20px",
          background: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: 10,
          cursor: "pointer",
        }}
      >
        Open Live Occupancy Board
      </button>
</Link>
    </div>
  );
}

const cardStyle = {
  padding: 20,
  borderRadius: 10,
  background: "#f5f5f5",
  minWidth: 200,
  color: "black",
  fontWeight: "bold",
};