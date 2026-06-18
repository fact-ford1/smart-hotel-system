import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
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