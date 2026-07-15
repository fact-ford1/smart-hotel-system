"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const navItems = [
  { label: "Dashboard", href: "/reception/dashboard" },
  { label: "Front Desk", href: "/reception" },
  { label: "Reservations", href: "/reception/bookings" },
  { label: "Tags", href: "/reception/tags" },
  { label: "Check-In", href: "/reception/checkin" },
  { label: "Check-Out", href: "/reception/checkout" },
  // { label: "Smart Access", href: "/reception/occupancy" },
  { label: "Guests", href: "/reception/guests" },
  { label: "Rooms", href: "/reception/rooms" },
  // { label: "Housekeeping", href: "/reception/housekeeping" },
  { label: "Payments", href: "/reception/payments" },
  { label: "Reports", href: "/reception/reports" },
  { label: "Support", href: "/reception/support" },
  { label: "Profile", href: "/reception/profile" },
  { label: "Logout", href: null },
] as const;

export default function ReceptionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (href: string | null) => {
    if (!href) return false;
    if (href === "/reception") return pathname === href;
    return pathname === href || pathname.startsWith(href);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  return (
    <div style={styles.shell}>
      <aside style={styles.sidebar}>
        <div style={styles.brandWrap}>
          <div style={styles.brandLogo}>🏨</div>
          <div>
            <div style={styles.brandTitle}>Kiviz</div>
            <div style={styles.brandSubtitle}>Reception Suite</div>
          </div>
        </div>

        <nav style={styles.navList}>
          {navItems.map((item) =>
            item.href ? (
              <Link
                key={item.label}
                href={item.href}
                style={{ ...styles.navLink, ...(isActive(item.href) ? styles.navLinkActive : {}) }}
              >
                {item.label}
              </Link>
            ) : (
              <button key={item.label} onClick={handleLogout} style={styles.navButton}>
                {item.label}
              </button>
            )
          )}
        </nav>
      </aside>

      <main style={styles.mainArea}>
        <header style={styles.topBar}>
          <div>
            <div style={styles.eyebrow}>Front desk portal</div>
            <div style={styles.topTitle}>Receptionist operations</div>
          </div>
          <div style={styles.topRight}>
            <div style={styles.topPill}>Shift • Morning</div>
            <div style={styles.avatar}>RS</div>
          </div>
        </header>

        {children}
      </main>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  shell: {
    display: "flex",
    minHeight: "100vh",
    background: "#f7faff",
    color: "#0B1F4B",
  },
  sidebar: {
    width: 250,
    background: "linear-gradient(180deg, #0B1F4B 0%, #112a66 100%)",
    color: "white",
    padding: "24px 18px",
    display: "flex",
    flexDirection: "column",
    gap: 20,
    position: "sticky",
    top: 0,
    height: "100vh",
    alignSelf: "flex-start",
  },
  brandWrap: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  brandLogo: {
    width: 44,
    height: 44,
    borderRadius: 14,
    background: "rgba(255,255,255,0.14)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 20,
  },
  brandTitle: {
    fontWeight: 700,
    fontSize: 16,
  },
  brandSubtitle: {
    fontSize: 12,
    opacity: 0.72,
  },
  navList: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    marginTop: 8,
  },
  navLink: {
    textDecoration: "none",
    color: "white",
    padding: "10px 12px",
    borderRadius: 10,
    fontSize: 14,
    background: "transparent",
  },
  navLinkActive: {
    background: "rgba(255,255,255,0.16)",
    fontWeight: 700,
  },
  navButton: {
    textAlign: "left",
    border: "none",
    color: "white",
    padding: "10px 12px",
    borderRadius: 10,
    fontSize: 14,
    background: "transparent",
    cursor: "pointer",
  },
  mainArea: {
    flex: 1,
    padding: 20,
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 18px",
    background: "rgba(255,255,255,0.9)",
    backdropFilter: "blur(14px)",
    borderRadius: 18,
    boxShadow: "0 10px 24px rgba(11,31,75,0.06)",
    marginBottom: 20,
  },
  eyebrow: {
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: "0.25em",
    color: "#4169E1",
    fontWeight: 700,
  },
  topTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: "#0B1F4B",
  },
  topRight: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  topPill: {
    padding: "8px 12px",
    background: "#eaf2ff",
    color: "#4169E1",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 700,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #4169E1, #0B1F4B)",
    color: "white",
    fontWeight: 700,
  },
};