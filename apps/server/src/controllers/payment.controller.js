import { initiatePayment } from "../services/payment.service.js";
import Booking from "../models/Booking.js";

const mobileMoneyProviders = ["MTN_MOMO", "TELECEL_CASH", "AIRTELTIGO_MONEY"];

export const payForBooking = async (req, res) => {
  try {
    const { bookingId, phone, amount, provider = "MTN_MOMO" } = req.body;

    if (!phone || !amount) {
      return res.status(400).json({
        ok: false,
        message: "Phone and amount are required",
      });
    }

    if (!mobileMoneyProviders.includes(provider)) {
      return res.status(400).json({
        ok: false,
        message: "Unsupported mobile money network",
      });
    }

    let booking = null;

    if (bookingId) {
      booking = await Booking.findById(bookingId);

      if (!booking) {
        return res.status(404).json({
          ok: false,
          message: "Booking not found",
        });
      }

      if (req.user?.role === "guest" && String(booking.guestId) !== String(req.user._id)) {
        return res.status(403).json({
          ok: false,
          message: "You can only pay for your own booking",
        });
      }
    }

    const payment = await initiatePayment({ phone, amount, provider });

    if (booking && payment.success) {
      booking.paymentStatus = "PAID";
      booking.paymentChoice = "PAY_NOW";
      booking.paymentMethod = "MOMO";
      booking.paymentProvider = provider;
      booking.paymentPhone = phone;
      booking.paymentReference = payment.transactionId;
      booking.paymentNote = `${provider} payment initiated and recorded.`;
      await booking.save();
    }

    return res.json({
      ok: true,
      message: "Payment initiated",
      payment,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: err.message,
    });
  }
};
