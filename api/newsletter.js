const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailHtml({ email, sentAt }) {
  const safeEmail = escapeHtml(email);
  const font = "'Outfit', 'Segoe UI', Arial, sans-serif";

  return `<!DOCTYPE html>
<html lang="en">
<body style="margin:0; padding:0; background-color:#eef5fc;">
  <span style="display:none; max-height:0; overflow:hidden; opacity:0;">${safeEmail} just signed up for your newsletter.</span>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#eef5fc; padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px; background-color:#ffffff; border-radius:16px; overflow:hidden; font-family:${font};">
          <tr>
            <td style="background-color:#73B4EA; padding:28px 32px;">
              <p style="margin:0 0 6px; color:#e6f1fb; font-size:13px; font-weight:600; letter-spacing:0.08em; text-transform:uppercase;">Portfolio Newsletter</p>
              <h1 style="margin:0; color:#ffffff; font-size:24px; font-weight:700; line-height:1.3; word-break:break-word;">New newsletter sign up from <span style="color:#1d4f7c;">${safeEmail}</span></h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px 8px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:0 0 16px;">
                    <p style="margin:0 0 4px; color:#a3a3a3; font-size:12px; font-weight:700; letter-spacing:0.06em; text-transform:uppercase;">Name</p>
                    <p style="margin:0; color:#a3a3a3; font-size:16px; font-style:italic;">Not provided</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:0 0 28px;">
                    <p style="margin:0 0 4px; color:#a3a3a3; font-size:12px; font-weight:700; letter-spacing:0.06em; text-transform:uppercase;">Email</p>
                    <a href="mailto:${safeEmail}" style="color:#589ad1; font-size:16px; text-decoration:none;">${safeEmail}</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 32px; background-color:#f7f7f7; color:#a3a3a3; font-size:12px; line-height:1.5;">
              Sent from the newsletter form on your portfolio website &middot; ${escapeHtml(sentAt)}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const { email = "", website = "" } = req.body || {};

  if (website) {
    return res.status(200).json({ ok: true });
  }

  const cleanEmail = String(email).trim();

  if (!EMAIL_PATTERN.test(cleanEmail) || cleanEmail.length > 254) {
    return res.status(400).json({ error: "Please enter a valid email." });
  }

  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO_EMAIL) {
    console.error("Missing environment variable:", {
      RESEND_API_KEY: Boolean(process.env.RESEND_API_KEY),
      CONTACT_TO_EMAIL: Boolean(process.env.CONTACT_TO_EMAIL),
    });
    return res.status(500).json({ error: "The newsletter form is not set up yet." });
  }

  if (process.env.RESEND_SEGMENT_ID) {
    const contactResponse = await fetch("https://api.resend.com/contacts", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: cleanEmail,
        segments: [{ id: process.env.RESEND_SEGMENT_ID }],
      }),
    });

    if (!contactResponse.ok) {
      console.error("Resend could not save the contact:", contactResponse.status, await contactResponse.text());
    }
  }

  const sentAt = new Date().toLocaleString("en-US", {
    timeZone: "America/New_York",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfolio Newsletter <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL,
      reply_to: cleanEmail,
      subject: `New newsletter sign up from "${cleanEmail}"`,
      html: buildEmailHtml({ email: cleanEmail, sentAt }),
      text: `New newsletter sign up\n\nName: Not provided\nEmail: ${cleanEmail}\n\nSent ${sentAt}`,
    }),
  });

  if (!response.ok) {
    console.error("Resend rejected the email:", response.status, await response.text());
    return res.status(502).json({ error: "Your sign up could not be sent. Please try again." });
  }

  return res.status(200).json({ ok: true });
}
