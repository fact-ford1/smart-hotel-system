import express from "express";
import Room from "../models/Room.js";
import { authMiddleware, requireRole } from "../middleware/auth.middleware.js";
// import {io} from "../server.js"
import { getIO } from "../sockets/index.js";
import { uploadRoomImages } from "../middleware/uploadRoomImages.js";


const io = getIO();
if (io) {
  io.emit("room-updated", {
    roomId: room._id,
    status: room.status,
  });
}
const router = express.Router();

// ------------------------------------------

// console.log("🔥 ROOMS ROUTES FILE LOADING...");
// console.log("ROOM ROUTES LOADED");


// router.get("/test", (req, res) => {
//   res.json({
//     ok: true,
//     message: "Rooms route working",
//   });
// });

// --------------------------------------------


/**
 * GET ALL ROOMS (ADMIN + RECEPTION)
 */
router.get("/", authMiddleware, async (req, res) => {
  const rooms = await Room.find();
  res.json({ ok: true, rooms });
});

/**
 * CREATE ROOM (ADMIN ONLY)
 */
router.post(
  "/",
  authMiddleware,
  requireRole("admin"),
  async (req, res) => {
    try {
      const room = await Room.create(req.body);
      res.json({ ok: true, room });
    } catch (err) {
      res.status(500).json({ ok: false, message: err.message });
    }
  }
);

/**
 * UPDATE ROOM (ADMIN ONLY)
 */
router.put(
  "/:id",
  authMiddleware,
  requireRole(["admin"]),
  async (req, res) => {
    try {
      const room = await Room.findById(req.params.id);

      if (!room) {
        return res.status(404).json({
          ok: false,
          message: "Room not found",
        });
      }

      const {
        roomNumber,
        type,
        price,
        facilities,
        status,
      } = req.body;

      // FULL EDIT SUPPORT (NOT JUST PRICE)
      if (roomNumber !== undefined) room.roomNumber = roomNumber;
      if (type !== undefined) room.type = type;
      if (price !== undefined) room.price = price;
      if (facilities !== undefined) room.facilities = facilities;
      if (status !== undefined) room.status = status;

      await room.save();

      return res.json({
        ok: true,
        room,
      });
    } catch (err) {
      return res.status(500).json({
        ok: false,
        message: err.message,
      });
    }
  }
);
/*Image Upload*/

router.post(
  "/:id/images",
  authMiddleware,
  requireRole(["admin"]),
  uploadRoomImages.array("images", 5),
  async (req, res) => {
    try {
      const room = await Room.findById(req.params.id);

      if (!room) {
        return res.status(404).json({
          ok: false,
          message: "Room not found",
        });
      }

      const urls = req.files.map(
        file =>
          `/uploads/rooms/${file.filename}`
      );

      room.images = urls;

      await room.save();

      res.json({
        ok: true,
        images: room.images,
      });
    } catch (err) {
      res.status(500).json({
        ok: false,
        message: err.message,
      });
    }
  }
);

/* Return to service */
router.put(
  "/:id/return-service",
  authMiddleware,
  requireRole(["admin"]),
  async (req, res) => {
    try {
      const room = await Room.findById(req.params.id);

      if (!room) {
        return res.status(404).json({
          ok: false,
          message: "Room not found",
        });
      }

      room.status = "AVAILABLE";
      room.maintenanceReason = "";
      room.maintenanceResolvedAt = new Date();

      await room.save();


          io.emit("occupancy-updated", {
      type: "AVAILABLE",
      roomId: room._id,
    });

      return res.json({
        ok: true,
        room,
      });
    } catch (err) {
      return res.status(500).json({
        ok: false,
        message: err.message,
      });
    }
  }
);

router.put("/:id/maintenance", authMiddleware, requireRole(["admin", "receptionist"]), async (req, res) => {
  try {
    const { reason } = req.body;

    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        ok: false,
        message: "Room not found",
      });
    }

    room.status = "MAINTENANCE";
    room.maintenance = {
      reason,
      startedAt: new Date(),
    };

    await room.save();

    getIO().emit("occupancy-updated", {
      type: "MAINTENANCE",
      roomId: room._id,
    });

    res.json({ ok: true, room });
  } catch (err) {
    res.status(500).json({ ok: false, message: err.message });
  }
});



router.put("/:id/restore", authMiddleware, requireRole(["admin", "receptionist"]), async (req, res) => {
  const room = await Room.findById(req.params.id);

  room.status = "AVAILABLE";
  room.maintenance = {
    reason: "",
    resolvedAt: new Date(),
  };

  await room.save();

  res.json({ ok: true, room });
});

/**
 * DELETE ROOM (ADMIN ONLY)
 */
router.delete(
  "/:id",
  authMiddleware,
  requireRole(["admin"]),
  async (req, res) => {
    try {
      const room = await Room.findById(req.params.id);

      if (!room) {
        return res.status(404).json({
          ok: false,
          message: "Room not found",
        });
      }

      // IMPORTANT: prevent deleting occupied rooms
      if (room.status === "OCCUPIED") {
        return res.status(400).json({
          ok: false,
          message: "Cannot delete occupied room",
        });
      }

      await Room.findByIdAndDelete(req.params.id);

      return res.json({
        ok: true,
        message: "Room deleted successfully",
      });
    } catch (err) {
      return res.status(500).json({
        ok: false,
        message: err.message,
      });
    }
  }
);

export default router;