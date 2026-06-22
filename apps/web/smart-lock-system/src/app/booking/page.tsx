// "use client";

// import { useEffect, useState } from "react";
// import { useSearchParams, useRouter } from "next/navigation";
// import { adminFetch } from "@/lib/adminFetch";

// export default function BookingPage() {
//   const params = useSearchParams();
//   const router = useRouter();

//   const roomId = params.get("roomId");

//   const [room, setRoom] = useState<any>(null);
//   const [checkIn, setCheckIn] = useState("");
//   const [checkOut, setCheckOut] = useState("");
//   const [loading, setLoading] = useState(false);

//   // GUEST INFO
//   const [fullName, setFullName] = useState("");
//   const [phone, setPhone] = useState("");
//   const [email, setEmail] = useState("");

//   // LOAD ROOM
//   async function loadRoom() {
//     const res = await adminFetch("/admin/rooms");
//     if (res?.ok) {
//       const found = res.rooms.find((r: any) => r._id === roomId);
//       setRoom(found);
//     }
//   }

//   useEffect(() => {
//     loadRoom();
//   }, []);

//   // CALCULATE DAYS
//   function calculateDays() {
//     if (!checkIn || !checkOut) return 0;

//     const start = new Date(checkIn);
//     const end = new Date(checkOut);

//     const diff = end.getTime() - start.getTime();
//     return Math.max(diff / (1000 * 3600 * 24), 0);
//   }

//   const totalPrice = calculateDays() * (room?.price || 0);

//   // SUBMIT BOOKING
//   async function handleBooking() {
//     if (!checkIn || !checkOut) {
//       alert("Please select dates");
//       return;
//     }

//     if (!fullName || !phone) {
//       alert("Please enter guest details");
//       return;
//     }

//     setLoading(true);

//     const res = await adminFetch("/bookings", {
//       method: "POST",
//       body: JSON.stringify({
//         roomId,
//         fullName,
//         phone,
//         email,
//         checkInAt: checkIn,
//         checkOutAt: checkOut,
//       }),
//     });

//     setLoading(false);

//     if (res?.ok) {
//       alert("Booking successful!");
//       router.push("/");
//     } else {
//       alert(res?.message || "Booking failed");
//     }
//   }

//   if (!room) {
//     return (
//       <div style={{ padding: 40 }}>
//         <h2>Loading room...</h2>
//       </div>
//     );
//   }

//   return (
//     <div style={{ padding: 30, background: "#f7f8fc", minHeight: "100vh", color: "black" }}>
//       <h1 style={{ fontWeight: "bold" }}>
//         Book Room {room.roomNumber}
//       </h1>

//       {/* ROOM INFO */}
//       <div style={card}>
//         <p><b>Type:</b> {room.type}</p>
//         <p><b>Price:</b> ${room.price} per night</p>
//         <p><b>Status:</b> {room.status}</p>
//       </div>

//       {/* GUEST INFO */}
//       <div style={card}>
//         <h3>Guest Information</h3>

//         <input
//           placeholder="Full Name"
//           onChange={(e) => setFullName(e.target.value)}
//           style={input}
//         />

//         <input
//           placeholder="Phone Number"
//           onChange={(e) => setPhone(e.target.value)}
//           style={input}
//         />

//         <input
//           placeholder="Email (optional)"
//           onChange={(e) => setEmail(e.target.value)}
//           style={input}
//         />
//       </div>

//       {/* DATE PICKERS */}
//       <div style={card}>
//         <h3>Select Dates</h3>

//         <div style={{ display: "flex", gap: 20 }}>
//           <div>
//             <p>Check-in</p>
//             <input
//               type="date"
//               value={checkIn}
//               onChange={(e) => setCheckIn(e.target.value)}
//               style={input}
//             />
//           </div>

//           <div>
//             <p>Check-out</p>
//             <input
//               type="date"
//               value={checkOut}
//               onChange={(e) => setCheckOut(e.target.value)}
//               style={input}
//             />
//           </div>
//         </div>
//       </div>

//       {/* SUMMARY */}
//       <div style={card}>
//         <h3>Booking Summary</h3>
//         <p>Days: {calculateDays()}</p>
//         <p>
//           Total Price: <b>${totalPrice}</b>
//         </p>
//       </div>

//       {/* BUTTON */}
//       <button onClick={handleBooking} disabled={loading} style={button}>
//         {loading ? "Processing..." : "Confirm Booking"}
//       </button>
//     </div>
//   );
// }

// /* STYLES */
// const card = {
//   background: "#fff",
//   padding: 20,
//   borderRadius: 12,
//   marginTop: 20,
//   boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
// };

// const input = {
//   display: "block",
//   width: "100%",
//   marginBottom: 10,
//   padding: 10,
//   borderRadius: 8,
//   border: "1px solid #ccc",
// };

// const button = {
//   marginTop: 20,
//   padding: "12px 20px",
//   background: "#2563eb",
//   color: "#fff",
//   border: "none",
//   borderRadius: 10,
//   cursor: "pointer",
//   fontSize: 16,
// };

"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { adminFetch } from "@/lib/adminFetch";

export default function BookingPage() {
  const params = useSearchParams();
  const router = useRouter();
  const roomId = params.get("roomId");

  const [room, setRoom] = useState<any>(null);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [loading, setLoading] = useState(false);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  async function loadRoom() {
    const res = await adminFetch("/admin/rooms");
    if (res?.ok) {
      const found = res.rooms.find((r: any) => r._id === roomId);
      setRoom(found);
    }
  }

  useEffect(() => {
    loadRoom();
  }, []);

  function calculateDays() {
    if (!checkIn || !checkOut) return 0;
    const diff =
      new Date(checkOut).getTime() - new Date(checkIn).getTime();
    return Math.max(diff / (1000 * 3600 * 24), 0);
  }

  const totalPrice = calculateDays() * (room?.price || 0);

  async function handleBooking() {
    if (!checkIn || !checkOut) return alert("Select dates");
    if (!fullName || !phone) return alert("Enter guest details");

    setLoading(true);

    const res = await adminFetch("/bookings", {
      method: "POST",
      body: JSON.stringify({
        roomId,
        fullName,
        phone,
        email,
        checkInAt: checkIn,
        checkOutAt: checkOut,
      }),
    });

    setLoading(false);

    if (res?.ok) {
      alert("Booking successful!");
      router.push("/");
    } else {
      alert(res?.message || "Booking failed");
    }
  }

  if (!room) {
    return (
      <div style={styles.loading}>
        <div>Loading room details...</div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      {/* LEFT - ROOM PREVIEW */}
      <div style={styles.left}>
        <div style={styles.imageBox}>
          <img
            src={
              room.images?.[0]
                ? `http://localhost:5000${room.images[0]}`
                : "/hotel/default-room.jpg"
            }
            style={styles.image}
          />

          <div style={styles.overlay}>
            <h1 style={styles.roomTitle}>
              Room {room.roomNumber}
            </h1>
            <p style={styles.roomType}>{room.type}</p>
            <p style={styles.price}>
              ${room.price} <span>/ night</span>
            </p>
          </div>
        </div>

        <div style={styles.summaryCard}>
          <h3>Booking Summary</h3>
          <p>Days: {calculateDays()}</p>
          <p style={{ fontSize: 20, fontWeight: "bold" }}>
            Total: ${totalPrice}
          </p>
        </div>
      </div>

      {/* RIGHT - FORM */}
      <div style={styles.right}>
        <h2 style={styles.title}>Complete your booking</h2>
        <p style={styles.subtitle}>
          Fill in your details to confirm reservation
        </p>

        {/* GUEST INFO */}
        <div style={styles.card}>
          <h3>Guest Information</h3>

          <input
            placeholder="Full Name"
            onChange={(e) => setFullName(e.target.value)}
            style={styles.input}
          />
          <input
            placeholder="Phone Number"
            onChange={(e) => setPhone(e.target.value)}
            style={styles.input}
          />
          <input
            placeholder="Email (optional)"
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />
        </div>

        {/* DATES */}
        <div style={styles.card}>
          <h3>Stay Dates</h3>

          <div style={styles.row}>
            <div>
              <p>Check-in</p>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                style={styles.input}
              />
            </div>

            <div>
              <p>Check-out</p>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                style={styles.input}
              />
            </div>
          </div>
        </div>

        {/* CTA BUTTON */}
        <button
          onClick={handleBooking}
          disabled={loading}
          style={styles.button}
        >
          {loading ? "Processing..." : "Confirm Booking"}
        </button>
      </div>
    </div>
  );
}

/* ================= UI STYLES ================= */

const styles: any = {
  page: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    minHeight: "100vh",
    background: "#0b1220",
    color: "#fff",
  },

  loading: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#0b1220",
    color: "#fff",
  },

  left: {
    padding: 20,
    background: "#0f172a",
  },

  right: {
    padding: 40,
    background: "#111827",
  },

  imageBox: {
    position: "relative",
    borderRadius: 20,
    overflow: "hidden",
    height: 320,
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  overlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    background:
      "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
  },

  roomTitle: {
    fontSize: 28,
    margin: 0,
  },

  roomType: {
    opacity: 0.8,
  },

  price: {
    fontSize: 20,
    color: "#fbbf24",
  },

  summaryCard: {
    marginTop: 20,
    padding: 20,
    background: "#111827",
    borderRadius: 16,
  },

  title: {
    fontSize: 28,
    marginBottom: 5,
  },

  subtitle: {
    opacity: 0.7,
    marginBottom: 20,
  },

  card: {
    background: "#0f172a",
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },

  input: {
    width: "100%",
    padding: 12,
    marginTop: 10,
    borderRadius: 10,
    border: "1px solid #374151",
    background: "#111827",
    color: "#fff",
  },

  row: {
    display: "flex",
    gap: 15,
  },

  button: {
    width: "100%",
    padding: 15,
    borderRadius: 12,
    border: "none",
    background: "linear-gradient(90deg,#2563eb,#1d4ed8)",
    color: "#fff",
    fontSize: 16,
    cursor: "pointer",
  },
};