import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { generateOTP, verifyOTP } from "../services/otp.service.js";
import { sendSMS } from "../services/sms.service.js";
import brcypt from "bcryptjs";


const normalizePhone = (phone = "") => {
  const value = String(phone ?? "").trim().replace(/\s+/g, "");
  if (!value) return "";
  return value.startsWith("+") ? value : `+${value}`;
};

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

    const normalizedPhone = normalizePhone(phone);
    const otp = await generateOTP(normalizedPhone);

    await sendSMS(normalizedPhone, `Your Smart Hotel OTP is: ${otp}`);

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
// export const verifyOTPController = async (req, res) => {
//   try {
//     const {
//       phone,
//       otp,
//       firstName,
//       // lastName,
//       surname,
//       email,
//     } = req.body;

//     const normalizedPhone = normalizePhone(phone);
//     const isValid = await verifyOTP(normalizedPhone, otp);

//     if (!isValid) {
//       return res.status(400).json({
//         ok: false,
//         message: "Invalid OTP",
//       });
//     }

//     // FIND USER
//     let user = await User.findOne({ phone: normalizedPhone });

//     // AUTO CREATE USER (GUEST SYSTEM)
//     if (!user) {
//       user = await User.create({
//         phone: normalizedPhone,
//         fullName: `${firstName || ""} ${surname || ""}`.trim(),
//         email,
//         role: "guest",
//         password: normalizedPhone, // TEMP DEFAULT (mustChangePassword = true)
//         mustChangePassword: true,
//       });
//     }

//     // GENERATE JWT
//     const token = jwt.sign(
//       {
//         id: user._id,
//         role: user.role,
//         phone: user.phone,
//       },
//       process.env.JWT_SECRET
//     );

//     return res.json({
//       ok: true,
//       token,
//       user: user.toObject ? user.toObject() : user,
//     });
//   } catch (err) {
//     console.error("verifyOTPController error:", err);
//     return res.status(500).json({
//       ok: false,
//       message: err.message || "Server error verifying OTP",
//     });
//   }
// };

export const verifyOTPController = async (req, res) => {
  try {
    const { phone, otp, firstName, surname, email } = req.body;
    const normalizedPhone = normalizePhone(phone);

    const isValid = await verifyOTP(normalizedPhone, otp);

    if (!isValid) {
      return res.status(400).json({
        ok: false,
        message: "Invalid OTP",
      });
    }

    let user = await User.findOne({ phone: normalizedPhone });

    if (!user) {
      const tempPasswordHash = await bcrypt.hash(normalizedPhone, 10);

      user = await User.create({
        phone: normalizedPhone,
        firstName: firstName || "",
        surname: surname || "",
        fullName: `${firstName || ""} ${surname || ""}`.trim(),
        email,
        role: "guest",
        password: tempPasswordHash,
        mustChangePassword: true,
      });
    } else {
      user.phone = normalizedPhone;
      user.firstName = firstName || user.firstName || "";
      user.surname = surname || user.surname || "";
      user.fullName = `${user.firstName || ""} ${user.surname || ""}`.trim();
      if (email) user.email = email;
      if (!user.password) {
        user.password = await bcrypt.hash(normalizedPhone, 10);
      }
      await user.save();
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
        phone: user.phone,
      },
      process.env.JWT_SECRET
    );

    return res.json({
      ok: true,
      token,
      user: user.toObject ? user.toObject() : user,
    });
  } catch (err) {
    console.error("verifyOTPController error:", err);
    return res.status(500).json({
      ok: false,
      message: err.message || "Server error verifying OTP",
    });
  }
};