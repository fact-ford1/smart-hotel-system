"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminFetch";
import { adminThemeStyles, useAdminTheme } from "@/hooks/useAdminTheme";

type UserRecord = {
  _id: string;
  fullName?: string;
  email?: string;
  role?: string;
};

export default function UsersPage() {
  const theme = useAdminTheme();
  const tokens = adminThemeStyles(theme);
  const [users, setUsers] = useState<UserRecord[]>([]);

  useEffect(() => {
    (async () => {
      const res = await adminFetch("/admin/users");
      if (res?.ok) setUsers(res.users || []);
    })();
  }, []);

  return (
    <div style={{ minHeight: "100vh", padding: 24, ...tokens.page }}>
      <h1>Users</h1>

      {users.map((u) => (
        <div key={u._id} style={{ marginTop: 10, padding: 12, borderRadius: 8, ...tokens.surface }}>
          <p>{u.fullName}</p>
          <p style={tokens.muted}>{u.email}</p>
          <p>{u.role}</p>
        </div>
      ))}
    </div>
  );
}
