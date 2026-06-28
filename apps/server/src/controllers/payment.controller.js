import { initiatePayment } from "../services/payment.service.js";

export const payForBooking = async (req, res) => {
  const { phone, amount } = req.body;

  const payment = await initiatePayment(phone, amount);

  return res.json({
    ok: true,
    message: "Payment initiated",
    payment,
  });
};