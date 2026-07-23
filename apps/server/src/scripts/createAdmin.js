import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

dotenv.config();

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "smart_hotel",
    });

    const existing = await User.findOne({ email: "admin@hotel.com" });

    if (existing) {
      console.log("✅ Admin already exists. No action taken.");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash("admin123", 10);

    await User.create({
      fullName: "System Admin",
      email: "admin@hotel.com",
      password: hashedPassword,
      role: "system_admin",
    });

    console.log("✅ Admin created successfully");

    process.exit(0);
  } catch (err) {
    console.error("❌ Error:", err.message);
    process.exit(1);
  }
}

createAdmin();