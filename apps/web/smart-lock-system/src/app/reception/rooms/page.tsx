"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminFetch";

export default function ReceptionRoomsPage() {
  const [rooms, setRooms] = useState<any[]>([]);

  useEffect(() => {
    const load = async () => {
      const res = await adminFetch("/admin/rooms");
      if (res?.ok) setRooms(res.rooms || []);
    };

    void load();
  }, []);

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={styles.hero}>
        <div>
          <p style={styles.eyebrow}>Room operations</p>
          <h1 style={{ margin: 0 }}>Room status board</h1>
        </div>
      </div>
      {rooms.map((room) => (
        <div key={room._id} style={styles.card}>
          <div>
            <strong>{room.roomNumber}</strong>
            <div style={styles.meta}>{room.type || "Standard"}</div>
          </div>
          <span style={styles.badge}>{room.status || "AVAILABLE"}</span>
        </div>
      ))}
    </div>
  );
}

const styles: Record<string, any> = {
  hero: { background: "white", borderRadius: 18, padding: 20, boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)" },
  eyebrow: { color: "#4169E1", fontWeight: 700, margin: 0, letterSpacing: "0.16em", textTransform: "uppercase", fontSize: 12 },
  card: { background: "white", borderRadius: 18, padding: 18, boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)", display: "flex", justifyContent: "space-between", alignItems: "center" },
  meta: { color: "#64748b", fontSize: 13, marginTop: 4 },
  badge: { background: "#eaf2ff", color: "#4169E1", padding: "6px 10px", borderRadius: 999, fontSize: 12, fontWeight: 700 },
};
