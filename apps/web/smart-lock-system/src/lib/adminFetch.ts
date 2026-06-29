// // import { logout, getToken } from "./auth";

// // export async function adminFetch(
// //   url: string,
// //   options: any = {}
// // ) {
// //   try {
// //     const token = getToken();

// //     const headers: any = {
// //       "Content-Type": "application/json",
// //       ...options.headers,
// //     };

// //     if (token) {
// //       headers.Authorization = `Bearer ${token}`;
// //     }

// //     const res = await fetch(
// //       `http://localhost:5000${url}`,
// //       {
// //         ...options,
// //         headers,
// //       }
// //     );

// //     if (res.status === 401) {
// //       logout();
// //       return {
// //         ok: false,
// //         message: "Unauthorized",
// //       };
// //     }

// //     const data = await res.json();

// //     return data;

// //   } catch (err: any) {
// //     console.error(err);

// //     return {
// //       ok: false,
// //       message: "Server unavailable",
// //     };
// //   }
// // }

// import { logout, getToken } from "./auth";

// export async function adminFetch(url: string, options: any = {}) {
//   try {
//     const token = getToken();

//     const res = await fetch(
//       `http://localhost:5000${url}`,
//       {
//         ...options,
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: token ? `Bearer ${token}` : "",
//           ...options.headers,
//         },
//       }
//     );

//     const data = await res.json().catch(() => null);

//     if (res.status === 401 || res.status === 403) {
//       logout();
//       return { ok: false, message: "Unauthorized" };
//     }

//     return data;
//   } catch (err) {
//     return {
//       ok: false,
//       message: "Network error",
//     };
//   }
// }

import { getToken } from "./auth";

export async function adminFetch(url: string, options: RequestInit = {}) {
  try {
    const token = getToken();
    const headers = new Headers(options.headers || {});

    if (!headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }

    // ONLY ADD AUTH HEADER IF TOKEN EXISTS
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    const res = await fetch(`http://localhost:5000${url}`, {
      ...options,
      headers,
    });

    const data = await res.json().catch(() => null);

    // Keep the existing session intact until the user explicitly logs out.
    if (res.status === 401 || res.status === 403) {
      return { ok: false, message: "Unauthorized", status: res.status };
    }

    return data || { ok: false, message: "Invalid response" };
  } catch {
    return {
      ok: false,
      message: "Network error",
    };
  }
}