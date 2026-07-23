import express from "express";
import {
  getPaymentSettings,
  listPayments,
  payForBooking,
  paystackWebhook,
  updatePaymentSettings,
  verifyPayment,
} from "../controllers/payment.controller.js";
import { authMiddleware, requireRole } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/initiate", authMiddleware, payForBooking);
router.post("/webhook", paystackWebhook);
router.get("/verify/:reference", authMiddleware, verifyPayment);
router.get("/", authMiddleware, requireRole(["system_admin", "receptionist"]), listPayments);
router.get("/settings", authMiddleware, requireRole(["system_admin"]), getPaymentSettings);
router.put("/settings", authMiddleware, requireRole(["system_admin"]), updatePaymentSettings);

export default router;
