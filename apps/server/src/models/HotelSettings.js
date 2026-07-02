import mongoose from "mongoose";

const hotelSettingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "default",
      unique: true,
    },
    ownerName: {
      type: String,
      default: "",
    },
    ownerPhone: {
      type: String,
      default: "",
    },
    ownerEmail: {
      type: String,
      default: "",
      lowercase: true,
    },
    paystackSubaccountCode: {
      type: String,
      default: "",
    },
    currency: {
      type: String,
      default: "GHS",
    },
  },
  { timestamps: true }
);

export default mongoose.model("HotelSettings", hotelSettingsSchema);
