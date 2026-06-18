import express from "express";
import Tag from "../models/Tag.js";
import Booking from "../models/Booking.js";

// ✅ ADD THIS
import { authMiddleware, requireRole } from "../middleware/auth.middleware.js";

const router = express.Router();


// =========================
// ASSIGN RFID TAG
// Receptionist ONLY 🔐
// =========================
router.post(
  "/assign",
  authMiddleware,
  requireRole("receptionist"),
  async (req, res) => {
    console.log("Assign Route Hit", req.body);

    try {
      const { uid, bookingId } = req.body;

      if (!uid || !bookingId) {
        return res.status(400).json({
          ok: false,
          message: "uid and bookingId required",
        });
      }

      const booking = await Booking.findById(bookingId);

      if (!booking) {
        return res.status(404).json({
          ok: false,
          message: "Booking not found",
        });
      }

      let tag = await Tag.findOne({ uid });

      if (!tag) {
        tag = await Tag.create({
          uid,
          assignedBookingId: bookingId,
        });
      } else {
        tag.assignedBookingId = bookingId;
        await tag.save();
      }

      return res.json({
        ok: true,
        tag,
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