"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminFetch";
import toast from "react-hot-toast";
import { adminThemeStyles, useAdminTheme } from "@/hooks/useAdminTheme";

type StaffMember = {
  _id: string;
  fullName?: string;
  email?: string;
  role?: string;
};

type StaffRole = "receptionist" | "admin";

export default function StaffPage() {
  const theme = useAdminTheme();
  const tokens = adminThemeStyles(theme);
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [isSystemAdmin, setIsSystemAdmin] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
    role: "receptionist" as StaffRole,
  });

  async function loadStaff() {
    const res = await adminFetch("/admin/staff");
    if (res?.ok) setStaff(res.staff || []);
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const role = window.localStorage.getItem("role");
      setIsSystemAdmin(role === "system_admin");
      void loadStaff();
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  async function createStaff() {
    if (!isSystemAdmin && form.role === "admin") {
      toast.error("Only the primary system admin can create admin accounts");
      return;
    }
    const res = await adminFetch("/admin/create-staff", {
      method: "POST",
      body: JSON.stringify(form),
    });

    if (res?.ok) {
      toast.success(form.role === "admin" ? "Admin created" : "Receptionist created");
      setForm({ fullName: "", email: "", password: "", phone: "", role: "receptionist" });
      await loadStaff();
    } else {
      toast.error(res?.message || "Failed");
    }
  }

  async function deleteReceptionist(staffId: string) {
    const res = await adminFetch(`/admin/staff/${staffId}`, {
      method: "DELETE",
    });

    if (res?.ok) {
      toast.success("Receptionist removed");
      await loadStaff();
    } else {
      toast.error(res?.message || "Unable to delete receptionist");
    }
  }

  async function promoteToAdmin(staffId: string) {
    const res = await adminFetch(`/admin/staff/${staffId}/promote`, {
      method: "PUT",
    });

    if (res?.ok) {
      toast.success("Receptionist promoted to admin");
      await loadStaff();
    } else {
      toast.error(res?.message || "Unable to promote receptionist");
    }
  }

  async function demoteToReceptionist(staffId: string) {
    const res = await adminFetch(`/admin/staff/${staffId}/demote`, {
      method: "PUT",
    });

    if (res?.ok) {
      toast.success("Admin demoted to receptionist");
      await loadStaff();
    } else {
      toast.error(res?.message || "Unable to demote admin");
    }
  }

  return (
    <div style={{ padding: 30, minHeight: "100vh", ...tokens.page }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
        <UsersIcon />
        <h1 style={{ fontSize: 28, margin: 0 }}>Admin staff management</h1>
      </div>

      <div style={{ ...card, ...tokens.surface }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <UserPlusIcon />
          <h2 style={{ margin: 0 }}>Create staff account</h2>
        </div>

        <input placeholder="Full Name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} style={{ ...input, ...tokens.input }} />
        <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={{ ...input, ...tokens.input }} />
        <input placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} style={{ ...input, ...tokens.input }} />
        <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} style={{ ...input, ...tokens.input }} />
        <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as StaffRole })} style={{ ...input, ...tokens.input }}>
          <option value="receptionist">Receptionist</option>
          {isSystemAdmin ? <option value="admin">Admin</option> : null}
        </select>

        <button onClick={() => void createStaff()} style={button}>Create staff</button>
      </div>

      <div style={{ marginTop: 30 }}>
        <h2 style={{ marginBottom: 12 }}>Staff list</h2>

        {staff.map((s) => {
          const isSystemAdminRole = s.role === "system_admin";
          const isRestrictedAdmin = s.role === "admin";
          const roleLabel = isSystemAdminRole ? "System admin" : isRestrictedAdmin ? "Restricted admin" : "Receptionist";
          const roleBadgeStyle = isSystemAdminRole
            ? { background: "#312e81", color: "#f5f3ff" }
            : isRestrictedAdmin
              ? { background: "#f59e0b", color: "#fff7ed" }
              : { background: "#16a34a", color: "#f0fdf4" };

          return (
            <div
              key={s._id}
              style={{
                ...staffCard,
                ...tokens.surface,
                border: isSystemAdminRole ? "1px solid #c7d2fe" : isRestrictedAdmin ? "1px solid #fde68a" : "1px solid #dcfce7",
                boxShadow: isSystemAdminRole ? "0 8px 18px rgba(49, 46, 129, 0.12)" : isRestrictedAdmin ? "0 8px 18px rgba(245, 158, 11, 0.12)" : "0 2px 10px rgba(0,0,0,0.05)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                <div>
                  <p style={{ margin: "0 0 4px", fontWeight: 700 }}>{s.fullName || "Unnamed staff"}</p>
                  <p style={{ margin: 0, ...tokens.muted }}>{s.email}</p>
                  <p style={{ margin: "6px 0 0", fontSize: 12, fontWeight: 700, color: isSystemAdminRole ? "#312e81" : isRestrictedAdmin ? "#b45309" : "#166534" }}>
                    {roleLabel}
                  </p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ padding: "4px 8px", borderRadius: 999, fontSize: 12, fontWeight: 700, ...roleBadgeStyle }}>
                    {s.role || "receptionist"}
                  </span>
                  {isSystemAdmin && s.role !== "system_admin" ? (
                    <>
                      {s.role === "admin" ? (
                        <button onClick={() => void demoteToReceptionist(s._id)} style={deleteBtn}>
                          Demote to receptionist
                        </button>
                      ) : (
                        <button onClick={() => void promoteToAdmin(s._id)} style={button}>
                          Promote to admin
                        </button>
                      )}
                      {s.role !== "admin" ? (
                        <button onClick={() => void deleteReceptionist(s._id)} style={deleteBtn}>
                          <TrashIcon />
                          <span style={{ marginLeft: 6 }}>Delete</span>
                        </button>
                      ) : null}
                    </>
                  ) : null}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function UsersIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
      <circle cx="9.5" cy="7" r="3" />
      <path d="M17 8a3 3 0 1 0 0 6" />
      <path d="M22 19a3 3 0 0 0-3-3" />
    </svg>
  );
}

function UserPlusIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
      <circle cx="9.5" cy="7" r="3" />
      <path d="M19 8v6" />
      <path d="M22 11h-6" />
    </svg>
  );
}

function TrashIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 6h18" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
    </svg>
  );
}

const card = {
  background: "#fff",
  padding: 20,
  borderRadius: 12,
  boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
};

const input = {
  display: "block",
  width: "100%",
  padding: 10,
  marginTop: 10,
  marginBottom: 10,
  borderRadius: 8,
  border: "1px solid #ddd",
  color: "#0f172a",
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

const deleteBtn = {
  display: "inline-flex",
  alignItems: "center",
  padding: "8px 10px",
  background: "#fef2f2",
  color: "#b91c1c",
  border: "1px solid #fecaca",
  borderRadius: 999,
  cursor: "pointer",
};

const staffCard = {
  background: "#fff",
  padding: 15,
  borderRadius: 10,
  marginTop: 10,
  boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
};
