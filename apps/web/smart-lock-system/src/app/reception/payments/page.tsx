"use client";

import { useEffect, useMemo, useState } from "react";
import { adminFetch } from "@/lib/adminFetch";
import toast from "react-hot-toast";

type PaymentRecord = {
  _id: string;
  reference?: string;
  status?: string;
  amount?: number;
  currency?: string;
  channel?: string;
  payerEmail?: string;
  payerPhone?: string;
  createdAt?: string;
  paidAt?: string;
  bookingId?: {
    _id?: string;
    bookingId?: string;
    status?: string;
    paymentStatus?: string;
    amount?: number;
    guestId?: {
      fullName?: string;
      phone?: string;
      email?: string;
    };
    roomId?: {
      roomNumber?: string | number;
      type?: string;
    };
  };
};

export default function PaymentsPage() {
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [verifyingId, setVerifyingId] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    const res = await adminFetch("/payments");
    if (res?.ok) {
      setPayments(res.payments || []);
    }
    setLoading(false);
  }

  useEffect(() => {
    void load();
  }, []);

  const summary = useMemo(() => {
    const total = payments.reduce((sum, p) => sum + Number(p.amount || p.bookingId?.amount || 0), 0);
    const paid = payments.filter((p) => p.status === "SUCCESS").length;
    const pending = payments.filter((p) => p.status === "PENDING").length;
    const failed = payments.filter((p) => p.status === "FAILED").length;
    return { total, paid, pending, failed };
  }, [payments]);

  async function verifyPayment(reference?: string) {
    if (!reference) return;
    setVerifyingId(reference);
    const res = await adminFetch(`/payments/verify/${reference}`);
    setVerifyingId(null);

    if (res?.ok) {
      toast.success("Payment status refreshed");
      await load();
    } else {
      toast.error(res?.message || "Unable to refresh payment status");
    }
  }

  return (
    <div style={styles.page}>
      <section style={styles.hero}>
        <div>
          <p style={styles.eyebrow}>Payments</p>
          <h1 style={styles.title}>Payment overview</h1>
          <p style={styles.subtitle}>Track incoming payments, verify pending transactions, and support settlement at the front desk.</p>
        </div>
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <strong>{summary.paid}</strong>
            <span>Successful</span>
          </div>
          <div style={styles.statCard}>
            <strong>{summary.pending}</strong>
            <span>Pending</span>
          </div>
          <div style={styles.statCard}>
            <strong>{summary.failed}</strong>
            <span>Failed</span>
          </div>
          <div style={styles.statCard}>
            <strong>GH¢{summary.total.toFixed(2)}</strong>
            <span>Total tracked</span>
          </div>
        </div>
      </section>

      {loading ? (
        <div style={styles.emptyState}>Loading payments…</div>
      ) : payments.length === 0 ? (
        <div style={styles.emptyState}>No payment records found yet.</div>
      ) : (
        <div style={styles.list}>
          {payments.map((payment) => (
            <article key={payment._id} style={styles.card}>
              <div style={styles.cardMain}>
                <div>
                  <div style={styles.cardTitle}>{payment.bookingId?.guestId?.fullName || "Guest"}</div>
                  <div style={styles.meta}>Room {payment.bookingId?.roomId?.roomNumber || "—"}</div>
                  <div style={styles.meta}>Booking: {payment.bookingId?.bookingId || payment.bookingId?._id || "—"}</div>
                  <div style={styles.meta}>Contact: {payment.payerEmail || payment.bookingId?.guestId?.email || "—"}</div>
                  <div style={styles.meta}>Phone: {payment.payerPhone || payment.bookingId?.guestId?.phone || "—"}</div>
                </div>
                <span style={styles.badge}>{payment.status || "UNKNOWN"}</span>
              </div>

              <div style={styles.footer}>
                <div>
                  <div style={styles.meta}>Amount: {payment.currency || "GHS"} {Number(payment.amount || payment.bookingId?.amount || 0).toFixed(2)}</div>
                  <div style={styles.meta}>Channel: {payment.channel || "—"}</div>
                  <div style={styles.meta}>Reference: {payment.reference || "—"}</div>
                </div>
                <div style={styles.actions}>
                  {payment.status === "PENDING" && (
                    <button onClick={() => void verifyPayment(payment.reference)} disabled={verifyingId === payment.reference} style={styles.primaryBtn}>
                      {verifyingId === payment.reference ? "Checking..." : "Verify payment"}
                    </button>
                  )}
                  <button style={styles.ghostBtn}>Record cash settlement</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

const styles: Record<string, any> = {
  page: { display: "grid", gap: 16 },
  hero: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, background: "white", borderRadius: 20, padding: 20, boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)" },
  eyebrow: { color: "#4169E1", fontWeight: 700, margin: 0, letterSpacing: "0.16em", textTransform: "uppercase", fontSize: 12 },
  title: { margin: "4px 0 4px", fontSize: 24 },
  subtitle: { margin: 0, color: "#64748b", maxWidth: 560 },
  statsGrid: { display: "flex", gap: 10, flexWrap: "wrap" },
  statCard: { minWidth: 110, background: "#f8fbff", borderRadius: 14, padding: "10px 12px", display: "flex", flexDirection: "column", gap: 4, color: "#0f172a" },
  list: { display: "grid", gap: 12 },
  card: { background: "white", borderRadius: 18, padding: 18, boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)", display: "grid", gap: 12 },
  cardMain: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" },
  cardTitle: { fontWeight: 700, fontSize: 16 },
  meta: { color: "#64748b", fontSize: 13, marginTop: 4 },
  badge: { background: "#eaf2ff", color: "#4169E1", padding: "6px 10px", borderRadius: 999, fontWeight: 700, fontSize: 12 },
  footer: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" },
  actions: { display: "flex", gap: 10, flexWrap: "wrap" },
  primaryBtn: { border: "none", background: "#2563eb", color: "white", padding: "8px 12px", borderRadius: 10, cursor: "pointer" },
  ghostBtn: { border: "1px solid #cbd5e1", background: "white", color: "#0f172a", padding: "8px 12px", borderRadius: 10, cursor: "pointer" },
  emptyState: { background: "white", borderRadius: 18, padding: 24, textAlign: "center", color: "#64748b" },
};
