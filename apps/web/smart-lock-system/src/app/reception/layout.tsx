"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ReceptionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const linkStyle = (path: string) => ({
    padding: "10px 12px",
    borderRadius: "8px",
    textDecoration: "none",
    color: "white",
    background: pathname === path ? "#2563eb" : "transparent",
  });

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <aside
        style={{
          width: 250,
          background: "#111827",
          color: "white",
          padding: 20,
        }}
      >
        <h2>Reception Panel</h2>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            marginTop: 20,
          }}
        >
          <Link
            href="/reception/dashboard"
            style={linkStyle("/reception/dashboard")}
          >
            Dashboard
          </Link>

          <Link
            href="/reception/bookings"
            style={linkStyle("/reception/bookings")}
          >
            Bookings
          </Link>

          <Link
            href="/reception/tags"
            style={linkStyle("/reception/tags")}
          >
            RFID Assignment
          </Link>

          <Link href="/reception/checkin">
            Check-In
            </Link>

            <Link href="/reception/checkout">
            Check-Out
            </Link>
        </div>
      </aside>

      <main style={{ flex: 1, padding: 20 }}>
        {children}
      </main>
    </div>
  );
}