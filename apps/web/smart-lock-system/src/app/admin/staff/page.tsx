"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminFetch";
import toast from "react-hot-toast";

export default function StaffPage() {
  const [staff, setStaff] = useState<any[]>([]);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
  });

  async function loadStaff() {
    const res = await adminFetch("/admin/staff");
    if (res?.ok) setStaff(res.staff);
  }

  useEffect(() => {
    loadStaff();
  }, []);

 async function createReceptionist() {
  const res = await adminFetch("/admin/create-receptionist", {
    method: "POST",
    body: JSON.stringify(form),
  });

  console.log("SERVER RESPONSE:", res);

  if (res?.ok) {
    toast.success("Receptionist created");
  } else {
    toast.error(res?.message || "Failed");
  }
}

  return (
    <div style={{ padding: 30, background: "#f4f6fb", minHeight: "100vh" }}>
      <h1 style={{ fontSize: 28, marginBottom: 20, color:"black" }}>
        👑 Admin Staff Management
      </h1>

      {/* CREATE CARD */}
      <div style={card}>
        <h2>➕ Create Receptionist</h2>

        <input
          placeholder="Full Name"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          style={input}
        />

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          style={input}
        />

        <input
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          style={input}
        />

        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          style={input}
        />

        <button onClick={createReceptionist} style={button}>
          Create Staff
        </button>
      </div>

      {/* STAFF LIST */}
      <div style={{ marginTop: 30, }}>
        <h2>👥 Staff List</h2>

        {staff.map((s) => (
          <div key={s._id} style={staffCard}>
            <p><b>Name:</b> {s.fullName}</p>
            <p><b>Email:</b> {s.email}</p>
            <p>
              <b>Role:</b>{" "}
              <span
                style={{
                  padding: "4px 8px",
                  borderRadius: 6,
                  background: s.role === "admin" ? "purple" : "green",
                  color: "white",
                }}
              >
                {s.role}
              </span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* UI STYLES */
const card = {
  background: "#fff",
  padding: 20,
  borderRadius: 12,
  boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
  color: "black"
};

const input = {
  display: "block",
  width: "100%",
  padding: 10,
  marginTop: 10,
  marginBottom: 10,
  borderRadius: 8,
  border: "1px solid #ddd",
  color: "black"
};

const button = {
  padding: "10px 15px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
  marginTop: 10,
};

const staffCard = {
  background: "#fff",
  padding: 15,
  borderRadius: 10,
  marginTop: 10,
  boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  color: "black",

};