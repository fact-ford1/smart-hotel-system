import express from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Booking from "../models/Booking.js";
import Room from "../models/Room.js";
import { authMiddleware, requireRole } from "../middleware/auth.middleware.js";

const router = express.Router();

/**
 * CREATE RECEPTIONIST (ADMIN ONLY)
 */
router.post(
  "/create-receptionist",
  authMiddleware,
  requireRole(["admin"]),
  async (req, res) => {
    try {
      const { fullName, email, password, phone } = req.body;

      if (!fullName || !email || !password) {
        return res.status(400).json({
          ok: false,
          message: "Missing required fields",
        });
      }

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
        phone,
        password: hashedPassword,
        role: "receptionist",
      });

      return res.json({
        ok: true,
        message: "Receptionist created successfully",
        user,
      });
    } catch (err) {
      return res.status(500).json({
        ok: false,
        message: err.message,
      });
    }
  }
);

/**
 * GET ALL STAFF
 */
router.get(
  "/staff",
  authMiddleware,
  requireRole(["admin"]),
  async (req, res) => {
    const staff = await User.find({
      role: { $in: ["admin", "receptionist"] },
    });

    return res.json({ ok: true, staff });
  }
);

router.delete(
  "/staff/:id",
  authMiddleware,
  requireRole(["admin"]),
  async (req, res) => {
    try {
      const target = await User.findById(req.params.id);
      if (!target) {
        return res.status(404).json({ ok: false, message: "Staff member not found" });
      }

      if (target.role === "admin") {
        return res.status(400).json({ ok: false, message: "Admin accounts cannot be deleted from this panel" });
      }

      await User.findByIdAndDelete(req.params.id);
      return res.json({ ok: true, message: "Receptionist removed" });
    } catch (err) {
      return res.status(500).json({ ok: false, message: err.message });
    }
  }
);

router.get(
  "/bookings",
  authMiddleware,
  requireRole(["admin"]),
  async (req, res) => {
    try {
      const bookings = await Booking.find()
        .populate("guestId")
        .populate("roomId")
        .sort({ createdAt: -1 })
        .lean();

      const bookingsWithLabels = bookings.map((booking) => ({
        ...booking,
        roomNumber: booking.roomId?.roomNumber || booking.roomNumber || "",
        guestName: booking.guestId?.fullName || booking.guestName || "",
      }));

      return res.json({
        ok: true,
        bookings: bookingsWithLabels,
      });
    } catch (err) {
      return res.status(500).json({
        ok: false,
        message: err.message,
      });
    }
  }
);

router.get(
  "/occupancy",
  authMiddleware,
  requireRole(["admin", "receptionist"]),
  async (req, res) => {
    try {
      const rooms = await Room.find().sort({
        roomNumber: 1,
      });

      const bookings = await Booking.find({
        status: "CHECKED_IN",
      })
        .populate("guestId")
        .populate("roomId");

      return res.json({
        ok: true,
        rooms,
        bookings,
      });
    } catch (err) {
      return res.status(500).json({
        ok: false,
        message: err.message,
      });
    }
  }
);

export default router;
