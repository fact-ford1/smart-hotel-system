"use client";

import { useEffect, useState, type CSSProperties } from "react";

export type AdminTheme = "dark" | "light";

// export function useAdminTheme() {
//   const [theme, setTheme] = useState<AdminTheme>(() => {
//     if (typeof window === "undefined") return "dark";
//     return window.localStorage.getItem("admin-theme") === "light" ? "light" : "dark";
//   });

//   useEffect(() => {
//     const syncTheme = () => {
//       setTheme(window.localStorage.getItem("admin-theme") === "light" ? "light" : "dark");
//     };

//     syncTheme();
//     window.addEventListener("admin-theme-change", syncTheme);
//     window.addEventListener("storage", syncTheme);

//     return () => {
//       window.removeEventListener("admin-theme-change", syncTheme);
//       window.removeEventListener("storage", syncTheme);
//     };
//   }, []);

//   return theme;
// }
export function useAdminTheme() {
  const [theme, setTheme] = useState<AdminTheme>("dark");

  useEffect(() => {
    const syncTheme = () => {
      setTheme(window.localStorage.getItem("admin-theme") === "light" ? "light" : "dark");
    };

    syncTheme();
    window.addEventListener("admin-theme-change", syncTheme);
    window.addEventListener("storage", syncTheme);

    return () => {
      window.removeEventListener("admin-theme-change", syncTheme);
      window.removeEventListener("storage", syncTheme);
    };
  }, []);

  return theme;
}

export function adminThemeStyles(theme: AdminTheme) {
  const dark = theme === "dark";

  return {
    page: {
      background: dark ? "rgba(3, 7, 18, 0.48)" : "rgba(248, 250, 252, 0.72)",
      color: dark ? "#f8fbff" : "#0f172a",
    } satisfies CSSProperties,
    surface: {
      background: dark ? "rgba(8, 15, 30, 0.86)" : "rgba(255, 255, 255, 0.9)",
      borderWidth: 1,
      borderStyle: "solid",
      borderColor: dark ? "rgba(255,255,255,0.1)" : "#e2e8f0",
      color: dark ? "#f8fbff" : "#0f172a",
      boxShadow: dark ? "0 14px 30px rgba(0,0,0,0.22)" : "0 8px 22px rgba(15,23,42,0.06)",
    } satisfies CSSProperties,
    subtleSurface: {
      background: dark ? "rgba(255,255,255,0.06)" : "#f8fafc",
      borderWidth: 1,
      borderStyle: "solid",
      borderColor: dark ? "rgba(255,255,255,0.1)" : "#e2e8f0",
      color: dark ? "#e2e8f0" : "#334155",
    } satisfies CSSProperties,
    input: {
      background: dark ? "rgba(2, 6, 23, 0.72)" : "#ffffff",
      borderWidth: 1,
      borderStyle: "solid",
      borderColor: dark ? "rgba(255,255,255,0.14)" : "#cbd5e1",
      color: dark ? "#f8fbff" : "#0f172a",
    } satisfies CSSProperties,
    muted: {
      color: dark ? "#cbd5e1" : "#64748b",
    } satisfies CSSProperties,
  };
}
