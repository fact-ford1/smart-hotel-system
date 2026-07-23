import express from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { authMiddleware, requireRole } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post(
  "/create",
  authMiddleware,
  requireRole(["system_admin", "admin"]),
  async (req, res) => {
    try {
      const { fullName, email, password, role } = req.body;

      const exists = await User.findOne({ email });

      if (exists) {
        return res.status(400).json({
          ok: false,
          message: "User already exists",
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await User.create({
        fullName,
        email,
        password: hashedPassword,
        role,
      });

      res.json({
        ok: true,
        user,
      });
    } catch (err) {
      res.status(500).json({
        ok: false,
        message: err.message,
      });
    }
  }
);

export default router;