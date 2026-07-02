import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import http from "http";
import path from "path";
import { fileURLToPath } from "url";


import connectDB from "./config/db.js";

// routes
import verifyRoutes from "./routes/verify.routes.js";
import bookingsRoutes from "./routes/bookings.routes.js";
import devRoutes from "./routes/dev.routes.js";
import roomsRoutes from "./routes/rooms.routes.js";
import tagsRoutes from "./routes/tags.routes.js";
import logsRoutes from "./routes/logs.routes.js";
import checkinRoutes from "./routes/checkin.routes.js";
import checkoutRoutes from "./routes/checkout.routes.js";
import authRoutes from "./routes/auth.routes.js";
import adminUsersRoutes from "./routes/admin.users.routes.js";
import paymentRoutes from "./routes/payment.routes.js";
import ussdRoutes from "./routes/ussd.routes.js";

// socket
import { initSocket } from "./sockets/index.js";

dotenv.config();

const app = express();

// ======================
// MIDDLEWARE
// ======================
app.use(cors());
app.use("/payments/webhook", express.raw({ type: "application/json" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ======================
// DB
// ======================
connectDB();

// ======================
// ROUTES
// ======================
app.get("/", (req, res) => {
  res.send("Smart Hotel RFID API Running 🚀");
});

app.use("/verify", verifyRoutes);
app.use("/bookings", bookingsRoutes);
app.use("/dev", devRoutes);
app.use("/admin/rooms", roomsRoutes);
app.use("/admin/tags", tagsRoutes);
app.use("/admin/logs", logsRoutes);
app.use("/checkin", checkinRoutes);
app.use("/checkout", checkoutRoutes);
app.use("/auth", authRoutes);
app.use("/admin", adminUsersRoutes);
app.use("/payments", paymentRoutes);
app.use("/ussd", ussdRoutes);


//========================
//Upload
app.use("/uploads", express.static(path.join(path.dirname(fileURLToPath(import.meta.url)), "uploads")));

// ======================
// SERVER
// ======================
const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

// initialize socket (THIS RETURNS io)
const io = initSocket(server);

// optional: server-level socket logs
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.emit("welcome", "Connected to Hotel System");

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
export {io}
