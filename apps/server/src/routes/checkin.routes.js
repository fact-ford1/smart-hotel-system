import express from "express";
import Booking from "../models/Booking.js";
import Room from "../models/Room.js";
import { authMiddleware, requireRole } from "../middleware/auth.middleware.js";
import { getIO } from "../sockets/index.js";
import { recordAccessLog } from "../services/accessLog.service.js";

const router = express.Router();

/**
 * CHECK-IN GUEST (RECEPTION ONLY)
 */
router.post(
  "/:bookingId",
  authMiddleware,
  requireRole(["admin", "receptionist"]),
  async (req, res) => {
    try {
      const { bookingId } = req.params;

      const booking = await Booking.findById(bookingId)
        .populate("roomId")
        .populate("guestId");

      if (!booking) {
        return res.status(404).json({
          ok: false,
          message: "Booking not found",
        });
      }

      if (booking.status === "CHECKED_IN") {
        return res.status(400).json({
          ok: false,
          message: "Already checked in",
        });
      }

      // 1. Update booking
      booking.status = "CHECKED_IN";
      await booking.save();
      
      const io = getIO();
      if (io) {
        io.emit("guestCheckedIn", {
          bookingId: booking._id,
          guestName: booking.guestId.fullName,
          roomNumber: booking.roomId.roomNumber,
        });
      }
      
      // 2. Update room
      const room = await Room.findById(booking.roomId._id);
      room.status = "OCCUPIED";
      await room.save();

      // 3. Log access
      await recordAccessLog({
        uid: "MANUAL_CHECKIN",
        bookingId: booking._id,
        guestName: booking.guestId.fullName,
        roomNumber: booking.roomId.roomNumber,
        status: "GRANTED",
        message: "Guest checked in by reception",
        performedBy: req.user._id,
        performedByName: req.user.fullName || req.user.email || "Receptionist",
        performedByRole: req.user.role,
      });


      return res.json({
        ok: true,
        message: "Check-in successful",
        booking,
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
