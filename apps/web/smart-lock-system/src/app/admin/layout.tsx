"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type CSSProperties, type ReactNode, type SVGProps } from "react";

const baseNavItems = [
  { label: "Dashboard", href: "/admin/dashboard" },
  { label: "Rooms", href: "/admin/rooms" },
  { label: "Bookings", href: "/admin/bookings" },
  { label: "Payments", href: "/admin/payments" },
  { label: "Tags", href: "/admin/tags" },
  { label: "Staff", href: "/admin/staff" },
  { label: "Logs", href: "/admin/logs" },
  { label: "Logout", href: null },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [now, setNow] = useState("--:--:--");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("admin-theme");
    const initialTheme = savedTheme === "light" ? "light" : "dark";
    const themeTimer = window.setTimeout(() => {
      setTheme(initialTheme);
      setHydrated(true);
    }, 0);

    const syncClock = () => {
      setNow(new Date().toLocaleTimeString());
    };
    syncClock();

    const timer = window.setInterval(syncClock, 1000);
    return () => {
      window.clearTimeout(themeTimer);
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem("admin-theme", theme);
    window.dispatchEvent(new Event("admin-theme-change"));
  }, [hydrated, theme]);

  const userRole = hydrated ? (typeof window !== "undefined" ? window.localStorage.getItem("role") : null) : null;

  const navItems = useMemo(() => {
    const isSystemAdmin = userRole === "system_admin";
    return baseNavItems.filter((item) => {
      if (item.label === "Staff") {
        return isSystemAdmin || userRole === "admin";
      }
      return true;
    });
  }, [userRole]);

  const activeLabel = useMemo(() => {
    const match = navItems.find((item) => item.href && (pathname === item.href || pathname.startsWith(item.href)));
    return match?.label ?? "Operations";
  }, [navItems, pathname]);

  const isActive = (href: string | null) => {
    if (!href) return false;
    return pathname === href || pathname.startsWith(href);
  };

  const shellStyle =
    theme === "dark"
      ? {
          background: "radial-gradient(circle at top left, #14213d 0%, #060b16 55%, #02050b 100%)",
          color: "#f8fbff",
        }
      : {
          background: "linear-gradient(135deg, #f7faff 0%, #eef3ff 100%)",
          color: "#0f172a",
        };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    router.replace("/login");
  };

  return (
    <div style={{ ...styles.shell, ...shellStyle }}>
      <aside style={{ ...styles.sidebar, ...(theme === "dark" ? styles.sidebarDark : styles.sidebarLight) }}>
        <div style={styles.brandArea}>
          <div style={styles.brandMark}>
            <DiamondIcon />
          </div>
          <div>
            <div style={styles.brandTitle}>Kiviz Admin</div>
            <div style={styles.brandSubtitle}>{userRole === "system_admin" ? "Primary administrator" : "Restricted admin"}</div>
          </div>
        </div>

        <nav style={styles.navList}>
          {navItems.map((item) =>
            item.href ? (
              <Link
                key={item.label}
                href={item.href}
                style={{
                  ...styles.navLink,
                  ...(isActive(item.href)
                    ? theme === "dark"
                      ? styles.navLinkActiveDark
                      : styles.navLinkActiveLight
                    : {}),
                }}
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

        <div style={{ ...styles.sidePanel, ...(theme === "dark" ? styles.sidePanelDark : styles.sidePanelLight) }}>
          <div style={styles.sideLabel}>Live system</div>
          <div style={styles.sideValue}>24/7 secure monitoring</div>
        </div>
      </aside>

      <main style={styles.mainArea}>
        <header style={{ ...styles.topBar, ...(theme === "dark" ? styles.topBarDark : styles.topBarLight) }}>
          <div>
            <div style={styles.eyebrow}>Enterprise control center</div>
            <div style={styles.topTitle}>{activeLabel}</div>
          </div>
          <div style={styles.topActions}>
            <div style={styles.statusPill}>{now}</div>
            <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} style={styles.toggleBtn}>
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
              <span>{theme === "dark" ? "Light" : "Dark"}</span>
            </button>
          </div>
        </header>

        <div style={styles.content}>{children}</div>
      </main>
    </div>
  );
}

function DiamondIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 2 3 12l9 10 9-10-9-10Z" />
      <path d="M12 2v20" />
      <path d="M3 12h18" />
    </svg>
  );
}

function SunIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}

function MoonIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3a6 6 0 0 0 9 7.5A9 9 0 1 1 12 3Z" />
    </svg>
  );
}

const styles: Record<string, CSSProperties> = {
  shell: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "Inter, Segoe UI, sans-serif",
  },
  sidebar: {
    width: 260,
    padding: 24,
    display: "flex",
    flexDirection: "column",
    gap: 20,
    borderRight: "1px solid rgba(255,255,255,0.12)",
    position: "sticky",
    top: 0,
    height: "100vh",
    alignSelf: "flex-start",
  },
  sidebarDark: {
    background: "rgba(4, 10, 22, 0.82)",
    backdropFilter: "blur(18px)",
  },
  sidebarLight: {
    background: "rgba(255,255,255,0.74)",
    backdropFilter: "blur(18px)",
  },
  brandArea: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  brandMark: {
    width: 44,
    height: 44,
    borderRadius: 8,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #4169E1 0%, #d4af37 100%)",
    color: "white",
  },
  brandTitle: {
    fontWeight: 800,
    fontSize: 18,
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
    padding: "10px 12px",
    borderRadius: 8,
    fontSize: 14,
    fontWeight: 600,
    color: "inherit",
  },
  navLinkActiveDark: {
    background: "linear-gradient(90deg, rgba(65,105,225,0.25), rgba(212,175,55,0.18))",
    color: "#ffffff",
  },
  navLinkActiveLight: {
    background: "linear-gradient(90deg, rgba(65,105,225,0.16), rgba(212,175,55,0.16))",
    color: "#0f172a",
  },
  navButton: {
    textAlign: "left",
    border: "none",
    color: "inherit",
    padding: "10px 12px",
    borderRadius: 8,
    fontSize: 14,
    fontWeight: 600,
    background: "transparent",
    cursor: "pointer",
  },
  sidePanel: {
    marginTop: "auto",
    padding: 14,
    borderRadius: 8,
  },
  sidePanelDark: {
    background: "rgba(255,255,255,0.08)",
  },
  sidePanelLight: {
    background: "rgba(12, 20, 39, 0.04)",
  },
  sideLabel: {
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: "0.2em",
    opacity: 0.7,
  },
  sideValue: {
    marginTop: 6,
    fontSize: 14,
    fontWeight: 700,
  },
  mainArea: {
    flex: 1,
    padding: 24,
    display: "flex",
    flexDirection: "column",
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 18px",
    borderRadius: 8,
    marginBottom: 20,
    boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
  },
  topBarDark: {
    background: "rgba(8, 15, 30, 0.82)",
    color: "#f8fbff",
    backdropFilter: "blur(16px)",
  },
  topBarLight: {
    background: "rgba(255,255,255,0.82)",
    color: "#0f172a",
    backdropFilter: "blur(16px)",
  },
  eyebrow: {
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: "0.24em",
    opacity: 0.7,
    marginBottom: 4,
  },
  topTitle: {
    fontSize: 20,
    fontWeight: 800,
  },
  topActions: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  statusPill: {
    padding: "8px 12px",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 700,
    background: "rgba(65,105,225,0.16)",
  },
  toggleBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    border: "1px solid rgba(255,255,255,0.16)",
    background: "rgba(65,105,225,0.14)",
    color: "inherit",
    borderRadius: 8,
    padding: "8px 12px",
    cursor: "pointer",
    fontWeight: 700,
  },
  content: {
    flex: 1,
  },
};
