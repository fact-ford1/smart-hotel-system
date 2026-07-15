import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { requestOTP, verifyOTPController } from "../controllers/auth.controller.js";

const router = express.Router();

const normalizePhone = (phone = "") => {
  const value = String(phone ?? "").trim().replace(/\s+/g, "");
  if (!value) return "";
  return value.startsWith("+") ? value : `+${value}`;
};

router.post("/request-otp", requestOTP);
router.post("/verify-otp", verifyOTPController);

// router.post("/login", async (req, res) => {
//   try {
//     const identifier = req.body.email || req.body.username || req.body.phone || req.body.identifier;
//     const password = req.body.password;

//     if (!identifier || !password) {
//       return res.status(400).json({ 
//         ok: false, 
//         message: "Email/phone and password required" 
//       });
//     }

//     const normalizedPhone = normalizePhone(identifier);
//     const user = await User.findOne({
//       $or: [
//         { email: identifier },
//         { phone: identifier },
//         { phone: normalizedPhone },
//       ],
//     });

//     if (!user) {
//       return res.status(404).json({ ok: false, message: "User not found" });
//     }

//     // For guests, compare plain password or hashed
//     let isMatch = false;
//     if (user.role === "guest" && !user.password.startsWith("$2")) {
//       // Plain text password comparison for guests
//       isMatch = password === user.password;
//     } else {
//       // Bcrypt comparison for staff
//       isMatch = await bcrypt.compare(password, user.password);
//     }

//     if (!isMatch) {
//       return res.status(401).json({ ok: false, message: "Invalid credentials" });
//     }

//     const token = jwt.sign(
//       { id: user._id, role: user.role },
//       process.env.JWT_SECRET
//     );

//     return res.json({
//       ok: true,
//       token,
//       user: {
//         id: user._id,
//         role: user.role,
//         fullName: user.fullName,
//         email: user.email,
//         phone: user.phone,
//       },
//     });
//   } catch (err) {
//     return res.status(500).json({
//       ok: false,
//       message: err.message,
//     });
//   }
// });
router.post("/login", async (req, res) => {
  try {
    const identifier = req.body.email || req.body.username || req.body.phone || req.body.identifier;
    const password = req.body.password;

    if (!identifier || !password) {
      return res.status(400).json({
        ok: false,
        message: "Email/phone and password required",
      });
    }

    const normalizedPhone = normalizePhone(identifier);

    const user = await User.findOne({
      $or: [
        { email: identifier },
        { phone: identifier },
        { phone: normalizedPhone },
      ],
    });

    if (!user) {
      return res.status(404).json({ ok: false, message: "User not found" });
    }

    let isMatch = false;

    if (user.password && user.password.startsWith("$2")) {
      isMatch = await bcrypt.compare(password, user.password);
    } else {
      isMatch = password === user.password || password === normalizedPhone || password === normalizedPhone.replace(/^\+/, "");
    }

    if (!isMatch) {
      return res.status(401).json({ ok: false, message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET
    );

    return res.json({
      ok: true,
      token,
      user: {
        id: user._id,
        role: user.role,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
      },
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: err.message,
    });
  }
});
export default router;
