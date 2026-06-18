"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminFetch";
import useAuthGuard from "@/hooks/useAuthGuard";

export default function ManageRooms() {
  useAuthGuard("admin");

  const [rooms, setRooms] = useState<any[]>([]);

  const [roomNumber, setRoomNumber] = useState("");
  const [type, setType] = useState("STANDARD");

  const [maintenanceNote, setMaintenanceNote] = useState("");

  async function load() {
    const res = await adminFetch("/admin/rooms");
    if (res?.ok) setRooms(res.rooms || []);
  }

  useEffect(() => {
    load();
  }, []);

  async function addRoom() {
    await adminFetch("/admin/rooms", {
      method: "POST",
      body: JSON.stringify({
        roomNumber,
        type,
      }),
    });

    load();
  }

  async function markMaintenance(id: string) {
    await adminFetch(`/admin/rooms/${id}/maintenance`, {
      method: "PATCH",
      body: JSON.stringify({
        maintenanceNote,
      }),
    });

    load();
  }

  async function deleteRoom(id: string) {
    await adminFetch(`/admin/rooms/${id}`, {
      method: "DELETE",
    });

    load();
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Manage Rooms</h1>

      {/* ADD ROOM */}
      <div style={{ marginBottom: 20 }}>
        <h3>Add Room</h3>

        <input
          placeholder="Room Number"
          onChange={(e) => setRoomNumber(e.target.value)}
        />

        <select onChange={(e) => setType(e.target.value)}>
          <option value="STANDARD">Standard</option>
          <option value="DELUXE">Deluxe</option>
          <option value="SUITE">Suite</option>
        </select>

        <button onClick={addRoom} >
          Add Room
        </button>
      </div>

      {/* ROOM LIST */}
      <div>
        {rooms.map((room) => (
          <div
            key={room._id}
            style={{
              padding: 10,
              marginBottom: 10,
              border: "1px solid #ddd" ,
            }}
          >
            <p>
              Room {room.roomNumber} — {room.type}
            </p>

            <p>Status: {room.status}</p>

            {/* MAINTENANCE INPUT */}
            <input
              placeholder="Maintenance note"
              onChange={(e) => setMaintenanceNote(e.target.value)}
            />

            <button onClick={() => markMaintenance(room._id)}>
              Mark Maintenance
            </button>

            <button
              onClick={() => deleteRoom(room._id)}
              style={{ marginLeft: 10, color: "red" }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
