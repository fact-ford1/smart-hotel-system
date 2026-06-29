export function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

export function getRole() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("role");
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("user");
  localStorage.removeItem("guest_user");
  localStorage.removeItem("signup_form");
  window.location.href = "/login";
}

export async function requestOTP(phone: string) {
  const res = await fetch("http://localhost:5000/api/auth/request-otp", {
    method: "POST",
    body: JSON.stringify({ phone }),
    headers: { "Content-Type": "application/json" },
  });

  return res.json();
}

export async function verifyOTP(payload: Record<string, unknown>) {
  const res = await fetch("http://localhost:5000/api/auth/verify-otp", {
    method: "POST",
    body: JSON.stringify(payload),
    headers: { "Content-Type": "application/json" },
  });

  return res.json();
}