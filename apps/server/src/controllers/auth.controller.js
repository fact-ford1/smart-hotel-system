import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { generateOTP, verifyOTP } from "../services/otp.service.js";
import { sendSMS } from "../services/sms.service.js";

/**
 * STEP 1: REQUEST OTP
 */
export const requestOTP = async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone) {
      return res.status(400).json({
        ok: false,
        message: "Phone number required",
      });
    }

    const otp = await generateOTP(phone);

    await sendSMS(phone, `Your Smart Hotel OTP is: ${otp}`);

    return res.json({
      ok: true,
      message: "OTP sent successfully",
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: err.message,
    });
  }
};

/**
 * STEP 2: VERIFY OTP + CREATE USER + LOGIN
 */
export const verifyOTPController = async (req, res) => {
  try {
    const {
      phone,
      otp,
      firstName,
      lastName,
      surname,
      email,
    } = req.body;

    const isValid = await verifyOTP(phone, otp);

    if (!isValid) {
      return res.status(400).json({
        ok: false,
        message: "Invalid OTP",
      });
    }

    // FIND USER
    let user = await User.findOne({ phone });

    // AUTO CREATE USER (GUEST SYSTEM)
    if (!user) {
      user = await User.create({
        phone,
        fullName: `${firstName || ""} ${lastName || ""} ${surname || ""}`.trim(),
        email,
        role: "guest",
        password: phone, // TEMP DEFAULT (mustChangePassword = true)
        mustChangePassword: true,
      });
    }

    // GENERATE JWT
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
        phone: user.phone,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.json({
      ok: true,
      token,
      user,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: err.message,
    });
  }
};