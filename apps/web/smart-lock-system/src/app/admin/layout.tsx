"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const linkStyle = (path: string) => ({
    padding: "8px 10px",
    borderRadius: 6,
    background: pathname === path ? "#19159c" : "transparent",
    color: "white",
    textDecoration: "none",
  });

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <aside
        style={{
          width: 220,
          background: "#111",
          color: "#fff",
          padding: 20,
        }}
      >
        <h2>Hotel Admin</h2>

        <nav
          style={{
            marginTop: 20,
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <Link href="/admin/dashboard" style={linkStyle("/admin/dashboard")}>
            Dashboard
          </Link>

          <Link href="/admin/rooms" style={linkStyle("/admin/rooms")}>
            Rooms
          </Link>

          <Link href="/admin/bookings" style={linkStyle("/admin/bookings")}>
            Bookings
          </Link>

          <Link href="/admin/tags" style={linkStyle("/admin/tags")}>
            Tags
          </Link>
            <Link href="/admin/staff" style={linkStyle("/admin/staff")}>
            Staff Management
            </Link>
         {/* <Link href="/admin/users" style={linkStyle("/admin/users")}>
            Users
          </Link>*/}

          <Link href="/admin/logs" style={linkStyle("/admin/logs")}>
            Logs
          </Link>
        </nav>
      </aside>

      <main style={{ flex: 1, padding: 20 }}>{children}</main>
    </div>
  );
}