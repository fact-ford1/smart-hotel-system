"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { adminFetch } from "@/lib/adminFetch";
import { adminThemeStyles, useAdminTheme } from "@/hooks/useAdminTheme";

type PaymentSettings = {
  ownerName?: string;
  ownerPhone?: string;
  ownerEmail?: string;
  paystackSubaccountCode?: string;
  currency?: string;
};

type PaymentRecord = {
  _id: string;
  reference: string;
  amount: number;
  currency?: string;
  status: string;
  channel?: string;
  ownerPhone?: string;
  createdAt?: string;
  bookingId?: {
    bookingId?: string;
    guestId?: { fullName?: string; phone?: string; email?: string };
    roomId?: { roomNumber?: string | number };
  };
};

const emptySettings: PaymentSettings = {
  ownerName: "",
  ownerPhone: "",
  ownerEmail: "",
  paystackSubaccountCode: "",
  currency: "GHS",
};

export default function AdminPaymentsPage() {
  const theme = useAdminTheme();
  const tokens = adminThemeStyles(theme);
  const [settings, setSettings] = useState<PaymentSettings>(emptySettings);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function load() {
    const [settingsRes, paymentsRes] = await Promise.all([
      adminFetch("/payments/settings"),
      adminFetch("/payments"),
    ]);

    if (settingsRes?.ok) setSettings({ ...emptySettings, ...settingsRes.settings });
    if (paymentsRes?.ok) setPayments(paymentsRes.payments || []);
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void load();
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  async function saveSettings() {
    setLoading(true);
    setMessage("");

    const res = await adminFetch("/payments/settings", {
      method: "PUT",
      body: JSON.stringify(settings),
    });

    setLoading(false);

    if (res?.ok) {
      setSettings({ ...emptySettings, ...res.settings });
      setMessage("Payment settings saved.");
    } else {
      setMessage(res?.message || "Unable to save payment settings.");
    }
  }

  return (
    <div style={{ ...styles.page, ...tokens.page }}>
      <header style={styles.header}>
        <div>
          <p style={styles.eyebrow}>Paystack operations</p>
          <h1 style={styles.title}>Payments</h1>
        </div>
        <button onClick={() => void load()} style={styles.refreshButton}>
          Refresh
        </button>
      </header>

      <section style={{ ...styles.settingsPanel, ...tokens.surface }}>
        <div>
          <h2 style={styles.sectionTitle}>Owner payment details</h2>
          <p style={{ ...styles.helpText, ...tokens.muted }}>
            The owner phone and email are used for payment notifications. Add a Paystack subaccount code when settlement should go to the owner account.
          </p>
        </div>

        <div style={styles.formGrid}>
          <input
            value={settings.ownerName || ""}
            onChange={(event) => setSettings({ ...settings, ownerName: event.target.value })}
            placeholder="Owner name"
            style={{ ...styles.input, ...tokens.input }}
          />
          <input
            value={settings.ownerPhone || ""}
            onChange={(event) => setSettings({ ...settings, ownerPhone: event.target.value })}
            placeholder="Owner phone number"
            style={{ ...styles.input, ...tokens.input }}
          />
          <input
            value={settings.ownerEmail || ""}
            onChange={(event) => setSettings({ ...settings, ownerEmail: event.target.value })}
            placeholder="Owner email"
            style={{ ...styles.input, ...tokens.input }}
          />
          <input
            value={settings.paystackSubaccountCode || ""}
            onChange={(event) => setSettings({ ...settings, paystackSubaccountCode: event.target.value })}
            placeholder="Paystack subaccount code"
            style={{ ...styles.input, ...tokens.input }}
          />
          <input
            value={settings.currency || "GHS"}
            onChange={(event) => setSettings({ ...settings, currency: event.target.value.toUpperCase() })}
            placeholder="Currency"
            style={{ ...styles.input, ...tokens.input }}
          />
        </div>

        <button onClick={() => void saveSettings()} disabled={loading} style={styles.primaryButton}>
          {loading ? "Saving..." : "Save details"}
        </button>

        {message ? <div style={{ ...styles.message, ...tokens.subtleSurface }}>{message}</div> : null}
      </section>

      <section style={{ ...styles.recordsPanel, ...tokens.surface }}>
        <h2 style={styles.sectionTitle}>Recent payment records</h2>

        <div style={styles.recordsList}>
          {payments.length === 0 ? (
            <div style={{ ...styles.emptyState, ...tokens.subtleSurface }}>No Paystack payments recorded yet.</div>
          ) : (
            payments.map((payment) => (
              <article key={payment._id} style={{ ...styles.recordCard, ...tokens.subtleSurface }}>
                <div>
                  <strong>{payment.reference}</strong>
                  <p style={{ ...styles.metaText, ...tokens.muted }}>
                    Booking {payment.bookingId?.bookingId || "-"} - Room {payment.bookingId?.roomId?.roomNumber || "-"}
                  </p>
                  <p style={{ ...styles.metaText, ...tokens.muted }}>
                    {payment.bookingId?.guestId?.fullName || "Guest"} - {payment.bookingId?.guestId?.phone || "No phone"}
                  </p>
                </div>

                <div style={styles.recordRight}>
                  <span style={{ ...styles.statusBadge, background: statusColor(payment.status) }}>
                    {payment.status}
                  </span>
                  <strong>{payment.currency || "GHS"} {Number(payment.amount || 0).toFixed(2)}</strong>
                  <span style={{ ...styles.metaText, ...tokens.muted }}>{payment.channel || "checkout"}</span>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

function statusColor(status: string) {
  if (status === "SUCCESS") return "#16a34a";
  if (status === "FAILED") return "#dc2626";
  return "#f59e0b";
}

const styles: Record<string, CSSProperties> = {
  page: {
    minHeight: "100vh",
    padding: 24,
    display: "grid",
    gap: 18,
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  eyebrow: {
    margin: "0 0 4px",
    color: "#4169e1",
    fontSize: 12,
    fontWeight: 900,
    textTransform: "uppercase",
    letterSpacing: "0.16em",
  },
  title: {
    margin: 0,
    fontSize: 28,
    fontWeight: 900,
  },
  refreshButton: {
    border: "none",
    borderRadius: 8,
    padding: "10px 12px",
    background: "#4169e1",
    color: "#fff",
    cursor: "pointer",
    fontWeight: 800,
  },
  settingsPanel: {
    borderRadius: 8,
    padding: 18,
  },
  recordsPanel: {
    borderRadius: 8,
    padding: 18,
  },
  sectionTitle: {
    margin: 0,
    fontSize: 18,
    fontWeight: 900,
  },
  helpText: {
    margin: "8px 0 0",
    lineHeight: 1.5,
    maxWidth: 780,
    fontSize: 13,
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 10,
    marginTop: 16,
  },
  input: {
    width: "100%",
    borderRadius: 8,
    padding: "11px 12px",
    outline: "none",
  },
  primaryButton: {
    marginTop: 14,
    border: "none",
    borderRadius: 8,
    padding: "11px 14px",
    background: "#16a34a",
    color: "#fff",
    cursor: "pointer",
    fontWeight: 900,
  },
  message: {
    marginTop: 12,
    borderRadius: 8,
    padding: "10px 12px",
    fontWeight: 800,
  },
  recordsList: {
    display: "grid",
    gap: 10,
    marginTop: 14,
  },
  recordCard: {
    display: "flex",
    justifyContent: "space-between",
    gap: 14,
    borderRadius: 8,
    padding: 14,
  },
  recordRight: {
    display: "grid",
    justifyItems: "end",
    gap: 5,
    minWidth: 150,
  },
  statusBadge: {
    borderRadius: 999,
    padding: "5px 8px",
    color: "#fff",
    fontSize: 11,
    fontWeight: 900,
  },
  metaText: {
    margin: "5px 0 0",
    fontSize: 13,
  },
  emptyState: {
    borderRadius: 8,
    padding: 16,
  },
};
