import express from "express";
import { payForBooking } from "../controllers/payment.controller.js";

const router = express.Router();

router.post("/initiate", payForBooking);

export default router;