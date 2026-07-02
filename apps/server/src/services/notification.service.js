import { sendEmail } from "./email.service.js";
import { sendSMS } from "./sms.service.js";

export async function notifyPaymentSuccess({ booking, payment }) {
  const guest = booking.guestId || {};
  const room = booking.roomId || {};
  const amount = `${payment.currency || "GHS"} ${Number(payment.amount || booking.amount || 0).toFixed(2)}`;
  const bookingLabel = booking.bookingId || String(booking._id);
  const roomLabel = room.roomNumber ? `Room ${room.roomNumber}` : "your room";

  const guestMessage = `Payment received for booking ${bookingLabel}. Amount: ${amount}. ${roomLabel} is confirmed.`;
  const ownerMessage = `Payment received for booking ${bookingLabel}. Guest: ${guest.fullName || "Guest"}. Amount: ${amount}.`;

  const results = {
    guestEmail: false,
    guestSms: false,
    ownerEmail: false,
    ownerSms: false,
    lastError: "",
  };

  const attempts = [
    ["guestEmail", () => sendEmail(guest.email || payment.payerEmail, "Booking payment confirmed", guestMessage)],
    ["guestSms", () => sendSMS(guest.phone || payment.payerPhone, guestMessage)],
    ["ownerEmail", () => sendEmail(payment.ownerEmail, "Guest payment received", ownerMessage)],
    ["ownerSms", () => sendSMS(payment.ownerPhone, ownerMessage)],
  ];

  for (const [key, action] of attempts) {
    try {
      const result = await action();
      results[key] = Boolean(result?.ok);
      if (!result?.ok && result?.message) results.lastError = result.message;
    } catch (err) {
      results[key] = false;
      results.lastError = err.message;
    }
  }

  return results;
}
