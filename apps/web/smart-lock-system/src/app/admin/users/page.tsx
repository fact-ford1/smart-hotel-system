"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminFetch";

export default function UsersPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    (async () => {
      const res = await adminFetch("/admin/users");
      if (res?.ok) setUsers(res.users || []);
    })();
  }, []);

  return (
    <div>
      <h1>Users</h1>

      {users.map((u: any) => (
        <div key={u._id} style={{ padding: 10, border: "1px solid #ddd" }}>
          <p>{u.fullName}</p>
          <p>{u.email}</p>
          <p>{u.role}</p>
        </div>
      ))}
    </div>
  );
}