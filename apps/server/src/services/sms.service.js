export const sendSMS = async (phone, message) => {
  if (!phone) {
    return { ok: false, message: "No phone number provided" };
  }

  if (process.env.SMS_WEBHOOK_URL) {
    const res = await fetch(process.env.SMS_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, message }),
    });

    if (!res.ok) {
      return { ok: false, message: "SMS provider rejected the request" };
    }

    return { ok: true, provider: "webhook" };
  }

  console.log(`Sending SMS to ${phone}: ${message}`);

  return { ok: true, provider: "console" };
};
