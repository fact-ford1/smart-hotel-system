import dotenv from "dotenv";
import mongoose from "mongoose";
import Room from "../models/Room.js";

dotenv.config();

async function seedRooms() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "smart_hotel",
    });

    const existing = await Room.find();

    if (existing.length > 0) {
      console.log("Rooms already exist. No seeding needed.");
      process.exit(0);
    }

    const rooms = [
      {
        roomNumber: "A101",
        type: "single",
        price: 120,
        status: "AVAILABLE",
      },
      {
        roomNumber: "A102",
        type: "single",
        price: 120,
        status: "AVAILABLE",
      },
      {
        roomNumber: "B201",
        type: "double",
        price: 200,
        status: "AVAILABLE",
      },
      {
        roomNumber: "B202",
        type: "double",
        price: 220,
        status: "MAINTENANCE",
        maintenanceNote: "Air conditioner repair",
      },
      {
        roomNumber: "C301",
        type: "suite",
        price: 450,
        status: "AVAILABLE",
      },
    ];

    await Room.insertMany(rooms);

    console.log("✅ 5 Rooms seeded successfully");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error seeding rooms:", err.message);
    process.exit(1);
  }
}

seedRooms();