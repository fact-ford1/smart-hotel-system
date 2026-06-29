import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    roomNumber: String,
    type: String,
    price: Number,

    status: {
      type: String,
      enum: ["AVAILABLE", "OCCUPIED", "MAINTENANCE", "OUT_OF_SERVICE"],
      default: "AVAILABLE",
    },

    facilities: [String],

    images: {
      type: [String],
      default: [],
    },

    coverImage: {
      type: String,
      default: "",
    },

    maintenance: {
      reason: String,
      startedAt: Date,
      resolvedAt: Date,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Room", roomSchema);
