"use client";

import type { CSSProperties } from "react";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginPage() {
  return (
    <Suspense fallback={<div style={styles.wrapper}>Loading login...</div>}>
      <LoginPageContent />
    </Suspense>
  );
}

function LoginPageContent() {
  const router = useRouter();
  const params = useSearchParams();
  const roomId = params.get("roomId");
  const redirect = params.get("redirect");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const getGuestRedirect = () => {
    if (redirect && redirect.startsWith("/") && !redirect.startsWith("//")) {
      return redirect;
    }

    return roomId ? `/booking?roomId=${encodeURIComponent(roomId)}` : "/dashboard";
  };

  async function login() {
    setLoading(true);

    const res = await fetch("http://localhost:5000/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    setLoading(false);

    if (data.ok) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.user.role);
      localStorage.setItem("user", JSON.stringify(data.user));

      if (data.user.role === "guest") {
        localStorage.setItem(
          "guest_user",
          JSON.stringify({
            fullName: data.user.fullName,
            email: data.user.email,
            phone: data.user.phone,
          })
        );
      }

      if (data.user.role === "system_admin" || data.user.role === "admin") {
        router.push("/admin/dashboard");
      } else if (data.user.role === "receptionist") {
        router.push("/reception/dashboard");
      } else if (data.user.role === "guest") {
        router.push(getGuestRedirect());
      } else {
        router.push("/");
      }
    } else {
      alert(data.message);
    }
  }

  return (
    <div style={styles.wrapper}>
      {/* animated background layers */}
      <div style={styles.bgGlow}></div>
      <div style={styles.bgGlow2}></div>

      <div style={styles.card}>
        <h1 style={styles.title}>🏨 Hotel System</h1>
        <p style={styles.subtitle}>Secure Staff Login Portal</p>

        <input
          style={styles.input}
          placeholder="Email or phone"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={login}
          style={styles.button}
          disabled={loading}
        >
          {loading ? "Signing in..." : "Login"}
        </button>

        <p style={styles.switchText}>
          New guest?{" "}
          <a href={roomId ? `/signup?roomId=${encodeURIComponent(roomId)}` : "/signup"} style={styles.switchLink}>
            Create an account
          </a>
        </p>

        <p style={styles.footer}>© Smart Hotel Management System</p>
      </div>
    </div>
  );
}

/* ===================== STYLES ===================== */

const styles: Record<string, CSSProperties> = {
  wrapper: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(-45deg, #0f172a, #1e3a8a, #0ea5e9, #0f172a)",
    backgroundSize: "400% 400%",
    animation: "gradientMove 12s ease infinite",
    position: "relative",
    overflow: "hidden",
    fontFamily: "Arial",
  },

  bgGlow: {
    position: "absolute",
    width: 400,
    height: 400,
    borderRadius: "50%",
    background: "rgba(59,130,246,0.25)",
    filter: "blur(100px)",
    top: "-100px",
    left: "-100px",
    animation: "float 6s ease-in-out infinite",
  },

  bgGlow2: {
    position: "absolute",
    width: 500,
    height: 500,
    borderRadius: "50%",
    background: "rgba(14,165,233,0.18)",
    filter: "blur(120px)",
    bottom: "-150px",
    right: "-150px",
    animation: "float 8s ease-in-out infinite",
  },

  card: {
    width: 360,
    padding: 30,
    borderRadius: 18,
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.2)",
    boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
    color: "white",
    zIndex: 2,
    transform: "translateY(0px)",
    transition: "0.3s ease",
  },

  title: {
    textAlign: "center",
    fontSize: 26,
    marginBottom: 5,
    fontWeight: "bold",
  },

  subtitle: {
    textAlign: "center",
    fontSize: 13,
    marginBottom: 20,
    opacity: 0.8,
  },

  input: {
    width: "100%",
    padding: 12,
    marginBottom: 12,
    borderRadius: 10,
    border: "none",
    outline: "none",
    background: "rgba(255,255,255,0.15)",
    color: "white",
    backdropFilter: "blur(10px)",
  },

  button: {
    width: "100%",
    padding: 12,
    background: "linear-gradient(90deg, #2563eb, #0ea5e9)",
    color: "white",
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s",
  },

  footer: {
    textAlign: "center",
    marginTop: 15,
    fontSize: 11,
    opacity: 0.6,
  },

  switchText: {
    textAlign: "center",
    margin: "14px 0 0",
    fontSize: 13,
    opacity: 0.88,
  },

  switchLink: {
    color: "#93c5fd",
    fontWeight: 700,
    textDecoration: "none",
  },
};
