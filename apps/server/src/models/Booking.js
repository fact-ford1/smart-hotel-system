import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    bookingId: String, 

    guestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    roomId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
      required: true,
    },

    checkInAt: Date,
    checkOutAt: Date,

    status: {
      type: String,
      enum: ["PENDING", "CONFIRMED", "CHECKED_IN", "CHECKED_OUT", "CANCELLED"],
      default: "PENDING",
    },

    paymentStatus: {
      type: String,
      enum: ["UNPAID", "PAID", "PARTIAL"],
      default: "UNPAID",
    },

    paymentChoice: {
      type: String,
      enum: ["PAY_NOW", "PAY_LATER"],
      default: "PAY_LATER",
    },

    paymentMethod: {
      type: String,
      enum: ["PAY_LATER", "PAYSTACK", "MOMO", "USSD", "CASH"],
      default: "PAY_LATER",
    },

    paymentProvider: {
      type: String,
      enum: ["PAY_LATER", "PAYSTACK", "MTN_MOMO", "TELECEL_CASH", "AIRTELTIGO_MONEY", "CASH"],
      default: "PAY_LATER",
    },

    paymentChannel: String,
    paymentPhone: String,
    paymentReference: String,
    paymentAuthorizationUrl: String,
    paymentNote: String,

    amount: Number,

    accessPin: String,
    rfidUid: String,

    actualCheckOut: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Booking", bookingSchema);
