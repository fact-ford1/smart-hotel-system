// "use client";

// import { useEffect, useState } from "react";
// import { adminFetch } from "@/lib/adminFetch";

// export default function RoomsPage() {
//   const [rooms, setRooms] = useState<any[]>([]);
//   const [loading, setLoading] = useState(false);

//   // CREATE FORM
//   const [form, setForm] = useState({
//     roomNumber: "",
//     type: "single",
//     price: 0,
//     facilities: [
//       "Smart TV",
//       "Air Conditioner",
//       "Mini Fridge",
//       "Balcony",
//       "WiFi",
//       "Room Service",
//     ],
//   });

//   const [selectedFacilities, setSelectedFacilities] = useState<string[]>(
//     form.facilities
//   );

//   // EDIT MODAL STATE (FIXED)
//   const [editRoom, setEditRoom] = useState<any | null>(null);

//   // ---------------- LOAD ROOMS ----------------
//   async function load() {
//     const res = await adminFetch("/admin/rooms");
//     if (res?.ok) setRooms(res.rooms || []);
//   }

//   useEffect(() => {
//     load();
//   }, []);

//   // ---------------- CREATE ROOM ----------------
//   async function createRoom() {
//     setLoading(true);

//     const res = await adminFetch("/admin/rooms", {
//       method: "POST",
//       body: JSON.stringify({
//         ...form,
//         facilities: selectedFacilities,
//       }),
//     });

//     setLoading(false);

//     if (res?.ok) {
//       setForm({
//         roomNumber: "",
//         type: "single",
//         price: 0,
//         facilities: [],
//       });

//       setSelectedFacilities([]);
//       load();
//     }
//   }

// //---------Image Upload
// async function uploadImages(
//   roomId: string,
//   files: FileList | null
// ) {
//   if (!files) return;

//   const formData = new FormData();

//   Array.from(files).forEach(file => {
//     formData.append("images", file);
//   });

//   const token =
//     localStorage.getItem("token");

//   const res = await fetch(
//     `http://localhost:5000/admin/rooms/${roomId}/images`,
//     {
//       method: "POST",
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//       body: formData,
//     }
//   );

//   const data = await res.json();

//   if (data.ok) {
//     alert("Images uploaded");
//     loadRooms();
//   }
// }



//   // ---------------- MAINTENANCE ----------------
//   async function setMaintenance(id: string) {
//     const reason = prompt("Enter maintenance reason");

//     if (!reason) return;

//     const res = await adminFetch(`/admin/rooms/${id}/maintenance`, {
//       method: "PUT",
//       body: JSON.stringify({
//         maintenanceReason: reason,
//       }),
//     });

//     if (res?.ok) load();
//   }

//   // ---------------- RETURN TO SERVICE ----------------
//   async function returnToService(id: string) {
//     const ok = confirm("Mark this room as AVAILABLE?");

//     if (!ok) return;

//     const res = await adminFetch(`/admin/rooms/${id}/return-service`, {
//       method: "PUT",
//     });

//     if (res?.ok) load();
//   }

//   // ---------------- OPEN EDIT ----------------
//   function openEdit(room: any) {
//     setEditRoom(room);
//   }

//   // ---------------- UPDATE ROOM ----------------
//   async function updateRoom() {
//     const res = await adminFetch(`/admin/rooms/${editRoom._id}`, {
//       method: "PUT",
//       body: JSON.stringify(editRoom),
//     });

//     if (res?.ok) {
//       setEditRoom(null);
//       load();
//     } else {
//       alert(res?.message || "Update failed");
//     }
//   }

//   // ---------------- DELETE ROOM ----------------
//   async function deleteRoom(id: string) {
//     const ok = confirm("Are you sure you want to delete this room?");

//     if (!ok) return;

//     const res = await adminFetch(`/admin/rooms/${id}`, {
//       method: "DELETE",
//     });

//     if (res?.ok) {
//       load();
//     } else {
//       alert(res?.message || "Delete failed");
//     }
//   }

//   // ---------------- FACILITY TOGGLE ----------------
//   function toggleFacility(item: string) {
//     setSelectedFacilities((prev) =>
//       prev.includes(item)
//         ? prev.filter((f) => f !== item)
//         : [...prev, item]
//     );
//   }

//   return (
//     <div style={styles.container}>
//       <h1 style={styles.title}>🏨 Hotel Room Management</h1>

//       {/* CREATE ROOM */}
//       <div style={styles.createCard}>
//         <h3>Create New Room</h3>

//         <div style={styles.formRow}>
//           <input
//             placeholder="Room Number"
//             value={form.roomNumber}
//             onChange={(e) =>
//               setForm({ ...form, roomNumber: e.target.value })
//             }
//             style={styles.input}
//           />

//           <select
//             value={form.type}
//             onChange={(e) =>
//               setForm({ ...form, type: e.target.value })
//             }
//             style={styles.input}
//           >
//             <option value="single">Single</option>
//             <option value="double">Double</option>
//             <option value="suite">Suite</option>
//           </select>

//           <input
//             type="number"
//             placeholder="Price"
//             value={form.price}
//             onChange={(e) =>
//               setForm({
//                 ...form,
//                 price: Number(e.target.value),
//               })
//             }
//             style={styles.input}
//           />


//           <input
//   type="file"
//   multiple
//   accept="image/*"
//   onChange={(e) => {
//     if (!room?._id) return;
//     uploadImages(room._id, e.target.files)
//   }}
// />
//         </div>

//         <div style={{ marginTop: 10 }}>
//           <p style={{ fontWeight: 600 }}>Facilities</p>

//           <div style={styles.facilitiesBox}>
//             {form.facilities.map((item) => (
//               <label key={item} style={styles.facilityTag}>
//                 <input
//                   type="checkbox"
//                   checked={selectedFacilities.includes(item)}
//                   onChange={() => toggleFacility(item)}
//                 />
//                 {item}
//               </label>
//             ))}
//           </div>
//         </div>

//         <button onClick={createRoom} style={styles.primaryBtn}>
//           {loading ? "Creating..." : "Add Room"}
//         </button>
//       </div>

//       {/* ROOM GRID */}
//       <div style={styles.grid}>
//         {rooms.map((r: any) => (
//           <div key={r._id} style={styles.card}>
//             <div style={styles.cardHeader}>
//               <h3>Room {r.roomNumber}</h3>

//               <span
//                 style={{
//                   ...styles.badge,
//                   background:
//                     r.status === "AVAILABLE"
//                       ? "#16a34a"
//                       : r.status === "MAINTENANCE"
//                       ? "#dc2626"
//                       : "#f59e0b",
//                 }}
//               >
//                 {r.status}
//               </span>
//             </div>

//             <p>Type: {r.type}</p>
//             <p>Price: ${r.price}</p>

//             <div style={{ marginTop: 8 }}>
//               {r.facilities?.map((f: string, i: number) => (
//                 <span key={i} style={styles.facilityChip}>
//                   {f}
//                 </span>
//               ))}
//             </div>

//             {r.status === "MAINTENANCE" && (
//               <div style={styles.maintenanceBox}>
//                 <p>
//                   <b>Reason:</b> {r.maintenanceReason}
//                 </p>
//               </div>
//             )}

//             <div style={styles.actions}>
//               {r.status !== "MAINTENANCE" ? (
//                 <button
//                   onClick={() => setMaintenance(r._id)}
//                   style={styles.warnBtn}
//                 >
//                   Maintenance
//                 </button>
//               ) : (
//                 <button
//                   onClick={() => returnToService(r._id)}
//                   style={styles.successBtn}
//                 >
//                   Return To Service
//                 </button>
//               )}

//               <button
//                 onClick={() => openEdit(r)}
//                 style={styles.editBtn}
//               >
//                 Edit Room
//               </button>

//               <button
//                 onClick={() => deleteRoom(r._id)}
//                 style={styles.deleteBtn}
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* EDIT MODAL */}
//       {editRoom && (
//         <div style={modalOverlay}>
//           <div style={modalBox}>
//             <h2>Edit Room</h2>

//             <input
//               value={editRoom.roomNumber}
//               onChange={(e) =>
//                 setEditRoom({
//                   ...editRoom,
//                   roomNumber: e.target.value,
//                 })
//               }
//               placeholder="Room Number"
//               style={styles.input}
//             />

//             <select
//               value={editRoom.type}
//               onChange={(e) =>
//                 setEditRoom({
//                   ...editRoom,
//                   type: e.target.value,
//                 })
//               }
//               style={styles.input}
//             >
//               <option value="single">Single</option>
//               <option value="double">Double</option>
//               <option value="suite">Suite</option>
//             </select>

//             <input
//               type="number"
//               value={editRoom.price}
//               onChange={(e) =>
//                 setEditRoom({
//                   ...editRoom,
//                   price: Number(e.target.value),
//                 })
//               }
//               style={styles.input}
//             />

//             <select
//               value={editRoom.status}
//               onChange={(e) =>
//                 setEditRoom({
//                   ...editRoom,
//                   status: e.target.value,
//                 })
//               }
//               style={styles.input}
//             >
//               <option value="AVAILABLE">AVAILABLE</option>
//               <option value="MAINTENANCE">MAINTENANCE</option>
//               <option value="OCCUPIED">OCCUPIED</option>
//             </select>

//             <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
//               <button onClick={updateRoom} style={styles.primaryBtn}>
//                 Save
//               </button>

//               <button
//                 onClick={() => setEditRoom(null)}
//                 style={styles.deleteBtn}
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// /* ---------------- STYLES ---------------- */

// const styles: any = {
//   container: {
//     padding: 20,
//     background: "#f8fafc",
//     minHeight: "100vh",
//     color: "black",
//   },
//   title: {
//     marginBottom: 20,
//   },
//   createCard: {
//     background: "#fff",
//     padding: 20,
//     borderRadius: 12,
//     marginBottom: 20,
//   },
//   formRow: {
//     display: "flex",
//     gap: 10,
//   },
//   input: {
//     padding: 10,
//     borderRadius: 8,
//     border: "1px solid #ddd",
//     flex: 1,
//   },
//   primaryBtn: {
//     marginTop: 15,
//     padding: "10px 15px",
//     background: "#2563eb",
//     color: "white",
//     border: "none",
//     borderRadius: 8,
//   },
//   grid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
//     gap: 15,
//   },
//   card: {
//     background: "#fff",
//     padding: 15,
//     borderRadius: 12,
//   },
//   cardHeader: {
//     display: "flex",
//     justifyContent: "space-between",
//   },
//   badge: {
//     padding: "4px 8px",
//     borderRadius: 6,
//     color: "white",
//     fontSize: 12,
//   },
//   facilityChip: {
//     padding: "3px 8px",
//     margin: "2px",
//     background: "#e2e8f0",
//     borderRadius: 6,
//     display: "inline-block",
//   },
//   facilityTag: {
//     display: "flex",
//     gap: 5,
//   },
//   facilitiesBox: {
//     display: "flex",
//     flexWrap: "wrap",
//     gap: 10,
//   },
//   maintenanceBox: {
//     marginTop: 10,
//     background: "#fee2e2",
//     padding: 10,
//     borderRadius: 8,
//   },
//   actions: {
//     marginTop: 10,
//     display: "flex",
//     gap: 8,
//     flexWrap: "wrap",
//   },
//   warnBtn: {
//     background: "#f59e0b",
//     color: "white",
//     border: "none",
//     padding: "6px 10px",
//     borderRadius: 6,
//   },
//   successBtn: {
//     background: "#16a34a",
//     color: "white",
//     border: "none",
//     padding: "6px 10px",
//     borderRadius: 6,
//   },
//   editBtn: {
//     background: "#0ea5e9",
//     color: "white",
//     border: "none",
//     padding: "6px 10px",
//     borderRadius: 6,
//   },
//   deleteBtn: {
//     background: "#ef4444",
//     color: "white",
//     border: "none",
//     padding: "6px 10px",
//     borderRadius: 6,
//   },
// };

// /* ---------------- MODAL ---------------- */

// const modalOverlay = {
//   position: "fixed",
//   top: 0,
//   left: 0,
//   right: 0,
//   bottom: 0,
//   background: "rgba(0,0,0,0.5)",
//   display: "flex",
//   justifyContent: "center",
//   alignItems: "center",
//   zIndex: 9999,
// };

// const modalBox = {
//   background: "#fff",
//   padding: 20,
//   borderRadius: 12,
//   width: 400,
// };


"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminFetch";

export default function RoomsPage() {
  const [rooms, setRooms] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    roomNumber: "",
    type: "single",
    price: 0,
    facilities: ["WiFi", "TV", "AC"],
  });

  const [selectedFacilities, setSelectedFacilities] = useState<string[]>(form.facilities);

  const [editRoom, setEditRoom] = useState<any | null>(null);

  // ---------------- LOAD ROOMS ----------------
  async function loadRooms() {
    const res = await adminFetch("/admin/rooms");
    if (res?.ok) setRooms(res.rooms || []);
  }

  useEffect(() => {
    loadRooms();
  }, []);

  // ---------------- CREATE ROOM ----------------
  async function createRoom() {
    setLoading(true);

    const res = await adminFetch("/admin/rooms", {
      method: "POST",
      body: JSON.stringify({
        ...form,
        facilities: selectedFacilities,
      }),
    });

    setLoading(false);

    if (res?.ok) {
      setForm({ roomNumber: "", type: "single", price: 0, facilities: [] });
      setSelectedFacilities([]);
      loadRooms();
    }
  }

  // ---------------- FIXED IMAGE UPLOAD ----------------
  async function uploadImages(roomId: string, files: FileList | null) {
    if (!files || !roomId) return;

    const formData = new FormData();

    Array.from(files).forEach((file) => {
      formData.append("images", file);
    });

    const token = localStorage.getItem("token");

    const res = await fetch(
      `http://localhost:5000/admin/rooms/${roomId}/images`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      }
    );

    const data = await res.json();

    if (data.ok) {
      alert("Images uploaded successfully");

      // IMPORTANT FIX: reload proper function
      loadRooms();
    } else {
      alert(data.message || "Upload failed");
    }
  }

  // ---------------- DELETE ROOM ----------------
  async function deleteRoom(id: string) {
    const ok = confirm("Delete this room?");
    if (!ok) return;

    const res = await adminFetch(`/admin/rooms/${id}`, {
      method: "DELETE",
    });

    if (res?.ok) loadRooms();
  }

  // ---------------- TOGGLE FACILITY ----------------
  function toggleFacility(item: string) {
    setSelectedFacilities((prev) =>
      prev.includes(item)
        ? prev.filter((f) => f !== item)
        : [...prev, item]
    );
  }

  return (
    <div style={styles.container}>
      <h1>🏨 Rooms Admin Panel</h1>

      {/* CREATE */}
      <div style={styles.card}>
        <input
          placeholder="Room Number"
          value={form.roomNumber}
          onChange={(e) =>
            setForm({ ...form, roomNumber: e.target.value })
          }
          style={styles.input}
        />

        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) =>
            setForm({ ...form, price: Number(e.target.value) })
          }
          style={styles.input}
        />

        <button onClick={createRoom} style={styles.btn}>
          {loading ? "Creating..." : "Create Room"}
        </button>
      </div>

      {/* ROOMS GRID */}
      <div style={styles.grid}>
        {rooms.map((r) => (
          <div key={r._id} style={styles.card}>
            <h3>Room {r.roomNumber}</h3>
            <p>{r.type}</p>
            <p>${r.price}</p>

            {/* FIXED IMAGE UPLOAD (NO room BUG) */}
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => uploadImages(r._id, e.target.files)}
            />

            {/* SHOW IMAGES */}
            <div style={{ display: "flex", gap: 5, marginTop: 10 }}>
              {r.images?.map((img: string, i: number) => (
                <img
                  key={i}
                  src={`http://localhost:5000${img}`}
                  width={60}
                  height={60}
                  style={{ objectFit: "cover", borderRadius: 6 }}
                />
              ))}
            </div>

            <button
              onClick={() => deleteRoom(r._id)}
              style={styles.deleteBtn}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* STYLES */
const styles: any = {
  container: { padding: 20 },
  card: {
    background: "#fff",
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    color:"#000"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: 10,
  },
  input: {
    width: "100%",
    padding: 10,
    marginBottom: 10,
  },
  btn: {
    padding: 10,
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: 6,
  },
  deleteBtn: {
    marginTop: 10,
    padding: 8,
    background: "red",
    color: "white",
    border: "none",
  },
};