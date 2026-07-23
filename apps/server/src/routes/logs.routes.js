import express from "express";
import AccessLog from "../models/AccessLog.js";
import { authMiddleware, requireRole } from "../middleware/auth.middleware.js";
import { recordAccessLog } from "../services/accessLog.service.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const log = await recordAccessLog(req.body);

    return res.json({
      ok: true,
      log,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: err.message,
    });
  }
});

router.get("/", authMiddleware, requireRole(["system_admin", "receptionist"]), async (req, res) => {
  try {
    const logs = await AccessLog.find()
      .populate({
        path: "bookingId",
        populate: [
          { path: "roomId", select: "roomNumber type" },
          { path: "guestId", select: "fullName email phone" },
        ],
      })
      .sort({ createdAt: -1 })
      .limit(100);

    return res.json({
      ok: true,
      logs,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: err.message,
    });
  }
});

export default router;
