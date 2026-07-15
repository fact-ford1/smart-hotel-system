"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import GlassButton from "./GlassButton";
import { styles } from "../styles";

type OTPVerificationProps = {
  phone: string;
  firstName: string;
  // lastName: string;
  surname: string;
  email: string;
  roomId: string;
  onBack: () => void;
};

export default function OTPVerification({
  phone,
  firstName,
  // lastName,
  surname,
  email,
  roomId,
  onBack,
}: OTPVerificationProps) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(30);
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const normalizedPhone = phone.trim().replace(/\s+/g, "");

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const handleChange = (index: number, value: string) => {
    if (!/\d?/.test(value)) return;
    const nextOtp = [...otp];
    nextOtp[index] = value.slice(-1);
    setOtp(nextOtp);
    setError("");

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const nextOtp = [...otp];
      nextOtp[index - 1] = "";
      setOtp(nextOtp);
      inputsRef.current[index - 1]?.focus();
    }
  };

  const resendOtp = async () => {
    setSecondsLeft(30);
    try {
      await fetch("http://localhost:5000/auth/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: normalizedPhone }),
      });
    } catch {
      // ignore
    }
  };

  const verifyOtp = async () => {
    const code = otp.join("");
    if (code.length !== 6) {
      setError("Please enter the full 6-digit code");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: normalizedPhone,
          otp: code,
          firstName,
          // lastName,
          surname,
          email,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.message || "Invalid OTP");
        setLoading(false);
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.user?.role || "guest");
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem(
        "guest_user",
        JSON.stringify({
          fullName: `${firstName} ${surname}`.trim(),
          firstName,
          // lastName,
          surname,
          email,
          phone,
        })
      );
      const redirectUrl = roomId ? `/booking?roomId=${roomId}` : "/rooms";
      window.location.assign(redirectUrl);
    } catch {
      setError("Unable to verify OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.form}>
      <div style={styles.badge}>OTP ready for {normalizedPhone || phone}</div>
      <p style={{ margin: 0, fontSize: "15px", color: styles.titleMuted.color }}>
        Enter the 6-digit code sent to your phone to finish creating your account.
      </p>

      <div style={styles.otpGrid}>
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputsRef.current[index] = el;
            }}
            value={digit}
            maxLength={1}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            style={styles.otpInput}
            inputMode="numeric"
            autoComplete="one-time-code"
          />
        ))}
      </div>

      {error ? <span style={styles.errorText}>{error}</span> : null}

      <div style={styles.buttonRow}>
        <GlassButton variant="secondary" type="button" onClick={onBack}>
          Back
        </GlassButton>
        <GlassButton type="button" onClick={verifyOtp} disabled={loading}>
          {loading ? "Verifying..." : "Verify OTP"}
        </GlassButton>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "8px" }}>
        <span style={{ fontSize: "13px", color: styles.titleMuted.color }}>
          {secondsLeft > 0 ? `Resend in ${secondsLeft}s` : ""}
        </span>
        <button
          type="button"
          onClick={resendOtp}
          disabled={secondsLeft > 0}
          style={{
            ...styles.buttonSecondary,
            opacity: secondsLeft > 0 ? 0.6 : 1,
            padding: "10px 12px",
          }}
        >
          Resend code
        </button>
      </div>
    </div>
  );
}
