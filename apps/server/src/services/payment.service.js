export const initiatePayment = async (phone, amount) => {
  // Later integrate:
  // MTN MoMo API / Hubtel / Telecel API

  return {
    success: true,
    transactionId: "TX-" + Date.now(),
  };
};