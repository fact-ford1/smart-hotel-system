import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { requestOTP, verifyOTPController } from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/request-otp", requestOTP);
router.post("/verify-otp", verifyOTPController);

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(404).json({ ok: false, message: "User not found" });
  }

  if (user.role === "guest") {
    return res.status(403).json({ ok: false, message: "Guests cannot login" });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(401).json({ ok: false, message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

   return res.json({
    ok: true,
    token,
    user: {
      id: user._id,
      role: user.role,
      fullName: user.fullName,
    },
  });
});

export default router;