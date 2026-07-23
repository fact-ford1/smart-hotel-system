// import jwt from "jsonwebtoken";
// import User from "../models/User.js";

// // ---------------- AUTH MIDDLEWARE ----------------
// export const authMiddleware = async (req, res, next) => {
//   try {
//     const header = req.headers.authorization;

//     if (!header) {
//       return res.status(401).json({
//         ok: false,
//         message: "No token provided",
//       });
//     }

//     const token = header.split(" ")[1];

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     const user = await User.findById(decoded.id).select("-password");

//     if (!user) {
//       return res.status(401).json({
//         ok: false,
//         message: "User not found",
//       });
//     }

//     req.user = user;

//     next();
//   } catch (err) {
//     return res.status(401).json({
//       ok: false,
//       message: "Invalid token",
//     });
//   }
// };

// // ---------------- ROLE MIDDLEWARE ----------------
// export const requireRole = (roles) => {
//   return (req, res, next) => {
//     if (!req.user) {
//       return res.status(401).json({
//         ok: false,
//         message: "Unauthorized",
//       });
//     }

//     const allowed = Array.isArray(roles) ? roles : [roles];

//     if (!allowed.includes(req.user.role)) {
//       return res.status(403).json({
//         ok: false,
//         message: "Access denied",
//       });
//     }

//     next();
//   };
// };

// export function authMiddleware(req, res, next) {
//   const token = req.headers.authorization?.split(" ")[1];

//   if (!token) {
//     return res.status(401).json({ message: "No token" });
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = decoded;
//     next();
//   } catch (err) {
//     return res.status(401).json({ message: "Invalid token" });
//   }
// }

// const user = await User.findOne({ phone });

// if (!user) {
//   user = await User.create({
//     phone,
//     role: "guest",
//     password: phone, // temporary fallback
//     mustChangePassword: true,
//   });
// }

// export function requireRole(roleList) {
//   return (req, res, next) => {
//     if (!roleList.includes(req.user.role)) {
//       return res.status(403).json({ message: "Forbidden" });
//     }
//     next();
//   };
// }

import jwt from "jsonwebtoken";
import User from "../models/User.js";

/**
 * AUTH MIDDLEWARE
 * - Verifies JWT
 * - Loads full user from DB
 */
export const authMiddleware = async (req, res, next) => {
  try {
    const header = req.headers.authorization;

    if (!header) {
      return res.status(401).json({
        ok: false,
        message: "No token provided",
      });
    }

    const token = header.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ALWAYS load full user from DB (IMPORTANT)
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({
        ok: false,
        message: "User not found",
      });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({
      ok: false,
      message: "Invalid token",
    });
  }
};

/**
 * ROLE CHECK MIDDLEWARE
 */
const isRoleAllowed = (userRole, requiredRole) => {
  if (!userRole) return false;

  if (requiredRole === "admin") {
    return userRole === "admin" || userRole === "system_admin";
  }

  if (requiredRole === "system_admin") {
    return userRole === "system_admin";
  }

  return userRole === requiredRole;
};

export const requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        ok: false,
        message: "Unauthorized",
      });
    }

    const allowed = Array.isArray(roles) ? roles : [roles];
    const userRole = req.user.role;

    if (!allowed.some((role) => isRoleAllowed(userRole, role))) {
      return res.status(403).json({
        ok: false,
        message: "Access denied",
      });
    }

    next();
  };
};