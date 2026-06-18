import express from "express";
import AccessLog from "../models/AccessLog.js";
// import { io } from "../server.js";
import { getIO } from "../sockets/index.js";

const router = express.Router();
const io = getIO();
/**
 * CREATE LOG (example endpoint)
 */
router.post("/", async (req, res) => {
  try {
    const log = await AccessLog.create(req.body);

    // ✅ REAL-TIME EMIT (CORRECT PLACE)
    io.emit("access-log", log);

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

/**
 * GET LOGS
 */
router.get("/", async (req, res) => {
  try {
    const logs = await AccessLog.find()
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