import Booking from "../models/Booking.js";
import Payment from "../models/Payment.js";
import {
  getHotelPaymentSettings,
  initializeBookingPayment,
  saveHotelPaymentSettings,
  verifyPaystackReference,
  verifyPaystackWebhookSignature,
} from "../services/payment.service.js";
import { notifyPaymentSuccess } from "../services/notification.service.js";

const allowedChannels = ["checkout", "mobile_money", "ussd"];

export const payForBooking = async (req, res) => {
  try {
    const { bookingId, phone, channel = "checkout" } = req.body;

    if (!bookingId) {
      return res.status(400).json({
        ok: false,
        message: "bookingId is required",
      });
    }

    if (!allowedChannels.includes(channel)) {
      return res.status(400).json({
        ok: false,
        message: "Unsupported Paystack payment channel",
      });
    }

    const booking = await Booking.findById(bookingId).populate("guestId").populate("roomId");

    if (!booking) {
      return res.status(404).json({
        ok: false,
        message: "Booking not found",
      });
    }

    if (req.user?.role === "guest" && String(booking.guestId?._id || booking.guestId) !== String(req.user._id)) {
      return res.status(403).json({
        ok: false,
        message: "You can only pay for your own booking",
      });
    }

    if (booking.paymentStatus === "PAID") {
      return res.json({
        ok: true,
        message: "Booking is already paid",
        booking,
      });
    }

    const guest = booking.guestId || req.user;
    const paymentInit = await initializeBookingPayment({
      booking,
      guest,
      channel,
      payerPhone: phone || guest?.phone || booking.paymentPhone,
    });

    booking.paymentChoice = "PAY_NOW";
    booking.paymentStatus = "UNPAID";
    booking.paymentMethod = channel === "ussd" ? "USSD" : "PAYSTACK";
    booking.paymentProvider = "PAYSTACK";
    booking.paymentChannel = channel;
    booking.paymentPhone = phone || guest?.phone || booking.paymentPhone;
    booking.paymentReference = paymentInit.reference;
    booking.paymentAuthorizationUrl = paymentInit.authorizationUrl;
    booking.paymentNote = "Paystack payment started. Awaiting successful verification.";
    await booking.save();

    return res.json({
      ok: true,
      message: "Paystack payment initialized",
      booking,
      payment: {
        reference: paymentInit.reference,
        authorizationUrl: paymentInit.authorizationUrl,
        accessCode: paymentInit.accessCode,
        channel: paymentInit.channel,
        currency: paymentInit.currency,
      },
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: err.message,
    });
  }
};

export const verifyPayment = async (req, res) => {
  try {
    const paymentRecord = await Payment.findOne({ reference: req.params.reference }).populate("bookingId");

    if (!paymentRecord) {
      return res.status(404).json({
        ok: false,
        message: "Payment record not found",
      });
    }

    if (
      req.user?.role === "guest" &&
      String(paymentRecord.bookingId?.guestId || paymentRecord.guestId) !== String(req.user._id)
    ) {
      return res.status(403).json({
        ok: false,
        message: "You can only verify your own booking payment",
      });
    }

    const result = await finalizePaymentByReference(req.params.reference);

    return res.json({
      ok: true,
      message: result.payment.status === "SUCCESS" ? "Payment verified" : "Payment not successful yet",
      booking: result.booking,
      payment: result.payment,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: err.message,
    });
  }
};

export const paystackWebhook = async (req, res) => {
  try {
    const rawBody = Buffer.isBuffer(req.body) ? req.body : Buffer.from(JSON.stringify(req.body || {}));
    const signature = req.headers["x-paystack-signature"];

    if (process.env.PAYSTACK_SECRET_KEY && !verifyPaystackWebhookSignature(rawBody, signature)) {
      return res.status(401).json({
        ok: false,
        message: "Invalid Paystack signature",
      });
    }

    const event = Buffer.isBuffer(req.body) ? JSON.parse(req.body.toString("utf8")) : req.body;

    if (event?.event === "charge.success" && event.data?.reference) {
      await finalizePaymentByReference(event.data.reference, event.data);
    }

    return res.json({ ok: true });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: err.message,
    });
  }
};

export const getPaymentSettings = async (_req, res) => {
  try {
    const settings = await getHotelPaymentSettings();
    return res.json({ ok: true, settings });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message });
  }
};

export const listPayments = async (_req, res) => {
  try {
    const payments = await Payment.find()
      .populate({
        path: "bookingId",
        populate: [
          { path: "guestId", select: "fullName email phone" },
          { path: "roomId", select: "roomNumber type" },
        ],
      })
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    return res.json({ ok: true, payments });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message });
  }
};

export const updatePaymentSettings = async (req, res) => {
  try {
    const { ownerName, ownerPhone, ownerEmail, paystackSubaccountCode, currency } = req.body;

    if (!ownerPhone) {
      return res.status(400).json({
        ok: false,
        message: "Owner phone number is required",
      });
    }

    const settings = await saveHotelPaymentSettings({
      ownerName,
      ownerPhone,
      ownerEmail,
      paystackSubaccountCode,
      currency,
    });

    return res.json({
      ok: true,
      message: "Payment settings saved",
      settings,
    });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message });
  }
};

export async function finalizePaymentByReference(reference, paystackData = null) {
  if (!reference) {
    throw new Error("Payment reference is required.");
  }

  const verification = paystackData || await verifyPaystackReference(reference);
  const payment = await Payment.findOne({ reference });

  if (!payment) {
    throw new Error("Payment record not found.");
  }

  payment.paystackStatus = verification.status;
  payment.paystackChannel = verification.channel;
  payment.paystackResponse = verification;

  const booking = await Booking.findById(payment.bookingId).populate("guestId").populate("roomId");

  if (!booking) {
    throw new Error("Booking for payment not found.");
  }

  if (verification.status !== "success") {
    payment.status = "FAILED";
    booking.paymentStatus = "UNPAID";
    booking.paymentNote = `Paystack payment status: ${verification.status || "not successful"}.`;
    await booking.save();
    await payment.save();
    return { booking, payment, verification };
  }

  payment.status = "SUCCESS";
  payment.paidAt = verification.paid_at ? new Date(verification.paid_at) : new Date();

  booking.paymentStatus = "PAID";
  booking.status = booking.status === "PENDING" ? "CONFIRMED" : booking.status;
  booking.paymentChoice = "PAY_NOW";
  booking.paymentMethod = payment.channel === "ussd" ? "USSD" : "PAYSTACK";
  booking.paymentProvider = "PAYSTACK";
  booking.paymentChannel = payment.channel;
  booking.paymentReference = reference;
  booking.paymentAuthorizationUrl = payment.authorizationUrl;
  booking.paymentPhone = payment.payerPhone;
  booking.paymentNote = "Payment verified successfully through Paystack.";
  await booking.save();

  if (!payment.notifications?.sentAt) {
    const notifications = await notifyPaymentSuccess({ booking, payment });
    payment.notifications = {
      ...notifications,
      sentAt: new Date(),
    };
  }

  await payment.save();

  return { booking, payment, verification };
}
