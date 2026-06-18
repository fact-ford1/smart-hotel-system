"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminFetch";
import { io } from "socket.io-client";

export default function OccupancyBoard() {
  const [rooms, setRooms] = useState<any[]>([]);
  const [activeBookings, setActiveBookings] = useState<any[]>([]);

  async function loadData() {
    const res = await adminFetch("/admin/occupancy");

    if (res?.ok) {
      setRooms(res.rooms || []);
      setActiveBookings(res.bookings || []);
    }
  }

  useEffect(() => {
    loadData();

    const socket = io("http://localhost:5000");

    socket.on("occupancy-updated", () => {
      loadData();
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  function findGuest(roomId: string) {
    const booking = activeBookings.find(
      (b) => b.roomId?._id === roomId
    );

    return booking?.guestId?.fullName || "-";
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>
        Live Occupancy Board
      </h1>

      <div style={styles.grid}>
        {rooms.map((room) => (
          <div
            key={room._id}
            style={{
              ...styles.card,

              background:
                room.status === "AVAILABLE"
                  ? "#dcfce7"
                  : room.status === "OCCUPIED"
                  ? "#fee2e2"
                  : "#fef3c7",
            }}
          >
            <h2>
              Room {room.roomNumber}
            </h2>

            <p>
              <b>Type:</b> {room.type}
            </p>

            <p>
              <b>Status:</b> {room.status}
            </p>

            <p>
              <b>Guest:</b>{" "}
              {findGuest(room._id)}
            </p>

            {room.maintenanceReason && (
              <p>
                <b>Maintenance:</b>{" "}
                {room.maintenanceReason}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles: any = {
  container: {
    padding: 30,
    minHeight: "100vh",
    background: "#f8fafc",
    color: "#111",
  },

  title: {
    marginBottom: 25,
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fill,minmax(280px,1fr))",
    gap: 20,
  },

  card: {
    padding: 20,
    borderRadius: 16,
    boxShadow:
      "0 4px 12px rgba(0,0,0,0.08)",
  },
};