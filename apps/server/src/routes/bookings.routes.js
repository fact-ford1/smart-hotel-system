import express from "express";
import Booking from "../models/Booking.js";
import User from "../models/User.js";
import Room from "../models/Room.js";
import bcrypt from "bcryptjs";
import { authMiddleware, requireRole } from "../middleware/auth.middleware.js";

const router = express.Router();

/**
 * CREATE BOOKING (PUBLIC - GUEST FLOW)
 */
router.post("/", async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      roomId,
      checkInAt,
      checkOutAt,
    } = req.body;

    // validation
    if (!fullName || !phone || !roomId || !checkInAt || !checkOutAt) {
      return res.status(400).json({
        ok: false,
        message: "Missing required fields",
      });
    }

    // check room availability
    const room = await Room.findById(roomId);

    if (!room || room.status !== "AVAILABLE") {
      return res.status(400).json({
        ok: false,
        message: "Room not available",
      });
    }

    // find or create guest
    let guest = await User.findOne({ phone });
    const tempPassword = await bcrypt.hash(
      phone,10);

    if (!guest) {
      guest = await User.create({
        fullName,
        email,
        phone,
        password: tempPassword,
        role: "guest",
});
    }

    // create booking
    const booking = await Booking.create({
      guestId: guest._id,
      roomId,
      checkInAt,
      checkOutAt,
      status: "CONFIRMED",
    });

    return res.json({
      ok: true,
      booking,
      guest,
    });

  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: err.message,
    });
  }
});

/**
 * DELETE BOOKING (ADMIN ONLY)
 */
router.delete(
  "/:id",
  authMiddleware,
  requireRole(["admin"]),
  async (req, res) => {
    try {
      const booking = await Booking.findByIdAndDelete(req.params.id);

      if (!booking) {
        return res.status(404).json({
          ok: false,
          message: "Booking not found",
        });
      }

      return res.json({
        ok: true,
        message: "Booking deleted",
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
 * GET GUEST'S BOOKINGS (AUTHENTICATED GUESTS)
 */
router.get("/my-bookings", authMiddleware, async (req, res) => {
  try {
    const userId = req.user._id;
    const bookings = await Booking.find({ guestId: userId })
      .populate("roomId")
      .sort({ createdAt: -1 });

    res.json({
      ok: true,
      bookings,
    });
  } catch (err) {
    res.status(500).json({
      ok: false,
      message: err.message,
    });
  }
});

/**
 * GET ALL BOOKINGS (ADMIN & RECEPTIONIST ONLY)
 */
router.get("/", authMiddleware, requireRole(["admin", "receptionist"]), async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("guestId")
      .populate("roomId");

    res.json({
      ok: true,
      bookings,
    });
  } catch (err) {
    res.status(500).json({
      ok: false,
      message: err.message,
    });
  }
});

export default router;