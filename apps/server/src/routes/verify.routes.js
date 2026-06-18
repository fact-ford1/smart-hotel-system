import express from "express";
import Tag from "../models/Tag.js";
import Booking from "../models/Booking.js";
import AccessLog from "../models/AccessLog.js";
// import { io } from "../server.js";
import { getIO } from "../sockets/index.js";

const router = express.Router();


router.post("/", async (req, res) => {
  try {
    const io = getIO();
    const { uid } = req.body;

    if (!uid) {
      return res.status(400).json({
        ok: false,
        access: false,
        message: "UID required",
      });
    }

    // 1. Find tag
    const tag = await Tag.findOne({ uid });

    if (!tag || !tag.assignedBookingId) {
      await AccessLog.create({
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

    // 2. Find booking
    const booking = await Booking.findById(tag.assignedBookingId)
      .populate("roomId")
      .populate("guestId");

    if (!booking) {
      await AccessLog.create({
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

    // 3. Check cancellation
    if (booking.status === "CANCELLED") {
      await AccessLog.create({
        uid,
        bookingId: booking._id,
        guestName: booking.guestId?.fullName,
        roomNumber: booking.roomId?.roomNumber,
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
  await AccessLog.create({
    uid,
    bookingId: booking._id,
    guestName: booking.guestId?.fullName,
    roomNumber: booking.roomId?.roomNumber,
    status: "DENIED",
    message: "Outside booking time window",
  });

  return res.json({
    ok: false,
    access: false,
    message: "Outside booking time window",
  });
}



    // 4. SUCCESS ACCESS
    await AccessLog.create({
      uid,
      bookingId: booking._id,
      guestName: booking.guestId?.fullName,
      roomNumber: booking.roomId?.roomNumber,
      status: "GRANTED",
      message: "Access granted",
    });

    return res.json({
      ok: true,
      access: true,
      message: "ACCESS GRANTED",
      data: {
        guest: booking.guestId?.fullName,
        room: booking.roomId?.roomNumber,
        status: booking.status,
      },
    });


    io.emit("access-log", {
      uid,
      status: "GRANTED",
      guest: booking.guestId?.fullName,
      room: booking.roomId?.roomNumber,
      time: new Date(),
    })


  } catch (err) {
    return res.status(500).json({
      ok: false,
      access: false,
      message: err.message,
    });
  }
});

export default router;