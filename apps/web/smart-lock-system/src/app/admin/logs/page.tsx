"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminFetch";
import { io } from "socket.io-client";

export default function AdminLogsPage() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // ---------------- LOAD LOGS ----------------
  async function loadLogs() {
    setLoading(true);

    const res = await adminFetch("/admin/logs");

    if (res?.ok) {
      setLogs(res.logs || []);
    }

    setLoading(false);
  }

  // ---------------- REAL-TIME SOCKET ----------------
  useEffect(() => {
    loadLogs();

    const socket = io("http://localhost:5000");

    socket.on("connect", () => {
      console.log("📡 Connected to live logs system");
    });

    // 🔥 LIVE LOG UPDATE
    socket.on("access-log", (newLog) => {
      setLogs((prev) => [newLog, ...prev]);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  // ---------------- FILTER HELPERS ----------------
  const successLogs = logs.filter((l) => l.status === "GRANTED");
  const failedLogs = logs.filter((l) => l.status === "DENIED");

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📊 Access Logs (Live)</h1>

      {/* SUMMARY CARDS */}
      <div style={styles.summaryRow}>
        <div style={styles.card}>
          <h3>Total Logs</h3>
          <p>{logs.length}</p>
        </div>

        <div style={{ ...styles.card, background: "#dcfce7" }}>
          <h3>Granted Access</h3>
          <p>{successLogs.length}</p>
        </div>

        <div style={{ ...styles.card, background: "#fee2e2" }}>
          <h3>Denied Access</h3>
          <p>{failedLogs.length}</p>
        </div>
      </div>

      {/* REFRESH BUTTON */}
      <button onClick={loadLogs} style={styles.refreshBtn}>
        🔄 Refresh Logs
      </button>

      {/* LOG LIST */}
      <div style={styles.logContainer}>
        {loading ? (
          <p>Loading logs...</p>
        ) : logs.length === 0 ? (
          <p>No logs found</p>
        ) : (
          logs.map((log) => {
            const isGranted = log.status === "GRANTED";

            return (
              <div key={log._id || Math.random()} style={styles.logCard}>
                <div style={styles.row}>
                  <p><b>UID:</b> {log.uid}</p>

                  <span
                    style={{
                      ...styles.badge,
                      background: isGranted ? "#16a34a" : "#dc2626",
                    }}
                  >
                    {log.status}
                  </span>
                </div>

                <p><b>Guest:</b> {log.guestName || "Unknown"}</p>
                <p><b>Room:</b> {log.roomNumber || "N/A"}</p>
                <p><b>Message:</b> {log.message}</p>

                <p style={styles.time}>
                  {log.createdAt
                    ? new Date(log.createdAt).toLocaleString()
                    : ""}
                </p>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const styles: any = {
  container: {
    padding: 20,
    background: "#f8fafc",
    minHeight: "100vh",
    color: "#111",
  },

  title: {
    marginBottom: 20,
  },

  summaryRow: {
    display: "flex",
    gap: 15,
    marginBottom: 20,
  },

  card: {
    flex: 1,
    background: "#fff",
    padding: 15,
    borderRadius: 12,
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },

  refreshBtn: {
    padding: "10px 15px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: 8,
    marginBottom: 20,
    cursor: "pointer",
  },

  logContainer: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },

  logCard: {
    background: "#fff",
    padding: 15,
    borderRadius: 12,
    borderLeft: "6px solid #2563eb",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  badge: {
    color: "white",
    padding: "4px 8px",
    borderRadius: 6,
    fontSize: 12,
  },

  time: {
    marginTop: 8,
    fontSize: 12,
    color: "gray",
  },
};