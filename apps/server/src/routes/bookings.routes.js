import express from "express";
import Booking from "../models/Booking.js";
import User from "../models/User.js";
import Room from "../models/Room.js";
import bcrypt from "bcryptjs";
import { authMiddleware, requireRole } from "../middleware/auth.middleware.js";
import { generateBookingId } from "../services/booking.service.js";
import { generatePIN } from "../services/pin.service.js";
import { initiatePayment } from "../services/payment.service.js";

const router = express.Router();

const calculateNights = (checkInAt, checkOutAt) => {
  const checkInDate = new Date(checkInAt);
  const checkOutDate = new Date(checkOutAt);

  if (Number.isNaN(checkInDate.getTime()) || Number.isNaN(checkOutDate.getTime())) {
    return 0;
  }

  const diff = checkOutDate.getTime() - checkInDate.getTime();
  return Math.ceil(diff / (1000 * 3600 * 24));
};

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
      paymentChoice = "PAY_LATER",
      paymentMethod = "PAY_LATER",
      paymentProvider = "PAY_LATER",
      paymentPhone,
    } = req.body;

    // validation
    if (!fullName || !phone || !roomId || !checkInAt || !checkOutAt) {
      return res.status(400).json({
        ok: false,
        message: "Missing required fields",
      });
    }

    const nights = calculateNights(checkInAt, checkOutAt);
    if (nights <= 0) {
      return res.status(400).json({
        ok: false,
        message: "Check-out date must be after check-in date",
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

    const amount = nights * Number(room.price || 0);
    const normalizedPaymentChoice = paymentChoice === "PAY_NOW" ? "PAY_NOW" : "PAY_LATER";
    const normalizedPaymentMethod =
      normalizedPaymentChoice === "PAY_NOW" && ["MOMO", "CASH"].includes(paymentMethod)
        ? paymentMethod
        : "PAY_LATER";
    const normalizedPaymentProvider =
      normalizedPaymentMethod === "MOMO" &&
      ["MTN_MOMO", "TELECEL_CASH", "AIRTELTIGO_MONEY"].includes(paymentProvider)
        ? paymentProvider
        : normalizedPaymentMethod === "CASH"
          ? "CASH"
          : "PAY_LATER";

    let paymentStatus = "UNPAID";
    let paymentReference = "";
    let paymentNote = "Guest chose to pay later from their account.";

    if (normalizedPaymentChoice === "PAY_NOW" && normalizedPaymentMethod === "MOMO") {
      const payment = await initiatePayment({
        phone: paymentPhone || phone,
        amount,
        provider: normalizedPaymentProvider,
      });
      paymentStatus = payment.success ? "PAID" : "UNPAID";
      paymentReference = payment.transactionId;
      paymentNote = payment.success
        ? `${normalizedPaymentProvider} payment initiated and recorded.`
        : `${normalizedPaymentProvider} payment could not be confirmed.`;
    }

    if (normalizedPaymentChoice === "PAY_NOW" && normalizedPaymentMethod === "CASH") {
      paymentNote = "Guest selected physical cash. Reception must collect and confirm payment.";
    }

    // create booking
    const booking = await Booking.create({
      bookingId: await generateBookingId(),
      guestId: guest._id,
      roomId,
      checkInAt,
      checkOutAt,
      status: "CONFIRMED",
      paymentStatus,
      paymentChoice: normalizedPaymentChoice,
      paymentMethod: normalizedPaymentMethod,
      paymentProvider: normalizedPaymentProvider,
      paymentPhone: paymentPhone || phone,
      paymentReference,
      paymentNote,
      amount,
      accessPin: generatePIN(),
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
