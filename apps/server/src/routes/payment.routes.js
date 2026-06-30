import express from "express";
import { payForBooking } from "../controllers/payment.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/initiate", authMiddleware, payForBooking);

export default router;
