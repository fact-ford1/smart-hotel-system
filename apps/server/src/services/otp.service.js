const otpStore = new Map();

const normalizePhone = (phone = "") => {
  const value = String(phone ?? "").trim().replace(/\s+/g, "");
  if (!value) return "";
  return value.startsWith("+") ? value : `+${value}`;
};

/**
 * GENERATE OTP
 */
export const generateOTP = async (phone) => {
  const normalizedPhone = normalizePhone(phone);
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  otpStore.set(normalizedPhone, {
    otp,
    expires: Date.now() + 5 * 60 * 1000, // 5 mins
  });

  return otp;
};

/**
 * VERIFY OTP
 */
export const verifyOTP = async (phone, inputOtp) => {
  const normalizedPhone = normalizePhone(phone);
  const record = otpStore.get(normalizedPhone);

  if (!record) return false;

  if (Date.now() > record.expires) {
    otpStore.delete(normalizedPhone);
    return false;
  }

  const isValid = record.otp === inputOtp;

  if (isValid) {
    otpStore.delete(normalizedPhone);
  }

  return isValid;
};