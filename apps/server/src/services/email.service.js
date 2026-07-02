export async function sendEmail(to, subject, message) {
  if (!to) {
    return { ok: false, message: "No email address provided" };
  }

  if (process.env.EMAIL_WEBHOOK_URL) {
    const res = await fetch(process.env.EMAIL_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ to, subject, message }),
    });

    if (!res.ok) {
      return { ok: false, message: "Email provider rejected the request" };
    }

    return { ok: true, provider: "webhook" };
  }

  console.log(`Sending email to ${to}: ${subject}\n${message}`);

  return { ok: true, provider: "console" };
}
