import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    bookingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booking",
      required: true,
    },
    guestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    provider: {
      type: String,
      default: "PAYSTACK",
    },
    channel: {
      type: String,
      enum: ["checkout", "mobile_money", "ussd"],
      default: "checkout",
    },
    reference: {
      type: String,
      required: true,
      unique: true,
    },
    accessCode: String,
    authorizationUrl: String,
    amount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      default: "GHS",
    },
    status: {
      type: String,
      enum: ["PENDING", "SUCCESS", "FAILED", "ABANDONED"],
      default: "PENDING",
    },
    payerPhone: String,
    payerEmail: String,
    ownerName: String,
    ownerPhone: String,
    ownerEmail: String,
    paystackStatus: String,
    paystackChannel: String,
    paystackResponse: mongoose.Schema.Types.Mixed,
    paidAt: Date,
    notifications: {
      guestEmail: { type: Boolean, default: false },
      guestSms: { type: Boolean, default: false },
      ownerEmail: { type: Boolean, default: false },
      ownerSms: { type: Boolean, default: false },
      lastError: String,
      sentAt: Date,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Payment", paymentSchema);
