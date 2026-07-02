import express from "express";
import bcrypt from "bcryptjs";
import Booking from "../models/Booking.js";
import Room from "../models/Room.js";
import User from "../models/User.js";
import { generateBookingId } from "../services/booking.service.js";
import { generatePIN } from "../services/pin.service.js";
import { initializeBookingPayment } from "../services/payment.service.js";
import { sendSMS } from "../services/sms.service.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const phoneNumber = normalizePhone(req.body.phoneNumber || req.body.phone || req.body.msisdn);
    const parts = String(req.body.text || "").split("*").filter(Boolean);
    const response = await handleUssd({ phoneNumber, parts });

    res.set("Content-Type", "text/plain");
    return res.send(response);
  } catch (err) {
    res.set("Content-Type", "text/plain");
    return res.send(`END ${err.message || "Unable to process USSD request."}`);
  }
});

async function handleUssd({ phoneNumber, parts }) {
  if (!phoneNumber) return "END Phone number is required.";

  if (parts.length === 0) {
    return [
      "CON Welcome to Kiviz Smart Hotel",
      "1. Book a room",
      "2. Check booking",
      "3. Pay booking",
    ].join("\n");
  }

  if (parts[0] === "1") return handleRoomBooking({ phoneNumber, parts });
  if (parts[0] === "2") return handleBookingLookup({ phoneNumber, parts });
  if (parts[0] === "3") return handleBookingPayment({ phoneNumber, parts });

  return "END Invalid option.";
}

async function handleRoomBooking({ phoneNumber, parts }) {
  const rooms = await Room.find({ status: "AVAILABLE", isDeleted: { $ne: true } })
    .sort({ roomNumber: 1 })
    .limit(6)
    .lean();

  if (rooms.length === 0) return "END No rooms are currently available.";

  if (parts.length === 1) {
    return [
      "CON Select a room",
      ...rooms.map((room, index) => `${index + 1}. Room ${room.roomNumber} ${room.type || ""} - GHS ${room.price || 0}`),
    ].join("\n");
  }

  const selectedRoom = rooms[Number(parts[1]) - 1];
  if (!selectedRoom) return "END Invalid room selection.";

  if (parts.length === 2) return "CON Enter check-in date\nFormat: YYYY-MM-DD";
  if (parts.length === 3) return "CON Enter check-out date\nFormat: YYYY-MM-DD";

  const checkInAt = new Date(parts[2]);
  const checkOutAt = new Date(parts[3]);
  const nights = calculateNights(checkInAt, checkOutAt);

  if (nights <= 0) return "END Check-out date must be after check-in date.";

  const guest = await findOrCreateUssdGuest(phoneNumber);
  const booking = await Booking.create({
    bookingId: await generateBookingId(),
    guestId: guest._id,
    roomId: selectedRoom._id,
    checkInAt,
    checkOutAt,
    status: "CONFIRMED",
    paymentStatus: "UNPAID",
    paymentChoice: "PAY_LATER",
    paymentMethod: "PAY_LATER",
    paymentProvider: "PAY_LATER",
    paymentPhone: phoneNumber,
    paymentNote: "Created from USSD. Guest can pay from USSD option 3 or guest dashboard.",
    amount: nights * Number(selectedRoom.price || 0),
    accessPin: generatePIN(),
  });

  return [
    `END Booking created: ${booking.bookingId}`,
    `Amount: GHS ${booking.amount || 0}`,
    "Dial again and choose option 3 to pay with Paystack USSD.",
  ].join("\n");
}

async function handleBookingLookup({ phoneNumber, parts }) {
  if (parts.length === 1) return "CON Enter booking ID";

  const booking = await findGuestBooking(phoneNumber, parts[1]);
  if (!booking) return "END Booking not found for this phone number.";

  return [
    `END Booking ${booking.bookingId}`,
    `Status: ${booking.status}`,
    `Payment: ${booking.paymentStatus}`,
    `Amount: GHS ${booking.amount || 0}`,
  ].join("\n");
}

async function handleBookingPayment({ phoneNumber, parts }) {
  if (parts.length === 1) return "CON Enter booking ID";

  const booking = await findGuestBooking(phoneNumber, parts[1]);
  if (!booking) return "END Booking not found for this phone number.";
  if (booking.paymentStatus === "PAID") return "END This booking is already paid.";

  const guest = booking.guestId;
  if (!guest.email) {
    guest.email = `${phoneNumber.replace(/\D/g, "") || Date.now()}@ussd.smart-hotel.local`;
    await guest.save();
  }

  const paymentInit = await initializeBookingPayment({
    booking,
    guest,
    channel: "ussd",
    payerPhone: phoneNumber,
  });

  booking.paymentChoice = "PAY_NOW";
  booking.paymentMethod = "USSD";
  booking.paymentProvider = "PAYSTACK";
  booking.paymentChannel = "ussd";
  booking.paymentReference = paymentInit.reference;
  booking.paymentAuthorizationUrl = paymentInit.authorizationUrl;
  booking.paymentPhone = phoneNumber;
  booking.paymentNote = "Paystack USSD payment started. Awaiting successful verification.";
  await booking.save();

  await sendSMS(
    phoneNumber,
    `Pay booking ${booking.bookingId} with Paystack: ${paymentInit.authorizationUrl}`
  );

  return [
    "END Paystack USSD payment started.",
    `Reference: ${paymentInit.reference}`,
    "A payment link has been sent by SMS.",
  ].join("\n");
}

async function findOrCreateUssdGuest(phoneNumber) {
  let guest = await User.findOne({ phone: phoneNumber });

  if (!guest) {
    guest = await User.create({
      fullName: `USSD Guest ${phoneNumber.slice(-4)}`,
      phone: phoneNumber,
      email: `${phoneNumber.replace(/\D/g, "") || Date.now()}@ussd.smart-hotel.local`,
      password: await bcrypt.hash(phoneNumber, 10),
      role: "guest",
    });
  }

  return guest;
}

async function findGuestBooking(phoneNumber, bookingId) {
  return Booking.findOne({ bookingId: String(bookingId).trim() })
    .populate({
      path: "guestId",
      match: { phone: phoneNumber },
    })
    .populate("roomId")
    .then((booking) => (booking?.guestId ? booking : null));
}

function calculateNights(checkInAt, checkOutAt) {
  if (Number.isNaN(checkInAt.getTime()) || Number.isNaN(checkOutAt.getTime())) return 0;
  return Math.ceil((checkOutAt.getTime() - checkInAt.getTime()) / (1000 * 3600 * 24));
}

function normalizePhone(phone) {
  return String(phone || "").replace(/\s+/g, "");
}

export default router;
