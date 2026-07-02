import crypto from "crypto";
import HotelSettings from "../models/HotelSettings.js";
import Payment from "../models/Payment.js";

const PAYSTACK_BASE_URL = "https://api.paystack.co";
const DEFAULT_CURRENCY = "GHS";

const channelMap = {
  checkout: ["card", "bank", "bank_transfer", "mobile_money", "ussd"],
  mobile_money: ["mobile_money"],
  ussd: ["ussd"],
};

export async function getHotelPaymentSettings() {
  const saved = await HotelSettings.findOne({ key: "default" }).lean();

  return {
    ownerName: saved?.ownerName || process.env.HOTEL_OWNER_NAME || process.env.OWNER_NAME || "Hotel Owner",
    ownerPhone: saved?.ownerPhone || process.env.HOTEL_OWNER_PHONE || process.env.OWNER_PHONE || "",
    ownerEmail: saved?.ownerEmail || process.env.HOTEL_OWNER_EMAIL || process.env.OWNER_EMAIL || "",
    paystackSubaccountCode: saved?.paystackSubaccountCode || process.env.PAYSTACK_SUBACCOUNT_CODE || "",
    currency: saved?.currency || process.env.PAYSTACK_CURRENCY || DEFAULT_CURRENCY,
  };
}

export async function saveHotelPaymentSettings(payload) {
  const settings = await HotelSettings.findOneAndUpdate(
    { key: "default" },
    {
      key: "default",
      ownerName: String(payload.ownerName || "").trim(),
      ownerPhone: String(payload.ownerPhone || "").trim(),
      ownerEmail: String(payload.ownerEmail || "").trim().toLowerCase(),
      paystackSubaccountCode: String(payload.paystackSubaccountCode || "").trim(),
      currency: String(payload.currency || DEFAULT_CURRENCY).trim().toUpperCase(),
    },
    { new: true, upsert: true }
  ).lean();

  return settings;
}

export function createPaymentReference(bookingId) {
  const seed = `${bookingId || "booking"}-${Date.now()}-${crypto.randomBytes(4).toString("hex")}`;
  return `KIVIZ-${seed}`.replace(/[^a-zA-Z0-9-]/g, "").slice(0, 90);
}

export function getPaystackCallbackUrl(reference) {
  const clientUrl = process.env.CLIENT_URL || process.env.FRONTEND_URL || "http://localhost:3000";
  return `${clientUrl.replace(/\/$/, "")}/payment?reference=${encodeURIComponent(reference)}`;
}

export async function initializeBookingPayment({
  booking,
  guest,
  channel = "checkout",
  payerPhone = "",
}) {
  const settings = await getHotelPaymentSettings();
  const reference = createPaymentReference(booking.bookingId || booking._id);
  const paymentChannel = channelMap[channel] ? channel : "checkout";
  const email = guest?.email || booking.guestEmail;

  if (!email) {
    throw new Error("Guest email is required before Paystack payment can be initialized.");
  }

  const callbackUrl = getPaystackCallbackUrl(reference);
  const metadata = {
    bookingId: String(booking._id),
    publicBookingId: booking.bookingId,
    guestId: guest?._id ? String(guest._id) : "",
    guestName: guest?.fullName || "",
    guestPhone: payerPhone || guest?.phone || "",
    ownerName: settings.ownerName,
    ownerPhone: settings.ownerPhone,
    ownerEmail: settings.ownerEmail,
    payToNotice: settings.ownerPhone
      ? `Hotel owner notification phone: ${settings.ownerPhone}`
      : "Owner phone not configured",
  };

  const data = await paystackRequest("/transaction/initialize", {
    method: "POST",
    body: {
      email,
      amount: toPaystackAmount(booking.amount),
      currency: settings.currency,
      reference,
      callback_url: callbackUrl,
      channels: channelMap[paymentChannel],
      metadata,
      ...(settings.paystackSubaccountCode ? { subaccount: settings.paystackSubaccountCode } : {}),
    },
  });

  const payment = await Payment.create({
    bookingId: booking._id,
    guestId: guest?._id,
    channel: paymentChannel,
    reference,
    accessCode: data.access_code,
    authorizationUrl: data.authorization_url,
    amount: booking.amount,
    currency: settings.currency,
    payerPhone: payerPhone || guest?.phone || "",
    payerEmail: email,
    ownerName: settings.ownerName,
    ownerPhone: settings.ownerPhone,
    ownerEmail: settings.ownerEmail,
    status: "PENDING",
  });

  return {
    payment,
    reference,
    authorizationUrl: data.authorization_url,
    accessCode: data.access_code,
    channel: paymentChannel,
    currency: settings.currency,
  };
}

export async function verifyPaystackReference(reference) {
  return paystackRequest(`/transaction/verify/${encodeURIComponent(reference)}`, {
    method: "GET",
  });
}

export function verifyPaystackWebhookSignature(rawBody, signature) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret || !signature || !rawBody) return false;

  const hash = crypto.createHmac("sha512", secret).update(rawBody).digest("hex");
  return hash === signature;
}

async function paystackRequest(path, { method = "GET", body } = {}) {
  const secret = process.env.PAYSTACK_SECRET_KEY;

  if (!secret) {
    throw new Error("PAYSTACK_SECRET_KEY is not configured.");
  }

  const response = await fetch(`${PAYSTACK_BASE_URL}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${secret}`,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok || !payload?.status) {
    throw new Error(payload?.message || "Paystack request failed.");
  }

  return payload.data;
}

function toPaystackAmount(amount) {
  const value = Number(amount || 0);
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error("Payment amount must be greater than zero.");
  }

  return Math.round(value * 100);
}
