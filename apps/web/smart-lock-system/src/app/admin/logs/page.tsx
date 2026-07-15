"use client";

import { useEffect, useMemo, useState, type CSSProperties, type ReactNode, type SVGProps } from "react";
import { io } from "socket.io-client";
import useAuthGuard from "@/hooks/useAuthGuard";
import { adminFetch } from "@/lib/adminFetch";
import { adminThemeStyles, useAdminTheme } from "@/hooks/useAdminTheme";

type AccessLog = {
  _id?: string;
  uid?: string;
  guestName?: string;
  guest?: string;
  roomNumber?: string;
  room?: string;
  status?: string;
  message?: string;
  createdAt?: string;
  time?: string;
  bookingId?: {
    roomId?: { roomNumber?: string };
    guestId?: { fullName?: string };
  };
};

export default function AdminLogsPage() {
  useAuthGuard("admin");
  const theme = useAdminTheme();
  const tokens = adminThemeStyles(theme);

  const [logs, setLogs] = useState<AccessLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadLogs() {
    setLoading(true);
    setError(null);

    const res = await adminFetch("/admin/logs");

    if (res?.ok) {
      const incoming = Array.isArray(res.logs) ? res.logs : Array.isArray(res.data) ? res.data : [];
      setLogs(incoming);
    } else {
      setLogs([]);
      setError(res?.message || "Unable to load access logs.");
    }

    setLoading(false);
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadLogs();
    }, 0);

    const socket = io("http://localhost:5000");

    socket.on("access-log", (newLog: AccessLog) => {
      setLogs((prev) => {
        if (newLog._id && prev.some((log) => log._id === newLog._id)) return prev;
        return [newLog, ...prev].slice(0, 100);
      });
    });

    return () => {
      window.clearTimeout(timer);
      socket.disconnect();
    };
  }, []);

  const counts = useMemo(() => {
    const granted = logs.filter((log) => normalizeStatus(log.status) === "GRANTED").length;
    const denied = logs.filter((log) => normalizeStatus(log.status) === "DENIED").length;
    return { total: logs.length, granted, denied };
  }, [logs]);

  return (
    <div style={{ ...styles.container, ...tokens.page }}>
      <div style={styles.header}>
        <div style={styles.titleRow}>
          <ActivityIcon />
          <div>
            <p style={styles.eyebrow}>Door access records</p>
            <h1 style={styles.title}>Access logs</h1>
          </div>
        </div>
        <button onClick={() => void loadLogs()} style={styles.refreshBtn}>
          <RefreshIcon />
          <span>Refresh</span>
        </button>
      </div>

      <div style={styles.summaryRow}>
        <SummaryCard icon={<ShieldIcon />} label="Total records" value={counts.total} />
        <SummaryCard icon={<CheckIcon />} label="Granted" value={counts.granted} tone="success" />
        <SummaryCard icon={<AlertIcon />} label="Denied" value={counts.denied} tone="danger" />
      </div>

      {error ? <div style={styles.error}>{error}</div> : null}

      <div style={styles.logContainer}>
        {loading ? (
          <div style={{ ...styles.emptyState, ...tokens.subtleSurface }}>Loading logs...</div>
        ) : logs.length === 0 ? (
          <div style={{ ...styles.emptyState, ...tokens.subtleSurface }}>No access records found.</div>
        ) : (
          logs.map((log, index) => {
            const status = normalizeStatus(log.status);
            const isGranted = status === "GRANTED";

            return (
              <article key={log._id || `${log.uid}-${getLogTime(log)}-${index}`} style={{ ...styles.logCard, ...tokens.surface }}>
                <div style={styles.logTopRow}>
                  <div style={styles.logTitleGroup}>
                    {isGranted ? <CheckIcon /> : <AlertIcon />}
                    <div>
                      <h2 style={styles.logTitle}>{log.message || "Access event"}</h2>
                      <p style={styles.logMeta}>{getLogTime(log)}</p>
                    </div>
                  </div>
                  <span style={{ ...styles.badge, ...(isGranted ? styles.badgeGranted : styles.badgeDenied) }}>
                    {status || "UNKNOWN"}
                  </span>
                </div>

                <div style={styles.detailGrid}>
                  <Detail label="UID" value={log.uid || "-"} />
                  <Detail label="Guest" value={getGuestName(log)} />
                  <Detail label="Room" value={getRoomNumber(log)} />
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}

function SummaryCard({
  icon,
  label,
  value,
  tone,
}: {
  icon: ReactNode;
  label: string;
  value: number;
  tone?: "success" | "danger";
}) {
  const theme = useAdminTheme();
  const tokens = adminThemeStyles(theme);

  return (
    <div
      style={{
        ...styles.card,
        ...tokens.surface,
        ...(tone === "success" ? styles.successCard : {}),
        ...(tone === "danger" ? styles.dangerCard : {}),
      }}
    >
      <div style={styles.cardLabel}>
        {icon}
        <span>{label}</span>
      </div>
      <div style={styles.cardValue}>{value}</div>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={styles.detailLabel}>{label}</div>
      <div style={styles.detailValue}>{value}</div>
    </div>
  );
}

function normalizeStatus(status?: string) {
  return String(status || "").toUpperCase();
}

function getGuestName(log: AccessLog) {
  return log.guestName || log.guest || log.bookingId?.guestId?.fullName || "Unknown";
}

function getRoomNumber(log: AccessLog) {
  return log.roomNumber || log.room || log.bookingId?.roomId?.roomNumber || "Unknown";
}

function getLogTime(log: AccessLog) {
  const value = log.createdAt || log.time;
  return value ? new Date(value).toLocaleString() : "Time not recorded";
}

function ActivityIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 12h4l2-4 4 8 2-4h6" />
    </svg>
  );
}

function ShieldIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6l7-3z" />
    </svg>
  );
}

function CheckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function AlertIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
      <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
    </svg>
  );
}

function RefreshIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 12a9 9 0 1 1-3-6.7" />
      <path d="M21 3v6h-6" />
    </svg>
  );
}

const styles: Record<string, CSSProperties> = {
  container: { padding: 20, background: "#f8fafc", minHeight: "100vh", color: "#0f172a" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 16 },
  titleRow: { display: "flex", alignItems: "center", gap: 10 },
  eyebrow: { margin: "0 0 4px", color: "#2563eb", fontSize: 12, fontWeight: 800, textTransform: "uppercase" },
  title: { margin: 0, fontSize: 28, fontWeight: 900 },
  summaryRow: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginBottom: 18 },
  card: { background: "#fff", padding: 15, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "#e2e8f0", boxShadow: "0 6px 18px rgba(15,23,42,0.05)" },
  successCard: { background: "#ecfdf5", borderColor: "#bbf7d0" },
  dangerCard: { background: "#fef2f2", borderColor: "#fecaca" },
  cardLabel: { display: "flex", alignItems: "center", gap: 8, color: "#475569", fontSize: 13, fontWeight: 800 },
  cardValue: { marginTop: 8, fontSize: 26, fontWeight: 900 },
  refreshBtn: { display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 12px", background: "#2563eb", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontWeight: 800 },
  logContainer: { display: "flex", flexDirection: "column", gap: 12 },
  logCard: { background: "#fff", padding: 15, borderRadius: 8, border: "1px solid #e2e8f0", boxShadow: "0 6px 18px rgba(15,23,42,0.04)" },
  logTopRow: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 },
  logTitleGroup: { display: "flex", gap: 10, alignItems: "flex-start" },
  logTitle: { margin: 0, fontSize: 15, fontWeight: 900 },
  logMeta: { margin: "4px 0 0", color: "#64748b", fontSize: 12 },
  badge: { color: "white", padding: "5px 8px", borderRadius: 8, fontSize: 12, fontWeight: 900 },
  badgeGranted: { background: "#16a34a" },
  badgeDenied: { background: "#dc2626" },
  detailGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12, marginTop: 14 },
  detailLabel: { color: "#64748b", fontSize: 11, fontWeight: 900, textTransform: "uppercase" },
  detailValue: { marginTop: 3, color: "inherit", fontSize: 14, fontWeight: 800 },
  emptyState: { background: "#fff", border: "1px dashed #cbd5e1", borderRadius: 8, padding: 18, color: "#64748b" },
  error: { marginBottom: 12, border: "1px solid #fecaca", borderRadius: 8, padding: "10px 12px", background: "#fef2f2", color: "#991b1b", fontWeight: 800 },
};
