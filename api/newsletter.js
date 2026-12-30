const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SITE_URL = "https://www.aasrithjangala.xyz";
const WELCOME_FROM = "Aasrith Jangala <newsletter@updates.aasrithjangala.xyz>";
const WELCOME_REPLY_TO = "aasrithj2012@gmail.com";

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

export function buildWelcomeHtml(unsubscribeUrl) {
  const font = "'Outfit', 'Segoe UI', Arial, sans-serif";
  const paragraph = "margin:0 0 18px; color:#404040; font-size:17px; line-height:1.65;";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to my newsletter!</title>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap" rel="stylesheet">
  <style>
    .email-button { transition: background-color 0.3s ease, transform 0.3s ease; }
    .email-button:hover { background-color: #f0cc03 !important; transform: scale(1.02); }
    .email-button:active { transform: scale(0.99); }
  </style>
</head>
<body style="margin:0; padding:0; background-color:#eef5fc; font-family: 'Outfit';">
  <span style="display:none; max-height:0; overflow:hidden; opacity:0;">Thanks for signing up! Here's what to expect.</span>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#eef5fc; padding:32px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; background-color:#ffffff; border-radius:20px; overflow:hidden; font-family:${font};">
          <tr>
            <td align="center" style="background-color:#cfe6fa; padding:40px 24px 0;">
              <h1 style="margin:0 0 8px; color:#1d4f7c; font-size:40px; font-weight:700; line-height:1.15;">Welcome aboard!</h1>
              <p style="margin:0 0 28px; color:#1d4f7c; font-size:18px; line-height:1.4;">I&rsquo;m so glad you&rsquo;re here.</p>
              <img src="${SITE_URL}/images/email/waving.png" alt="3D character of Aasrith smiling and waving" width="260" style="display:block; width:260px; max-width:80%; height:auto; border:0; margin-right: 1.5rem;">
            </td>
          </tr>
          <tr>
            <td style="padding:36px 32px 14px;">
              <p style="${paragraph}">Hey there!</p>
              <p style="${paragraph}">I&rsquo;m Aasrith, a 15-year-old web developer. Thanks for signing up for my newsletter! It&rsquo;s where I share what I&rsquo;m learning as I design and build things for the web.</p>
            </td>
          </tr>
          <tr>
            <td style="padding:0 32px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#eef5fc; border-radius:16px;">
                <tr>
                  <td align="center" style="padding:28px 24px 0;">
                    <img src="${SITE_URL}/images/email/surfing.png" alt="3D character of Aasrith surfing a wave" width="220" style="display:block; margin-bottom: 1.5rem; width:220px; max-width:80%; height:auto; border:0;">
                  </td>
                </tr>
                <tr>
                  <td style="padding:20px 28px 28px;">
                    <h2 style="margin:0 0 14px; color:#1d4f7c; font-size:22px; font-weight:700; line-height:1.3;">What you&rsquo;ll get every week</h2>
                    <p style="margin:0 0 10px; color:#404040; font-size:17px; line-height:1.55;"><strong style="color:#1d4f7c;">Coding tips</strong> you can use right away</p>
                    <p style="margin:0 0 10px; color:#404040; font-size:17px; line-height:1.55;"><strong style="color:#1d4f7c;">Web development tricks</strong> from my own projects</p>
                    <p style="margin:0; color:#404040; font-size:17px; line-height:1.55;"><strong style="color:#1d4f7c;">Advice</strong> from my journey in tech so far</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:0 32px 12px;">
              <p style="${paragraph}">Until the first one lands in your inbox, you can take a look at what I&rsquo;ve been building:</p>
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 28px;">
                <tr>
                  <td class="email-button" style="background-color:#ffdc35; border-radius:10px;">
                    <a href="${SITE_URL}/#projects" style="display:inline-block; padding:14px 24px; color:#262626; font-size:17px; font-weight:700; text-decoration:none;">See my projects</a>
                  </td>
                </tr>
              </table>
              <p style="${paragraph}">Have a question, or something you&rsquo;d like me to write about? Just reply to this email and it&rsquo;ll come straight to me.</p>
            </td>
          </tr>
          <tr>
            <td style="padding:0 32px 36px;">
              <table role="presentation" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding-right:18px;">
                    <img src="${SITE_URL}/images/email/sitting.png" alt="" width="96" style="display:block; width:96px; height:auto; border:0;">
                  </td>
                  <td style="color:#404040; font-size:17px; line-height:1.5;">Talk soon,<br><strong style="color:#1d4f7c; font-size:20px;">Aasrith</strong></td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td align="center" style="background-color:#cfe6fa; padding:24px 32px; color:#1d4f7c; font-size:14px; line-height: 1.8rem;">
              You&rsquo;re getting this because you signed up at <a href="${SITE_URL}" style="color:#1d4f7c;">aasrithjangala.xyz</a>.<br>
              <a href="${unsubscribeUrl}" style="color:#1d4f7c; font-weight:700;">Unsubscribe</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildWelcomeText(unsubscribeUrl) {
  return `Welcome aboard!

Hey there!

I'm Aasrith, a 15-year-old web developer. Thanks for signing up for my newsletter! It's where I share what I'm learning as I design and build things for the web.

What you'll get every week:
- Coding tips you can use right away
- Web development tricks from my own projects
- Advice from my journey in tech so far

Until the first one lands in your inbox, you can take a look at what I've been building: ${SITE_URL}/#projects

Have a question, or something you'd like me to write about? Just reply to this email and it'll come straight to me.

Talk soon,
Aasrith

You're getting this because you signed up at ${SITE_URL}
Unsubscribe: ${unsubscribeUrl}`;
}

function callResend(path, { method = "GET", body, headers = {} } = {}) {
  return fetch(`https://api.resend.com${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
      ...headers,
    },
    body: body && JSON.stringify(body),
  });
}

async function saveSubscriber(email) {
  const contactPath = `/contacts/${encodeURIComponent(email)}`;
  const existingResponse = await callResend(contactPath);

  if (existingResponse.ok) {
    const contact = await existingResponse.json();

    if (!contact.unsubscribed) return null;

    const updateResponse = await callResend(contactPath, {
      method: "PATCH",
      body: { unsubscribed: false },
    });

    if (!updateResponse.ok) {
      console.error("Resend could not resubscribe the contact:", updateResponse.status, await updateResponse.text());
      return null;
    }

    return contact.id;
  }

  const createResponse = await callResend("/contacts", {
    method: "POST",
    body: { email, segments: [{ id: process.env.RESEND_SEGMENT_ID }] },
  });

  if (!createResponse.ok) {
    console.error("Resend could not save the contact:", createResponse.status, await createResponse.text());
    return null;
  }

  const { id } = await createResponse.json();
  return id;
}

async function sendWelcomeEmail(email, contactId) {
  const unsubscribeUrl = `${SITE_URL}/api/unsubscribe?id=${contactId}`;

  const response = await callResend("/emails", {
    method: "POST",
    headers: { "Idempotency-Key": `welcome-${contactId}` },
    body: {
      from: WELCOME_FROM,
      to: email,
      reply_to: WELCOME_REPLY_TO,
      subject: "Welcome to my newsletter!",
      html: buildWelcomeHtml(unsubscribeUrl),
      text: buildWelcomeText(unsubscribeUrl),
      headers: {
        "List-Unsubscribe": `<${unsubscribeUrl}>`,
        "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
      },
    },
  });

  if (!response.ok) {
    console.error("Resend rejected the welcome email:", response.status, await response.text());
  }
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
    try {
      const contactId = await saveSubscriber(cleanEmail);
      if (contactId) await sendWelcomeEmail(cleanEmail, contactId);
    } catch (error) {
      console.error("Could not reach Resend to save the subscriber:", error);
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
