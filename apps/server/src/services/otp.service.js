const otpStore = new Map();

/**
 * GENERATE OTP
 */
export const generateOTP = async (phone) => {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  otpStore.set(phone, {
    otp,
    expires: Date.now() + 5 * 60 * 1000, // 5 mins
  });

  return otp;
};

/**
 * VERIFY OTP
 */
export const verifyOTP = async (phone, inputOtp) => {
  const record = otpStore.get(phone);

  if (!record) return false;

  if (Date.now() > record.expires) {
    otpStore.delete(phone);
    return false;
  }

  const isValid = record.otp === inputOtp;

  if (isValid) {
    otpStore.delete(phone);
  }

  return isValid;
};