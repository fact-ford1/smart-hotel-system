import express from "express";
import Booking from "../models/Booking.js";
import Room from "../models/Room.js";
import AccessLog from "../models/AccessLog.js";
import { authMiddleware, requireRole } from "../middleware/auth.middleware.js";
// import { io } from "../server.js";
import { getIO } from "../sockets/index.js";

const router = express.Router();
const io = getIO();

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
      
      // Emit socket event for real-time updates
      io.emit("guestCheckedIn", {
        bookingId: booking._id,
        guestName: booking.guestId.fullName,
        roomNumber: booking.roomId.roomNumber,
      });
      
      // 2. Update room
      const room = await Room.findById(booking.roomId._id);
      room.status = "OCCUPIED";
      await room.save();

      // 3. Log access
      await AccessLog.create({
        uid: "MANUAL_CHECKIN",
        bookingId: booking._id,
        guestName: booking.guestId.fullName,
        roomNumber: booking.roomId.roomNumber,
        status: "GRANTED",
        message: "Guest checked in by reception",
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