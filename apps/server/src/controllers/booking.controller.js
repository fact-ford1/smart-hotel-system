import Booking from "../models/Booking.js";
import { generateBookingId } from "../services/booking.service.js";
import { generatePIN } from "../services/pin.service.js";

export const createBooking = async (req, res) => {
  try {
    const {
      userId,
      roomId,
      checkIn,
      checkOut,
      amount,
    } = req.body;

    // 🚨 ONLY CREATE AFTER PAYMENT CONFIRMATION
    const bookingId = await generateBookingId();
    const pin = generatePIN();

    const booking = await Booking.create({
      bookingId,
      userId,
      roomId,
      checkIn,
      checkOut,
      amount,
      paymentStatus: "SUCCESS",
      status: "CONFIRMED",
      accessPin: pin,
    });

    return res.json({
      ok: true,
      booking,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: err.message,
    });
  }
};