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

  // GUEST INFO
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  // LOAD ROOM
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

  // CALCULATE DAYS
  function calculateDays() {
    if (!checkIn || !checkOut) return 0;

    const start = new Date(checkIn);
    const end = new Date(checkOut);

    const diff = end.getTime() - start.getTime();
    return Math.max(diff / (1000 * 3600 * 24), 0);
  }

  const totalPrice = calculateDays() * (room?.price || 0);

  // SUBMIT BOOKING
  async function handleBooking() {
    if (!checkIn || !checkOut) {
      alert("Please select dates");
      return;
    }

    if (!fullName || !phone) {
      alert("Please enter guest details");
      return;
    }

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
      <div style={{ padding: 40 }}>
        <h2>Loading room...</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: 30, background: "#f7f8fc", minHeight: "100vh", color: "black" }}>
      <h1 style={{ fontWeight: "bold" }}>
        Book Room {room.roomNumber}
      </h1>

      {/* ROOM INFO */}
      <div style={card}>
        <p><b>Type:</b> {room.type}</p>
        <p><b>Price:</b> ${room.price} per night</p>
        <p><b>Status:</b> {room.status}</p>
      </div>

      {/* GUEST INFO */}
      <div style={card}>
        <h3>Guest Information</h3>

        <input
          placeholder="Full Name"
          onChange={(e) => setFullName(e.target.value)}
          style={input}
        />

        <input
          placeholder="Phone Number"
          onChange={(e) => setPhone(e.target.value)}
          style={input}
        />

        <input
          placeholder="Email (optional)"
          onChange={(e) => setEmail(e.target.value)}
          style={input}
        />
      </div>

      {/* DATE PICKERS */}
      <div style={card}>
        <h3>Select Dates</h3>

        <div style={{ display: "flex", gap: 20 }}>
          <div>
            <p>Check-in</p>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              style={input}
            />
          </div>

          <div>
            <p>Check-out</p>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              style={input}
            />
          </div>
        </div>
      </div>

      {/* SUMMARY */}
      <div style={card}>
        <h3>Booking Summary</h3>
        <p>Days: {calculateDays()}</p>
        <p>
          Total Price: <b>${totalPrice}</b>
        </p>
      </div>

      {/* BUTTON */}
      <button onClick={handleBooking} disabled={loading} style={button}>
        {loading ? "Processing..." : "Confirm Booking"}
      </button>
    </div>
  );
}

/* STYLES */
const card = {
  background: "#fff",
  padding: 20,
  borderRadius: 12,
  marginTop: 20,
  boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
};

const input = {
  display: "block",
  width: "100%",
  marginBottom: 10,
  padding: 10,
  borderRadius: 8,
  border: "1px solid #ccc",
};

const button = {
  marginTop: 20,
  padding: "12px 20px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: 10,
  cursor: "pointer",
  fontSize: 16,
};