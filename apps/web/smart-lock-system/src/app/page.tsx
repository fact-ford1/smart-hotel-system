// // "use client";

// // import { useEffect, useState } from "react";
// // import { adminFetch } from "@/lib/adminFetch";
// // import { useRouter } from "next/navigation";

// // export default function HomePage() {
// //   const [rooms, setRooms] = useState<any[]>([]);
// //   const router = useRouter();

// //   // async function loadRooms() {
// //   //   const res = await adminFetch("/admin/rooms");
// //   //   if (res?.ok) setRooms(res.rooms);
// //   // }

// //   // useEffect(() => {
// //   //   loadRooms();
// //   // }, []);

// // useEffect(() => {
// //   async function loadRooms() {
// //     const res = await adminFetch("/admin/rooms");
// //     if (res?.ok) setRooms(res.rooms);
// //   }
// //   loadRooms();
// // }, []);

// //   return (
// //     <div style={{ padding: 30, background: "#f7f8fc", minHeight: "100vh" }}>
      
// //       {/* HEADER */}
// //       <div style={{ textAlign: "center", marginBottom: 30, color:"black"}}>
// //         <h1 style={{ fontSize: 36, marginBottom: 10 }}>
// //           🏨 Welcome to Smart Hotel
// //         </h1>
// //         <p style={{ color: "gray", fontSize: 18 }}>
// //           Choose from our premium rooms available today
// //         </p>
// //       </div>

// //       {/* ROOM GRID */}
// //       <div
// //         style={{
// //           display: "grid",
// //           gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
// //           gap: 20, color:"black"
// //         }}
// //       >
// //         {rooms.map((room) => {
// //           const isMaintenance = room.status === "MAINTENANCE";
// //           const isOccupied = room.status === "OCCUPIED";

// //           return (
// //             <div
// //               key={room._id}
// //               style={{
// //                 background: "#fff",
// //                 borderRadius: 16,
// //                 padding: 20,
// //                 boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
// //                 border:
// //                   room.status === "AVAILABLE"
// //                     ? "2px solid #666667"
// //                     : "2px solid #f3c4c4",
// //                 position: "relative",
// //               }}
// //             >
// //               {/* STATUS BADGE */}
// //               <div
// //                 style={{
// //                   position: "absolute",
// //                   top: 10,
// //                   right: 10,
// //                   padding: "5px 10px",
// //                   borderRadius: 20,
// //                   fontSize: 12,
// //                   color: "#fff",
// //                   background:
// //                     room.status === "AVAILABLE"
// //                       ? "green"
// //                       : room.status === "MAINTENANCE"
// //                       ? "orange"
// //                       : "red",
// //                 }}
// //               >
// //                 {room.status}
// //               </div>

// //               {/* ROOM INFO */}
// //               <h2 style={{ marginBottom: 10 }}>Room {room.roomNumber}</h2>

// //               <p>
// //                 <b>Type:</b> {room.type}
// //               </p>

// //               <p>
// //                 <b>Price:</b> ${room.price} / night
// //               </p>

// //               {/* MAINTENANCE NOTE */}
// //               {isMaintenance && (
// //                 <p style={{ color: "orange", marginTop: 10 }}>
// //                   ⚠ {room.maintenanceNote}
// //                 </p>
// //               )}

// //               {/* BUTTONS */}
// //               <div style={{ marginTop: 15 }}>
// //                 {room.status === "AVAILABLE" && (
// //                   <button
// //                     onClick={() => router.push(`/rooms/${room._id}`)}
// //                     style={{
// //                       padding: "8px 12px",
// //                       background: "#0070f3",
// //                       color: "#fff",
// //                       border: "none",
// //                       borderRadius: 8,
// //                       cursor: "pointer",
// //                     }}
// //                   >
// //                     View Room
// //                   </button>
// //                 )}

// //                 {isMaintenance && (
// //                   <button
// //                     disabled
// //                     style={{
// //                       padding: "8px 12px",
// //                       background: "#ccc",
// //                       border: "none",
// //                       borderRadius: 8,
// //                     }}
// //                   >
// //                     Unavailable
// //                   </button>
// //                 )}

// //                 {isOccupied && (
// //                   <button
// //                     disabled
// //                     style={{
// //                       padding: "8px 12px",
// //                       background: "red",
// //                       color: "#fff",
// //                       border: "none",
// //                       borderRadius: 8,
// //                     }}
// //                   >
// //                     Occupied
// //                   </button>
// //                 )}
// //               </div>
// //             </div>
// //           );
// //         })}
// //       </div>
// //     </div>
// //   );
// // }






// //-------------------------------------------------------
// // "use client";

// // import { useEffect, useState } from "react";
// // import { adminFetch } from "@/lib/adminFetch";
// // import { useRouter } from "next/navigation";

// // export default function HomePage() {
// //   const [rooms, setRooms] = useState<any[]>([]);
// //   const router = useRouter();

// //   useEffect(() => {
// //   async function loadRooms() {
// //     const res = await adminFetch("/admin/rooms");

// //     console.log("ROOM RESPONSE:", res);

// //     if (res?.ok) {
// //       setRooms(res.rooms);
// //     } else {
// //       console.error("FAILED:", res?.message);
// //     }
// //   }

// //   loadRooms();
// // }, []);

// //   return (
// //     <div style={styles.page}>
// //       {/* HERO SECTION */}
// //       <div style={styles.hero}>
// //         <div style={styles.heroOverlay}></div>

// //         <div style={styles.heroContent}>
// //           <h1 style={styles.title}>🏨 Grand Royal Hotel</h1>
// //           <p style={styles.subtitle}>
// //             Experience luxury, comfort, and world-class hospitality
// //           </p>
// //         </div>
// //       </div>

// //       {/* ROOMS SECTION */}
// //       <div style={styles.container}>
// //         <h2 style={styles.sectionTitle}>Available Rooms</h2>

// //         <div style={styles.grid}>
// //           {rooms.map((room) => {
// //             const isMaintenance = room.status === "MAINTENANCE";
// //             const isOccupied = room.status === "OCCUPIED";

// //             return (
// //               <div key={room._id} style={styles.card}>
// //                 {/* STATUS BADGE */}
// //                 <div
// //                   style={{
// //                     ...styles.badge,
// //                     background:
// //                       room.status === "AVAILABLE"
// //                         ? "#16a34a"
// //                         : room.status === "MAINTENANCE"
// //                         ? "#f59e0b"
// //                         : "#dc2626",
// //                   }}
// //                 >
// //                   {room.status}
// //                 </div>

// //                 {/* ROOM HEADER */}
// //                 <h3 style={styles.roomTitle}>Room {room.roomNumber}</h3>

// //                 <p style={styles.type}>
// //                   {room.type?.toUpperCase()} SUITE
// //                 </p>

// //                 {/* PRICE */}
// //                 <p style={styles.price}>
// //                   ${room.price}
// //                   <span style={styles.night}> / night</span>
// //                 </p>

// //                 {/* FEATURES (SIMULATED LUXURY FEEL) */}
// //                 <div style={styles.features}>
// //                   <span>🛏 Luxury Bed</span>
// //                   <span>📶 Free WiFi</span>
// //                   <span>❄ Air Conditioning</span>
// //                 </div>

// //                 {/* BUTTONS */}
// //                 <div style={styles.buttonContainer}>
// //                   {room.status === "AVAILABLE" && (
// //                     <button
// //                       onClick={() =>
// //                         router.push(`/rooms/${room._id}`)
// //                       }
// //                       style={styles.viewBtn}
// //                     >
// //                       View Details
// //                     </button>
// //                   )}

// //                   {isMaintenance && (
// //                     <button style={styles.disabledBtn}>
// //                       Under Maintenance
// //                     </button>
// //                   )}

// //                   {isOccupied && (
// //                     <button style={styles.occupiedBtn}>
// //                       Occupied
// //                     </button>
// //                   )}
// //                 </div>
// //               </div>
// //             );
// //           })}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // /* ================= STYLES ================= */

// // const styles: any = {
// //   page: {
// //     background: "#0b1220",
// //     minHeight: "100vh",
// //     color: "white",
// //     fontFamily: "Arial",
// //   },

// //   /* HERO */
// //   hero: {
// //     height: "260px",
// //     position: "relative",
// //     backgroundImage: "url('/hotel/hero.jpg')", // <-- YOUR HOTEL IMAGE PATH
// //     backgroundSize: "cover",
// //     backgroundPosition: "center",
// //   },

// //   heroOverlay: {
// //     position: "absolute",
// //     inset: 0,
// //     background: "rgba(0,0,0,0.55)",
// //   },

// //   heroContent: {
// //     position: "relative",
// //     zIndex: 2,
// //     height: "100%",
// //     display: "flex",
// //     flexDirection: "column",
// //     justifyContent: "center",
// //     paddingLeft: 20,
// //   },

// //   title: {
// //     fontSize: 28,
// //     fontWeight: "bold",
// //   },

// //   subtitle: {
// //     opacity: 0.8,
// //     marginTop: 5,
// //   },

// //   /* CONTAINER */
// //   container: {
// //     padding: 20,
// //   },

// //   sectionTitle: {
// //     fontSize: 20,
// //     marginBottom: 15,
// //   },

// //   /* GRID */
// //   grid: {
// //     display: "grid",
// //     gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
// //     gap: 16,
// //   },

// //   /* CARD */
// //   card: {
// //     background: "rgba(255,255,255,0.06)",
// //     border: "1px solid rgba(255,255,255,0.1)",
// //     borderRadius: 18,
// //     padding: 18,
// //     backdropFilter: "blur(14px)",
// //     position: "relative",
// //     transition: "0.3s",
// //     cursor: "pointer",
// //   },

// //   badge: {
// //     position: "absolute",
// //     top: 10,
// //     right: 10,
// //     padding: "4px 10px",
// //     borderRadius: 20,
// //     fontSize: 11,
// //     color: "#fff",
// //   },

// //   roomTitle: {
// //     fontSize: 18,
// //     marginBottom: 5,
// //   },

// //   type: {
// //     fontSize: 12,
// //     opacity: 0.7,
// //     letterSpacing: 1,
// //   },

// //   price: {
// //     fontSize: 22,
// //     marginTop: 10,
// //     fontWeight: "bold",
// //   },

// //   night: {
// //     fontSize: 12,
// //     opacity: 0.7,
// //   },

// //   features: {
// //     marginTop: 10,
// //     fontSize: 12,
// //     opacity: 0.8,
// //     display: "flex",
// //     flexDirection: "column",
// //     gap: 4,
// //   },

// //   buttonContainer: {
// //     marginTop: 15,
// //   },

// //   viewBtn: {
// //     width: "100%",
// //     padding: 10,
// //     borderRadius: 10,
// //     border: "none",
// //     background: "linear-gradient(90deg, #2563eb, #1d4ed8)",
// //     color: "white",
// //     cursor: "pointer",
// //     fontWeight: "bold",
// //   },

// //   disabledBtn: {
// //     width: "100%",
// //     padding: 10,
// //     borderRadius: 10,
// //     border: "none",
// //     background: "#6b7280",
// //     color: "white",
// //   },

// //   occupiedBtn: {
// //     width: "100%",
// //     padding: 10,
// //     borderRadius: 10,
// //     border: "none",
// //     background: "#dc2626",
// //     color: "white",
// //   },
// // };

// // -----------------------------------------
// "use client";

// import { useEffect, useState } from "react";
// import { adminFetch } from "@/lib/adminFetch";
// import { io } from "socket.io-client";

// export default function HomePage() {
//   const [rooms, setRooms] = useState<any[]>([]);
//   const [filter, setFilter] = useState("ALL");

//   // load rooms
//   async function loadRooms() {
//     const res = await adminFetch("/admin/rooms");
//     if (res?.ok) setRooms(res.rooms);
//   }

//   useEffect(() => {
//     loadRooms();

//     // SOCKET CONNECTION
//     const socket = io("http://localhost:5000");

//     socket.on("room-updated", (data) => {
//       setRooms((prev) =>
//         prev.map((r) =>
//           r._id === data.roomId
//             ? { ...r, status: data.status }
//             : r
//         )
//       );
//     });

//     return () => socket.disconnect();
//   }, []);

//   const filteredRooms =
//     filter === "ALL"
//       ? rooms
//       : rooms.filter((r) => r.status === filter);

//   return (
//     <div style={styles.page}>
//       {/* HEADER */}
//       <div style={styles.hero}>
//         <h1 style={styles.title}>🏨 Grand Royal Hotel</h1>
//         <p style={styles.subtitle}>
//           Live Room Occupancy Dashboard
//         </p>
//       </div>

//       {/* FILTERS */}
//       <div style={styles.filters}>
//         {["ALL", "AVAILABLE", "OCCUPIED", "MAINTENANCE"].map(
//           (f) => (
//             <button
//               key={f}
//               onClick={() => setFilter(f)}
//               style={{
//                 ...styles.filterBtn,
//                 background:
//                   filter === f ? "#2563eb" : "#1f2937",
//               }}
//             >
//               {f}
//             </button>
//           )
//         )}
//       </div>

//       {/* GRID */}
//       <div style={styles.grid}>
//         {filteredRooms.map((room) => (
//           <div key={room._id} style={styles.card}>
//             <div style={styles.badge(room.status)}>
//               {room.status}
//             </div>


// {/*-------------------------------------*/}


// <img
//   src={
//     room.images?.[0]
//       ? `http://localhost:5000${room.images[0]}`
//       : "/hotel/default-room.jpg"
//   }
//   alt={room.type}
//   style={{
//     width: "100%",
//     height: 220,
//     objectFit: "cover",
//     borderRadius: 12,
//     marginBottom: 12,
//   }}
// />


//             <h2 style={styles.room}>
//               Room {room.roomNumber}
//             </h2>

//             <p style={styles.type}>{room.type}</p>

//             <p style={styles.price}>
//               ${room.price} <span>/ night</span>
//             </p>

//             <button style={styles.btn}>View Details</button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// /* ================= STYLES ================= */

// const styles: any = {
//   page: {
//     background: "#0b1220",
//     minHeight: "100vh",
//     color: "white",
//     padding: 20,
//   },

//   hero: {
//     textAlign: "center",
//     marginBottom: 20,
//   },

//   title: {
//     fontSize: 28,
//     fontWeight: "bold",
//   },

//   subtitle: {
//     opacity: 0.7,
//   },

//   filters: {
//     display: "flex",
//     gap: 10,
//     justifyContent: "center",
//     marginBottom: 20,
//     flexWrap: "wrap",
//   },

//   filterBtn: {
//     padding: "8px 14px",
//     borderRadius: 20,
//     border: "none",
//     color: "white",
//     cursor: "pointer",
//   },

//   grid: {
//     display: "grid",
//     gridTemplateColumns:
//       "repeat(auto-fit, minmax(240px, 1fr))",
//     gap: 15,
//   },

//   card: {
//     background: "#111827",
//     padding: 16,
//     borderRadius: 16,
//     position: "relative",
//     transition: "0.3s",
//   },

//   badge: (status: string) => ({
//     position: "absolute",
//     top: 10,
//     right: 10,
//     fontSize: 11,
//     padding: "4px 8px",
//     borderRadius: 12,
//     background:
//       status === "AVAILABLE"
//         ? "green"
//         : status === "MAINTENANCE"
//         ? "orange"
//         : "red",
//   }),

//   room: {
//     fontSize: 18,
//     marginBottom: 5,
//   },

//   type: {
//     opacity: 0.7,
//     fontSize: 13,
//   },

//   price: {
//     fontSize: 20,
//     marginTop: 10,
//   },

//   btn: {
//     marginTop: 12,
//     width: "100%",
//     padding: 10,
//     borderRadius: 10,
//     border: "none",
//     background: "#2563eb",
//     color: "white",
//   },
// };

"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminFetch";
import { io } from "socket.io-client";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function HomePage() {
  const [rooms, setRooms] = useState<any[]>([]);
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  async function loadRooms() {
    try {
      const res = await adminFetch("/admin/rooms");

      console.log("ROOM RESPONSE:", res);

      if (res?.ok) {
        setRooms(res.rooms || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRooms();

    const socket = io("http://localhost:5000");

    socket.on("room-updated", (data) => {
      setRooms((prev) =>
        prev.map((room) =>
          room._id === data.roomId
            ? { ...room, status: data.status }
            : room
        )
      );
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const filteredRooms =
    filter === "ALL"
      ? rooms
      : rooms.filter(
          (room) => room.status === filter
        );

  return (
    <div style={styles.page}>
      {/* HERO */}
      <div style={styles.hero}>
        <h1 style={styles.title}>
          🏨 Grand Royal Hotel
        </h1>

        <p style={styles.subtitle}>
          Live Room Occupancy Dashboard
        </p>
      </div>

      {/* FILTERS */}
      <div style={styles.filters}>
        {[
          "ALL",
          "AVAILABLE",
          "OCCUPIED",
          "MAINTENANCE",
        ].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              ...styles.filterBtn,
              background:
                filter === f
                  ? "#2563eb"
                  : "#1f2937",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* LOADING */}
      {loading && (
        <div style={styles.center}>
          Loading rooms...
        </div>
      )}

      {/* EMPTY */}
      {!loading &&
        filteredRooms.length === 0 && (
          <div style={styles.center}>
            No rooms found.
          </div>
        )}

      {/* ROOM GRID */}
      <div style={styles.grid}>
        {filteredRooms.map((room) => (
          <div
            key={room._id}
            style={styles.card}
          >
            {/* STATUS */}
            <div
              style={styles.badge(
                room.status
              )}
            >
              {room.status}
            </div>

            {/* ROOM IMAGE */}
            <div style={styles.imageWrapper}>
              <Image
                src={
                  room.images?.[0]
                    ? `http://localhost:5000${room.images[0]}`
                    : "/hotel/default-room.jpg"
                }
                alt={room.type}
                fill
                style={{
                  objectFit: "cover",
                }}
              />

{/* 
              <Image
  src="/hotel/default-room.jpg"
  width={300}
  height={200}
  alt="test"
/> */}
            </div>

            {/* INFO */}
            <h2 style={styles.room}>
              Room {room.roomNumber}
            </h2>

            <p style={styles.type}>
              {room.type}
            </p>

            <p style={styles.price}>
              ${room.price}
              <span style={styles.night}>
                {" "}
                / night
              </span>
            </p>

            {/* BUTTON */}
            <button
              style={styles.btn}
              onClick={() =>
                router.push(
                  `/rooms/${room._id}`
                )
              }
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles: any = {
  page: {
    minHeight: "100vh",
    background:
      "linear-gradient(to bottom, #081120, #111827)",
    color: "white",
    padding: 20,
  },

  hero: {
    textAlign: "center",
    marginBottom: 25,
  },

  title: {
    fontSize: 34,
    fontWeight: 700,
  },

  subtitle: {
    opacity: 0.7,
    marginTop: 8,
  },

  filters: {
    display: "flex",
    gap: 10,
    justifyContent: "center",
    flexWrap: "wrap",
    marginBottom: 25,
  },

  filterBtn: {
    border: "none",
    color: "#fff",
    padding: "10px 18px",
    borderRadius: 30,
    cursor: "pointer",
    transition: "0.3s",
  },

  center: {
    textAlign: "center",
    marginTop: 50,
    opacity: 0.7,
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(280px,1fr))",
    gap: 20,
  },

  card: {
    background: "#111827",
    borderRadius: 18,
    overflow: "hidden",
    position: "relative",
    boxShadow:
      "0 10px 25px rgba(0,0,0,0.35)",
    transition: "0.3s",
  },

  imageWrapper: {
    position: "relative",
    width: "100%",
    height: 220,
  },

  badge: (status: string) => ({
    position: "absolute",
    top: 12,
    right: 12,
    zIndex: 2,
    padding: "5px 10px",
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 600,
    color: "#fff",
    background:
      status === "AVAILABLE"
        ? "#16a34a"
        : status === "MAINTENANCE"
        ? "#f59e0b"
        : "#dc2626",
  }),

  room: {
    fontSize: 20,
    padding: "15px 15px 0",
  },

  type: {
    opacity: 0.7,
    padding: "0 15px",
  },

  price: {
    padding: "10px 15px",
    fontSize: 24,
    fontWeight: 700,
  },

  night: {
    fontSize: 13,
    opacity: 0.7,
  },

  btn: {
    width: "calc(100% - 30px)",
    margin: 15,
    border: "none",
    borderRadius: 10,
    padding: 12,
    background: "#2563eb",
    color: "#fff",
    fontWeight: 600,
    cursor: "pointer",
  },
};