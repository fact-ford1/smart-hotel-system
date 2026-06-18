// "use client";

// import { useEffect, useState } from "react";
// import { apiFetch } from "@/lib/api";

// type Room = {
//   _id: string;
//   roomNumber: string;
//   type: string;
//   pricePerNight: number;
//   status: string;
//   features: string[];
// };

// export default function RoomsPage() {
//   const [rooms, setRooms] = useState<Room[]>([]);

//   useEffect(() => {
//     async function load() {
//       const data = await apiFetch("/rooms");
//       setRooms(data.rooms || []);
//     }
//     load();
//   }, []);

//   return (
//     <main style={{ padding: 40 }}>
//       <h1>Available Rooms</h1>

//       <div style={{ display: "grid", gap: 12 }}>
//         {rooms.map((r) => (
//           <div key={r._id} style={{ border: "1px solid #ccc", padding: 12 }}>
//             <h3>Room {r.roomNumber}</h3>
//             <p>{r.type}</p>
//             <p>GHS {r.pricePerNight}/night</p>
//             <p>Status: {r.status}</p>
//           </div>
//         ))}
//       </div>
//     </main>
//   );
// }

"use client";

import { useEffect, useState } from "react";

export default function RoomsPage() {
  const [rooms, setRooms] = useState<any[]>([]);

  async function loadRooms() {
    const res = await fetch("http://localhost:5000/admin/rooms");
    const data = await res.json();

    setRooms(data.rooms || []);
  }

  useEffect(() => {
    loadRooms();
  }, []);

  return (
    <div style={{ padding: 20, color:"black"}}>
      <h1>Available Rooms</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 15,
          marginTop: 20,
        }}
      >
        {rooms.map((room) => (
          <div
            key={room._id}
            style={{
              padding: 15,
              borderRadius: 10,
              background:
                room.status === "AVAILABLE"
                  ? "#eaffea"
                  : room.status === "MAINTENANCE"
                  ? "#fff4e5"
                  : "#ffe5e5", 
            }}
          >
            <h3>Room {room.roomNumber}</h3>

            <p>Type: {room.type}</p>
            <p>Price: GHS {room.price}</p>

            <p>Status: {room.status}</p>

            {room.maintenanceNote && (
              <p style={{ color: "orange" }}>
                ⚠ {room.maintenanceNote}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}