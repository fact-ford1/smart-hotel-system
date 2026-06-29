import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

dotenv.config();

async function createReceptionist() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "smart_hotel",
    });

    const receptionists = [
      {
        fullName: "John Receptionist",
        email: "receptionist1@hotel.com",
        password: "receptionist123",
        phone: "+233123456780",
      },
      {
        fullName: "Mary Receptionist",
        email: "receptionist2@hotel.com",
        password: "receptionist123",
        phone: "+233123456781",
      },
    ];

    for (const rec of receptionists) {
      const existing = await User.findOne({ email: rec.email });
      if (existing) {
        console.log(`✅ ${rec.fullName} already exists`);
        continue;
      }

      const hashedPassword = await bcrypt.hash(rec.password, 10);
      await User.create({
        fullName: rec.fullName,
        email: rec.email,
        phone: rec.phone,
        password: hashedPassword,
        role: "receptionist",
      });
      console.log(`✅ Created: ${rec.email} / password: ${rec.password}`);
    }

    console.log("✅ Receptionist setup complete");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error:", err.message);
    process.exit(1);
  }
}

createReceptionist();
