import mongoose from "mongoose";

const AccessLogSchema = new mongoose.Schema(
  {
    uid: {
      type: String,
      required: true,
    },

    bookingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booking",
      default: null,
    },

    guestName: {
      type: String,
      default: "Unknown",
    },

    roomNumber: {
      type: String,
      default: "Unknown",
    },

    status: {
      type: String,
      enum: ["GRANTED", "DENIED"],
      required: true,
    },

    message: {
      type: String,
      default: "",
    },

    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    performedByName: {
      type: String,
      default: "",
    },

    performedByRole: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

export default mongoose.model("AccessLog", AccessLogSchema);
