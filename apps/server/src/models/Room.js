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

  images: [String], // 🔥 NEW

  maintenance: {
    reason: String,
    startedAt: Date,
    resolvedAt: Date,
  },

  isDeleted: {
    type: Boolean,
    default: false,
  },
  
  images: {
  type: [String],
  default: [],
},
}
);

export default mongoose.model("Room", roomSchema);
