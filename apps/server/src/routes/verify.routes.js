import express from "express";
import Tag from "../models/Tag.js";
import Booking from "../models/Booking.js";
import { recordAccessLog } from "../services/accessLog.service.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { uid } = req.body;

    if (!uid) {
      return res.status(400).json({
        ok: false,
        access: false,
        message: "UID required",
      });
    }

    const tag = await Tag.findOne({ uid });

    if (!tag || !tag.assignedBookingId) {
      await recordAccessLog({
        uid,
        status: "DENIED",
        message: "Tag not assigned",
      });

      return res.status(404).json({
        ok: false,
        access: false,
        message: "Tag not assigned",
      });
    }

    const booking = await Booking.findById(tag.assignedBookingId)
      .populate("roomId")
      .populate("guestId");

    if (!booking) {
      await recordAccessLog({
        uid,
        status: "DENIED",
        message: "Booking not found",
      });

      return res.status(404).json({
        ok: false,
        access: false,
        message: "Booking not found",
      });
    }

    const guestName = booking.guestId?.fullName || "Unknown";
    const roomNumber = booking.roomId?.roomNumber || "Unknown";

    if (booking.status === "CANCELLED") {
      await recordAccessLog({
        uid,
        bookingId: booking._id,
        guestName,
        roomNumber,
        status: "DENIED",
        message: "Booking cancelled",
      });

      return res.json({
        ok: false,
        access: false,
        message: "Booking cancelled",
      });
    }

    const now = new Date();
    const checkIn = new Date(booking.checkInAt);
    const checkOut = new Date(booking.checkOutAt);

    if (now < checkIn || now > checkOut) {
      await recordAccessLog({
        uid,
        bookingId: booking._id,
        guestName,
        roomNumber,
        status: "DENIED",
        message: "Outside booking time window",
      });

      return res.json({
        ok: false,
        access: false,
        message: "Outside booking time window",
      });
    }

    await recordAccessLog({
      uid,
      bookingId: booking._id,
      guestName,
      roomNumber,
      status: "GRANTED",
      message: "Access granted",
    });

    return res.json({
      ok: true,
      access: true,
      message: "ACCESS GRANTED",
      data: {
        guest: guestName,
        room: roomNumber,
        status: booking.status,
      },
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      access: false,
      message: err.message,
    });
  }
});

export default router;
