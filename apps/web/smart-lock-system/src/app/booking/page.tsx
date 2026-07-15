"use client";

import type { CSSProperties } from "react";
import { Suspense, useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";
import { adminFetch } from "@/lib/adminFetch";

type Room = {
  _id?: string;
  roomNumber?: string | number;
  type?: string;
  price?: number;
  images?: string[];
  coverImage?: string;
};

type GuestUser = {
  fullName?: string;
  phone?: string;
  email?: string;
};

type PaymentTiming = "PAY_NOW" | "PAY_LATER";
type PaymentMethod = "PAYSTACK" | "CASH";
type PaystackChannel = "checkout" | "mobile_money" | "ussd";

type BookingResult = {
  bookingId?: string;
  paymentStatus?: string;
  amount?: number;
  paymentMethod?: string;
  paymentNote?: string;
  paymentAuthorizationUrl?: string;
};

const paystackChannels: Array<{ value: PaystackChannel; label: string }> = [
  { value: "checkout", label: "Paystack checkout" },
  { value: "mobile_money", label: "Paystack Mobile Money" },
  { value: "ussd", label: "Paystack USSD" },
];

export default function BookingPage() {
  return (
    <Suspense fallback={<div style={styles.loading}>Loading booking experience...</div>}>
      <BookingPageContent />
    </Suspense>
  );
}

function BookingPageContent() {
  const params = useSearchParams();
  const router = useRouter();
  const roomId = params.get("roomId");

  const getGuestFromStorage = useCallback(() => {
    if (typeof window === "undefined") return { fullName: "", phone: "", email: "" };

    try {
      const savedGuest = localStorage.getItem("guest_user") || localStorage.getItem("user");
      if (!savedGuest) return { fullName: "", phone: "", email: "" };
      const parsedGuest = JSON.parse(savedGuest) as GuestUser;
      return {
        fullName: parsedGuest.fullName || "",
        phone: parsedGuest.phone || "",
        email: parsedGuest.email || "",
      };
    } catch {
      return { fullName: "", phone: "", email: "" };
    }
  }, []);

  const [room, setRoom] = useState<Room | null>(null);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [loading, setLoading] = useState(false);
  const [paymentTiming, setPaymentTiming] = useState<PaymentTiming>("PAY_NOW");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("PAYSTACK");
  const [paymentChannel, setPaymentChannel] = useState<PaystackChannel>("checkout");
  const [paymentPhone, setPaymentPhone] = useState(getGuestFromStorage().phone);
  const [bookingResult, setBookingResult] = useState<BookingResult | null>(null);
  const [authReady] = useState(() => {
    if (typeof window === "undefined") return false;
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    return Boolean(token && role === "guest");
  });

  const [fullName, setFullName] = useState(getGuestFromStorage().fullName);
  const [phone, setPhone] = useState(getGuestFromStorage().phone);
  const [email, setEmail] = useState(getGuestFromStorage().email);

  const loadRoom = useCallback(async () => {
    const res = await adminFetch("/admin/rooms");
    if (res?.ok) {
      const found = res.rooms.find((r: Room) => r._id === roomId);
      setRoom(found || null);
    }
  }, [roomId]);

  useEffect(() => {
    if (!authReady && typeof window !== "undefined") {
      router.replace(roomId ? `/signup?roomId=${roomId}` : "/signup");
    }
  }, [authReady, roomId, router]);

  useEffect(() => {
    if (authReady) {
      const timer = window.setTimeout(() => {
        void loadRoom();
      }, 0);

      return () => window.clearTimeout(timer);
    }
  }, [authReady, loadRoom]);

  function calculateDays() {
    if (!checkIn || !checkOut) return 0;
    const diff = new Date(checkOut).getTime() - new Date(checkIn).getTime();
    return Math.max(Math.ceil(diff / (1000 * 3600 * 24)), 0);
  }

  const totalPrice = calculateDays() * (room?.price || 0);
  const selectedPaystackChannel = paystackChannels.find((channel) => channel.value === paymentChannel);
  const paymentSummary =
    paymentTiming === "PAY_LATER"
      ? "Pay later from your account"
      : paymentMethod === "CASH"
        ? "Physical cash at reception"
        : `${selectedPaystackChannel?.label || "Paystack checkout"} now`;

  const getRoomImage = () => {
    const image = room?.coverImage || room?.images?.[0];
    if (!image) return "/hotel/default-room.jpg";
    if (image.startsWith("http")) return image;
    if (image.startsWith("/uploads")) return `http://localhost:5000${image}`;
    return image;
  };

  async function handleBooking() {
    if (!checkIn || !checkOut) return alert("Please select your stay dates");
    if (calculateDays() <= 0) return alert("Check-out date must be after check-in date");
    if (!fullName || !phone) return alert("Please confirm your guest details");
    if (paymentTiming === "PAY_NOW" && paymentMethod === "PAYSTACK" && !email) {
      return alert("Please enter your email for Paystack payment and notifications");
    }
    if (paymentTiming === "PAY_NOW" && paymentMethod === "PAYSTACK" && !paymentPhone) {
      return alert("Please enter the phone number for payment notifications");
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
        paymentChoice: paymentTiming,
        paymentMethod: paymentTiming === "PAY_NOW" ? paymentMethod : "PAY_LATER",
        paymentChannel: paymentTiming === "PAY_NOW" && paymentMethod === "PAYSTACK" ? paymentChannel : "",
        paymentPhone: paymentTiming === "PAY_NOW" && paymentMethod === "PAYSTACK" ? paymentPhone : phone,
      }),
    });

    setLoading(false);

    if (res?.ok) {
      if (res.payment?.authorizationUrl) {
        window.location.assign(res.payment.authorizationUrl);
        return;
      }

      setBookingResult({
        bookingId: res.booking?.bookingId,
        paymentStatus: res.booking?.paymentStatus,
        amount: res.booking?.amount ?? totalPrice,
        paymentMethod: res.booking?.paymentMethod,
        paymentNote: res.booking?.paymentNote,
        paymentAuthorizationUrl: res.booking?.paymentAuthorizationUrl,
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      alert(res?.message || "Booking failed");
    }
  }

  if (!authReady || !room) {
    return (
      <div style={styles.loading}>
        <div>Preparing your booking experience...</div>
      </div>
    );
  }

  if (bookingResult) {
    return (
      <div style={styles.page}>
        <div style={styles.left}>
          <div style={styles.imageBox}>
            <Image
              src={getRoomImage()}
              alt={room.type || "Hotel room"}
              fill
              unoptimized
              style={styles.image}
            />

            <div style={styles.overlay}>
              <p style={styles.eyebrow}>Reservation complete</p>
              <h1 style={styles.roomTitle}>Room {room.roomNumber}</h1>
              <p style={styles.roomType}>{room.type}</p>
            </div>
          </div>

          <div style={styles.summaryCard}>
            <h3 style={styles.cardTitle}>Booking summary</h3>
            <div style={styles.summaryRow}>
              <span>Stay length</span>
              <strong>{calculateDays()} day{calculateDays() === 1 ? "" : "s"}</strong>
            </div>
            <div style={styles.summaryRow}>
              <span>Total amount</span>
              <strong>${bookingResult.amount ?? totalPrice}</strong>
            </div>
            <div style={styles.summaryRow}>
              <span>Payment</span>
              <strong>{bookingResult.paymentStatus || "UNPAID"}</strong>
            </div>
          </div>
        </div>

        <div style={styles.right}>
          <div style={styles.successCard}>
            <p style={styles.eyebrow}>Booking confirmed</p>
            <h2 style={styles.title}>Your room is reserved</h2>
            <p style={styles.subtitle}>
              Your booking is saved to your guest account. You can return to rooms or open your
              account to manage payment and stay details.
            </p>

            <div style={styles.confirmationList}>
              <div style={styles.confirmationRow}>
                <span>Booking ID</span>
                <strong>{bookingResult.bookingId || "Pending"}</strong>
              </div>
              <div style={styles.confirmationRow}>
                <span>Payment choice</span>
                <strong>{paymentSummary}</strong>
              </div>
              <div style={styles.confirmationRow}>
                <span>Status</span>
                <strong>{bookingResult.paymentStatus || "UNPAID"}</strong>
              </div>
            </div>

            {bookingResult.paymentNote ? (
              <p style={styles.infoText}>{bookingResult.paymentNote}</p>
            ) : null}

            <div style={styles.successActions}>
              <button onClick={() => router.push("/dashboard")} style={styles.button}>
                Go to my account
              </button>
              <button onClick={() => router.push("/rooms")} style={styles.secondaryButton}>
                Back to rooms
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.left}>
        <div style={styles.imageBox}>
          <Image
            src={getRoomImage()}
            alt={room.type || "Hotel room"}
            fill
            unoptimized
            style={styles.image}
          />

          <div style={styles.overlay}>
            <p style={styles.eyebrow}>Your selected stay</p>
            <h1 style={styles.roomTitle}>Room {room.roomNumber}</h1>
            <p style={styles.roomType}>{room.type}</p>
            <p style={styles.price}>${room.price} <span>/ night</span></p>
          </div>
        </div>

        <div style={styles.summaryCard}>
          <h3 style={styles.cardTitle}>Booking summary</h3>
          <div style={styles.summaryRow}>
            <span>Stay length</span>
            <strong>{calculateDays()} day{calculateDays() === 1 ? "" : "s"}</strong>
          </div>
          <div style={styles.summaryRow}>
            <span>Estimated total</span>
            <strong>${totalPrice}</strong>
          </div>
          <div style={styles.summaryRow}>
            <span>Payment choice</span>
            <strong>{paymentSummary}</strong>
          </div>
        </div>
      </div>

      <div style={styles.right}>
        <div style={styles.topBar}>
          <div>
            <p style={styles.eyebrow}>Guest booking</p>
            <h2 style={styles.title}>Complete your stay</h2>
          </div>
          <a href={roomId ? `/signup?roomId=${encodeURIComponent(roomId)}` : "/signup"} style={styles.link}>Change account</a>
        </div>

        <p style={styles.subtitle}>Your details are already filled from your signup.</p>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Guest information</h3>

          <input
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            style={styles.input}
          />
          <input
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={styles.input}
          />
          <input
            placeholder="Email (optional)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Stay dates</h3>

          <div style={styles.row}>
            <div style={{ flex: 1 }}>
              <p style={styles.label}>Check-in</p>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                style={styles.input}
              />
            </div>

            <div style={{ flex: 1 }}>
              <p style={styles.label}>Check-out</p>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                style={styles.input}
              />
            </div>
          </div>
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Payment choice</h3>

          <div style={styles.optionGrid}>
            <button
              type="button"
              onClick={() => setPaymentTiming("PAY_NOW")}
              style={{
                ...styles.optionButton,
                ...(paymentTiming === "PAY_NOW" ? styles.optionButtonActive : {}),
              }}
            >
              Pay while booking
            </button>
            <button
              type="button"
              onClick={() => setPaymentTiming("PAY_LATER")}
              style={{
                ...styles.optionButton,
                ...(paymentTiming === "PAY_LATER" ? styles.optionButtonActive : {}),
              }}
            >
              Pay later in account
            </button>
          </div>

          {paymentTiming === "PAY_NOW" ? (
            <>
              <p style={styles.label}>Method</p>
              <div style={styles.optionGrid}>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("PAYSTACK")}
                  style={{
                    ...styles.optionButton,
                    ...(paymentMethod === "PAYSTACK" ? styles.optionButtonActive : {}),
                  }}
                >
                  Paystack
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("CASH")}
                  style={{
                    ...styles.optionButton,
                    ...(paymentMethod === "CASH" ? styles.optionButtonActive : {}),
                  }}
                >
                  Physical cash
                </button>
              </div>

              {paymentMethod === "PAYSTACK" ? (
                <>
                  <p style={styles.label}>Paystack channel</p>
                  <div style={styles.optionGrid}>
                    {paystackChannels.map((channel) => (
                      <button
                        key={channel.value}
                        type="button"
                        onClick={() => setPaymentChannel(channel.value)}
                        style={{
                          ...styles.optionButton,
                          ...(paymentChannel === channel.value ? styles.optionButtonActive : {}),
                        }}
                      >
                        {channel.label}
                      </button>
                    ))}
                  </div>
                  <input
                    placeholder="Phone number for payment notifications"
                    value={paymentPhone}
                    onChange={(e) => setPaymentPhone(e.target.value)}
                    style={styles.input}
                  />
                  <p style={styles.infoText}>
                    Paystack will process the payment and the system will mark this booking paid after verification.
                  </p>
                </>
              ) : (
                <p style={styles.infoText}>
                  Physical cash bookings stay unpaid until reception collects and confirms payment.
                </p>
              )}
            </>
          ) : (
            <p style={styles.infoText}>
              Your reservation will be saved as unpaid so you can pay from your account later.
            </p>
          )}
        </div>

        <button onClick={handleBooking} disabled={loading} style={styles.button}>
          {loading ? "Processing..." : "Confirm booking"}
        </button>
      </div>
    </div>
  );
}

const styles: Record<string, CSSProperties> = {
  page: {
    display: "grid",
    gridTemplateColumns: "1.05fr 0.95fr",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f5f7ff 0%, #eef4ff 100%)",
    color: "#0f172a",
    fontFamily: "Inter, sans-serif",
  },

  loading: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #f5f7ff 0%, #eef4ff 100%)",
    color: "#0f172a",
  },

  left: {
    padding: "28px",
    background: "linear-gradient(160deg, #0f172a 0%, #1d4ed8 100%)",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },

  right: {
    padding: "34px",
    background: "rgba(255,255,255,0.84)",
    backdropFilter: "blur(20px)",
  },

  imageBox: {
    position: "relative",
    borderRadius: 24,
    overflow: "hidden",
    height: 320,
    boxShadow: "0 18px 40px rgba(15, 23, 42, 0.2)",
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
    padding: 24,
    background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
  },

  eyebrow: {
    margin: 0,
    fontSize: 12,
    letterSpacing: "0.16em",
    textTransform: "uppercase",
    opacity: 0.82,
  },

  roomTitle: {
    fontSize: 30,
    margin: "4px 0",
  },

  roomType: {
    opacity: 0.9,
    margin: "2px 0",
  },

  price: {
    fontSize: 20,
    color: "#fbbf24",
    margin: "8px 0 0",
  },

  summaryCard: {
    marginTop: 20,
    padding: 20,
    background: "rgba(255,255,255,0.12)",
    borderRadius: 18,
    border: "1px solid rgba(255,255,255,0.16)",
  },

  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 8,
    fontSize: 15,
  },

  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    marginBottom: 8,
  },

  title: {
    fontSize: 28,
    margin: "4px 0 0",
  },

  subtitle: {
    color: "#64748b",
    marginBottom: 18,
  },

  link: {
    color: "#4169e1",
    textDecoration: "none",
    fontWeight: 700,
  },

  card: {
    background: "rgba(255,255,255,0.9)",
    padding: 18,
    borderRadius: 18,
    marginBottom: 16,
    boxShadow: "0 10px 30px rgba(15, 23, 42, 0.06)",
  },

  cardTitle: {
    marginTop: 0,
    marginBottom: 10,
    fontSize: 18,
  },

  input: {
    width: "100%",
    padding: 12,
    marginTop: 10,
    borderRadius: 12,
    border: "1px solid #dbe4f0",
    background: "#f8fafc",
    color: "#0f172a",
    outline: "none",
  },

  row: {
    display: "flex",
    gap: 12,
  },

  label: {
    margin: "8px 0 0",
    fontSize: 13,
    color: "#64748b",
  },

  button: {
    width: "100%",
    padding: 14,
    borderRadius: 14,
    border: "none",
    background: "linear-gradient(90deg, #4169e1 0%, #2746b8 100%)",
    color: "#fff",
    fontSize: 16,
    cursor: "pointer",
    fontWeight: 700,
    boxShadow: "0 12px 30px rgba(65, 105, 225, 0.24)",
  },

  secondaryButton: {
    width: "100%",
    padding: 14,
    borderRadius: 14,
    border: "1px solid #cbd5e1",
    background: "#fff",
    color: "#0f172a",
    fontSize: 16,
    cursor: "pointer",
    fontWeight: 700,
  },

  optionGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: 10,
    marginTop: 10,
  },

  optionButton: {
    minHeight: 46,
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid #dbe4f0",
    background: "#f8fafc",
    color: "#0f172a",
    cursor: "pointer",
    fontWeight: 700,
  },

  optionButtonActive: {
    border: "1px solid #4169e1",
    background: "rgba(65,105,225,0.1)",
    color: "#2746b8",
  },

  infoText: {
    margin: "12px 0 0",
    color: "#64748b",
    fontSize: 13,
    lineHeight: 1.5,
  },

  successCard: {
    background: "rgba(255,255,255,0.94)",
    padding: 28,
    borderRadius: 18,
    boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)",
  },

  confirmationList: {
    display: "grid",
    gap: 10,
    margin: "20px 0",
  },

  confirmationRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: 12,
    padding: "12px 0",
    borderBottom: "1px solid #e2e8f0",
    color: "#475569",
  },

  successActions: {
    display: "grid",
    gap: 10,
    marginTop: 22,
  },
};
