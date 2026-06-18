"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { adminFetch } from "@/lib/adminFetch";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: any) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await adminFetch("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    setLoading(false);

    if (!res?.ok) {
      setError(res?.message || "Login failed");
      return;
    }

    // store token
    localStorage.setItem("token", res.token);
    localStorage.setItem("user", JSON.stringify(res.user));

    // smooth role routing
    setTimeout(() => {
      if (res.user.role === "admin") {
        router.push("/admin/dashboard");
      } else if (res.user.role === "receptionist") {
        router.push("/reception/dashboard");
      } else {
        router.push("/");
      }
    }, 800);
  }

  return (
    <div style={styles.wrapper}>
      <div style={styles.bgAnimation}></div>

      <div style={styles.card}>
        <h1 style={styles.title}>🏨 Hotel System</h1>
        <p style={styles.subtitle}>Secure Staff Login</p>

        <form onSubmit={handleLogin}>
          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />

          {error && <p style={styles.error}>{error}</p>}

          <button disabled={loading} style={styles.button}>
            {loading ? "Authenticating..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
const styles: any = {
  wrapper: {
    height: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(-45deg, #0f172a, #1e3a8a, #0ea5e9, #0f172a)",
    backgroundSize: "400% 400%",
    animation: "gradientMove 10s ease infinite",
    position: "relative",
    overflow: "hidden",
  },

  bgAnimation: {
    position: "absolute",
    width: "200%",
    height: "200%",
    background:
      "radial-gradient(circle, rgba(255,255,255,0.08) 10%, transparent 60%)",
    animation: "float 6s infinite ease-in-out",
  },

  card: {
    width: 360,
    padding: 30,
    borderRadius: 18,
    background: "rgba(255,255,255,0.1)",
    backdropFilter: "blur(20px)",
    boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
    color: "white",
    zIndex: 2,
  },

  title: {
    textAlign: "center",
    fontSize: 26,
    marginBottom: 5,
  },

  subtitle: {
    textAlign: "center",
    fontSize: 14,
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
  },

  button: {
    width: "100%",
    padding: 12,
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: "bold",
  },

  error: {
    color: "#ff6b6b",
    fontSize: 13,
    marginBottom: 10,
  },
};