// "use client";

// import { useEffect, useState } from "react";
// import { adminFetch } from "@/lib/adminFetch";
// import { io } from "socket.io-client";
// import { useRouter } from "next/navigation";
// import Image from "next/image";

// export default function HomePage() {
//   const [rooms, setRooms] = useState<any[]>([]);
//   const [filter, setFilter] = useState("ALL");
//   const [loading, setLoading] = useState(true);

//   const router = useRouter();

//   async function loadRooms() {
//     try {
//       const res = await adminFetch("/admin/rooms");
//       if (res?.ok) setRooms(res.rooms || []);
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     loadRooms();

//     const socket = io("http://localhost:5000");

//     socket.on("room-updated", (data) => {
//       setRooms((prev) =>
//         prev.map((room) =>
//           room._id === data.roomId
//             ? { ...room, status: data.status }
//             : room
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
//       {/* HERO */}
//       <div style={styles.hero}>
//         <h1 style={styles.title}>🏨 
// Kiviz Execellent Lodge</h1>
//         <p style={styles.subtitle}>
//           Find your perfect luxury stay instantly
//         </p>
//       </div>

//       {/* FILTER BAR (AIRBNB STYLE) */}
//       <div style={styles.filterBar}>
//         {["ALL", "AVAILABLE", "OCCUPIED", "MAINTENANCE"].map((f) => (
//           <button
//             key={f}
//             onClick={() => setFilter(f)}
//             style={{
//               ...styles.filterBtn,
//               background:
//                 filter === f
//                   ? "rgba(65,105,225,0.9)"
//                   : "rgba(255,255,255,0.08)",
//               transform: filter === f ? "scale(1.05)" : "scale(1)",
//             }}
//           >
//             {f}
//           </button>
//         ))}
//       </div>

//       {/* STATES */}
//       {loading && <div style={styles.center}>Loading rooms...</div>}

//       {!loading && filteredRooms.length === 0 && (
//         <div style={styles.center}>No rooms found.</div>
//       )}

//       {/* GRID */}
//       <div style={styles.grid}>
//         {filteredRooms.map((room) => (
//           <div key={room._id} style={styles.card}>
//             {/* IMAGE */}
//             <div style={styles.imageWrap}>
//               <Image
//                 src={
//                   room.images?.[0]
//                     ? `http://localhost:5000${room.images[0]}`
//                     : "/hotel/default-room.jpg"
//                 }
//                 alt={room.type}
//                 fill
//                 style={styles.image}
//               />

//               <div style={styles.overlay} />

//               <div style={styles.badge(room.status)}>
//                 {room.status}
//               </div>

//               <div style={styles.priceTag}>
//                 ${room.price} <span>/ night</span>
//               </div>
//             </div>

//             {/* INFO */}
//             <div style={styles.info}>
//               <h2 style={styles.roomTitle}>
//                 Room {room.roomNumber}
//               </h2>

//               <p style={styles.type}>{room.type}</p>

//               <button
//                 style={styles.btn}
//                 onClick={() => router.push(`/rooms/${room._id}`)}
//               >
//                 View Details →
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// /* ================= STYLES ================= */

// const styles: any = {
//   page: {
//     minHeight: "100vh",
//     background: "linear-gradient(to bottom, #07121f, #0b1f4b)",
//     color: "white",
//     padding: 20,
//   },

//   hero: {
//     textAlign: "center",
//     marginBottom: 20,
//   },

//   title: {
//     fontSize: 38,
//     fontWeight: 800,
//   },

//   subtitle: {
//     opacity: 0.7,
//     marginTop: 6,
//   },

//   /* FILTER BAR */
//   filterBar: {
//     display: "flex",
//     gap: 10,
//     justifyContent: "center",
//     marginBottom: 25,

//     padding: 10,
//     borderRadius: 999,

//     background: "rgba(255,255,255,0.06)",
//     backdropFilter: "blur(12px)",
//   },

//   filterBtn: {
//     border: "none",
//     color: "white",
//     padding: "10px 16px",
//     borderRadius: 999,
//     cursor: "pointer",
//     transition: "0.3s",
//   },

//   center: {
//     textAlign: "center",
//     marginTop: 50,
//     opacity: 0.7,
//   },

//   /* GRID */
//   grid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
//     gap: 20,
//   },

//   /* CARD */
//   card: {
//     background: "rgba(255,255,255,0.05)",
//     borderRadius: 18,
//     overflow: "hidden",
//     transition: "0.3s",
//     cursor: "pointer",
//   },

//   imageWrap: {
//     position: "relative",
//     height: 220,
//     overflow: "hidden",
//   },

//   image: {
//     objectFit: "cover",
//     transition: "0.4s",
//   },

//   overlay: {
//     position: "absolute",
//     inset: 0,
//     background:
//       "linear-gradient(to top, rgba(0,0,0,0.6), transparent)",
//   },

//   badge: (status: string) => ({
//     position: "absolute",
//     top: 12,
//     left: 12,
//     padding: "6px 12px",
//     borderRadius: 999,
//     fontSize: 11,
//     fontWeight: 600,
//     background:
//       status === "AVAILABLE"
//         ? "rgba(22,163,74,0.9)"
//         : status === "MAINTENANCE"
//         ? "rgba(245,158,11,0.9)"
//         : "rgba(220,38,38,0.9)",
//     backdropFilter: "blur(10px)",
//   }),

//   priceTag: {
//     position: "absolute",
//     bottom: 12,
//     right: 12,
//     background: "rgba(0,0,0,0.5)",
//     padding: "6px 10px",
//     borderRadius: 10,
//     fontWeight: 700,
//   },

//   info: {
//     padding: 15,
//   },

//   roomTitle: {
//     fontSize: 18,
//     fontWeight: 700,
//   },

//   type: {
//     opacity: 0.7,
//     marginTop: 4,
//   },

//   btn: {
//     marginTop: 12,
//     width: "100%",
//     padding: "10px",
//     borderRadius: 10,
//     border: "none",
//     background: "#4169E1",
//     color: "white",
//     fontWeight: 600,
//     cursor: "pointer",
//   },
// };

"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { adminFetch } from "@/lib/adminFetch";
import { io } from "socket.io-client";
import { useRouter } from "next/navigation";
import Image from "next/image";

const API_BASE = "http://localhost:5000";

type RoomRecord = {
  _id: string;
  roomNumber?: string | number;
  type?: string;
  price?: number;
  status?: string;
  images?: string[];
  coverImage?: string;
};

type RoomUpdatePayload = {
  roomId: string;
  status?: string;
  images?: string[];
  coverImage?: string;
};

export default function HomePage() {
  const [rooms, setRooms] = useState<RoomRecord[]>([]);
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  async function loadRooms() {
    try {
      const res = await adminFetch("/admin/rooms");
      if (res?.ok) setRooms(res.rooms || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRooms();

    const socket = io("http://localhost:5000");

    socket.on("room-updated", (data: RoomUpdatePayload) => {
      setRooms((prev) =>
        prev.map((room) =>
          room._id === data.roomId
            ? {
                ...room,
                status: data.status ?? room.status,
                images: data.images ?? room.images,
                coverImage: data.coverImage ?? room.coverImage,
              }
            : room
        )
      );
    });

    return () => socket.disconnect();
  }, []);

  const filteredRooms =
    filter === "ALL"
      ? rooms
      : rooms.filter((r) => r.status === filter);

  const getRoomImage = (room: RoomRecord) => {
    const image = room.coverImage || room.images?.[0];
    if (!image) return "/hotel/default-room.jpg";
    if (image.startsWith("http")) return image;
    if (image.startsWith("/uploads")) return `${API_BASE}${image}`;
    return image;
  };

  return (
    <div style={styles.page}>
      {/* HERO */}
      <div style={styles.hero}>
        <h1 style={styles.title}>🏨 Grand Royal Hotel</h1>
        <p style={styles.subtitle}>
          Live smart room availability system
        </p>
      </div>

      {/* FILTER BAR */}
      <div style={styles.filterBar}>
        {["ALL", "AVAILABLE", "OCCUPIED", "MAINTENANCE"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              ...styles.filterBtn,
              background:
                filter === f
                  ? "rgba(65,105,225,0.9)"
                  : "rgba(255,255,255,0.06)",
              transform: filter === f ? "scale(1.08)" : "scale(1)",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* LOADING */}
      {loading && <div style={styles.center}>Loading rooms...</div>}

      {/* GRID */}
      <div style={styles.grid}>
        {filteredRooms.map((room) => (
          <div key={room._id} style={styles.card}>
            {/* IMAGE */}
            <div style={styles.imageWrap}>
              <Image
                src={getRoomImage(room)}
                alt={room.type || "Hotel room"}
                fill
                unoptimized
                style={styles.image}
              />

              {/* DARK OVERLAY */}
              <div style={styles.overlay} />

              {/* STATUS PULSE */}
              <div style={styles.statusWrap}>
                <span style={styles.pulse(room.status)} />
                <div style={styles.badge(room.status)}>
                  {room.status}
                </div>
              </div>

              {/* PRICE */}
              <div style={styles.priceTag}>
                ${room.price} <span>/ night</span>
              </div>
            </div>

            {/* INFO */}
            <div style={styles.info}>
              <h2 style={styles.roomTitle}>
                Room {room.roomNumber}
              </h2>

              <p style={styles.type}>{room.type}</p>

              <button
                style={styles.btn}
                onClick={() =>
                  router.push(`/rooms/${room._id}`)
                }
              >
                View Details →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================= LEVEL 3 ANIMATED UI ================= */

type StatusStyle = (status?: string) => CSSProperties;

type RoomStyles = Record<string, CSSProperties> & {
  pulse: StatusStyle;
  badge: StatusStyle;
};

const styles: RoomStyles = {
  page: {
    minHeight: "100vh",
    background:
      "radial-gradient(circle at top, #0b1f4b, #050b1a)",
    color: "white",
    padding: 20,
  },

  hero: {
    textAlign: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 40,
    fontWeight: 800,
  },

  subtitle: {
    opacity: 0.7,
  },

  /* FILTER */
  filterBar: {
    display: "flex",
    justifyContent: "center",
    gap: 10,
    marginBottom: 25,
    padding: 10,
    borderRadius: 999,
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(12px)",
  },

  filterBtn: {
    border: "none",
    color: "white",
    padding: "10px 14px",
    borderRadius: 999,
    cursor: "pointer",
    transition: "0.3s",
  },

  /* GRID */
  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(260px,1fr))",
    gap: 20,
  },

  /* CARD */
  card: {
    borderRadius: 20,
    overflow: "hidden",
    background: "rgba(255,255,255,0.04)",
    transition: "0.4s",
    cursor: "pointer",
  },

  imageWrap: {
    position: "relative",
    height: 230,
  },

  image: {
    objectFit: "cover",
    transition: "0.5s",
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(to top, rgba(0,0,0,0.7), transparent)",
  },

  /* STATUS WITH PULSE */
  statusWrap: {
    position: "absolute",
    top: 12,
    left: 12,
    display: "flex",
    alignItems: "center",
    gap: 8,
  },

  pulse: (status?: string) => ({
    width: 10,
    height: 10,
    borderRadius: "50%",
    background:
      status === "AVAILABLE"
        ? "#22c55e"
        : status === "MAINTENANCE"
        ? "#f59e0b"
        : "#ef4444",
    boxShadow:
      status === "AVAILABLE"
        ? "0 0 12px #22c55e"
        : status === "MAINTENANCE"
        ? "0 0 12px #f59e0b"
        : "0 0 12px #ef4444",
    animation: "pulse 1.5s infinite",
  }),

  badge: (status?: string) => ({
    fontSize: 11,
    fontWeight: 700,
    padding: "4px 10px",
    borderRadius: 999,
    background:
      status === "AVAILABLE"
        ? "rgba(22,163,74,0.9)"
        : status === "MAINTENANCE"
        ? "rgba(245,158,11,0.9)"
        : "rgba(0,0,0,0.4)",
    backdropFilter: "blur(10px)",
  }),

  priceTag: {
    position: "absolute",
    bottom: 12,
    right: 12,
    background: "rgba(0,0,0,0.5)",
    padding: "6px 10px",
    borderRadius: 10,
    fontWeight: 700,
  },

  info: {
    padding: 15,
  },

  roomTitle: {
    fontSize: 18,
    fontWeight: 700,
  },

  type: {
    opacity: 0.7,
    marginTop: 4,
  },

  btn: {
    marginTop: 10,
    width: "100%",
    padding: "10px",
    borderRadius: 10,
    border: "none",
    background: "#4169E1",
    color: "white",
    fontWeight: 600,
    cursor: "pointer",
  },
};
