"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getToken, getRole } from "@/lib/auth";

export default function useAuthGuard(role?: string) {
  const router = useRouter();

  useEffect(() => {
    const token = getToken();
    const userRole = getRole();

    if (!token) {
      router.push("/login");
      return;
    }

    if (role === "admin") {
      const isAdmin = userRole === "admin" || userRole === "system_admin";
      if (!isAdmin) {
        router.push("/login");
      }
      return;
    }

    if (role && userRole !== role) {
      router.push("/login");
    }
  }, [role, router]);
}