import express from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

const router = express.Router();

router.post("/users", async (req, res) => {
  try {
    const { fullName, email, password, role } = req.body;

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({
        ok: false,
        message: "User already exists",
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullName,
      email,
      passwordHash,
      role: role || "guest",
    });

    return res.json({
      ok: true,
      user,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: err.message,
    });
  }
});

// GET ALL USERS (for testing)
router.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    return res.json({ ok: true, users });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: err.message,
    });
  }
});

export default router;