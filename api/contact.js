const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const { name = "", email = "", message = "", website = "" } = req.body || {};

  if (website) {
    return res.status(200).json({ ok: true });
  }

  const cleanName = String(name).trim();
  const cleanEmail = String(email).trim();
  const cleanMessage = String(message).trim();

  if (!cleanName || !cleanMessage || !EMAIL_PATTERN.test(cleanEmail)) {
    return res.status(400).json({ error: "Please fill in every field with a valid email." });
  }

  if (cleanName.length > 100 || cleanEmail.length > 254 || cleanMessage.length > 5000) {
    return res.status(400).json({ error: "Your message is too long." });
  }

  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO_EMAIL) {
    console.error("Missing environment variable:", {
      RESEND_API_KEY: Boolean(process.env.RESEND_API_KEY),
      CONTACT_TO_EMAIL: Boolean(process.env.CONTACT_TO_EMAIL),
    });
    return res.status(500).json({ error: "The contact form is not set up yet." });
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL,
      reply_to: cleanEmail,
      subject: `New portfolio message from ${cleanName}`,
      text: `Name: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanMessage}`,
    }),
  });

  if (!response.ok) {
    console.error("Resend rejected the email:", response.status, await response.text());
    return res.status(502).json({ error: "Your message could not be sent. Please try again." });
  }

  return res.status(200).json({ ok: true });
}
