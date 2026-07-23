import express from "express";
import Booking from "../models/Booking.js";
import User from "../models/User.js";
import Room from "../models/Room.js";
import bcrypt from "bcryptjs";
import { authMiddleware, requireRole } from "../middleware/auth.middleware.js";
import { generateBookingId } from "../services/booking.service.js";
import { generatePIN } from "../services/pin.service.js";
import { initializeBookingPayment } from "../services/payment.service.js";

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
      paymentChannel = "checkout",
      paymentPhone,
    } = req.body;

    // validation
    if (!fullName || !phone || !roomId || !checkInAt || !checkOutAt) {
      return res.status(400).json({
        ok: false,
        message: "Missing required fields",
      });
    }

    if (paymentChoice === "PAY_NOW" && paymentMethod !== "CASH" && !email) {
      return res.status(400).json({
        ok: false,
        message: "Email is required for Paystack payment and notifications",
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
    } else {
      if (!guest.fullName && fullName) guest.fullName = fullName;
      if (!guest.email && email) guest.email = email;
      await guest.save();
    }

    const amount = nights * Number(room.price || 0);
    const normalizedPaymentChoice = paymentChoice === "PAY_NOW" ? "PAY_NOW" : "PAY_LATER";
    const normalizedPaymentMethod =
      normalizedPaymentChoice === "PAY_NOW" && paymentMethod === "CASH"
        ? "CASH"
        : normalizedPaymentChoice === "PAY_NOW"
          ? "PAYSTACK"
          : "PAY_LATER";
    const normalizedPaymentProvider =
      normalizedPaymentMethod === "PAYSTACK"
        ? "PAYSTACK"
        : normalizedPaymentMethod === "CASH"
          ? "CASH"
          : "PAY_LATER";
    const normalizedPaymentChannel =
      normalizedPaymentMethod === "PAYSTACK" && ["checkout", "mobile_money", "ussd"].includes(paymentChannel)
        ? paymentChannel
        : normalizedPaymentMethod === "PAYSTACK"
          ? "checkout"
          : "";

    let paymentStatus = "UNPAID";
    let paymentReference = "";
    let paymentAuthorizationUrl = "";
    let paymentNote =
      normalizedPaymentChoice === "PAY_NOW" && normalizedPaymentMethod === "PAYSTACK"
        ? "Paystack payment will start after booking is created."
        : "Guest chose to pay later from their account.";
    let payment = null;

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
      paymentChannel: normalizedPaymentChannel,
      paymentPhone: paymentPhone || phone,
      paymentReference,
      paymentAuthorizationUrl,
      paymentNote,
      amount,
      accessPin: generatePIN(),
    });

    if (normalizedPaymentChoice === "PAY_NOW" && normalizedPaymentMethod === "PAYSTACK") {
      const paymentInit = await initializeBookingPayment({
        booking,
        guest,
        channel: normalizedPaymentChannel,
        payerPhone: paymentPhone || phone,
      });

      payment = {
        reference: paymentInit.reference,
        authorizationUrl: paymentInit.authorizationUrl,
        accessCode: paymentInit.accessCode,
        channel: paymentInit.channel,
        currency: paymentInit.currency,
      };

      booking.paymentReference = paymentInit.reference;
      booking.paymentAuthorizationUrl = paymentInit.authorizationUrl;
      booking.paymentNote = "Paystack payment started. Awaiting successful verification.";
      await booking.save();
    }

    return res.json({
      ok: true,
      booking,
      guest,
      payment,
    });

  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: err.message,
    });
  }
});

/**
 * DELETE BOOKING (OWNER OR ADMIN ONLY)
 */
router.delete(
  "/:id",
  authMiddleware,
  async (req, res) => {
    try {
      const booking = await Booking.findById(req.params.id);

      if (!booking) {
        return res.status(404).json({
          ok: false,
          message: "Booking not found",
        });
      }

      const userId = req.user?._id?.toString() || req.user?.id?.toString();
      const isOwner = booking.guestId?.toString() === userId;
      const isAdmin = ["system_admin", "admin"].includes(req.user?.role);

      if (!isOwner && !isAdmin) {
        return res.status(403).json({
          ok: false,
          message: "You can only cancel your own bookings",
        });
      }

      await Booking.findByIdAndDelete(req.params.id);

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
router.get("/", authMiddleware, requireRole(["system_admin", "receptionist"]), async (req, res) => {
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
