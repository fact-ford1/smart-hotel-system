"use client";

import { Suspense, useEffect, useState, type CSSProperties } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { adminFetch } from "@/lib/adminFetch";

type VerifyState = "checking" | "success" | "pending" | "error";

export default function PaymentPage() {
  return (
    <Suspense fallback={<div style={styles.loadingState}>Loading payment status...</div>}>
      <PaymentPageContent />
    </Suspense>
  );
}

function PaymentPageContent() {
  const params = useSearchParams();
  const router = useRouter();
  const reference = params.get("reference");
  const [state, setState] = useState<VerifyState>("checking");
  const [message, setMessage] = useState("Checking payment status...");
  const [bookingId, setBookingId] = useState("");

  useEffect(() => {
    async function verify() {
      if (!reference) {
        setState("error");
        setMessage("Payment reference is missing.");
        return;
      }

      const res = await adminFetch(`/payments/verify/${encodeURIComponent(reference)}`);

      if (!res?.ok) {
        setState("error");
        setMessage(res?.message || "Unable to verify payment.");
        return;
      }

      setBookingId(res.booking?.bookingId || "");

      if (res.payment?.status === "SUCCESS" || res.booking?.paymentStatus === "PAID") {
        setState("success");
        setMessage("Payment confirmed. Your booking record has been updated.");
      } else {
        setState("pending");
        setMessage("Payment has not been confirmed yet. Please refresh after completing payment.");
      }
    }

    void verify();
  }, [reference]);

  return (
    <main style={styles.page}>
      <section style={styles.card}>
        <p style={styles.eyebrow}>Paystack payment</p>
        <h1 style={styles.title}>
          {state === "success" ? "Payment confirmed" : state === "error" ? "Verification failed" : "Verifying payment"}
        </h1>
        <p style={styles.message}>{message}</p>

        {bookingId ? (
          <div style={styles.referenceBox}>
            <span>Booking ID</span>
            <strong>{bookingId}</strong>
          </div>
        ) : null}

        <div style={styles.actions}>
          <button onClick={() => router.push("/dashboard")} style={styles.primaryButton}>
            Open dashboard
          </button>
          <button onClick={() => window.location.reload()} style={styles.secondaryButton}>
            Refresh status
          </button>
        </div>
      </section>
    </main>
  );
}

const styles: Record<string, CSSProperties> = {
  page: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    padding: 24,
    background: "linear-gradient(135deg, #f7faff 0%, #eef3ff 100%)",
    color: "#0f172a",
    fontFamily: "Inter, sans-serif",
  },
  card: {
    width: "min(520px, 100%)",
    padding: 28,
    borderRadius: 8,
    background: "#ffffff",
    border: "1px solid #dbe4f0",
    boxShadow: "0 20px 45px rgba(15, 23, 42, 0.1)",
  },
  eyebrow: {
    margin: "0 0 6px",
    fontSize: 12,
    fontWeight: 800,
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: "#4169e1",
  },
  title: {
    margin: 0,
    fontSize: 28,
  },
  message: {
    margin: "12px 0 0",
    color: "#475569",
    lineHeight: 1.6,
  },
  referenceBox: {
    display: "flex",
    justifyContent: "space-between",
    gap: 12,
    marginTop: 20,
    padding: 14,
    borderRadius: 8,
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
  },
  actions: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: 10,
    marginTop: 24,
  },
  primaryButton: {
    border: "none",
    borderRadius: 8,
    padding: "12px 14px",
    background: "#4169e1",
    color: "white",
    cursor: "pointer",
    fontWeight: 800,
  },
  secondaryButton: {
    border: "1px solid #cbd5e1",
    borderRadius: 8,
    padding: "12px 14px",
    background: "#ffffff",
    color: "#0f172a",
    cursor: "pointer",
    fontWeight: 800,
  },
};
