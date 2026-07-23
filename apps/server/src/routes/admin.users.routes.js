import express from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Booking from "../models/Booking.js";
import Room from "../models/Room.js";
import AccessLog from "../models/AccessLog.js";
import { authMiddleware, requireRole } from "../middleware/auth.middleware.js";

const router = express.Router();

const isSystemAdmin = (user) => user?.role === "system_admin";
const isStaffManager = (user) => user?.role === "system_admin" || user?.role === "admin";

async function createStaffUser(req, res, forcedRole = null) {
  try {
    const { fullName, email, password, phone, role } = req.body;
    const staffRole = forcedRole || role || "receptionist";

    if (!isStaffManager(req.user)) {
      return res.status(403).json({
        ok: false,
        message: "Only staff managers can create accounts",
      });
    }

    if (!["admin", "receptionist"].includes(staffRole)) {
      return res.status(400).json({
        ok: false,
        message: "Staff role must be admin or receptionist",
      });
    }

    if (!isSystemAdmin(req.user) && staffRole === "admin") {
      return res.status(403).json({
        ok: false,
        message: "Only the primary system admin can create admin accounts",
      });
    }

    if (!fullName || !email || !password) {
      return res.status(400).json({
        ok: false,
        message: "Missing required fields",
      });
    }

    const exists = await User.findOne({ email });

    if (exists) {
      return res.status(400).json({
        ok: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullName,
      email,
      phone,
      password: hashedPassword,
      role: staffRole,
      createdBy: req.user?._id,
      mustChangePassword: false,
    });

    return res.json({
      ok: true,
      message: `${staffRole === "admin" ? "Admin" : "Receptionist"} created successfully`,
      user,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: err.message,
    });
  }
}

/**
 * CREATE RECEPTIONIST (ADMIN ONLY)
 */
router.post(
  "/create-receptionist",
  authMiddleware,
  requireRole(["system_admin", "admin"]),
  (req, res) => createStaffUser(req, res, "receptionist")
);

router.post(
  "/create-staff",
  authMiddleware,
  requireRole(["system_admin", "admin"]),
  (req, res) => createStaffUser(req, res)
);

/**
 * GET ALL STAFF
 */
router.get(
  "/staff",
  authMiddleware,
  requireRole(["system_admin", "admin"]),
  async (req, res) => {
    const staff = await User.find({
      role: { $in: ["system_admin", "admin", "receptionist"] },
    }).sort({ createdAt: -1 });

    return res.json({ ok: true, staff });
  }
);

router.delete(
  "/staff/:id",
  authMiddleware,
  requireRole(["system_admin", "admin"]),
  async (req, res) => {
    try {
      const target = await User.findById(req.params.id);
      if (!target) {
        return res.status(404).json({ ok: false, message: "Staff member not found" });
      }

      if (["system_admin", "admin"].includes(target.role)) {
        return res.status(400).json({ ok: false, message: "Admin accounts cannot be deleted from this panel" });
      }

      await User.findByIdAndDelete(req.params.id);
      return res.json({ ok: true, message: "Receptionist removed" });
    } catch (err) {
      return res.status(500).json({ ok: false, message: err.message });
    }
  }
);

router.put(
  "/staff/:id/promote",
  authMiddleware,
  requireRole(["system_admin"]),
  async (req, res) => {
    try {
      const target = await User.findById(req.params.id);

      if (!target) {
        return res.status(404).json({ ok: false, message: "Staff member not found" });
      }

      if (["system_admin", "admin"].includes(target.role)) {
        return res.status(400).json({ ok: false, message: "This staff member cannot be promoted again" });
      }

      target.role = "admin";
      target.mustChangePassword = false;
      await target.save();

      return res.json({
        ok: true,
        message: "Receptionist promoted to restricted admin",
        user: target,
      });
    } catch (err) {
      return res.status(500).json({ ok: false, message: err.message });
    }
  }
);

router.put(
  "/staff/:id/demote",
  authMiddleware,
  requireRole(["system_admin"]),
  async (req, res) => {
    try {
      const target = await User.findById(req.params.id);

      if (!target) {
        return res.status(404).json({ ok: false, message: "Staff member not found" });
      }

      if (target.role !== "admin") {
        return res.status(400).json({ ok: false, message: "Only restricted admins can be demoted" });
      }

      if (req.user?._id?.toString() === target._id.toString()) {
        return res.status(400).json({ ok: false, message: "You cannot demote your own account" });
      }

      target.role = "receptionist";
      target.mustChangePassword = false;
      await target.save();

      return res.json({
        ok: true,
        message: "Restricted admin demoted to receptionist",
        user: target,
      });
    } catch (err) {
      return res.status(500).json({ ok: false, message: err.message });
    }
  }
);

router.get(
  "/bookings",
  authMiddleware,
  requireRole(["system_admin"]),
  async (req, res) => {
    try {
      const bookings = await Booking.find()
        .populate("guestId")
        .populate("roomId")
        .sort({ createdAt: -1 })
        .lean();

      const bookingsWithLabels = bookings.map((booking) => ({
        ...booking,
        roomNumber: booking.roomId?.roomNumber || booking.roomNumber || "",
        guestName: booking.guestId?.fullName || booking.guestName || "",
      }));

      return res.json({
        ok: true,
        bookings: bookingsWithLabels,
      });
    } catch (err) {
      return res.status(500).json({
        ok: false,
        message: err.message,
      });
    }
  }
);

router.get(
  "/occupancy",
  authMiddleware,
  requireRole(["system_admin", "receptionist"]),
  async (req, res) => {
    try {
      const rooms = await Room.find().sort({
        roomNumber: 1,
      });

      const bookings = await Booking.find({
        status: "CHECKED_IN",
      })
        .populate("guestId")
        .populate("roomId");

      return res.json({
        ok: true,
        rooms,
        bookings,
      });
    } catch (err) {
      return res.status(500).json({
        ok: false,
        message: err.message,
      });
    }
  }
);

router.get(
  "/reception/activity",
  authMiddleware,
  requireRole(["system_admin", "receptionist"]),
  async (req, res) => {
    try {
      const filter = req.user.role === "system_admin" ? {} : { performedBy: req.user._id };

      const logs = await AccessLog.find(filter)
        .sort({ createdAt: -1 })
        .limit(10)
        .lean();

      const [actions, checkIns, checkOuts] = await Promise.all([
        AccessLog.countDocuments(filter),
        AccessLog.countDocuments({ ...filter, uid: "MANUAL_CHECKIN" }),
        AccessLog.countDocuments({ ...filter, uid: "MANUAL_CHECKOUT" }),
      ]);

      return res.json({
        ok: true,
        stats: {
          actions,
          checkIns,
          checkOuts,
        },
        logs,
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
