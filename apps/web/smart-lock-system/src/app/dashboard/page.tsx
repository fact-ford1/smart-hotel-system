"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { adminFetch } from "@/lib/adminFetch";

type User = {
  id?: string;
  _id?: string;
  fullName?: string;
  email?: string;
  phone?: string;
  role?: string;
};

type Booking = {
  _id: string;
  bookingId: string;
  roomId?: {
    _id?: string;
    roomNumber?: string | number;
    type?: string;
  };
  checkInAt: string;
  checkOutAt: string;
  status: string;
  paymentStatus: string;
  amount?: number;
  paymentMethod?: string;
  paymentProvider?: string;
  paymentAuthorizationUrl?: string;
  paymentReference?: string;
  paymentNote?: string;
};

type PaystackChannel = "checkout" | "mobile_money" | "ussd";

const paystackChannels: Array<{ value: PaystackChannel; label: string }> = [
  { value: "checkout", label: "Paystack" },
  { value: "mobile_money", label: "Mobile Money" },
  { value: "ussd", label: "USSD" },
];

export default function GuestDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [deletingBookingId, setDeletingBookingId] = useState<string | null>(null);

  const loadBookings = async () => {
    try {
      const bookingsRes = await adminFetch("/bookings/my-bookings");
      if (bookingsRes?.ok && bookingsRes.bookings) {
        setBookings(bookingsRes.bookings);
      }
    } catch (e) {
      console.error("Failed to load bookings:", e);
    }
  };

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("token");
      const role = localStorage.getItem("role");
      const userData = localStorage.getItem("user");

      if (!token || role !== "guest") {
        router.replace("/login");
        return;
      }

      if (userData) {
        try {
          setUser(JSON.parse(userData));
        } catch (e) {
          console.error("Failed to parse user data:", e);
        }
      }

      await loadBookings();
      setLoading(false);
    };

    void checkAuth();
  }, [router]);

  const upcomingBookings = bookings.filter(
    (b) => new Date(b.checkInAt) > new Date()
  );

  const activeBookings = bookings.filter(
    (b) =>
      new Date(b.checkInAt) <= new Date() && new Date(b.checkOutAt) > new Date()
  );

  const unpaidBookings = bookings.filter((booking) => booking.paymentStatus !== "PAID");
  const [payingBookingId, setPayingBookingId] = useState<string | null>(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    router.push("/login");
  };

  const handlePaystackPayment = async (booking: Booking, channel: PaystackChannel) => {
    if (!user?.phone) {
      alert("Your account needs a phone number before payment can be initiated.");
      return;
    }

    setPayingBookingId(booking._id);

    const res = await adminFetch("/payments/initiate", {
      method: "POST",
      body: JSON.stringify({
        bookingId: booking._id,
        phone: user.phone,
        channel,
      }),
    });

    setPayingBookingId(null);

    if (res?.ok) {
      if (res.payment?.authorizationUrl) {
        window.location.assign(res.payment.authorizationUrl);
        return;
      }

      alert(res.message || "Payment session created. Please continue from the payment link.");
    } else {
      alert(res?.message || "Payment failed");
    }
  };

  const handleCashPayment = () => {
    alert("Physical cash payment must be collected and confirmed by reception.");
  };

  const handleDeleteBooking = async (bookingId: string) => {
    if (!window.confirm("Cancel this booking?")) return;

    setDeletingBookingId(bookingId);
    const res = await adminFetch(`/bookings/${bookingId}`, { method: "DELETE" });
    setDeletingBookingId(null);

    if (res?.ok) {
      await loadBookings();
    } else {
      alert(res?.message || "Unable to cancel booking");
    }
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div>Loading your dashboard...</div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* SIDEBAR NAVIGATION */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <h2 style={styles.sidebarTitle}>🏨 Hotel</h2>
        </div>

        <nav style={styles.navList}>
          <button
            onClick={() => setActiveTab("dashboard")}
            style={{
              ...styles.navItem,
              background:
                activeTab === "dashboard"
                  ? "rgba(65,105,225,0.2)"
                  : "transparent",
            }}
          >
            📊 Dashboard
          </button>
          <button
            onClick={() => setActiveTab("bookings")}
            style={{
              ...styles.navItem,
              background:
                activeTab === "bookings"
                  ? "rgba(65,105,225,0.2)"
                  : "transparent",
            }}
          >
            📅 My Bookings
          </button>
          <button
            onClick={() => setActiveTab("payments")}
            style={{
              ...styles.navItem,
              background:
                activeTab === "payments"
                  ? "rgba(65,105,225,0.2)"
                  : "transparent",
            }}
          >
            💳 Payments
          </button>
          <button
            onClick={() => setActiveTab("profile")}
            style={{
              ...styles.navItem,
              background:
                activeTab === "profile"
                  ? "rgba(65,105,225,0.2)"
                  : "transparent",
            }}
          >
            👤 Profile
          </button>
          <button
            onClick={handleLogout}
            style={{
              ...styles.navItem,
              color: "#dc2626",
              borderTop: "1px solid rgba(255,255,255,0.1)",
              marginTop: "auto",
            }}
          >
            🚪 Logout
          </button>
        </nav>
      </div>

      {/* MAIN CONTENT */}
      <div style={styles.mainContent}>
        {/* HEADER */}
        <div style={styles.header}>
          <h1 style={styles.headerTitle}>
            Welcome back, {user?.fullName?.split(" ")[0]}! 👋
          </h1>
          <p style={styles.headerSubtitle}>
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <button onClick={() => router.push("/rooms")} style={styles.headerAction}>
            Browse Rooms
          </button>
        </div>

        {/* DASHBOARD TAB */}
        {activeTab === "dashboard" && (
          <div style={styles.tabContent}>
            {/* PROFILE CARD */}
            <div style={styles.profileCard}>
              <div style={styles.profileAvatar}>
                {user?.fullName?.[0]?.toUpperCase()}
              </div>
              <div>
                <h2 style={styles.profileName}>{user?.fullName}</h2>
                <p style={styles.profileEmail}>{user?.email}</p>
                <p style={styles.profilePhone}>{user?.phone}</p>
              </div>
            </div>

            {/* STATS */}
            <div style={styles.statsGrid}>
              <div style={styles.statCard}>
                <div style={styles.statValue}>
                  {upcomingBookings.length}
                </div>
                <div style={styles.statLabel}>Upcoming Bookings</div>
              </div>
              <div style={styles.statCard}>
                <div style={styles.statValue}>{activeBookings.length}</div>
                <div style={styles.statLabel}>Active Stays</div>
              </div>
              <div style={styles.statCard}>
                <div style={styles.statValue}>GH¢{bookings.reduce((sum, b) => sum + (b.amount || 0), 0)}</div>
                <div style={styles.statLabel}>Total Spent</div>
              </div>
            </div>

            {/* UPCOMING BOOKINGS */}
            {upcomingBookings.length > 0 && (
              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>📅 Upcoming Reservations</h3>
                <div style={styles.bookingsList}>
                  {upcomingBookings.map((booking) => (
                    <div key={booking._id} style={styles.bookingCard}>
                      <div style={styles.bookingHeader}>
                        <h4 style={styles.bookingTitle}>
                          Room {booking.roomId?.roomNumber || "N/A"}
                        </h4>
                        <span
                          style={{
                            ...styles.badge,
                            background:
                              booking.paymentStatus === "PAID"
                                ? "rgba(34,197,94,0.3)"
                                : "rgba(239,68,68,0.3)",
                          }}
                        >
                          {booking.paymentStatus}
                        </span>
                      </div>
                      <div style={styles.bookingDetails}>
                        <p>
                          <strong>Check-in:</strong>{" "}
                          {new Date(booking.checkInAt).toLocaleDateString()}
                        </p>
                        <p>
                          <strong>Check-out:</strong>{" "}
                          {new Date(booking.checkOutAt).toLocaleDateString()}
                        </p>
                        <p>
                          <strong>Booking ID:</strong> {booking.bookingId}
                        </p>
                      </div>
                      <div style={styles.bookingActions}>
                        <button style={styles.actionBtn}>View Details</button>
                        {booking.paymentStatus === "UNPAID" && (
                          <button
                            onClick={() => setActiveTab("payments")}
                            style={{ ...styles.actionBtn, background: "#10b981" }}
                          >
                            Make Payment
                          </button>
                        )}
                        {booking.status !== "CHECKED_IN" && booking.status !== "CHECKED_OUT" && (
                          <button
                            onClick={() => void handleDeleteBooking(booking._id)}
                            disabled={deletingBookingId === booking._id}
                            style={{ ...styles.actionBtn, background: "#dc2626", opacity: deletingBookingId === booking._id ? 0.7 : 1 }}
                          >
                            {deletingBookingId === booking._id ? "Cancelling..." : "Cancel Booking"}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ACTIVE STAYS */}
            {activeBookings.length > 0 && (
              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>🔑 Current Stay</h3>
                <div style={styles.bookingsList}>
                  {activeBookings.map((booking) => (
                    <div key={booking._id} style={styles.bookingCard}>
                      <div style={styles.bookingHeader}>
                        <h4 style={styles.bookingTitle}>
                          Room {booking.roomId?.roomNumber || "N/A"}
                        </h4>
                        <span style={{ ...styles.badge, background: "rgba(59,130,246,0.3)" }}>
                          CHECKED IN
                        </span>
                      </div>
                      <div style={styles.bookingDetails}>
                        <p>
                          <strong>Check-out:</strong>{" "}
                          {new Date(booking.checkOutAt).toLocaleDateString()}
                        </p>
                        <p>
                          <strong>Booking ID:</strong> {booking.bookingId}
                        </p>
                      </div>
                      <div style={styles.bookingActions}>
                        <button style={styles.actionBtn}>View Access PIN</button>
                        <button style={{ ...styles.actionBtn, background: "#f59e0b" }}>
                          Extend Stay
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {bookings.length === 0 && (
              <div style={styles.emptyState}>
                <p style={styles.emptyStateText}>
                  No bookings yet. Ready to explore?
                </p>
                <button
                  onClick={() => router.push("/rooms")}
                  style={styles.exploreBtn}
                >
                  Explore Rooms →
                </button>
              </div>
            )}
          </div>
        )}

        {/* BOOKINGS TAB */}
        {activeTab === "bookings" && (
          <div style={styles.tabContent}>
            <h2 style={styles.sectionTitle}>My Reservations</h2>
            {bookings.length === 0 ? (
              <div style={styles.emptyState}>
                <p style={styles.emptyStateText}>No bookings found</p>
                <button
                  onClick={() => router.push("/rooms")}
                  style={styles.exploreBtn}
                >
                  Browse Rooms
                </button>
              </div>
            ) : (
              <div style={styles.bookingsList}>
                {bookings.map((booking) => (
                  <div key={booking._id} style={styles.bookingCard}>
                    <div style={styles.bookingHeader}>
                      <h4 style={styles.bookingTitle}>
                        Room {booking.roomId?.roomNumber || "N/A"}
                      </h4>
                      <span
                        style={{
                          ...styles.badge,
                          background:
                            booking.status === "CONFIRMED"
                              ? "rgba(34,197,94,0.3)"
                              : "rgba(59,130,246,0.3)",
                        }}
                      >
                        {booking.status}
                      </span>
                    </div>
                    <div style={styles.bookingDetails}>
                      <p>
                        <strong>Check-in:</strong>{" "}
                        {new Date(booking.checkInAt).toLocaleDateString()}
                      </p>
                      <p>
                        <strong>Check-out:</strong>{" "}
                        {new Date(booking.checkOutAt).toLocaleDateString()}
                      </p>
                      <p>
                        <strong>Amount:</strong> GH¢{booking.amount || 0}
                      </p>
                    </div>
                    <div style={styles.bookingActions}>
                      <button style={styles.actionBtn}>View Full Details</button>
                      {booking.status !== "CHECKED_IN" && booking.status !== "CHECKED_OUT" && (
                        <button
                          onClick={() => void handleDeleteBooking(booking._id)}
                          disabled={deletingBookingId === booking._id}
                          style={{ ...styles.actionBtn, background: "#dc2626", opacity: deletingBookingId === booking._id ? 0.7 : 1 }}
                        >
                          {deletingBookingId === booking._id ? "Cancelling..." : "Cancel Booking"}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PAYMENTS TAB */}
        {activeTab === "payments" && (
          <div style={styles.tabContent}>
            <h2 style={styles.sectionTitle}>Payment Center</h2>
            {unpaidBookings.length === 0 ? (
              <div style={styles.emptyState}>
                <p style={styles.emptyStateText}>All your bookings are paid.</p>
                <button
                  onClick={() => router.push("/rooms")}
                  style={styles.exploreBtn}
                >
                  Browse Rooms
                </button>
              </div>
            ) : (
              <div style={styles.bookingsList}>
                {unpaidBookings.map((booking) => (
                  <div key={booking._id} style={styles.bookingCard}>
                    <div style={styles.bookingHeader}>
                      <h4 style={styles.bookingTitle}>
                        Room {booking.roomId?.roomNumber || "N/A"}
                      </h4>
                      <span style={{ ...styles.badge, background: "rgba(239,68,68,0.3)" }}>
                        {booking.paymentStatus}
                      </span>
                    </div>
                    <div style={styles.bookingDetails}>
                      <p>
                        <strong>Amount:</strong>GH¢{booking.amount || 0}
                      </p>
                      <p>
                        <strong>Check-in:</strong>{" "}
                        {new Date(booking.checkInAt).toLocaleDateString()}
                      </p>
                      {booking.paymentNote ? <p>{booking.paymentNote}</p> : null}
                    </div>
                    <div style={styles.bookingActions}>
                      {paystackChannels.map((channel) => (
                        <button
                          key={channel.value}
                          onClick={() => handlePaystackPayment(booking, channel.value)}
                          disabled={payingBookingId === booking._id}
                          style={{
                            ...styles.actionBtn,
                            background: channel.value === "ussd" ? "#0f172a" : "#10b981",
                            opacity: payingBookingId === booking._id ? 0.7 : 1,
                          }}
                        >
                          {payingBookingId === booking._id ? "Processing..." : `Pay ${channel.label}`}
                        </button>
                      ))}
                      <button
                        onClick={handleCashPayment}
                        style={{ ...styles.actionBtn, background: "#0f172a" }}
                      >
                        Pay cash
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PROFILE TAB */}
        {activeTab === "profile" && (
          <div style={styles.tabContent}>
            <h2 style={styles.sectionTitle}>Profile Settings</h2>
            <div style={styles.profileForm}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Full Name</label>
                <input
                  type="text"
                  value={user?.fullName || ""}
                  style={styles.input}
                  disabled
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Email</label>
                <input
                  type="email"
                  value={user?.email || ""}
                  style={styles.input}
                  disabled
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Phone</label>
                <input
                  type="tel"
                  value={user?.phone || ""}
                  style={styles.input}
                  disabled
                />
              </div>
              <p style={styles.infoText}>
                Contact support to update your profile information.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ==================== STYLES ==================== */

const styles: Record<string, CSSProperties> = {
  container: {
    display: "flex",
    minHeight: "100vh",
    background: "linear-gradient(to bottom, #ffffff, #f0f4ff)",
    fontFamily: "Inter, sans-serif",
  },

  sidebar: {
    width: 280,
    background: "#0B1F4B",
    color: "white",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    borderRight: "1px solid rgba(255,255,255,0.1)",
    position: "sticky",
    top: 0,
    height: "100vh",
    overflowY: "auto",
    alignSelf: "flex-start",
  },

  sidebarHeader: {
    marginBottom: 30,
    borderBottom: "1px solid rgba(255,255,255,0.1)",
    paddingBottom: 15,
  },

  sidebarTitle: {
    fontSize: 24,
    fontWeight: "bold",
    margin: 0,
    color: "#4169E1",
  },

  navList: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    flex: 1,
  },

  navItem: {
    padding: "12px 16px",
    borderRadius: 10,
    border: "none",
    color: "white",
    cursor: "pointer",
    transition: "0.3s",
    fontSize: 14,
    fontWeight: 500,
    textAlign: "left",
  },

  mainContent: {
    flex: 1,
    padding: "30px 40px",
    overflowY: "auto",
  },

  loadingContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    fontSize: 18,
    color: "#0B1F4B",
  },

  header: {
    marginBottom: 30,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 16,
  },

  headerTitle: {
    fontSize: 32,
    fontWeight: 700,
    color: "#0B1F4B",
    margin: "0 0 5px 0",
  },

  headerSubtitle: {
    fontSize: 14,
    color: "#666",
    margin: 0,
  },

  headerAction: {
    padding: "11px 18px",
    borderRadius: 8,
    border: "none",
    background: "#4169E1",
    color: "white",
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 700,
  },

  tabContent: {
    animation: "fadeIn 0.3s ease",
  },

  profileCard: {
    background: "white",
    borderRadius: 15,
    padding: 25,
    marginBottom: 25,
    display: "flex",
    gap: 20,
    alignItems: "center",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },

  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: "50%",
    background: "#4169E1",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 32,
    fontWeight: "bold",
  },

  profileName: {
    fontSize: 20,
    fontWeight: 700,
    color: "#0B1F4B",
    margin: "0 0 5px 0",
  },

  profileEmail: {
    fontSize: 14,
    color: "#666",
    margin: "0 0 3px 0",
  },

  profilePhone: {
    fontSize: 14,
    color: "#999",
    margin: 0,
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: 20,
    marginBottom: 30,
  },

  statCard: {
    background: "white",
    borderRadius: 12,
    padding: 20,
    textAlign: "center",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },

  statValue: {
    fontSize: 32,
    fontWeight: 700,
    color: "#4169E1",
    marginBottom: 5,
  },

  statLabel: {
    fontSize: 13,
    color: "#666",
  },

  section: {
    marginBottom: 30,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: 700,
    color: "#0B1F4B",
    marginBottom: 15,
    margin: "0 0 15px 0",
  },

  bookingsList: {
    display: "flex",
    flexDirection: "column",
    gap: 15,
  },

  bookingCard: {
    background: "white",
    borderRadius: 12,
    padding: 20,
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },

  bookingHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  bookingTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: "#0B1F4B",
    margin: 0,
  },

  badge: {
    padding: "6px 12px",
    borderRadius: 20,
    fontSize: 12,
    fontWeight: 600,
    color: "white",
  },

  bookingDetails: {
    marginBottom: 15,
  },

  bookingDetails_p: {
    fontSize: 14,
    color: "#666",
    margin: "8px 0",
  },

  bookingActions: {
    display: "flex",
    gap: 10,
  },

  actionBtn: {
    padding: "10px 16px",
    borderRadius: 8,
    border: "none",
    background: "#4169E1",
    color: "white",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: 600,
    transition: "0.3s",
  },

  emptyState: {
    textAlign: "center",
    padding: 40,
    background: "white",
    borderRadius: 15,
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },

  emptyStateText: {
    fontSize: 16,
    color: "#666",
    marginBottom: 20,
  },

  exploreBtn: {
    padding: "12px 24px",
    borderRadius: 8,
    border: "none",
    background: "#4169E1",
    color: "white",
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 600,
    transition: "0.3s",
  },

  profileForm: {
    background: "white",
    borderRadius: 15,
    padding: 25,
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },

  formGroup: {
    marginBottom: 20,
  },

  label: {
    display: "block",
    fontSize: 14,
    fontWeight: 600,
    color: "#0B1F4B",
    marginBottom: 8,
  },

  input: {
    width: "100%",
    padding: "10px 15px",
    borderRadius: 8,
    border: "1px solid #e5e7eb",
    fontSize: 14,
    background: "#f9fafb",
  },

  infoText: {
    fontSize: 13,
    color: "#999",
    marginTop: 15,
  },
};
