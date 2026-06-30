const providerLabels = {
  MTN_MOMO: "MTN Mobile Money",
  TELECEL_CASH: "Telecel Cash",
  AIRTELTIGO_MONEY: "AirtelTigo Money",
};

export const initiatePayment = async ({ phone, amount, provider = "MTN_MOMO" }) => {
  // Later integrate:
  // MTN MoMo API / Hubtel / Telecel API / AirtelTigo Money

  return {
    success: true,
    provider,
    providerLabel: providerLabels[provider] || provider,
    phone,
    amount,
    transactionId: "TX-" + Date.now(),
  };
};
