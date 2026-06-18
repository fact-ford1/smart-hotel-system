"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminFetch";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    rooms: 0,
    bookings: 0,
    active: 0,
    maintenance: 0,
  });

  const [rooms, setRooms] = useState<any[]>([]);

  async function load() {
    const resRooms = await adminFetch("/admin/rooms");
    const resBookings = await adminFetch("/admin/bookings");

    if (resRooms?.ok) {
      const list = resRooms.rooms || [];

      setRooms(list);

      setStats((prev) => ({
        ...prev,
        rooms: list.length,
        maintenance: list.filter((r: any) => r.status === "MAINTENANCE").length,
      }));
    }

    if (resBookings?.ok) {
      const list = resBookings.bookings || [];

      setStats((prev) => ({
        ...prev,
        bookings: list.length,
        active: list.filter((b: any) => b.status === "CHECKED_IN").length,
      }));
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div style={styles.wrapper}>
      {/* SIDEBAR
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>🏨 HOTEL PMS</h2>

        <div style={styles.nav}>
          <p>Dashboard</p>
          <p>Rooms</p>
          <p>Bookings</p>
          <p>Reception</p>
          <p>Logs</p>
        </div>
      </div> */}

      {/* MAIN */}
      <div style={styles.main}>
        <h1 style={styles.title}>Admin Dashboard</h1>

        {/* KPI CARDS */}
        <div style={styles.grid}>
          <Card title="Total Rooms" value={stats.rooms} color="#2563eb" />
          <Card title="Bookings" value={stats.bookings} color="#0ea5e9" />
          <Card title="Active Guests" value={stats.active} color="#22c55e" />
          <Card title="Maintenance" value={stats.maintenance} color="#ef4444" />
        </div>

        {/* ROOM STATUS BOARD */}
        <h2 style={{ marginTop: 30 }}>Room Status</h2>

        <div style={styles.roomGrid}>
          {rooms.map((r) => (
            <div
              key={r._id}
              style={{
                ...styles.roomCard,
                borderLeft:
                  r.status === "AVAILABLE"
                    ? "6px solid #22c55e"
                    : r.status === "MAINTENANCE"
                    ? "6px solid #ef4444"
                    : "6px solid #f59e0b",
              }}
            >
              <p><b>Room {r.roomNumber}</b></p>
              <p>{r.type}</p>
              <span style={styles.badge}>{r.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================= COMPONENT ================= */

function Card({
  title,
  value,
  color,
}: {
  title: string;
  value: number;
  color: string;
}) {
  return (
    <div style={{ ...styles.card, borderTop: `4px solid ${color}` }}>
      <h3>{title}</h3>
      <p style={styles.value}>{value}</p>
    </div>
  );
}

/* ================= STYLES ================= */

const styles: any = {
  wrapper: {
    display: "flex",
    minHeight: "100vh",
    background: "#0b1220",
    color: "white",
    fontFamily: "Arial",
  },

  sidebar: {
    width: 220,
    background: "#111827",
    padding: 20,
  },

  logo: {
    marginBottom: 30,
    fontSize: 18,
  },

  nav: {
    display: "flex",
    flexDirection: "column",
    gap: 15,
    opacity: 0.8,
  },

  main: {
    flex: 1,
    padding: 30,
  },

  title: {
    fontSize: 28,
    marginBottom: 20,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 15,
  },

  card: {
    background: "#111827",
    padding: 20,
    borderRadius: 12,
    transition: "0.3s",
  },

  value: {
    fontSize: 26,
    fontWeight: "bold",
    marginTop: 10,
  },

  roomGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 15,
    marginTop: 15,
  },

  roomCard: {
    background: "#111827",
    padding: 15,
    borderRadius: 12,
    transition: "0.3s",
  },

  badge: {
    display: "inline-block",
    marginTop: 10,
    padding: "4px 8px",
    borderRadius: 6,
    fontSize: 12,
    background: "#1f2937",
  },
};