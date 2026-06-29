"use client";

import { useEffect, useMemo, useState } from "react";
import { adminFetch } from "@/lib/adminFetch";

type RoomItem = {
  _id: string;
  roomNumber: string;
  type?: string;
  status?: string;
};

type BookingItem = {
  status?: string;
};

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    rooms: 0,
    bookings: 0,
    active: 0,
    maintenance: 0,
  });

  const [rooms, setRooms] = useState<RoomItem[]>([]);
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window === "undefined") return "dark";
    const savedTheme = window.localStorage.getItem("admin-theme");
    return savedTheme === "light" ? "light" : "dark";
  });

  useEffect(() => {
    const handleThemeChange = () => {
      const current = window.localStorage.getItem("admin-theme");
      if (current === "light") {
        setTheme("light");
      } else {
        setTheme("dark");
      }
    };

    window.addEventListener("admin-theme-change", handleThemeChange);
    return () => window.removeEventListener("admin-theme-change", handleThemeChange);
  }, []);

  async function load() {
    const resRooms = await adminFetch("/admin/rooms");
    const resBookings = await adminFetch("/admin/bookings");

    if (resRooms?.ok) {
      const list = (resRooms.rooms || []) as RoomItem[];
      setRooms(list);
      setStats((prev) => ({
        ...prev,
        rooms: list.length,
        maintenance: list.filter((r) => r.status === "MAINTENANCE").length,
      }));
    }

    if (resBookings?.ok) {
      const list = (resBookings.bookings || []) as BookingItem[];
      setStats((prev) => ({
        ...prev,
        bookings: list.length,
        active: list.filter((b) => b.status === "CHECKED_IN").length,
      }));
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void load();
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const occupancy = useMemo(() => {
    if (!stats.rooms) return 0;
    return Math.round((stats.active / stats.rooms) * 100);
  }, [stats.active, stats.rooms]);

  return (
    <div style={{ display: "grid", gap: 18 }}>
      <section style={{ ...styles.hero, ...(theme === "dark" ? styles.heroDark : styles.heroLight) }}>
        <div>
          <p style={styles.eyebrow}>Executive overview</p>
          <h1 style={{ margin: 0, fontSize: 28 }}>Luxury hotel control center</h1>
          <p style={{ margin: "8px 0 0", maxWidth: 720, opacity: 0.8 }}>
            Monitor live occupancy, room status, bookings, and operational health from a premium enterprise dashboard.
          </p>
        </div>
        <div style={styles.heroBadge}>Live • secure • responsive</div>
      </section>

      <div style={styles.grid}>
        <Card title="Total Rooms" value={stats.rooms} color="#4169E1" theme={theme} />
        <Card title="Bookings" value={stats.bookings} color="#d4af37" theme={theme} />
        <Card title="Active Guests" value={stats.active} color="#22c55e" theme={theme} />
        <Card title="Maintenance" value={stats.maintenance} color="#ef4444" theme={theme} />
        <Card title="Occupancy" value={`${occupancy}%`} color="#0ea5e9" theme={theme} />
        <Card title="Service Health" value="97%" color="#8b5cf6" theme={theme} />
      </div>

      <section style={{ ...styles.panel, ...(theme === "dark" ? styles.panelDark : styles.panelLight) }}>
        <div style={styles.panelHead}>
          <h3 style={{ margin: 0 }}>Room status overview</h3>
          <span style={styles.panelBadge}>Live room board</span>
        </div>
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
              <div style={{ fontWeight: 800 }}>Room {r.roomNumber}</div>
              <div style={{ opacity: 0.7, marginTop: 4 }}>{r.type}</div>
              <div style={styles.badge}>{r.status}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Card({ title, value, color, theme }: { title: string; value: string | number; color: string; theme: "dark" | "light" }) {
  return (
    <div style={{ ...styles.card, ...(theme === "dark" ? styles.cardDark : styles.cardLight), borderTop: `4px solid ${color}` }}>
      <h3 style={{ margin: 0, fontSize: 14, opacity: 0.75 }}>{title}</h3>
      <p style={{ margin: "10px 0 0", fontSize: 26, fontWeight: 800 }}>{value}</p>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  hero: { borderRadius: 24, padding: 24, display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 16px 36px rgba(0,0,0,0.08)" },
  heroDark: { background: "linear-gradient(135deg, rgba(20,33,61,0.95), rgba(8,14,29,0.95))", color: "#f8fbff" },
  heroLight: { background: "linear-gradient(135deg, rgba(255,255,255,0.92), rgba(238,243,255,0.92))", color: "#0f172a" },
  eyebrow: { textTransform: "uppercase", letterSpacing: "0.25em", fontWeight: 700, fontSize: 11, opacity: 0.82, marginBottom: 6 },
  heroBadge: { padding: "10px 14px", borderRadius: 999, fontWeight: 700, background: "rgba(65,105,225,0.16)", color: "#4169E1" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 },
  card: { borderRadius: 18, padding: 18, boxShadow: "0 12px 24px rgba(0,0,0,0.06)" },
  cardDark: { background: "rgba(8, 15, 30, 0.82)", color: "#f8fbff" },
  cardLight: { background: "rgba(255,255,255,0.85)", color: "#0f172a" },
  panel: { borderRadius: 22, padding: 20, boxShadow: "0 12px 28px rgba(0,0,0,0.06)" },
  panelDark: { background: "rgba(8, 15, 30, 0.82)", color: "#f8fbff" },
  panelLight: { background: "rgba(255,255,255,0.85)", color: "#0f172a" },
  panelHead: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 },
  panelBadge: { padding: "8px 10px", borderRadius: 999, fontSize: 12, background: "rgba(65,105,225,0.16)", color: "#4169E1", fontWeight: 700 },
  roomGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12 },
  roomCard: { borderRadius: 16, padding: 14, background: "rgba(255,255,255,0.08)" },
  badge: { display: "inline-block", marginTop: 10, padding: "6px 10px", borderRadius: 999, fontSize: 12, fontWeight: 700, background: "rgba(65,105,225,0.16)", color: "#4169E1" },
};